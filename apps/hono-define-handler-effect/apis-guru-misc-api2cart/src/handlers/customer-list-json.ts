import { Hono } from 'hono'
import { getCustomerListJsonHandler } from '../routes'

export const customerListJsonHandler = new Hono().get(
  '/customer.list.json',
  getCustomerListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
