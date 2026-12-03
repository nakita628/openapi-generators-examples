import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ marker: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DataPipeline.ListPipelines'),
    }),
  ),
  validator('json', ListPipelinesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
