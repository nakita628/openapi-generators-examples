import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GameHighScoreSchema } from '../components'

const t = initTRPC.create()

export const getGameHighScoresRouter = t.router({
  postGetGameHighScores: t.procedure
    .input(
      type({
        'chat_id?': type('number.integer').describe(
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
        ),
        'inline_message_id?': type('string').describe(
          'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        ),
        'message_id?': type('number.integer').describe(
          'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
        ),
        user_id: type('number.integer').describe('Target user id'),
      }),
    )
    .output(type({ ok: 'boolean', result: type(GameHighScoreSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
