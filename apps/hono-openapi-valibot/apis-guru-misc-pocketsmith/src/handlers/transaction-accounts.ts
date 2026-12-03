import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          institution_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The unique identifier of a new institution for the transaction account.',
            ),
            v.metadata({ examples: [42] }),
          ),
          starting_balance: v.pipe(
            v.number(),
            v.description('The starting balance amount of the transaction account.'),
            v.metadata({ examples: [3547.45] }),
          ),
          starting_balance_date: v.pipe(
            v.string(),
            v.description('The starting balance date of the transaction account.'),
            v.metadata({ examples: ['2015-03-15'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transaction_accounts/:id/transactions',
    describeRoute({
      description: 'Lists transactions belonging to a transaction account by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TransactionSchema)) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          start_date: v.string(),
          end_date: v.string(),
          updated_since: v.string(),
          uncategorised: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          type: v.picklist(['debit', 'credit']),
          needs_review: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        amount: v.pipe(
          v.number(),
          v.description(
            'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
          ),
          v.metadata({ examples: [11.5] }),
        ),
        category_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of a category for the transaction.'),
            v.metadata({ examples: [42] }),
          ),
        ),
        cheque_number: v.optional(
          v.pipe(v.string(), v.description('A cheque number for the transaction.')),
        ),
        date: v.pipe(
          v.string(),
          v.description('The date when the transaction occurred.'),
          v.metadata({ examples: ['2018-02-27'] }),
        ),
        is_transfer: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the transaction should be indicated as a transfer.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.description('A set of comma-separated labels for the transaction.'),
            v.metadata({ examples: ['lunch,mexican'] }),
          ),
        ),
        memo: v.optional(v.pipe(v.string(), v.description('A memo for the transaction.'))),
        needs_review: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the transaction needs to be reviewed or not.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description('A note for the transaction.'),
            v.metadata({ examples: ['I really enjoyed the loaded corn chips'] }),
          ),
        ),
        payee: v.pipe(
          v.string(),
          v.description('The payee/merchant of the transaction.'),
          v.metadata({ examples: ['Tex Otago'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
