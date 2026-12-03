import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BooleanRespSchema, HTTPValidationErrorSchema } from '../components'

export const vehicleSeenHandler = new Hono().get(
  '/vehicleSeen',
  describeRoute({
    description:
      'Checks our database to see if we have data on a VIN that appeared on the open market on or after the given date with a True/False response. \nThis endpoint is more cost effective than the /vehicleHistory endpoint if your use case\nrequires searching a large list of vehicles with a low individual likelyhood of appearing on the open market. (For example searching for a specific stolen vehicle).',
    operationId: 'getVehicleSeen_vehicleSeen_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BooleanRespSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Checks if a VIN appeared on the market on or after a given date.',
    tags: ['Vehicle Data', 'Application Acceleration', 'Analyst Plan Or Greater'],
  }),
  validator('query', z.object({ jwt: z.string(), vin: z.string(), afterDate: z.iso.date() })),
  (c) => { throw new Error('Not implemented') },
)
