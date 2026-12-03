import { Hono } from 'hono'
import {
  getCookiesHandler,
  getCookiesDeleteHandler,
  getCookiesSetHandler,
  getCookiesSetNameValueHandler,
} from '../routes'

export const cookiesHandler = new Hono()
  .get(
    '/cookies',
    getCookiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cookies/delete',
    getCookiesDeleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cookies/set',
    getCookiesSetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cookies/set/:name/:value',
    getCookiesSetNameValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
