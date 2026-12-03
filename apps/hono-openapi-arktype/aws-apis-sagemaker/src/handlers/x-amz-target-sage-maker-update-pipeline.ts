import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  UpdatePipelineResponseSchema,
  UpdatePipelineRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdatePipeline',
  describeRoute({
    operationId: 'UpdatePipeline',
    description: 'Updates a pipeline.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdatePipelineResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': "'SageMaker.UpdatePipeline'",
    }),
  ),
  validator('json', UpdatePipelineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
