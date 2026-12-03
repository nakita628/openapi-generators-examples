import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ComputeFlightEmissionsRequestSchema,
  ComputeFlightEmissionsResponseSchema,
} from '../components'

export const v1Handler = new Hono().post(
  '/v1/flights:computeFlightEmissions',
  describeRoute({
    description:
      'Stateless method to retrieve emission estimates. Details on how emission estimates are computed: https://github.com/google/travel-impact-model The response will contain all entries that match the input flight legs, in the same order. If there are no estimates available for a certain flight leg, the response will return the flight leg object with empty emission fields. The request will still be considered successful. Reasons for missing emission estimates include: - The flight is unknown to the server. - The input flight leg is missing one or more identifiers. - The flight date is in the past. - The aircraft type is not supported by the model. - Missing seat configuration. The request can contain up to 1000 flight legs. If the request has more than 1000 direct flights, if will fail with an INVALID_ARGUMENT error.',
    operationId: 'travelimpactmodel.flights.computeFlightEmissions',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ComputeFlightEmissionsResponseSchema) } },
        description: 'Successful response',
      },
    },
    tags: ['flights'],
  }),
  validator(
    'query',
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  ),
  validator('json', ComputeFlightEmissionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
