import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateAttemptedDeliverySchema,
  ResolveAttemptedDeliveryRedeliverSchema,
} from '../components'

export const tenantHandler = new Hono()
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery',
    sValidator('param', z.object({ tenant: z.string(), orderId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', CreateAttemptedDeliverySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery/resolution/redeliverorder',
    sValidator('param', z.object({ tenant: z.string(), orderId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', ResolveAttemptedDeliveryRedeliverSchema),
    (c) => { throw new Error('Not implemented') },
  )
