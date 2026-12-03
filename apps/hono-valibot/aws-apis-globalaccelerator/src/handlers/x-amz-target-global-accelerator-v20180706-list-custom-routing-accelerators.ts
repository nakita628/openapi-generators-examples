import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListCustomRoutingAcceleratorsRequestSchema } from '../components'

export const xAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('GlobalAccelerator_V20180706.ListCustomRoutingAccelerators'),
      }),
    ),
    sValidator('json', ListCustomRoutingAcceleratorsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
