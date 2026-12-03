import { Hono } from 'hono'
import { getUltoscHandler } from '../routes'

export const ultoscHandler = new Hono().get(
  '/ultosc',
  getUltoscHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
