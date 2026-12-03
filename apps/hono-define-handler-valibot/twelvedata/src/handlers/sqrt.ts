import { Hono } from 'hono'
import { getSqrtHandler } from '../routes'

export const sqrtHandler = new Hono().get(
  '/sqrt',
  getSqrtHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
