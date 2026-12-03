import { Hono } from 'hono'
import { getCustomerCountJsonHandler } from '../routes'

export const customerCountJsonHandler = new Hono().get(
  '/customer.count.json',
  getCustomerCountJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
