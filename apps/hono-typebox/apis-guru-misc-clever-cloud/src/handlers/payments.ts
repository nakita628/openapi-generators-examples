import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const paymentsHandler = new Hono()
  .get(
    '/payments/assets/pay_button/:token/button.png',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/coupons/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/payments/providers', (c) => { throw new Error('Not implemented') })
  .get('/payments/tokens/stripe', (c) => { throw new Error('Not implemented') })
  .post(
    '/payments/:bid/end/stripe',
    tbValidator('param', Type.Object({ bid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
