import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'transaction_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'transaction_type?': 'string',
        'transaction_status?': 'string',
        'transaction_amount?': 'string',
        'transaction_currency?': 'string',
        start_date: type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        end_date: type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'payment_instrument_type?': 'string',
        'store_id?': 'string',
        'terminal_id?': 'string',
        'fields?': 'string',
        'balance_affecting_records_only?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2147483647'),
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
      type({
        'as_of_time?': type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'currency_code?': type('string').narrow(
          (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
