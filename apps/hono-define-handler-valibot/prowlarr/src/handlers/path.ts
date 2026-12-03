import { Hono } from 'hono'
import { getPathHandler } from '../routes'

export const pathHandler = new Hono().get(
  '/:path',
  getPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
