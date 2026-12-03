import { Hono } from 'hono'
import { getTest2Handler } from '../routes'

export const test2Handler = new Hono().get(
  '/test2',
  getTest2Handler(async (c) => { throw new Error('Not implemented') }),
)
