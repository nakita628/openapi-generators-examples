import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type({ 'photo?': PhotoSchema, 'stat?': StatSchema })),
          },
        },
        description: 'a photo',
      },
    },
    tags: ['Public'],
  }),
  validator('query', type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/) })),
  (c) => { throw new Error('Not implemented') },
)
