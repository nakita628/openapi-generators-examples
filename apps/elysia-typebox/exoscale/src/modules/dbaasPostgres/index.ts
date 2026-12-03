import { Elysia } from 'elysia'
import {
  DbaasDatabaseNameSchema,
  DbaasIntegrationSchema,
  DbaasNodeStateSchema,
  DbaasNodeStateProgressUpdateSchema,
  DbaasPgPoolNameSchema,
  DbaasPgPoolSizeSchema,
  DbaasPgPoolUsernameSchema,
  DbaasPgTargetVersionsSchema,
  DbaasPostgresUsersSchema,
  DbaasServiceBackupSchema,
  DbaasServiceMaintenanceSchema,
  DbaasServiceNameSchema,
  DbaasServiceNotificationSchema,
  DbaasServicePgSchema,
  DbaasServiceTypeNameSchema,
  DbaasServiceUpdateSchema,
  DbaasTaskSchema,
  DbaasUserPasswordSchema,
  DbaasUserPostgresSecretsSchema,
  DbaasUserUsernameSchema,
  EnumComponentRouteSchema,
  EnumComponentUsageSchema,
  EnumMigrationMethodSchema,
  EnumPgPoolModeSchema,
  EnumPgSynchronousReplicationSchema,
  EnumPgVariantSchema,
  EnumServiceStateSchema,
  JsonSchemaPgSchema,
  JsonSchemaPgauditSchema,
  JsonSchemaPgbouncerSchema,
  JsonSchemaPglookoutSchema,
  JsonSchemaTimescaledbSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasPostgresModel } from './model'

export const dbaasPostgres = new Elysia()
  .model({
    DbaasDatabaseName: DbaasDatabaseNameSchema,
    DbaasIntegration: DbaasIntegrationSchema,
    DbaasNodeState: DbaasNodeStateSchema,
    DbaasNodeStateProgressUpdate: DbaasNodeStateProgressUpdateSchema,
    DbaasPgPoolName: DbaasPgPoolNameSchema,
    DbaasPgPoolSize: DbaasPgPoolSizeSchema,
    DbaasPgPoolUsername: DbaasPgPoolUsernameSchema,
    DbaasPgTargetVersions: DbaasPgTargetVersionsSchema,
    DbaasPostgresUsers: DbaasPostgresUsersSchema,
    DbaasServiceBackup: DbaasServiceBackupSchema,
    DbaasServiceMaintenance: DbaasServiceMaintenanceSchema,
    DbaasServiceName: DbaasServiceNameSchema,
    DbaasServiceNotification: DbaasServiceNotificationSchema,
    DbaasServicePg: DbaasServicePgSchema,
    DbaasServiceTypeName: DbaasServiceTypeNameSchema,
    DbaasServiceUpdate: DbaasServiceUpdateSchema,
    DbaasTask: DbaasTaskSchema,
    DbaasUserPassword: DbaasUserPasswordSchema,
    DbaasUserPostgresSecrets: DbaasUserPostgresSecretsSchema,
    DbaasUserUsername: DbaasUserUsernameSchema,
    EnumComponentRoute: EnumComponentRouteSchema,
    EnumComponentUsage: EnumComponentUsageSchema,
    EnumMigrationMethod: EnumMigrationMethodSchema,
    EnumPgPoolMode: EnumPgPoolModeSchema,
    EnumPgSynchronousReplication: EnumPgSynchronousReplicationSchema,
    EnumPgVariant: EnumPgVariantSchema,
    EnumServiceState: EnumServiceStateSchema,
    JsonSchemaPg: JsonSchemaPgSchema,
    JsonSchemaPgaudit: JsonSchemaPgauditSchema,
    JsonSchemaPgbouncer: JsonSchemaPgbouncerSchema,
    JsonSchemaPglookout: JsonSchemaPglookoutSchema,
    JsonSchemaTimescaledb: JsonSchemaTimescaledbSchema,
    Operation: OperationSchema,
  })
  .post('/dbaas-postgres/:service/upgrade-check', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.createDbaasPgUpgradeCheckParams,
    body: DbaasPostgresModel.createDbaasPgUpgradeCheckBody,
    response: { 200: 'DbaasTask' },
    detail: {
      tags: ['dbaas'],
      description: 'Check whether you can upgrade Postgres service to a newer version',
      operationId: 'create-dbaas-pg-upgrade-check',
    },
  })
  .post('/dbaas-postgres/:service-name/connection-pool', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.createDbaasPgConnectionPoolParams,
    body: DbaasPostgresModel.createDbaasPgConnectionPoolBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS PostgreSQL connection pool',
      operationId: 'create-dbaas-pg-connection-pool',
    },
  })
  .delete('/dbaas-postgres/:service-name/database/:database-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.deleteDbaasPgDatabaseParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a DBaaS Postgres database',
      operationId: 'delete-dbaas-pg-database',
    },
  })
  .post('/dbaas-postgres/:name/migration/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.stopDbaasPgMigrationParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Stop a DBaaS PostgreSQL migration',
      operationId: 'stop-dbaas-pg-migration',
    },
  })
  .post('/dbaas-postgres/:service-name/user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.createDbaasPostgresUserParams,
    body: DbaasPostgresModel.createDbaasPostgresUserBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS Postgres user',
      operationId: 'create-dbaas-postgres-user',
    },
  })
  .post('/dbaas-postgres/:service-name/database', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.createDbaasPgDatabaseParams,
    body: DbaasPostgresModel.createDbaasPgDatabaseBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS Postgres database',
      operationId: 'create-dbaas-pg-database',
    },
  })
  .delete('/dbaas-postgres/:service-name/user/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.deleteDbaasPostgresUserParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a DBaaS Postgres user',
      operationId: 'delete-dbaas-postgres-user',
    },
  })
  .put('/dbaas-postgres/:service-name/user/:username/allow-replication', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.updateDbaasPostgresAllowReplicationParams,
    body: DbaasPostgresModel.updateDbaasPostgresAllowReplicationBody,
    response: { 200: 'DbaasPostgresUsers' },
    detail: {
      tags: ['dbaas'],
      summary: 'Update access control for one service user',
      operationId: 'update-dbaas-postgres-allow-replication',
    },
  })
  .put('/dbaas-postgres/:name/maintenance/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.startDbaasPgMaintenanceParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Initiate PostgreSQL maintenance update',
      operationId: 'start-dbaas-pg-maintenance',
    },
  })
  .put(
    '/dbaas-postgres/:service-name/connection-pool/:connection-pool-name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DbaasPostgresModel.updateDbaasPgConnectionPoolParams,
      body: DbaasPostgresModel.updateDbaasPgConnectionPoolBody,
      response: { 200: 'Operation' },
      detail: {
        tags: ['dbaas'],
        summary: 'Update a DBaaS PostgreSQL connection pool',
        operationId: 'update-dbaas-pg-connection-pool',
      },
    },
  )
  .delete(
    '/dbaas-postgres/:service-name/connection-pool/:connection-pool-name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: DbaasPostgresModel.deleteDbaasPgConnectionPoolParams,
      response: { 200: 'Operation' },
      detail: {
        tags: ['dbaas'],
        summary: 'Delete a DBaaS PostgreSQL connection pool',
        operationId: 'delete-dbaas-pg-connection-pool',
      },
    },
  )
  .get('/dbaas-postgres/:service-name/user/:username/password/reveal', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.revealDbaasPostgresUserPasswordParams,
    response: { 200: 'DbaasUserPostgresSecrets' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Postgres user',
      operationId: 'reveal-dbaas-postgres-user-password',
    },
  })
  .get('/dbaas-postgres/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.getDbaasServicePgParams,
    response: { 200: 'DbaasServicePg' },
    detail: {
      tags: ['dbaas'],
      summary: 'Get a DBaaS PostgreSQL service',
      description: 'Get a DBaaS PostgreSQL service',
      operationId: 'get-dbaas-service-pg',
    },
  })
  .put('/dbaas-postgres/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.updateDbaasServicePgParams,
    body: DbaasPostgresModel.updateDbaasServicePgBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Update a DBaaS PostgreSQL service',
      description: 'Update a DBaaS PostgreSQL service',
      operationId: 'update-dbaas-service-pg',
    },
  })
  .post('/dbaas-postgres/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.createDbaasServicePgParams,
    body: DbaasPostgresModel.createDbaasServicePgBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS PostgreSQL service',
      operationId: 'create-dbaas-service-pg',
    },
  })
  .delete('/dbaas-postgres/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.deleteDbaasServicePgParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a Postgres service',
      operationId: 'delete-dbaas-service-pg',
    },
  })
  .put('/dbaas-postgres/:service-name/user/:username/password/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasPostgresModel.resetDbaasPostgresUserPasswordParams,
    body: DbaasPostgresModel.resetDbaasPostgresUserPasswordBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reset the credentials of a DBaaS Postgres user',
      description: 'If no password is provided one will be generated automatically.',
      operationId: 'reset-dbaas-postgres-user-password',
    },
  })
