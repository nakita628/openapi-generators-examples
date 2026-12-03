import { Hono } from 'hono'
import { getStreamHepHandler } from '../routes'

export const streamHandler = new Hono().get(
  '/stream/hep',
  getStreamHepHandler(async (c) => { throw new Error('Not implemented') }),
)
