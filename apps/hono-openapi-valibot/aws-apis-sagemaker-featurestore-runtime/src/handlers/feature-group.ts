import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(ValidationErrorSchema) } },
        },
        '481': {
          description: 'InternalFailure',
          content: { 'application/json': { schema: resolver(InternalFailureSchema) } },
        },
        '482': {
          description: 'ServiceUnavailable',
          content: { 'application/json': { schema: resolver(ServiceUnavailableSchema) } },
        },
        '483': {
          description: 'AccessForbidden',
          content: { 'application/json': { schema: resolver(AccessForbiddenSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        FeatureGroupName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        RecordIdentifierValueAsString: v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
        EventTime: v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
        TargetStores: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TargetStoreSchema),
            v.minLength(1),
            v.maxLength(2),
          ),
        ),
        DeletionMode: v.optional(v.picklist(['SoftDelete', 'HardDelete'])),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
          content: { 'application/json': { schema: resolver(GetRecordResponseSchema) } },
        },
        '480': {
          description: 'ValidationError',
          content: { 'application/json': { schema: resolver(ValidationErrorSchema) } },
        },
        '481': {
          description: 'ResourceNotFound',
          content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
        },
        '482': {
          description: 'InternalFailure',
          content: { 'application/json': { schema: resolver(InternalFailureSchema) } },
        },
        '483': {
          description: 'ServiceUnavailable',
          content: { 'application/json': { schema: resolver(ServiceUnavailableSchema) } },
        },
        '484': {
          description: 'AccessForbidden',
          content: { 'application/json': { schema: resolver(AccessForbiddenSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        FeatureGroupName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        RecordIdentifierValueAsString: v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
        FeatureName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(FeatureNameSchema),
            v.minLength(1),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
          content: { 'application/json': { schema: resolver(ValidationErrorSchema) } },
        },
        '481': {
          description: 'InternalFailure',
          content: { 'application/json': { schema: resolver(InternalFailureSchema) } },
        },
        '482': {
          description: 'ServiceUnavailable',
          content: { 'application/json': { schema: resolver(ServiceUnavailableSchema) } },
        },
        '483': {
          description: 'AccessForbidden',
          content: { 'application/json': { schema: resolver(AccessForbiddenSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        FeatureGroupName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        Record: v.pipe(
          v.pipe(v.array(FeatureValueSchema), v.minLength(1)),
          v.description(
            '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
          ),
        ),
        TargetStores: v.optional(
          v.pipe(
            v.pipe(v.array(TargetStoreSchema), v.minLength(1), v.maxLength(2)),
            v.description(
              "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
