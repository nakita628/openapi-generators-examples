import { Elysia, t } from 'elysia'
import { GetcurationtaghistoryModel } from './model'

export const getcurationtaghistory = new Elysia().get('/getCurationTagHistory', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetcurationtaghistoryModel.getGetCurationTagHistoryQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['All functions', 'History', 'Curation tags'],
    description: 'getCurationTagHistory',
    operationId: 'getGetCurationTagHistory',
  },
})
