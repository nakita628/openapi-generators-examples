import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const deleteStickerFromSetHandler = new Hono().post(
  '/deleteStickerFromSet',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sticker: Schema.String.annotate({ description: 'File identifier of the sticker' }),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sticker: Schema.String.annotate({ description: 'File identifier of the sticker' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
