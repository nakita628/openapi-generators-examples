import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getStickerSetHandler = new Hono().post(
  '/getStickerSet',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String.annotate({ description: 'Name of the sticker set' }) }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String.annotate({ description: 'Name of the sticker set' }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
