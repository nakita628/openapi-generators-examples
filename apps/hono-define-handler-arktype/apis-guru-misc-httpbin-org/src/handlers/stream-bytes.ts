import { Hono } from 'hono'
import { getStreamBytesNHandler } from '../routes'

export const streamBytesHandler = new Hono().get(
  '/stream-bytes/:n',
  getStreamBytesNHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
