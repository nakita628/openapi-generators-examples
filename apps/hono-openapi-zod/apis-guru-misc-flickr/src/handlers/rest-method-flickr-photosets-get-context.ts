import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ContextPhotoSchema, StatSchema } from '../components'

export const restMethodFlickrPhotosetsGetContextHandler = new Hono().get(
  '/rest?method=flickr.photosets.getContext',
  describeRoute({
    description: 'Returns next and previous photos for a photo in a set',
    operationId: 'getAlbumContextByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
                nextphoto: ContextPhotoSchema.exactOptional(),
                prevphoto: ContextPhotoSchema.exactOptional(),
                stat: StatSchema.exactOptional(),
              }),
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
    z.object({
      api_key: z.string(),
      photo_id: z.string().regex(/^[0-9]+$/),
      photoset_id: z
        .string()
        .regex(/^[0-9]+$/)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
