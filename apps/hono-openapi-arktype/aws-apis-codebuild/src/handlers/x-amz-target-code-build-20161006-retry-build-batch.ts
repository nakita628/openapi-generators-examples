import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RetryBuildBatchOutputSchema,
  RetryBuildBatchInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006RetryBuildBatchHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.RetryBuildBatch',
  describeRoute({
    operationId: 'RetryBuildBatch',
    description:
      'Restarts a failed batch build. Only batch builds that have failed can be retried.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RetryBuildBatchOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.RetryBuildBatch'",
    }),
  ),
  validator('json', RetryBuildBatchInputSchema),
  (c) => { throw new Error('Not implemented') },
)
