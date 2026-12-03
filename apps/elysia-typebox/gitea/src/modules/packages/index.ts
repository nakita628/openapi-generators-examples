import { Elysia, t } from 'elysia'
import {
  APIErrorSchema,
  AccessLevelNameSchema,
  ExternalTrackerSchema,
  ExternalWikiSchema,
  InternalTrackerSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  PackageSchema,
  PackageFileSchema,
  PermissionSchema,
  RepoTransferSchema,
  RepositorySchema,
  TeamSchema,
  TeamVisibilitySchema,
  UserSchema,
  UserTypeStringSchema,
  VisibilityStringSchema,
} from '../../components/schemas'
import { PackagesModel } from './model'

export const packages = new Elysia()
  .model({
    APIError: APIErrorSchema,
    AccessLevelName: AccessLevelNameSchema,
    ExternalTracker: ExternalTrackerSchema,
    ExternalWiki: ExternalWikiSchema,
    InternalTracker: InternalTrackerSchema,
    ObjectFormatName: ObjectFormatNameSchema,
    Organization: OrganizationSchema,
    Package: PackageSchema,
    PackageFile: PackageFileSchema,
    Permission: PermissionSchema,
    RepoTransfer: RepoTransferSchema,
    Repository: RepositorySchema,
    Team: TeamSchema,
    TeamVisibility: TeamVisibilitySchema,
    User: UserSchema,
    UserTypeString: UserTypeStringSchema,
    VisibilityString: VisibilityStringSchema,
  })
  .get('/packages/:owner', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PackagesModel.listPackagesParams,
    query: PackagesModel.listPackagesQuery,
    response: { 200: PackagesModel.listPackagesResponse200, default: 'APIError' },
    detail: {
      tags: ['package'],
      summary: 'Gets all packages of an owner',
      operationId: 'listPackages',
    },
  })
  .get('/packages/:owner/:type/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PackagesModel.listPackageVersionsParams,
    query: PackagesModel.listPackageVersionsQuery,
    response: { 200: PackagesModel.listPackageVersionsResponse200, default: 'APIError' },
    detail: {
      tags: ['package'],
      summary: 'Gets all versions of a package',
      operationId: 'listPackageVersions',
    },
  })
  .delete('/packages/:owner/:type/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: PackagesModel.deletePackageParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['package'], summary: 'Delete a package', operationId: 'deletePackage' },
  })
  .get('/packages/:owner/:type/:name/-/latest', ({ params }) => { throw new Error('Not implemented') }, {
    params: PackagesModel.getLatestPackageVersionParams,
    response: { 200: 'Package', default: 'APIError' },
    detail: {
      tags: ['package'],
      summary: 'Gets the latest version of a package',
      operationId: 'getLatestPackageVersion',
    },
  })
  .post('/packages/:owner/:type/:name/-/link/:repo_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: PackagesModel.linkPackageParams,
    response: { 201: t.Void(), default: 'APIError' },
    detail: {
      tags: ['package'],
      summary: 'Link a package to a repository',
      operationId: 'linkPackage',
    },
  })
  .post('/packages/:owner/:type/:name/-/unlink', ({ params }) => { throw new Error('Not implemented') }, {
    params: PackagesModel.unlinkPackageParams,
    response: { 201: t.Void(), default: 'APIError' },
    detail: {
      tags: ['package'],
      summary: 'Unlink a package from a repository',
      operationId: 'unlinkPackage',
    },
  })
  .get('/packages/:owner/:type/:name/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: PackagesModel.getPackageParams,
    response: { 200: 'Package', default: 'APIError' },
    detail: { tags: ['package'], summary: 'Gets a package', operationId: 'getPackage' },
  })
  .delete('/packages/:owner/:type/:name/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: PackagesModel.deletePackageVersionParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['package'],
      summary: 'Delete a package version',
      operationId: 'deletePackageVersion',
    },
  })
  .get('/packages/:owner/:type/:name/:version/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: PackagesModel.listPackageFilesParams,
    response: { 200: PackagesModel.listPackageFilesResponse200, default: 'APIError' },
    detail: {
      tags: ['package'],
      summary: 'Gets all files of a package',
      operationId: 'listPackageFiles',
    },
  })
