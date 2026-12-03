import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const setGameScoreRouter = t.router({
  postSetGameScore: t.procedure
    .input(
      type({
        'chat_id?': type('number.integer').describe(
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
        ),
        'disable_edit_message?': type('boolean').describe(
          'Pass True, if the game message should not be automatically edited to include the current scoreboard',
        ),
        'force?': type('boolean').describe(
          'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
        ),
        'inline_message_id?': type('string').describe(
          'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        ),
        'message_id?': type('number.integer').describe(
          'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
        ),
        score: type('number.integer').describe('New score, must be non-negative'),
        user_id: type('number.integer').describe('User identifier'),
      }),
    )
    .output(type({ ok: 'boolean', result: type(MessageSchema).or('boolean') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
