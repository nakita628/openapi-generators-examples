import { Elysia, t } from 'elysia'
import {
  AlgorithmSchema,
  AppDIdSchema,
  AppDVersionSchema,
  AppNameSchema,
  AppPkgOperationalStateSchema,
  AppPkgArtifactInfoSchema,
  AppPkgIdSchema,
  AppPkgInfoSchema,
  AppPkgInfoLinksSchema,
  AppPkgInfoModificationsSchema,
  AppPkgSWImageInfoSchema,
  AppProviderSchema,
  AppSoftwareVersionSchema,
  ChecksumSchema,
  CreateAppPkgSchema,
  HashSchema,
  KeyValuePairsSchema,
  LinkTypeSchema,
  OnboardingStateSchema,
  ProblemDetailsSchema,
  URISchema,
  UsageStateSchema,
} from '../../components/schemas'
import { AppPackagesModel } from './model'

export const appPackages = new Elysia()
  .model({
    Algorithm: AlgorithmSchema,
    AppDId: AppDIdSchema,
    AppDVersion: AppDVersionSchema,
    AppName: AppNameSchema,
    AppPkgOperationalState: AppPkgOperationalStateSchema,
    AppPkgArtifactInfo: AppPkgArtifactInfoSchema,
    AppPkgId: AppPkgIdSchema,
    AppPkgInfo: AppPkgInfoSchema,
    AppPkgInfoLinks: AppPkgInfoLinksSchema,
    AppPkgInfoModifications: AppPkgInfoModificationsSchema,
    AppPkgSWImageInfo: AppPkgSWImageInfoSchema,
    AppProvider: AppProviderSchema,
    AppSoftwareVersion: AppSoftwareVersionSchema,
    Checksum: ChecksumSchema,
    CreateAppPkg: CreateAppPkgSchema,
    Hash: HashSchema,
    KeyValuePairs: KeyValuePairsSchema,
    LinkType: LinkTypeSchema,
    OnboardingState: OnboardingStateSchema,
    ProblemDetails: ProblemDetailsSchema,
    URI: URISchema,
    UsageState: UsageStateSchema,
  })
  .get('/app_packages', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppPackagesModel.app_packagesGETQuery,
    response: {
      200: AppPackagesModel.app_packagesGETResponse200,
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary: 'Queries information relating to on-boarded application packages in the MEO',
      description: 'queries information relating to on-boarded application packages in the MEO',
      operationId: 'app_packagesGET',
    },
  })
  .post('/app_packages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAppPkg',
    response: {
      201: AppPackagesModel.app_packagesPOSTResponse201,
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary: 'Create a resource for on-boarding an application package to a MEO',
      description: 'Create a resource for on-boarding an application package to a MEO',
      operationId: 'app_packagesPOST',
    },
  })
  .get('/app_packages/:appPkgId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppPackagesModel.app_packageGETParams,
    response: {
      200: 'AppPkgInfo',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary: 'Queries the information related to individual application package resources',
      description: 'Queries the information related to individual application package resources',
      operationId: 'app_packageGET',
    },
  })
  .delete('/app_packages/:appPkgId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppPackagesModel.app_packageDELETEParams,
    response: {
      204: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary: 'Deletes an individual application package resources',
      description: 'Deletes an individual application package resources',
      operationId: 'app_packageDELETE',
    },
  })
  .patch('/app_packages/:appPkgId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppPackagesModel.app_packagePATCHParams,
    body: 'AppPkgInfoModifications',
    response: {
      200: 'AppPkgInfoModifications',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      409: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary: 'Updates the operational state of an individual application package resource',
      description: 'Updates the operational state of an individual application package resources',
      operationId: 'app_packagePATCH',
    },
  })
  .get('/app_packages/:appPkgId/appd', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppPackagesModel.appPkgIdGETParams,
    query: AppPackagesModel.appPkgIdGETQuery,
    response: {
      200: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary:
        'Reads the content of the AppD of on-boarded individual application package resources.',
      description:
        'Reads the content of the AppD of on-boarded individual application package resources.',
      operationId: 'appPkgIdGET',
    },
  })
  .get('/app_packages/:appPkgId/package_content', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppPackagesModel.appPkgGETParams,
    response: {
      200: t.Void(),
      206: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      416: t.Void(),
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary: 'Fetch the onboarded application package content identified by appPkgId or appDId.',
      description:
        'Fetch the onboarded application package content identified by appPkgId or appDId.',
      operationId: 'appPkgGET',
    },
  })
  .put('/app_packages/:appPkgId/package_content', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppPackagesModel.appPkgPUTParams,
    response: {
      202: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      409: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary: 'Uploads the content of application package.',
      description: 'Uploads the content of application package.',
      operationId: 'appPkgPUT',
    },
  })
