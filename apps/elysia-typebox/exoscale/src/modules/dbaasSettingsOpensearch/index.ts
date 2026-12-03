import { Elysia } from 'elysia'
import { DbaasSettingsOpensearchModel } from './model'

export const dbaasSettingsOpensearch = new Elysia().get('/dbaas-settings-opensearch', () => { throw new Error('Not implemented') }, {
  response: { 200: DbaasSettingsOpensearchModel.getDbaasSettingsOpensearchResponse200 },
  detail: {
    tags: ['dbaas'],
    summary: 'Get DBaaS OpenSearch settings',
    description: 'Get DBaaS OpenSearch settings',
    operationId: 'get-dbaas-settings-opensearch',
  },
})
