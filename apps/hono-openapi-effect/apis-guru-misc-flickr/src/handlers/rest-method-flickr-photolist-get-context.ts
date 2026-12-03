import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ContextPhotoSchema, StatSchema } from '../components'

export const restMethodFlickrPhotolistGetContextHandler = new Hono().get(
  '/rest?method=flickr.photolist.getContext',
  describeRoute({
    description: 'Returns next and previous photos in a photo list',
    operationId: 'getPhotolistContextByID',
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
        photolist_id: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
