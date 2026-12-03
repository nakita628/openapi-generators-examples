import { Elysia } from 'elysia'
import {
  DbaasDatabaseNameSchema,
  DbaasIntegrationSchema,
  DbaasMysqlDatabaseNameSchema,
  DbaasMysqlUserPasswordSchema,
  DbaasNodeStateSchema,
  DbaasNodeStateProgressUpdateSchema,
  DbaasServiceBackupSchema,
  DbaasServiceMaintenanceSchema,
  DbaasServiceMysqlSchema,
  DbaasServiceNameSchema,
  DbaasServiceNotificationSchema,
  DbaasServiceTypeNameSchema,
  DbaasServiceUpdateSchema,
  DbaasUserMysqlSecretsSchema,
  DbaasUserUsernameSchema,
  EnumComponentRouteSchema,
  EnumComponentUsageSchema,
  EnumMigrationMethodSchema,
  EnumMysqlAuthenticationPluginSchema,
  EnumServiceStateSchema,
  JsonSchemaMysqlSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasMysqlModel } from './model'

export const dbaasMysql = new Elysia()
  .model({
    DbaasDatabaseName: DbaasDatabaseNameSchema,
    DbaasIntegration: DbaasIntegrationSchema,
    DbaasMysqlDatabaseName: DbaasMysqlDatabaseNameSchema,
    DbaasMysqlUserPassword: DbaasMysqlUserPasswordSchema,
    DbaasNodeState: DbaasNodeStateSchema,
    DbaasNodeStateProgressUpdate: DbaasNodeStateProgressUpdateSchema,
    DbaasServiceBackup: DbaasServiceBackupSchema,
    DbaasServiceMaintenance: DbaasServiceMaintenanceSchema,
    DbaasServiceMysql: DbaasServiceMysqlSchema,
    DbaasServiceName: DbaasServiceNameSchema,
    DbaasServiceNotification: DbaasServiceNotificationSchema,
    DbaasServiceTypeName: DbaasServiceTypeNameSchema,
    DbaasServiceUpdate: DbaasServiceUpdateSchema,
    DbaasUserMysqlSecrets: DbaasUserMysqlSecretsSchema,
    DbaasUserUsername: DbaasUserUsernameSchema,
    EnumComponentRoute: EnumComponentRouteSchema,
    EnumComponentUsage: EnumComponentUsageSchema,
    EnumMigrationMethod: EnumMigrationMethodSchema,
    EnumMysqlAuthenticationPlugin: EnumMysqlAuthenticationPluginSchema,
    EnumServiceState: EnumServiceStateSchema,
    JsonSchemaMysql: JsonSchemaMysqlSchema,
    Operation: OperationSchema,
  })
  .put('/dbaas-mysql/:service-name/user/:username/password/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.resetDbaasMysqlUserPasswordParams,
    body: DbaasMysqlModel.resetDbaasMysqlUserPasswordBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reset the credentials of a DBaaS mysql user',
      description: 'If no password is provided one will be generated automatically.',
      operationId: 'reset-dbaas-mysql-user-password',
    },
  })
  .get('/dbaas-mysql/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.getDbaasServiceMysqlParams,
    response: { 200: 'DbaasServiceMysql' },
    detail: {
      tags: ['dbaas'],
      summary: 'Get a DBaaS MySQL service',
      description: 'Get a DBaaS MySQL service',
      operationId: 'get-dbaas-service-mysql',
    },
  })
  .put('/dbaas-mysql/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.updateDbaasServiceMysqlParams,
    body: DbaasMysqlModel.updateDbaasServiceMysqlBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Update a DBaaS MySQL service',
      description: 'Update a DBaaS MySQL service',
      operationId: 'update-dbaas-service-mysql',
    },
  })
  .post('/dbaas-mysql/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.createDbaasServiceMysqlParams,
    body: DbaasMysqlModel.createDbaasServiceMysqlBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS MySQL service',
      description: 'Create a DBaaS MySQL service',
      operationId: 'create-dbaas-service-mysql',
    },
  })
  .delete('/dbaas-mysql/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.deleteDbaasServiceMysqlParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a MySQL service',
      operationId: 'delete-dbaas-service-mysql',
    },
  })
  .post('/dbaas-mysql/:service-name/user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.createDbaasMysqlUserParams,
    body: DbaasMysqlModel.createDbaasMysqlUserBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS MySQL user',
      operationId: 'create-dbaas-mysql-user',
    },
  })
  .delete('/dbaas-mysql/:service-name/database/:database-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.deleteDbaasMysqlDatabaseParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a DBaaS MySQL database',
      operationId: 'delete-dbaas-mysql-database',
    },
  })
  .put('/dbaas-mysql/:name/maintenance/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.startDbaasMysqlMaintenanceParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Initiate MySQL maintenance update',
      operationId: 'start-dbaas-mysql-maintenance',
    },
  })
  .get('/dbaas-mysql/:service-name/user/:username/password/reveal', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.revealDbaasMysqlUserPasswordParams,
    response: { 200: 'DbaasUserMysqlSecrets' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS MySQL user',
      operationId: 'reveal-dbaas-mysql-user-password',
    },
  })
  .put('/dbaas-mysql/:name/enable/writes', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.enableDbaasMysqlWritesParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary:
        'Temporarily enable writes for MySQL services in read-only mode due to filled up storage',
      operationId: 'enable-dbaas-mysql-writes',
    },
  })
  .post('/dbaas-mysql/:name/migration/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.stopDbaasMysqlMigrationParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Stop a DBaaS MySQL migration',
      operationId: 'stop-dbaas-mysql-migration',
    },
  })
  .delete('/dbaas-mysql/:service-name/user/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.deleteDbaasMysqlUserParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a DBaaS MySQL user',
      operationId: 'delete-dbaas-mysql-user',
    },
  })
  .post('/dbaas-mysql/:service-name/database', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasMysqlModel.createDbaasMysqlDatabaseParams,
    body: DbaasMysqlModel.createDbaasMysqlDatabaseBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS MySQL database',
      operationId: 'create-dbaas-mysql-database',
    },
  })
