import { Elysia } from 'elysia'
import { DbaasSettingsGrafanaModel } from './model'

export const dbaasSettingsGrafana = new Elysia().get('/dbaas-settings-grafana', () => { throw new Error('Not implemented') }, {
  response: { 200: DbaasSettingsGrafanaModel.getDbaasSettingsGrafanaResponse200 },
  detail: {
    tags: ['dbaas'],
    summary: 'Get DBaaS Grafana settings',
    description: 'Get DBaaS Grafana settings',
    operationId: 'get-dbaas-settings-grafana',
  },
})
