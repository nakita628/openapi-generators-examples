import { Hono } from 'hono'
import { getNameAuthoritiesHandler } from '../routes'

export const nameAuthoritiesHandler = new Hono().get(
  '/nameAuthorities',
  getNameAuthoritiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
