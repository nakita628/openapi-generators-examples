import { Hono } from 'hono'
import { getAroonHandler } from '../routes'

export const aroonHandler = new Hono().get(
  '/aroon',
  getAroonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
