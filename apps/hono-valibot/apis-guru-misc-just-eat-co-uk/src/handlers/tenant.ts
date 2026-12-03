import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateAttemptedDeliverySchema,
  ResolveAttemptedDeliveryRedeliverSchema,
} from '../components'

export const tenantHandler = new Hono()
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery',
    sValidator('param', v.object({ tenant: v.string(), orderId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', CreateAttemptedDeliverySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery/resolution/redeliverorder',
    sValidator('param', v.object({ tenant: v.string(), orderId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', ResolveAttemptedDeliveryRedeliverSchema),
    (c) => { throw new Error('Not implemented') },
  )
