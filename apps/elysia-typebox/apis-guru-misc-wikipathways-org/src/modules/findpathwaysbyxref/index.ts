import { Elysia, t } from 'elysia'
import { FindpathwaysbyxrefModel } from './model'

export const findpathwaysbyxref = new Elysia().get('/findPathwaysByXref', ({ query }) => { throw new Error('Not implemented') }, {
  query: FindpathwaysbyxrefModel.getFindPathwaysByXrefQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['All functions', 'Search'],
    description: 'findPathwaysByXref',
    operationId: 'getFindPathwaysByXref',
  },
})
