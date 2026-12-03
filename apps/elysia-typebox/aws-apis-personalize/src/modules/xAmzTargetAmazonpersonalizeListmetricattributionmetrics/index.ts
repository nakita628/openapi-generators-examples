import { Elysia } from 'elysia'
import {
  ArnSchema,
  EventTypeSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListMetricAttributionMetricsRequestSchema,
  ListMetricAttributionMetricsResponseSchema,
  MaxResultsSchema,
  MetricAttributeSchema,
  MetricAttributesSchema,
  MetricExpressionSchema,
  MetricNameSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListmetricattributionmetricsModel } from './model'

export const xAmzTargetAmazonpersonalizeListmetricattributionmetrics = new Elysia()
  .model({
    Arn: ArnSchema,
    EventType: EventTypeSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListMetricAttributionMetricsRequest: ListMetricAttributionMetricsRequestSchema,
    ListMetricAttributionMetricsResponse: ListMetricAttributionMetricsResponseSchema,
    MaxResults: MaxResultsSchema,
    MetricAttribute: MetricAttributeSchema,
    MetricAttributes: MetricAttributesSchema,
    MetricExpression: MetricExpressionSchema,
    MetricName: MetricNameSchema,
    NextToken: NextTokenSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonpersonalizeListmetricattributionmetricsModel.ListMetricAttributionMetricsQuery,
      headers:
        XAmzTargetAmazonpersonalizeListmetricattributionmetricsModel.ListMetricAttributionMetricsHeaders,
      body: 'ListMetricAttributionMetricsRequest',
      response: {
        200: 'ListMetricAttributionMetricsResponse',
        480: 'InvalidInputException',
        481: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description: 'Lists the metrics for the metric attribution.',
        operationId: 'ListMetricAttributionMetrics',
      },
    },
  )
