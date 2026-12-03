import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SizeSchema, StatSchema } from '../components'

export const restMethodFlickrPhotosGetSizesHandler = new Hono().get(
  '/rest?method=flickr.photos.getSizes',
  describeRoute({
    description: 'Returns photo sizes',
    operationId: 'getPhotoSizesByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  sizes: Schema.optionalKey(
                    Schema.Struct({
                      canblog: Schema.optionalKey(Schema.Number),
                      candownload: Schema.optionalKey(Schema.Number),
                      canprint: Schema.optionalKey(Schema.Number),
                      sizes: Schema.optionalKey(Schema.Array(SizeSchema)),
                    }),
                  ),
                  stat: Schema.optionalKey(StatSchema),
                }),
              ),
            ),
          },
        },
        description: 'Photo sizes',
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
