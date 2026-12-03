import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PackageInfoSchema } from '../components'

const t = initTRPC.create()

export const PackagesRouter = t.router({
  getPackages: t.procedure.output(type(PackageInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPackagesName: t.procedure
    .input(type({ name: 'string', 'assemblyGuid?': 'string.uuid' }))
    .output(PackageInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagesInstalledName: t.procedure
    .input(
      type({
        name: 'string',
        'assemblyGuid?': 'string.uuid',
        'version?': 'string',
        'repositoryUrl?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesInstallingPackageId: t.procedure
    .input(type({ packageId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
