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
  GetEtf200ResponseSchema,
  GetETFsFamily200ResponseSchema,
  GetETFsList200ResponseSchema,
  GetETFsType200ResponseSchema,
  GetETFsWorld200ResponseSchema,
  GetETFsWorldComposition200ResponseSchema,
  GetETFsWorldPerformance200ResponseSchema,
  GetETFsWorldRisk200ResponseSchema,
  GetETFsWorldSummary200ResponseSchema,
  FormatEnumSchema,
} from '../components'

export const etfsHandler = new Hono()
  .get(
    '/etfs',
    describeRoute({
      description:
        'The ETFs endpoint provides a daily updated list of all available Exchange-Traded Funds. It returns an array containing detailed information about each ETF, including its symbol, name, and other relevant identifiers. This endpoint is useful for retrieving a comprehensive catalog of ETFs for portfolio management, investment tracking, or financial analysis.',
      operationId: 'GetEtf',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetEtf200ResponseSchema) } },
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
      summary: 'ETFs',
      tags: ['reference_data'],
    }),
    validator(
      'query',
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        cik: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
        show_plan: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_delisted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/family',
    describeRoute({
      description:
        'Retrieve a comprehensive list of exchange-traded fund (ETF) families, providing users with detailed information on various ETF groups available in the market. This endpoint is ideal for users looking to explore different ETF categories, compare offerings, or integrate ETF family data into their financial applications.',
      operationId: 'GetETFsFamily',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetETFsFamily200ResponseSchema) } },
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
      summary: 'ETFs families',
      tags: ['etfs'],
    }),
    validator('query', v.partial(v.object({ country: v.string(), fund_family: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/list',
    describeRoute({
      description:
        'The ETFs directory endpoint provides a daily updated list of exchange-traded funds, sorted by total assets in descending order. This endpoint is useful for retrieving comprehensive ETF data, including fund names and asset values, to assist users in quickly identifying the ETFs available.',
      operationId: 'GetETFsList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetETFsList200ResponseSchema) } },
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
      summary: 'ETFs directory',
      tags: ['etfs'],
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
          '50',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/type',
    describeRoute({
      description:
        'The ETFs Types endpoint provides a concise list of ETF categories by market (e.g., Singapore, United States), including types like "Equity Precious Metals" and "Large Blend." It supports targeted investment research and portfolio diversification.',
      operationId: 'GetETFsType',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetETFsType200ResponseSchema) } },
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
      summary: 'ETFs types',
      tags: ['etfs'],
    }),
    validator('query', v.partial(v.object({ country: v.string(), fund_type: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etfs/world',
    describeRoute({
      description:
        'The ETF full data endpoint provides detailed information about global Exchange-Traded Funds. It returns comprehensive data, including a summary, performance metrics, risk assessment, and composition details. This endpoint is ideal for users seeking an in-depth analysis of worldwide ETFs, enabling them to access key financial metrics and portfolio breakdowns.',
      operationId: 'GetETFsWorld',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetETFsWorld200ResponseSchema) } },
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
      summary: 'ETF full data',
      tags: ['etfs'],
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
    '/etfs/world/composition',
    describeRoute({
      description:
        'The ETFs composition endpoint provides detailed information about the composition of global Exchange-Traded Funds. It returns data on the sectors included in the ETF, specific holding details, and the weighted exposure of each component. This endpoint is useful for users who need to understand the specific makeup and sector distribution of an ETF portfolio.',
      operationId: 'GetETFsWorldComposition',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetETFsWorldComposition200ResponseSchema) },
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
      tags: ['etfs'],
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
    '/etfs/world/performance',
    describeRoute({
      description:
        'The ETFs performance endpoint provides comprehensive performance data for exchange-traded funds globally. It returns detailed metrics such as trailing returns and annual returns, enabling users to evaluate the historical performance of various ETFs. This endpoint is ideal for users looking to compare ETF performance over different time periods and assess their investment potential.',
      operationId: 'GetETFsWorldPerformance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetETFsWorldPerformance200ResponseSchema) },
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
      tags: ['etfs'],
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
    '/etfs/world/risk',
    describeRoute({
      description:
        'The ETFs risk endpoint provides essential risk metrics for global Exchange Traded Funds. It returns data such as volatility, beta, and other risk-related indicators, enabling users to assess the potential risk associated with investing in various ETFs worldwide.',
      operationId: 'GetETFsWorldRisk',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetETFsWorldRisk200ResponseSchema) } },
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
      tags: ['etfs'],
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
    '/etfs/world/summary',
    describeRoute({
      description:
        'The ETFs summary endpoint provides a concise overview of global Exchange-Traded Funds. It returns key data points such as ETF names, symbols, and current market values, enabling users to quickly assess the performance and status of various international ETFs. This summary is ideal for users who need a snapshot of the global ETF landscape without delving into detailed analysis.',
      operationId: 'GetETFsWorldSummary',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetETFsWorldSummary200ResponseSchema) },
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
      tags: ['etfs'],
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
