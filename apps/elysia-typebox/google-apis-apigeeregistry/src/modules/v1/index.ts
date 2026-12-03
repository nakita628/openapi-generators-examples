import { Elysia } from 'elysia'
import {
  ApiSchema,
  ApiDeploymentSchema,
  ApiSpecSchema,
  ApiVersionSchema,
  ArtifactSchema,
  BuildSchema,
  ConfigSchema,
  EmptySchema,
  InstanceSchema,
  ListApiDeploymentsResponseSchema,
  ListApiSpecsResponseSchema,
  ListApiVersionsResponseSchema,
  ListApisResponseSchema,
  ListArtifactsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  OperationSchema,
  StatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Api: ApiSchema,
    ApiDeployment: ApiDeploymentSchema,
    ApiSpec: ApiSpecSchema,
    ApiVersion: ApiVersionSchema,
    Artifact: ArtifactSchema,
    Build: BuildSchema,
    Config: ConfigSchema,
    Empty: EmptySchema,
    Instance: InstanceSchema,
    ListApiDeploymentsResponse: ListApiDeploymentsResponseSchema,
    ListApiSpecsResponse: ListApiSpecsResponseSchema,
    ListApiVersionsResponse: ListApiVersionsResponseSchema,
    ListApisResponse: ListApisResponseSchema,
    ListArtifactsResponse: ListArtifactsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsOperationsGetParams,
    query: V1Model.apigeeregistryProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'apigeeregistry.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsArtifactsReplaceArtifactParams,
    query: V1Model.apigeeregistryProjectsLocationsArtifactsReplaceArtifactQuery,
    body: 'Artifact',
    response: { 200: 'Artifact' },
    detail: {
      tags: ['projects'],
      description: 'Used to replace a specified artifact.',
      operationId: 'apigeeregistry.projects.locations.artifacts.replaceArtifact',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsOperationsDeleteParams,
    query: V1Model.apigeeregistryProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'apigeeregistry.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsApisVersionsSpecsPatchParams,
    query: V1Model.apigeeregistryProjectsLocationsApisVersionsSpecsPatchQuery,
    body: 'ApiSpec',
    response: { 200: 'ApiSpec' },
    detail: {
      tags: ['projects'],
      description: 'Used to modify a specified spec.',
      operationId: 'apigeeregistry.projects.locations.apis.versions.specs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsListParams,
    query: V1Model.apigeeregistryProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'apigeeregistry.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsOperationsListParams,
    query: V1Model.apigeeregistryProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists operations that match the specified filter in the request. If the server doesn\'t support this method, it returns `UNIMPLEMENTED`. NOTE: the `name` binding allows API services to override the binding to use different resource name schemes, such as `users/*/operations`. To override the binding, API services can add a binding such as `"/v1/{name=users/*}/operations"` to their service configuration. For backwards compatibility, the default name includes the operations collection id, however overriding users must ensure the name binding is the parent resource, without the operations collection id.',
      operationId: 'apigeeregistry.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/apis', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsApisListParams,
    query: V1Model.apigeeregistryProjectsLocationsApisListQuery,
    response: { 200: 'ListApisResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns matching APIs.',
      operationId: 'apigeeregistry.projects.locations.apis.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/apis', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsApisCreateParams,
    query: V1Model.apigeeregistryProjectsLocationsApisCreateQuery,
    body: 'Api',
    response: { 200: 'Api' },
    detail: {
      tags: ['projects'],
      description: 'Creates a specified API.',
      operationId: 'apigeeregistry.projects.locations.apis.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/artifacts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsArtifactsListParams,
    query: V1Model.apigeeregistryProjectsLocationsArtifactsListQuery,
    response: { 200: 'ListArtifactsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns matching artifacts.',
      operationId: 'apigeeregistry.projects.locations.artifacts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/artifacts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsArtifactsCreateParams,
    query: V1Model.apigeeregistryProjectsLocationsArtifactsCreateQuery,
    body: 'Artifact',
    response: { 200: 'Artifact' },
    detail: {
      tags: ['projects'],
      description: 'Creates a specified artifact.',
      operationId: 'apigeeregistry.projects.locations.artifacts.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsApisDeploymentsListParams,
    query: V1Model.apigeeregistryProjectsLocationsApisDeploymentsListQuery,
    response: { 200: 'ListApiDeploymentsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns matching deployments.',
      operationId: 'apigeeregistry.projects.locations.apis.deployments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/deployments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsApisDeploymentsCreateParams,
    query: V1Model.apigeeregistryProjectsLocationsApisDeploymentsCreateQuery,
    body: 'ApiDeployment',
    response: { 200: 'ApiDeployment' },
    detail: {
      tags: ['projects'],
      description: 'Creates a specified deployment.',
      operationId: 'apigeeregistry.projects.locations.apis.deployments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsInstancesCreateParams,
    query: V1Model.apigeeregistryProjectsLocationsInstancesCreateQuery,
    body: 'Instance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Provisions instance resources for the Registry.',
      operationId: 'apigeeregistry.projects.locations.instances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/specs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsApisVersionsSpecsListParams,
    query: V1Model.apigeeregistryProjectsLocationsApisVersionsSpecsListQuery,
    response: { 200: 'ListApiSpecsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns matching specs.',
      operationId: 'apigeeregistry.projects.locations.apis.versions.specs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/specs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsApisVersionsSpecsCreateParams,
    query: V1Model.apigeeregistryProjectsLocationsApisVersionsSpecsCreateQuery,
    body: 'ApiSpec',
    response: { 200: 'ApiSpec' },
    detail: {
      tags: ['projects'],
      description: 'Creates a specified spec.',
      operationId: 'apigeeregistry.projects.locations.apis.versions.specs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsApisVersionsListParams,
    query: V1Model.apigeeregistryProjectsLocationsApisVersionsListQuery,
    response: { 200: 'ListApiVersionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns matching versions.',
      operationId: 'apigeeregistry.projects.locations.apis.versions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/versions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeregistryProjectsLocationsApisVersionsCreateParams,
    query: V1Model.apigeeregistryProjectsLocationsApisVersionsCreateQuery,
    body: 'ApiVersion',
    response: { 200: 'ApiVersion' },
    detail: {
      tags: ['projects'],
      description: 'Creates a specified version.',
      operationId: 'apigeeregistry.projects.locations.apis.versions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
