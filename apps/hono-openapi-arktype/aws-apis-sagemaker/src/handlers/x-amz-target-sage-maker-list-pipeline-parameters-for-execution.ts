import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'SageMaker.ListPipelineParametersForExecution'",
    }),
  ),
  validator('json', ListPipelineParametersForExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
