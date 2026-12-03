import { Hono } from 'hono'
import { getWillrHandler } from '../routes'

export const willrHandler = new Hono().get(
  '/willr',
  getWillrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
