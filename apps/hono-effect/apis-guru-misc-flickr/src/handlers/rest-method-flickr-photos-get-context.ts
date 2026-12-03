import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const restMethodFlickrPhotosGetContextHandler = new Hono().get(
  '/rest?method=flickr.photos.getContext',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.String,
        photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
