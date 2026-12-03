import { Hono } from 'hono'
import { getAreasHandler } from '../routes'

export const areasHandler = new Hono().get(
  '/areas',
  getAreasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
