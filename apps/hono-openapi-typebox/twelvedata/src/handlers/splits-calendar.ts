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
  SplitsCalendarResponseItemSchema,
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

export const splitsCalendarHandler = new Hono().get(
  '/splits_calendar',
  describeRoute({
    description:
      'The splits calendar endpoint provides a detailed calendar of past stock split events within a specified date range. By setting the `start_date` and `end_date` parameters, users can retrieve a list of stock splits, including the company name, split ratio, and effective date. This endpoint is useful for tracking changes in stock structure and analyzing how past splits affected stock prices.',
    operationId: 'GetSplitsCalendar',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(SplitsCalendarResponseItemSchema))),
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
    summary: 'Splits calendar',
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
        start_date: Type.Optional(Type.String()),
        end_date: Type.Optional(Type.String()),
        outputsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(Type.String({ default: '1' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
