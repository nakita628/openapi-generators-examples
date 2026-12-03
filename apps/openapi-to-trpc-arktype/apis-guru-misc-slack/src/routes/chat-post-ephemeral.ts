import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, DefsTsSchema } from '../components'

const t = initTRPC.create()

export const chatPostEphemeralRouter = t.router({
  postChatPostEphemeral: t.procedure
    .output(
      type({ message_ts: DefsTsSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response from chat.postEphemeral method',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
