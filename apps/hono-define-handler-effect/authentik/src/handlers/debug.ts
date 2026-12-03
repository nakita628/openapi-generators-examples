import { Hono } from 'hono'
import { postDebugLogIndexHandler } from '../routes'

export const debugHandler = new Hono().post(
  '/debug/log/',
  postDebugLogIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
