import { Elysia } from 'elysia'
import {
  BackupSchema,
  EmptySchema,
  FileShareConfigSchema,
  InstanceSchema,
  ListBackupsResponseSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListSnapshotsResponseSchema,
  LocationSchema,
  NetworkConfigSchema,
  NfsExportOptionsSchema,
  OperationSchema,
  SnapshotSchema,
  StatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Backup: BackupSchema,
    Empty: EmptySchema,
    FileShareConfig: FileShareConfigSchema,
    Instance: InstanceSchema,
    ListBackupsResponse: ListBackupsResponseSchema,
    ListInstancesResponse: ListInstancesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListSnapshotsResponse: ListSnapshotsResponseSchema,
    Location: LocationSchema,
    NetworkConfig: NetworkConfigSchema,
    NfsExportOptions: NfsExportOptionsSchema,
    Operation: OperationSchema,
    Snapshot: SnapshotSchema,
    Status: StatusSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.fileProjectsLocationsOperationsGetParams,
    query: V1Model.fileProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'file.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.fileProjectsLocationsOperationsDeleteParams,
    query: V1Model.fileProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'file.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.fileProjectsLocationsInstancesSnapshotsPatchParams,
    query: V1Model.fileProjectsLocationsInstancesSnapshotsPatchQuery,
    body: 'Snapshot',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates the settings of a specific snapshot.',
      operationId: 'file.projects.locations.instances.snapshots.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.fileProjectsLocationsListParams,
    query: V1Model.fileProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'file.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.fileProjectsLocationsOperationsListParams,
    query: V1Model.fileProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'file.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/backups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.fileProjectsLocationsBackupsListParams,
    query: V1Model.fileProjectsLocationsBackupsListQuery,
    response: { 200: 'ListBackupsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all backups in a project for either a specified location or for all locations.',
      operationId: 'file.projects.locations.backups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/backups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.fileProjectsLocationsBackupsCreateParams,
    query: V1Model.fileProjectsLocationsBackupsCreateQuery,
    body: 'Backup',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a backup.',
      operationId: 'file.projects.locations.backups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.fileProjectsLocationsInstancesListParams,
    query: V1Model.fileProjectsLocationsInstancesListQuery,
    response: { 200: 'ListInstancesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all instances in a project for either a specified location or for all locations.',
      operationId: 'file.projects.locations.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.fileProjectsLocationsInstancesCreateParams,
    query: V1Model.fileProjectsLocationsInstancesCreateQuery,
    body: 'Instance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates an instance. When creating from a backup, the capacity of the new instance needs to be equal to or larger than the capacity of the backup (and also equal to or larger than the minimum capacity of the tier).',
      operationId: 'file.projects.locations.instances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/snapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.fileProjectsLocationsInstancesSnapshotsListParams,
    query: V1Model.fileProjectsLocationsInstancesSnapshotsListQuery,
    response: { 200: 'ListSnapshotsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all snapshots in a project for either a specified location or for all locations.',
      operationId: 'file.projects.locations.instances.snapshots.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/snapshots', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.fileProjectsLocationsInstancesSnapshotsCreateParams,
    query: V1Model.fileProjectsLocationsInstancesSnapshotsCreateQuery,
    body: 'Snapshot',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a snapshot.',
      operationId: 'file.projects.locations.instances.snapshots.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
