import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeDeviceRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeDeviceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeDevice',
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
      'x-amz-target': "'SageMaker.DescribeDevice'",
    }),
  ),
  sValidator('json', DescribeDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
