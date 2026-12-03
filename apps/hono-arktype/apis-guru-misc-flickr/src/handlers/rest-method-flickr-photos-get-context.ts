import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const restMethodFlickrPhotosGetContextHandler = new Hono().get(
  '/rest?method=flickr.photos.getContext',
  sValidator('query', type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/) })),
  (c) => { throw new Error('Not implemented') },
)
