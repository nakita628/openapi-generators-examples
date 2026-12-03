import { Hono } from 'hono'
import { getRestMethodFlickrGroupsPoolsGetPhotosHandler } from '../routes'

export const restMethodFlickrGroupsPoolsGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.groups.pools.getPhotos',
  getRestMethodFlickrGroupsPoolsGetPhotosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
