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
  GetBalanceSheet200ResponseSchema,
  GetBalanceSheetConsolidated200ResponseSchema,
} from '../components'

export const balanceSheetHandler = new Hono()
  .get(
    '/balance_sheet',
    describeRoute({
      description:
        "The balance sheet endpoint provides a detailed financial statement for a company, outlining its assets, liabilities, and shareholders' equity. This endpoint returns structured data that includes current and non-current assets, total liabilities, and equity figures, enabling users to assess a company's financial health and stability.",
      operationId: 'GetBalanceSheet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBalanceSheet200ResponseSchema)),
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
      summary: 'Balance sheet',
      tags: ['fundamentals'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          exchange: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          period: Schema.Literals(['annual', 'quarterly']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('annual')),
          ),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          outputsize: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(6n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balance_sheet/consolidated',
    describeRoute({
      description:
        "The balance sheet consolidated endpoint provides a detailed overview of a company's raw balance sheet, including a comprehensive summary of its assets, liabilities, and shareholders' equity. This endpoint is useful for retrieving financial data that reflects the overall financial position of a company, allowing users to access critical information about its financial health and structure.",
      operationId: 'GetBalanceSheetConsolidated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetBalanceSheetConsolidated200ResponseSchema),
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
      summary: 'Balance sheet consolidated',
      tags: ['fundamentals'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          exchange: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          period: Schema.Literals(['annual', 'quarterly']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('annual')),
          ),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          outputsize: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(6n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
