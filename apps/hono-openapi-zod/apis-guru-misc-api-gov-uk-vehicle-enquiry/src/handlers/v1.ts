import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorResponseSchema, VehicleSchema, VehicleRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/vehicles',
  describeRoute({
    description: 'Returns vehicle details based on registration number',
    operationId: 'getVehicleDetailsByRegistrationNumber',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(VehicleSchema) } },
        description: 'Successful response',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        description: 'Bad Request',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        description: 'Vehicle Not Found',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        description: 'Internal Server Error',
      },
      '503': {
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        description: 'Service Unavailable',
      },
    },
    summary: 'Get vehicle details by registration number',
    tags: ['vehicle'],
  }),
  validator(
    'header',
    z.object({ 'x-api-key': z.string(), 'x-correlation-id': z.string().exactOptional() }),
  ),
  validator('json', VehicleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
