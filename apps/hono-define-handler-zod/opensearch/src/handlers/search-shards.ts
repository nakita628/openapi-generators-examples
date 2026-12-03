import { Hono } from 'hono'
import { getSearchShardsHandler, postSearchShardsHandler } from '../routes'

export const searchShardsHandler = new Hono()
  .get(
    '/_search_shards',
    getSearchShardsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_search_shards',
    postSearchShardsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
