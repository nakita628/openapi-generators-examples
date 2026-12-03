import { Elysia } from 'elysia'
import {
  DescribeQueryDefinitionsRequestSchema,
  DescribeQueryDefinitionsResponseSchema,
  InvalidParameterExceptionSchema,
  LogGroupNameSchema,
  LogGroupNamesSchema,
  NextTokenSchema,
  QueryDefinitionSchema,
  QueryDefinitionListSchema,
  QueryDefinitionNameSchema,
  QueryDefinitionStringSchema,
  QueryIdSchema,
  QueryListMaxResultsSchema,
  ServiceUnavailableExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DescribequerydefinitionsModel } from './model'

export const xAmzTargetLogs20140328Describequerydefinitions = new Elysia()
  .model({
    DescribeQueryDefinitionsRequest: DescribeQueryDefinitionsRequestSchema,
    DescribeQueryDefinitionsResponse: DescribeQueryDefinitionsResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    LogGroupNames: LogGroupNamesSchema,
    NextToken: NextTokenSchema,
    QueryDefinition: QueryDefinitionSchema,
    QueryDefinitionList: QueryDefinitionListSchema,
    QueryDefinitionName: QueryDefinitionNameSchema,
    QueryDefinitionString: QueryDefinitionStringSchema,
    QueryId: QueryIdSchema,
    QueryListMaxResults: QueryListMaxResultsSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DescribequerydefinitionsModel.DescribeQueryDefinitionsHeaders,
    body: 'DescribeQueryDefinitionsRequest',
    response: {
      200: 'DescribeQueryDefinitionsResponse',
      480: 'InvalidParameterException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>This operation returns a paginated list of your saved CloudWatch Logs Insights query definitions.</p> <p>You can use the <code>queryDefinitionNamePrefix</code> parameter to limit the results to only the query definitions that have names that start with a certain string.</p>',
      operationId: 'DescribeQueryDefinitions',
    },
  })
