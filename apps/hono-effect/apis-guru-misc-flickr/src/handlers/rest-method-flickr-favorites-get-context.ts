import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const restMethodFlickrFavoritesGetContextHandler = new Hono().get(
  '/rest?method=flickr.favorites.getContext',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.String,
        photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        user_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
