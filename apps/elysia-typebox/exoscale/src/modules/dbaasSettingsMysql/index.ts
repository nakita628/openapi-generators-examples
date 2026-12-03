import { Elysia } from 'elysia'
import { DbaasSettingsMysqlModel } from './model'

export const dbaasSettingsMysql = new Elysia().get('/dbaas-settings-mysql', () => { throw new Error('Not implemented') }, {
  response: { 200: DbaasSettingsMysqlModel.getDbaasSettingsMysqlResponse200 },
  detail: {
    tags: ['dbaas'],
    summary: 'Get DBaaS MySQL settings',
    description: 'Get DBaaS MySQL settings',
    operationId: 'get-dbaas-settings-mysql',
  },
})
