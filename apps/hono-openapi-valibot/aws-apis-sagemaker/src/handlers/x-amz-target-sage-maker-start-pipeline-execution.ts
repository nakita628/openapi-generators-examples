import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.StartPipelineExecution'),
    }),
  ),
  validator('json', StartPipelineExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
