import { Hono } from 'hono'
import { getRedirectNHandler } from '../routes'

export const redirectHandler = new Hono().get(
  '/redirect/:n',
  getRedirectNHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
