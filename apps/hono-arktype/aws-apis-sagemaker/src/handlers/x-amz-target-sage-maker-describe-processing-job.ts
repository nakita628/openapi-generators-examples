import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeProcessingJobRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeProcessingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeProcessingJob',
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
      'x-amz-target': "'SageMaker.DescribeProcessingJob'",
    }),
  ),
  sValidator('json', DescribeProcessingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
