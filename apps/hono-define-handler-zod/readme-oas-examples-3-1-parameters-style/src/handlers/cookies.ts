import { Hono } from 'hono'
import { getCookiesHandler } from '../routes'

export const cookiesHandler = new Hono().get(
  '/cookies',
  getCookiesHandler(async (c, { cookie }) => { throw new Error('Not implemented') }),
)
