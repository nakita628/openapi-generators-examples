import { Elysia, t } from 'elysia'
import { ListpathwaysModel } from './model'

export const listpathways = new Elysia().get('/listPathways', ({ query }) => { throw new Error('Not implemented') }, {
  query: ListpathwaysModel.getListPathwaysQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Pathway list', 'All functions'],
    description: 'listPathways',
    operationId: 'getListPathways',
  },
})
