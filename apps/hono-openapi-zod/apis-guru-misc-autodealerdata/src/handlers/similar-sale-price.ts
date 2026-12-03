import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      jwt: z.string(),
      vin: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
      daysBack: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(45)
        .exactOptional(),
      sameYear: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
