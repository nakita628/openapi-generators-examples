import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      photoset_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]+$/))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
