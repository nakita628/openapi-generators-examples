import { Elysia, t } from 'elysia'
import {
  DefaultValueSchema,
  DimensionsSchema,
  DimensionsValueSchema,
  FilterNameSchema,
  FilterPatternSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  LogGroupNameSchema,
  MetricNameSchema,
  MetricNamespaceSchema,
  MetricTransformationSchema,
  MetricTransformationsSchema,
  MetricValueSchema,
  OperationAbortedExceptionSchema,
  PutMetricFilterRequestSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StandardUnitSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328PutmetricfilterModel } from './model'

export const xAmzTargetLogs20140328Putmetricfilter = new Elysia()
  .model({
    DefaultValue: DefaultValueSchema,
    Dimensions: DimensionsSchema,
    DimensionsValue: DimensionsValueSchema,
    FilterName: FilterNameSchema,
    FilterPattern: FilterPatternSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    MetricName: MetricNameSchema,
    MetricNamespace: MetricNamespaceSchema,
    MetricTransformation: MetricTransformationSchema,
    MetricTransformations: MetricTransformationsSchema,
    MetricValue: MetricValueSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    PutMetricFilterRequest: PutMetricFilterRequestSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StandardUnit: StandardUnitSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.PutMetricFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328PutmetricfilterModel.PutMetricFilterHeaders,
    body: 'PutMetricFilterRequest',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'OperationAbortedException',
      483: 'LimitExceededException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates or updates a metric filter and associates it with the specified log group. With metric filters, you can configure rules to extract metric data from log events ingested through <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutLogEvents.html">PutLogEvents</a>.</p> <p>The maximum number of metric filters that can be associated with a log group is 100.</p> <p>When you create a metric filter, you can also optionally assign a unit and dimensions to the metric that is created.</p> <important> <p>Metrics extracted from log events are charged as custom metrics. To prevent unexpected high charges, do not specify high-cardinality fields such as <code>IPAddress</code> or <code>requestID</code> as dimensions. Each different value found for a dimension is treated as a separate metric and accrues charges as a separate custom metric. </p> <p>CloudWatch Logs disables a metric filter if it generates 1,000 different name/value pairs for your specified dimensions within a certain amount of time. This helps to prevent accidental high charges.</p> <p>You can also set up a billing alarm to alert you if your charges are higher than expected. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html"> Creating a Billing Alarm to Monitor Your Estimated Amazon Web Services Charges</a>. </p> </important>',
      operationId: 'PutMetricFilter',
    },
  })
