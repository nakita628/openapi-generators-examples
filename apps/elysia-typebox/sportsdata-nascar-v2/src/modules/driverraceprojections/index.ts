import { Elysia } from 'elysia'
import { DriverRaceProjectionSchema } from '../../components/schemas'
import { DriverraceprojectionsModel } from './model'

export const driverraceprojections = new Elysia()
  .model({ DriverRaceProjection: DriverRaceProjectionSchema })
  .get('/:format/DriverRaceProjections/:raceid', ({ params }) => { throw new Error('Not implemented') }, {
    params: DriverraceprojectionsModel.DriverRaceProjectionsEntryListParams,
    response: { 200: DriverraceprojectionsModel.DriverRaceProjectionsEntryListResponse200 },
    detail: {
      tags: [],
      summary: 'Driver Race Projections (Entry List)',
      operationId: 'DriverRaceProjectionsEntryList',
    },
  })
