import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PhotoSchema } from '../components'

export const restMethodFlickrGroupsPoolsGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.groups.pools.getPhotos',
  describeRoute({
    description: 'Returns a list of pool photos for a given group',
    operationId: 'getGroupPhotosByID',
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
  validator(
    'query',
    z.object({
      api_key: z.string(),
      group_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
