import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PhotoSchema, StatSchema } from '../components'

export const restMethodFlickrPhotosGetInfoHandler = new Hono().get(
  '/rest?method=flickr.photos.getInfo',
  describeRoute({
    description: 'Returns a photo',
    operationId: 'getPhotoByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ photo: PhotoSchema, stat: StatSchema }))),
          },
        },
        description: 'a photo',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    v.object({ api_key: v.string(), photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
