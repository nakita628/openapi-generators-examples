import { Hono } from 'hono'
import { postCustomerGroupAddJsonHandler } from '../routes'

export const customerGroupAddJsonHandler = new Hono().post(
  '/customer.group.add.json',
  postCustomerGroupAddJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
