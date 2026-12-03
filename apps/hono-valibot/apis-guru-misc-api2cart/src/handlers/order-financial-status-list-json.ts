import { Hono } from 'hono'

export const orderFinancialStatusListJsonHandler = new Hono().get(
  '/order.financial_status.list.json',
  (c) => { throw new Error('Not implemented') },
)
