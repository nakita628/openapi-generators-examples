import { Hono } from 'hono'
import { getRestMethodFlickrGroupsPoolsGetContextHandler } from '../routes'

export const restMethodFlickrGroupsPoolsGetContextHandler = new Hono().get(
  '/rest?method=flickr.groups.pools.getContext',
  getRestMethodFlickrGroupsPoolsGetContextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
