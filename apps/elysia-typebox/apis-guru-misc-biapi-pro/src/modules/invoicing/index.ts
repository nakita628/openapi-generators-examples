import { Elysia, t } from 'elysia'
import { InvoicingModel } from './model'

export const invoicing = new Elysia().get('/invoicing', ({ query }) => { throw new Error('Not implemented') }, {
  query: InvoicingModel.getInvoicingQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Banks'],
    summary: 'Get invoicing data for a given period (default is the current month).',
    description:
      'You can get all the invoicing data or just specific ones by using the available parameters.<br><br>If no parameters are specified, no invoicing data is returned.<br><br>',
    operationId: 'getInvoicing',
  },
})
