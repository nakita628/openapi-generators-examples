import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                licenses: z
                  .object({
                    license: z
                      .array(
                        z.object({
                          id: z.int().exactOptional(),
                          name: z.string().exactOptional(),
                          url: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                stat: StatSchema.exactOptional(),
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator('query', z.object({ api_key: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
