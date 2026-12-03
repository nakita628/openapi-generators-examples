import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  LogGroupNameSchema,
  LogGroupNamesSchema,
  PutQueryDefinitionRequestSchema,
  PutQueryDefinitionResponseSchema,
  QueryDefinitionNameSchema,
  QueryDefinitionStringSchema,
  QueryIdSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328PutquerydefinitionModel } from './model'

export const xAmzTargetLogs20140328Putquerydefinition = new Elysia()
  .model({
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    LogGroupNames: LogGroupNamesSchema,
    PutQueryDefinitionRequest: PutQueryDefinitionRequestSchema,
    PutQueryDefinitionResponse: PutQueryDefinitionResponseSchema,
    QueryDefinitionName: QueryDefinitionNameSchema,
    QueryDefinitionString: QueryDefinitionStringSchema,
    QueryId: QueryIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.PutQueryDefinition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328PutquerydefinitionModel.PutQueryDefinitionHeaders,
    body: 'PutQueryDefinitionRequest',
    response: {
      200: 'PutQueryDefinitionResponse',
      480: 'InvalidParameterException',
      481: 'LimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates or updates a query definition for CloudWatch Logs Insights. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html">Analyzing Log Data with CloudWatch Logs Insights</a>.</p> <p>To update a query definition, specify its <code>queryDefinitionId</code> in your request. The values of <code>name</code>, <code>queryString</code>, and <code>logGroupNames</code> are changed to the values that you specify in your update operation. No current values are retained from the current query definition. For example, imagine updating a current query definition that includes log groups. If you don\'t specify the <code>logGroupNames</code> parameter in your update operation, the query definition changes to contain no log groups.</p> <p>You must have the <code>logs:PutQueryDefinition</code> permission to be able to perform this operation.</p>',
      operationId: 'PutQueryDefinition',
    },
  })
