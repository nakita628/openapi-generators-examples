import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.partial(v.object({ photos: v.array(PhotoSchema) }))),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator('query', v.object({ api_key: v.string(), gallery_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
