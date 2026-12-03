import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BalanceCheckRequestSchema, PaymentMethodsRequestSchema } from '../components'

export const paymentMethodsHandler = new Hono()
  .post(
    '/paymentMethods',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentMethodsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentMethods/balance',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', BalanceCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
