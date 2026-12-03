import { Hono } from 'hono'
import { getDenyHandler } from '../routes'

export const denyHandler = new Hono().get(
  '/deny',
  getDenyHandler(async (c) => { throw new Error('Not implemented') }),
)
