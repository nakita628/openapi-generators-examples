import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema, HistoryRespSchema } from '../components'

export const vehicleHistoryHandler = new Hono().get(
  '/vehicleHistory',
  describeRoute({
    description:
      "Premium. Provides a simple report detailing a vechicle's sales history at dealerships. Data includes the name of the dealership, dates it was for sale,\nprice, new/used condition, mileage, dealership state, and dealership zip code. Data availability goes back to early 2016. \n\nIf your use case involves checking if a vehicle has appeared on the open market on or after a given date see \nthe /vehicleSeen endpoint.",
    operationId: 'getHistory2_vehicleHistory_get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(HistoryRespSchema)) },
        },
        description: 'Successful Response',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
        description: 'Validation Error',
      },
    },
    summary: 'Premium. Simple Vehicle History Report',
    tags: ['Vehicle Data', 'Premium', 'Starter Plan Or Greater'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String, vin: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
