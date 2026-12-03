import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const setGameScoreHandler = new Hono().post(
  '/setGameScore',
  sValidator(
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
  sValidator(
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
