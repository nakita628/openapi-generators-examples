import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { InputFileSchema } from '../components'

export const uploadStickerFileHandler = new Hono().post(
  '/uploadStickerFile',
  sValidator(
    'form',
    type({
      png_sticker: InputFileSchema,
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('User identifier of sticker file owner'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
