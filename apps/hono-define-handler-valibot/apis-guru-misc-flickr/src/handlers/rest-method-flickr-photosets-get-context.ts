import { Hono } from 'hono'
import { getRestMethodFlickrPhotosetsGetContextHandler } from '../routes'

export const restMethodFlickrPhotosetsGetContextHandler = new Hono().get(
  '/rest?method=flickr.photosets.getContext',
  getRestMethodFlickrPhotosetsGetContextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
