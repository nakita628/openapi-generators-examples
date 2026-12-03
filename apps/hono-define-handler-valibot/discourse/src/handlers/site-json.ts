import { Hono } from 'hono'
import { getSiteJsonHandler } from '../routes'

export const siteJsonHandler = new Hono().get(
  '/site.json',
  getSiteJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
