import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, MessageSchema } from '../components'

export const forwardMessageHandler = new Hono().post(
  '/forwardMessage',
  describeRoute({
    description:
      'Use this method to forward messages of any kind. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#forwardmessage' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ ok: z.boolean().default(true), result: MessageSchema })),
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
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      disable_notification: z
        .boolean()
        .meta({
          description:
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        })
        .exactOptional(),
      from_chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
        }),
      message_id: z
        .int()
        .meta({ description: 'Message identifier in the chat specified in *from\\_chat\\_id*' }),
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
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      disable_notification: z
        .stringbool()
        .meta({
          description:
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        })
        .exactOptional(),
      from_chat_id: z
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
            'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
        }),
      message_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Message identifier in the chat specified in *from\\_chat\\_id*' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
