import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ChatPermissionsSchema } from '../components'

export const restrictChatMemberHandler = new Hono().post(
  '/restrictChatMember',
  sValidator(
    'json',
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        }),
      permissions: ChatPermissionsSchema,
      until_date: z
        .int()
        .meta({
          description:
            'Date when restrictions will be lifted for the user, unix time. If user is restricted for more than 366 days or less than 30 seconds from the current time, they are considered to be restricted forever',
        })
        .exactOptional(),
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
      permissions: z
        .object({
          can_add_web_page_previews: z
            .stringbool()
            .meta({
              description:
                '*Optional*. True, if the user is allowed to add web page previews to their messages, implies can\\_send\\_media\\_messages',
            })
            .exactOptional(),
          can_change_info: z
            .stringbool()
            .meta({
              description:
                '*Optional*. True, if the user is allowed to change the chat title, photo and other settings. Ignored in public supergroups',
            })
            .exactOptional(),
          can_invite_users: z
            .stringbool()
            .meta({
              description:
                '*Optional*. True, if the user is allowed to invite new users to the chat',
            })
            .exactOptional(),
          can_pin_messages: z
            .stringbool()
            .meta({
              description:
                '*Optional*. True, if the user is allowed to pin messages. Ignored in public supergroups',
            })
            .exactOptional(),
          can_send_media_messages: z
            .stringbool()
            .meta({
              description:
                '*Optional*. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes, implies can\\_send\\_messages',
            })
            .exactOptional(),
          can_send_messages: z
            .stringbool()
            .meta({
              description:
                '*Optional*. True, if the user is allowed to send text messages, contacts, locations and venues',
            })
            .exactOptional(),
          can_send_other_messages: z
            .stringbool()
            .meta({
              description:
                '*Optional*. True, if the user is allowed to send animations, games, stickers and use inline bots, implies can\\_send\\_media\\_messages',
            })
            .exactOptional(),
          can_send_polls: z
            .stringbool()
            .meta({
              description:
                '*Optional*. True, if the user is allowed to send polls, implies can\\_send\\_messages',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Describes actions that a non-administrator user is allowed to take in a chat.',
          externalDocs: { url: 'https://core.telegram.org/bots/api/#chatpermissions' },
        }),
      until_date: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'Date when restrictions will be lifted for the user, unix time. If user is restricted for more than 366 days or less than 30 seconds from the current time, they are considered to be restricted forever',
        })
        .exactOptional(),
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
