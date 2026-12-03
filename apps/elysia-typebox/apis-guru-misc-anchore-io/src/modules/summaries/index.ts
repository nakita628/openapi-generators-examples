import { Elysia } from 'elysia'
import {
  AnchoreImageTagSummarySchema,
  AnchoreImageTagSummaryListSchema,
  ApiErrorResponseSchema,
} from '../../components/schemas'
import { SummariesModel } from './model'

export const summaries = new Elysia()
  .model({
    AnchoreImageTagSummary: AnchoreImageTagSummarySchema,
    AnchoreImageTagSummaryList: AnchoreImageTagSummaryListSchema,
    ApiErrorResponse: ApiErrorResponseSchema,
  })
  .get('/summaries/imagetags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SummariesModel.list_imagetagsQuery,
    headers: SummariesModel.list_imagetagsHeaders,
    response: { 200: 'AnchoreImageTagSummaryList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Summaries'],
      summary: 'List all visible image digests and tags',
      description: 'List all image tags visible to the user',
      operationId: 'list_imagetags',
    },
  })
