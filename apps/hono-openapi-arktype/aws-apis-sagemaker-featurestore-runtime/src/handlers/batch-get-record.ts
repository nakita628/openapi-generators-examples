import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BatchGetRecordResponseSchema,
  BatchGetRecordIdentifierSchema,
  ValidationErrorSchema,
  InternalFailureSchema,
  ServiceUnavailableSchema,
  AccessForbiddenSchema,
} from '../components'

export const batchGetRecordHandler = new Hono().post(
  '/BatchGetRecord',
  describeRoute({
    operationId: 'BatchGetRecord',
    description: 'Retrieves a batch of <code>Records</code> from a <code>FeatureGroup</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetRecordResponseSchema) } },
      },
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
      Identifiers: type(type(BatchGetRecordIdentifierSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
