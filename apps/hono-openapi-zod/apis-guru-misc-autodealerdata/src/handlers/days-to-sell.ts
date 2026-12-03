import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GenericResponseSchema, HTTPValidationErrorSchema } from '../components'

export const daysToSellHandler = new Hono().get(
  '/daysToSell',
  describeRoute({
    description:
      'Average, median, standard deviation, population variance, and whole region average of the \nnumber of days a vehicle spends on dealer lots for a given brand and region. The average, median, stdDev, and pVar fields are calculated on\na dealer by dealer basis while the whole region average treats the entire region like a single dealership. \nThe average field may differ from the whole region average.\n\nThe available brand and region names can be retrieved from their respective endpoints.',
    operationId: 'daysToSell_daysToSell_get',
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
    summary: 'Days a vehicle takes to sell',
    tags: ['Supply Data', 'Developer Plan Or Greater'],
  }),
  validator(
    'query',
    z.object({
      jwt: z.string(),
      brandName: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
