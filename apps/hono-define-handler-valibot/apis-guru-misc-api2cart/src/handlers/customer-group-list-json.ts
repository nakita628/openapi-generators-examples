import { Hono } from 'hono'
import { getCustomerGroupListJsonHandler } from '../routes'

export const customerGroupListJsonHandler = new Hono().get(
  '/customer.group.list.json',
  getCustomerGroupListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
