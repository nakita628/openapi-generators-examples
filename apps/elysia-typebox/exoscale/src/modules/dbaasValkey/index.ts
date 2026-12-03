import { Elysia } from 'elysia'
import {
  DbaasIntegrationSchema,
  DbaasNodeStateSchema,
  DbaasNodeStateProgressUpdateSchema,
  DbaasServiceBackupSchema,
  DbaasServiceMaintenanceSchema,
  DbaasServiceNameSchema,
  DbaasServiceNotificationSchema,
  DbaasServiceTypeNameSchema,
  DbaasServiceUpdateSchema,
  DbaasServiceValkeySchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  DbaasUserValkeySecretsSchema,
  DbaasValkeyUserSchema,
  DbaasValkeyUserAccessControlSchema,
  DbaasValkeyUsersSchema,
  EnumComponentRouteSchema,
  EnumComponentUsageSchema,
  EnumMigrationMethodSchema,
  EnumServiceStateSchema,
  JsonSchemaValkeySchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasValkeyModel } from './model'

export const dbaasValkey = new Elysia()
  .model({
    DbaasIntegration: DbaasIntegrationSchema,
    DbaasNodeState: DbaasNodeStateSchema,
    DbaasNodeStateProgressUpdate: DbaasNodeStateProgressUpdateSchema,
    DbaasServiceBackup: DbaasServiceBackupSchema,
    DbaasServiceMaintenance: DbaasServiceMaintenanceSchema,
    DbaasServiceName: DbaasServiceNameSchema,
    DbaasServiceNotification: DbaasServiceNotificationSchema,
    DbaasServiceTypeName: DbaasServiceTypeNameSchema,
    DbaasServiceUpdate: DbaasServiceUpdateSchema,
    DbaasServiceValkey: DbaasServiceValkeySchema,
    DbaasUserPassword: DbaasUserPasswordSchema,
    DbaasUserUsername: DbaasUserUsernameSchema,
    DbaasUserValkeySecrets: DbaasUserValkeySecretsSchema,
    DbaasValkeyUser: DbaasValkeyUserSchema,
    DbaasValkeyUserAccessControl: DbaasValkeyUserAccessControlSchema,
    DbaasValkeyUsers: DbaasValkeyUsersSchema,
    EnumComponentRoute: EnumComponentRouteSchema,
    EnumComponentUsage: EnumComponentUsageSchema,
    EnumMigrationMethod: EnumMigrationMethodSchema,
    EnumServiceState: EnumServiceStateSchema,
    JsonSchemaValkey: JsonSchemaValkeySchema,
    Operation: OperationSchema,
  })
  .post('/dbaas-valkey/:name/migration/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasValkeyModel.stopDbaasValkeyMigrationParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Stop a DBaaS Valkey migration',
      operationId: 'stop-dbaas-valkey-migration',
    },
  })
  .put('/dbaas-valkey/:service-name/user/:username/password/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasValkeyModel.resetDbaasValkeyUserPasswordParams,
    body: DbaasValkeyModel.resetDbaasValkeyUserPasswordBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reset the credentials of a DBaaS Valkey user',
      description: 'If no password is provided one will be generated automatically.',
      operationId: 'reset-dbaas-valkey-user-password',
    },
  })
  .put('/dbaas-valkey/:service-name/user/:username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasValkeyModel.updateDbaasValkeyUserAccessControlParams,
    body: DbaasValkeyModel.updateDbaasValkeyUserAccessControlBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Update access control for one DBaaS Valkey service user',
      operationId: 'update-dbaas-valkey-user-access-control',
    },
  })
  .delete('/dbaas-valkey/:service-name/user/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasValkeyModel.deleteDbaasValkeyUserParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a DBaaS Valkey user',
      operationId: 'delete-dbaas-valkey-user',
    },
  })
  .get('/dbaas-valkey/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasValkeyModel.getDbaasServiceValkeyParams,
    response: { 200: 'DbaasServiceValkey' },
    detail: {
      tags: ['dbaas'],
      description: 'Get a DBaaS Valkey service',
      operationId: 'get-dbaas-service-valkey',
    },
  })
  .put('/dbaas-valkey/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasValkeyModel.updateDbaasServiceValkeyParams,
    body: DbaasValkeyModel.updateDbaasServiceValkeyBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: 'Update a DBaaS Valkey service',
      operationId: 'update-dbaas-service-valkey',
    },
  })
  .post('/dbaas-valkey/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasValkeyModel.createDbaasServiceValkeyParams,
    body: DbaasValkeyModel.createDbaasServiceValkeyBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS Valkey service',
      description: 'Create a DBaaS Valkey service',
      operationId: 'create-dbaas-service-valkey',
    },
  })
  .delete('/dbaas-valkey/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasValkeyModel.deleteDbaasServiceValkeyParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a Valkey service',
      operationId: 'delete-dbaas-service-valkey',
    },
  })
  .put('/dbaas-valkey/:name/maintenance/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasValkeyModel.startDbaasValkeyMaintenanceParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Initiate Valkey maintenance update',
      operationId: 'start-dbaas-valkey-maintenance',
    },
  })
  .get('/dbaas-valkey/:service-name/user/:username/password/reveal', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasValkeyModel.revealDbaasValkeyUserPasswordParams,
    response: { 200: 'DbaasUserValkeySecrets' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Valkey user',
      operationId: 'reveal-dbaas-valkey-user-password',
    },
  })
  .get('/dbaas-valkey/:service-name/user', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasValkeyModel.listDbaasValkeyUsersParams,
    response: { 200: 'DbaasValkeyUsers' },
    detail: {
      tags: ['dbaas'],
      summary: 'List DBaaS Valkey users with ACL configuration',
      operationId: 'list-dbaas-valkey-users',
    },
  })
  .post('/dbaas-valkey/:service-name/user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasValkeyModel.createDbaasValkeyUserParams,
    body: DbaasValkeyModel.createDbaasValkeyUserBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS Valkey user',
      operationId: 'create-dbaas-valkey-user',
    },
  })
