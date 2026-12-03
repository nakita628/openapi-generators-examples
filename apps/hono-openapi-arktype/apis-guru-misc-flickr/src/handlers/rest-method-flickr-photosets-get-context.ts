import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'photoset_id?': type('string').and(/^[0-9]+$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
