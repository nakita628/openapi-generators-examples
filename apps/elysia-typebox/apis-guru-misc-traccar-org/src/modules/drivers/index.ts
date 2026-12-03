import { Elysia, t } from 'elysia'
import { DriverSchema } from '../../components/schemas'
import { DriversModel } from './model'

export const drivers = new Elysia()
  .model({ Driver: DriverSchema })
  .get('/drivers', ({ query }) => { throw new Error('Not implemented') }, {
    query: DriversModel.getDriversQuery,
    response: { 200: DriversModel.getDriversResponse200 },
    detail: {
      tags: ['Drivers'],
      summary: 'Fetch a list of Drivers',
      description: 'Without params, it returns a list of Drivers the user has access to',
      operationId: 'getDrivers',
    },
  })
  .post('/drivers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Driver',
    response: { 200: 'Driver' },
    detail: { tags: ['Drivers'], summary: 'Create a Driver', operationId: 'postDrivers' },
  })
  .put('/drivers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DriversModel.putDriversByIdParams,
    body: 'Driver',
    response: { 200: 'Driver' },
    detail: { tags: ['Drivers'], summary: 'Update a Driver', operationId: 'putDriversById' },
  })
  .delete('/drivers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DriversModel.deleteDriversByIdParams,
    response: { 204: t.Void() },
    detail: { tags: ['Drivers'], summary: 'Delete a Driver', operationId: 'deleteDriversById' },
  })
