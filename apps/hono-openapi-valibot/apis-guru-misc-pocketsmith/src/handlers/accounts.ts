import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccountSchema,
  TransactionSchema,
  _400Response,
  _403Response,
  _404Response,
  _422Response,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:id',
    describeRoute({
      description: 'Gets an account by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get account',
      tags: ['Accounts'],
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
    '/accounts/:id',
    describeRoute({
      description: 'Updates and returns an account by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Update account',
      tags: ['Accounts'],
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
          currency_code: v.pipe(
            v.string(),
            v.description('A new currency code for the account.'),
            v.metadata({ examples: ['NZD'] }),
          ),
          is_net_worth: v.pipe(
            v.boolean(),
            v.description('Whether the account is a net worth account.'),
            v.metadata({ examples: [false] }),
          ),
          title: v.pipe(
            v.string(),
            v.description('A new title for the account.'),
            v.metadata({ examples: ['Savings'] }),
          ),
          type: v.pipe(
            v.picklist([
              'bank',
              'credits',
              'cash',
              'loans',
              'mortgage',
              'stocks',
              'vehicle',
              'property',
              'insurance',
              'other_asset',
              'other_liability',
            ]),
            v.description('The type of the account.'),
            v.metadata({ examples: ['bank'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id',
    describeRoute({
      description:
        'Deletes an account and all its data by ID, optionally merge scenarios into another account.',
      responses: {
        '204': { description: 'Success' },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Delete account',
      tags: ['Accounts'],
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
  .get(
    '/accounts/:id/transactions',
    describeRoute({
      description: 'Lists transactions belonging to an account by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TransactionSchema)) } },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List transactions in account',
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
