import { Hono } from 'hono'
import { getAroonoscHandler } from '../routes'

export const aroonoscHandler = new Hono().get(
  '/aroonosc',
  getAroonoscHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
