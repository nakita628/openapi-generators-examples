import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                sizes: z
                  .object({
                    canblog: z.number().exactOptional(),
                    candownload: z.number().exactOptional(),
                    canprint: z.number().exactOptional(),
                    sizes: z.array(SizeSchema).exactOptional(),
                  })
                  .exactOptional(),
                stat: StatSchema.exactOptional(),
              }),
            ),
          },
        },
        description: 'Photo sizes',
      },
    },
    tags: ['Public'],
  }),
  validator('query', z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) })),
  (c) => { throw new Error('Not implemented') },
)
