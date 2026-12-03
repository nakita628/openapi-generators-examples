import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        FeatureGroupName: type('string')
          .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    validator(
      'query',
      type({
        RecordIdentifierValueAsString: type('string')
          .and(/.*/)
          .narrow(
            (data, ctx) => [...data].length <= 358400 || ctx.mustBe('at most 358400 characters'),
          ),
        EventTime: type('string')
          .and(/.*/)
          .narrow(
            (data, ctx) => [...data].length <= 358400 || ctx.mustBe('at most 358400 characters'),
          ),
        'TargetStores?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TargetStoreSchema).array()).and(type('1 <= unknown[] <= 2')),
        ),
        'DeletionMode?': "'SoftDelete' | 'HardDelete'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
      type({
        FeatureGroupName: type('string')
          .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    validator(
      'query',
      type({
        RecordIdentifierValueAsString: type('string')
          .and(/.*/)
          .narrow(
            (data, ctx) => [...data].length <= 358400 || ctx.mustBe('at most 358400 characters'),
          ),
        'FeatureName?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FeatureNameSchema).array()).and(type('unknown[] >= 1')),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
      type({
        FeatureGroupName: type('string')
          .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        Record: type(type(FeatureValueSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
          ),
        'TargetStores?': type(type(TargetStoreSchema).array())
          .and(type('1 <= unknown[] <= 2'))
          .describe(
            "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
