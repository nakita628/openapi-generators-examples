import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminUsergroupsListChannelsRouter = t.router({
  getAdminUsergroupsListChannels: t.procedure
    .input(
      type({ usergroup_id: 'string', 'team_id?': 'string', 'include_num_members?': 'boolean' }),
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
