import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChatMemberSchema } from '../components'

const t = initTRPC.create()

export const getChatAdministratorsRouter = t.router({
  postGetChatAdministrators: t.procedure
    .input(
      type({
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        ),
      }),
    )
    .output(type({ ok: 'boolean', result: type(ChatMemberSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
