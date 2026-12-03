import { Hono } from 'hono'
import { getCustomerFindJsonHandler } from '../routes'

export const customerFindJsonHandler = new Hono().get(
  '/customer.find.json',
  getCustomerFindJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
