import { Elysia } from 'elysia'
import { PromotionSchema, ResultSchema, SearchSchema } from '../../components/schemas'
import { CustomsearchModel } from './model'

export const customsearch = new Elysia()
  .model({ Promotion: PromotionSchema, Result: ResultSchema, Search: SearchSchema })
  .get('/customsearch/v1', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomsearchModel.searchCseListQuery,
    response: { 200: 'Search' },
    detail: {
      tags: ['cse'],
      description:
        'Returns metadata about the search performed, metadata about the engine used for the search, and the search results.',
      operationId: 'search.cse.list',
    },
  })
  .get('/customsearch/v1/siterestrict', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomsearchModel.searchCseSiterestrictListQuery,
    response: { 200: 'Search' },
    detail: {
      tags: ['cse'],
      description:
        'Returns metadata about the search performed, metadata about the engine used for the search, and the search results. Uses a small set of url patterns.',
      operationId: 'search.cse.siterestrict.list',
    },
  })
