import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GenericResponseSchema, HTTPValidationErrorSchema } from '../components'

export const regionSalesHandler = new Hono().get(
  '/regionSales',
  describeRoute({
    description:
      "Premium. Get regional sales by brand and month, broken down by day. Most recent data is typically only 2 days old for this endpoint.\n    \nThe month field is in YYYY-MM-DD format. For example if you wanted sales data from April of 2020 the month field would be '2020-04-01'\n\nData availability depends on region and goes back up to 2016.",
    operationId: 'getDealerSales_regionSales_get',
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
    summary: 'Premium. Brand sales by region and month',
    tags: ['Sales Data', 'Premium', 'Analyst Plan Or Greater'],
  }),
  validator(
    'query',
    z.object({
      jwt: z.string(),
      brandName: z.string(),
      regionName: z.string(),
      month: z.iso.date(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
