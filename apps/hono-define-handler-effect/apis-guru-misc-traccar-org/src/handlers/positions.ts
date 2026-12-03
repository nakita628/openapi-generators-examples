import { Hono } from 'hono'
import { getPositionsHandler } from '../routes'

export const positionsHandler = new Hono().get(
  '/positions',
  getPositionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
