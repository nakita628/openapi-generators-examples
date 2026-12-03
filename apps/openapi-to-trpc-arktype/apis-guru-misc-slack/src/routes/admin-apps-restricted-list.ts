import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminAppsRestrictedListRouter = t.router({
  getAdminAppsRestrictedList: t.procedure
    .input(
      type({
        token: 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
        'team_id?': 'string',
        'enterprise_id?': 'string',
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
