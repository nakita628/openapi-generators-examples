import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribePipelineExecutionRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribePipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribePipelineExecution',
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
      'x-amz-target': "'SageMaker.DescribePipelineExecution'",
    }),
  ),
  sValidator('json', DescribePipelineExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
