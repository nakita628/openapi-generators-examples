import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

const t = initTRPC.create()

export const chatDeleteRouter = t.router({
  postChatDelete: t.procedure
    .output(
      type({
        channel: DefsChannelSchema,
        ok: DefsOkTrueSchema,
        ts: DefsTsSchema,
        '+': 'reject',
      }).describe('Schema for successful response of chat.delete method'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
