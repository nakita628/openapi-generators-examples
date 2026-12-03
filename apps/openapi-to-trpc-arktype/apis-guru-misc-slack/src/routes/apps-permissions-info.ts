import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsResourcesSchema, ObjsScopesSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsInfoRouter = t.router({
  getAppsPermissionsInfo: t.procedure
    .input(type({ 'token?': 'string' }))
    .output(
      type({
        info: type({
          app_home: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
          channel: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
          group: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
          im: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
          mpim: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
          team: type({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
        }),
        ok: DefsOkTrueSchema,
        '+': 'reject',
      }).describe('Schema for successful response from apps.permissions.info method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
