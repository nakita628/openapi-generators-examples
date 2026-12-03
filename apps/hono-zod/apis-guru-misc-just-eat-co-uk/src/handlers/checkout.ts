import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CheckoutUpdateRequestSchema } from '../components'

export const checkoutHandler = new Hono()
  .get(
    '/checkout/:tenant/:checkoutId',
    sValidator('param', z.object({ tenant: z.string(), checkoutId: z.string() })),
    sValidator('header', z.object({ 'user-agent': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/checkout/:tenant/:checkoutId',
    sValidator('param', z.object({ tenant: z.string(), checkoutId: z.string() })),
    sValidator('header', z.object({ 'user-agent': z.string() })),
    sValidator('json', CheckoutUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checkout/:tenant/:checkoutId/fulfilment/availabletimes',
    sValidator('param', z.object({ tenant: z.string(), checkoutId: z.string() })),
    sValidator('header', z.object({ 'user-agent': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
