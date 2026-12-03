import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteCustomRoutingAcceleratorRequestSchema } from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator',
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
        'x-amz-target': "'GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator'",
      }),
    ),
    sValidator('json', DeleteCustomRoutingAcceleratorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
