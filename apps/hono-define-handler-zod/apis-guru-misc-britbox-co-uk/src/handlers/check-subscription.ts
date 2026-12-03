import { Hono } from 'hono'
import { getCheckSubscriptionIdHandler } from '../routes'

export const checkSubscriptionHandler = new Hono().get(
  '/check-subscription/:id',
  getCheckSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
