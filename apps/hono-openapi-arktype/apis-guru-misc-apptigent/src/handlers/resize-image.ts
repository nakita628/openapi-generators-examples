import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OutputStringSchema } from '../components'

export const resizeImageHandler = new Hono().post(
  '/ResizeImage',
  describeRoute({
    description: 'Resize an image',
    operationId: 'ResizeImage',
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
    summary: 'Files - Resize Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    type({
      algorithm: type(
        "'Bicubic (default)' | 'Bilinear' | 'Cubic (Box)' | 'Cubic (Catmull-Rom)' | 'Cubic (Hermite)' | 'Cubic (Spline)' | 'Nearest Neighbor' | 'Sinc (Lanczos2)' | 'Sinc (Lanczos3)' | 'Sinc (Lanczos5)' | 'Sinc (Lanczos8)' | 'Robidoux' | 'Robidoux Sharp'",
      ).describe('Optimize output quality of the target image'),
      file: type('File').describe('Source image file'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Image height (pixels or percent)'),
      units: type("'Pixels' | 'Percent'").describe('Image adjustment units'),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Image width (pixels or percent)'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
