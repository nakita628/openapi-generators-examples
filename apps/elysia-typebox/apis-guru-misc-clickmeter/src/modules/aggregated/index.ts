import { Elysia, t } from 'elysia'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  SystemObjectSchema,
} from '../../components/schemas'
import { AggregatedModel } from './model'

export const aggregated = new Elysia()
  .model({
    ApiCoreDtoAggregatedAggregatedResult: ApiCoreDtoAggregatedAggregatedResultSchema,
    ApiCoreDtoAggregatedAggregatedSummaryResult: ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
    ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult:
      ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
    SystemObject: SystemObjectSchema,
  })
  .get('/aggregated', ({ query }) => { throw new Error('Not implemented') }, {
    query: AggregatedModel.Aggregated_GetStatisticsSingleQuery,
    response: { 200: 'ApiCoreDtoAggregatedAggregatedResult', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Aggregated'],
      summary: 'Retrieve statistics about this customer for a timeframe',
      operationId: 'Aggregated_GetStatisticsSingle',
    },
  })
  .get('/aggregated/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AggregatedModel.Aggregated_GetStatisticsListQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Aggregated'],
      summary:
        'Retrieve statistics about this customer for a timeframe grouped by some temporal entity (day/week/month)',
      operationId: 'Aggregated_GetStatisticsList',
    },
  })
  .get('/aggregated/summary/conversions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AggregatedModel.Aggregated_GetConversionsSummaryQuery,
    response: { 200: 'ApiCoreDtoAggregatedAggregatedSummaryResult', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Aggregated'],
      summary:
        'Retrieve statistics about a subset of conversions for a timeframe with conversions data',
      operationId: 'Aggregated_GetConversionsSummary',
    },
  })
  .get('/aggregated/summary/datapoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: AggregatedModel.Aggregated_GetDatapointsSummaryQuery,
    response: { 200: 'ApiCoreDtoAggregatedAggregatedSummaryResult', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Aggregated'],
      summary:
        'Retrieve statistics about a subset of datapoints for a timeframe with datapoints data',
      operationId: 'Aggregated_GetDatapointsSummary',
    },
  })
  .get('/aggregated/summary/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: AggregatedModel.Aggregated_GetGroupsSummaryQuery,
    response: { 200: 'ApiCoreDtoAggregatedAggregatedSummaryResult', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Aggregated'],
      summary: 'Retrieve statistics about a subset of groups for a timeframe with groups data',
      operationId: 'Aggregated_GetGroupsSummary',
    },
  })
