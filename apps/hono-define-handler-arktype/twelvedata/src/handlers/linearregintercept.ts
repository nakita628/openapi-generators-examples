import { Hono } from 'hono'
import { getLinearreginterceptHandler } from '../routes'

export const linearreginterceptHandler = new Hono().get(
  '/linearregintercept',
  getLinearreginterceptHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
