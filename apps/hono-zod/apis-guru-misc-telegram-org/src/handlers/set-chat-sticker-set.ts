import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const setChatStickerSetHandler = new Hono().post(
  '/setChatStickerSet',
  sValidator(
    'json',
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        }),
      sticker_set_name: z
        .string()
        .meta({ description: 'Name of the sticker set to be set as the group sticker set' }),
    }),
  ),
  sValidator(
    'form',
    z.object({
      chat_id: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.string(),
        ])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        }),
      sticker_set_name: z
        .string()
        .meta({ description: 'Name of the sticker set to be set as the group sticker set' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
