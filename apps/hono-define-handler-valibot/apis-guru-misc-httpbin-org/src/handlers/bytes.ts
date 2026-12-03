import { Hono } from 'hono'
import { getBytesNHandler } from '../routes'

export const bytesHandler = new Hono().get(
  '/bytes/:n',
  getBytesNHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
