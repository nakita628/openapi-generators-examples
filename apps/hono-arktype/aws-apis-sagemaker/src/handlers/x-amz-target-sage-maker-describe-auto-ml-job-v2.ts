import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeAutoMLJobV2RequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeAutoMlJobV2Handler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAutoMLJobV2',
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
      'x-amz-target': "'SageMaker.DescribeAutoMLJobV2'",
    }),
  ),
  sValidator('json', DescribeAutoMLJobV2RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
