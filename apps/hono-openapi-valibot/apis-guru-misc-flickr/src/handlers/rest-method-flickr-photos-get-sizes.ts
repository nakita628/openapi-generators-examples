import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  sizes: v.partial(
                    v.object({
                      canblog: v.number(),
                      candownload: v.number(),
                      canprint: v.number(),
                      sizes: v.array(SizeSchema),
                    }),
                  ),
                  stat: StatSchema,
                }),
              ),
            ),
          },
        },
        description: 'Photo sizes',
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
