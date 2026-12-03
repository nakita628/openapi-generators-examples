import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getStickerSetHandler = new Hono().post(
  '/getStickerSet',
  tbValidator(
    'json',
    Type.Object({ name: Type.String({ description: 'Name of the sticker set' }) }),
  ),
  tbValidator(
    'form',
    Type.Object({ name: Type.String({ description: 'Name of the sticker set' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
