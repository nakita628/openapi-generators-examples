import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribePipelineRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribePipelineHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribePipeline',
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
      'x-amz-target': "'SageMaker.DescribePipeline'",
    }),
  ),
  sValidator('json', DescribePipelineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
