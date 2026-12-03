import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BalanceCheckRequestSchema, PaymentMethodsRequestSchema } from '../components'

export const paymentMethodsHandler = new Hono()
  .post(
    '/paymentMethods',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentMethodsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentMethods/balance',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', BalanceCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
