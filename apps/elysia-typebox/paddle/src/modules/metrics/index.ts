import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  CurrencyCodeSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  MetaSchema,
  MetricEntitySchema,
  MetricEntityDefinitionSchema,
  MetricEntityDimensionSchema,
  MetricEntityMeasureSchema,
  MetricEntityTimeDimensionSchema,
  MetricsAggregationSchema,
  MetricsBucketIntervalSchema,
  MetricsExploreDataSchema,
  MetricsExploreDataPointSchema,
  MetricsExploreFieldDimensionSchema,
  MetricsExploreFieldMeasureSchema,
  MetricsExploreFieldsSchema,
  MetricsExploreFilterSchema,
  MetricsExploreMeasureSchema,
  MetricsExploreOrderBySchema,
  MetricsExplorePaginatedMetaSchema,
  MetricsExplorePaginationSchema,
  MetricsExploreRequestSchema,
  MetricsExploreResponseSchema,
  MetricsExploreSeriesSchema,
  MetricsFieldTypeSchema,
  MetricsFilterOperatorSchema,
  MetricsIntervalSchema,
  MetricsSortDirectionSchema,
  MetricsTimeseriesActiveSubscribersSchema,
  MetricsTimeseriesActiveSubscribersDatapointSchema,
  MetricsTimeseriesChargebacksSchema,
  MetricsTimeseriesChargebacksDatapointSchema,
  MetricsTimeseriesCheckoutConversionSchema,
  MetricsTimeseriesCheckoutConversionDatapointSchema,
  MetricsTimeseriesMonthlyRecurringRevenueSchema,
  MetricsTimeseriesMonthlyRecurringRevenueChangeSchema,
  MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema,
  MetricsTimeseriesRefundsSchema,
  MetricsTimeseriesRefundsDatapointSchema,
  MetricsTimeseriesRevenueSchema,
  MetricsTimeseriesRevenueDatapointSchema,
  TimestampSchema,
  UpdatedAtSchema,
} from '../../components/schemas'
import { MetricsModel } from './model'

export const metrics = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    CurrencyCode: CurrencyCodeSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    Meta: MetaSchema,
    MetricEntity: MetricEntitySchema,
    MetricEntityDefinition: MetricEntityDefinitionSchema,
    MetricEntityDimension: MetricEntityDimensionSchema,
    MetricEntityMeasure: MetricEntityMeasureSchema,
    MetricEntityTimeDimension: MetricEntityTimeDimensionSchema,
    MetricsAggregation: MetricsAggregationSchema,
    MetricsBucketInterval: MetricsBucketIntervalSchema,
    MetricsExploreData: MetricsExploreDataSchema,
    MetricsExploreDataPoint: MetricsExploreDataPointSchema,
    MetricsExploreFieldDimension: MetricsExploreFieldDimensionSchema,
    MetricsExploreFieldMeasure: MetricsExploreFieldMeasureSchema,
    MetricsExploreFields: MetricsExploreFieldsSchema,
    MetricsExploreFilter: MetricsExploreFilterSchema,
    MetricsExploreMeasure: MetricsExploreMeasureSchema,
    MetricsExploreOrderBy: MetricsExploreOrderBySchema,
    MetricsExplorePaginatedMeta: MetricsExplorePaginatedMetaSchema,
    MetricsExplorePagination: MetricsExplorePaginationSchema,
    MetricsExploreRequest: MetricsExploreRequestSchema,
    MetricsExploreResponse: MetricsExploreResponseSchema,
    MetricsExploreSeries: MetricsExploreSeriesSchema,
    MetricsFieldType: MetricsFieldTypeSchema,
    MetricsFilterOperator: MetricsFilterOperatorSchema,
    MetricsInterval: MetricsIntervalSchema,
    MetricsSortDirection: MetricsSortDirectionSchema,
    MetricsTimeseriesActiveSubscribers: MetricsTimeseriesActiveSubscribersSchema,
    MetricsTimeseriesActiveSubscribersDatapoint: MetricsTimeseriesActiveSubscribersDatapointSchema,
    MetricsTimeseriesChargebacks: MetricsTimeseriesChargebacksSchema,
    MetricsTimeseriesChargebacksDatapoint: MetricsTimeseriesChargebacksDatapointSchema,
    MetricsTimeseriesCheckoutConversion: MetricsTimeseriesCheckoutConversionSchema,
    MetricsTimeseriesCheckoutConversionDatapoint:
      MetricsTimeseriesCheckoutConversionDatapointSchema,
    MetricsTimeseriesMonthlyRecurringRevenue: MetricsTimeseriesMonthlyRecurringRevenueSchema,
    MetricsTimeseriesMonthlyRecurringRevenueChange:
      MetricsTimeseriesMonthlyRecurringRevenueChangeSchema,
    MetricsTimeseriesMonthlyRecurringRevenueDatapoint:
      MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema,
    MetricsTimeseriesRefunds: MetricsTimeseriesRefundsSchema,
    MetricsTimeseriesRefundsDatapoint: MetricsTimeseriesRefundsDatapointSchema,
    MetricsTimeseriesRevenue: MetricsTimeseriesRevenueSchema,
    MetricsTimeseriesRevenueDatapoint: MetricsTimeseriesRevenueDatapointSchema,
    Timestamp: TimestampSchema,
    UpdatedAt: UpdatedAtSchema,
  })
  .get('/metrics/explore/entities', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.listExploreMetricEntitiesQuery,
    response: { 200: MetricsModel.listExploreMetricEntitiesResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Metrics'],
      summary: 'List Explore metric entities',
      description:
        "Returns a list of queryable Explore metrics and their related metadata, including time dimension, the dimensions you can group by, and measures with their allowed aggregations.\n\n`subscriptions` isn't available in sandbox, where it's treated as `unknown_entity`.\n\nBy default, Paddle returns all metrics that are available. Use the `entity` query parameter to return a single one.\n\nThe response is not paginated.",
      operationId: 'list-explore-metric-entities',
    },
  })
  .post('/metrics/explore', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.runExploreMetricsQueryQuery,
    body: 'MetricsExploreRequest',
    response: { 200: 'MetricsExploreResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Metrics'],
      summary: 'Run an Explore metrics query',
      description:
        'Runs a query against a single Explore metric and returns timeseries data for it.\n\nPass the `entity` you want to query, a date range using `from` and `to`, an `interval`, and one or more `measures`. Include `dimensions` to break results down, `filters` to narrow them, and `order_by` to control which results are returned first.\n\nUse the [list Explore metric entities](https://developer.paddle.com/api-reference/metrics/list-explore-metric-entities) operation to see the dimensions, measures, and filters available for a metric.\n\nResults are broken down into segments, where a segment is one combination of the dimensions you grouped by. `per_page` limits the number of segments returned, not the number of datapoints. A page can hold up to 10,000 datapoints, calculated as `per_page` multiplied by the number of time buckets in your range. Requests over this limit return `too_many_datapoints`.\n\nIf successful, your response includes the query results in `data`, with a self-describing `fields` block and one entry in `series` for each segment.',
      operationId: 'run-explore-metrics-query',
    },
  })
  .get('/metrics/monthly-recurring-revenue', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getMetricsMonthlyRecurringRevenueQuery,
    response: {
      200: MetricsModel.getMetricsMonthlyRecurringRevenueResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get MRR (monthly recurring revenue) metrics',
      description:
        'Returns timeseries data for monthly recurring revenue in a given date range. Trends have a daily granularity.\nCurrent monthly recurring revenue total. Includes new subscriptions, upgrades, downgrades and churn. Does not include one-time payments or deductions for Paddle fees.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      operationId: 'get-metrics-monthly-recurring-revenue',
    },
  })
  .get('/metrics/active-subscribers', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getMetricsActiveSubscribersQuery,
    response: {
      200: MetricsModel.getMetricsActiveSubscribersResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get active subscribers metrics',
      description:
        'Returns timeseries data for active subscriber counts in a given date range. Trends have a daily granularity.\nCurrent number of paying users with active subscriptions (does not include trialling users).\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      operationId: 'get-metrics-active-subscribers',
    },
  })
  .get('/metrics/monthly-recurring-revenue-change', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getMetricsMonthlyRecurringRevenueChangeQuery,
    response: {
      200: MetricsModel.getMetricsMonthlyRecurringRevenueChangeResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get MRR change (monthly recurring revenue change) metrics',
      description:
        'Returns timeseries data for monthly recurring revenue change in a given date range. Trends have a daily granularity.\nMonthly recurring revenue (MRR) change compared to the same time interval last month.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      operationId: 'get-metrics-monthly-recurring-revenue-change',
    },
  })
  .get('/metrics/revenue', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getMetricsRevenueQuery,
    response: { 200: MetricsModel.getMetricsRevenueResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get net revenue metrics',
      description:
        'Returns timeseries data for revenue in a given date range. Trends have a daily granularity.\nNet revenue from completed payments (e.g. single purchase, subscription, B2B invoices) after tax & fees have been deducted, but before adjustments such as refunds or chargebacks.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      operationId: 'get-metrics-revenue',
    },
  })
  .get('/metrics/refunds', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getMetricsRefundsQuery,
    response: { 200: MetricsModel.getMetricsRefundsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get refund metrics',
      description:
        'Returns timeseries data for refunds in a given date range. Trends have a daily granularity.\nThe transaction subtotal (base cost minus discounts excluding taxes and fees) of refunded products returned to the customer. This does not include chargebacks.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      operationId: 'get-metrics-refunds',
    },
  })
  .get('/metrics/chargebacks', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getMetricsChargebacksQuery,
    response: { 200: MetricsModel.getMetricsChargebacksResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get chargeback metrics',
      description:
        'Returns timeseries data for chargebacks in a given date range. Trends have a daily granularity.\nTotal number of chargebacks received for the period. Does not include pre-chargeback alerts or chargeback reversals.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      operationId: 'get-metrics-chargebacks',
    },
  })
  .get('/metrics/checkout-conversion', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getMetricsCheckoutConversionQuery,
    response: {
      200: MetricsModel.getMetricsCheckoutConversionResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get checkout conversion metrics',
      description:
        'Returns timeseries data for checkout conversion in a given date range. Trends have a daily granularity.\nThe conversion rate for checkouts in the period. A checkout is considered converted when a payment is successfully completed.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      operationId: 'get-metrics-checkout-conversion',
    },
  })
