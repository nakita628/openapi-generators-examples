import { Elysia } from 'elysia'
import {
  EventsLimitSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  LogGroupIdentifierSchema,
  LogGroupIdentifiersSchema,
  LogGroupNameSchema,
  LogGroupNamesSchema,
  MalformedQueryExceptionSchema,
  QueryIdSchema,
  QueryStringSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StartQueryRequestSchema,
  StartQueryResponseSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328StartqueryModel } from './model'

export const xAmzTargetLogs20140328Startquery = new Elysia()
  .model({
    EventsLimit: EventsLimitSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LogGroupIdentifier: LogGroupIdentifierSchema,
    LogGroupIdentifiers: LogGroupIdentifiersSchema,
    LogGroupName: LogGroupNameSchema,
    LogGroupNames: LogGroupNamesSchema,
    MalformedQueryException: MalformedQueryExceptionSchema,
    QueryId: QueryIdSchema,
    QueryString: QueryStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StartQueryRequest: StartQueryRequestSchema,
    StartQueryResponse: StartQueryResponseSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.StartQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328StartqueryModel.StartQueryHeaders,
    body: 'StartQueryRequest',
    response: {
      200: 'StartQueryResponse',
      480: 'MalformedQueryException',
      481: 'InvalidParameterException',
      482: 'LimitExceededException',
      483: 'ResourceNotFoundException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Schedules a query of a log group using CloudWatch Logs Insights. You specify the log group and time range to query and the query string to use.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.</p> <p>After you run a query using <code>StartQuery</code>, the query results are stored by CloudWatch Logs. You can use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_GetQueryResults.html">GetQueryResults</a> to retrieve the results of a query, using the <code>queryId</code> that <code>StartQuery</code> returns. </p> <p>If you have associated a KMS key with the query results in this account, then <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a> uses that key to encrypt the results when it stores them. If no key is associated with query results, the query results are encrypted with the default CloudWatch Logs encryption method.</p> <p>Queries time out after 60 minutes of runtime. If your queries are timing out, reduce the time range being searched or partition your query into a number of queries.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account to start a query in a linked source account. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>. For a cross-account <code>StartQuery</code> operation, the query definition must be defined in the monitoring account.</p> <p>You can have up to 30 concurrent CloudWatch Logs insights queries, including queries that have been added to dashboards. </p>',
      operationId: 'StartQuery',
    },
  })
