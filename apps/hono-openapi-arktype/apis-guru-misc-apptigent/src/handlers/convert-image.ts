import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OutputStringSchema } from '../components'

export const convertImageHandler = new Hono().post(
  '/ConvertImage',
  describeRoute({
    description: 'Convert an image from one format to another',
    operationId: 'ConvertImage',
    responses: {
      '200': {
        content: {
          'image/bmp': { schema: resolver(type('File')) },
          'image/gif': { schema: resolver(type('File')) },
          'image/jpeg': { schema: resolver(type('File')) },
          'image/png': { schema: resolver(type('File')) },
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
    type({
      file: type('File').describe('Source image file'),
      format: type("'PNG' | 'JPG' | 'GIF' | 'BMP' | 'TIF'").describe('Output file format'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
