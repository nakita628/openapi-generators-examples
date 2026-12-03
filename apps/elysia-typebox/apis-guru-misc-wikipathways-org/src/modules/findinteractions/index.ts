import { Elysia, t } from 'elysia'
import { FindinteractionsModel } from './model'

export const findinteractions = new Elysia().get('/findInteractions', ({ query }) => { throw new Error('Not implemented') }, {
  query: FindinteractionsModel.getFindInteractionsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Search', 'All functions'],
    description: 'findInteractionsFind interactions defined in WikiPathways pathways.',
    operationId: 'getFindInteractions',
  },
})
