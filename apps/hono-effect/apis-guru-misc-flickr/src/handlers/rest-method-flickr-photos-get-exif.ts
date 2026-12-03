import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const restMethodFlickrPhotosGetExifHandler = new Hono().get(
  '/rest?method=flickr.photos.getExif',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.String,
        photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        secret: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
