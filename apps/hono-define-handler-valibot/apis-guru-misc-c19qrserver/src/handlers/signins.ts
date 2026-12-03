import { Hono } from 'hono'
import { getSigninsHandler } from '../routes'

export const signinsHandler = new Hono().get(
  '/signins',
  getSigninsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
