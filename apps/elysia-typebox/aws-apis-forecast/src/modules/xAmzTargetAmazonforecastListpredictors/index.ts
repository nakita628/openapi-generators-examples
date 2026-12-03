import { Elysia } from 'elysia'
import {
  ArnSchema,
  BooleanSchema,
  ErrorMessageSchema,
  FilterSchema,
  FilterConditionStringSchema,
  FiltersSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListPredictorsRequestSchema,
  ListPredictorsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  PredictorSummarySchema,
  PredictorsSchema,
  ReferencePredictorSummarySchema,
  StateSchema,
  StatusSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListpredictorsModel } from './model'

export const xAmzTargetAmazonforecastListpredictors = new Elysia()
  .model({
    Arn: ArnSchema,
    Boolean: BooleanSchema,
    ErrorMessage: ErrorMessageSchema,
    Filter: FilterSchema,
    FilterConditionString: FilterConditionStringSchema,
    Filters: FiltersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListPredictorsRequest: ListPredictorsRequestSchema,
    ListPredictorsResponse: ListPredictorsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    PredictorSummary: PredictorSummarySchema,
    Predictors: PredictorsSchema,
    ReferencePredictorSummary: ReferencePredictorSummarySchema,
    State: StateSchema,
    Status: StatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.ListPredictors', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonforecastListpredictorsModel.ListPredictorsQuery,
    headers: XAmzTargetAmazonforecastListpredictorsModel.ListPredictorsHeaders,
    body: 'ListPredictorsRequest',
    response: {
      200: 'ListPredictorsResponse',
      480: 'InvalidNextTokenException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of predictors created using the <a>CreateAutoPredictor</a> or <a>CreatePredictor</a> operations. For each predictor, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). </p> <p>You can retrieve the complete set of properties by using the ARN with the <a>DescribeAutoPredictor</a> and <a>DescribePredictor</a> operations. You can filter the list using an array of <a>Filter</a> objects.</p>',
      operationId: 'ListPredictors',
    },
  })
