import { Hono } from 'hono'
import {
  getSearchArticlesQueryQueryHandler,
  getSearchListsQueryQueryHandler,
  getSearchPublicationsQueryQueryHandler,
  getSearchTagsQueryQueryHandler,
  getSearchUsersQueryQueryHandler,
} from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/articles?query=:query',
    getSearchArticlesQueryQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/lists?query=:query',
    getSearchListsQueryQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/publications?query=:query',
    getSearchPublicationsQueryQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/tags?query=:query',
    getSearchTagsQueryQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/users?query=:query',
    getSearchUsersQueryQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
