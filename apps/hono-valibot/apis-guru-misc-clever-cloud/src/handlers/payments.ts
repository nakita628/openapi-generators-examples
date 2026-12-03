import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const paymentsHandler = new Hono()
  .get(
    '/payments/assets/pay_button/:token/button.png',
    sValidator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/payments/coupons/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/payments/providers', (c) => { throw new Error('Not implemented') })
  .get('/payments/tokens/stripe', (c) => { throw new Error('Not implemented') })
  .post('/payments/:bid/end/stripe', sValidator('param', v.object({ bid: v.string() })), (c) => { throw new Error('Not implemented') })
