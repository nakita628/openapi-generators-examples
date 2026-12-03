import { Hono } from 'hono'
import { postSearchDatabasesByLFTagsHandler } from '../routes'

export const searchDatabasesByLfTagsHandler = new Hono().post(
  '/SearchDatabasesByLFTags',
  postSearchDatabasesByLFTagsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
