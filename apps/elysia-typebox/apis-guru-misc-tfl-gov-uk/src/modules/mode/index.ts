import { Elysia } from 'elysia'
import {
  TflApiPresentationEntitiesActiveServiceTypeSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesPredictionTimingSchema,
} from '../../components/schemas'
import { ModeModel } from './model'

export const mode = new Elysia()
  .model({
    TflApiPresentationEntitiesActiveServiceType: TflApiPresentationEntitiesActiveServiceTypeSchema,
    TflApiPresentationEntitiesPrediction: TflApiPresentationEntitiesPredictionSchema,
    TflApiPresentationEntitiesPredictionTiming: TflApiPresentationEntitiesPredictionTimingSchema,
  })
  .get('/Mode/ActiveServiceTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: ModeModel.Mode_GetActiveServiceTypesResponse200 },
    detail: {
      tags: ['Mode'],
      summary:
        'Returns the service type active for a mode.\r\n            Currently only supports tube',
      operationId: 'Mode_GetActiveServiceTypes',
    },
  })
  .get('/Mode/:mode/Arrivals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ModeModel.Mode_ArrivalsParams,
    query: ModeModel.Mode_ArrivalsQuery,
    response: { 200: ModeModel.Mode_ArrivalsResponse200 },
    detail: {
      tags: ['Mode'],
      summary: 'Gets the next arrival predictions for all stops of a given mode',
      operationId: 'Mode_Arrivals',
    },
  })
