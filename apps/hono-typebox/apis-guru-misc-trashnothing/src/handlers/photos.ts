import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const photosHandler = new Hono()
  .post(
    '/photos',
    tbValidator(
      'form',
      Type.Object({
        device_pixel_ratio: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '1',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        photo: Type.String({ description: 'Photo to upload.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/photos/multiple',
    tbValidator(
      'query',
      Type.Object({
        photo_ids: Type.String(),
        device_pixel_ratio: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '1',
              }),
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
  .delete(
    '/photos/:photo_id',
    tbValidator('param', Type.Object({ photo_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/photos/:photo_id/rotate',
    tbValidator('param', Type.Object({ photo_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        degrees: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        device_pixel_ratio: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '1',
              }),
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
