import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ListPipelineParametersForExecutionResponseSchema,
  ListPipelineParametersForExecutionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListPipelineParametersForExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListPipelineParametersForExecution',
  describeRoute({
    operationId: 'ListPipelineParametersForExecution',
    description: 'Gets a list of parameters for a pipeline execution.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(ListPipelineParametersForExecutionResponseSchema),
          },
        },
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
      'x-amz-target': v.literal('SageMaker.ListPipelineParametersForExecution'),
    }),
  ),
  validator('json', ListPipelineParametersForExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
