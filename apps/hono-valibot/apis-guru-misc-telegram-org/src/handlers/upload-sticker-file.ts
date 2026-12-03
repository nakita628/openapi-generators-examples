import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { InputFileSchema } from '../components'

export const uploadStickerFileHandler = new Hono().post(
  '/uploadStickerFile',
  sValidator(
    'form',
    v.object({
      png_sticker: InputFileSchema,
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('User identifier of sticker file owner'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
