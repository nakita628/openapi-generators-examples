import { Elysia } from 'elysia'
import {
  AndroidAppSchema,
  DefaultResourcesSchema,
  EmptySchema,
  FinalizeDefaultLocationRequestSchema,
  FirebaseProjectSchema,
  IosAppSchema,
  ListAndroidAppsResponseSchema,
  ListAvailableLocationsResponseSchema,
  ListAvailableProjectsResponseSchema,
  ListFirebaseProjectsResponseSchema,
  ListIosAppsResponseSchema,
  ListShaCertificatesResponseSchema,
  ListWebAppsResponseSchema,
  LocationSchema,
  OperationSchema,
  ProjectInfoSchema,
  ShaCertificateSchema,
  StatusSchema,
  WebAppSchema,
  WebAppConfigSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AndroidApp: AndroidAppSchema,
    DefaultResources: DefaultResourcesSchema,
    Empty: EmptySchema,
    FinalizeDefaultLocationRequest: FinalizeDefaultLocationRequestSchema,
    FirebaseProject: FirebaseProjectSchema,
    IosApp: IosAppSchema,
    ListAndroidAppsResponse: ListAndroidAppsResponseSchema,
    ListAvailableLocationsResponse: ListAvailableLocationsResponseSchema,
    ListAvailableProjectsResponse: ListAvailableProjectsResponseSchema,
    ListFirebaseProjectsResponse: ListFirebaseProjectsResponseSchema,
    ListIosAppsResponse: ListIosAppsResponseSchema,
    ListShaCertificatesResponse: ListShaCertificatesResponseSchema,
    ListWebAppsResponse: ListWebAppsResponseSchema,
    Location: LocationSchema,
    Operation: OperationSchema,
    ProjectInfo: ProjectInfoSchema,
    ShaCertificate: ShaCertificateSchema,
    Status: StatusSchema,
    WebApp: WebAppSchema,
    WebAppConfig: WebAppConfigSchema,
  })
  .get('/v1beta1/availableProjects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.firebaseAvailableProjectsListQuery,
    response: { 200: 'ListAvailableProjectsResponse' },
    detail: {
      tags: ['availableProjects'],
      description:
        'Lists each [Google Cloud Platform (GCP) `Project`] (https://cloud.google.com/resource-manager/reference/rest/v1/projects) that can have Firebase resources added to it. A Project will only be listed if: - The caller has sufficient [Google IAM](https://cloud.google.com/iam) permissions to call AddFirebase. - The Project is not already a FirebaseProject. - The Project is not in an Organization which has policies that prevent Firebase resources from being added. ',
      operationId: 'firebase.availableProjects.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .get('/v1beta1/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.firebaseProjectsListQuery,
    response: { 200: 'ListFirebaseProjectsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists each FirebaseProject accessible to the caller. The elements are returned in no particular order, but they will be a consistent view of the Projects when additional requests are made with a `pageToken`. This method is eventually consistent with Project mutations, which means newly provisioned Projects and recent modifications to existing Projects might not be reflected in the set of Projects. The list will include only ACTIVE Projects. Use GetFirebaseProject for consistent reads as well as for additional Project details.',
      operationId: 'firebase.projects.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsWebAppsGetConfigParams,
    query: V1beta1Model.firebaseProjectsWebAppsGetConfigQuery,
    response: { 200: 'WebAppConfig' },
    detail: {
      tags: ['projects'],
      description: 'Gets the configuration artifact associated with the specified WebApp.',
      operationId: 'firebase.projects.webApps.getConfig',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsAndroidAppsShaDeleteParams,
    query: V1beta1Model.firebaseProjectsAndroidAppsShaDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Removes a ShaCertificate from the specified AndroidApp.',
      operationId: 'firebase.projects.androidApps.sha.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsWebAppsPatchParams,
    query: V1beta1Model.firebaseProjectsWebAppsPatchQuery,
    body: 'WebApp',
    response: { 200: 'WebApp' },
    detail: {
      tags: ['projects'],
      description: 'Updates the attributes of the specified WebApp.',
      operationId: 'firebase.projects.webApps.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/androidApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsAndroidAppsListParams,
    query: V1beta1Model.firebaseProjectsAndroidAppsListQuery,
    response: { 200: 'ListAndroidAppsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists each AndroidApp associated with the specified FirebaseProject. The elements are returned in no particular order, but will be a consistent view of the Apps when additional requests are made with a `pageToken`.',
      operationId: 'firebase.projects.androidApps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/androidApps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsAndroidAppsCreateParams,
    query: V1beta1Model.firebaseProjectsAndroidAppsCreateQuery,
    body: 'AndroidApp',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Requests the creation of a new AndroidApp in the specified FirebaseProject. The result of this call is an `Operation` which can be used to track the provisioning process. The `Operation` is automatically deleted after completion, so there is no need to call `DeleteOperation`.',
      operationId: 'firebase.projects.androidApps.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/availableLocations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsAvailableLocationsListParams,
    query: V1beta1Model.firebaseProjectsAvailableLocationsListQuery,
    response: { 200: 'ListAvailableLocationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "**DEPRECATED.** _Instead, use the applicable resource-specific REST API (or associated documentation, as needed) to determine valid locations for each resource used in your Project._ Lists the valid Google Cloud Platform (GCP) resource locations for the specified Project (including a FirebaseProject). One of these locations can be selected as the Project's [_default_ GCP resource location](https://firebase.google.com/docs/projects/locations), which is the geographical location where the Project's resources, such as Cloud Firestore, will be provisioned by default. However, if the default GCP resource location has already been set for the Project, then this setting cannot be changed. This call checks for any possible [location restrictions](https://cloud.google.com/resource-manager/docs/organization-policy/defining-locations) for the specified Project and, thus, might return a subset of all possible GCP resource locations. To list all GCP resource locations (regardless of any restrictions), call the endpoint without specifying a unique project identifier (that is, `/v1beta1/{parent=projects/-}/listAvailableLocations`). To call `ListAvailableLocations` with a specified project, a member must be at minimum a Viewer of the Project. Calls without a specified project do not require any specific project permissions.",
      operationId: 'firebase.projects.availableLocations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/defaultLocation:finalize', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsDefaultLocationFinalizeParams,
    query: V1beta1Model.firebaseProjectsDefaultLocationFinalizeQuery,
    body: 'FinalizeDefaultLocationRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        '**DEPRECATED.** _Instead, use the applicable resource-specific REST API to set the location for each resource used in your Project._ Sets the default Google Cloud Platform (GCP) resource location for the specified FirebaseProject. This method creates an App Engine application with a [default Cloud Storage bucket](https://cloud.google.com/appengine/docs/standard/python/googlecloudstorageclient/setting-up-cloud-storage#activating_a_cloud_storage_bucket), located in the specified [`locationId`](#body.request_body.FIELDS.location_id). This location must be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). After the default GCP resource location is finalized, or if it was already set, it cannot be changed. The default GCP resource location for the specified `FirebaseProject` might already be set because either the underlying GCP `Project` already has an App Engine application or `FinalizeDefaultLocation` was previously called with a specified `locationId`. Any new calls to `FinalizeDefaultLocation` with a *different* specified `locationId` will return a 409 error. The result of this call is an [`Operation`](../../v1beta1/operations), which can be used to track the provisioning process. The [`response`](../../v1beta1/operations#Operation.FIELDS.response) type of the `Operation` is google.protobuf.Empty. The `Operation` can be polled by its `name` using GetOperation until `done` is true. When `done` is true, the `Operation` has either succeeded or failed. If the `Operation` has succeeded, its [`response`](../../v1beta1/operations#Operation.FIELDS.response) will be set to a google.protobuf.Empty; if the `Operation` has failed, its `error` will be set to a google.rpc.Status. The `Operation` is automatically deleted after completion, so there is no need to call DeleteOperation. All fields listed in the [request body](#request-body) are required. To call `FinalizeDefaultLocation`, a member must be an Owner of the Project.',
      operationId: 'firebase.projects.defaultLocation.finalize',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/iosApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsIosAppsListParams,
    query: V1beta1Model.firebaseProjectsIosAppsListQuery,
    response: { 200: 'ListIosAppsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists each IosApp associated with the specified FirebaseProject. The elements are returned in no particular order, but will be a consistent view of the Apps when additional requests are made with a `pageToken`.',
      operationId: 'firebase.projects.iosApps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/iosApps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsIosAppsCreateParams,
    query: V1beta1Model.firebaseProjectsIosAppsCreateQuery,
    body: 'IosApp',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Requests the creation of a new IosApp in the specified FirebaseProject. The result of this call is an `Operation` which can be used to track the provisioning process. The `Operation` is automatically deleted after completion, so there is no need to call `DeleteOperation`.',
      operationId: 'firebase.projects.iosApps.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/sha', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsAndroidAppsShaListParams,
    query: V1beta1Model.firebaseProjectsAndroidAppsShaListQuery,
    response: { 200: 'ListShaCertificatesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the SHA-1 and SHA-256 certificates for the specified AndroidApp.',
      operationId: 'firebase.projects.androidApps.sha.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/sha', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsAndroidAppsShaCreateParams,
    query: V1beta1Model.firebaseProjectsAndroidAppsShaCreateQuery,
    body: 'ShaCertificate',
    response: { 200: 'ShaCertificate' },
    detail: {
      tags: ['projects'],
      description: 'Adds a ShaCertificate to the specified AndroidApp.',
      operationId: 'firebase.projects.androidApps.sha.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/webApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsWebAppsListParams,
    query: V1beta1Model.firebaseProjectsWebAppsListQuery,
    response: { 200: 'ListWebAppsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists each WebApp associated with the specified FirebaseProject. The elements are returned in no particular order, but will be a consistent view of the Apps when additional requests are made with a `pageToken`.',
      operationId: 'firebase.projects.webApps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/webApps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebaseProjectsWebAppsCreateParams,
    query: V1beta1Model.firebaseProjectsWebAppsCreateQuery,
    body: 'WebApp',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Requests the creation of a new WebApp in the specified FirebaseProject. The result of this call is an `Operation` which can be used to track the provisioning process. The `Operation` is automatically deleted after completion, so there is no need to call `DeleteOperation`.',
      operationId: 'firebase.projects.webApps.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
