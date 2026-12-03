import { Hono } from 'hono'
import { getRestMethodFlickrPhotosetsGetPhotosHandler } from '../routes'

export const restMethodFlickrPhotosetsGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.photosets.getPhotos',
  getRestMethodFlickrPhotosetsGetPhotosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
