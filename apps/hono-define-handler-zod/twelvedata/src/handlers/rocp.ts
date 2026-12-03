import { Hono } from 'hono'
import { getRocpHandler } from '../routes'

export const rocpHandler = new Hono().get(
  '/rocp',
  getRocpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
