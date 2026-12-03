import { Elysia } from 'elysia'
import { DbaasIntegrationSettingsModel } from './model'

export const dbaasIntegrationSettings = new Elysia().get(
  '/dbaas-integration-settings/:integration-type/:source-type/:dest-type',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: DbaasIntegrationSettingsModel.listDbaasIntegrationSettingsParams,
    response: { 200: DbaasIntegrationSettingsModel.listDbaasIntegrationSettingsResponse200 },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Get DBaaS integration settings',
      operationId: 'list-dbaas-integration-settings',
    },
  },
)
