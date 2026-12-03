import { Hono } from 'hono'
import { getRestMethodFlickrPhotosGetContextHandler } from '../routes'

export const restMethodFlickrPhotosGetContextHandler = new Hono().get(
  '/rest?method=flickr.photos.getContext',
  getRestMethodFlickrPhotosGetContextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
