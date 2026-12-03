import { t, type UnwrapSchema } from 'elysia'
import { GameHighScoreSchema } from '../../components/schemas'

export const GetgamehighscoresModel = {
  postGetGameHighScoresBody: t.Object({
    chat_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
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
    user_id: t.Integer({ maximum: 9007199254740991, description: 'Target user id' }),
  }),
  postGetGameHighScoresResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Array(GameHighScoreSchema),
  }),
} as const

export type GetgamehighscoresModel = {
  [k in keyof typeof GetgamehighscoresModel]: UnwrapSchema<(typeof GetgamehighscoresModel)[k]>
}
