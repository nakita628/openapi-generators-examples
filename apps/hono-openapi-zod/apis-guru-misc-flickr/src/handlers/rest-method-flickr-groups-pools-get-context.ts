import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ContextPhotoSchema, StatSchema } from '../components'

export const restMethodFlickrGroupsPoolsGetContextHandler = new Hono().get(
  '/rest?method=flickr.groups.pools.getContext',
  describeRoute({
    description: 'Returns next and previous photos for a photo in a group pool',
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
      group_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
