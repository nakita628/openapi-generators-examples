import { Hono } from 'hono'
import { getPaymentsHandler } from '../routes'

export const paymentsHandler = new Hono().get(
  '/payments',
  getPaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
