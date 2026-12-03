import { Elysia } from 'elysia'
import {
  ContainerSchema,
  CustomerEncryptionKeySchema,
  GceConfidentialInstanceConfigSchema,
  GceInstanceSchema,
  GceRegionalPersistentDiskSchema,
  GceShieldedInstanceConfigSchema,
  HostSchema,
  ListOperationsResponseSchema,
  ListUsableWorkstationConfigsResponseSchema,
  ListUsableWorkstationsResponseSchema,
  ListWorkstationClustersResponseSchema,
  ListWorkstationConfigsResponseSchema,
  ListWorkstationsResponseSchema,
  OperationSchema,
  PersistentDirectorySchema,
  PrivateClusterConfigSchema,
  StatusSchema,
  WorkstationSchema,
  WorkstationClusterSchema,
  WorkstationConfigSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    Container: ContainerSchema,
    CustomerEncryptionKey: CustomerEncryptionKeySchema,
    GceConfidentialInstanceConfig: GceConfidentialInstanceConfigSchema,
    GceInstance: GceInstanceSchema,
    GceRegionalPersistentDisk: GceRegionalPersistentDiskSchema,
    GceShieldedInstanceConfig: GceShieldedInstanceConfigSchema,
    Host: HostSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListUsableWorkstationConfigsResponse: ListUsableWorkstationConfigsResponseSchema,
    ListUsableWorkstationsResponse: ListUsableWorkstationsResponseSchema,
    ListWorkstationClustersResponse: ListWorkstationClustersResponseSchema,
    ListWorkstationConfigsResponse: ListWorkstationConfigsResponseSchema,
    ListWorkstationsResponse: ListWorkstationsResponseSchema,
    Operation: OperationSchema,
    PersistentDirectory: PersistentDirectorySchema,
    PrivateClusterConfig: PrivateClusterConfigSchema,
    Status: StatusSchema,
    Workstation: WorkstationSchema,
    WorkstationCluster: WorkstationClusterSchema,
    WorkstationConfig: WorkstationConfigSchema,
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsWorkstationsGetParams,
    query:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsWorkstationsGetQuery,
    response: { 200: 'Workstation' },
    detail: {
      tags: ['projects'],
      description: 'Returns the requested workstation.',
      operationId:
        'workstations.projects.locations.workstationClusters.workstationConfigs.workstations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsWorkstationsDeleteParams,
    query:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsWorkstationsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Deletes the specified workstation.',
      operationId:
        'workstations.projects.locations.workstationClusters.workstationConfigs.workstations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsWorkstationsPatchParams,
    query:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsWorkstationsPatchQuery,
    body: 'Workstation',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates an existing workstation.',
      operationId:
        'workstations.projects.locations.workstationClusters.workstationConfigs.workstations.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workstationsProjectsLocationsOperationsListParams,
    query: V1betaModel.workstationsProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'workstations.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/workstationClusters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workstationsProjectsLocationsWorkstationClustersListParams,
    query: V1betaModel.workstationsProjectsLocationsWorkstationClustersListQuery,
    response: { 200: 'ListWorkstationClustersResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns all workstation clusters in the specified location.',
      operationId: 'workstations.projects.locations.workstationClusters.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/workstationClusters', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workstationsProjectsLocationsWorkstationClustersCreateParams,
    query: V1betaModel.workstationsProjectsLocationsWorkstationClustersCreateQuery,
    body: 'WorkstationCluster',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new workstation cluster.',
      operationId: 'workstations.projects.locations.workstationClusters.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/workstationConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsListParams,
    query: V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsListQuery,
    response: { 200: 'ListWorkstationConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns all workstation configurations in the specified cluster.',
      operationId: 'workstations.projects.locations.workstationClusters.workstationConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/workstationConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsCreateParams,
    query:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsCreateQuery,
    body: 'WorkstationConfig',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new workstation configuration.',
      operationId: 'workstations.projects.locations.workstationClusters.workstationConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/workstationConfigs:listUsable', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsListUsableParams,
    query:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsListUsableQuery,
    response: { 200: 'ListUsableWorkstationConfigsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Returns all workstation configurations in the specified cluster on which the caller has the "workstations.workstation.create" permission.',
      operationId:
        'workstations.projects.locations.workstationClusters.workstationConfigs.listUsable',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/workstations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsWorkstationsListParams,
    query:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsWorkstationsListQuery,
    response: { 200: 'ListWorkstationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns all Workstations using the specified config.',
      operationId:
        'workstations.projects.locations.workstationClusters.workstationConfigs.workstations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/workstations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsWorkstationsCreateParams,
    query:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsWorkstationsCreateQuery,
    body: 'Workstation',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new workstation.',
      operationId:
        'workstations.projects.locations.workstationClusters.workstationConfigs.workstations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/workstations:listUsable', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsWorkstationsListUsableParams,
    query:
      V1betaModel.workstationsProjectsLocationsWorkstationClustersWorkstationConfigsWorkstationsListUsableQuery,
    response: { 200: 'ListUsableWorkstationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Returns all Workstations using the specified config on which the caller has the "workstations.workstations.use" permission.',
      operationId:
        'workstations.projects.locations.workstationClusters.workstationConfigs.workstations.listUsable',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
