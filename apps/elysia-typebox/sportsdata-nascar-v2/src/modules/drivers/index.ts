import { Elysia } from 'elysia'
import { DriverSchema } from '../../components/schemas'
import { DriversModel } from './model'

export const drivers = new Elysia()
  .model({ Driver: DriverSchema })
  .get('/:format/drivers', ({ params }) => { throw new Error('Not implemented') }, {
    params: DriversModel.DriversParams,
    response: { 200: DriversModel.DriversResponse200 },
    detail: { tags: [], summary: 'Drivers', operationId: 'Drivers' },
  })
