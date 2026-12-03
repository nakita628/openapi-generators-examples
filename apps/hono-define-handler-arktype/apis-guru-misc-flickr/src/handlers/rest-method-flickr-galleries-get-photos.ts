import { Hono } from 'hono'
import { getRestMethodFlickrGalleriesGetPhotosHandler } from '../routes'

export const restMethodFlickrGalleriesGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.galleries.getPhotos',
  getRestMethodFlickrGalleriesGetPhotosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
