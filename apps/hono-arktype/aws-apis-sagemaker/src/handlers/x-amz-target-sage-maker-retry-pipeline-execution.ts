import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RetryPipelineExecutionRequestSchema } from '../components'

export const xAmzTargetSageMakerRetryPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.RetryPipelineExecution',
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
      'x-amz-target': "'SageMaker.RetryPipelineExecution'",
    }),
  ),
  sValidator('json', RetryPipelineExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
