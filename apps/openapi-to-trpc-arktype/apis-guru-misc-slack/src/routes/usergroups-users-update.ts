import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

const t = initTRPC.create()

export const usergroupsUsersUpdateRouter = t.router({
  postUsergroupsUsersUpdate: t.procedure
    .output(
      type({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema, '+': 'reject' }).describe(
        'Schema for successful response from usergroups.users.update method',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
