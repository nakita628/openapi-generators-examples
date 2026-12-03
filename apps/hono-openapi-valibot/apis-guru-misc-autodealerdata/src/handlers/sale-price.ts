import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BasicModelStatsRespSchema, HTTPValidationErrorSchema } from '../components'

export const salePriceHandler = new Hono().get(
  '/salePrice',
  describeRoute({
    description:
      'Average, median, standard deviation, and population variance of the sale price of new vehicles over the last 15 days for a given brand and region.\n\nThe available brand and region names can be retrieved from their respective endpoints.',
    operationId: 'getAvgSalePrice_salePrice_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BasicModelStatsRespSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Stats on sale price of new vehicles',
    tags: ['Pricing Data', 'Starter Plan Or Greater'],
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
