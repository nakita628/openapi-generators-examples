import { t, type UnwrapSchema } from 'elysia'
import { PackageInfoSchema } from '../../components/schemas'

export const PackagesModel = {
  GetPackagesResponse200: t.Array(PackageInfoSchema),
  InstallPackageParams: t.Object({ name: t.String({ description: 'Package name.' }) }),
  InstallPackageQuery: t.Object({
    assemblyGuid: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'GUID of the associated assembly.' }),
        t.Null(),
      ]),
    ),
    version: t.Optional(
      t.Union([
        t.String({ description: 'Optional version. Defaults to latest version.' }),
        t.Null(),
      ]),
    ),
    repositoryUrl: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Specify the repository to install from.' }),
        t.Null(),
      ]),
    ),
  }),
  CancelPackageInstallationParams: t.Object({
    packageId: t.String({ format: 'uuid', description: 'Installation Id.' }),
  }),
  GetPackageInfoParams: t.Object({ name: t.String({ description: 'The name of the package.' }) }),
  GetPackageInfoQuery: t.Object({
    assemblyGuid: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'The GUID of the associated assembly.' }),
        t.Null(),
      ]),
    ),
  }),
} as const

export type PackagesModel = {
  [k in keyof typeof PackagesModel]: UnwrapSchema<(typeof PackagesModel)[k]>
}
