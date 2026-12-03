import { Hono } from 'hono'
import { getDeflateHandler } from '../routes'

export const deflateHandler = new Hono().get(
  '/deflate',
  getDeflateHandler(async (c) => { throw new Error('Not implemented') }),
)
