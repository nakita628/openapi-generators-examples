import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AnomalyDetectorDataQualityMetricSchema,
  AnomalyDetectorDataQualityMetricListSchema,
  ArnSchema,
  DataQualityMetricSchema,
  DataQualityMetricDescriptionSchema,
  DataQualityMetricListSchema,
  DataQualityMetricTypeSchema,
  DoubleSchema,
  GetDataQualityMetricsResponseSchema,
  InternalServerExceptionSchema,
  MetricSetDataQualityMetricSchema,
  MetricSetDataQualityMetricListSchema,
  RelatedColumnNameSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GetdataqualitymetricsModel } from './model'

export const getdataqualitymetrics = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AnomalyDetectorDataQualityMetric: AnomalyDetectorDataQualityMetricSchema,
    AnomalyDetectorDataQualityMetricList: AnomalyDetectorDataQualityMetricListSchema,
    Arn: ArnSchema,
    DataQualityMetric: DataQualityMetricSchema,
    DataQualityMetricDescription: DataQualityMetricDescriptionSchema,
    DataQualityMetricList: DataQualityMetricListSchema,
    DataQualityMetricType: DataQualityMetricTypeSchema,
    Double: DoubleSchema,
    GetDataQualityMetricsResponse: GetDataQualityMetricsResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    MetricSetDataQualityMetric: MetricSetDataQualityMetricSchema,
    MetricSetDataQualityMetricList: MetricSetDataQualityMetricListSchema,
    RelatedColumnName: RelatedColumnNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/GetDataQualityMetrics', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetdataqualitymetricsModel.GetDataQualityMetricsHeaders,
    body: GetdataqualitymetricsModel.GetDataQualityMetricsBody,
    response: {
      200: 'GetDataQualityMetricsResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'TooManyRequestsException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Returns details about the requested data quality metrics.',
      operationId: 'GetDataQualityMetrics',
    },
  })
