import { Elysia } from 'elysia'
import { DriverSchema } from '../../components/schemas'
import { DriverModel } from './model'

export const driver = new Elysia()
  .model({ Driver: DriverSchema })
  .get('/:format/driver/:driverid', ({ params }) => { throw new Error('Not implemented') }, {
    params: DriverModel.DriverDetailsParams,
    response: { 200: 'Driver' },
    detail: { tags: [], summary: 'Driver Details', operationId: 'DriverDetails' },
  })
