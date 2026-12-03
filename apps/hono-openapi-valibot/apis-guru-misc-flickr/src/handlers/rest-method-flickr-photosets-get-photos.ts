import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PhotoSchema } from '../components'

export const restMethodFlickrPhotosetsGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.photosets.getPhotos',
  describeRoute({
    description: 'Returns a list of photos in an album.',
    operationId: 'getAlbumByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ photoset: v.array(PhotoSchema) }))),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    v.object({ api_key: v.string(), photoset_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
