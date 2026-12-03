import { Elysia } from 'elysia'
import {
  ArnSchema,
  GetSolutionMetricsRequestSchema,
  GetSolutionMetricsResponseSchema,
  InvalidInputExceptionSchema,
  MetricValueSchema,
  MetricsSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeGetsolutionmetricsModel } from './model'

export const xAmzTargetAmazonpersonalizeGetsolutionmetrics = new Elysia()
  .model({
    Arn: ArnSchema,
    GetSolutionMetricsRequest: GetSolutionMetricsRequestSchema,
    GetSolutionMetricsResponse: GetSolutionMetricsResponseSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MetricValue: MetricValueSchema,
    Metrics: MetricsSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeGetsolutionmetricsModel.GetSolutionMetricsHeaders,
    body: 'GetSolutionMetricsRequest',
    response: {
      200: 'GetSolutionMetricsResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description: 'Gets the metrics for the specified solution version.',
      operationId: 'GetSolutionMetrics',
    },
  })
