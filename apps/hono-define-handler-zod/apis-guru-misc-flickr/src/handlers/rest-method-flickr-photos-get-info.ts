import { Hono } from 'hono'
import { getRestMethodFlickrPhotosGetInfoHandler } from '../routes'

export const restMethodFlickrPhotosGetInfoHandler = new Hono().get(
  '/rest?method=flickr.photos.getInfo',
  getRestMethodFlickrPhotosGetInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
