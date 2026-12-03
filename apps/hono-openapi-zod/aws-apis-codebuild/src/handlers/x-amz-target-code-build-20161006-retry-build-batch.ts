import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeBuild_20161006.RetryBuildBatch'),
    }),
  ),
  validator('json', RetryBuildBatchInputSchema),
  (c) => { throw new Error('Not implemented') },
)
