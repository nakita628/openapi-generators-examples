import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.CreatePipeline'",
    }),
  ),
  validator('json', CreatePipelineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
