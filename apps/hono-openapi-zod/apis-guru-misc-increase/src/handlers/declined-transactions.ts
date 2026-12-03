import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DeclinedTransactionSchema,
  DeclinedTransactionListSchema,
  ErrorSchema,
} from '../components'

export const declinedTransactionsHandler = new Hono()
  .get(
    '/declined_transactions',
    describeRoute({
      operationId: 'list_declined_transactions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeclinedTransactionListSchema) } },
          description: 'Declined Transaction List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Declined Transactions',
    }),
    validator(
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
            description: 'Filter Declined Transactions to ones belonging to the specified Account.',
          })
          .exactOptional(),
        'created_at.after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        route_id: z
          .string()
          .meta({
            description: 'Filter Declined Transactions to those belonging to the specified route.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/declined_transactions/:declined_transaction_id',
    describeRoute({
      operationId: 'retrieve_a_declined_transaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeclinedTransactionSchema) } },
          description: 'Declined Transaction',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Declined Transaction',
    }),
    validator(
      'param',
      z.object({
        declined_transaction_id: z
          .string()
          .meta({ description: 'The identifier of the Declined Transaction.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
