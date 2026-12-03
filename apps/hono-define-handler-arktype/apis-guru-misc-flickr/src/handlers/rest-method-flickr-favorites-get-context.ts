import { Hono } from 'hono'
import { getRestMethodFlickrFavoritesGetContextHandler } from '../routes'

export const restMethodFlickrFavoritesGetContextHandler = new Hono().get(
  '/rest?method=flickr.favorites.getContext',
  getRestMethodFlickrFavoritesGetContextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
