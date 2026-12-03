import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsRepliesRouter = t.router({
  getConversationsReplies: t.procedure
    .input(
      type({
        'token?': 'string',
        'channel?': 'string',
        'ts?': 'number',
        'latest?': 'number',
        'oldest?': 'number',
        'inclusive?': 'boolean',
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        'has_more?': 'boolean',
        messages: 'unknown[]',
        ok: DefsOkTrueSchema,
        '+': 'reject',
      }).describe('Schema for successful response from conversations.replies method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
