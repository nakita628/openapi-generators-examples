import { Elysia, t } from 'elysia'
import {
  ChannelGroupingSchema,
  DisjunctiveMatchStatementSchema,
  EventFilterSchema,
  FilterPairSchema,
  OptionsSchema,
  ParametersSchema,
  PathFilterSchema,
  PathQueryOptionsSchema,
  PathQueryOptionsFilterSchema,
  QuerySchema,
  QueryMetadataSchema,
  QueryScheduleSchema,
  RuleSchema,
  RunQueryRequestSchema,
} from '../../components/schemas'
import { QueryModel } from './model'

export const query = new Elysia()
  .model({
    ChannelGrouping: ChannelGroupingSchema,
    DisjunctiveMatchStatement: DisjunctiveMatchStatementSchema,
    EventFilter: EventFilterSchema,
    FilterPair: FilterPairSchema,
    Options: OptionsSchema,
    Parameters: ParametersSchema,
    PathFilter: PathFilterSchema,
    PathQueryOptions: PathQueryOptionsSchema,
    PathQueryOptionsFilter: PathQueryOptionsFilterSchema,
    Query: QuerySchema,
    QueryMetadata: QueryMetadataSchema,
    QuerySchedule: QueryScheduleSchema,
    Rule: RuleSchema,
    RunQueryRequest: RunQueryRequestSchema,
  })
  .post('/query', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: QueryModel.doubleclickbidmanagerQueriesCreatequeryQuery,
    body: 'Query',
    response: { 200: 'Query' },
    detail: {
      tags: ['queries'],
      description: 'Creates a query.',
      operationId: 'doubleclickbidmanager.queries.createquery',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
    },
  })
  .get('/query/:queryId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueryModel.doubleclickbidmanagerQueriesGetqueryParams,
    query: QueryModel.doubleclickbidmanagerQueriesGetqueryQuery,
    response: { 200: 'Query' },
    detail: {
      tags: ['queries'],
      description: 'Retrieves a stored query.',
      operationId: 'doubleclickbidmanager.queries.getquery',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
    },
  })
  .post('/query/:queryId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: QueryModel.doubleclickbidmanagerQueriesRunqueryParams,
    query: QueryModel.doubleclickbidmanagerQueriesRunqueryQuery,
    body: 'RunQueryRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['queries'],
      description: 'Runs a stored query to generate a report.',
      operationId: 'doubleclickbidmanager.queries.runquery',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
    },
  })
  .delete('/query/:queryId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueryModel.doubleclickbidmanagerQueriesDeletequeryParams,
    query: QueryModel.doubleclickbidmanagerQueriesDeletequeryQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['queries'],
      description: 'Deletes a stored query as well as the associated stored reports.',
      operationId: 'doubleclickbidmanager.queries.deletequery',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
    },
  })
