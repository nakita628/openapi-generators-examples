import { Elysia } from 'elysia'
import { DbaasSettingsPgModel } from './model'

export const dbaasSettingsPg = new Elysia().get('/dbaas-settings-pg', () => { throw new Error('Not implemented') }, {
  response: { 200: DbaasSettingsPgModel.getDbaasSettingsPgResponse200 },
  detail: {
    tags: ['dbaas'],
    summary: 'Get DBaaS PostgreSQL settings',
    description: 'Get DBaaS PostgreSQL settings',
    operationId: 'get-dbaas-settings-pg',
  },
})
