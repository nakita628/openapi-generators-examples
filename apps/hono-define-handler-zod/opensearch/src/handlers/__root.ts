import { Hono } from 'hono'
import { getHandler, headHandler } from '../routes'

export const rootHandler = new Hono()
  .get(
    '/',
    getHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/',
    headHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
