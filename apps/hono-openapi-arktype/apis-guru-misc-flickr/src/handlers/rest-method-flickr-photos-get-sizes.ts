import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SizeSchema, StatSchema } from '../components'

export const restMethodFlickrPhotosGetSizesHandler = new Hono().get(
  '/rest?method=flickr.photos.getSizes',
  describeRoute({
    description: 'Returns photo sizes',
    operationId: 'getPhotoSizesByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'sizes?': type({
                  'canblog?': 'number',
                  'candownload?': 'number',
                  'canprint?': 'number',
                  'sizes?': type(SizeSchema).array(),
                }),
                'stat?': StatSchema,
              }),
            ),
          },
        },
        description: 'Photo sizes',
      },
    },
    tags: ['Public'],
  }),
  validator('query', type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/) })),
  (c) => { throw new Error('Not implemented') },
)
