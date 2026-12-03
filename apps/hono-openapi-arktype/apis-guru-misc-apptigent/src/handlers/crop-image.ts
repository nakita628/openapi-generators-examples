import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OutputStringSchema } from '../components'

export const cropImageHandler = new Hono().post(
  '/CropImage',
  describeRoute({
    description: 'Crop an image',
    operationId: 'CropImage',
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
    summary: 'Files - Crop Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    type({
      Height: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Height (Y-axis down, negative to reverse)'),
      Width: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Width (X-axis right, negative to reverse)'),
      file: type('File').describe('Source image file'),
      position: type(
        "'TopLeft' | 'TopCenter' | 'TopRight' | 'MiddleLeft' | 'MiddleCenter' | 'MiddleRight' | 'BottomLeft' | 'BottomCenter' | 'BottomRight'",
      ).describe('Crop start position (use negative values to reverse crop area)'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
