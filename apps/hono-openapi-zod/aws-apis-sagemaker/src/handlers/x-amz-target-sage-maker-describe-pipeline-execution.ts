import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  DescribePipelineExecutionResponseSchema,
  DescribePipelineExecutionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribePipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribePipelineExecution',
  describeRoute({
    operationId: 'DescribePipelineExecution',
    description: 'Describes the details of a pipeline execution.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribePipelineExecutionResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('SageMaker.DescribePipelineExecution'),
    }),
  ),
  validator('json', DescribePipelineExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
