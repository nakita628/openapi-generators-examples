import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  MetaSchema,
  ErrorResponseSchema,
  MetricEntitySchema,
  MetricEntityDefinitionSchema,
  MetricsExploreCursorSchema,
  MetricsExploreResponseSchema,
  MetricsExploreRequestSchema,
  MetricsTimeseriesMonthlyRecurringRevenueSchema,
  MetricsTimeseriesActiveSubscribersSchema,
  MetricsTimeseriesMonthlyRecurringRevenueChangeSchema,
  MetricsTimeseriesRevenueSchema,
  MetricsTimeseriesRefundsSchema,
  MetricsTimeseriesChargebacksSchema,
  MetricsTimeseriesCheckoutConversionSchema,
} from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/explore/entities',
    describeRoute({
      operationId: 'list-explore-metric-entities',
      summary: 'List Explore metric entities',
      description:
        "Returns a list of queryable Explore metrics and their related metadata, including time dimension, the dimensions you can group by, and measures with their allowed aggregations.\n\n`subscriptions` isn't available in sandbox, where it's treated as `unknown_entity`.\n\nBy default, Paddle returns all metrics that are available. Use the `entity` query parameter to return a single one.\n\nThe response is not paginated.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(MetricEntityDefinitionSchema),
                    meta: MetaSchema,
                  }),
                ),
              ),
              examples: {
                'List Explore metric entities (200)': {
                  summary: 'List Explore metric entities (200)',
                  value: {
                    data: [
                      {
                        entity: 'adjustments.chargebacks',
                        time_dimension: {
                          intervals: ['day', 'week', 'month'],
                          max_lookback_days: 1096,
                        },
                        dimensions: [
                          {
                            name: 'product',
                            type: 'string',
                            filter_ops: ['in'],
                            multi_valued: true,
                          },
                          { name: 'country', type: 'string', filter_ops: ['in'] },
                          {
                            name: 'billing_cycle',
                            type: 'string',
                            filter_ops: ['in'],
                            multi_valued: true,
                          },
                        ],
                        measures: [
                          { name: 'id', type: 'string', aggs: ['count', 'count_distinct'] },
                        ],
                      },
                      {
                        entity: 'adjustments.refunds',
                        time_dimension: {
                          intervals: ['day', 'week', 'month'],
                          max_lookback_days: 1096,
                        },
                        dimensions: [
                          { name: 'product', type: 'string', filter_ops: ['in'] },
                          { name: 'country', type: 'string', filter_ops: ['in'] },
                          { name: 'billing_cycle', type: 'string', filter_ops: ['in'] },
                        ],
                        measures: [
                          { name: 'amount', type: 'currency', aggs: ['sum'] },
                          { name: 'id', type: 'string', aggs: ['count', 'count_distinct'] },
                          { name: 'txn_id', type: 'string', aggs: ['count', 'count_distinct'] },
                        ],
                      },
                      {
                        entity: 'checkouts',
                        time_dimension: {
                          intervals: ['day', 'week', 'month'],
                          max_lookback_days: 1096,
                        },
                        dimensions: [
                          {
                            name: 'product',
                            type: 'string',
                            filter_ops: ['in'],
                            multi_valued: true,
                          },
                          { name: 'country', type: 'string', filter_ops: ['in'] },
                          {
                            name: 'billing_cycle',
                            type: 'string',
                            filter_ops: ['in'],
                            multi_valued: true,
                          },
                        ],
                        measures: [
                          { name: 'id', type: 'string', aggs: ['count', 'count_distinct'] },
                          { name: 'completed_checkouts', type: 'integer', aggs: null },
                          { name: 'checkout_conversion', type: 'decimal', aggs: null },
                        ],
                      },
                      {
                        entity: 'subscriptions',
                        time_dimension: { intervals: ['month'], max_lookback_days: 1096 },
                        dimensions: [
                          { name: 'product', type: 'string', filter_ops: ['in'] },
                          { name: 'country', type: 'string', filter_ops: ['in'] },
                          { name: 'billing_cycle', type: 'string', filter_ops: ['in'] },
                          { name: 'subscription_activity', type: 'string', filter_ops: ['in'] },
                        ],
                        measures: [
                          { name: 'mrr', type: 'currency', aggs: null },
                          { name: 'mrr_growth', type: 'currency', aggs: null },
                        ],
                      },
                      {
                        entity: 'transactions.completed',
                        time_dimension: {
                          intervals: ['day', 'week', 'month'],
                          max_lookback_days: 1096,
                        },
                        dimensions: [
                          { name: 'product', type: 'string', filter_ops: ['in'] },
                          { name: 'country', type: 'string', filter_ops: ['in'] },
                          { name: 'billing_cycle', type: 'string', filter_ops: ['in'] },
                        ],
                        measures: [
                          { name: 'gross_revenue', type: 'currency', aggs: ['sum'] },
                          { name: 'id', type: 'string', aggs: ['count', 'count_distinct'] },
                        ],
                      },
                    ],
                    meta: { request_id: 'ecd52aa1-a73c-43df-af3b-e87edec3b435' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Metrics'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/metrics/list-explore-metric-entities',
        description: 'List Explore metric entities',
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ entity: Schema.optionalKey(MetricEntitySchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metrics/explore',
    describeRoute({
      operationId: 'run-explore-metrics-query',
      summary: 'Run an Explore metrics query',
      description:
        'Runs a query against a single Explore metric and returns timeseries data for it.\n\nPass the `entity` you want to query, a date range using `from` and `to`, an `interval`, and one or more `measures`. Include `dimensions` to break results down, `filters` to narrow them, and `order_by` to control which results are returned first.\n\nUse the [list Explore metric entities](https://developer.paddle.com/api-reference/metrics/list-explore-metric-entities) operation to see the dimensions, measures, and filters available for a metric.\n\nResults are broken down into segments, where a segment is one combination of the dimensions you grouped by. `per_page` limits the number of segments returned, not the number of datapoints. A page can hold up to 10,000 datapoints, calculated as `per_page` multiplied by the number of time buckets in your range. Requests over this limit return `too_many_datapoints`.\n\nIf successful, your response includes the query results in `data`, with a self-describing `fields` block and one entry in `series` for each segment.',
      responses: {
        '200': {
          description:
            'A successful Explore query response: the result set plus pagination metadata.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetricsExploreResponseSchema)),
              examples: {
                'Run an Explore metrics query (200)': {
                  summary: 'Run an Explore metrics query (200)',
                  value: {
                    data: {
                      entity: 'transactions.completed',
                      interval: 'month',
                      currency_code: 'USD',
                      starts_at: '2026-05-01T00:00:00Z',
                      ends_at: '2026-08-01T00:00:00Z',
                      updated_at: '2026-08-01T06:00:00Z',
                      fields: {
                        dimensions: [{ name: 'product', type: 'string' }],
                        measures: [
                          {
                            name: 'sum_gross_revenue',
                            type: 'currency',
                            field: 'gross_revenue',
                            agg: 'sum',
                          },
                        ],
                      },
                      series: [
                        {
                          dimensions: { product: 'pro_01h1vjfevh5etwq3rb416a23h2' },
                          timeseries: [
                            { timestamp: '2026-05-01', measures: { sum_gross_revenue: '410500' } },
                            { timestamp: '2026-06-01', measures: { sum_gross_revenue: '455200' } },
                            { timestamp: '2026-07-01', measures: { sum_gross_revenue: '482000' } },
                          ],
                        },
                        {
                          dimensions: { product: 'pro_01gsz4t5hdjse780zja8vvr7jg' },
                          timeseries: [
                            { timestamp: '2026-05-01', measures: { sum_gross_revenue: '298400' } },
                            { timestamp: '2026-06-01', measures: { sum_gross_revenue: '301250' } },
                            { timestamp: '2026-07-01', measures: { sum_gross_revenue: '355900' } },
                          ],
                        },
                      ],
                    },
                    meta: {
                      request_id: 'b93d9c94-c28f-4e5d-af2e-044854d7afe8',
                      pagination: {
                        per_page: 5,
                        next: 'https://api.paddle.com/metrics/explore?after=eyJ2IjoxLCJxaWQiOiIwMWpuOHg0azJwN3E5ciIsIm9mZiI6NSwicWgiOiJzaGEyNTY6OWYyYzRkMWUiLCJleHAiOjE3ODU1Njc2MDB9',
                        has_more: true,
                        estimated_total: 42,
                      },
                    },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Metrics'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/metrics/run-explore-metrics-query',
        description: 'Run an Explore metrics query',
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ after: Schema.optionalKey(MetricsExploreCursorSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MetricsExploreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/monthly-recurring-revenue',
    describeRoute({
      operationId: 'get-metrics-monthly-recurring-revenue',
      summary: 'Get MRR (monthly recurring revenue) metrics',
      description:
        'Returns timeseries data for monthly recurring revenue in a given date range. Trends have a daily granularity.\nCurrent monthly recurring revenue total. Includes new subscriptions, upgrades, downgrades and churn. Does not include one-time payments or deductions for Paddle fees.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: MetricsTimeseriesMonthlyRecurringRevenueSchema,
                    meta: MetaSchema,
                  }),
                ),
              ),
              examples: {
                'Get monthly recurring revenue (200)': {
                  summary: 'Get monthly recurring revenue (200)',
                  value: {
                    data: {
                      timeseries: [
                        { timestamp: '2025-09-01T00:00:00Z', amount: '1286023068' },
                        { timestamp: '2025-09-02T00:00:00Z', amount: '1345678901' },
                        { timestamp: '2025-09-03T00:00:00Z', amount: '1398765432' },
                        { timestamp: '2025-09-04T00:00:00Z', amount: '1420987654' },
                      ],
                      starts_at: '2025-09-01T00:00:00Z',
                      ends_at: '2025-09-05T00:00:00Z',
                      interval: 'day',
                      currency_code: 'USD',
                      updated_at: '2025-09-04T20:30:00Z',
                    },
                    meta: { request_id: 'b93d9c94-c28f-4e5d-af2e-044854d7afe8' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/active-subscribers',
    describeRoute({
      operationId: 'get-metrics-active-subscribers',
      summary: 'Get active subscribers metrics',
      description:
        'Returns timeseries data for active subscriber counts in a given date range. Trends have a daily granularity.\nCurrent number of paying users with active subscriptions (does not include trialling users).\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: MetricsTimeseriesActiveSubscribersSchema,
                    meta: MetaSchema,
                  }),
                ),
              ),
              examples: {
                'Get active subscribers (200)': {
                  summary: 'Get active subscribers (200)',
                  value: {
                    data: {
                      timeseries: [
                        { timestamp: '2025-09-01T00:00:00Z', count: 1250 },
                        { timestamp: '2025-09-02T00:00:00Z', count: 1267 },
                        { timestamp: '2025-09-03T00:00:00Z', count: 1284 },
                        { timestamp: '2025-09-04T00:00:00Z', count: 1291 },
                      ],
                      starts_at: '2025-09-01T00:00:00Z',
                      ends_at: '2025-09-05T00:00:00Z',
                      interval: 'day',
                      updated_at: '2025-09-04T20:30:00Z',
                    },
                    meta: { request_id: 'b93d9c94-c28f-4e5d-af2e-044854d7afe8' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/monthly-recurring-revenue-change',
    describeRoute({
      operationId: 'get-metrics-monthly-recurring-revenue-change',
      summary: 'Get MRR change (monthly recurring revenue change) metrics',
      description:
        'Returns timeseries data for monthly recurring revenue change in a given date range. Trends have a daily granularity.\nMonthly recurring revenue (MRR) change compared to the same time interval last month.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: MetricsTimeseriesMonthlyRecurringRevenueChangeSchema,
                    meta: MetaSchema,
                  }),
                ),
              ),
              examples: {
                'Get monthly recurring revenue change (200)': {
                  summary: 'Get monthly recurring revenue change (200)',
                  value: {
                    data: {
                      timeseries: [
                        { timestamp: '2025-09-01T00:00:00Z', amount: '125000' },
                        { timestamp: '2025-09-02T00:00:00Z', amount: '-75000' },
                        { timestamp: '2025-09-03T00:00:00Z', amount: '200000' },
                        { timestamp: '2025-09-04T00:00:00Z', amount: '50000' },
                      ],
                      starts_at: '2025-09-01T00:00:00Z',
                      ends_at: '2025-09-05T00:00:00Z',
                      interval: 'day',
                      currency_code: 'USD',
                      updated_at: '2025-09-04T20:30:00Z',
                    },
                    meta: { request_id: 'b93d9c94-c28f-4e5d-af2e-044854d7afe8' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/revenue',
    describeRoute({
      operationId: 'get-metrics-revenue',
      summary: 'Get net revenue metrics',
      description:
        'Returns timeseries data for revenue in a given date range. Trends have a daily granularity.\nNet revenue from completed payments (e.g. single purchase, subscription, B2B invoices) after tax & fees have been deducted, but before adjustments such as refunds or chargebacks.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: MetricsTimeseriesRevenueSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get revenue metrics (200)': {
                  summary: 'Get revenue metrics (200)',
                  value: {
                    data: {
                      timeseries: [
                        { timestamp: '2025-09-01T00:00:00Z', amount: '1286023068', count: 100 },
                        { timestamp: '2025-09-02T00:00:00Z', amount: '1345678901', count: 100 },
                        { timestamp: '2025-09-03T00:00:00Z', amount: '1398765432', count: 100 },
                        { timestamp: '2025-09-04T00:00:00Z', amount: '1420987654', count: 100 },
                      ],
                      starts_at: '2025-09-01T00:00:00Z',
                      ends_at: '2025-09-05T00:00:00Z',
                      interval: 'day',
                      currency_code: 'USD',
                      updated_at: '2025-09-04T20:30:00Z',
                    },
                    meta: { request_id: 'b93d9c94-c28f-4e5d-af2e-044854d7afe8' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/refunds',
    describeRoute({
      operationId: 'get-metrics-refunds',
      summary: 'Get refund metrics',
      description:
        'Returns timeseries data for refunds in a given date range. Trends have a daily granularity.\nThe transaction subtotal (base cost minus discounts excluding taxes and fees) of refunded products returned to the customer. This does not include chargebacks.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: MetricsTimeseriesRefundsSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get refunds metrics (200)': {
                  summary: 'Get refunds metrics (200)',
                  value: {
                    data: {
                      timeseries: [
                        { timestamp: '2025-09-01T00:00:00Z', amount: '10000' },
                        { timestamp: '2025-09-02T00:00:00Z', amount: '0' },
                        { timestamp: '2025-09-03T00:00:00Z', amount: '0' },
                        { timestamp: '2025-09-04T00:00:00Z', amount: '0' },
                      ],
                      starts_at: '2025-09-01T00:00:00Z',
                      ends_at: '2025-09-05T00:00:00Z',
                      interval: 'day',
                      currency_code: 'USD',
                      updated_at: '2025-09-04T20:30:00Z',
                    },
                    meta: { request_id: 'b93d9c94-c28f-4e5d-af2e-044854d7afe8' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/chargebacks',
    describeRoute({
      operationId: 'get-metrics-chargebacks',
      summary: 'Get chargeback metrics',
      description:
        'Returns timeseries data for chargebacks in a given date range. Trends have a daily granularity.\nTotal number of chargebacks received for the period. Does not include pre-chargeback alerts or chargeback reversals.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: MetricsTimeseriesChargebacksSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get chargebacks metrics (200)': {
                  summary: 'Get chargebacks metrics (200)',
                  value: {
                    data: {
                      timeseries: [
                        { timestamp: '2025-09-01T00:00:00Z', count: 1 },
                        { timestamp: '2025-09-02T00:00:00Z', count: 2 },
                        { timestamp: '2025-09-03T00:00:00Z', count: 0 },
                        { timestamp: '2025-09-04T00:00:00Z', count: 1 },
                      ],
                      starts_at: '2025-09-01T00:00:00Z',
                      ends_at: '2025-09-05T00:00:00Z',
                      interval: 'day',
                      updated_at: '2026-03-03T06:30:32.811Z',
                    },
                    meta: { request_id: 'b93d9c94-c28f-4e5d-af2e-044854d7afe8' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/checkout-conversion',
    describeRoute({
      operationId: 'get-metrics-checkout-conversion',
      summary: 'Get checkout conversion metrics',
      description:
        'Returns timeseries data for checkout conversion in a given date range. Trends have a daily granularity.\nThe conversion rate for checkouts in the period. A checkout is considered converted when a payment is successfully completed.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: MetricsTimeseriesCheckoutConversionSchema,
                    meta: MetaSchema,
                  }),
                ),
              ),
              examples: {
                'Get checkout conversion metrics (200)': {
                  summary: 'Get checkout conversion metrics (200)',
                  value: {
                    data: {
                      timeseries: [
                        {
                          timestamp: '2025-09-01T00:00:00Z',
                          count: 151,
                          completed_count: 5,
                          rate: '0.033113',
                        },
                        {
                          timestamp: '2025-09-02T00:00:00Z',
                          count: 66,
                          completed_count: 11,
                          rate: '0.166667',
                        },
                        {
                          timestamp: '2025-09-03T00:00:00Z',
                          count: 139,
                          completed_count: 12,
                          rate: '0.086331',
                        },
                        {
                          timestamp: '2025-09-04T00:00:00Z',
                          count: 210,
                          completed_count: 28,
                          rate: '0.133333',
                        },
                      ],
                      starts_at: '2025-09-01T00:00:00Z',
                      ends_at: '2025-09-05T00:00:00Z',
                      interval: 'day',
                      updated_at: '2025-09-04T20:30:00Z',
                    },
                    meta: { request_id: 'b93d9c94-c28f-4e5d-af2e-044854d7afe8' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
