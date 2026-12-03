import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const onboardedAppPackagesRouter = t.router({
  getOnboardedAppPackagesAppDIdAppd: t.procedure
    .input(
      type({
        appDId: 'string',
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
  getOnboardedAppPackagesAppDIdPackageContent: t.procedure
    .input(type({ appDId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOnboardedAppPackagesAppDIdPackageContent: t.procedure
    .input(type({ appDId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
