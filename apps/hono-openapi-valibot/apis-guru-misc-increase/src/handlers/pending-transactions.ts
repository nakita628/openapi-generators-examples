import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
          account_id: v.pipe(
            v.string(),
            v.description(
              'Filter pending transactions to those belonging to the specified Account.',
            ),
          ),
          route_id: v.pipe(
            v.string(),
            v.description('Filter pending transactions to those belonging to the specified Route.'),
          ),
          source_id: v.pipe(
            v.string(),
            v.description('Filter pending transactions to those caused by the specified source.'),
          ),
          'status.in': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['pending', 'complete'])),
            ),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        }),
      ),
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
      v.object({
        pending_transaction_id: v.pipe(
          v.string(),
          v.description('The identifier of the Pending Transaction.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
