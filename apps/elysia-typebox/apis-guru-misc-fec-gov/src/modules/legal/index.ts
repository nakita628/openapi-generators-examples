import { Elysia } from 'elysia'
import { LegalModel } from './model'

export const legal = new Elysia().get('/legal/search', ({ query }) => { throw new Error('Not implemented') }, {
  query: LegalModel.getLegalSearchQuery,
  response: { default: LegalModel.getLegalSearchResponsedefault },
  detail: {
    tags: ['legal'],
    description:
      '\nSearch legal documents by document type, or across all document types using keywords, parameter values and ranges.\n',
    operationId: 'getLegalSearch',
  },
})
