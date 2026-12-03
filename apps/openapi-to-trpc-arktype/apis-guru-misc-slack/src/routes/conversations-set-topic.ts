import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsSetTopicRouter = t.router({
  postConversationsSetTopic: t.procedure
    .output(
      type({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response from conversations.setTopic method',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
