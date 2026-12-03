import { Hono } from 'hono'
import { getRestMethodFlickrGroupsGetInfoHandler } from '../routes'

export const restMethodFlickrGroupsGetInfoHandler = new Hono().get(
  '/rest?method=flickr.groups.getInfo',
  getRestMethodFlickrGroupsGetInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
