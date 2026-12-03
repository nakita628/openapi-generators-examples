import { Elysia } from 'elysia'
import {
  ChannelGroupingSchema,
  DisjunctiveMatchStatementSchema,
  EventFilterSchema,
  FilterPairSchema,
  ListQueriesResponseSchema,
  ListReportsResponseSchema,
  OptionsSchema,
  ParametersSchema,
  PathFilterSchema,
  PathQueryOptionsSchema,
  PathQueryOptionsFilterSchema,
  QuerySchema,
  QueryMetadataSchema,
  QueryScheduleSchema,
  ReportSchema,
  ReportFailureSchema,
  ReportKeySchema,
  ReportMetadataSchema,
  ReportStatusSchema,
  RuleSchema,
} from '../../components/schemas'
import { QueriesModel } from './model'

export const queries = new Elysia()
  .model({
    ChannelGrouping: ChannelGroupingSchema,
    DisjunctiveMatchStatement: DisjunctiveMatchStatementSchema,
    EventFilter: EventFilterSchema,
    FilterPair: FilterPairSchema,
    ListQueriesResponse: ListQueriesResponseSchema,
    ListReportsResponse: ListReportsResponseSchema,
    Options: OptionsSchema,
    Parameters: ParametersSchema,
    PathFilter: PathFilterSchema,
    PathQueryOptions: PathQueryOptionsSchema,
    PathQueryOptionsFilter: PathQueryOptionsFilterSchema,
    Query: QuerySchema,
    QueryMetadata: QueryMetadataSchema,
    QuerySchedule: QueryScheduleSchema,
    Report: ReportSchema,
    ReportFailure: ReportFailureSchema,
    ReportKey: ReportKeySchema,
    ReportMetadata: ReportMetadataSchema,
    ReportStatus: ReportStatusSchema,
    Rule: RuleSchema,
  })
  .get('/queries', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueriesModel.doubleclickbidmanagerQueriesListqueriesQuery,
    response: { 200: 'ListQueriesResponse' },
    detail: {
      tags: ['queries'],
      description: 'Retrieves stored queries.',
      operationId: 'doubleclickbidmanager.queries.listqueries',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
    },
  })
  .get('/queries/:queryId/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.doubleclickbidmanagerReportsListreportsParams,
    query: QueriesModel.doubleclickbidmanagerReportsListreportsQuery,
    response: { 200: 'ListReportsResponse' },
    detail: {
      tags: ['reports'],
      description: 'Retrieves stored reports.',
      operationId: 'doubleclickbidmanager.reports.listreports',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
    },
  })
