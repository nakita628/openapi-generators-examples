import { Hono } from 'hono'
import { getCookiesFormExplodedHandler } from '../routes'

export const cookiesFormExplodedHandler = new Hono().get(
  '/cookies#formExploded',
  getCookiesFormExplodedHandler(async (c, { cookie }) => { throw new Error('Not implemented') }),
)
