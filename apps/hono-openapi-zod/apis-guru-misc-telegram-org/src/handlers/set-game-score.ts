import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, MessageSchema } from '../components'

export const setGameScoreHandler = new Hono().post(
  '/setGameScore',
  describeRoute({
    description:
      "Use this method to set the score of the specified user in a game. On success, if the message was sent by the bot, returns the edited [Message](https://core.telegram.org/bots/api/#message), otherwise returns *True*. Returns an error, if the new score is not greater than the user's current score in the chat and *force* is *False*.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#setgamescore' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                ok: z.boolean().default(true),
                result: z.union([MessageSchema, z.boolean().default(true)]),
              }),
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
        .int()
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
        })
        .exactOptional(),
      disable_edit_message: z
        .boolean()
        .meta({
          description:
            'Pass True, if the game message should not be automatically edited to include the current scoreboard',
        })
        .exactOptional(),
      force: z
        .boolean()
        .meta({
          description:
            'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
        })
        .exactOptional(),
      inline_message_id: z
        .string()
        .meta({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        })
        .exactOptional(),
      message_id: z
        .int()
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
        })
        .exactOptional(),
      score: z.int().meta({ description: 'New score, must be non-negative' }),
      user_id: z.int().meta({ description: 'User identifier' }),
    }),
  ),
  validator(
    'form',
    z.object({
      chat_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
        })
        .exactOptional(),
      disable_edit_message: z
        .stringbool()
        .meta({
          description:
            'Pass True, if the game message should not be automatically edited to include the current scoreboard',
        })
        .exactOptional(),
      force: z
        .stringbool()
        .meta({
          description:
            'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
        })
        .exactOptional(),
      inline_message_id: z
        .string()
        .meta({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        })
        .exactOptional(),
      message_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
        })
        .exactOptional(),
      score: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'New score, must be non-negative' }),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'User identifier' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
