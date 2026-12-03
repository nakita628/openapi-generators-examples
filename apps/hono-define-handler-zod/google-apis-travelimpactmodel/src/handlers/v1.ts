import { Hono } from 'hono'
import { postV1FlightsComputeFlightEmissionsHandler } from '../routes'

export const v1Handler = new Hono().post(
  '/v1/flights:computeFlightEmissions',
  postV1FlightsComputeFlightEmissionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
