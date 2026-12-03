import { Elysia } from 'elysia'
import { DocumentInsightSchema, ErrorSchema } from '../../components/schemas'
import { DocumentsInsightsModel } from './model'

export const documentsInsights = new Elysia()
  .model({ DocumentInsight: DocumentInsightSchema, Error: ErrorSchema })
  .post('/documents.insights', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsInsightsModel.documentsInsightsBody,
    response: {
      200: DocumentsInsightsModel.documentsInsightsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsInsightsModel.documentsInsightsResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Retrieve insights for a document',
      description:
        'Retrieve a chronologically sorted array of activity rollups (views, comments, reactions, revisions, editors) for a document. Recent activity is returned as daily rollups, while older activity is aggregated into weekly rollups. Insights must be enabled on the document. Defaults to the last 30 days when no date range is provided.',
      operationId: 'documentsInsights',
    },
  })
