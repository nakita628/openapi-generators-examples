import { Hono } from 'hono'
import { getJsonHandler } from '../routes'

export const jsonHandler = new Hono().get(
  '/json',
  getJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
