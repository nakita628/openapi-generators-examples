import { Elysia } from 'elysia'
import { DbaasIntegrationSettingsDatadogSchema, OperationSchema } from '../../components/schemas'
import { DbaasExternalIntegrationSettingsDatadogModel } from './model'

export const dbaasExternalIntegrationSettingsDatadog = new Elysia()
  .model({
    DbaasIntegrationSettingsDatadog: DbaasIntegrationSettingsDatadogSchema,
    Operation: OperationSchema,
  })
  .get('/dbaas-external-integration-settings-datadog/:integration-id', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      DbaasExternalIntegrationSettingsDatadogModel.getDbaasExternalIntegrationSettingsDatadogParams,
    response: {
      200: DbaasExternalIntegrationSettingsDatadogModel.getDbaasExternalIntegrationSettingsDatadogResponse200,
    },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Get Datadog integration settings',
      operationId: 'get-dbaas-external-integration-settings-datadog',
    },
  })
  .post('/dbaas-external-integration-settings-datadog/:integration-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      DbaasExternalIntegrationSettingsDatadogModel.updateDbaasExternalIntegrationSettingsDatadogParams,
    body: DbaasExternalIntegrationSettingsDatadogModel.updateDbaasExternalIntegrationSettingsDatadogBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Manage Datadog integration settings',
      operationId: 'update-dbaas-external-integration-settings-datadog',
    },
  })
