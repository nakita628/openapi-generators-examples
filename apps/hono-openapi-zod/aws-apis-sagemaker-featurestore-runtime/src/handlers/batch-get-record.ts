import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      Identifiers: z
        .array(BatchGetRecordIdentifierSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
