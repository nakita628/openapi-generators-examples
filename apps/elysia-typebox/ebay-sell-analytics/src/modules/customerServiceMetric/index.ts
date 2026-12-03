import { Elysia, t } from 'elysia'
import {
  BenchmarkMetadataSchema,
  DimensionSchema,
  DimensionMetricSchema,
  DistributionSchema,
  EvaluationCycleSchema,
  GetCustomerServiceMetricResponseSchema,
  MetricSchema,
  MetricBenchmarkSchema,
  MetricDistributionSchema,
} from '../../components/schemas'
import { CustomerServiceMetricModel } from './model'

export const customerServiceMetric = new Elysia()
  .model({
    BenchmarkMetadata: BenchmarkMetadataSchema,
    Dimension: DimensionSchema,
    DimensionMetric: DimensionMetricSchema,
    Distribution: DistributionSchema,
    EvaluationCycle: EvaluationCycleSchema,
    GetCustomerServiceMetricResponse: GetCustomerServiceMetricResponseSchema,
    Metric: MetricSchema,
    MetricBenchmark: MetricBenchmarkSchema,
    MetricDistribution: MetricDistributionSchema,
  })
  .get(
    '/customer_service_metric/:customer_service_metric_type/:evaluation_type',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CustomerServiceMetricModel.getCustomerServiceMetricParams,
      query: CustomerServiceMetricModel.getCustomerServiceMetricQuery,
      response: {
        200: 'GetCustomerServiceMetricResponse',
        400: t.Void(),
        404: t.Void(),
        409: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['customer_service_metric'],
        description:
          "Use this method to retrieve a seller's performance and rating for the customer service metric. Control the response from the getCustomerServiceMetric method using the following path and query parameters: customer_service_metric_type controls the type of customer service transactions evaluated for the metric rating. evaluation_type controls the period you want to review. evaluation_marketplace_id specifies the target marketplace for the evaluation. Currently, metric data is returned for only peer benchmarking. For more detail on the workings of peer benchmarking, see Service metrics policy.",
        operationId: 'getCustomerServiceMetric',
        security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
      },
    },
  )
