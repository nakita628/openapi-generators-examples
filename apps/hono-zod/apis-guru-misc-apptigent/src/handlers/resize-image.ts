import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const resizeImageHandler = new Hono().post(
  '/ResizeImage',
  sValidator(
    'form',
    z.object({
      algorithm: z
        .enum([
          'Bicubic (default)',
          'Bilinear',
          'Cubic (Box)',
          'Cubic (Catmull-Rom)',
          'Cubic (Hermite)',
          'Cubic (Spline)',
          'Nearest Neighbor',
          'Sinc (Lanczos2)',
          'Sinc (Lanczos3)',
          'Sinc (Lanczos5)',
          'Sinc (Lanczos8)',
          'Robidoux',
          'Robidoux Sharp',
        ])
        .default('Bicubic (default)')
        .meta({ description: 'Optimize output quality of the target image' }),
      file: z.file().meta({ description: 'Source image file' }),
      height: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Image height (pixels or percent)' })
        .exactOptional(),
      units: z
        .enum(['Pixels', 'Percent'])
        .default('Pixels')
        .meta({ description: 'Image adjustment units' }),
      width: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Image width (pixels or percent)' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
