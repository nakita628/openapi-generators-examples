import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GenericResponseSchema, HTTPValidationErrorSchema } from '../components'

export const daysSupplyHandler = new Hono().get(
  '/daysSupply',
  describeRoute({
    description:
      'Average, median, standard deviation, population variance, and whole region average of the \ndays of supply left on dealer lots for a given brand and region. The average, median, stdDev, and pVar fields are calculated on\na dealer by dealer basis while the whole region average treats the entire region like a single dealership. \nThe average field may differ from the whole region average, especially when dealers are out of \na given model. \n\nThe available brand and region names can be retrieved from their respective endpoints.',
    operationId: 'daysSupply_daysSupply_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GenericResponseSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Days worth of supply left on dealer lots',
    tags: ['Supply Data', 'Developer Plan Or Greater'],
  }),
  validator(
    'query',
    v.object({
      jwt: v.string(),
      brandName: v.string(),
      regionName: v.optional(v.string(), 'REGION_STATE_CA'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
