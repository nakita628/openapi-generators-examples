import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CreateAttemptedDeliverySchema,
  ResolveAttemptedDeliveryRedeliverSchema,
} from '../components'

export const tenantHandler = new Hono()
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery',
    tbValidator('param', Type.Object({ tenant: Type.String(), orderId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', CreateAttemptedDeliverySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery/resolution/redeliverorder',
    tbValidator('param', Type.Object({ tenant: Type.String(), orderId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', ResolveAttemptedDeliveryRedeliverSchema),
    (c) => { throw new Error('Not implemented') },
  )
