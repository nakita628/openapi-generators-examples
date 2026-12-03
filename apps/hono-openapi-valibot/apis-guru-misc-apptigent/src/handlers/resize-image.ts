import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OutputStringSchema } from '../components'

export const resizeImageHandler = new Hono().post(
  '/ResizeImage',
  describeRoute({
    description: 'Resize an image',
    operationId: 'ResizeImage',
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
    summary: 'Files - Resize Image',
    tags: ['Files'],
  }),
  validator(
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
