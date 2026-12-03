import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  StartPipelineExecutionResponseSchema,
  StartPipelineExecutionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerStartPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartPipelineExecution',
  describeRoute({
    operationId: 'StartPipelineExecution',
    description: 'Starts a pipeline execution.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartPipelineExecutionResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
      '481': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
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
      'x-amz-target': z.literal('SageMaker.StartPipelineExecution'),
    }),
  ),
  validator('json', StartPipelineExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
