import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const kickChatMemberRouter = t.router({
  postKickChatMember: t.procedure
    .input(
      type({
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target group or username of the target supergroup or channel (in the format `@channelusername`)',
        ),
        'until_date?': type('number.integer').describe(
          'Date when the user will be unbanned, unix time. If user is banned for more than 366 days or less than 30 seconds from the current time they are considered to be banned forever',
        ),
        user_id: type('number.integer').describe('Unique identifier of the target user'),
      }),
    )
    .output(type({ ok: 'boolean', result: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
