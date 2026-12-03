import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StatSchema } from '../components'

export const restMethodFlickrPhotosGetExifHandler = new Hono().get(
  '/rest?method=flickr.photos.getExif',
  describeRoute({
    description:
      'Retrieves a list of EXIF/TIFF/GPS tags for a given photo. The calling user must have permission to view the photo.',
    operationId: 'getPhotoExifByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  photo: Schema.optionalKey(
                    Schema.Struct({
                      camera: Schema.optionalKey(Schema.String),
                      exif: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            label: Schema.optionalKey(Schema.String),
                            raw: Schema.optionalKey(
                              Schema.Struct({ _content: Schema.optionalKey(Schema.String) }),
                            ),
                            tag: Schema.optionalKey(Schema.String),
                            tagspace: Schema.optionalKey(Schema.String),
                            tagspaceid: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                      farm: Schema.optionalKey(Schema.String),
                      id: Schema.optionalKey(Schema.String),
                      secret: Schema.optionalKey(Schema.String),
                      server: Schema.optionalKey(Schema.String),
                    }),
                  ),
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
        secret: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
