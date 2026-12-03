import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  ErrorsSchema,
  VehicleSchema,
  VehicleRequestSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    Errors: ErrorsSchema,
    Vehicle: VehicleSchema,
    VehicleRequest: VehicleRequestSchema,
  })
  .post('/v1/vehicles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.getVehicleDetailsByRegistrationNumberHeaders,
    body: 'VehicleRequest',
    response: {
      200: 'Vehicle',
      400: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
      503: 'ErrorResponse',
    },
    detail: {
      tags: ['vehicle'],
      summary: 'Get vehicle details by registration number',
      description: 'Returns vehicle details based on registration number',
      operationId: 'getVehicleDetailsByRegistrationNumber',
    },
  })
