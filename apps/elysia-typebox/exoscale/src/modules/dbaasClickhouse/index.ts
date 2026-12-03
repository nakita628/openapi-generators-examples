import { Elysia } from 'elysia'
import {
  DbaasClickhouseAclConfigSchema,
  DbaasClickhouseGrantedRoleSchema,
  DbaasClickhouseRoleSchema,
  DbaasClickhouseRolePrivilegeSchema,
  DbaasClickhouseRolesSchema,
  DbaasClickhouseUserSchema,
  DbaasClickhouseUserAclConfigSchema,
  DbaasClickhouseUserPrivilegeSchema,
  DbaasClickhouseUserRoleSchema,
  DbaasClickhouseUserRoleInputSchema,
  DbaasClickhouseUsersSchema,
  DbaasIntegrationSchema,
  DbaasNodeStateSchema,
  DbaasNodeStateProgressUpdateSchema,
  DbaasServiceBackupSchema,
  DbaasServiceClickhouseSchema,
  DbaasServiceMaintenanceSchema,
  DbaasServiceNameSchema,
  DbaasServiceNotificationSchema,
  DbaasServiceTypeNameSchema,
  DbaasServiceUpdateSchema,
  DbaasUserClickhouseSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  EnumComponentRouteSchema,
  EnumComponentUsageSchema,
  EnumServiceStateSchema,
  JsonSchemaClickhouseSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasClickhouseModel } from './model'

export const dbaasClickhouse = new Elysia()
  .model({
    DbaasClickhouseAclConfig: DbaasClickhouseAclConfigSchema,
    DbaasClickhouseGrantedRole: DbaasClickhouseGrantedRoleSchema,
    DbaasClickhouseRole: DbaasClickhouseRoleSchema,
    DbaasClickhouseRolePrivilege: DbaasClickhouseRolePrivilegeSchema,
    DbaasClickhouseRoles: DbaasClickhouseRolesSchema,
    DbaasClickhouseUser: DbaasClickhouseUserSchema,
    DbaasClickhouseUserAclConfig: DbaasClickhouseUserAclConfigSchema,
    DbaasClickhouseUserPrivilege: DbaasClickhouseUserPrivilegeSchema,
    DbaasClickhouseUserRole: DbaasClickhouseUserRoleSchema,
    DbaasClickhouseUserRoleInput: DbaasClickhouseUserRoleInputSchema,
    DbaasClickhouseUsers: DbaasClickhouseUsersSchema,
    DbaasIntegration: DbaasIntegrationSchema,
    DbaasNodeState: DbaasNodeStateSchema,
    DbaasNodeStateProgressUpdate: DbaasNodeStateProgressUpdateSchema,
    DbaasServiceBackup: DbaasServiceBackupSchema,
    DbaasServiceClickhouse: DbaasServiceClickhouseSchema,
    DbaasServiceMaintenance: DbaasServiceMaintenanceSchema,
    DbaasServiceName: DbaasServiceNameSchema,
    DbaasServiceNotification: DbaasServiceNotificationSchema,
    DbaasServiceTypeName: DbaasServiceTypeNameSchema,
    DbaasServiceUpdate: DbaasServiceUpdateSchema,
    DbaasUserClickhouseSecrets: DbaasUserClickhouseSecretsSchema,
    DbaasUserPassword: DbaasUserPasswordSchema,
    DbaasUserUsername: DbaasUserUsernameSchema,
    EnumComponentRoute: EnumComponentRouteSchema,
    EnumComponentUsage: EnumComponentUsageSchema,
    EnumServiceState: EnumServiceStateSchema,
    JsonSchemaClickhouse: JsonSchemaClickhouseSchema,
    Operation: OperationSchema,
  })
  .get('/dbaas-clickhouse/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.getDbaasServiceClickhouseParams,
    response: { 200: 'DbaasServiceClickhouse' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] Get a DBaaS ClickHouse service',
      operationId: 'get-dbaas-service-clickhouse',
    },
  })
  .put('/dbaas-clickhouse/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.updateDbaasServiceClickhouseParams,
    body: DbaasClickhouseModel.updateDbaasServiceClickhouseBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] Update a DBaaS ClickHouse service',
      operationId: 'update-dbaas-service-clickhouse',
    },
  })
  .post('/dbaas-clickhouse/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.createDbaasServiceClickhouseParams,
    body: DbaasClickhouseModel.createDbaasServiceClickhouseBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] Create a DBaaS ClickHouse service',
      operationId: 'create-dbaas-service-clickhouse',
    },
  })
  .delete('/dbaas-clickhouse/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.deleteDbaasServiceClickhouseParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] Delete a ClickHouse service',
      operationId: 'delete-dbaas-service-clickhouse',
    },
  })
  .get('/dbaas-clickhouse/:service-name/role', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.listDbaasClickhouseRolesParams,
    response: { 200: 'DbaasClickhouseRoles' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] List DBaaS ClickHouse roles',
      operationId: 'list-dbaas-clickhouse-roles',
    },
  })
  .delete('/dbaas-clickhouse/:service-name/role/:role-uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.deleteDbaasClickhouseRoleParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] Delete a DBaaS ClickHouse role',
      operationId: 'delete-dbaas-clickhouse-role',
    },
  })
  .put('/dbaas-clickhouse/:service-name/user/:username/password/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.resetDbaasClickhouseUserPasswordParams,
    body: DbaasClickhouseModel.resetDbaasClickhouseUserPasswordBody,
    response: { 200: 'DbaasUserClickhouseSecrets' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] Reset the credentials of a DBaaS ClickHouse user',
      operationId: 'reset-dbaas-clickhouse-user-password',
    },
  })
  .get('/dbaas-clickhouse/:service-name/acl-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.getDbaasClickhouseAclConfigParams,
    response: { 200: 'DbaasClickhouseAclConfig' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] Get DBaaS ClickHouse ACL configuration',
      operationId: 'get-dbaas-clickhouse-acl-config',
    },
  })
  .get('/dbaas-clickhouse/:service-name/user', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.listDbaasClickhouseUsersParams,
    response: { 200: 'DbaasClickhouseUsers' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] List DBaaS ClickHouse users',
      operationId: 'list-dbaas-clickhouse-users',
    },
  })
  .post('/dbaas-clickhouse/:service-name/user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.createDbaasClickhouseUserParams,
    body: DbaasClickhouseModel.createDbaasClickhouseUserBody,
    response: { 200: 'DbaasUserClickhouseSecrets' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] Create a DBaaS ClickHouse user',
      operationId: 'create-dbaas-clickhouse-user',
    },
  })
  .get('/dbaas-clickhouse/:service-name/user/:username/password/reveal', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.revealDbaasClickhouseUserPasswordParams,
    response: { 200: 'DbaasUserClickhouseSecrets' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] Reveal the secrets of a DBaaS ClickHouse user',
      operationId: 'reveal-dbaas-clickhouse-user-password',
    },
  })
  .delete('/dbaas-clickhouse/:service-name/user/:user-uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.deleteDbaasClickhouseUserParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] Delete a DBaaS ClickHouse user',
      operationId: 'delete-dbaas-clickhouse-user',
    },
  })
  .put('/dbaas-clickhouse/:name/maintenance/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasClickhouseModel.startDbaasClickhouseMaintenanceParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: '[BETA] Initiate ClickHouse maintenance update',
      operationId: 'start-dbaas-clickhouse-maintenance',
    },
  })
