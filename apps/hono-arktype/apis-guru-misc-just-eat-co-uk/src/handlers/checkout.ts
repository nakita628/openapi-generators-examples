import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CheckoutUpdateRequestSchema } from '../components'

export const checkoutHandler = new Hono()
  .get(
    '/checkout/:tenant/:checkoutId',
    sValidator('param', type({ tenant: 'string', checkoutId: 'string' })),
    sValidator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/checkout/:tenant/:checkoutId',
    sValidator('param', type({ tenant: 'string', checkoutId: 'string' })),
    sValidator('header', type({ 'user-agent': 'string' })),
    sValidator('json', CheckoutUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checkout/:tenant/:checkoutId/fulfilment/availabletimes',
    sValidator('param', type({ tenant: 'string', checkoutId: 'string' })),
    sValidator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
