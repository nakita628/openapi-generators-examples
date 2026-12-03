import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const restMethodFlickrGalleriesGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.galleries.getPhotos',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String, gallery_id: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
