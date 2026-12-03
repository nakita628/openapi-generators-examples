import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeEC2InstanceLimitsInputSchema } from '../components'

export const xAmzTargetGameLiftDescribeEc2InstanceLimitsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeEC2InstanceLimits',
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
      'x-amz-target': "'GameLift.DescribeEC2InstanceLimits'",
    }),
  ),
  sValidator('json', DescribeEC2InstanceLimitsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
