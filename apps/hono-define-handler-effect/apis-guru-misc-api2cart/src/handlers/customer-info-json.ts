import { Hono } from 'hono'
import { getCustomerInfoJsonHandler } from '../routes'

export const customerInfoJsonHandler = new Hono().get(
  '/customer.info.json',
  getCustomerInfoJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
