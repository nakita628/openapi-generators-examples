import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const setGameScoreHandler = new Hono().post(
  '/setGameScore',
  tbValidator(
    'json',
    Type.Object({
      chat_id: Type.Optional(
        Type.Integer({
          description:
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
        }),
      ),
      disable_edit_message: Type.Optional(
        Type.Boolean({
          description:
            'Pass True, if the game message should not be automatically edited to include the current scoreboard',
        }),
      ),
      force: Type.Optional(
        Type.Boolean({
          description:
            'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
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
      score: Type.Integer({ description: 'New score, must be non-negative' }),
      user_id: Type.Integer({ description: 'User identifier' }),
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
      disable_edit_message: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      force: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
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
      score: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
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
