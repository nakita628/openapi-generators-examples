import { Elysia } from 'elysia'
import { DbaasSettingsValkeyModel } from './model'

export const dbaasSettingsValkey = new Elysia().get('/dbaas-settings-valkey', () => { throw new Error('Not implemented') }, {
  response: { 200: DbaasSettingsValkeyModel.getDbaasSettingsValkeyResponse200 },
  detail: {
    tags: ['dbaas'],
    summary: 'Get DBaaS Valkey settings',
    description: 'Returns the default settings for Valkey.',
    operationId: 'get-dbaas-settings-valkey',
  },
})
