import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const restMethodFlickrPhotosGetExifHandler = new Hono().get(
  '/rest?method=flickr.photos.getExif',
  sValidator(
    'query',
    v.object({
      api_key: v.string(),
      photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      secret: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
