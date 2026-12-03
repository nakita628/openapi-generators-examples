import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const setChatAdministratorCustomTitleHandler = new Hono().post(
  '/setChatAdministratorCustomTitle',
  sValidator(
    'json',
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        }),
      custom_title: z
        .string()
        .meta({
          description:
            'New custom title for the administrator; 0-16 characters, emoji are not allowed',
        }),
      user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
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
      custom_title: z
        .string()
        .meta({
          description:
            'New custom title for the administrator; 0-16 characters, emoji are not allowed',
        }),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Unique identifier of the target user' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
