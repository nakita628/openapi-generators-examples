import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

const t = initTRPC.create()

export const usergroupsListRouter = t.router({
  getUsergroupsList: t.procedure
    .input(
      type({
        'include_users?': 'boolean',
        token: 'string',
        'include_count?': 'boolean',
        'include_disabled?': 'boolean',
      }),
    )
    .output(
      type({
        ok: DefsOkTrueSchema,
        usergroups: type(ObjsSubteamSchema).array(),
        '+': 'reject',
      }).describe('Schema for successful response from usergroups.list method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
