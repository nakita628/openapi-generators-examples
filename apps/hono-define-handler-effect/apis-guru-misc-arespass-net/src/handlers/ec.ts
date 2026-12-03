import { Hono } from 'hono'
import { getEcHandler } from '../routes'

export const ecHandler = new Hono().get(
  '/ec',
  getEcHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
