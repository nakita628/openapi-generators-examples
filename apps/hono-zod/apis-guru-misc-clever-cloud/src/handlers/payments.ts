import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const paymentsHandler = new Hono()
  .get(
    '/payments/assets/pay_button/:token/button.png',
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/payments/coupons/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/payments/providers', (c) => { throw new Error('Not implemented') })
  .get('/payments/tokens/stripe', (c) => { throw new Error('Not implemented') })
  .post('/payments/:bid/end/stripe', sValidator('param', z.object({ bid: z.string() })), (c) => { throw new Error('Not implemented') })
