import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const resizeImageHandler = new Hono().post(
  '/ResizeImage',
  sValidator(
    'form',
    v.object({
      algorithm: v.pipe(
        v.optional(
          v.picklist([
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
          ]),
          'Bicubic (default)',
        ),
        v.description('Optimize output quality of the target image'),
      ),
      file: v.pipe(v.file(), v.description('Source image file')),
      height: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Image height (pixels or percent)'),
        ),
      ),
      units: v.pipe(
        v.optional(v.picklist(['Pixels', 'Percent']), 'Pixels'),
        v.description('Image adjustment units'),
      ),
      width: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Image width (pixels or percent)'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
