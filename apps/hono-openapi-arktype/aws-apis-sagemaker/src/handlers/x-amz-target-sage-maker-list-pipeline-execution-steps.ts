import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ListPipelineExecutionStepsResponseSchema,
  ListPipelineExecutionStepsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListPipelineExecutionStepsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListPipelineExecutionSteps',
  describeRoute({
    operationId: 'ListPipelineExecutionSteps',
    description: 'Gets a list of <code>PipeLineExecutionStep</code> objects.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListPipelineExecutionStepsResponseSchema) },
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
      'x-amz-target': "'SageMaker.ListPipelineExecutionSteps'",
    }),
  ),
  validator('json', ListPipelineExecutionStepsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
