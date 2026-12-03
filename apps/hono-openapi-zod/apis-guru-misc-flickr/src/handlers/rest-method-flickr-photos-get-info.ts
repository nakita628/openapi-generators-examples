import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PhotoSchema, StatSchema } from '../components'

export const restMethodFlickrPhotosGetInfoHandler = new Hono().get(
  '/rest?method=flickr.photos.getInfo',
  describeRoute({
    description: 'Returns a photo',
    operationId: 'getPhotoByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({ photo: PhotoSchema.exactOptional(), stat: StatSchema.exactOptional() }),
            ),
          },
        },
        description: 'a photo',
      },
    },
    tags: ['Public'],
  }),
  validator('query', z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) })),
  (c) => { throw new Error('Not implemented') },
)
