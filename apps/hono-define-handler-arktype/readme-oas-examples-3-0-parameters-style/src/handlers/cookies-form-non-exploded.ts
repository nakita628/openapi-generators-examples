import { Hono } from 'hono'
import { getCookiesFormNonExplodedHandler } from '../routes'

export const cookiesFormNonExplodedHandler = new Hono().get(
  '/cookies#formNonExploded',
  getCookiesFormNonExplodedHandler(async (c, { cookie }) => { throw new Error('Not implemented') }),
)
