import { Hono } from 'hono'
import { getRestMethodFlickrPhotosetsGetListHandler } from '../routes'

export const restMethodFlickrPhotosetsGetListHandler = new Hono().get(
  '/rest?method=flickr.photosets.getList',
  getRestMethodFlickrPhotosetsGetListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
