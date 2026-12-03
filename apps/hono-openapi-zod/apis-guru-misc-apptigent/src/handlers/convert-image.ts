import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

export const convertImageHandler = new Hono().post(
  '/ConvertImage',
  describeRoute({
    description: 'Convert an image from one format to another',
    operationId: 'ConvertImage',
    responses: {
      '200': {
        content: {
          'image/bmp': { schema: resolver(z.file()) },
          'image/gif': { schema: resolver(z.file()) },
          'image/jpeg': { schema: resolver(z.file()) },
          'image/png': { schema: resolver(z.file()) },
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
    z.object({
      file: z.file().meta({ description: 'Source image file' }),
      format: z
        .enum(['PNG', 'JPG', 'GIF', 'BMP', 'TIF'])
        .default('PNG')
        .meta({ description: 'Output file format' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
