import { Hono } from 'hono'
import { getSarHandler } from '../routes'

export const sarHandler = new Hono().get(
  '/sar',
  getSarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
