import { Elysia } from 'elysia'
import {
  ArnSchema,
  ExplainabilitiesSchema,
  ExplainabilityConfigSchema,
  ExplainabilitySummarySchema,
  FilterSchema,
  FilterConditionStringSchema,
  FiltersSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListExplainabilitiesRequestSchema,
  ListExplainabilitiesResponseSchema,
  MaxResultsSchema,
  MessageSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
  StringSchema,
  TimePointGranularitySchema,
  TimeSeriesGranularitySchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListexplainabilitiesModel } from './model'

export const xAmzTargetAmazonforecastListexplainabilities = new Elysia()
  .model({
    Arn: ArnSchema,
    Explainabilities: ExplainabilitiesSchema,
    ExplainabilityConfig: ExplainabilityConfigSchema,
    ExplainabilitySummary: ExplainabilitySummarySchema,
    Filter: FilterSchema,
    FilterConditionString: FilterConditionStringSchema,
    Filters: FiltersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListExplainabilitiesRequest: ListExplainabilitiesRequestSchema,
    ListExplainabilitiesResponse: ListExplainabilitiesResponseSchema,
    MaxResults: MaxResultsSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
    String: StringSchema,
    TimePointGranularity: TimePointGranularitySchema,
    TimeSeriesGranularity: TimeSeriesGranularitySchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.ListExplainabilities', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonforecastListexplainabilitiesModel.ListExplainabilitiesQuery,
    headers: XAmzTargetAmazonforecastListexplainabilitiesModel.ListExplainabilitiesHeaders,
    body: 'ListExplainabilitiesRequest',
    response: {
      200: 'ListExplainabilitiesResponse',
      480: 'InvalidNextTokenException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of Explainability resources created using the <a>CreateExplainability</a> operation. This operation returns a summary for each Explainability. You can filter the list using an array of <a>Filter</a> objects.</p> <p>To retrieve the complete set of properties for a particular Explainability resource, use the ARN with the <a>DescribeExplainability</a> operation.</p>',
      operationId: 'ListExplainabilities',
    },
  })
