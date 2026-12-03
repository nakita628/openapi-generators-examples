import { Hono } from 'hono'
import { getApoHandler } from '../routes'

export const apoHandler = new Hono().get(
  '/apo',
  getApoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
