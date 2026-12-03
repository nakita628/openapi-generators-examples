import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListBuildBatchesForProjectOutputSchema,
  ListBuildBatchesForProjectInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ListBuildBatchesForProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListBuildBatchesForProject',
  describeRoute({
    operationId: 'ListBuildBatchesForProject',
    description: 'Retrieves the identifiers of the build batches for a specific project.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListBuildBatchesForProjectOutputSchema) },
        },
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
      'x-amz-target': "'CodeBuild_20161006.ListBuildBatchesForProject'",
    }),
  ),
  validator('json', ListBuildBatchesForProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)
