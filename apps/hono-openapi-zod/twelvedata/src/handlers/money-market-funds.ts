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
  GetMoneyMarketFundsList200ResponseSchema,
  GetMoneyMarketFundsWorld200ResponseSchema,
  FormatMoneyMarketFundsListEnumSchema,
} from '../components'

export const moneyMarketFundsHandler = new Hono()
  .get(
    '/money_market_funds/list',
    describeRoute({
      description:
        'The money market funds directory endpoint provides a list of money market funds, sorted in descending order by their total fund size. This endpoint is useful for retrieving an organized overview of available money market funds.',
      operationId: 'GetMoneyMarketFundsList',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetMoneyMarketFundsList200ResponseSchema) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiBadRequestErrorResponseBodySchema) },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiUnauthorizedErrorResponseBodySchema) },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiForbiddenErrorResponseBodySchema) },
          },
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
      summary: 'MMFs directory',
      tags: ['money_market_funds'],
    }),
    validator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        format: FormatMoneyMarketFundsListEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        outputsize: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/money_market_funds/world',
    describeRoute({
      description:
        'The money market fund full data endpoint provides detailed information about a global money market fund. It returns a comprehensive snapshot of the fund, including its identity, screener metrics (fund size, liquidity, weighted average maturity), yields, key facts, risk indicator, and key risks. This endpoint is essential for users seeking in-depth insights into a specific money market fund.',
      operationId: 'GetMoneyMarketFundsWorld',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetMoneyMarketFundsWorld200ResponseSchema) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiBadRequestErrorResponseBodySchema) },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiUnauthorizedErrorResponseBodySchema) },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiForbiddenErrorResponseBodySchema) },
          },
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
      summary: 'MMF full data',
      tags: ['money_market_funds'],
    }),
    validator(
      'query',
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
