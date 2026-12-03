import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.partial(v.object({ photos: v.array(PhotoSchema) }))),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    v.object({
      api_key: v.string(),
      group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
