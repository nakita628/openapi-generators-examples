import { Elysia, t } from 'elysia'
import { FindpathwaysbytextModel } from './model'

export const findpathwaysbytext = new Elysia().get('/findPathwaysByText', ({ query }) => { throw new Error('Not implemented') }, {
  query: FindpathwaysbytextModel.getFindPathwaysByTextQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['All functions', 'Search'],
    description: 'findPathwaysByText',
    operationId: 'getFindPathwaysByText',
  },
})
