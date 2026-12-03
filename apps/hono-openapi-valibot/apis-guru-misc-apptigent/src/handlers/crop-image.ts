import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OutputStringSchema } from '../components'

export const cropImageHandler = new Hono().post(
  '/CropImage',
  describeRoute({
    description: 'Crop an image',
    operationId: 'CropImage',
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
    summary: 'Files - Crop Image',
    tags: ['Files'],
  }),
  validator(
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
