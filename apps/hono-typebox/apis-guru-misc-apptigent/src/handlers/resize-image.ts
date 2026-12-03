import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const resizeImageHandler = new Hono().post(
  '/ResizeImage',
  tbValidator(
    'form',
    Type.Object({
      algorithm: Type.Optional(
        Type.Union(
          [
            Type.Literal('Bicubic (default)'),
            Type.Literal('Bilinear'),
            Type.Literal('Cubic (Box)'),
            Type.Literal('Cubic (Catmull-Rom)'),
            Type.Literal('Cubic (Hermite)'),
            Type.Literal('Cubic (Spline)'),
            Type.Literal('Nearest Neighbor'),
            Type.Literal('Sinc (Lanczos2)'),
            Type.Literal('Sinc (Lanczos3)'),
            Type.Literal('Sinc (Lanczos5)'),
            Type.Literal('Sinc (Lanczos8)'),
            Type.Literal('Robidoux'),
            Type.Literal('Robidoux Sharp'),
          ],
          {
            description: 'Optimize output quality of the target image',
            default: 'Bicubic (default)',
          },
        ),
      ),
      file: Type.String({ description: 'Source image file' }),
      height: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      units: Type.Optional(
        Type.Union([Type.Literal('Pixels'), Type.Literal('Percent')], {
          description: 'Image adjustment units',
          default: 'Pixels',
        }),
      ),
      width: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
