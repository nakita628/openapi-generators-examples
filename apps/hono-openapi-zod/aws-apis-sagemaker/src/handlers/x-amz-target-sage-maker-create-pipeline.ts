import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  CreatePipelineResponseSchema,
  CreatePipelineRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreatePipeline',
  describeRoute({
    operationId: 'CreatePipeline',
    description: 'Creates a pipeline using a JSON pipeline definition.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreatePipelineResponseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.CreatePipeline'),
    }),
  ),
  validator('json', CreatePipelineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
