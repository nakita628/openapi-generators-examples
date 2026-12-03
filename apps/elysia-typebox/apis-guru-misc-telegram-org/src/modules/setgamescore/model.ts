import { t, type UnwrapSchema } from 'elysia'
import { MessageSchema } from '../../components/schemas'

export const SetgamescoreModel = {
  postSetGameScoreBody: t.Object({
    chat_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
      }),
    ),
    disable_edit_message: t.Optional(
      t.Boolean({
        description:
          'Pass True, if the game message should not be automatically edited to include the current scoreboard',
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description:
          'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
      }),
    ),
    inline_message_id: t.Optional(
      t.String({
        description:
          'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      }),
    ),
    message_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
      }),
    ),
    score: t.Integer({ maximum: 9007199254740991, description: 'New score, must be non-negative' }),
    user_id: t.Integer({ maximum: 9007199254740991, description: 'User identifier' }),
  }),
  postSetGameScoreResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Union([MessageSchema, t.Boolean({ default: true })]),
  }),
} as const

export type SetgamescoreModel = {
  [k in keyof typeof SetgamescoreModel]: UnwrapSchema<(typeof SetgamescoreModel)[k]>
}
