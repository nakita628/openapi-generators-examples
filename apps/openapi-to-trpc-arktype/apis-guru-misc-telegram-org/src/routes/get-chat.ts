import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChatSchema } from '../components'

const t = initTRPC.create()

export const getChatRouter = t.router({
  postGetChat: t.procedure
    .input(
      type({
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        ),
      }),
    )
    .output(type({ ok: 'boolean', result: ChatSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
