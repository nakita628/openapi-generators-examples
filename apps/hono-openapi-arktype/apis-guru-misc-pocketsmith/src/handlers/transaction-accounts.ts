import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TransactionSchema,
  TransactionAccountSchema,
  _400Response,
  _403Response,
  _404Response,
  _422Response,
} from '../components'

export const transactionAccountsHandler = new Hono()
  .get(
    '/transaction_accounts/:id',
    describeRoute({
      description: 'Gets a transaction account by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionAccountSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get transaction account',
      tags: ['Transaction Accounts'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transaction_accounts/:id',
    describeRoute({
      description: 'Updates the transaction account by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionAccountSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Update transaction account',
      tags: ['Transaction Accounts'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'institution_id?': type('number.integer').describe(
          'The unique identifier of a new institution for the transaction account.',
        ),
        'starting_balance?': type('number').describe(
          'The starting balance amount of the transaction account.',
        ),
        'starting_balance_date?': type('string').describe(
          'The starting balance date of the transaction account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transaction_accounts/:id/transactions',
    describeRoute({
      description: 'Lists transactions belonging to a transaction account by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TransactionSchema).array()) } },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List transactions in transaction account',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'updated_since?': 'string',
        'uncategorised?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': "'debit' | 'credit'",
        'needs_review?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transaction_accounts/:id/transactions',
    describeRoute({
      description: 'Creates a transaction in a transaction account by its ID.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Create a transaction in transaction account',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        amount: type('number').describe(
          'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
        ),
        'category_id?': type('number.integer').describe(
          'The unique identifier of a category for the transaction.',
        ),
        'cheque_number?': type('string').describe('A cheque number for the transaction.'),
        date: type('string').describe('The date when the transaction occurred.'),
        'is_transfer?': type('boolean').describe(
          'Whether the transaction should be indicated as a transfer.',
        ),
        'labels?': type('string').describe('A set of comma-separated labels for the transaction.'),
        'memo?': type('string').describe('A memo for the transaction.'),
        'needs_review?': type('boolean').describe(
          'Whether the transaction needs to be reviewed or not.',
        ),
        'note?': type('string').describe('A note for the transaction.'),
        payee: type('string').describe('The payee/merchant of the transaction.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
