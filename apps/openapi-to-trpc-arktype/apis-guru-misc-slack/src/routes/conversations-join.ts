import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsJoinRouter = t.router({
  postConversationsJoin: t.procedure
    .output(
      type({
        channel: ObjsConversationSchema,
        ok: DefsOkTrueSchema,
        'response_metadata?': type({
          'warnings?': type('string[]')
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
        'warning?': 'string',
        '+': 'reject',
      }).describe('Schema for successful response from conversations.join method'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
