import { Hono } from 'hono'
import { getAdxHandler } from '../routes'

export const adxHandler = new Hono().get(
  '/adx',
  getAdxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
