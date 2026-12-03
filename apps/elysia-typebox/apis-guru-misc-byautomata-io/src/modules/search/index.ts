import { Elysia, t } from 'elysia'
import { SimilarCompanySearchSchema, SnippetSchema } from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({ SimilarCompanySearch: SimilarCompanySearchSchema, Snippet: SnippetSchema })
  .get('/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchQuery,
    response: {
      200: SearchModel.getSearchResponse200,
      400: t.Void(),
      403: t.Void(),
      501: t.Void(),
    },
    detail: {
      tags: ['search'],
      summary: 'Send search terms to receive the most relevant companies along with text snippets.',
      operationId: 'getSearch',
    },
  })
