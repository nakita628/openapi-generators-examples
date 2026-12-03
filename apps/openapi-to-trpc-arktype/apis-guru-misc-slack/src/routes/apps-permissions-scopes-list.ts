import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsScopesSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsScopesListRouter = t.router({
  getAppsPermissionsScopesList: t.procedure
    .input(type({ token: 'string' }))
    .output(
      type({
        ok: DefsOkTrueSchema,
        scopes: type({
          'app_home?': ObjsScopesSchema,
          'channel?': ObjsScopesSchema,
          'group?': ObjsScopesSchema,
          'im?': ObjsScopesSchema,
          'mpim?': ObjsScopesSchema,
          'team?': ObjsScopesSchema,
          'user?': ObjsScopesSchema,
          '+': 'delete',
        }),
        '+': 'delete',
      }).describe('Schema for successful response api.permissions.scopes.list method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
