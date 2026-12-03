import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const resizeImageHandler = new Hono().post(
  '/ResizeImage',
  sValidator(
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
