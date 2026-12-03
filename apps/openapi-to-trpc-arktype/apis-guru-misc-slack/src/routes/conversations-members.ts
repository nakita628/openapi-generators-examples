import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const conversationsMembersRouter = t.router({
  getConversationsMembers: t.procedure
    .input(
      type({
        'token?': 'string',
        'channel?': 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        members: type(type(DefsUserIdSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ok: DefsOkTrueSchema,
        response_metadata: type({ next_cursor: 'string', '+': 'reject' }),
        '+': 'reject',
      }).describe('Schema for successful response conversations.members method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
