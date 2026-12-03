import { Hono } from 'hono'
import { getTestHandler } from '../routes'

export const testHandler = new Hono().get(
  '/test',
  getTestHandler(async (c) => { throw new Error('Not implemented') }),
)
