import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BalancesResponseSchema,
  Error400Schema,
  Error403Schema,
  Error500Schema,
  SearchResponseSchema,
  DefaultResponse,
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

export const v1Handler = new Hono()
  .get(
    '/v1/reporting/transactions',
    describeRoute({
      summary: 'List transactions',
      description:
        'Lists transactions. Specify one or more query parameters to filter the transaction that appear in the response.<blockquote><strong>Notes:</strong> <ul><li>If you specify one or more optional query parameters, the <code>ending_balance</code> response field is empty.</li><li>It takes a maximum of three hours for executed transactions to appear in the list transactions call.</li><li>This call lists transaction for the previous three years.</li></ul></blockquote>',
      operationId: 'search.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists transactions .',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResponseSchema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/reporting/search/read'] }],
      tags: ['transactions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          transaction_id: Type.Optional(Type.String({ minLength: 17, maxLength: 19 })),
          transaction_type: Type.Optional(Type.String()),
          transaction_status: Type.Optional(Type.String()),
          transaction_amount: Type.Optional(Type.String()),
          transaction_currency: Type.Optional(Type.String()),
          start_date: Type.String({
            pattern:
              '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
            minLength: 20,
            maxLength: 64,
          }),
          end_date: Type.String({
            pattern:
              '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
            minLength: 20,
            maxLength: 64,
          }),
          payment_instrument_type: Type.Optional(Type.String()),
          store_id: Type.Optional(Type.String()),
          terminal_id: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String({ default: 'transaction_info' })),
          balance_affecting_records_only: Type.Optional(Type.String({ default: 'Y' })),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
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
    '/v1/reporting/balances',
    describeRoute({
      summary: 'List all balances',
      description:
        'List all balances. Specify date time to list balances for that time that appear in the response.<blockquote><strong>Notes:</strong> <ul><li>It takes a maximum of three hours for balances to appear in the list balances call.</li><li>This call lists balances upto the previous three years.</li></ul></blockquote>',
      operationId: 'balances.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists balances .',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BalancesResponseSchema)) },
          },
        },
        '400': {
          description:
            'The request is not well-formed, is syntactically incorrect, or violates schema.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error400Schema)) } },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error403Schema)) } },
        },
        '500': {
          description: 'An internal server error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/reporting/balances/read'] }],
      tags: ['balances'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          as_of_time: Type.Optional(
            Type.String({
              pattern:
                '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
              minLength: 20,
              maxLength: 64,
            }),
          ),
          currency_code: Type.Optional(Type.String({ minLength: 3, maxLength: 3 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
