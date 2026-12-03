import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  BatchGetBuildBatchesOutputSchema,
  BatchGetBuildBatchesInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006BatchGetBuildBatchesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchGetBuildBatches',
  describeRoute({
    operationId: 'BatchGetBuildBatches',
    description: 'Retrieves information about one or more batch builds.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetBuildBatchesOutputSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.BatchGetBuildBatches'",
    }),
  ),
  validator('json', BatchGetBuildBatchesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
