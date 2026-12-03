import { Hono } from 'hono'
import {
  getUserContentByDateJsonHandler,
  getUserContentRecentJsonHandler,
  getUserContentUrlJsonHandler,
  getUserContentUserJsonHandler,
} from '../routes'

export const userContentHandler = new Hono()
  .get(
    '/user-content/by-date.json',
    getUserContentByDateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user-content/recent.json',
    getUserContentRecentJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user-content/url.json',
    getUserContentUrlJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user-content/user.json',
    getUserContentUserJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
