import { Hono } from 'hono'
import { getIdsHandler } from '../routes'

export const idsHandler = new Hono().get(
  '/ids',
  getIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
