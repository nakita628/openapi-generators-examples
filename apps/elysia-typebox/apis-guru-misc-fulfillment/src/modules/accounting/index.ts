import { Elysia } from 'elysia'
import { AccountingModel } from './model'

export const accounting = new Elysia().get('/accounting', ({ query }) => { throw new Error('Not implemented') }, {
  query: AccountingModel.getAccountingQuery,
  response: { 200: AccountingModel.getAccountingResponse200 },
  detail: {
    tags: ['Accounting'],
    summary: 'List Order Accounting',
    description: 'Retrieves accounting activity during the queried timespan.',
    operationId: 'get-accounting',
    security: [{ fdcAuth: ['oms'] }],
  },
})
