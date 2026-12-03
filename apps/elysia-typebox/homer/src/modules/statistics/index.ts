import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  MetaSchema,
  PaginationSchema,
  StatisticDbResponseSchema,
  StatisticMeasurementsResponseSchema,
  StatisticMetricsResponseSchema,
  StatisticQuerySchema,
  StatisticResponseSchema,
  StatisticTagsResponseSchema,
} from '../../components/schemas'
import { StatisticsModel } from './model'

export const statistics = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
    StatisticDbResponse: StatisticDbResponseSchema,
    StatisticMeasurementsResponse: StatisticMeasurementsResponseSchema,
    StatisticMetricsResponse: StatisticMetricsResponseSchema,
    StatisticQuery: StatisticQuerySchema,
    StatisticResponse: StatisticResponseSchema,
    StatisticTagsResponse: StatisticTagsResponseSchema,
  })
  .post('/statistics/query', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StatisticQuery',
    response: {
      200: 'StatisticResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Statistics'],
      summary: 'Statistics query',
      description:
        'Executes a read-only SQL query for Grafana-style statistics panels.\nEach `rawquery` in the request body is validated before execution (same\nrules as `POST /api/v4/query`): allowed statement types include SELECT,\nWITH, SHOW, DESCRIBE, EXPLAIN, PRAGMA; semicolons and DML/DDL are rejected.\n',
      operationId: 'statisticsQuery',
    },
  })
  .get('/statistics/databases', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatisticsModel.statisticsDatabasesListQuery,
    response: {
      200: 'StatisticDbResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Statistics'],
      summary: 'Statistics databases',
      operationId: 'statisticsDatabasesList',
    },
  })
  .get('/statistics/measurements', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatisticsModel.statisticsMeasurementsListQuery,
    response: {
      200: 'StatisticMeasurementsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Statistics'],
      summary: 'Measurements by DB',
      operationId: 'statisticsMeasurementsList',
    },
  })
  .get('/statistics/metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatisticsModel.statisticsMetricsListQuery,
    response: {
      200: 'StatisticMetricsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Statistics'],
      summary: 'Metrics by DB',
      operationId: 'statisticsMetricsList',
    },
  })
  .get('/statistics/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatisticsModel.statisticsTagsListQuery,
    response: {
      200: 'StatisticTagsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Statistics'], summary: 'Tags by DB', operationId: 'statisticsTagsList' },
  })
