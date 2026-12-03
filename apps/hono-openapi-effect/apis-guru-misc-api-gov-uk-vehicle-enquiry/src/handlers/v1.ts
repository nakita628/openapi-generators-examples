import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, VehicleSchema, VehicleRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/vehicles',
  describeRoute({
    description: 'Returns vehicle details based on registration number',
    operationId: 'getVehicleDetailsByRegistrationNumber',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(VehicleSchema)) },
        },
        description: 'Successful response',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Bad Request',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Vehicle Not Found',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Internal Server Error',
      },
      '503': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Service Unavailable',
      },
    },
    summary: 'Get vehicle details by registration number',
    tags: ['vehicle'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-api-key': Schema.String,
        'x-correlation-id': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(VehicleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
