import { Hono } from 'hono'

export const commerceHandler = new Hono().get(
  '/commerce/payment-accounts/2026-09/status',
  (c) => { throw new Error('Not implemented') },
)
