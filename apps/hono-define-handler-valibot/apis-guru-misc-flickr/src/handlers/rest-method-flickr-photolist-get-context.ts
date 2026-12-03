import { Hono } from 'hono'
import { getRestMethodFlickrPhotolistGetContextHandler } from '../routes'

export const restMethodFlickrPhotolistGetContextHandler = new Hono().get(
  '/rest?method=flickr.photolist.getContext',
  getRestMethodFlickrPhotolistGetContextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
