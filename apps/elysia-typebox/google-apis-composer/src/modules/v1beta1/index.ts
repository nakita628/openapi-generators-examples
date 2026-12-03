import { Elysia } from 'elysia'
import {
  AllowedIpRangeSchema,
  CidrBlockSchema,
  CloudDataLineageIntegrationSchema,
  DatabaseConfigSchema,
  DateSchema,
  EmptySchema,
  EncryptionConfigSchema,
  EnvironmentSchema,
  EnvironmentConfigSchema,
  IPAllocationPolicySchema,
  ImageVersionSchema,
  ListEnvironmentsResponseSchema,
  ListImageVersionsResponseSchema,
  ListOperationsResponseSchema,
  MaintenanceWindowSchema,
  MasterAuthorizedNetworksConfigSchema,
  NetworkingConfigSchema,
  NodeConfigSchema,
  OperationSchema,
  PrivateClusterConfigSchema,
  PrivateEnvironmentConfigSchema,
  RecoveryConfigSchema,
  ScheduledSnapshotsConfigSchema,
  SchedulerResourceSchema,
  SoftwareConfigSchema,
  StatusSchema,
  TriggererResourceSchema,
  WebServerConfigSchema,
  WebServerNetworkAccessControlSchema,
  WebServerResourceSchema,
  WorkerResourceSchema,
  WorkloadsConfigSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AllowedIpRange: AllowedIpRangeSchema,
    CidrBlock: CidrBlockSchema,
    CloudDataLineageIntegration: CloudDataLineageIntegrationSchema,
    DatabaseConfig: DatabaseConfigSchema,
    Date: DateSchema,
    Empty: EmptySchema,
    EncryptionConfig: EncryptionConfigSchema,
    Environment: EnvironmentSchema,
    EnvironmentConfig: EnvironmentConfigSchema,
    IPAllocationPolicy: IPAllocationPolicySchema,
    ImageVersion: ImageVersionSchema,
    ListEnvironmentsResponse: ListEnvironmentsResponseSchema,
    ListImageVersionsResponse: ListImageVersionsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    MaintenanceWindow: MaintenanceWindowSchema,
    MasterAuthorizedNetworksConfig: MasterAuthorizedNetworksConfigSchema,
    NetworkingConfig: NetworkingConfigSchema,
    NodeConfig: NodeConfigSchema,
    Operation: OperationSchema,
    PrivateClusterConfig: PrivateClusterConfigSchema,
    PrivateEnvironmentConfig: PrivateEnvironmentConfigSchema,
    RecoveryConfig: RecoveryConfigSchema,
    ScheduledSnapshotsConfig: ScheduledSnapshotsConfigSchema,
    SchedulerResource: SchedulerResourceSchema,
    SoftwareConfig: SoftwareConfigSchema,
    Status: StatusSchema,
    TriggererResource: TriggererResourceSchema,
    WebServerConfig: WebServerConfigSchema,
    WebServerNetworkAccessControl: WebServerNetworkAccessControlSchema,
    WebServerResource: WebServerResourceSchema,
    WorkerResource: WorkerResourceSchema,
    WorkloadsConfig: WorkloadsConfigSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.composerProjectsLocationsOperationsGetParams,
    query: V1beta1Model.composerProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'composer.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.composerProjectsLocationsOperationsDeleteParams,
    query: V1beta1Model.composerProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'composer.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.composerProjectsLocationsEnvironmentsPatchParams,
    query: V1beta1Model.composerProjectsLocationsEnvironmentsPatchQuery,
    body: 'Environment',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Update an environment.',
      operationId: 'composer.projects.locations.environments.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.composerProjectsLocationsOperationsListParams,
    query: V1beta1Model.composerProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'composer.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/environments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.composerProjectsLocationsEnvironmentsListParams,
    query: V1beta1Model.composerProjectsLocationsEnvironmentsListQuery,
    response: { 200: 'ListEnvironmentsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List environments.',
      operationId: 'composer.projects.locations.environments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/environments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.composerProjectsLocationsEnvironmentsCreateParams,
    query: V1beta1Model.composerProjectsLocationsEnvironmentsCreateQuery,
    body: 'Environment',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Create a new environment.',
      operationId: 'composer.projects.locations.environments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/imageVersions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.composerProjectsLocationsImageVersionsListParams,
    query: V1beta1Model.composerProjectsLocationsImageVersionsListQuery,
    response: { 200: 'ListImageVersionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List ImageVersions for provided location.',
      operationId: 'composer.projects.locations.imageVersions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
