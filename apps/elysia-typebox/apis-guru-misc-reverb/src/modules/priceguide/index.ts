import { Elysia, t } from 'elysia'
import { PriceguideModel } from './model'

export const priceguide = new Elysia().get(
  '/priceguide/:id/transactions/summary',
  ({ params, query }) => { throw new Error('Not implemented') },
  {
    params: PriceguideModel.getPriceguideByIdTransactionsSummaryParams,
    query: PriceguideModel.getPriceguideByIdTransactionsSummaryQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['priceguide'],
      summary: 'Get a summary of transactions for a given price guide',
      description: 'Get a summary of transactions for a given price guide',
      operationId: 'getPriceguideByIdTransactionsSummary',
    },
  },
)
