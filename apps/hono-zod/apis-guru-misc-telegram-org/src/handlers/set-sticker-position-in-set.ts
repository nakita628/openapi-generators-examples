import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const setStickerPositionInSetHandler = new Hono().post(
  '/setStickerPositionInSet',
  sValidator(
    'json',
    z.object({
      position: z.int().meta({ description: 'New sticker position in the set, zero-based' }),
      sticker: z.string().meta({ description: 'File identifier of the sticker' }),
    }),
  ),
  sValidator(
    'form',
    z.object({
      position: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'New sticker position in the set, zero-based' }),
      sticker: z.string().meta({ description: 'File identifier of the sticker' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
