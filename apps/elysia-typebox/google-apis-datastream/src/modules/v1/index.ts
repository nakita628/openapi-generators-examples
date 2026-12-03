import { Elysia } from 'elysia'
import {
  AvroFileFormatSchema,
  BackfillAllStrategySchema,
  BackfillJobSchema,
  BackfillNoneStrategySchema,
  BigQueryDestinationConfigSchema,
  BigQueryProfileSchema,
  ConnectionProfileSchema,
  DatasetTemplateSchema,
  DestinationConfigSchema,
  DiscoverConnectionProfileRequestSchema,
  DiscoverConnectionProfileResponseSchema,
  DropLargeObjectsSchema,
  ErrorSchema,
  ForwardSshTunnelConnectivitySchema,
  GcsDestinationConfigSchema,
  GcsProfileSchema,
  JsonFileFormatSchema,
  ListConnectionProfilesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListPrivateConnectionsResponseSchema,
  ListRoutesResponseSchema,
  ListStreamObjectsResponseSchema,
  ListStreamsResponseSchema,
  LocationSchema,
  LookupStreamObjectRequestSchema,
  MysqlColumnSchema,
  MysqlDatabaseSchema,
  MysqlObjectIdentifierSchema,
  MysqlProfileSchema,
  MysqlRdbmsSchema,
  MysqlSourceConfigSchema,
  MysqlSslConfigSchema,
  MysqlTableSchema,
  OperationSchema,
  OracleColumnSchema,
  OracleObjectIdentifierSchema,
  OracleProfileSchema,
  OracleRdbmsSchema,
  OracleSchemaSchema,
  OracleSourceConfigSchema,
  OracleTableSchema,
  PostgresqlColumnSchema,
  PostgresqlObjectIdentifierSchema,
  PostgresqlProfileSchema,
  PostgresqlRdbmsSchema,
  PostgresqlSchemaSchema,
  PostgresqlSourceConfigSchema,
  PostgresqlTableSchema,
  PrivateConnectionSchema,
  PrivateConnectivitySchema,
  RouteSchema,
  SingleTargetDatasetSchema,
  SourceConfigSchema,
  SourceHierarchyDatasetsSchema,
  SourceObjectIdentifierSchema,
  StaticServiceIpConnectivitySchema,
  StatusSchema,
  StreamSchema,
  StreamLargeObjectsSchema,
  StreamObjectSchema,
  VpcPeeringConfigSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AvroFileFormat: AvroFileFormatSchema,
    BackfillAllStrategy: BackfillAllStrategySchema,
    BackfillJob: BackfillJobSchema,
    BackfillNoneStrategy: BackfillNoneStrategySchema,
    BigQueryDestinationConfig: BigQueryDestinationConfigSchema,
    BigQueryProfile: BigQueryProfileSchema,
    ConnectionProfile: ConnectionProfileSchema,
    DatasetTemplate: DatasetTemplateSchema,
    DestinationConfig: DestinationConfigSchema,
    DiscoverConnectionProfileRequest: DiscoverConnectionProfileRequestSchema,
    DiscoverConnectionProfileResponse: DiscoverConnectionProfileResponseSchema,
    DropLargeObjects: DropLargeObjectsSchema,
    Error: ErrorSchema,
    ForwardSshTunnelConnectivity: ForwardSshTunnelConnectivitySchema,
    GcsDestinationConfig: GcsDestinationConfigSchema,
    GcsProfile: GcsProfileSchema,
    JsonFileFormat: JsonFileFormatSchema,
    ListConnectionProfilesResponse: ListConnectionProfilesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListPrivateConnectionsResponse: ListPrivateConnectionsResponseSchema,
    ListRoutesResponse: ListRoutesResponseSchema,
    ListStreamObjectsResponse: ListStreamObjectsResponseSchema,
    ListStreamsResponse: ListStreamsResponseSchema,
    Location: LocationSchema,
    LookupStreamObjectRequest: LookupStreamObjectRequestSchema,
    MysqlColumn: MysqlColumnSchema,
    MysqlDatabase: MysqlDatabaseSchema,
    MysqlObjectIdentifier: MysqlObjectIdentifierSchema,
    MysqlProfile: MysqlProfileSchema,
    MysqlRdbms: MysqlRdbmsSchema,
    MysqlSourceConfig: MysqlSourceConfigSchema,
    MysqlSslConfig: MysqlSslConfigSchema,
    MysqlTable: MysqlTableSchema,
    Operation: OperationSchema,
    OracleColumn: OracleColumnSchema,
    OracleObjectIdentifier: OracleObjectIdentifierSchema,
    OracleProfile: OracleProfileSchema,
    OracleRdbms: OracleRdbmsSchema,
    OracleSchema: OracleSchemaSchema,
    OracleSourceConfig: OracleSourceConfigSchema,
    OracleTable: OracleTableSchema,
    PostgresqlColumn: PostgresqlColumnSchema,
    PostgresqlObjectIdentifier: PostgresqlObjectIdentifierSchema,
    PostgresqlProfile: PostgresqlProfileSchema,
    PostgresqlRdbms: PostgresqlRdbmsSchema,
    PostgresqlSchema: PostgresqlSchemaSchema,
    PostgresqlSourceConfig: PostgresqlSourceConfigSchema,
    PostgresqlTable: PostgresqlTableSchema,
    PrivateConnection: PrivateConnectionSchema,
    PrivateConnectivity: PrivateConnectivitySchema,
    Route: RouteSchema,
    SingleTargetDataset: SingleTargetDatasetSchema,
    SourceConfig: SourceConfigSchema,
    SourceHierarchyDatasets: SourceHierarchyDatasetsSchema,
    SourceObjectIdentifier: SourceObjectIdentifierSchema,
    StaticServiceIpConnectivity: StaticServiceIpConnectivitySchema,
    Status: StatusSchema,
    Stream: StreamSchema,
    StreamLargeObjects: StreamLargeObjectsSchema,
    StreamObject: StreamObjectSchema,
    VpcPeeringConfig: VpcPeeringConfigSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsStreamsObjectsGetParams,
    query: V1Model.datastreamProjectsLocationsStreamsObjectsGetQuery,
    response: { 200: 'StreamObject' },
    detail: {
      tags: ['projects'],
      description: 'Use this method to get details about a stream object.',
      operationId: 'datastream.projects.locations.streams.objects.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsStreamsDeleteParams,
    query: V1Model.datastreamProjectsLocationsStreamsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Use this method to delete a stream.',
      operationId: 'datastream.projects.locations.streams.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsStreamsPatchParams,
    query: V1Model.datastreamProjectsLocationsStreamsPatchQuery,
    body: 'Stream',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Use this method to update the configuration of a stream.',
      operationId: 'datastream.projects.locations.streams.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsListParams,
    query: V1Model.datastreamProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'datastream.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsOperationsListParams,
    query: V1Model.datastreamProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'datastream.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/connectionProfiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsConnectionProfilesListParams,
    query: V1Model.datastreamProjectsLocationsConnectionProfilesListQuery,
    response: { 200: 'ListConnectionProfilesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Use this method to list connection profiles created in a project and location.',
      operationId: 'datastream.projects.locations.connectionProfiles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/connectionProfiles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsConnectionProfilesCreateParams,
    query: V1Model.datastreamProjectsLocationsConnectionProfilesCreateQuery,
    body: 'ConnectionProfile',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Use this method to create a connection profile in a project and location.',
      operationId: 'datastream.projects.locations.connectionProfiles.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/connectionProfiles:discover', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsConnectionProfilesDiscoverParams,
    query: V1Model.datastreamProjectsLocationsConnectionProfilesDiscoverQuery,
    body: 'DiscoverConnectionProfileRequest',
    response: { 200: 'DiscoverConnectionProfileResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Use this method to discover a connection profile. The discover API call exposes the data objects and metadata belonging to the profile. Typically, a request returns children data objects of a parent data object that's optionally supplied in the request.",
      operationId: 'datastream.projects.locations.connectionProfiles.discover',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/objects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsStreamsObjectsListParams,
    query: V1Model.datastreamProjectsLocationsStreamsObjectsListQuery,
    response: { 200: 'ListStreamObjectsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Use this method to list the objects of a specific stream.',
      operationId: 'datastream.projects.locations.streams.objects.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/objects:lookup', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsStreamsObjectsLookupParams,
    query: V1Model.datastreamProjectsLocationsStreamsObjectsLookupQuery,
    body: 'LookupStreamObjectRequest',
    response: { 200: 'StreamObject' },
    detail: {
      tags: ['projects'],
      description: 'Use this method to look up a stream object by its source object identifier.',
      operationId: 'datastream.projects.locations.streams.objects.lookup',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/privateConnections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsPrivateConnectionsListParams,
    query: V1Model.datastreamProjectsLocationsPrivateConnectionsListQuery,
    response: { 200: 'ListPrivateConnectionsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Use this method to list private connectivity configurations in a project and location.',
      operationId: 'datastream.projects.locations.privateConnections.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/privateConnections', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsPrivateConnectionsCreateParams,
    query: V1Model.datastreamProjectsLocationsPrivateConnectionsCreateQuery,
    body: 'PrivateConnection',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Use this method to create a private connectivity configuration.',
      operationId: 'datastream.projects.locations.privateConnections.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/routes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsPrivateConnectionsRoutesListParams,
    query: V1Model.datastreamProjectsLocationsPrivateConnectionsRoutesListQuery,
    response: { 200: 'ListRoutesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Use this method to list routes created for a private connectivity configuration in a project and location.',
      operationId: 'datastream.projects.locations.privateConnections.routes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/routes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsPrivateConnectionsRoutesCreateParams,
    query: V1Model.datastreamProjectsLocationsPrivateConnectionsRoutesCreateQuery,
    body: 'Route',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Use this method to create a route for a private connectivity configuration in a project and location.',
      operationId: 'datastream.projects.locations.privateConnections.routes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/streams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsStreamsListParams,
    query: V1Model.datastreamProjectsLocationsStreamsListQuery,
    response: { 200: 'ListStreamsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Use this method to list streams in a project and location.',
      operationId: 'datastream.projects.locations.streams.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/streams', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datastreamProjectsLocationsStreamsCreateParams,
    query: V1Model.datastreamProjectsLocationsStreamsCreateQuery,
    body: 'Stream',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Use this method to create a stream.',
      operationId: 'datastream.projects.locations.streams.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
