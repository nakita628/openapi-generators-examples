import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        institution_id: z
          .int()
          .meta({
            description: 'The unique identifier of a new institution for the transaction account.',
            examples: [42],
          })
          .exactOptional(),
        starting_balance: z
          .number()
          .meta({
            description: 'The starting balance amount of the transaction account.',
            examples: [3547.45],
          })
          .exactOptional(),
        starting_balance_date: z
          .string()
          .meta({
            description: 'The starting balance date of the transaction account.',
            examples: ['2015-03-15'],
          })
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(TransactionSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        updated_since: z.string().exactOptional(),
        uncategorised: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z.enum(['debit', 'credit']).exactOptional(),
        needs_review: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        amount: z
          .number()
          .meta({
            description:
              'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
            examples: [11.5],
          }),
        category_id: z
          .int()
          .meta({
            description: 'The unique identifier of a category for the transaction.',
            examples: [42],
          })
          .exactOptional(),
        cheque_number: z
          .string()
          .meta({ description: 'A cheque number for the transaction.' })
          .exactOptional(),
        date: z
          .string()
          .meta({
            description: 'The date when the transaction occurred.',
            examples: ['2018-02-27'],
          }),
        is_transfer: z
          .boolean()
          .meta({
            description: 'Whether the transaction should be indicated as a transfer.',
            examples: [false],
          })
          .exactOptional(),
        labels: z
          .string()
          .meta({
            description: 'A set of comma-separated labels for the transaction.',
            examples: ['lunch,mexican'],
          })
          .exactOptional(),
        memo: z.string().meta({ description: 'A memo for the transaction.' }).exactOptional(),
        needs_review: z
          .boolean()
          .meta({
            description: 'Whether the transaction needs to be reviewed or not.',
            examples: [false],
          })
          .exactOptional(),
        note: z
          .string()
          .meta({
            description: 'A note for the transaction.',
            examples: ['I really enjoyed the loaded corn chips'],
          })
          .exactOptional(),
        payee: z
          .string()
          .meta({ description: 'The payee/merchant of the transaction.', examples: ['Tex Otago'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
