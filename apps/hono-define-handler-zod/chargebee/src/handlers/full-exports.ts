import { Hono } from 'hono'
import { getFullExportsStatusHandler } from '../routes'

export const fullExportsHandler = new Hono().get(
  '/full_exports/status',
  getFullExportsStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
