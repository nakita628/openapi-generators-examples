import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, PendingTransactionSchema, PendingTransactionListSchema } from '../components'

export const pendingTransactionsHandler = new Hono()
  .get(
    '/pending_transactions',
    describeRoute({
      operationId: 'list_pending_transactions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PendingTransactionListSchema) } },
          description: 'Pending Transaction List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Pending Transactions',
    }),
    validator(
      'query',
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        'account_id?': type('string').describe(
          'Filter pending transactions to those belonging to the specified Account.',
        ),
        'route_id?': type('string').describe(
          'Filter pending transactions to those belonging to the specified Route.',
        ),
        'source_id?': type('string').describe(
          'Filter pending transactions to those caused by the specified source.',
        ),
        'status.in?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pending' | 'complete'").array(),
          )
          .describe(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pending_transactions/:pending_transaction_id',
    describeRoute({
      operationId: 'retrieve_a_pending_transaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PendingTransactionSchema) } },
          description: 'Pending Transaction',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Pending Transaction',
    }),
    validator(
      'param',
      type({
        pending_transaction_id: type('string').describe(
          'The identifier of the Pending Transaction.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
