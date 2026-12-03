import { Hono } from 'hono'
import { getAtomicHandler } from '../routes'

export const atomicHandler = new Hono().get(
  '/atomic',
  getAtomicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
