import { Hono } from 'hono'
import { getEtagEtagHandler } from '../routes'

export const etagHandler = new Hono().get(
  '/etag/:etag',
  getEtagEtagHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
