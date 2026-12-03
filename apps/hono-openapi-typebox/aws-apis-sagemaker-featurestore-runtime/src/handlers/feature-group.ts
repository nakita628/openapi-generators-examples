import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationErrorSchema,
  InternalFailureSchema,
  ServiceUnavailableSchema,
  AccessForbiddenSchema,
  TargetStoreSchema,
  GetRecordResponseSchema,
  FeatureNameSchema,
  ResourceNotFoundSchema,
  FeatureValueSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const featureGroupHandler = new Hono()
  .delete(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString&EventTime',
    describeRoute({
      operationId: 'DeleteRecord',
      description:
        '<p>Deletes a <code>Record</code> from a <code>FeatureGroup</code> in the <code>OnlineStore</code>. Feature Store supports both <code>SOFT_DELETE</code> and <code>HARD_DELETE</code>. For <code>SOFT_DELETE</code> (default), feature columns are set to <code>null</code> and the record is no longer retrievable by <code>GetRecord</code> or <code>BatchGetRecord</code>. For<code> HARD_DELETE</code>, the complete <code>Record</code> is removed from the <code>OnlineStore</code>. In both cases, Feature Store appends the deleted record marker to the <code>OfflineStore</code> with feature values set to <code>null</code>, <code>is_deleted</code> value set to <code>True</code>, and <code>EventTime</code> set to the delete input <code>EventTime</code>.</p> <p>Note that the <code>EventTime</code> specified in <code>DeleteRecord</code> should be set later than the <code>EventTime</code> of the existing record in the <code>OnlineStore</code> for that <code>RecordIdentifer</code>. If it is not, the deletion does not occur:</p> <ul> <li> <p>For <code>SOFT_DELETE</code>, the existing (undeleted) record remains in the <code>OnlineStore</code>, though the delete record marker is still written to the <code>OfflineStore</code>.</p> </li> <li> <p> <code>HARD_DELETE</code> returns <code>EventTime</code>: <code>400 ValidationException</code> to indicate that the delete operation failed. No delete record marker is written to the <code>OfflineStore</code>.</p> </li> </ul>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ValidationError',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationErrorSchema)) },
          },
        },
        '481': {
          description: 'InternalFailure',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalFailureSchema)) },
          },
        },
        '482': {
          description: 'ServiceUnavailable',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceUnavailableSchema)) },
          },
        },
        '483': {
          description: 'AccessForbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccessForbiddenSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          FeatureGroupName: Type.String({
            pattern: '^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          RecordIdentifierValueAsString: Type.String({ pattern: '.*', maxLength: 358400 }),
          EventTime: Type.String({ pattern: '.*', maxLength: 358400 }),
          TargetStores: Type.Optional(Type.Array(TargetStoreSchema, { minItems: 1, maxItems: 2 })),
          DeletionMode: Type.Optional(
            Type.Union([Type.Literal('SoftDelete'), Type.Literal('HardDelete')]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString',
    describeRoute({
      operationId: 'GetRecord',
      description:
        'Use for <code>OnlineStore</code> serving from a <code>FeatureStore</code>. Only the latest records stored in the <code>OnlineStore</code> can be retrieved. If no Record with <code>RecordIdentifierValue</code> is found, then an empty result is returned. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetRecordResponseSchema)) },
          },
        },
        '480': {
          description: 'ValidationError',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationErrorSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFound',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceNotFoundSchema)) },
          },
        },
        '482': {
          description: 'InternalFailure',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalFailureSchema)) },
          },
        },
        '483': {
          description: 'ServiceUnavailable',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceUnavailableSchema)) },
          },
        },
        '484': {
          description: 'AccessForbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccessForbiddenSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          FeatureGroupName: Type.String({
            pattern: '^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          RecordIdentifierValueAsString: Type.String({ pattern: '.*', maxLength: 358400 }),
          FeatureName: Type.Optional(Type.Array(FeatureNameSchema, { minItems: 1 })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/FeatureGroup/:FeatureGroupName',
    describeRoute({
      operationId: 'PutRecord',
      description:
        'Used for data ingestion into the <code>FeatureStore</code>. The <code>PutRecord</code> API writes to both the <code>OnlineStore</code> and <code>OfflineStore</code>. If the record is the latest record for the <code>recordIdentifier</code>, the record is written to both the <code>OnlineStore</code> and <code>OfflineStore</code>. If the record is a historic record, it is written only to the <code>OfflineStore</code>.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ValidationError',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationErrorSchema)) },
          },
        },
        '481': {
          description: 'InternalFailure',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalFailureSchema)) },
          },
        },
        '482': {
          description: 'ServiceUnavailable',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceUnavailableSchema)) },
          },
        },
        '483': {
          description: 'AccessForbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccessForbiddenSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          FeatureGroupName: Type.String({
            pattern: '^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Record: Type.Array(FeatureValueSchema, {
            minItems: 1,
            description:
              '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
          }),
          TargetStores: Type.Optional(
            Type.Array(TargetStoreSchema, {
              minItems: 1,
              maxItems: 2,
              description:
                "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
