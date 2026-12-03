import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  HistoryRespSchema,
  ValidationErrorSchema,
  VehHistorySchema,
  VehHistoryDataSchema,
} from '../../components/schemas'
import { VehiclehistoryModel } from './model'

export const vehiclehistory = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    HistoryResp: HistoryRespSchema,
    ValidationError: ValidationErrorSchema,
    VehHistory: VehHistorySchema,
    VehHistoryData: VehHistoryDataSchema,
  })
  .get('/vehicleHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: VehiclehistoryModel.getHistory2_vehicleHistory_getQuery,
    response: { 200: 'HistoryResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Vehicle Data', 'Premium', 'Starter Plan Or Greater'],
      summary: 'Premium. Simple Vehicle History Report',
      description:
        "Premium. Provides a simple report detailing a vechicle's sales history at dealerships. Data includes the name of the dealership, dates it was for sale,\nprice, new/used condition, mileage, dealership state, and dealership zip code. Data availability goes back to early 2016. \n\nIf your use case involves checking if a vehicle has appeared on the open market on or after a given date see \nthe /vehicleSeen endpoint.",
      operationId: 'getHistory2_vehicleHistory_get',
    },
  })
