import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsChannelIdSchema, DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsCreateRouter = t.router({
  postAdminConversationsCreate: t.procedure
    .output(
      type({ 'channel_id?': DefsChannelIdSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response of admin.conversations.create',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
