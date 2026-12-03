import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pendingTransactionsHandler = new Hono()
  .get(
    '/pending_transactions',
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        account_id: z
          .string()
          .meta({
            description: 'Filter pending transactions to those belonging to the specified Account.',
          })
          .exactOptional(),
        route_id: z
          .string()
          .meta({
            description: 'Filter pending transactions to those belonging to the specified Route.',
          })
          .exactOptional(),
        source_id: z
          .string()
          .meta({
            description: 'Filter pending transactions to those caused by the specified source.',
          })
          .exactOptional(),
        'status.in': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['pending', 'complete'])),
          )
          .meta({
            description:
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pending_transactions/:pending_transaction_id',
    sValidator(
      'param',
      z.object({
        pending_transaction_id: z
          .string()
          .meta({ description: 'The identifier of the Pending Transaction.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
