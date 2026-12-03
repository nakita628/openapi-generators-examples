import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cropImageHandler = new Hono().post(
  '/CropImage',
  sValidator(
    'form',
    v.object({
      Height: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Height (Y-axis down, negative to reverse)'),
      ),
      Width: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Width (X-axis right, negative to reverse)'),
      ),
      file: v.pipe(v.file(), v.description('Source image file')),
      position: v.pipe(
        v.optional(
          v.picklist([
            'TopLeft',
            'TopCenter',
            'TopRight',
            'MiddleLeft',
            'MiddleCenter',
            'MiddleRight',
            'BottomLeft',
            'BottomCenter',
            'BottomRight',
          ]),
          'TopLeft',
        ),
        v.description('Crop start position (use negative values to reverse crop area)'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
