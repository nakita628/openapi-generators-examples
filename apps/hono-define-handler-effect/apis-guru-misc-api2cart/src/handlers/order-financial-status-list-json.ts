import { Hono } from 'hono'
import { getOrderFinancialStatusListJsonHandler } from '../routes'

export const orderFinancialStatusListJsonHandler = new Hono().get(
  '/order.financial_status.list.json',
  getOrderFinancialStatusListJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
