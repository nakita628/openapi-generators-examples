import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  SendPipelineExecutionStepFailureResponseSchema,
  SendPipelineExecutionStepFailureRequestSchema,
} from '../components'

export const xAmzTargetSageMakerSendPipelineExecutionStepFailureHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure',
  describeRoute({
    operationId: 'SendPipelineExecutionStepFailure',
    description:
      'Notifies the pipeline that the execution of a callback step failed, along with a message describing why. When a callback step is run, the pipeline generates a callback token and includes the token in a message sent to Amazon Simple Queue Service (Amazon SQS).',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(SendPipelineExecutionStepFailureResponseSchema) },
        },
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
      'x-amz-target': "'SageMaker.SendPipelineExecutionStepFailure'",
    }),
  ),
  validator('json', SendPipelineExecutionStepFailureRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
