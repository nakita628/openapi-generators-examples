import { Elysia } from 'elysia'
import {
  DatapointSchema,
  DatapointsSchema,
  ForecastDataTypeSchema,
  GetScalingPlanResourceForecastDataRequestSchema,
  GetScalingPlanResourceForecastDataResponseSchema,
  InternalServiceExceptionSchema,
  MetricScaleSchema,
  ScalableDimensionSchema,
  ScalingPlanNameSchema,
  ScalingPlanVersionSchema,
  ServiceNamespaceSchema,
  TimestampTypeSchema,
  ValidationExceptionSchema,
  XmlStringSchema,
} from '../../components/schemas'
import { XAmzTargetAnyscalescalingplannerfrontendserviceGetscalingplanresourceforecastdataModel } from './model'

export const xAmzTargetAnyscalescalingplannerfrontendserviceGetscalingplanresourceforecastdata =
  new Elysia()
    .model({
      Datapoint: DatapointSchema,
      Datapoints: DatapointsSchema,
      ForecastDataType: ForecastDataTypeSchema,
      GetScalingPlanResourceForecastDataRequest: GetScalingPlanResourceForecastDataRequestSchema,
      GetScalingPlanResourceForecastDataResponse: GetScalingPlanResourceForecastDataResponseSchema,
      InternalServiceException: InternalServiceExceptionSchema,
      MetricScale: MetricScaleSchema,
      ScalableDimension: ScalableDimensionSchema,
      ScalingPlanName: ScalingPlanNameSchema,
      ScalingPlanVersion: ScalingPlanVersionSchema,
      ServiceNamespace: ServiceNamespaceSchema,
      TimestampType: TimestampTypeSchema,
      ValidationException: ValidationExceptionSchema,
      XmlString: XmlStringSchema,
    })
    .post(
      '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAnyscalescalingplannerfrontendserviceGetscalingplanresourceforecastdataModel.GetScalingPlanResourceForecastDataHeaders,
        body: 'GetScalingPlanResourceForecastDataRequest',
        response: {
          200: 'GetScalingPlanResourceForecastDataResponse',
          480: 'ValidationException',
          481: 'InternalServiceException',
        },
        detail: {
          tags: [],
          description:
            '<p>Retrieves the forecast data for a scalable resource.</p> <p>Capacity forecasts are represented as predicted values, or data points, that are calculated using historical data points from a specified CloudWatch load metric. Data points are available for up to 56 days. </p>',
          operationId: 'GetScalingPlanResourceForecastData',
        },
      },
    )
