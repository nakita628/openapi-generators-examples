import { Hono } from 'hono'
import { getCallbacksHandler } from '../routes'

export const callbacksHandler = new Hono().get(
  '/callbacks',
  getCallbacksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
