import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  UpdatePipelineExecutionResponseSchema,
  UpdatePipelineExecutionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdatePipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdatePipelineExecution',
  describeRoute({
    operationId: 'UpdatePipelineExecution',
    description: 'Updates a pipeline execution.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdatePipelineExecutionResponseSchema) },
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.UpdatePipelineExecution'",
    }),
  ),
  validator('json', UpdatePipelineExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
