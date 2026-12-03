import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ContextPhotoSchema, StatSchema } from '../components'

export const restMethodFlickrPhotosetsGetContextHandler = new Hono().get(
  '/rest?method=flickr.photosets.getContext',
  describeRoute({
    description: 'Returns next and previous photos for a photo in a set',
    operationId: 'getAlbumContextByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  count: Schema.optionalKey(
                    Schema.Struct({ _content: Schema.optionalKey(Schema.String) }),
                  ),
                  nextphoto: Schema.optionalKey(ContextPhotoSchema),
                  prevphoto: Schema.optionalKey(ContextPhotoSchema),
                  stat: Schema.optionalKey(StatSchema),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.String,
        photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        photoset_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]+$/))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
