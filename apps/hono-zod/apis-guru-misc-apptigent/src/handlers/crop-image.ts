import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cropImageHandler = new Hono().post(
  '/CropImage',
  sValidator(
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
