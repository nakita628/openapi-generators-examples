import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

const t = initTRPC.create()

export const chatMeMessageRouter = t.router({
  postChatMeMessage: t.procedure
    .output(
      type({
        'channel?': DefsChannelSchema,
        ok: DefsOkTrueSchema,
        'ts?': DefsTsSchema,
        '+': 'reject',
      }).describe('Schema for successful response from chat.meMessage method'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
