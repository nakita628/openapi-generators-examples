import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BalancesResponseSchema,
  Error400Schema,
  Error403Schema,
  Error500Schema,
  SearchResponseSchema,
  DefaultResponse,
} from '../components'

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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)),
            },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/reporting/search/read'] }],
      tags: ['transactions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 17, {
                expected: 'a string of at least 17 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 19, {
                expected: 'a string of at most 19 characters',
              }),
            ),
          ),
          transaction_type: Schema.optionalKey(Schema.String),
          transaction_status: Schema.optionalKey(Schema.String),
          transaction_amount: Schema.optionalKey(Schema.String),
          transaction_currency: Schema.optionalKey(Schema.String),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          payment_instrument_type: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          terminal_id: Schema.optionalKey(Schema.String),
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('transaction_info')),
          ),
          balance_affecting_records_only: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Y')),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalancesResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The request is not well-formed, is syntactically incorrect, or violates schema.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error400Schema)) },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error403Schema)) },
          },
        },
        '500': {
          description: 'An internal server error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/reporting/balances/read'] }],
      tags: ['balances'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          as_of_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
              ),
              Schema.makeFilter((input) => [...input].length >= 20, {
                expected: 'a string of at least 20 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          currency_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 3, {
                expected: 'a string of 3 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
