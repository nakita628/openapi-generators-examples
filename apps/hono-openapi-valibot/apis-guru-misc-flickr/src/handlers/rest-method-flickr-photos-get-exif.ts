import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  photo: v.partial(
                    v.object({
                      camera: v.string(),
                      exif: v.array(
                        v.partial(
                          v.object({
                            label: v.string(),
                            raw: v.partial(v.object({ _content: v.string() })),
                            tag: v.string(),
                            tagspace: v.string(),
                            tagspaceid: v.string(),
                          }),
                        ),
                      ),
                      farm: v.string(),
                      id: v.string(),
                      secret: v.string(),
                      server: v.string(),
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
  validator(
    'query',
    v.object({
      api_key: v.string(),
      photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      secret: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
