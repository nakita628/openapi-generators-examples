import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(z.object({ photos: z.array(PhotoSchema).exactOptional() })),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator('query', z.object({ api_key: z.string(), gallery_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
