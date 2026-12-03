import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const restMethodFlickrPhotosetsGetContextHandler = new Hono().get(
  '/rest?method=flickr.photosets.getContext',
  sValidator(
    'query',
    v.object({
      api_key: v.string(),
      photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      photoset_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]+$/))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
