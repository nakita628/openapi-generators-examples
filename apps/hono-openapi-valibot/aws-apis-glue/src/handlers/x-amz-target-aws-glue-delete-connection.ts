import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  DeleteConnectionResponseSchema,
  DeleteConnectionRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueDeleteConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteConnection',
  describeRoute({
    operationId: 'DeleteConnection',
    description: 'Deletes a connection from the Data Catalog.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteConnectionResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSGlue.DeleteConnection'),
    }),
  ),
  validator('json', DeleteConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
