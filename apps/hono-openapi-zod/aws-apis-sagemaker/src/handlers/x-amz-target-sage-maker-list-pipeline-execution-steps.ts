import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.ListPipelineExecutionSteps'),
    }),
  ),
  validator('json', ListPipelineExecutionStepsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
