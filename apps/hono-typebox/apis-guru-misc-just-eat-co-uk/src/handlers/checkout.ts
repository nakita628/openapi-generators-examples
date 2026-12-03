import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CheckoutUpdateRequestSchema } from '../components'

export const checkoutHandler = new Hono()
  .get(
    '/checkout/:tenant/:checkoutId',
    tbValidator('param', Type.Object({ tenant: Type.String(), checkoutId: Type.String() })),
    tbValidator('header', Type.Object({ 'user-agent': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/checkout/:tenant/:checkoutId',
    tbValidator('param', Type.Object({ tenant: Type.String(), checkoutId: Type.String() })),
    tbValidator('header', Type.Object({ 'user-agent': Type.String() })),
    tbValidator('json', CheckoutUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checkout/:tenant/:checkoutId/fulfilment/availabletimes',
    tbValidator('param', Type.Object({ tenant: Type.String(), checkoutId: Type.String() })),
    tbValidator('header', Type.Object({ 'user-agent': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
