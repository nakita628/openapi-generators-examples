import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AppPkgInfoModificationsSchema, AppPkgInfoSchema, CreateAppPkgSchema } from '../components'

const t = initTRPC.create()

export const appPackagesRouter = t.router({
  getAppPackages: t.procedure
    .input(
      type({
        'filter?': 'string',
        'all_fields?': 'string',
        'fields?': 'string',
        'exclude_fields?': 'string',
        'exclude_default?': 'string',
      }),
    )
    .output(type(AppPkgInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppPackages: t.procedure
    .input(CreateAppPkgSchema)
    .output(type(AppPkgInfoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppPackagesAppPkgId: t.procedure
    .input(type({ appPkgId: 'string' }))
    .output(AppPkgInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppPackagesAppPkgId: t.procedure.input(type({ appPkgId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAppPackagesAppPkgId: t.procedure
    .input(type({ appPkgId: 'string', operationState: "'DISABLED' | 'ENABLED'" }))
    .output(AppPkgInfoModificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppPackagesAppPkgIdAppd: t.procedure
    .input(
      type({
        appPkgId: 'string',
        'filter?': 'string',
        'all_fields?': 'string',
        'fields?': 'string',
        'exclude_fields?': 'string',
        'exclude_default?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppPackagesAppPkgIdPackageContent: t.procedure
    .input(type({ appPkgId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppPackagesAppPkgIdPackageContent: t.procedure
    .input(type({ appPkgId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
