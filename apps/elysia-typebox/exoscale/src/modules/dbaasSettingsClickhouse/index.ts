import { Elysia } from 'elysia'
import { DbaasSettingsClickhouseModel } from './model'

export const dbaasSettingsClickhouse = new Elysia().get('/dbaas-settings-clickhouse', () => { throw new Error('Not implemented') }, {
  response: { 200: DbaasSettingsClickhouseModel.getDbaasSettingsClickhouseResponse200 },
  detail: {
    tags: ['dbaas'],
    summary: '[BETA] Get DBaaS ClickHouse settings',
    operationId: 'get-dbaas-settings-clickhouse',
  },
})
