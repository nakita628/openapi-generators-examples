import { Hono } from 'hono'
import { getSearchHandler, getSearchMembersIndexHandler } from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search',
    getSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/members/',
    getSearchMembersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
