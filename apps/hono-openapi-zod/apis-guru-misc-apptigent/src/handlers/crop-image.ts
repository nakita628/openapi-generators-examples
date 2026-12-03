import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

export const cropImageHandler = new Hono().post(
  '/CropImage',
  describeRoute({
    description: 'Crop an image',
    operationId: 'CropImage',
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
    summary: 'Files - Crop Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    z.object({
      Height: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Height (Y-axis down, negative to reverse)' }),
      Width: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Width (X-axis right, negative to reverse)' }),
      file: z.file().meta({ description: 'Source image file' }),
      position: z
        .enum([
          'TopLeft',
          'TopCenter',
          'TopRight',
          'MiddleLeft',
          'MiddleCenter',
          'MiddleRight',
          'BottomLeft',
          'BottomCenter',
          'BottomRight',
        ])
        .default('TopLeft')
        .meta({ description: 'Crop start position (use negative values to reverse crop area)' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
