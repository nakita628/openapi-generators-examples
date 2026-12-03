import { Elysia } from 'elysia'
import {
  EncryptionKeySchema,
  FieldSchema,
  GetQueryResultsRequestSchema,
  GetQueryResultsResponseSchema,
  InvalidParameterExceptionSchema,
  QueryIdSchema,
  QueryResultsSchema,
  QueryStatisticsSchema,
  QueryStatusSchema,
  ResourceNotFoundExceptionSchema,
  ResultFieldSchema,
  ResultRowsSchema,
  ServiceUnavailableExceptionSchema,
  StatsValueSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328GetqueryresultsModel } from './model'

export const xAmzTargetLogs20140328Getqueryresults = new Elysia()
  .model({
    EncryptionKey: EncryptionKeySchema,
    Field: FieldSchema,
    GetQueryResultsRequest: GetQueryResultsRequestSchema,
    GetQueryResultsResponse: GetQueryResultsResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    QueryId: QueryIdSchema,
    QueryResults: QueryResultsSchema,
    QueryStatistics: QueryStatisticsSchema,
    QueryStatus: QueryStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResultField: ResultFieldSchema,
    ResultRows: ResultRowsSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StatsValue: StatsValueSchema,
    Value: ValueSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.GetQueryResults', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328GetqueryresultsModel.GetQueryResultsHeaders,
    body: 'GetQueryResultsRequest',
    response: {
      200: 'GetQueryResultsResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the results from the specified query.</p> <p>Only the fields requested in the query are returned, along with a <code>@ptr</code> field, which is the identifier for the log record. You can use the value of <code>@ptr</code> in a <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_GetLogRecord.html">GetLogRecord</a> operation to get the full log record.</p> <p> <code>GetQueryResults</code> does not start running a query. To run a query, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a>.</p> <p>If the value of the <code>Status</code> field in the output is <code>Running</code>, this operation returns only partial results. If you see a value of <code>Scheduled</code> or <code>Running</code> for the status, you can retry the operation later to see the final results. </p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account to start queries in linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
      operationId: 'GetQueryResults',
    },
  })
