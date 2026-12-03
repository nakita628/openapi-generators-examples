import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BalanceCheckRequestSchema, PaymentMethodsRequestSchema } from '../components'

export const paymentMethodsHandler = new Hono()
  .post(
    '/paymentMethods',
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', PaymentMethodsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentMethods/balance',
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', BalanceCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
