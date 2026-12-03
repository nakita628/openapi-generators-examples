import { t, type UnwrapSchema } from 'elysia'
import { PackageInfoSchema } from '../../components/schemas'

export const PackagesModel = {
  GetPackagesResponse200: t.Array(PackageInfoSchema),
  GetPackageInfoParams: t.Object({ name: t.String() }),
  GetPackageInfoQuery: t.Object({ assemblyGuid: t.Optional(t.String({ format: 'uuid' })) }),
  InstallPackageParams: t.Object({ name: t.String() }),
  InstallPackageQuery: t.Object({
    assemblyGuid: t.Optional(t.String({ format: 'uuid' })),
    version: t.Optional(t.String()),
    repositoryUrl: t.Optional(t.String()),
  }),
  CancelPackageInstallationParams: t.Object({ packageId: t.String({ format: 'uuid' }) }),
} as const

export type PackagesModel = {
  [k in keyof typeof PackagesModel]: UnwrapSchema<(typeof PackagesModel)[k]>
}
