import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PhotoSchema } from '../components'

export const restMethodFlickrGalleriesGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.galleries.getPhotos',
  describeRoute({
    description: 'Returns a list of photos in a gallery.',
    operationId: 'getGalleryPhotosByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ photos: Schema.optionalKey(Schema.Array(PhotoSchema)) }),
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
    Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String, gallery_id: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
