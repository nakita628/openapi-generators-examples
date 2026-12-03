import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { SearchSuggestModel } from './model'

export const searchSuggest = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/search-suggest', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchSuggestModel.SearchSuggestQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Search'],
      summary: 'Search-suggest',
      description: 'Search-suggest',
      operationId: 'Search-suggest_',
    },
  })
