import { Hono } from 'hono'
import { getEndpointsMessagingSessionHandler } from '../routes'

export const endpointsHandler = new Hono().get(
  '/endpoints/messaging-session',
  getEndpointsMessagingSessionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
