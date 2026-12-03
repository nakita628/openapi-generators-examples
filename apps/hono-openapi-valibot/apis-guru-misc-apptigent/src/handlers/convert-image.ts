import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OutputStringSchema } from '../components'

export const convertImageHandler = new Hono().post(
  '/ConvertImage',
  describeRoute({
    description: 'Convert an image from one format to another',
    operationId: 'ConvertImage',
    responses: {
      '200': {
        content: {
          'image/bmp': { schema: resolver(v.file()) },
          'image/gif': { schema: resolver(v.file()) },
          'image/jpeg': { schema: resolver(v.file()) },
          'image/png': { schema: resolver(v.file()) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'image/bmp': { schema: resolver(OutputStringSchema) },
          'image/gif': { schema: resolver(OutputStringSchema) },
          'image/jpeg': { schema: resolver(OutputStringSchema) },
          'image/png': { schema: resolver(OutputStringSchema) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Files - Convert Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    v.object({
      file: v.pipe(v.file(), v.description('Source image file')),
      format: v.pipe(
        v.optional(v.picklist(['PNG', 'JPG', 'GIF', 'BMP', 'TIF']), 'PNG'),
        v.description('Output file format'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
