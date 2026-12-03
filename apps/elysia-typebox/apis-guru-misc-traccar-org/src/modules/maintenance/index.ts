import { Elysia, t } from 'elysia'
import { MaintenanceSchema } from '../../components/schemas'
import { MaintenanceModel } from './model'

export const maintenance = new Elysia()
  .model({ Maintenance: MaintenanceSchema })
  .get('/maintenance', ({ query }) => { throw new Error('Not implemented') }, {
    query: MaintenanceModel.getMaintenanceQuery,
    response: { 200: MaintenanceModel.getMaintenanceResponse200 },
    detail: {
      tags: ['Maintenance'],
      summary: 'Fetch a list of Maintenance',
      description: 'Without params, it returns a list of Maintenance the user has access to',
      operationId: 'getMaintenance',
    },
  })
  .post('/maintenance', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Maintenance',
    response: { 200: 'Maintenance' },
    detail: {
      tags: ['Maintenance'],
      summary: 'Create a Maintenance',
      operationId: 'postMaintenance',
    },
  })
  .put('/maintenance/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MaintenanceModel.putMaintenanceByIdParams,
    body: 'Maintenance',
    response: { 200: 'Maintenance' },
    detail: {
      tags: ['Maintenance'],
      summary: 'Update a Maintenance',
      operationId: 'putMaintenanceById',
    },
  })
  .delete('/maintenance/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MaintenanceModel.deleteMaintenanceByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Maintenance'],
      summary: 'Delete a Maintenance',
      operationId: 'deleteMaintenanceById',
    },
  })
