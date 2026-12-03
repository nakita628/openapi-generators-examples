import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const paymentsHandler = new Hono()
  .get(
    '/payments/assets/pay_button/:token/button.png',
    sValidator('param', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/payments/coupons/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/payments/providers', (c) => { throw new Error('Not implemented') })
  .get('/payments/tokens/stripe', (c) => { throw new Error('Not implemented') })
  .post('/payments/:bid/end/stripe', sValidator('param', type({ bid: 'string' })), (c) => { throw new Error('Not implemented') })
