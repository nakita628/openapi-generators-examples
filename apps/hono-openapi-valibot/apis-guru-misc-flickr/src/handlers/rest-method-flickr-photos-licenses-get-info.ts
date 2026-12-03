import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  licenses: v.partial(
                    v.object({
                      license: v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(v.number(), v.integer()),
                            name: v.string(),
                            url: v.string(),
                          }),
                        ),
                      ),
                    }),
                  ),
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
  validator('query', v.object({ api_key: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
