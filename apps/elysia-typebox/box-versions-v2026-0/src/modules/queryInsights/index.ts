import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  QueryAncestorReferenceSchema,
  QueryInsightEntrySchema,
  QueryInsightMetricResultSchema,
  QueryInsightsSchema,
  QueryInsightsGroupBySchema,
  QueryInsightsMetricDefinitionSchema,
  QueryInsightsRequestBodySchema,
} from '../../components/schemas'
import { QueryInsightsModel } from './model'

export const queryInsights = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    QueryAncestorReference: QueryAncestorReferenceSchema,
    QueryInsightEntry: QueryInsightEntrySchema,
    QueryInsightMetricResult: QueryInsightMetricResultSchema,
    QueryInsights: QueryInsightsSchema,
    QueryInsightsGroupBy: QueryInsightsGroupBySchema,
    QueryInsightsMetricDefinition: QueryInsightsMetricDefinitionSchema,
    QueryInsightsRequestBody: QueryInsightsRequestBodySchema,
  })
  .post('/query_insights', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QueryInsightsModel.postQueryInsightsV20260Headers,
    body: 'QueryInsightsRequestBody',
    response: {
      200: 'QueryInsights',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      500: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Query'],
      summary: 'Create insights for Box items',
      description:
        'Computes aggregated metrics over Box items matching a query predicate.\nFilters are applied first, followed by optional grouping, after which the\nrequested metrics (such as `sum`, `avg`, `min`, `max`, and `count`) are\ncomputed for each resulting group or over the entire filtered dataset.',
      operationId: 'post_query_insights_v2026.0',
    },
  })
