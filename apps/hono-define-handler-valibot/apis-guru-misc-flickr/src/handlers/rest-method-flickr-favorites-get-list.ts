import { Hono } from 'hono'
import { getRestMethodFlickrFavoritesGetListHandler } from '../routes'

export const restMethodFlickrFavoritesGetListHandler = new Hono().get(
  '/rest?method=flickr.favorites.getList',
  getRestMethodFlickrFavoritesGetListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
