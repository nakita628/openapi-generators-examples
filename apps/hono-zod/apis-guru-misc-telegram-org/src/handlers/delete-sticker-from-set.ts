import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteStickerFromSetHandler = new Hono().post(
  '/deleteStickerFromSet',
  sValidator(
    'json',
    z.object({ sticker: z.string().meta({ description: 'File identifier of the sticker' }) }),
  ),
  sValidator(
    'form',
    z.object({ sticker: z.string().meta({ description: 'File identifier of the sticker' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
