import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteStickerFromSetHandler = new Hono().post(
  '/deleteStickerFromSet',
  tbValidator(
    'json',
    Type.Object({ sticker: Type.String({ description: 'File identifier of the sticker' }) }),
  ),
  tbValidator(
    'form',
    Type.Object({ sticker: Type.String({ description: 'File identifier of the sticker' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
