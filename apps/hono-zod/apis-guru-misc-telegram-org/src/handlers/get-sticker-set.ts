import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getStickerSetHandler = new Hono().post(
  '/getStickerSet',
  sValidator(
    'json',
    z.object({ name: z.string().meta({ description: 'Name of the sticker set' }) }),
  ),
  sValidator(
    'form',
    z.object({ name: z.string().meta({ description: 'Name of the sticker set' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
