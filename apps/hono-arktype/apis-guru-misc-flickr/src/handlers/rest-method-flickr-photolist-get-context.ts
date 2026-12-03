import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const restMethodFlickrPhotolistGetContextHandler = new Hono().get(
  '/rest?method=flickr.photolist.getContext',
  sValidator(
    'query',
    type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/), photolist_id: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
