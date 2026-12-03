import { Elysia } from 'elysia'
import { ConceptRelationSchema } from '../../components/schemas'
import { SearchJsonModel } from './model'

export const searchJson = new Elysia()
  .model({ ConceptRelation: ConceptRelationSchema })
  .get('/search.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchJsonModel.getSearchJsonQuery,
    response: { 200: SearchJsonModel.getSearchJsonResponse200 },
    detail: { tags: [], operationId: 'getSearch.json' },
  })
