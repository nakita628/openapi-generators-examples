import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartBuildBatchOutputSchema,
  StartBuildBatchInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006StartBuildBatchHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.StartBuildBatch',
  describeRoute({
    operationId: 'StartBuildBatch',
    description: 'Starts a batch build for a project.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartBuildBatchOutputSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.StartBuildBatch'",
    }),
  ),
  validator('json', StartBuildBatchInputSchema),
  (c) => { throw new Error('Not implemented') },
)
