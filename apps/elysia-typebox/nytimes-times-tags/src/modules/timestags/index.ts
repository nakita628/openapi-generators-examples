import { Elysia } from 'elysia'
import { TimestagsModel } from './model'

export const timestags = new Elysia().get('/timestags', ({ query }) => { throw new Error('Not implemented') }, {
  query: TimestagsModel.getTimestagsQuery,
  response: { 200: TimestagsModel.getTimestagsResponse200 },
  detail: { tags: [], operationId: 'getTimestags' },
})
