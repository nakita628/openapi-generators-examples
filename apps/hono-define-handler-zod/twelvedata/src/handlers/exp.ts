import { Hono } from 'hono'
import { getExpHandler } from '../routes'

export const expHandler = new Hono().get(
  '/exp',
  getExpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
