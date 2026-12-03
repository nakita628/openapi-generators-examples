import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

export const restMethodFlickrPhotosetsGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.photosets.getPhotos',
  describeRoute({
    description: 'Returns a list of photos in an album.',
    operationId: 'getAlbumByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ 'photoset?': type(PhotoSchema).array() })),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator('query', type({ api_key: 'string', photoset_id: type('string').and(/^[0-9]+$/) })),
  (c) => { throw new Error('Not implemented') },
)
