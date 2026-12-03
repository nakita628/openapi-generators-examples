import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteDeliveryChannelRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDeleteDeliveryChannelHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel',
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
      'x-amz-target': "'StarlingDoveService.DeleteDeliveryChannel'",
    }),
  ),
  sValidator('json', DeleteDeliveryChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
