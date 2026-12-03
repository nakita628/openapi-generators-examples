import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const setStickerPositionInSetHandler = new Hono().post(
  '/setStickerPositionInSet',
  tbValidator(
    'json',
    Type.Object({
      position: Type.Integer({ description: 'New sticker position in the set, zero-based' }),
      sticker: Type.String({ description: 'File identifier of the sticker' }),
    }),
  ),
  tbValidator(
    'form',
    Type.Object({
      position: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      sticker: Type.String({ description: 'File identifier of the sticker' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
