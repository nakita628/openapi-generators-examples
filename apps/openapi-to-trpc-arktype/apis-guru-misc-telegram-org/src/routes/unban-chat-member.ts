import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const unbanChatMemberRouter = t.router({
  postUnbanChatMember: t.procedure
    .input(
      type({
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target group or username of the target supergroup or channel (in the format `@username`)',
        ),
        'only_if_banned?': type('boolean').describe('Do nothing if the user is not banned'),
        user_id: type('number.integer').describe('Unique identifier of the target user'),
      }),
    )
    .output(type({ ok: 'boolean', result: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
