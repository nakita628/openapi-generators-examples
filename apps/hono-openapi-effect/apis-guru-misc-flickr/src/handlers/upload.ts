import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const uploadHandler = new Hono().post(
  '/upload',
  describeRoute({
    description: 'Uploads a new photo to Flickr',
    operationId: 'uploadPhoto',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.String,
        content_type: Schema.optionalKey(Schema.Literals(['1', '2', '3'])),
        description: Schema.optionalKey(Schema.String),
        hidden: Schema.optionalKey(Schema.Literals(['1', '2'])),
        is_family: Schema.optionalKey(Schema.Literals(['0', '1'])),
        is_friend: Schema.optionalKey(Schema.Literals(['0', '1'])),
        is_public: Schema.optionalKey(Schema.Literals(['0', '1'])),
        photo: Schema.instanceOf(File),
        safety_level: Schema.optionalKey(Schema.Literals(['1', '2', '3'])),
        tags: Schema.optionalKey(Schema.String),
        title: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
