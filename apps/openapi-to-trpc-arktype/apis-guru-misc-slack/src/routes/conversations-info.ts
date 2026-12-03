import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsInfoRouter = t.router({
  getConversationsInfo: t.procedure
    .input(
      type({
        'token?': 'string',
        'channel?': 'string',
        'include_locale?': 'boolean',
        'include_num_members?': 'boolean',
      }),
    )
    .output(
      type({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response conversations.info',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
