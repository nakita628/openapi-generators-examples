import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema, HistoryRespSchema } from '../components'

export const vehicleHistoryHandler = new Hono().get(
  '/vehicleHistory',
  describeRoute({
    description:
      "Premium. Provides a simple report detailing a vechicle's sales history at dealerships. Data includes the name of the dealership, dates it was for sale,\nprice, new/used condition, mileage, dealership state, and dealership zip code. Data availability goes back to early 2016. \n\nIf your use case involves checking if a vehicle has appeared on the open market on or after a given date see \nthe /vehicleSeen endpoint.",
    operationId: 'getHistory2_vehicleHistory_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(HistoryRespSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Premium. Simple Vehicle History Report',
    tags: ['Vehicle Data', 'Premium', 'Starter Plan Or Greater'],
  }),
  validator('query', v.object({ jwt: v.string(), vin: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
