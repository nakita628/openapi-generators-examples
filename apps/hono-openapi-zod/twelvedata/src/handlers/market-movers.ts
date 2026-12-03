import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  MarketMoversResponseBodySchema,
  MarketEnumSchema,
  DirectionEnumSchema,
} from '../components'

export const marketMoversHandler = new Hono().get(
  '/market_movers/:market',
  describeRoute({
    description:
      "The market movers endpoint provides a ranked list of the top-gaining and losing assets for the current trading day. It returns detailed data on the highest percentage price increases and decreases since the previous day's close. This endpoint supports international equities, forex, and cryptocurrencies, enabling users to quickly identify significant market movements across various asset classes.",
    operationId: 'GetMarketMovers',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(MarketMoversResponseBodySchema) } },
        description: '',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ApiBadRequestErrorResponseBodySchema) } },
        description: '',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(ApiUnauthorizedErrorResponseBodySchema) },
        },
        description: '',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ApiForbiddenErrorResponseBodySchema) } },
        description: '',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ApiNotFoundErrorResponseBodySchema) } },
        description: '',
      },
      '414': {
        content: {
          'application/json': { schema: resolver(ApiParameterTooLongErrorResponseBodySchema) },
        },
        description: '',
      },
      '429': {
        content: {
          'application/json': { schema: resolver(ApiTooManyRequestsErrorResponseBodySchema) },
        },
        description: '',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(ApiInternalServerErrorResponseBodySchema) },
        },
        description: '',
      },
    },
    summary: 'Market movers',
    tags: ['market_data'],
  }),
  validator('param', z.object({ market: MarketEnumSchema })),
  validator(
    'query',
    z.object({
      direction: DirectionEnumSchema.exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64().min(1n).max(50n)).default(30n).exactOptional(),
      country: z.string().default('USA').exactOptional(),
      price_greater_than: z.string().exactOptional(),
      dp: z.string().default('5').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
