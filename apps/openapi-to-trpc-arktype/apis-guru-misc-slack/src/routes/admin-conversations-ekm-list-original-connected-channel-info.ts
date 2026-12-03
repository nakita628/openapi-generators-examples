import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsEkmListOriginalConnectedChannelInfoRouter = t.router({
  getAdminConversationsEkmListOriginalConnectedChannelInfo: t.procedure
    .input(
      type({
        token: 'string',
        'channel_ids?': 'string',
        'team_ids?': 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(
      type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
