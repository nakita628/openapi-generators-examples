import { Elysia } from 'elysia'
import {
  BooleanRespSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { VehicleseenModel } from './model'

export const vehicleseen = new Elysia()
  .model({
    BooleanResp: BooleanRespSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/vehicleSeen', ({ query }) => { throw new Error('Not implemented') }, {
    query: VehicleseenModel.getVehicleSeen_vehicleSeen_getQuery,
    response: { 200: 'BooleanResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Vehicle Data', 'Application Acceleration', 'Analyst Plan Or Greater'],
      summary: 'Checks if a VIN appeared on the market on or after a given date.',
      description:
        'Checks our database to see if we have data on a VIN that appeared on the open market on or after the given date with a True/False response. \nThis endpoint is more cost effective than the /vehicleHistory endpoint if your use case\nrequires searching a large list of vehicles with a low individual likelyhood of appearing on the open market. (For example searching for a specific stolen vehicle).',
      operationId: 'getVehicleSeen_vehicleSeen_get',
    },
  })
