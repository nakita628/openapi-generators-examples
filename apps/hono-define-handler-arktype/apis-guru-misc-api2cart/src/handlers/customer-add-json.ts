import { Hono } from 'hono'
import { postCustomerAddJsonHandler } from '../routes'

export const customerAddJsonHandler = new Hono().post(
  '/customer.add.json',
  postCustomerAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
