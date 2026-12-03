import { Elysia } from 'elysia'
import { LmModel } from './model'

export const lm = new Elysia().get('/lm/family', ({ query, headers }) => { throw new Error('Not implemented') }, {
  query: LmModel.getFamilyDetailsQuery,
  headers: LmModel.getFamilyDetailsHeaders,
  response: { 200: LmModel.getFamilyDetailsResponse200 },
  detail: {
    tags: ['Language Model Direct Access'],
    summary: 'Get family details',
    description: 'Fetches and outputs metadata for a family from the Tisane language models.',
    operationId: 'getFamilyDetails',
  },
})
