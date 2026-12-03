import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListCustomMetricsResponseSchema,
  MetricNameSchema,
  MetricNamesSchema,
  NextTokenSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { CustomMetricsModel } from './model'

export const customMetrics = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListCustomMetricsResponse: ListCustomMetricsResponseSchema,
    MetricName: MetricNameSchema,
    MetricNames: MetricNamesSchema,
    NextToken: NextTokenSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/custom-metrics', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CustomMetricsModel.ListCustomMetricsQuery,
    headers: CustomMetricsModel.ListCustomMetricsHeaders,
    response: {
      200: 'ListCustomMetricsResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p> Lists your Device Defender detect custom metrics. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCustomMetrics</a> action.</p>',
      operationId: 'ListCustomMetrics',
    },
  })
