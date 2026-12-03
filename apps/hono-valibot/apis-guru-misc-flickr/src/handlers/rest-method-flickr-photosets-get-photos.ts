import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const restMethodFlickrPhotosetsGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.photosets.getPhotos',
  sValidator(
    'query',
    v.object({ api_key: v.string(), photoset_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
