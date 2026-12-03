import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const setChatStickerSetHandler = new Hono().post(
  '/setChatStickerSet',
  describeRoute({
    description:
      'Use this method to set a new group sticker set for a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Use the field *can\\_set\\_sticker\\_set* optionally returned in [getChat](https://core.telegram.org/bots/api/#getchat) requests to check if the bot can use this method. Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#setchatstickerset' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }),
            ),
          },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: '',
      },
    },
  }),
  validator(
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
  validator(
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
