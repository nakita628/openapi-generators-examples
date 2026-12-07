import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StaticStyleOverlaySchema } from '../components'

export const styleHandler = new Hono()
  .get(
    '/style/:style_id',
    tbValidator('param', Type.Object({ style_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/style/:style_id/:z/:x/:y.:format',
    tbValidator(
      'param',
      Type.Object({
        style_id: Type.String(),
        z: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        x: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        y: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        format: Type.Union([Type.Literal('png'), Type.Literal('jpg'), Type.Literal('webp')], {
          description: 'Image format requested in the URL.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/style/:style_id/static/:camera/:size.:format',
    tbValidator(
      'param',
      Type.Object({
        style_id: Type.String(),
        camera: Type.String(),
        size: Type.String(),
        format: Type.Union([Type.Literal('png'), Type.Literal('jpg'), Type.Literal('webp')], {
          description: 'Image format requested in the URL.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/style/:style_id/static/:camera/:size.:format',
    tbValidator(
      'param',
      Type.Object({
        style_id: Type.String(),
        camera: Type.String(),
        size: Type.String(),
        format: Type.Union([Type.Literal('png'), Type.Literal('jpg'), Type.Literal('webp')], {
          description: 'Image format requested in the URL.',
        }),
      }),
    ),
    tbValidator('json', StaticStyleOverlaySchema),
    (c) => { throw new Error('Not implemented') },
  )
