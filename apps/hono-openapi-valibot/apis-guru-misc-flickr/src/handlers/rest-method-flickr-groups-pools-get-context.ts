import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  count: v.partial(v.object({ _content: v.string() })),
                  nextphoto: ContextPhotoSchema,
                  prevphoto: ContextPhotoSchema,
                  stat: StatSchema,
                }),
              ),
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
    v.object({
      api_key: v.string(),
      photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
