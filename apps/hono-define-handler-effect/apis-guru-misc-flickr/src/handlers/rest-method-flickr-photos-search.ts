import { Hono } from 'hono'
import { getRestMethodFlickrPhotosSearchHandler } from '../routes'

export const restMethodFlickrPhotosSearchHandler = new Hono().get(
  '/rest?method=flickr.photos.search',
  getRestMethodFlickrPhotosSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
