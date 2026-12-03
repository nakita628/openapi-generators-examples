import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopBuildBatchOutputSchema,
  StopBuildBatchInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006StopBuildBatchHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.StopBuildBatch',
  describeRoute({
    operationId: 'StopBuildBatch',
    description: 'Stops a running batch build.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopBuildBatchOutputSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.StopBuildBatch'",
    }),
  ),
  validator('json', StopBuildBatchInputSchema),
  (c) => { throw new Error('Not implemented') },
)
