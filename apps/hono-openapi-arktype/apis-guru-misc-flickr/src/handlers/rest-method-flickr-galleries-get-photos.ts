import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

export const restMethodFlickrGalleriesGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.galleries.getPhotos',
  describeRoute({
    description: 'Returns a list of photos in a gallery.',
    operationId: 'getGalleryPhotosByID',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type({ 'photos?': type(PhotoSchema).array() })) },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator('query', type({ api_key: 'string', gallery_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
