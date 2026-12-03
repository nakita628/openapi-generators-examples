import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorWithIdSchema,
  AnalyticsSpendingSearchRequestSchema,
  AnalyticsSpendingBreakdownSearchRequestSchema,
  AnalyticsIncomeSearchRequestSchema,
  AnalyticsIncomeBreakdownSearchRequestSchema,
  AnalyticsCashflowSearchRequestSchema,
  AnalyticsTotalWealthSearchRequestSchema,
  AnalyticsTotalWealthBreakdownSearchRequestSchema,
  AnalyticsSpendingSearchResponseSchema,
  AnalyticsIncomeSearchResponseSchema,
  AnalyticsTotalWealthSearchResponseSchema,
  AnalyticsCashflowResponseSchema,
  AnalyticsSpendingBreakdownResponseSchema,
  AnalyticsIncomeBreakdownResponseSchema,
  AnalyticsTotalWealthBreakdownResponseSchema,
  UnauthorizedResponse,
  AnalyticsBadRequestResponse,
  ForbiddenAnalyticsResponse,
  AnalyticsNotEnabledResponse,
  AnalyticsRateLimitedResponse,
} from '../components'

export const analyticsHandler = new Hono()
  .post(
    '/analytics/spending/search',
    describeRoute({
      summary: 'Search spending reports',
      operationId: 'searchSpending',
      description:
        'Get business spending as a time series over the requested period.\n\nThe results can be filtered. See the request body for the full list of filters.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Analytics'],
      responses: {
        '200': {
          description: 'Spending report for the requested period',
          headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsSpendingSearchResponseSchema)),
              examples: {
                monthly: {
                  summary: 'Monthly spending for 2025',
                  value: {
                    total: { amount: '4336.02', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2025-01-01',
                        to: '2025-02-01',
                        total: { amount: '525.63', currency: 'GBP' },
                      },
                      {
                        from: '2025-02-01',
                        to: '2025-03-01',
                        total: { amount: '1799.62', currency: 'GBP' },
                      },
                      {
                        from: '2025-03-01',
                        to: '2025-04-01',
                        total: { amount: '137.11', currency: 'GBP' },
                      },
                      {
                        from: '2025-04-01',
                        to: '2025-05-01',
                        total: { amount: '754.78', currency: 'GBP' },
                      },
                      {
                        from: '2025-05-01',
                        to: '2025-06-01',
                        total: { amount: '346.35', currency: 'GBP' },
                      },
                      {
                        from: '2025-06-01',
                        to: '2025-07-01',
                        total: { amount: '37.85', currency: 'GBP' },
                      },
                      {
                        from: '2025-07-01',
                        to: '2025-08-01',
                        total: { amount: '15.83', currency: 'GBP' },
                      },
                      {
                        from: '2025-08-01',
                        to: '2025-09-01',
                        total: { amount: '89.90', currency: 'GBP' },
                      },
                      {
                        from: '2025-09-01',
                        to: '2025-10-01',
                        total: { amount: '240.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-01',
                        to: '2025-11-01',
                        total: { amount: '74.25', currency: 'GBP' },
                      },
                      {
                        from: '2025-11-01',
                        to: '2025-12-01',
                        total: { amount: '193.40', currency: 'GBP' },
                      },
                      {
                        from: '2025-12-01',
                        to: '2026-01-01',
                        total: { amount: '121.30', currency: 'GBP' },
                      },
                    ],
                  },
                },
                filtered: {
                  summary: 'Monthly spending for 2025, filtered',
                  value: {
                    total: { amount: '1557.00', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2025-01-01',
                        to: '2025-02-01',
                        total: { amount: '210.50', currency: 'GBP' },
                      },
                      {
                        from: '2025-02-01',
                        to: '2025-03-01',
                        total: { amount: '180.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-03-01',
                        to: '2025-04-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-04-01',
                        to: '2025-05-01',
                        total: { amount: '340.25', currency: 'GBP' },
                      },
                      {
                        from: '2025-05-01',
                        to: '2025-06-01',
                        total: { amount: '95.75', currency: 'GBP' },
                      },
                      {
                        from: '2025-06-01',
                        to: '2025-07-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-07-01',
                        to: '2025-08-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-08-01',
                        to: '2025-09-01',
                        total: { amount: '260.40', currency: 'GBP' },
                      },
                      {
                        from: '2025-09-01',
                        to: '2025-10-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-01',
                        to: '2025-11-01',
                        total: { amount: '320.10', currency: 'GBP' },
                      },
                      {
                        from: '2025-11-01',
                        to: '2025-12-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-12-01',
                        to: '2026-01-01',
                        total: { amount: '150.00', currency: 'GBP' },
                      },
                    ],
                  },
                },
                daily: {
                  summary: 'Daily spending for the first week of October',
                  value: {
                    total: { amount: '67.70', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2025-10-01',
                        to: '2025-10-02',
                        total: { amount: '8.40', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-02',
                        to: '2025-10-03',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-03',
                        to: '2025-10-04',
                        total: { amount: '19.65', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-04',
                        to: '2025-10-05',
                        total: { amount: '6.20', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-05',
                        to: '2025-10-06',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-06',
                        to: '2025-10-07',
                        total: { amount: '22.10', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-07',
                        to: '2025-10-08',
                        total: { amount: '11.35', currency: 'GBP' },
                      },
                    ],
                  },
                },
                weekly: {
                  summary: 'Weekly spending for three weeks in October',
                  value: {
                    total: { amount: '70.55', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2025-09-28',
                        to: '2025-10-05',
                        total: { amount: '48.60', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-05',
                        to: '2025-10-12',
                        total: { amount: '9.15', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-12',
                        to: '2025-10-19',
                        total: { amount: '12.80', currency: 'GBP' },
                      },
                    ],
                  },
                },
                quarterly: {
                  summary: 'Quarterly spending for 2025',
                  value: {
                    total: { amount: '4336.02', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2025-01-01',
                        to: '2025-04-01',
                        total: { amount: '2462.36', currency: 'GBP' },
                      },
                      {
                        from: '2025-04-01',
                        to: '2025-07-01',
                        total: { amount: '1138.98', currency: 'GBP' },
                      },
                      {
                        from: '2025-07-01',
                        to: '2025-10-01',
                        total: { amount: '345.73', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-01',
                        to: '2026-01-01',
                        total: { amount: '388.95', currency: 'GBP' },
                      },
                    ],
                  },
                },
                yearly: {
                  summary: 'Yearly spending for 2025',
                  value: {
                    total: { amount: '4336.02', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2025-01-01',
                        to: '2026-01-01',
                        total: { amount: '4336.02', currency: 'GBP' },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': AnalyticsBadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenAnalyticsResponse,
        '422': AnalyticsNotEnabledResponse,
        '429': AnalyticsRateLimitedResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AnalyticsSpendingSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/spending/breakdown/search',
    describeRoute({
      summary: 'Search spending breakdown reports',
      operationId: 'searchSpendingBreakdown',
      description:
        "Get business spending over the requested period grouped by a dimension of your choice: transaction type, merchant category, merchant country, merchant group, team member, currency, or spend program.\n\nTotals are in the business's base currency.\n\nThe results can be filtered and are paginated. See the request body for the full list of filters.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Analytics'],
      responses: {
        '200': {
          description: 'Spending grouped by the requested dimension',
          headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsSpendingBreakdownResponseSchema)),
              examples: {
                by_transaction_type: {
                  summary: 'Grouped by transaction type',
                  value: {
                    total: { amount: '4336.02', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: { type: 'transaction_type', transaction_type: 'transfer' },
                        total: { amount: '2943.67', currency: 'GBP' },
                        percentage: 67.89,
                        transaction_count: 271,
                      },
                      {
                        record_type: 'default',
                        record_info: { type: 'transaction_type', transaction_type: 'other' },
                        total: { amount: '1392.35', currency: 'GBP' },
                        percentage: 32.11,
                        transaction_count: 15,
                      },
                    ],
                    excluded: {
                      total: { amount: '109.09', currency: 'GBP' },
                      transaction_count: 10,
                    },
                  },
                },
                filtered: {
                  summary: 'Grouped by transaction type, filtered',
                  value: {
                    total: { amount: '1557.00', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: { type: 'transaction_type', transaction_type: 'transfer' },
                        total: { amount: '1250.00', currency: 'GBP' },
                        percentage: 80.28,
                        transaction_count: 60,
                      },
                      {
                        record_type: 'default',
                        record_info: { type: 'transaction_type', transaction_type: 'other' },
                        total: { amount: '307.00', currency: 'GBP' },
                        percentage: 19.72,
                        transaction_count: 12,
                      },
                    ],
                    excluded: { total: { amount: '55.00', currency: 'GBP' }, transaction_count: 5 },
                  },
                },
                by_merchant_category: {
                  summary: 'Grouped by merchant category',
                  value: {
                    total: { amount: '4336.02', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: { type: 'merchant_category', name: 'software' },
                        total: { amount: '2854.35', currency: 'GBP' },
                        percentage: 65.81,
                        transaction_count: 172,
                      },
                      {
                        record_type: 'default',
                        record_info: { type: 'merchant_category', name: 'travel' },
                        total: { amount: '1481.67', currency: 'GBP' },
                        percentage: 34.19,
                        transaction_count: 114,
                      },
                    ],
                  },
                },
                by_merchant_country: {
                  summary: 'Grouped by merchant country',
                  value: {
                    total: { amount: '4336.02', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: { type: 'merchant_country', country: 'GB' },
                        total: { amount: '3861.06', currency: 'GBP' },
                        percentage: 89.05,
                        transaction_count: 251,
                      },
                      {
                        record_type: 'default',
                        record_info: { type: 'merchant_country', country: 'US' },
                        total: { amount: '474.96', currency: 'GBP' },
                        percentage: 10.95,
                        transaction_count: 35,
                      },
                    ],
                  },
                },
                by_merchant_group: {
                  summary: 'Grouped by merchant or brand group',
                  value: {
                    total: { amount: '4336.02', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: {
                          type: 'merchant_group',
                          id: '71c2f8e4-6a30-4e77-99f0-2b8d5f4c9a1b',
                          group: 'brand',
                          name: 'Amazon',
                        },
                        total: { amount: '1150.00', currency: 'GBP' },
                        percentage: 26.52,
                        transaction_count: 44,
                      },
                      {
                        record_type: 'default',
                        record_info: {
                          type: 'merchant_group',
                          id: '2f4ea1b8-9d47-4d30-a855-4b40e0e2d1d2',
                          group: 'merchant',
                          name: "Joe's Café",
                        },
                        total: { amount: '3186.02', currency: 'GBP' },
                        percentage: 73.48,
                        transaction_count: 242,
                      },
                    ],
                  },
                },
                by_team_member: {
                  summary: 'Grouped by team member',
                  value: {
                    total: { amount: '4336.02', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: {
                          type: 'team_member',
                          id: '77c3e5a1-9b8d-4f2e-a6c4-3d5e7f9a1b2c',
                        },
                        total: { amount: '2601.61', currency: 'GBP' },
                        percentage: 60,
                        transaction_count: 172,
                      },
                      {
                        record_type: 'default',
                        record_info: {
                          type: 'team_member',
                          id: '88d4f6b2-0c9e-4039-b7d5-4e6f80a2c3d4',
                        },
                        total: { amount: '1734.41', currency: 'GBP' },
                        percentage: 40,
                        transaction_count: 114,
                      },
                    ],
                  },
                },
                by_currency: {
                  summary: 'Grouped by currency',
                  value: {
                    total: { amount: '4336.02', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: { type: 'currency', currency: 'GBP' },
                        total: { amount: '4124.87', currency: 'GBP' },
                        percentage: 95.15,
                        transaction_count: 278,
                      },
                      {
                        record_type: 'default',
                        record_info: { type: 'currency', currency: 'EUR' },
                        total: { amount: '211.15', currency: 'GBP' },
                        percentage: 4.85,
                        transaction_count: 8,
                      },
                    ],
                  },
                },
                by_spend_program: {
                  summary: 'Grouped by spend program',
                  value: {
                    total: { amount: '4336.02', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: {
                          type: 'spend_program',
                          id: 'a1b2c3d4-e5f6-4789-aabb-001122334455',
                          name: 'Team budget',
                        },
                        total: { amount: '3010.42', currency: 'GBP' },
                        percentage: 69.43,
                        transaction_count: 198,
                      },
                      {
                        record_type: 'default',
                        record_info: {
                          type: 'spend_program',
                          id: 'b2c3d4e5-f6a7-4898-9abb-112233445566',
                          name: 'Travel',
                        },
                        total: { amount: '1325.60', currency: 'GBP' },
                        percentage: 30.57,
                        transaction_count: 88,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': AnalyticsBadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenAnalyticsResponse,
        '422': AnalyticsNotEnabledResponse,
        '429': AnalyticsRateLimitedResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AnalyticsSpendingBreakdownSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/income/search',
    describeRoute({
      summary: 'Search income reports',
      operationId: 'searchIncome',
      description:
        'Get business income as a time series over the requested period.\n\nThe results can be filtered. See the request body for the full list of filters.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Analytics'],
      responses: {
        '200': {
          description: 'Income report for the requested period',
          headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsIncomeSearchResponseSchema)),
              examples: {
                monthly: {
                  summary: 'Monthly income for 2025',
                  value: {
                    total: { amount: '10209.15', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2025-01-01',
                        to: '2025-02-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-02-01',
                        to: '2025-03-01',
                        total: { amount: '2650.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-03-01',
                        to: '2025-04-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-04-01',
                        to: '2025-05-01',
                        total: { amount: '3400.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-05-01',
                        to: '2025-06-01',
                        total: { amount: '600.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-06-01',
                        to: '2025-07-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-07-01',
                        to: '2025-08-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-08-01',
                        to: '2025-09-01',
                        total: { amount: '890.25', currency: 'GBP' },
                      },
                      {
                        from: '2025-09-01',
                        to: '2025-10-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-01',
                        to: '2025-11-01',
                        total: { amount: '1560.40', currency: 'GBP' },
                      },
                      {
                        from: '2025-11-01',
                        to: '2025-12-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-12-01',
                        to: '2026-01-01',
                        total: { amount: '1108.50', currency: 'GBP' },
                      },
                    ],
                  },
                },
                filtered: {
                  summary: 'Monthly income for 2025, filtered',
                  value: {
                    total: { amount: '4540.25', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2025-01-01',
                        to: '2025-02-01',
                        total: { amount: '500.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-02-01',
                        to: '2025-03-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-03-01',
                        to: '2025-04-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-04-01',
                        to: '2025-05-01',
                        total: { amount: '2650.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-05-01',
                        to: '2025-06-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-06-01',
                        to: '2025-07-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-07-01',
                        to: '2025-08-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-08-01',
                        to: '2025-09-01',
                        total: { amount: '890.25', currency: 'GBP' },
                      },
                      {
                        from: '2025-09-01',
                        to: '2025-10-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-01',
                        to: '2025-11-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-11-01',
                        to: '2025-12-01',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-12-01',
                        to: '2026-01-01',
                        total: { amount: '500.00', currency: 'GBP' },
                      },
                    ],
                  },
                },
                daily: {
                  summary: 'Daily income for the first week of October',
                  value: {
                    total: { amount: '1137.05', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2025-10-01',
                        to: '2025-10-02',
                        total: { amount: '180.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-02',
                        to: '2025-10-03',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-03',
                        to: '2025-10-04',
                        total: { amount: '412.40', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-04',
                        to: '2025-10-05',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-05',
                        to: '2025-10-06',
                        total: { amount: '225.75', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-06',
                        to: '2025-10-07',
                        total: { amount: '0.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-07',
                        to: '2025-10-08',
                        total: { amount: '318.90', currency: 'GBP' },
                      },
                    ],
                  },
                },
                weekly: {
                  summary: 'Weekly income for three weeks in October',
                  value: {
                    total: { amount: '1292.00', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2025-09-28',
                        to: '2025-10-05',
                        total: { amount: '690.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-05',
                        to: '2025-10-12',
                        total: { amount: '312.40', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-12',
                        to: '2025-10-19',
                        total: { amount: '289.60', currency: 'GBP' },
                      },
                    ],
                  },
                },
                quarterly: {
                  summary: 'Quarterly income for 2025',
                  value: {
                    total: { amount: '10209.15', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2025-01-01',
                        to: '2025-04-01',
                        total: { amount: '2650.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-04-01',
                        to: '2025-07-01',
                        total: { amount: '4000.00', currency: 'GBP' },
                      },
                      {
                        from: '2025-07-01',
                        to: '2025-10-01',
                        total: { amount: '890.25', currency: 'GBP' },
                      },
                      {
                        from: '2025-10-01',
                        to: '2026-01-01',
                        total: { amount: '2668.90', currency: 'GBP' },
                      },
                    ],
                  },
                },
                yearly: {
                  summary: 'Yearly income for 2025',
                  value: {
                    total: { amount: '10209.15', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2025-01-01',
                        to: '2026-01-01',
                        total: { amount: '10209.15', currency: 'GBP' },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': AnalyticsBadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenAnalyticsResponse,
        '422': AnalyticsNotEnabledResponse,
        '429': AnalyticsRateLimitedResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AnalyticsIncomeSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/income/breakdown/search',
    describeRoute({
      summary: 'Search income breakdown reports',
      operationId: 'searchIncomeBreakdown',
      description:
        "Get business income over the requested period grouped by transaction type or currency.\n\nTotals are converted to the business's base currency.\n\nThe results can be filtered and are paginated. See the request body for the full list of filters.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Analytics'],
      responses: {
        '200': {
          description: 'Income grouped by the requested dimension',
          headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsIncomeBreakdownResponseSchema)),
              examples: {
                by_currency: {
                  summary: 'Grouped by currency',
                  value: {
                    total: { amount: '10209.15', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: { type: 'currency', currency: 'GBP' },
                        total: { amount: '10000.00', currency: 'GBP' },
                        percentage: 97.95,
                        transaction_count: 26,
                      },
                      {
                        record_type: 'default',
                        record_info: { type: 'currency', currency: 'PLN' },
                        total: { amount: '209.15', currency: 'GBP' },
                        percentage: 2.05,
                        transaction_count: 2,
                      },
                    ],
                  },
                },
                filtered: {
                  summary: 'Grouped by currency, filtered',
                  value: {
                    total: { amount: '4540.25', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: { type: 'currency', currency: 'GBP' },
                        total: { amount: '4230.25', currency: 'GBP' },
                        percentage: 93.17,
                        transaction_count: 8,
                      },
                      {
                        record_type: 'default',
                        record_info: { type: 'currency', currency: 'PLN' },
                        total: { amount: '310.00', currency: 'GBP' },
                        percentage: 6.83,
                        transaction_count: 2,
                      },
                    ],
                    excluded: { total: { amount: '40.00', currency: 'GBP' }, transaction_count: 3 },
                  },
                },
                by_transaction_type: {
                  summary: 'Grouped by transaction type',
                  value: {
                    total: { amount: '10209.15', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: { type: 'transaction_type', transaction_type: 'transfer' },
                        total: { amount: '9320.00', currency: 'GBP' },
                        percentage: 91.29,
                        transaction_count: 20,
                      },
                      {
                        record_type: 'default',
                        record_info: { type: 'transaction_type', transaction_type: 'topup' },
                        total: { amount: '889.15', currency: 'GBP' },
                        percentage: 8.71,
                        transaction_count: 8,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': AnalyticsBadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenAnalyticsResponse,
        '422': AnalyticsNotEnabledResponse,
        '429': AnalyticsRateLimitedResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AnalyticsIncomeBreakdownSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/cashflow/search',
    describeRoute({
      summary: 'Search cashflow reports',
      operationId: 'searchCashflow',
      description:
        'Get business cashflow over the requested period as income and spending time series, together with the period totals.\n\nThe results can be filtered by accounts.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Analytics'],
      responses: {
        '200': {
          description: 'Cashflow report for the requested period',
          headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsCashflowResponseSchema)),
              examples: {
                monthly: {
                  summary: 'Monthly cashflow for 2025',
                  value: {
                    summary: {
                      total: { amount: '5873.13', currency: 'GBP' },
                      total_income: { amount: '10209.15', currency: 'GBP' },
                      total_spent: { amount: '4336.02', currency: 'GBP' },
                    },
                    income: {
                      data_points: [
                        {
                          from: '2025-01-01',
                          to: '2025-02-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-02-01',
                          to: '2025-03-01',
                          total: { amount: '2650.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-03-01',
                          to: '2025-04-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-04-01',
                          to: '2025-05-01',
                          total: { amount: '3400.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-05-01',
                          to: '2025-06-01',
                          total: { amount: '600.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-06-01',
                          to: '2025-07-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-07-01',
                          to: '2025-08-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-08-01',
                          to: '2025-09-01',
                          total: { amount: '890.25', currency: 'GBP' },
                        },
                        {
                          from: '2025-09-01',
                          to: '2025-10-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-01',
                          to: '2025-11-01',
                          total: { amount: '1560.40', currency: 'GBP' },
                        },
                        {
                          from: '2025-11-01',
                          to: '2025-12-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-12-01',
                          to: '2026-01-01',
                          total: { amount: '1108.50', currency: 'GBP' },
                        },
                      ],
                    },
                    spent: {
                      data_points: [
                        {
                          from: '2025-01-01',
                          to: '2025-02-01',
                          total: { amount: '525.63', currency: 'GBP' },
                        },
                        {
                          from: '2025-02-01',
                          to: '2025-03-01',
                          total: { amount: '1799.62', currency: 'GBP' },
                        },
                        {
                          from: '2025-03-01',
                          to: '2025-04-01',
                          total: { amount: '137.11', currency: 'GBP' },
                        },
                        {
                          from: '2025-04-01',
                          to: '2025-05-01',
                          total: { amount: '754.78', currency: 'GBP' },
                        },
                        {
                          from: '2025-05-01',
                          to: '2025-06-01',
                          total: { amount: '346.35', currency: 'GBP' },
                        },
                        {
                          from: '2025-06-01',
                          to: '2025-07-01',
                          total: { amount: '37.85', currency: 'GBP' },
                        },
                        {
                          from: '2025-07-01',
                          to: '2025-08-01',
                          total: { amount: '15.83', currency: 'GBP' },
                        },
                        {
                          from: '2025-08-01',
                          to: '2025-09-01',
                          total: { amount: '89.90', currency: 'GBP' },
                        },
                        {
                          from: '2025-09-01',
                          to: '2025-10-01',
                          total: { amount: '240.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-01',
                          to: '2025-11-01',
                          total: { amount: '74.25', currency: 'GBP' },
                        },
                        {
                          from: '2025-11-01',
                          to: '2025-12-01',
                          total: { amount: '193.40', currency: 'GBP' },
                        },
                        {
                          from: '2025-12-01',
                          to: '2026-01-01',
                          total: { amount: '121.30', currency: 'GBP' },
                        },
                      ],
                    },
                  },
                },
                filtered: {
                  summary: 'Monthly cashflow for 2025, filtered by accounts',
                  value: {
                    summary: {
                      total: { amount: '1350.00', currency: 'GBP' },
                      total_income: { amount: '1500.00', currency: 'GBP' },
                      total_spent: { amount: '150.00', currency: 'GBP' },
                    },
                    income: {
                      data_points: [
                        {
                          from: '2025-01-01',
                          to: '2025-02-01',
                          total: { amount: '300.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-02-01',
                          to: '2025-03-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-03-01',
                          to: '2025-04-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-04-01',
                          to: '2025-05-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-05-01',
                          to: '2025-06-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-06-01',
                          to: '2025-07-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-07-01',
                          to: '2025-08-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-08-01',
                          to: '2025-09-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-09-01',
                          to: '2025-10-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-01',
                          to: '2025-11-01',
                          total: { amount: '1200.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-11-01',
                          to: '2025-12-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-12-01',
                          to: '2026-01-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                      ],
                    },
                    spent: {
                      data_points: [
                        {
                          from: '2025-01-01',
                          to: '2025-02-01',
                          total: { amount: '100.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-02-01',
                          to: '2025-03-01',
                          total: { amount: '50.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-03-01',
                          to: '2025-04-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-04-01',
                          to: '2025-05-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-05-01',
                          to: '2025-06-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-06-01',
                          to: '2025-07-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-07-01',
                          to: '2025-08-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-08-01',
                          to: '2025-09-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-09-01',
                          to: '2025-10-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-01',
                          to: '2025-11-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-11-01',
                          to: '2025-12-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-12-01',
                          to: '2026-01-01',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                      ],
                    },
                  },
                },
                daily: {
                  summary: 'Daily cashflow for the first week of October',
                  value: {
                    summary: {
                      total: { amount: '1069.35', currency: 'GBP' },
                      total_income: { amount: '1137.05', currency: 'GBP' },
                      total_spent: { amount: '67.70', currency: 'GBP' },
                    },
                    income: {
                      data_points: [
                        {
                          from: '2025-10-01',
                          to: '2025-10-02',
                          total: { amount: '180.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-02',
                          to: '2025-10-03',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-03',
                          to: '2025-10-04',
                          total: { amount: '412.40', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-04',
                          to: '2025-10-05',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-05',
                          to: '2025-10-06',
                          total: { amount: '225.75', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-06',
                          to: '2025-10-07',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-07',
                          to: '2025-10-08',
                          total: { amount: '318.90', currency: 'GBP' },
                        },
                      ],
                    },
                    spent: {
                      data_points: [
                        {
                          from: '2025-10-01',
                          to: '2025-10-02',
                          total: { amount: '8.40', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-02',
                          to: '2025-10-03',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-03',
                          to: '2025-10-04',
                          total: { amount: '19.65', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-04',
                          to: '2025-10-05',
                          total: { amount: '6.20', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-05',
                          to: '2025-10-06',
                          total: { amount: '0.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-06',
                          to: '2025-10-07',
                          total: { amount: '22.10', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-07',
                          to: '2025-10-08',
                          total: { amount: '11.35', currency: 'GBP' },
                        },
                      ],
                    },
                  },
                },
                weekly: {
                  summary: 'Weekly cashflow for three weeks in October',
                  value: {
                    summary: {
                      total: { amount: '1221.45', currency: 'GBP' },
                      total_income: { amount: '1292.00', currency: 'GBP' },
                      total_spent: { amount: '70.55', currency: 'GBP' },
                    },
                    income: {
                      data_points: [
                        {
                          from: '2025-09-28',
                          to: '2025-10-05',
                          total: { amount: '690.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-05',
                          to: '2025-10-12',
                          total: { amount: '312.40', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-12',
                          to: '2025-10-19',
                          total: { amount: '289.60', currency: 'GBP' },
                        },
                      ],
                    },
                    spent: {
                      data_points: [
                        {
                          from: '2025-09-28',
                          to: '2025-10-05',
                          total: { amount: '48.60', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-05',
                          to: '2025-10-12',
                          total: { amount: '9.15', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-12',
                          to: '2025-10-19',
                          total: { amount: '12.80', currency: 'GBP' },
                        },
                      ],
                    },
                  },
                },
                quarterly: {
                  summary: 'Quarterly cashflow for 2025',
                  value: {
                    summary: {
                      total: { amount: '5873.13', currency: 'GBP' },
                      total_income: { amount: '10209.15', currency: 'GBP' },
                      total_spent: { amount: '4336.02', currency: 'GBP' },
                    },
                    income: {
                      data_points: [
                        {
                          from: '2025-01-01',
                          to: '2025-04-01',
                          total: { amount: '2650.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-04-01',
                          to: '2025-07-01',
                          total: { amount: '4000.00', currency: 'GBP' },
                        },
                        {
                          from: '2025-07-01',
                          to: '2025-10-01',
                          total: { amount: '890.25', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-01',
                          to: '2026-01-01',
                          total: { amount: '2668.90', currency: 'GBP' },
                        },
                      ],
                    },
                    spent: {
                      data_points: [
                        {
                          from: '2025-01-01',
                          to: '2025-04-01',
                          total: { amount: '2462.36', currency: 'GBP' },
                        },
                        {
                          from: '2025-04-01',
                          to: '2025-07-01',
                          total: { amount: '1138.98', currency: 'GBP' },
                        },
                        {
                          from: '2025-07-01',
                          to: '2025-10-01',
                          total: { amount: '345.73', currency: 'GBP' },
                        },
                        {
                          from: '2025-10-01',
                          to: '2026-01-01',
                          total: { amount: '388.95', currency: 'GBP' },
                        },
                      ],
                    },
                  },
                },
                yearly: {
                  summary: 'Yearly cashflow for 2025',
                  value: {
                    summary: {
                      total: { amount: '5873.13', currency: 'GBP' },
                      total_income: { amount: '10209.15', currency: 'GBP' },
                      total_spent: { amount: '4336.02', currency: 'GBP' },
                    },
                    income: {
                      data_points: [
                        {
                          from: '2025-01-01',
                          to: '2026-01-01',
                          total: { amount: '10209.15', currency: 'GBP' },
                        },
                      ],
                    },
                    spent: {
                      data_points: [
                        {
                          from: '2025-01-01',
                          to: '2026-01-01',
                          total: { amount: '4336.02', currency: 'GBP' },
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': AnalyticsBadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenAnalyticsResponse,
        '422': AnalyticsNotEnabledResponse,
        '429': AnalyticsRateLimitedResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AnalyticsCashflowSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/total-wealth/search',
    describeRoute({
      summary: 'Search total wealth reports',
      operationId: 'searchTotalWealth',
      description:
        'Get the total wealth of the business as a time series over the requested period.\n\nThe response always contains daily data points. Can be filtered by asset type.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Analytics'],
      responses: {
        '200': {
          description: 'Total wealth report for the requested period',
          headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsTotalWealthSearchResponseSchema)),
              examples: {
                daily: {
                  summary: 'Daily total wealth in November 2026',
                  value: {
                    total: { amount: '716.98', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2026-11-01',
                        to: '2026-11-02',
                        total: { amount: '706.26', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-02',
                        to: '2026-11-03',
                        total: { amount: '703.10', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-03',
                        to: '2026-11-04',
                        total: { amount: '699.84', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-04',
                        to: '2026-11-05',
                        total: { amount: '704.52', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-05',
                        to: '2026-11-06',
                        total: { amount: '708.93', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-06',
                        to: '2026-11-07',
                        total: { amount: '705.41', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-07',
                        to: '2026-11-08',
                        total: { amount: '702.66', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-08',
                        to: '2026-11-09',
                        total: { amount: '707.19', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-09',
                        to: '2026-11-10',
                        total: { amount: '710.83', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-10',
                        to: '2026-11-11',
                        total: { amount: '713.57', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-11',
                        to: '2026-11-12',
                        total: { amount: '711.02', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-12',
                        to: '2026-11-13',
                        total: { amount: '714.45', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-13',
                        to: '2026-11-14',
                        total: { amount: '712.90', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-14',
                        to: '2026-11-15',
                        total: { amount: '716.98', currency: 'GBP' },
                      },
                    ],
                  },
                },
                filtered: {
                  summary: 'Daily total wealth in November 2026, crypto only',
                  value: {
                    total: { amount: '558.90', currency: 'GBP' },
                    data_points: [
                      {
                        from: '2026-11-01',
                        to: '2026-11-02',
                        total: { amount: '541.26', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-02',
                        to: '2026-11-03',
                        total: { amount: '536.72', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-03',
                        to: '2026-11-04',
                        total: { amount: '528.40', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-04',
                        to: '2026-11-05',
                        total: { amount: '533.15', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-05',
                        to: '2026-11-06',
                        total: { amount: '545.02', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-06',
                        to: '2026-11-07',
                        total: { amount: '549.87', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-07',
                        to: '2026-11-08',
                        total: { amount: '547.31', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-08',
                        to: '2026-11-09',
                        total: { amount: '539.66', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-09',
                        to: '2026-11-10',
                        total: { amount: '543.20', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-10',
                        to: '2026-11-11',
                        total: { amount: '551.94', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-11',
                        to: '2026-11-12',
                        total: { amount: '549.08', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-12',
                        to: '2026-11-13',
                        total: { amount: '556.43', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-13',
                        to: '2026-11-14',
                        total: { amount: '553.77', currency: 'GBP' },
                      },
                      {
                        from: '2026-11-14',
                        to: '2026-11-15',
                        total: { amount: '558.90', currency: 'GBP' },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': AnalyticsBadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenAnalyticsResponse,
        '422': AnalyticsNotEnabledResponse,
        '429': AnalyticsRateLimitedResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AnalyticsTotalWealthSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/total-wealth/breakdown/search',
    describeRoute({
      summary: 'Search total wealth breakdown reports',
      operationId: 'searchTotalWealthBreakdown',
      description:
        'Get the total wealth of the business grouped by asset type (e.g. cash, savings deposits, savings money market funds, merchant, or crypto) or asset group (e.g. cash, treasury, or merchant).\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Analytics'],
      responses: {
        '200': {
          description: 'Total wealth grouped by the requested dimension',
          headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AnalyticsTotalWealthBreakdownResponseSchema),
              ),
              examples: {
                by_asset_type: {
                  summary: 'Grouped by asset type',
                  value: {
                    total: { amount: '716.98', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: { type: 'asset_type', asset_type: 'crypto' },
                        total: { amount: '558.90', currency: 'GBP' },
                        percentage: 77.95,
                        account_count: 10,
                      },
                      {
                        record_type: 'default',
                        record_info: { type: 'asset_type', asset_type: 'cash' },
                        total: { amount: '158.08', currency: 'GBP' },
                        percentage: 22.05,
                        account_count: 51,
                      },
                      {
                        record_type: 'default',
                        record_info: { type: 'asset_type', asset_type: 'merchant' },
                        total: { amount: '0.00', currency: 'GBP' },
                        percentage: 0,
                        account_count: 1,
                      },
                    ],
                  },
                },
                by_asset_group: {
                  summary: 'Grouped by asset group',
                  value: {
                    total: { amount: '716.98', currency: 'GBP' },
                    aggregations: [
                      {
                        record_type: 'default',
                        record_info: { type: 'asset_group', asset_group: 'treasury' },
                        total: { amount: '558.90', currency: 'GBP' },
                        percentage: 77.95,
                        account_count: 12,
                      },
                      {
                        record_type: 'default',
                        record_info: { type: 'asset_group', asset_group: 'cash' },
                        total: { amount: '158.08', currency: 'GBP' },
                        percentage: 22.05,
                        account_count: 51,
                      },
                      {
                        record_type: 'default',
                        record_info: { type: 'asset_group', asset_group: 'merchant' },
                        total: { amount: '0.00', currency: 'GBP' },
                        percentage: 0,
                        account_count: 1,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': AnalyticsBadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenAnalyticsResponse,
        '422': AnalyticsNotEnabledResponse,
        '429': AnalyticsRateLimitedResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AnalyticsTotalWealthBreakdownSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
