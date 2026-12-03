import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'count?': type({ '_content?': 'string' }),
                'nextphoto?': ContextPhotoSchema,
                'prevphoto?': ContextPhotoSchema,
                'stat?': StatSchema,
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
    type({
      api_key: 'string',
      photo_id: type('string').and(/^[0-9]+$/),
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
