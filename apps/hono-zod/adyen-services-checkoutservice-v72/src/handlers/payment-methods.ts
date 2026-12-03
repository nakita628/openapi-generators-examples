import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BalanceCheckRequestSchema, PaymentMethodsRequestSchema } from '../components'

export const paymentMethodsHandler = new Hono()
  .post(
    '/paymentMethods',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentMethodsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentMethods/balance',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', BalanceCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
