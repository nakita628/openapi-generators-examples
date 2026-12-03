import { Hono } from 'hono'
import { getDebugHandler } from '../routes'

export const debugHandler = new Hono().get(
  '/debug',
  getDebugHandler(async (c) => { throw new Error('Not implemented') }),
)
