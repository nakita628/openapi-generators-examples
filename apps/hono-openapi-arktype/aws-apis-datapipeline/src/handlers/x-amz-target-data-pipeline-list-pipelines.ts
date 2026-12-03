import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ListPipelinesOutputSchema,
  ListPipelinesInputSchema,
} from '../components'

export const xAmzTargetDataPipelineListPipelinesHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.ListPipelines',
  describeRoute({
    operationId: 'ListPipelines',
    description:
      'Lists the pipeline identifiers for all active pipelines that you have permission to access.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPipelinesOutputSchema) } },
      },
      '480': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'marker?': 'string' })),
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
      'x-amz-target': "'DataPipeline.ListPipelines'",
    }),
  ),
  validator('json', ListPipelinesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
