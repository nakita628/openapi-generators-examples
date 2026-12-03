import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ListBuildBatchesOutputSchema,
  ListBuildBatchesInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ListBuildBatchesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListBuildBatches',
  describeRoute({
    operationId: 'ListBuildBatches',
    description: 'Retrieves the identifiers of your build batches in the current region.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListBuildBatchesOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'CodeBuild_20161006.ListBuildBatches'",
    }),
  ),
  validator('json', ListBuildBatchesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
