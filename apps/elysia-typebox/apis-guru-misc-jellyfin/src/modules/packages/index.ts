import { Elysia, t } from 'elysia'
import {
  PackageInfoSchema,
  ProblemDetailsSchema,
  VersionSchema,
  VersionInfoSchema,
} from '../../components/schemas'
import { PackagesModel } from './model'

export const packages = new Elysia()
  .model({
    PackageInfo: PackageInfoSchema,
    ProblemDetails: ProblemDetailsSchema,
    Version: VersionSchema,
    VersionInfo: VersionInfoSchema,
  })
  .get('/Packages', () => { throw new Error('Not implemented') }, {
    response: { 200: PackagesModel.GetPackagesResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Package'],
      summary: 'Gets available packages.',
      operationId: 'GetPackages',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Packages/Installed/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PackagesModel.InstallPackageParams,
    query: PackagesModel.InstallPackageQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Package'],
      summary: 'Installs a package.',
      operationId: 'InstallPackage',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Packages/Installing/:packageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PackagesModel.CancelPackageInstallationParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Package'],
      summary: 'Cancels a package installation.',
      operationId: 'CancelPackageInstallation',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Packages/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PackagesModel.GetPackageInfoParams,
    query: PackagesModel.GetPackageInfoQuery,
    response: { 200: 'PackageInfo', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Package'],
      summary: 'Gets a package by name or assembly GUID.',
      operationId: 'GetPackageInfo',
      security: [{ CustomAuthentication: [] }],
    },
  })
