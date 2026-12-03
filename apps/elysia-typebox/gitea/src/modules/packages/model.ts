import { t, type UnwrapSchema } from 'elysia'
import { PackageSchema, PackageFileSchema } from '../../components/schemas'

export const PackagesModel = {
  listPackagesParams: t.Object({ owner: t.String() }),
  listPackagesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(
      t.UnionEnum(
        [
          'alpine',
          'arch',
          'cargo',
          'chef',
          'composer',
          'conan',
          'conda',
          'container',
          'cran',
          'debian',
          'generic',
          'go',
          'helm',
          'maven',
          'npm',
          'nuget',
          'pub',
          'pypi',
          'rpm',
          'rubygems',
          'swift',
          'terraform',
          'terraform-module',
          'vagrant',
        ],
        { default: undefined },
      ),
    ),
    q: t.Optional(t.String()),
  }),
  listPackagesResponse200: t.Array(PackageSchema),
  listPackageVersionsParams: t.Object({ owner: t.String(), type: t.String(), name: t.String() }),
  listPackageVersionsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listPackageVersionsResponse200: t.Array(PackageSchema),
  deletePackageParams: t.Object({ owner: t.String(), type: t.String(), name: t.String() }),
  getLatestPackageVersionParams: t.Object({
    owner: t.String(),
    type: t.String(),
    name: t.String(),
  }),
  linkPackageParams: t.Object({
    owner: t.String(),
    type: t.String(),
    name: t.String(),
    repo_name: t.String(),
  }),
  unlinkPackageParams: t.Object({ owner: t.String(), type: t.String(), name: t.String() }),
  getPackageParams: t.Object({
    owner: t.String(),
    type: t.String(),
    name: t.String(),
    version: t.String(),
  }),
  deletePackageVersionParams: t.Object({
    owner: t.String(),
    type: t.String(),
    name: t.String(),
    version: t.String(),
  }),
  listPackageFilesParams: t.Object({
    owner: t.String(),
    type: t.String(),
    name: t.String(),
    version: t.String(),
  }),
  listPackageFilesResponse200: t.Array(PackageFileSchema),
} as const

export type PackagesModel = {
  [k in keyof typeof PackagesModel]: UnwrapSchema<(typeof PackagesModel)[k]>
}
