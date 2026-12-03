import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSGlue.BatchDeleteConnection'",
    }),
  ),
  validator('json', BatchDeleteConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
