import { Elysia } from 'elysia'
import {
  TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema,
  TflApiPresentationEntitiesAccidentStatsCasualtySchema,
  TflApiPresentationEntitiesAccidentStatsVehicleSchema,
} from '../../components/schemas'
import { AccidentstatsModel } from './model'

export const accidentstats = new Elysia()
  .model({
    TflApiPresentationEntitiesAccidentStatsAccidentDetail:
      TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema,
    TflApiPresentationEntitiesAccidentStatsCasualty:
      TflApiPresentationEntitiesAccidentStatsCasualtySchema,
    TflApiPresentationEntitiesAccidentStatsVehicle:
      TflApiPresentationEntitiesAccidentStatsVehicleSchema,
  })
  .get('/AccidentStats/:year', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccidentstatsModel.AccidentStats_GetParams,
    response: { 200: AccidentstatsModel.AccidentStats_GetResponse200 },
    detail: {
      tags: ['AccidentStats'],
      summary: 'Gets all accident details for accidents occuring in the specified year',
      operationId: 'AccidentStats_Get',
    },
  })
