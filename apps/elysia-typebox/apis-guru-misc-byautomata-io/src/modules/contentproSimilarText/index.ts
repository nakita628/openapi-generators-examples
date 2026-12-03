import { Elysia, t } from 'elysia'
import {
  ArticleSchema,
  ContentProCompanySchema,
  ContentProSnippetsSchema,
} from '../../components/schemas'
import { ContentproSimilarTextModel } from './model'

export const contentproSimilarText = new Elysia()
  .model({
    Article: ArticleSchema,
    ContentProCompany: ContentProCompanySchema,
    ContentProSnippets: ContentProSnippetsSchema,
  })
  .post('/contentpro-similar-text', ({ body }) => { throw new Error('Not implemented') }, {
    body: ContentproSimilarTextModel.postContentproSimilarTextBody,
    response: {
      200: ContentproSimilarTextModel.postContentproSimilarTextResponse200,
      400: t.Void(),
      403: t.Void(),
      501: t.Void(),
    },
    detail: {
      tags: ['contentpro-similar-text'],
      summary:
        'The /contentpro-similar-text endpoint accepts and arbitrary piece of text and returns similar articles and blogs written by companies.',
      operationId: 'postContentproSimilarText',
    },
  })
