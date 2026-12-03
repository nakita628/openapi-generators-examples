import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const getGameHighScoresHandler = new Hono().post(
  '/getGameHighScores',
  tbValidator(
    'json',
    Type.Object({
      chat_id: Type.Optional(
        Type.Integer({
          description:
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
        }),
      ),
      inline_message_id: Type.Optional(
        Type.String({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        }),
      ),
      message_id: Type.Optional(
        Type.Integer({
          description:
            'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
        }),
      ),
      user_id: Type.Integer({ description: 'Target user id' }),
    }),
  ),
  tbValidator(
    'form',
    Type.Object({
      chat_id: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      inline_message_id: Type.Optional(
        Type.String({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        }),
      ),
      message_id: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      user_id: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
