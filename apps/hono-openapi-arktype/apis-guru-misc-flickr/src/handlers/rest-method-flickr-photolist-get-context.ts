import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ContextPhotoSchema, StatSchema } from '../components'

export const restMethodFlickrPhotolistGetContextHandler = new Hono().get(
  '/rest?method=flickr.photolist.getContext',
  describeRoute({
    description: 'Returns next and previous photos in a photo list',
    operationId: 'getPhotolistContextByID',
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
    type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/), photolist_id: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
