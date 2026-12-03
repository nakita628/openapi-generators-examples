import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const restMethodFlickrFavoritesGetContextHandler = new Hono().get(
  '/rest?method=flickr.favorites.getContext',
  sValidator(
    'query',
    type({
      api_key: 'string',
      photo_id: type('string').and(/^[0-9]+$/),
      'user_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
