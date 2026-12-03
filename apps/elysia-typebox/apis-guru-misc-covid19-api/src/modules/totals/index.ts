import { Elysia } from 'elysia'
import { TotalsModel } from './model'

export const totals = new Elysia().get('/totals', ({ query }) => { throw new Error('Not implemented') }, {
  query: TotalsModel.getLatestTotalsQuery,
  response: { 200: TotalsModel.getLatestTotalsResponse200 },
  detail: {
    tags: ['Totals'],
    summary: 'getLatestTotals',
    description: 'Get latest data for whole world.',
    operationId: 'getLatestTotals',
  },
})
