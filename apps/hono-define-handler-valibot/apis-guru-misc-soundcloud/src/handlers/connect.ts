import { Hono } from 'hono'
import { getConnectHandler } from '../routes'

export const connectHandler = new Hono().get(
  '/connect',
  getConnectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
