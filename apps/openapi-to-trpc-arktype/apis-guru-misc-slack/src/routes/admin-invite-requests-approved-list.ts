import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminInviteRequestsApprovedListRouter = t.router({
  getAdminInviteRequestsApprovedList: t.procedure
    .input(type({ 'team_id?': 'string', 'cursor?': 'string', 'limit?': 'number.integer' }))
    .output(
      type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
