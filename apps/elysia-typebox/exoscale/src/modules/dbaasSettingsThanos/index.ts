import { Elysia } from 'elysia'
import { DbaasSettingsThanosModel } from './model'

export const dbaasSettingsThanos = new Elysia().get('/dbaas-settings-thanos', () => { throw new Error('Not implemented') }, {
  response: { 200: DbaasSettingsThanosModel.getDbaasSettingsThanosResponse200 },
  detail: {
    tags: ['dbaas'],
    summary: 'Get DBaaS Thanos settings',
    description: 'Get DBaaS Thanos settings',
    operationId: 'get-dbaas-settings-thanos',
  },
})
