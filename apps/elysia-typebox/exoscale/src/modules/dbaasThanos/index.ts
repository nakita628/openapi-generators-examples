import { Elysia } from 'elysia'
import {
  DbaasIntegrationSchema,
  DbaasNodeStateSchema,
  DbaasNodeStateProgressUpdateSchema,
  DbaasServiceBackupSchema,
  DbaasServiceMaintenanceSchema,
  DbaasServiceNameSchema,
  DbaasServiceNotificationSchema,
  DbaasServiceThanosSchema,
  DbaasServiceTypeNameSchema,
  DbaasServiceUpdateSchema,
  DbaasUserThanosSecretsSchema,
  EnumComponentRouteSchema,
  EnumComponentUsageSchema,
  EnumServiceStateSchema,
  JsonSchemaThanosSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasThanosModel } from './model'

export const dbaasThanos = new Elysia()
  .model({
    DbaasIntegration: DbaasIntegrationSchema,
    DbaasNodeState: DbaasNodeStateSchema,
    DbaasNodeStateProgressUpdate: DbaasNodeStateProgressUpdateSchema,
    DbaasServiceBackup: DbaasServiceBackupSchema,
    DbaasServiceMaintenance: DbaasServiceMaintenanceSchema,
    DbaasServiceName: DbaasServiceNameSchema,
    DbaasServiceNotification: DbaasServiceNotificationSchema,
    DbaasServiceThanos: DbaasServiceThanosSchema,
    DbaasServiceTypeName: DbaasServiceTypeNameSchema,
    DbaasServiceUpdate: DbaasServiceUpdateSchema,
    DbaasUserThanosSecrets: DbaasUserThanosSecretsSchema,
    EnumComponentRoute: EnumComponentRouteSchema,
    EnumComponentUsage: EnumComponentUsageSchema,
    EnumServiceState: EnumServiceStateSchema,
    JsonSchemaThanos: JsonSchemaThanosSchema,
    Operation: OperationSchema,
  })
  .put('/dbaas-thanos/:name/maintenance/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasThanosModel.startDbaasThanosMaintenanceParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Initiate Thanos maintenance update',
      operationId: 'start-dbaas-thanos-maintenance',
    },
  })
  .get('/dbaas-thanos/:service-name/user/:username/password/reveal', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasThanosModel.revealDbaasThanosUserPasswordParams,
    response: { 200: 'DbaasUserThanosSecrets' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Thanos user',
      operationId: 'reveal-dbaas-thanos-user-password',
    },
  })
  .get('/dbaas-thanos/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasThanosModel.getDbaasServiceThanosParams,
    response: { 200: 'DbaasServiceThanos' },
    detail: {
      tags: ['dbaas'],
      description: 'Get a DBaaS Thanos service',
      operationId: 'get-dbaas-service-thanos',
    },
  })
  .put('/dbaas-thanos/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasThanosModel.updateDbaasServiceThanosParams,
    body: DbaasThanosModel.updateDbaasServiceThanosBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: 'Update a DBaaS Thanos service',
      operationId: 'update-dbaas-service-thanos',
    },
  })
  .post('/dbaas-thanos/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasThanosModel.createDbaasServiceThanosParams,
    body: DbaasThanosModel.createDbaasServiceThanosBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS Thanos service',
      description: 'Create a DBaaS Thanos service',
      operationId: 'create-dbaas-service-thanos',
    },
  })
  .delete('/dbaas-thanos/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasThanosModel.deleteDbaasServiceThanosParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a Thanos service',
      operationId: 'delete-dbaas-service-thanos',
    },
  })
