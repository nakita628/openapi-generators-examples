import { Elysia } from 'elysia'
import {
  ArnSchema,
  FilterSchema,
  FilterConditionStringSchema,
  FiltersSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListMonitorsRequestSchema,
  ListMonitorsResponseSchema,
  MaxResultsSchema,
  MonitorSummarySchema,
  MonitorsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListmonitorsModel } from './model'

export const xAmzTargetAmazonforecastListmonitors = new Elysia()
  .model({
    Arn: ArnSchema,
    Filter: FilterSchema,
    FilterConditionString: FilterConditionStringSchema,
    Filters: FiltersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListMonitorsRequest: ListMonitorsRequestSchema,
    ListMonitorsResponse: ListMonitorsResponseSchema,
    MaxResults: MaxResultsSchema,
    MonitorSummary: MonitorSummarySchema,
    Monitors: MonitorsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.ListMonitors', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonforecastListmonitorsModel.ListMonitorsQuery,
    headers: XAmzTargetAmazonforecastListmonitorsModel.ListMonitorsHeaders,
    body: 'ListMonitorsRequest',
    response: {
      200: 'ListMonitorsResponse',
      480: 'InvalidNextTokenException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        "Returns a list of monitors created with the <a>CreateMonitor</a> operation and <a>CreateAutoPredictor</a> operation. For each monitor resource, this operation returns of a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve a complete set of properties of a monitor resource by specify the monitor's ARN in the <a>DescribeMonitor</a> operation.",
      operationId: 'ListMonitors',
    },
  })
