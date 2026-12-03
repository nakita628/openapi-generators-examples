import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeDeliveryChannelsRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDescribeDeliveryChannelsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels',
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
      'x-amz-target': "'StarlingDoveService.DescribeDeliveryChannels'",
    }),
  ),
  sValidator('json', DescribeDeliveryChannelsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
