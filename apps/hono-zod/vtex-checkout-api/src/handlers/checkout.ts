import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const checkoutHandler = new Hono().get(
  '/checkout/changeToAnonymousUser/:orderFormId',
  sValidator(
    'param',
    z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') }),
  ),
  sValidator(
    'header',
    z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
