import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const restMethodFlickrPhotolistGetContextHandler = new Hono().get(
  '/rest?method=flickr.photolist.getContext',
  sValidator(
    'query',
    v.object({
      api_key: v.string(),
      photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      photolist_id: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
