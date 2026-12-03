import { Hono } from 'hono'
import { getConnectHandler } from '../routes'

export const connectHandler = new Hono().get(
  '/connect',
  getConnectHandler(async (c) => { throw new Error('Not implemented') }),
)
