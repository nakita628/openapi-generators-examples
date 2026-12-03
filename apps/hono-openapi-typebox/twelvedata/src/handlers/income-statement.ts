import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetIncomeStatement200ResponseSchema,
  GetIncomeStatementConsolidated200ResponseSchema,
  PeriodEnumSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const incomeStatementHandler = new Hono()
  .get(
    '/income_statement',
    describeRoute({
      description:
        "The income statement endpoint provides detailed financial data on a company's income statement, including revenues, expenses, and net income for specified periods, either annually or quarterly. This endpoint is essential for retrieving comprehensive financial performance metrics of a company, allowing users to access historical and current financial results.",
      operationId: 'GetIncomeStatement',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetIncomeStatement200ResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Income statement',
      tags: ['fundamentals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.Optional(Type.String()),
          figi: Type.Optional(Type.String()),
          isin: Type.Optional(Type.String()),
          cusip: Type.Optional(Type.String()),
          exchange: Type.Optional(Type.String()),
          mic_code: Type.Optional(Type.String()),
          country: Type.Optional(Type.String()),
          period: Type.Optional(PeriodEnumSchema),
          start_date: Type.Optional(Type.String()),
          end_date: Type.Optional(Type.String()),
          outputsize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '6' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/income_statement/consolidated',
    describeRoute({
      description:
        "The income statement consolidated endpoint provides a company's raw income statement, detailing revenue, expenses, and net income for specified periods, either annually or quarterly. This data is essential for evaluating a company's financial performance over time, allowing users to access comprehensive financial results in a structured format.",
      operationId: 'GetIncomeStatementConsolidated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetIncomeStatementConsolidated200ResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Income statement consolidated',
      tags: ['fundamentals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.Optional(Type.String()),
          figi: Type.Optional(Type.String()),
          isin: Type.Optional(Type.String()),
          cusip: Type.Optional(Type.String()),
          exchange: Type.Optional(Type.String()),
          mic_code: Type.Optional(Type.String()),
          country: Type.Optional(Type.String()),
          period: Type.Optional(PeriodEnumSchema),
          start_date: Type.Optional(Type.String()),
          end_date: Type.Optional(Type.String()),
          outputsize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '6' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
