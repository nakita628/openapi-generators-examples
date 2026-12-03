import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChatMemberSchema } from '../components'

const t = initTRPC.create()

export const getChatMemberRouter = t.router({
  postGetChatMember: t.procedure
    .input(
      type({
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        ),
        user_id: type('number.integer').describe('Unique identifier of the target user'),
      }),
    )
    .output(type({ ok: 'boolean', result: ChatMemberSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
