import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateAttemptedDeliverySchema,
  ResolveAttemptedDeliveryRedeliverSchema,
} from '../components'

export const tenantHandler = new Hono()
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery',
    sValidator('param', type({ tenant: 'string', orderId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', CreateAttemptedDeliverySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery/resolution/redeliverorder',
    sValidator('param', type({ tenant: 'string', orderId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', ResolveAttemptedDeliveryRedeliverSchema),
    (c) => { throw new Error('Not implemented') },
  )
