import { Hono } from 'hono'
import { getRoutingNumbersHandler } from '../routes'

export const routingNumbersHandler = new Hono().get(
  '/routing_numbers',
  getRoutingNumbersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
