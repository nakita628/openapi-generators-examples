import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const checkoutHandler = new Hono().get(
  '/checkout/changeToAnonymousUser/:orderFormId',
  sValidator(
    'param',
    v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
  ),
  sValidator(
    'header',
    v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
