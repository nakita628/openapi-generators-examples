import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AnchoreImageListSchema, ApiErrorResponseSchema } from '../components'

export const importHandler = new Hono().post(
  '/import/images',
  describeRoute({
    operationId: 'import_image_archive',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(AnchoreImageListSchema) } },
        description: 'Successfully imported image to the engine',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
        description: 'Internal Error',
      },
    },
    summary:
      'Import an anchore image tar.gz archive file. This is a deprecated API replaced by the "/imports/images" route',
    tags: ['Import'],
  }),
  validator(
    'form',
    v.object({ archive_file: v.pipe(v.file(), v.description('anchore image tar archive.')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
