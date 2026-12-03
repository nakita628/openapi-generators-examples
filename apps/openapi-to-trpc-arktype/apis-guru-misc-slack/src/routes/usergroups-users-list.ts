import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const usergroupsUsersListRouter = t.router({
  getUsergroupsUsersList: t.procedure
    .input(type({ token: 'string', 'include_disabled?': 'boolean', usergroup: 'string' }))
    .output(
      type({ ok: DefsOkTrueSchema, users: type(DefsUserIdSchema).array(), '+': 'reject' }).describe(
        'Schema for successful response from usergroups.users.list method',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
