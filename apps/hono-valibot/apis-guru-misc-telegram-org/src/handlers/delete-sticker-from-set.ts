import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deleteStickerFromSetHandler = new Hono().post(
  '/deleteStickerFromSet',
  sValidator(
    'json',
    v.object({ sticker: v.pipe(v.string(), v.description('File identifier of the sticker')) }),
  ),
  sValidator(
    'form',
    v.object({ sticker: v.pipe(v.string(), v.description('File identifier of the sticker')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
