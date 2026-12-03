import { Elysia } from 'elysia'
import {
  DescribeQueriesMaxResultsSchema,
  DescribeQueriesRequestSchema,
  DescribeQueriesResponseSchema,
  InvalidParameterExceptionSchema,
  LogGroupNameSchema,
  NextTokenSchema,
  QueryIdSchema,
  QueryInfoSchema,
  QueryInfoListSchema,
  QueryStatusSchema,
  QueryStringSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DescribequeriesModel } from './model'

export const xAmzTargetLogs20140328Describequeries = new Elysia()
  .model({
    DescribeQueriesMaxResults: DescribeQueriesMaxResultsSchema,
    DescribeQueriesRequest: DescribeQueriesRequestSchema,
    DescribeQueriesResponse: DescribeQueriesResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    NextToken: NextTokenSchema,
    QueryId: QueryIdSchema,
    QueryInfo: QueryInfoSchema,
    QueryInfoList: QueryInfoListSchema,
    QueryStatus: QueryStatusSchema,
    QueryString: QueryStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DescribeQueries', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DescribequeriesModel.DescribeQueriesHeaders,
    body: 'DescribeQueriesRequest',
    response: {
      200: 'DescribeQueriesResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of CloudWatch Logs Insights queries that are scheduled, running, or have been run recently in this account. You can request all queries or limit it to queries of a specific log group or queries with a certain status.',
      operationId: 'DescribeQueries',
    },
  })
