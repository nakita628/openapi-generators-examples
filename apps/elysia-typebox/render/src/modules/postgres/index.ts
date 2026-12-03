import { Elysia, t } from 'elysia'
import {
  CidrBlockAndDescriptionSchema,
  CursorSchema,
  DatabaseRoleSchema,
  DatabaseStatusSchema,
  ErrorSchema,
  OwnerSchema,
  PostgresSchema,
  PostgresConnectionInfoSchema,
  PostgresDetailSchema,
  PostgresPATCHInputSchema,
  PostgresPOSTInputSchema,
  PostgresVersionSchema,
  PostgresWithCursorSchema,
  ReadReplicaSchema,
  ReadReplicaInputSchema,
  ReadReplicasSchema,
  ReadReplicasInputSchema,
  RegionSchema,
  SuspenderTypeSchema,
} from '../../components/schemas'
import { PostgresModel } from './model'

export const postgres = new Elysia()
  .model({
    CidrBlockAndDescription: CidrBlockAndDescriptionSchema,
    Cursor: CursorSchema,
    DatabaseRole: DatabaseRoleSchema,
    DatabaseStatus: DatabaseStatusSchema,
    Error: ErrorSchema,
    Owner: OwnerSchema,
    Postgres: PostgresSchema,
    PostgresConnectionInfo: PostgresConnectionInfoSchema,
    PostgresDetail: PostgresDetailSchema,
    PostgresPATCHInput: PostgresPATCHInputSchema,
    PostgresPOSTInput: PostgresPOSTInputSchema,
    PostgresVersion: PostgresVersionSchema,
    PostgresWithCursor: PostgresWithCursorSchema,
    ReadReplica: ReadReplicaSchema,
    ReadReplicaInput: ReadReplicaInputSchema,
    ReadReplicas: ReadReplicasSchema,
    ReadReplicasInput: ReadReplicasInputSchema,
    Region: RegionSchema,
    SuspenderType: SuspenderTypeSchema,
  })
  .get('/postgres', ({ query }) => { throw new Error('Not implemented') }, {
    query: PostgresModel.listPostgresQuery,
    response: {
      200: PostgresModel.listPostgresResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'List Postgres instances',
      description:
        'List Postgres instances matching the provided filters. If no filters are provided, all Postgres instances are returned.\n',
      operationId: 'list-postgres',
    },
  })
  .post('/postgres', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PostgresPOSTInput',
    response: {
      201: 'PostgresDetail',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Create Postgres instance',
      description: 'Create a new Postgres instance.\n',
      operationId: 'create-postgres',
    },
  })
  .get('/postgres/:postgresId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.retrievePostgresParams,
    response: {
      200: 'PostgresDetail',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Retrieve Postgres instance',
      description: 'Retrieve a Postgres instance by ID.\n',
      operationId: 'retrieve-postgres',
    },
  })
  .delete('/postgres/:postgresId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.deletePostgresParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Delete Postgres instance',
      description:
        'Delete a Postgres instance by ID. This operation is irreversible, and\nall data will be lost.\n',
      operationId: 'delete-postgres',
    },
  })
  .patch('/postgres/:postgresId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.updatePostgresParams,
    body: 'PostgresPATCHInput',
    response: {
      200: 'PostgresDetail',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Update Postgres instance',
      description: 'Update a Postgres instance by ID.\n',
      operationId: 'update-postgres',
    },
  })
  .get('/postgres/:postgresId/connection-info', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.retrievePostgresConnectionInfoParams,
    response: {
      200: 'PostgresConnectionInfo',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Retrieve Postgres connection info',
      description:
        'Retrieve connection info for a Postgres instance by ID. Connection info includes sensitive information.\n',
      operationId: 'retrieve-postgres-connection-info',
    },
  })
  .get('/postgres/:postgresId/recovery', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.retrievePostgresRecoveryInfoParams,
    response: {
      200: PostgresModel.retrievePostgresRecoveryInfoResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Retrieve point-in-time recovery status',
      description:
        'Retrieve information on the availability of Postgres point-in-time recovery for a Postgres instance by ID.\n',
      operationId: 'retrieve-postgres-recovery-info',
    },
  })
  .post('/postgres/:postgresId/recovery', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.recoverPostgresParams,
    body: PostgresModel.recoverPostgresBody,
    response: {
      200: 'PostgresDetail',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Trigger point-in-time recovery',
      description:
        'Trigger [point-in-time recovery](https://render.com/docs/postgresql-backups) on the Postgres instance with the provided ID.\n',
      operationId: 'recover-postgres',
    },
  })
  .post('/postgres/:postgresId/suspend', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.suspendPostgresParams,
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Suspend Postgres instance',
      description: 'Suspend a Postgres instance by ID.\n',
      operationId: 'suspend-postgres',
    },
  })
  .post('/postgres/:postgresId/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.resumePostgresParams,
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Resume Postgres instance',
      description: 'Resume a Postgres instance by ID.\n',
      operationId: 'resume-postgres',
    },
  })
  .post('/postgres/:postgresId/restart', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.restartPostgresParams,
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Restart Postgres instance',
      description: 'Restart a Postgres instance by ID.\n',
      operationId: 'restart-postgres',
    },
  })
  .post('/postgres/:postgresId/failover', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.failoverPostgresParams,
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Failover Postgres instance',
      description:
        'Failover a [highly available Postgres](https://render.com/docs/postgresql-high-availability) instance.\n',
      operationId: 'failover-postgres',
    },
  })
  .get('/postgres/:postgresId/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.listPostgresExportParams,
    response: {
      200: PostgresModel.listPostgresExportResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'List Postgres exports',
      description:
        'List [exports](https://render.com/docs/postgresql-backups#logical-backups) for a Postgres instance by ID. Returns a URL to download the export.\n',
      operationId: 'list-postgres-export',
    },
  })
  .post('/postgres/:postgresId/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.createPostgresExportParams,
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Create Postgres export',
      description:
        'Create an [export](https://render.com/docs/postgresql-backups#logical-backups) of a Postgres instance by ID.\n',
      operationId: 'create-postgres-export',
    },
  })
  .get('/postgres/:postgresId/credentials', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.listPostgresUsersParams,
    response: {
      200: PostgresModel.listPostgresUsersResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'List PostgreSQL Users',
      description: 'List PostgreSQL users for the Render Postgres instance with the provided ID.\n',
      operationId: 'list-postgres-users',
    },
  })
  .post('/postgres/:postgresId/credentials', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.createPostgresUserParams,
    body: PostgresModel.createPostgresUserBody,
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Create PostgreSQL User',
      description:
        'Create a new PostgreSQL user for the Render Postgres instance with the provided ID. This becomes the database\'s new "default" user.\n',
      operationId: 'create-postgres-user',
    },
  })
  .delete('/postgres/:postgresId/credentials/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.deletePostgresUserParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'Delete PostgreSQL User',
      description:
        'Delete a PostgreSQL user from the Render Postgres instance with the provided ID.\n',
      operationId: 'delete-postgres-user',
    },
  })
  .get('/postgres/:postgresId/query/processes', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.listPostgresProcessesParams,
    response: {
      200: PostgresModel.listPostgresProcessesResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'List live queries',
      description:
        'List currently running queries (from `pg_stat_activity`) on a Postgres instance by ID.\n',
      operationId: 'list-postgres-processes',
    },
  })
  .get('/postgres/:postgresId/query/top-queries', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.listPostgresTopQueriesParams,
    response: {
      200: PostgresModel.listPostgresTopQueriesResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'List top queries',
      description:
        'List the top 50 queries by total execution time (from `pg_stat_statements`) on a Postgres instance by ID.\n',
      operationId: 'list-postgres-top-queries',
    },
  })
  .get('/postgres/:postgresId/query/sizes', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.listPostgresSizesParams,
    response: {
      200: PostgresModel.listPostgresSizesResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'List database, table, and index sizes',
      description:
        'List the sizes of databases, tables, and indexes on a Postgres instance by ID.\n',
      operationId: 'list-postgres-sizes',
    },
  })
  .get('/postgres/:postgresId/query/table-scans', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostgresModel.listPostgresTableScansParams,
    response: {
      200: PostgresModel.listPostgresTableScansResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Postgres'],
      summary: 'List table scans',
      description:
        'List the number of sequential scans performed against each table on a Postgres instance by ID.\n',
      operationId: 'list-postgres-table-scans',
    },
  })
