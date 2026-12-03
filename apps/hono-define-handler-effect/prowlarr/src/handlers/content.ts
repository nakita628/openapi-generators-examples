import { Hono } from 'hono'
import { getContentPathHandler } from '../routes'

export const contentHandler = new Hono().get(
  '/content/:path',
  getContentPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
