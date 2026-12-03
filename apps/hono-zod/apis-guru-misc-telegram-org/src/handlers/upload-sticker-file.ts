import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InputFileSchema } from '../components'

export const uploadStickerFileHandler = new Hono().post(
  '/uploadStickerFile',
  sValidator(
    'form',
    z.object({
      png_sticker: InputFileSchema,
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'User identifier of sticker file owner' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
