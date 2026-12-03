import { Hono } from 'hono'
import { getTopJsonHandler } from '../routes'

export const topJsonHandler = new Hono().get(
  '/top.json',
  getTopJsonHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
