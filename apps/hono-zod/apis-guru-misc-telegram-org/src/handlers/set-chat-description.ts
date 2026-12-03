import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const setChatDescriptionHandler = new Hono().post(
  '/setChatDescription',
  sValidator(
    'json',
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      description: z
        .string()
        .meta({ description: 'New chat description, 0-255 characters' })
        .exactOptional(),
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
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      description: z
        .string()
        .meta({ description: 'New chat description, 0-255 characters' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
