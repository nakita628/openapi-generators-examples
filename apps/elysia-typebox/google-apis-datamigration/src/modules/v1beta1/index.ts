import { Elysia } from 'elysia'
import {
  CloudSqlConnectionProfileSchema,
  CloudSqlSettingsSchema,
  ConnectionProfileSchema,
  DatabaseTypeSchema,
  EmptySchema,
  ListConnectionProfilesResponseSchema,
  ListLocationsResponseSchema,
  ListMigrationJobsResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  MigrationJobSchema,
  MySqlConnectionProfileSchema,
  OperationSchema,
  ReverseSshConnectivitySchema,
  SqlAclEntrySchema,
  SqlIpConfigSchema,
  SslConfigSchema,
  StaticIpConnectivitySchema,
  StatusSchema,
  VpcPeeringConnectivitySchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    CloudSqlConnectionProfile: CloudSqlConnectionProfileSchema,
    CloudSqlSettings: CloudSqlSettingsSchema,
    ConnectionProfile: ConnectionProfileSchema,
    DatabaseType: DatabaseTypeSchema,
    Empty: EmptySchema,
    ListConnectionProfilesResponse: ListConnectionProfilesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListMigrationJobsResponse: ListMigrationJobsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    MigrationJob: MigrationJobSchema,
    MySqlConnectionProfile: MySqlConnectionProfileSchema,
    Operation: OperationSchema,
    ReverseSshConnectivity: ReverseSshConnectivitySchema,
    SqlAclEntry: SqlAclEntrySchema,
    SqlIpConfig: SqlIpConfigSchema,
    SslConfig: SslConfigSchema,
    StaticIpConnectivity: StaticIpConnectivitySchema,
    Status: StatusSchema,
    VpcPeeringConnectivity: VpcPeeringConnectivitySchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datamigrationProjectsLocationsOperationsGetParams,
    query: V1beta1Model.datamigrationProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'datamigration.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datamigrationProjectsLocationsOperationsDeleteParams,
    query: V1beta1Model.datamigrationProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'datamigration.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datamigrationProjectsLocationsMigrationJobsPatchParams,
    query: V1beta1Model.datamigrationProjectsLocationsMigrationJobsPatchQuery,
    body: 'MigrationJob',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates the parameters of a single migration job.',
      operationId: 'datamigration.projects.locations.migrationJobs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datamigrationProjectsLocationsListParams,
    query: V1beta1Model.datamigrationProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'datamigration.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datamigrationProjectsLocationsOperationsListParams,
    query: V1beta1Model.datamigrationProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'datamigration.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/connectionProfiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datamigrationProjectsLocationsConnectionProfilesListParams,
    query: V1beta1Model.datamigrationProjectsLocationsConnectionProfilesListQuery,
    response: { 200: 'ListConnectionProfilesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Retrieve a list of all connection profiles in a given project and location.',
      operationId: 'datamigration.projects.locations.connectionProfiles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/connectionProfiles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datamigrationProjectsLocationsConnectionProfilesCreateParams,
    query: V1beta1Model.datamigrationProjectsLocationsConnectionProfilesCreateQuery,
    body: 'ConnectionProfile',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new connection profile in a given project and location.',
      operationId: 'datamigration.projects.locations.connectionProfiles.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/migrationJobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datamigrationProjectsLocationsMigrationJobsListParams,
    query: V1beta1Model.datamigrationProjectsLocationsMigrationJobsListQuery,
    response: { 200: 'ListMigrationJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists migration jobs in a given project and location.',
      operationId: 'datamigration.projects.locations.migrationJobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/migrationJobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datamigrationProjectsLocationsMigrationJobsCreateParams,
    query: V1beta1Model.datamigrationProjectsLocationsMigrationJobsCreateQuery,
    body: 'MigrationJob',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new migration job in a given project and location.',
      operationId: 'datamigration.projects.locations.migrationJobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
