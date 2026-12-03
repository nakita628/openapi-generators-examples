import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CheckoutUpdateRequestSchema } from '../components'

export const checkoutHandler = new Hono()
  .get(
    '/checkout/:tenant/:checkoutId',
    sValidator('param', v.object({ tenant: v.string(), checkoutId: v.string() })),
    sValidator('header', v.object({ 'user-agent': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/checkout/:tenant/:checkoutId',
    sValidator('param', v.object({ tenant: v.string(), checkoutId: v.string() })),
    sValidator('header', v.object({ 'user-agent': v.string() })),
    sValidator('json', CheckoutUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checkout/:tenant/:checkoutId/fulfilment/availabletimes',
    sValidator('param', v.object({ tenant: v.string(), checkoutId: v.string() })),
    sValidator('header', v.object({ 'user-agent': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
