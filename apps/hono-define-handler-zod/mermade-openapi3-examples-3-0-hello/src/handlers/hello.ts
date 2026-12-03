import { Hono } from 'hono'
import { getHelloHandler } from '../routes'

export const helloHandler = new Hono().get(
  '/hello',
  getHelloHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
