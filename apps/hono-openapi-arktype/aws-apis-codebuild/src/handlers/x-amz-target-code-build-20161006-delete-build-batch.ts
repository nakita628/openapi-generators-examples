import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  DeleteBuildBatchOutputSchema,
  DeleteBuildBatchInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006DeleteBuildBatchHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteBuildBatch',
  describeRoute({
    operationId: 'DeleteBuildBatch',
    description: 'Deletes a batch build.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteBuildBatchOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.DeleteBuildBatch'",
    }),
  ),
  validator('json', DeleteBuildBatchInputSchema),
  (c) => { throw new Error('Not implemented') },
)
