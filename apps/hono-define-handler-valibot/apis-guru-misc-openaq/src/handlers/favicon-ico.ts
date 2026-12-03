import { Hono } from 'hono'
import { getFaviconIcoHandler } from '../routes'

export const faviconIcoHandler = new Hono().get(
  '/favicon.ico',
  getFaviconIcoHandler(async (c) => { throw new Error('Not implemented') }),
)
