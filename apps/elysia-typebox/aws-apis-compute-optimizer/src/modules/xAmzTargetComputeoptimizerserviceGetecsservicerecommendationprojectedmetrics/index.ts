import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CpuSizeSchema,
  ECSServiceMetricNameSchema,
  ECSServiceProjectedMetricSchema,
  ECSServiceProjectedMetricsSchema,
  ECSServiceRecommendedOptionProjectedMetricSchema,
  ECSServiceRecommendedOptionProjectedMetricsSchema,
  GetECSServiceRecommendationProjectedMetricsRequestSchema,
  GetECSServiceRecommendationProjectedMetricsResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterValueExceptionSchema,
  MemorySizeSchema,
  MetricStatisticSchema,
  MetricValueSchema,
  MetricValuesSchema,
  MissingAuthenticationTokenSchema,
  OptInRequiredExceptionSchema,
  PeriodSchema,
  ResourceNotFoundExceptionSchema,
  ServiceArnSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  TimestampsSchema,
} from '../../components/schemas'
import { XAmzTargetComputeoptimizerserviceGetecsservicerecommendationprojectedmetricsModel } from './model'

export const xAmzTargetComputeoptimizerserviceGetecsservicerecommendationprojectedmetrics =
  new Elysia()
    .model({
      AccessDeniedException: AccessDeniedExceptionSchema,
      CpuSize: CpuSizeSchema,
      ECSServiceMetricName: ECSServiceMetricNameSchema,
      ECSServiceProjectedMetric: ECSServiceProjectedMetricSchema,
      ECSServiceProjectedMetrics: ECSServiceProjectedMetricsSchema,
      ECSServiceRecommendedOptionProjectedMetric: ECSServiceRecommendedOptionProjectedMetricSchema,
      ECSServiceRecommendedOptionProjectedMetrics:
        ECSServiceRecommendedOptionProjectedMetricsSchema,
      GetECSServiceRecommendationProjectedMetricsRequest:
        GetECSServiceRecommendationProjectedMetricsRequestSchema,
      GetECSServiceRecommendationProjectedMetricsResponse:
        GetECSServiceRecommendationProjectedMetricsResponseSchema,
      InternalServerException: InternalServerExceptionSchema,
      InvalidParameterValueException: InvalidParameterValueExceptionSchema,
      MemorySize: MemorySizeSchema,
      MetricStatistic: MetricStatisticSchema,
      MetricValue: MetricValueSchema,
      MetricValues: MetricValuesSchema,
      MissingAuthenticationToken: MissingAuthenticationTokenSchema,
      OptInRequiredException: OptInRequiredExceptionSchema,
      Period: PeriodSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ServiceArn: ServiceArnSchema,
      ServiceUnavailableException: ServiceUnavailableExceptionSchema,
      ThrottlingException: ThrottlingExceptionSchema,
      Timestamp: TimestampSchema,
      Timestamps: TimestampsSchema,
    })
    .post(
      '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComputeoptimizerserviceGetecsservicerecommendationprojectedmetricsModel.GetECSServiceRecommendationProjectedMetricsHeaders,
        body: 'GetECSServiceRecommendationProjectedMetricsRequest',
        response: {
          200: 'GetECSServiceRecommendationProjectedMetricsResponse',
          480: 'OptInRequiredException',
          481: 'InternalServerException',
          482: 'ServiceUnavailableException',
          483: 'AccessDeniedException',
          484: 'InvalidParameterValueException',
          485: 'ResourceNotFoundException',
          486: 'MissingAuthenticationToken',
          487: 'ThrottlingException',
        },
        detail: {
          tags: [],
          description: ' Returns the projected metrics of Amazon ECS service recommendations. ',
          operationId: 'GetECSServiceRecommendationProjectedMetrics',
        },
      },
    )
