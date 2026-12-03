import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PackageInfoSchema } from '../components'

const t = initTRPC.create()

export const PackagesRouter = t.router({
  getPackages: t.procedure.output(type(PackageInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPackagesInstalledName: t.procedure
    .input(
      type({
        name: type('string').describe('Package name.'),
        'assemblyGuid?': type('string.uuid | null').describe('GUID of the associated assembly.'),
        'version?': type('string | null').describe('Optional version. Defaults to latest version.'),
        'repositoryUrl?': type('string | null').describe(
          'Optional. Specify the repository to install from.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesInstallingPackageId: t.procedure
    .input(type({ packageId: type('string.uuid').describe('Installation Id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesName: t.procedure
    .input(
      type({
        name: type('string').describe('The name of the package.'),
        'assemblyGuid?': type('string.uuid | null').describe(
          'The GUID of the associated assembly.',
        ),
      }),
    )
    .output(PackageInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
