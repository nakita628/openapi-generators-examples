import { Hono } from 'hono'
import { getBondsHandler } from '../routes'

export const bondsHandler = new Hono().get(
  '/bonds',
  getBondsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
