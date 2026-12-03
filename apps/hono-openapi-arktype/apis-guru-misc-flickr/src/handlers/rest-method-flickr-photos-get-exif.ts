import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StatSchema } from '../components'

export const restMethodFlickrPhotosGetExifHandler = new Hono().get(
  '/rest?method=flickr.photos.getExif',
  describeRoute({
    description:
      'Retrieves a list of EXIF/TIFF/GPS tags for a given photo. The calling user must have permission to view the photo.',
    operationId: 'getPhotoExifByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'photo?': type({
                  'camera?': 'string',
                  'exif?': type(
                    type({
                      'label?': 'string',
                      'raw?': type({ '_content?': 'string' }),
                      'tag?': 'string',
                      'tagspace?': 'string',
                      'tagspaceid?': 'string',
                    }),
                  ).array(),
                  'farm?': 'string',
                  'id?': 'string',
                  'secret?': 'string',
                  'server?': 'string',
                }),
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
    type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/), 'secret?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
