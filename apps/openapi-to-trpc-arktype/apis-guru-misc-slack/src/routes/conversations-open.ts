import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsOpenRouter = t.router({
  postConversationsOpen: t.procedure
    .output(
      type({
        'already_open?': 'boolean',
        channel: 'unknown',
        'no_op?': 'boolean',
        ok: DefsOkTrueSchema,
        '+': 'reject',
      }).describe(
        'Schema for successful response from conversations.open method when opening channels, ims, mpims',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
