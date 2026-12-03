import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  ConflictExceptionSchema,
  RetryPipelineExecutionResponseSchema,
  RetryPipelineExecutionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerRetryPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.RetryPipelineExecution',
  describeRoute({
    operationId: 'RetryPipelineExecution',
    description: 'Retry the execution of the pipeline.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RetryPipelineExecutionResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
      '481': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '482': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
      'x-amz-target': z.literal('SageMaker.RetryPipelineExecution'),
    }),
  ),
  validator('json', RetryPipelineExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
