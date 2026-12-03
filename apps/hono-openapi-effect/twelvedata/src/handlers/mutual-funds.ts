import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetMutualFundsFamily200ResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'MFs families',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fund_family: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetMutualFundsList200ResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'MFs directory',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          cik: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          fund_family: Schema.optionalKey(Schema.String),
          fund_type: Schema.optionalKey(Schema.String),
          performance_rating: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          risk_rating: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          format: Schema.Literals(['JSON', 'CSV']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('JSON')),
          ),
          delimiter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(';'))),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(5n))),
          page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
          outputsize: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetMutualFundsType200ResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'MFs types',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fund_type: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetMutualFundsWorld200ResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'MF full data',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(5n))),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(GetMutualFundsWorldComposition200ResponseSchema),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Composition',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(5n))),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(GetMutualFundsWorldPerformance200ResponseSchema),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Performance',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(5n))),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(GetMutualFundsWorldPurchaseInfo200ResponseSchema),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Purchase info',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(5n))),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetMutualFundsWorldRatings200ResponseSchema),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Ratings',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(5n))),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetMutualFundsWorldRisk200ResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Risk',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(5n))),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetMutualFundsWorldSummary200ResponseSchema),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Summary',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(5n))),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(GetMutualFundsWorldSustainability200ResponseSchema),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Sustainability',
      tags: ['mutual_funds'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(5n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
