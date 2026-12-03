import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const checkoutHandler = new Hono().get(
  '/checkout/changeToAnonymousUser/:orderFormId',
  sValidator('param', type({ orderFormId: 'string' })),
  sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
