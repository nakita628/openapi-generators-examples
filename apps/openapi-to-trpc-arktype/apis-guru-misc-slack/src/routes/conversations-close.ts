import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsCloseRouter = t.router({
  postConversationsClose: t.procedure
    .output(
      type({
        'already_closed?': 'boolean',
        'no_op?': 'boolean',
        ok: DefsOkTrueSchema,
        '+': 'reject',
      }).describe('Schema for successful response conversations.close method'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
