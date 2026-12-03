import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ListPipelineExecutionsResponseSchema,
  ListPipelineExecutionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListPipelineExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListPipelineExecutions',
  describeRoute({
    operationId: 'ListPipelineExecutions',
    description: 'Gets a list of the pipeline executions.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPipelineExecutionsResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('SageMaker.ListPipelineExecutions'),
    }),
  ),
  validator('json', ListPipelineExecutionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
