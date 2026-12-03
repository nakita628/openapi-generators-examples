import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      Identifiers: v.pipe(
        v.pipe(v.array(BatchGetRecordIdentifierSchema), v.minLength(1), v.maxLength(10)),
        v.description(
          'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
