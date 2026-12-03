import { Elysia } from 'elysia'
import { DbaasServiceLogsSchema, EnumSortOrderSchema } from '../../components/schemas'
import { DbaasServiceLogsModel } from './model'

export const dbaasServiceLogs = new Elysia()
  .model({ DbaasServiceLogs: DbaasServiceLogsSchema, EnumSortOrder: EnumSortOrderSchema })
  .post('/dbaas-service-logs/:service-name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasServiceLogsModel.getDbaasServiceLogsParams,
    body: DbaasServiceLogsModel.getDbaasServiceLogsBody,
    response: { 200: 'DbaasServiceLogs' },
    detail: {
      tags: ['dbaas'],
      summary: 'Get logs of DBaaS service',
      description: 'Get logs of DBaaS service',
      operationId: 'get-dbaas-service-logs',
    },
  })
