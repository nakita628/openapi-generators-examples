import { Elysia } from 'elysia'
import {
  ArnSchema,
  ErrorMessageSchema,
  FilterSchema,
  FilterConditionStringSchema,
  FiltersSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListWhatIfAnalysesRequestSchema,
  ListWhatIfAnalysesResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
  StringSchema,
  TimestampSchema,
  WhatIfAnalysesSchema,
  WhatIfAnalysisSummarySchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListwhatifanalysesModel } from './model'

export const xAmzTargetAmazonforecastListwhatifanalyses = new Elysia()
  .model({
    Arn: ArnSchema,
    ErrorMessage: ErrorMessageSchema,
    Filter: FilterSchema,
    FilterConditionString: FilterConditionStringSchema,
    Filters: FiltersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListWhatIfAnalysesRequest: ListWhatIfAnalysesRequestSchema,
    ListWhatIfAnalysesResponse: ListWhatIfAnalysesResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    WhatIfAnalyses: WhatIfAnalysesSchema,
    WhatIfAnalysisSummary: WhatIfAnalysisSummarySchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonforecastListwhatifanalysesModel.ListWhatIfAnalysesQuery,
    headers: XAmzTargetAmazonforecastListwhatifanalysesModel.ListWhatIfAnalysesHeaders,
    body: 'ListWhatIfAnalysesRequest',
    response: {
      200: 'ListWhatIfAnalysesResponse',
      480: 'InvalidNextTokenException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of what-if analyses created using the <a>CreateWhatIfAnalysis</a> operation. For each what-if analysis, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the what-if analysis ARN with the <a>DescribeWhatIfAnalysis</a> operation.',
      operationId: 'ListWhatIfAnalyses',
    },
  })
