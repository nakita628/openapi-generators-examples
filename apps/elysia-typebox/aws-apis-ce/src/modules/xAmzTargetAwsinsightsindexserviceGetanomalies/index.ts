import { Elysia } from 'elysia'
import {
  AnomaliesSchema,
  AnomalySchema,
  AnomalyDateIntervalSchema,
  AnomalyFeedbackTypeSchema,
  AnomalyScoreSchema,
  GenericDoubleSchema,
  GenericStringSchema,
  GetAnomaliesRequestSchema,
  GetAnomaliesResponseSchema,
  ImpactSchema,
  InvalidNextTokenExceptionSchema,
  LimitExceededExceptionSchema,
  NextPageTokenSchema,
  NullableNonNegativeDoubleSchema,
  NumericOperatorSchema,
  PageSizeSchema,
  RootCauseSchema,
  RootCausesSchema,
  TotalImpactFilterSchema,
  YearMonthDaySchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceGetanomaliesModel } from './model'

export const xAmzTargetAwsinsightsindexserviceGetanomalies = new Elysia()
  .model({
    Anomalies: AnomaliesSchema,
    Anomaly: AnomalySchema,
    AnomalyDateInterval: AnomalyDateIntervalSchema,
    AnomalyFeedbackType: AnomalyFeedbackTypeSchema,
    AnomalyScore: AnomalyScoreSchema,
    GenericDouble: GenericDoubleSchema,
    GenericString: GenericStringSchema,
    GetAnomaliesRequest: GetAnomaliesRequestSchema,
    GetAnomaliesResponse: GetAnomaliesResponseSchema,
    Impact: ImpactSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NextPageToken: NextPageTokenSchema,
    NullableNonNegativeDouble: NullableNonNegativeDoubleSchema,
    NumericOperator: NumericOperatorSchema,
    PageSize: PageSizeSchema,
    RootCause: RootCauseSchema,
    RootCauses: RootCausesSchema,
    TotalImpactFilter: TotalImpactFilterSchema,
    YearMonthDay: YearMonthDaySchema,
  })
  .post('/#X-Amz-Target=AWSInsightsIndexService.GetAnomalies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsinsightsindexserviceGetanomaliesModel.GetAnomaliesHeaders,
    body: 'GetAnomaliesRequest',
    response: {
      200: 'GetAnomaliesResponse',
      480: 'LimitExceededException',
      481: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description:
        "Retrieves all of the cost anomalies detected on your account during the time period that's specified by the <code>DateInterval</code> object. Anomalies are available for up to 90 days.",
      operationId: 'GetAnomalies',
    },
  })
