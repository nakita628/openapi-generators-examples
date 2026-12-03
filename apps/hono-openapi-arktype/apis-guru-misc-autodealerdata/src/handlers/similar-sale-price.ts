import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { HTTPValidationErrorSchema, SimilarSalePriceRespSchema } from '../components'

export const similarSalePriceHandler = new Hono().get(
  '/similarSalePrice',
  describeRoute({
    description:
      'Premium. Provides the average, stdDev, and count, of the sale price and mileage of similar new and used vehicles in a given region based off the provided VIN. \nOptionally restricts report to vehicles of the same model year and goes back up to 120 days.',
    operationId: 'getMarket3_similarSalePrice_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SimilarSalePriceRespSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Premium. Simple Vehicle Market Report',
    tags: ['Vehicle Data', 'Premium', 'Pricing Data', 'Starter Plan Or Greater'],
  }),
  validator(
    'query',
    type({
      jwt: 'string',
      vin: 'string',
      'regionName?': 'string',
      'daysBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sameYear?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
