import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StatSchema } from '../components'

export const restMethodFlickrPhotosLicensesGetInfoHandler = new Hono().get(
  '/rest?method=flickr.photos.licenses.getInfo',
  describeRoute({
    description: 'Fetches a list of available photo licenses for Flickr',
    operationId: 'getLicenseByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'licenses?': type({
                  'license?': type(
                    type({ 'id?': 'number.integer', 'name?': 'string', 'url?': 'string' }),
                  ).array(),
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
  validator('query', type({ api_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
