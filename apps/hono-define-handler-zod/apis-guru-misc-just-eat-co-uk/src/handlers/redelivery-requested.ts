import { Hono } from 'hono'
import { putRedeliveryRequestedHandler } from '../routes'

export const redeliveryRequestedHandler = new Hono().put(
  '/redelivery-requested',
  putRedeliveryRequestedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
