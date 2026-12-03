import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/reporting/search/read'] }],
      tags: ['transactions'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(19))),
        transaction_type: v.optional(v.string()),
        transaction_status: v.optional(v.string()),
        transaction_amount: v.optional(v.string()),
        transaction_currency: v.optional(v.string()),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(64),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(64),
        ),
        payment_instrument_type: v.optional(v.string()),
        store_id: v.optional(v.string()),
        terminal_id: v.optional(v.string()),
        fields: v.optional(v.string(), 'transaction_info'),
        balance_affecting_records_only: v.optional(v.string(), 'Y'),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(BalancesResponseSchema) } },
        },
        '400': {
          description:
            'The request is not well-formed, is syntactically incorrect, or violates schema.',
          content: { 'application/json': { schema: resolver(Error400Schema) } },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: { 'application/json': { schema: resolver(Error403Schema) } },
        },
        '500': {
          description: 'An internal server error occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/reporting/balances/read'] }],
      tags: ['balances'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          as_of_time: v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(64),
          ),
          currency_code: v.pipe(v.string(), v.codePoints(3)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
