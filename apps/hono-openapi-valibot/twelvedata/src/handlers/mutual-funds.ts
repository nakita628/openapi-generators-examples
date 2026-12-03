import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetMutualFundsFamily200ResponseSchema,
  GetMutualFundsList200ResponseSchema,
  GetMutualFundsType200ResponseSchema,
  GetMutualFundsWorld200ResponseSchema,
  GetMutualFundsWorldComposition200ResponseSchema,
  GetMutualFundsWorldPerformance200ResponseSchema,
  GetMutualFundsWorldPurchaseInfo200ResponseSchema,
  GetMutualFundsWorldRatings200ResponseSchema,
  GetMutualFundsWorldRisk200ResponseSchema,
  GetMutualFundsWorldSummary200ResponseSchema,
  GetMutualFundsWorldSustainability200ResponseSchema,
  FormatEnumSchema,
} from '../components'

export const mutualFundsHandler = new Hono()
  .get(
    '/mutual_funds/family',
    describeRoute({
      description:
        'The mutual funds family endpoint provides a comprehensive list of MF families, which are groups of mutual funds managed by the same investment company. This data is useful for users looking to explore or compare different fund families, understand the range of investment options offered by each, and identify potential investment opportunities within specific fund families.',
      operationId: 'GetMutualFundsFamily',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetMutualFundsFamily200ResponseSchema) },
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
      summary: 'MFs families',
      tags: ['mutual_funds'],
    }),
    validator('query', v.partial(v.object({ fund_family: v.string(), country: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/list',
    describeRoute({
      description:
        'The mutual funds directory endpoint provides a daily updated list of mutual funds, sorted in descending order by their total assets value. This endpoint is useful for retrieving an organized overview of available mutual funds.',
      operationId: 'GetMutualFundsList',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetMutualFundsList200ResponseSchema) },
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
      summary: 'MFs directory',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        cik: v.optional(v.string()),
        country: v.optional(v.string()),
        fund_family: v.optional(v.string()),
        fund_type: v.optional(v.string()),
        performance_rating: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        risk_rating: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
        dp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
        outputsize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '100',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/type',
    describeRoute({
      description:
        'This endpoint provides detailed information on various types of mutual funds, such as equity, bond, and balanced funds, allowing users to understand the different investment options available.',
      operationId: 'GetMutualFundsType',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetMutualFundsType200ResponseSchema) },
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
      summary: 'MFs types',
      tags: ['mutual_funds'],
    }),
    validator('query', v.partial(v.object({ fund_type: v.string(), country: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world',
    describeRoute({
      description:
        'The mutual full data endpoint provides detailed information about global mutual funds. It returns a comprehensive dataset that includes a summary of the fund, its performance metrics, risk assessment, ratings, asset composition, purchase details, and sustainability factors. This endpoint is essential for users seeking in-depth insights into mutual funds on a global scale, allowing them to evaluate various aspects such as investment performance, risk levels, and environmental impact.',
      operationId: 'GetMutualFundsWorld',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetMutualFundsWorld200ResponseSchema) },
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
      summary: 'MF full data',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/composition',
    describeRoute({
      description:
        'The mutual funds compositions endpoint provides detailed information about the portfolio composition of a specified mutual fund. It returns data on sector allocations, individual holdings, and their respective weighted exposures. This endpoint is useful for users seeking to understand the investment distribution and risk profile of a mutual fund.',
      operationId: 'GetMutualFundsWorldComposition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GetMutualFundsWorldComposition200ResponseSchema),
            },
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
      summary: 'Composition',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/performance',
    describeRoute({
      description:
        'The mutual funds performances endpoint provides comprehensive performance data for mutual funds globally. It returns metrics such as trailing returns, annual returns, quarterly returns, and load-adjusted returns.',
      operationId: 'GetMutualFundsWorldPerformance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GetMutualFundsWorldPerformance200ResponseSchema),
            },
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
      summary: 'Performance',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/purchase_info',
    describeRoute({
      description:
        'The mutual funds purchase information endpoint provides detailed purchasing details for global mutual funds. It returns data on minimum investment requirements, current pricing, and a list of brokerages where the mutual fund can be purchased. This endpoint is useful for users looking to understand the entry requirements and options available for investing in specific mutual funds.',
      operationId: 'GetMutualFundsWorldPurchaseInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GetMutualFundsWorldPurchaseInfo200ResponseSchema),
            },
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
      summary: 'Purchase info',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/ratings',
    describeRoute({
      description:
        'The mutual funds ratings endpoint provides detailed ratings for mutual funds across global markets. It returns data on the performance and quality of mutual funds, including ratings calculated in-house by Twelve Data and from various financial institutions.',
      operationId: 'GetMutualFundsWorldRatings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetMutualFundsWorldRatings200ResponseSchema) },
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
      summary: 'Ratings',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/risk',
    describeRoute({
      description:
        'The mutual funds risk endpoint provides detailed risk metrics for global mutual funds. It returns data such as standard deviation, beta, and Sharpe ratio, which help assess the volatility and risk profile of mutual funds across different markets.',
      operationId: 'GetMutualFundsWorldRisk',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetMutualFundsWorldRisk200ResponseSchema) },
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
      summary: 'Risk',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/summary',
    describeRoute({
      description:
        'The mutual funds summary endpoint provides a concise overview of global mutual funds, including key details such as fund name, symbol, asset class, and region. This endpoint is useful for quickly obtaining essential information about various mutual funds worldwide, aiding in the comparison and selection of funds for investment portfolios.',
      operationId: 'GetMutualFundsWorldSummary',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetMutualFundsWorldSummary200ResponseSchema) },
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
      summary: 'Summary',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mutual_funds/world/sustainability',
    describeRoute({
      description:
        'The mutual funds sustainability endpoint provides detailed information on the sustainability and Environmental, Social, and Governance (ESG) ratings of global mutual funds. It returns data such as ESG scores, sustainability metrics, and fund identifiers.',
      operationId: 'GetMutualFundsWorldSustainability',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GetMutualFundsWorldSustainability200ResponseSchema),
            },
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
      summary: 'Sustainability',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
