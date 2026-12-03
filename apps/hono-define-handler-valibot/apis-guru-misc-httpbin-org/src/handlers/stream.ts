import { Hono } from 'hono'
import { getStreamNHandler } from '../routes'

export const streamHandler = new Hono().get(
  '/stream/:n',
  getStreamNHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
