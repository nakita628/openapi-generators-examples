import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationErrorSchema)),
            },
          },
        },
        '481': {
          description: 'InternalFailure',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalFailureSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailable',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableSchema)),
            },
          },
        },
        '483': {
          description: 'AccessForbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessForbiddenSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FeatureGroupName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RecordIdentifierValueAsString: Schema.String.check(
            Schema.isPattern(/.*/),
            Schema.makeFilter((input) => [...input].length <= 358400, {
              expected: 'a string of at most 358400 characters',
            }),
          ),
          EventTime: Schema.String.check(
            Schema.isPattern(/.*/),
            Schema.makeFilter((input) => [...input].length <= 358400, {
              expected: 'a string of at most 358400 characters',
            }),
          ),
          TargetStores: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(TargetStoreSchema).check(Schema.isMinLength(1), Schema.isMaxLength(2)),
              ),
            ),
          ),
          DeletionMode: Schema.optionalKey(Schema.Literals(['SoftDelete', 'HardDelete'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetRecordResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationErrorSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFound',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailure',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalFailureSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailable',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableSchema)),
            },
          },
        },
        '484': {
          description: 'AccessForbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessForbiddenSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FeatureGroupName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RecordIdentifierValueAsString: Schema.String.check(
            Schema.isPattern(/.*/),
            Schema.makeFilter((input) => [...input].length <= 358400, {
              expected: 'a string of at most 358400 characters',
            }),
          ),
          FeatureName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(FeatureNameSchema).check(Schema.isMinLength(1))),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationErrorSchema)),
            },
          },
        },
        '481': {
          description: 'InternalFailure',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalFailureSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailable',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableSchema)),
            },
          },
        },
        '483': {
          description: 'AccessForbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessForbiddenSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FeatureGroupName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Record: Schema.Array(FeatureValueSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
            }),
          TargetStores: Schema.optionalKey(
            Schema.Array(TargetStoreSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(2))
              .annotate({
                description:
                  "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
