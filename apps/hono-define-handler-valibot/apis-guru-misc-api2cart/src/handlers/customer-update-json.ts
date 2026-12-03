import { Hono } from 'hono'
import { putCustomerUpdateJsonHandler } from '../routes'

export const customerUpdateJsonHandler = new Hono().put(
  '/customer.update.json',
  putCustomerUpdateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
