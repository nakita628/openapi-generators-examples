import { Hono } from 'hono'
import { getColorsHandler } from '../routes'

export const colorsHandler = new Hono().get(
  '/colors',
  getColorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
