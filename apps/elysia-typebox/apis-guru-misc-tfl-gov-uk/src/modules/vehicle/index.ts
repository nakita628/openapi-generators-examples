import { Elysia } from 'elysia'
import {
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesPredictionTimingSchema,
} from '../../components/schemas'
import { VehicleModel } from './model'

export const vehicle = new Elysia()
  .model({
    TflApiPresentationEntitiesPrediction: TflApiPresentationEntitiesPredictionSchema,
    TflApiPresentationEntitiesPredictionTiming: TflApiPresentationEntitiesPredictionTimingSchema,
  })
  .get('/Vehicle/:ids/Arrivals', ({ params }) => { throw new Error('Not implemented') }, {
    params: VehicleModel.Vehicle_GetParams,
    response: { 200: VehicleModel.Vehicle_GetResponse200 },
    detail: {
      tags: ['Vehicle'],
      summary: "Gets the predictions for a given list of vehicle Id's.",
      operationId: 'Vehicle_Get',
    },
  })
