import { Hono } from 'hono'
import { getRestMethodFlickrPhotosGetExifHandler } from '../routes'

export const restMethodFlickrPhotosGetExifHandler = new Hono().get(
  '/rest?method=flickr.photos.getExif',
  getRestMethodFlickrPhotosGetExifHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
