import { Elysia } from 'elysia'
import {
  DbaasIntegrationSchema,
  DbaasNodeStateSchema,
  DbaasNodeStateProgressUpdateSchema,
  DbaasOpensearchAclConfigSchema,
  DbaasServiceBackupSchema,
  DbaasServiceMaintenanceSchema,
  DbaasServiceNameSchema,
  DbaasServiceNotificationSchema,
  DbaasServiceOpensearchSchema,
  DbaasServiceTypeNameSchema,
  DbaasServiceUpdateSchema,
  DbaasUserOpensearchSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  EnumComponentRouteSchema,
  EnumComponentUsageSchema,
  EnumOpensearchRulePermissionSchema,
  EnumServiceStateSchema,
  JsonSchemaOpensearchSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasOpensearchModel } from './model'

export const dbaasOpensearch = new Elysia()
  .model({
    DbaasIntegration: DbaasIntegrationSchema,
    DbaasNodeState: DbaasNodeStateSchema,
    DbaasNodeStateProgressUpdate: DbaasNodeStateProgressUpdateSchema,
    DbaasOpensearchAclConfig: DbaasOpensearchAclConfigSchema,
    DbaasServiceBackup: DbaasServiceBackupSchema,
    DbaasServiceMaintenance: DbaasServiceMaintenanceSchema,
    DbaasServiceName: DbaasServiceNameSchema,
    DbaasServiceNotification: DbaasServiceNotificationSchema,
    DbaasServiceOpensearch: DbaasServiceOpensearchSchema,
    DbaasServiceTypeName: DbaasServiceTypeNameSchema,
    DbaasServiceUpdate: DbaasServiceUpdateSchema,
    DbaasUserOpensearchSecrets: DbaasUserOpensearchSecretsSchema,
    DbaasUserPassword: DbaasUserPasswordSchema,
    DbaasUserUsername: DbaasUserUsernameSchema,
    EnumComponentRoute: EnumComponentRouteSchema,
    EnumComponentUsage: EnumComponentUsageSchema,
    EnumOpensearchRulePermission: EnumOpensearchRulePermissionSchema,
    EnumServiceState: EnumServiceStateSchema,
    JsonSchemaOpensearch: JsonSchemaOpensearchSchema,
    Operation: OperationSchema,
  })
  .get('/dbaas-opensearch/:name/acl-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasOpensearchModel.getDbaasOpensearchAclConfigParams,
    response: { 200: 'DbaasOpensearchAclConfig' },
    detail: {
      tags: ['dbaas'],
      summary: 'Get DBaaS OpenSearch ACL configuration',
      operationId: 'get-dbaas-opensearch-acl-config',
    },
  })
  .put('/dbaas-opensearch/:name/acl-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasOpensearchModel.updateDbaasOpensearchAclConfigParams,
    body: 'DbaasOpensearchAclConfig',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS OpenSearch ACL configuration',
      operationId: 'update-dbaas-opensearch-acl-config',
    },
  })
  .delete('/dbaas-opensearch/:service-name/user/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasOpensearchModel.deleteDbaasOpensearchUserParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a DBaaS OpenSearch user',
      operationId: 'delete-dbaas-opensearch-user',
    },
  })
  .post('/dbaas-opensearch/:service-name/user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasOpensearchModel.createDbaasOpensearchUserParams,
    body: DbaasOpensearchModel.createDbaasOpensearchUserBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS OpenSearch user',
      operationId: 'create-dbaas-opensearch-user',
    },
  })
  .put('/dbaas-opensearch/:service-name/user/:username/password/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasOpensearchModel.resetDbaasOpensearchUserPasswordParams,
    body: DbaasOpensearchModel.resetDbaasOpensearchUserPasswordBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reset the credentials of a DBaaS OpenSearch user',
      description: 'If no password is provided one will be generated automatically.',
      operationId: 'reset-dbaas-opensearch-user-password',
    },
  })
  .put('/dbaas-opensearch/:name/maintenance/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasOpensearchModel.startDbaasOpensearchMaintenanceParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Initiate OpenSearch maintenance update',
      operationId: 'start-dbaas-opensearch-maintenance',
    },
  })
  .get('/dbaas-opensearch/:service-name/user/:username/password/reveal', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasOpensearchModel.revealDbaasOpensearchUserPasswordParams,
    response: { 200: 'DbaasUserOpensearchSecrets' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS OpenSearch user',
      operationId: 'reveal-dbaas-opensearch-user-password',
    },
  })
  .get('/dbaas-opensearch/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasOpensearchModel.getDbaasServiceOpensearchParams,
    response: { 200: 'DbaasServiceOpensearch' },
    detail: {
      tags: ['dbaas'],
      summary: 'Get a DBaaS OpenSearch service',
      description: 'Get a DBaaS OpenSearch service',
      operationId: 'get-dbaas-service-opensearch',
    },
  })
  .put('/dbaas-opensearch/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasOpensearchModel.updateDbaasServiceOpensearchParams,
    body: DbaasOpensearchModel.updateDbaasServiceOpensearchBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Update a DBaaS OpenSearch service',
      description: 'Update a DBaaS OpenSearch service',
      operationId: 'update-dbaas-service-opensearch',
    },
  })
  .post('/dbaas-opensearch/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasOpensearchModel.createDbaasServiceOpensearchParams,
    body: DbaasOpensearchModel.createDbaasServiceOpensearchBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS OpenSearch service',
      description: 'Create a DBaaS OpenSearch service',
      operationId: 'create-dbaas-service-opensearch',
    },
  })
  .delete('/dbaas-opensearch/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasOpensearchModel.deleteDbaasServiceOpensearchParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a OpenSearch service',
      operationId: 'delete-dbaas-service-opensearch',
    },
  })
