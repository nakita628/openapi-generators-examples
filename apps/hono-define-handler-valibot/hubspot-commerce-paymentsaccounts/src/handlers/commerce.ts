import { Hono } from 'hono'
import { getCommercePaymentAccounts202609StatusHandler } from '../routes'

export const commerceHandler = new Hono().get(
  '/commerce/payment-accounts/2026-09/status',
  getCommercePaymentAccounts202609StatusHandler(async (c) => { throw new Error('Not implemented') }),
)
