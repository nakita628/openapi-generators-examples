import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(z.object({ photoset: z.array(PhotoSchema).exactOptional() })),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator('query', z.object({ api_key: z.string(), photoset_id: z.string().regex(/^[0-9]+$/) })),
  (c) => { throw new Error('Not implemented') },
)
