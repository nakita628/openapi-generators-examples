import { Hono } from 'hono'
import { getCustomerAttributeListJsonHandler } from '../routes'

export const customerAttributeListJsonHandler = new Hono().get(
  '/customer.attribute.list.json',
  getCustomerAttributeListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
