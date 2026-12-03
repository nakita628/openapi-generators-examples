import { Elysia } from 'elysia'
import {
  AutomaticUpdatePolicySchema,
  BuildConfigSchema,
  DateSchema,
  EventFilterSchema,
  EventTriggerSchema,
  FunctionSchema,
  GenerateUploadUrlRequestSchema,
  GenerateUploadUrlResponseSchema,
  GoogleCloudFunctionsV2StateMessageSchema,
  ListFunctionsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListRuntimesResponseSchema,
  LocationSchema,
  OnDeployUpdatePolicySchema,
  OperationSchema,
  RepoSourceSchema,
  RuntimeSchema,
  SecretEnvVarSchema,
  SecretVersionSchema,
  SecretVolumeSchema,
  ServiceConfigSchema,
  SourceSchema,
  SourceProvenanceSchema,
  StatusSchema,
  StorageSourceSchema,
  UpgradeInfoSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AutomaticUpdatePolicy: AutomaticUpdatePolicySchema,
    BuildConfig: BuildConfigSchema,
    Date: DateSchema,
    EventFilter: EventFilterSchema,
    EventTrigger: EventTriggerSchema,
    Function: FunctionSchema,
    GenerateUploadUrlRequest: GenerateUploadUrlRequestSchema,
    GenerateUploadUrlResponse: GenerateUploadUrlResponseSchema,
    GoogleCloudFunctionsV2StateMessage: GoogleCloudFunctionsV2StateMessageSchema,
    ListFunctionsResponse: ListFunctionsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListRuntimesResponse: ListRuntimesResponseSchema,
    Location: LocationSchema,
    OnDeployUpdatePolicy: OnDeployUpdatePolicySchema,
    Operation: OperationSchema,
    RepoSource: RepoSourceSchema,
    Runtime: RuntimeSchema,
    SecretEnvVar: SecretEnvVarSchema,
    SecretVersion: SecretVersionSchema,
    SecretVolume: SecretVolumeSchema,
    ServiceConfig: ServiceConfigSchema,
    Source: SourceSchema,
    SourceProvenance: SourceProvenanceSchema,
    Status: StatusSchema,
    StorageSource: StorageSourceSchema,
    UpgradeInfo: UpgradeInfoSchema,
  })
  .get('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.cloudfunctionsProjectsLocationsOperationsGetParams,
    query: V2Model.cloudfunctionsProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'cloudfunctions.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.cloudfunctionsProjectsLocationsFunctionsDeleteParams,
    query: V2Model.cloudfunctionsProjectsLocationsFunctionsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes a function with the given name from the specified project. If the given function is used by some trigger, the trigger will be updated to remove this function.',
      operationId: 'cloudfunctions.projects.locations.functions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.cloudfunctionsProjectsLocationsFunctionsPatchParams,
    query: V2Model.cloudfunctionsProjectsLocationsFunctionsPatchQuery,
    body: 'Function',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates existing function.',
      operationId: 'cloudfunctions.projects.locations.functions.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.cloudfunctionsProjectsLocationsListParams,
    query: V2Model.cloudfunctionsProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'cloudfunctions.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.cloudfunctionsProjectsLocationsOperationsListParams,
    query: V2Model.cloudfunctionsProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'cloudfunctions.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/functions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.cloudfunctionsProjectsLocationsFunctionsListParams,
    query: V2Model.cloudfunctionsProjectsLocationsFunctionsListQuery,
    response: { 200: 'ListFunctionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns a list of functions that belong to the requested project.',
      operationId: 'cloudfunctions.projects.locations.functions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:parent/functions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.cloudfunctionsProjectsLocationsFunctionsCreateParams,
    query: V2Model.cloudfunctionsProjectsLocationsFunctionsCreateQuery,
    body: 'Function',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new function. If a function with the given name already exists in the specified project, the long running operation will return `ALREADY_EXISTS` error.',
      operationId: 'cloudfunctions.projects.locations.functions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:parent/functions:generateUploadUrl', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.cloudfunctionsProjectsLocationsFunctionsGenerateUploadUrlParams,
    query: V2Model.cloudfunctionsProjectsLocationsFunctionsGenerateUploadUrlQuery,
    body: 'GenerateUploadUrlRequest',
    response: { 200: 'GenerateUploadUrlResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Returns a signed URL for uploading a function source code. For more information about the signed URL usage see: https://cloud.google.com/storage/docs/access-control/signed-urls. Once the function source code upload is complete, the used signed URL should be provided in CreateFunction or UpdateFunction request as a reference to the function source code. When uploading source code to the generated signed URL, please follow these restrictions: * Source file type should be a zip file. * No credentials should be attached - the signed URLs provide access to the target bucket using internal service identity; if credentials were attached, the identity from the credentials would be used, but that identity does not have permissions to upload files to the URL. When making a HTTP PUT request, specify this header: * `content-type: application/zip` Do not specify this header: * `Authorization: Bearer YOUR_TOKEN`',
      operationId: 'cloudfunctions.projects.locations.functions.generateUploadUrl',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/runtimes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.cloudfunctionsProjectsLocationsRuntimesListParams,
    query: V2Model.cloudfunctionsProjectsLocationsRuntimesListQuery,
    response: { 200: 'ListRuntimesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns a list of runtimes that are supported for the requested project.',
      operationId: 'cloudfunctions.projects.locations.runtimes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
