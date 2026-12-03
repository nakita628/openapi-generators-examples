import { Hono } from 'hono'
import { getRestMethodFlickrPhotosGetSizesHandler } from '../routes'

export const restMethodFlickrPhotosGetSizesHandler = new Hono().get(
  '/rest?method=flickr.photos.getSizes',
  getRestMethodFlickrPhotosGetSizesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
