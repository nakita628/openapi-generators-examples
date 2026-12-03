import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeTrainingJobRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeTrainingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeTrainingJob',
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
      'x-amz-target': "'SageMaker.DescribeTrainingJob'",
    }),
  ),
  sValidator('json', DescribeTrainingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
