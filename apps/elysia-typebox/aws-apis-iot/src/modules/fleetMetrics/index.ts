import { Elysia } from 'elysia'
import {
  FleetMetricArnSchema,
  FleetMetricNameSchema,
  FleetMetricNameAndArnSchema,
  FleetMetricNameAndArnListSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListFleetMetricsResponseSchema,
  NextTokenSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { FleetMetricsModel } from './model'

export const fleetMetrics = new Elysia()
  .model({
    FleetMetricArn: FleetMetricArnSchema,
    FleetMetricName: FleetMetricNameSchema,
    FleetMetricNameAndArn: FleetMetricNameAndArnSchema,
    FleetMetricNameAndArnList: FleetMetricNameAndArnListSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListFleetMetricsResponse: ListFleetMetricsResponseSchema,
    NextToken: NextTokenSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/fleet-metrics', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FleetMetricsModel.ListFleetMetricsQuery,
    headers: FleetMetricsModel.ListFleetMetricsHeaders,
    response: {
      200: 'ListFleetMetricsResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists all your fleet metrics. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListFleetMetrics</a> action.</p>',
      operationId: 'ListFleetMetrics',
    },
  })
