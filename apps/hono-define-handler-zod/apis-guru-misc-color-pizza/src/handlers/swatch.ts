import { Hono } from 'hono'
import { getSwatchIndexHandler } from '../routes'

export const swatchHandler = new Hono().get(
  '/swatch/',
  getSwatchIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
