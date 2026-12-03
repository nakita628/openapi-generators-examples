import { Hono } from 'hono'
import { getPointHandler } from '../routes'

export const pointHandler = new Hono().get(
  '/point',
  getPointHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
