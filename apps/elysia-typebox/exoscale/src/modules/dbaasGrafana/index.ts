import { Elysia } from 'elysia'
import {
  DbaasIntegrationSchema,
  DbaasNodeStateSchema,
  DbaasNodeStateProgressUpdateSchema,
  DbaasServiceBackupSchema,
  DbaasServiceGrafanaSchema,
  DbaasServiceMaintenanceSchema,
  DbaasServiceNameSchema,
  DbaasServiceNotificationSchema,
  DbaasServiceTypeNameSchema,
  DbaasServiceUpdateSchema,
  DbaasUserGrafanaSecretsSchema,
  DbaasUserPasswordSchema,
  EnumComponentRouteSchema,
  EnumComponentUsageSchema,
  EnumServiceStateSchema,
  JsonSchemaGrafanaSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasGrafanaModel } from './model'

export const dbaasGrafana = new Elysia()
  .model({
    DbaasIntegration: DbaasIntegrationSchema,
    DbaasNodeState: DbaasNodeStateSchema,
    DbaasNodeStateProgressUpdate: DbaasNodeStateProgressUpdateSchema,
    DbaasServiceBackup: DbaasServiceBackupSchema,
    DbaasServiceGrafana: DbaasServiceGrafanaSchema,
    DbaasServiceMaintenance: DbaasServiceMaintenanceSchema,
    DbaasServiceName: DbaasServiceNameSchema,
    DbaasServiceNotification: DbaasServiceNotificationSchema,
    DbaasServiceTypeName: DbaasServiceTypeNameSchema,
    DbaasServiceUpdate: DbaasServiceUpdateSchema,
    DbaasUserGrafanaSecrets: DbaasUserGrafanaSecretsSchema,
    DbaasUserPassword: DbaasUserPasswordSchema,
    EnumComponentRoute: EnumComponentRouteSchema,
    EnumComponentUsage: EnumComponentUsageSchema,
    EnumServiceState: EnumServiceStateSchema,
    JsonSchemaGrafana: JsonSchemaGrafanaSchema,
    Operation: OperationSchema,
  })
  .put('/dbaas-grafana/:name/maintenance/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasGrafanaModel.startDbaasGrafanaMaintenanceParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Initiate Grafana maintenance update',
      operationId: 'start-dbaas-grafana-maintenance',
    },
  })
  .get('/dbaas-grafana/:service-name/user/:username/password/reveal', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasGrafanaModel.revealDbaasGrafanaUserPasswordParams,
    response: { 200: 'DbaasUserGrafanaSecrets' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Grafana user',
      operationId: 'reveal-dbaas-grafana-user-password',
    },
  })
  .put('/dbaas-grafana/:service-name/user/:username/password/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasGrafanaModel.resetDbaasGrafanaUserPasswordParams,
    body: DbaasGrafanaModel.resetDbaasGrafanaUserPasswordBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reset the credentials of a DBaaS Grafana user',
      description: 'If no password is provided one will be generated automatically.',
      operationId: 'reset-dbaas-grafana-user-password',
    },
  })
  .get('/dbaas-grafana/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasGrafanaModel.getDbaasServiceGrafanaParams,
    response: { 200: 'DbaasServiceGrafana' },
    detail: {
      tags: ['dbaas'],
      summary: 'Get a DBaaS Grafana service',
      operationId: 'get-dbaas-service-grafana',
    },
  })
  .put('/dbaas-grafana/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasGrafanaModel.updateDbaasServiceGrafanaParams,
    body: DbaasGrafanaModel.updateDbaasServiceGrafanaBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Update a DBaaS Grafana service',
      operationId: 'update-dbaas-service-grafana',
    },
  })
  .post('/dbaas-grafana/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasGrafanaModel.createDbaasServiceGrafanaParams,
    body: DbaasGrafanaModel.createDbaasServiceGrafanaBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: 'Create a DBaaS Grafana service',
      operationId: 'create-dbaas-service-grafana',
    },
  })
  .delete('/dbaas-grafana/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasGrafanaModel.deleteDbaasServiceGrafanaParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a Grafana service',
      operationId: 'delete-dbaas-service-grafana',
    },
  })
