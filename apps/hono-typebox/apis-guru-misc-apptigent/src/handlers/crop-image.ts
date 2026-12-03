import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const cropImageHandler = new Hono().post(
  '/CropImage',
  tbValidator(
    'form',
    Type.Object({
      Height: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      Width: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      file: Type.String({ description: 'Source image file' }),
      position: Type.Optional(
        Type.Union(
          [
            Type.Literal('TopLeft'),
            Type.Literal('TopCenter'),
            Type.Literal('TopRight'),
            Type.Literal('MiddleLeft'),
            Type.Literal('MiddleCenter'),
            Type.Literal('MiddleRight'),
            Type.Literal('BottomLeft'),
            Type.Literal('BottomCenter'),
            Type.Literal('BottomRight'),
          ],
          {
            description: 'Crop start position (use negative values to reverse crop area)',
            default: 'TopLeft',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
