import { Hono } from 'hono'
import { getSearchHandler, getSearchMembersHandler } from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search',
    getSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/members',
    getSearchMembersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
