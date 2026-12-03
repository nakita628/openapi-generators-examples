import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  BatchDeleteConnectionResponseSchema,
  BatchDeleteConnectionRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueBatchDeleteConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchDeleteConnection',
  describeRoute({
    operationId: 'BatchDeleteConnection',
    description: 'Deletes a list of connection definitions from the Data Catalog.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchDeleteConnectionResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSGlue.BatchDeleteConnection'),
    }),
  ),
  validator('json', BatchDeleteConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
