import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ContextPhotoSchema, StatSchema } from '../components'

export const restMethodFlickrFavoritesGetContextHandler = new Hono().get(
  '/rest?method=flickr.favorites.getContext',
  describeRoute({
    description: "Returns next and previous favorites for a photo in a user's favorites",
    operationId: 'getFavoritesContextByID',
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
      user_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
