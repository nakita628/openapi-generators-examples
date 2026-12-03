import { Elysia, t } from 'elysia'
import {
  ArticleSchema,
  ContentProCompanySchema,
  ContentProSnippetsSchema,
} from '../../components/schemas'
import { ContentproSearchModel } from './model'

export const contentproSearch = new Elysia()
  .model({
    Article: ArticleSchema,
    ContentProCompany: ContentProCompanySchema,
    ContentProSnippets: ContentProSnippetsSchema,
  })
  .get('/contentpro-search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContentproSearchModel.getContentproSearchQuery,
    response: {
      200: ContentproSearchModel.getContentproSearchResponse200,
      400: t.Void(),
      403: t.Void(),
      501: t.Void(),
    },
    detail: {
      tags: ['contentpro-search'],
      summary: 'Send search terms to receive the most relevant articles and companies.',
      operationId: 'getContentproSearch',
    },
  })
