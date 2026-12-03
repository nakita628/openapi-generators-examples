import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                photo: z
                  .object({
                    camera: z.string().exactOptional(),
                    exif: z
                      .array(
                        z.object({
                          label: z.string().exactOptional(),
                          raw: z.object({ _content: z.string().exactOptional() }).exactOptional(),
                          tag: z.string().exactOptional(),
                          tagspace: z.string().exactOptional(),
                          tagspaceid: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    farm: z.string().exactOptional(),
                    id: z.string().exactOptional(),
                    secret: z.string().exactOptional(),
                    server: z.string().exactOptional(),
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
  validator(
    'query',
    z.object({
      api_key: z.string(),
      photo_id: z.string().regex(/^[0-9]+$/),
      secret: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
