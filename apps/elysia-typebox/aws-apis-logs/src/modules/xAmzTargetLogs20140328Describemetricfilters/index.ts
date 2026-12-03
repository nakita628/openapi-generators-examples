import { Elysia } from 'elysia'
import {
  DefaultValueSchema,
  DescribeLimitSchema,
  DescribeMetricFiltersRequestSchema,
  DescribeMetricFiltersResponseSchema,
  DimensionsSchema,
  DimensionsValueSchema,
  FilterNameSchema,
  FilterPatternSchema,
  InvalidParameterExceptionSchema,
  LogGroupNameSchema,
  MetricFilterSchema,
  MetricFiltersSchema,
  MetricNameSchema,
  MetricNamespaceSchema,
  MetricTransformationSchema,
  MetricTransformationsSchema,
  MetricValueSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StandardUnitSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DescribemetricfiltersModel } from './model'

export const xAmzTargetLogs20140328Describemetricfilters = new Elysia()
  .model({
    DefaultValue: DefaultValueSchema,
    DescribeLimit: DescribeLimitSchema,
    DescribeMetricFiltersRequest: DescribeMetricFiltersRequestSchema,
    DescribeMetricFiltersResponse: DescribeMetricFiltersResponseSchema,
    Dimensions: DimensionsSchema,
    DimensionsValue: DimensionsValueSchema,
    FilterName: FilterNameSchema,
    FilterPattern: FilterPatternSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    MetricFilter: MetricFilterSchema,
    MetricFilters: MetricFiltersSchema,
    MetricName: MetricNameSchema,
    MetricNamespace: MetricNamespaceSchema,
    MetricTransformation: MetricTransformationSchema,
    MetricTransformations: MetricTransformationsSchema,
    MetricValue: MetricValueSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StandardUnit: StandardUnitSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DescribeMetricFilters', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetLogs20140328DescribemetricfiltersModel.DescribeMetricFiltersQuery,
    headers: XAmzTargetLogs20140328DescribemetricfiltersModel.DescribeMetricFiltersHeaders,
    body: 'DescribeMetricFiltersRequest',
    response: {
      200: 'DescribeMetricFiltersResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Lists the specified metric filters. You can list all of the metric filters or filter the results by log name, prefix, metric name, or metric namespace. The results are ASCII-sorted by filter name.',
      operationId: 'DescribeMetricFilters',
    },
  })
