import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SendPipelineExecutionStepFailureRequestSchema } from '../components'

export const xAmzTargetSageMakerSendPipelineExecutionStepFailureHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure',
  sValidator(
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
  sValidator('json', SendPipelineExecutionStepFailureRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
