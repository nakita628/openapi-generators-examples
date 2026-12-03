import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeSpaceRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeSpaceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeSpace',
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
      'x-amz-target': "'SageMaker.DescribeSpace'",
    }),
  ),
  sValidator('json', DescribeSpaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
