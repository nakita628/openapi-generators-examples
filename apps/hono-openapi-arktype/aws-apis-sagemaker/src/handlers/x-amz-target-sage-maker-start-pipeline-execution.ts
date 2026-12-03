import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.StartPipelineExecution'",
    }),
  ),
  validator('json', StartPipelineExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
