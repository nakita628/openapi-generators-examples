import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getStickerSetHandler = new Hono().post(
  '/getStickerSet',
  sValidator(
    'json',
    v.object({ name: v.pipe(v.string(), v.description('Name of the sticker set')) }),
  ),
  sValidator(
    'form',
    v.object({ name: v.pipe(v.string(), v.description('Name of the sticker set')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
