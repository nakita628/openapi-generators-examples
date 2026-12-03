import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  NotificationStatusQueryEnumSchema,
  NotificationSchema,
  NotificationLogSchema,
  NotificationReplaySchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    describeRoute({
      operationId: 'list-notifications',
      summary: 'List notifications',
      description:
        "Returns a paginated list of notifications created in the last 90 days. Use the query parameters to page through results.\n\nNotifications older than 90 days aren't retained.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(NotificationSchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List notifications (200)': {
                  summary: 'List notifications (200)',
                  value: {
                    data: [
                      {
                        id: 'ntf_01hv97zsr34dfd2e6wd9cswxmr',
                        type: 'transaction.created',
                        status: 'delivered',
                        payload: {
                          data: {
                            id: 'txn_01hv97zs15kbb9gxy2v6cf2wwv',
                            items: [
                              {
                                price: {
                                  id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                                  name: 'Monthly (per seat)',
                                  type: 'standard',
                                  status: 'active',
                                  quantity: { maximum: 999, minimum: 1 },
                                  tax_mode: 'account_setting',
                                  created_at: '2023-02-23T13:55:22.538367Z',
                                  product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                                  unit_price: { amount: '3000', currency_code: 'USD' },
                                  updated_at: '2024-04-11T13:54:52.254748Z',
                                  custom_data: null,
                                  description: 'Monthly',
                                  trial_period: null,
                                  billing_cycle: { interval: 'month', frequency: 1 },
                                  unit_price_overrides: [],
                                },
                                price_id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                                quantity: 10,
                                proration: null,
                              },
                              {
                                price: {
                                  id: 'pri_01gsz95g2zrkagg294kpstx54r',
                                  name: 'Monthly (recurring addon)',
                                  type: 'standard',
                                  status: 'active',
                                  quantity: { maximum: 1, minimum: 1 },
                                  tax_mode: 'account_setting',
                                  created_at: '2023-02-23T13:59:52.159927Z',
                                  product_id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                                  unit_price: { amount: '25000', currency_code: 'USD' },
                                  updated_at: '2024-04-09T07:27:48.018296Z',
                                  custom_data: null,
                                  description: 'Monthly (recurring addon)',
                                  trial_period: null,
                                  billing_cycle: { interval: 'month', frequency: 1 },
                                  unit_price_overrides: [],
                                },
                                price_id: 'pri_01gsz95g2zrkagg294kpstx54r',
                                quantity: 1,
                                proration: null,
                              },
                              {
                                price: {
                                  id: 'pri_01gsz98e27ak2tyhexptwc58yk',
                                  name: 'One-time addon',
                                  type: 'standard',
                                  status: 'active',
                                  quantity: { maximum: 1, minimum: 1 },
                                  tax_mode: 'account_setting',
                                  created_at: '2023-02-23T14:01:28.391712Z',
                                  product_id: 'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                  unit_price: { amount: '19900', currency_code: 'USD' },
                                  updated_at: '2024-04-09T07:23:10.921392Z',
                                  custom_data: null,
                                  description: 'One-time addon',
                                  trial_period: null,
                                  billing_cycle: null,
                                  unit_price_overrides: [],
                                },
                                price_id: 'pri_01gsz98e27ak2tyhexptwc58yk',
                                quantity: 1,
                                proration: null,
                              },
                            ],
                            origin: 'web',
                            status: 'draft',
                            details: {
                              totals: {
                                fee: null,
                                tax: '1125916',
                                total: '7381008',
                                credit: '0',
                                balance: '7381008',
                                discount: '0',
                                earnings: null,
                                subtotal: '6255092',
                                grand_total: '7381008',
                                grand_total_tax: '1125916',
                                currency_code: 'INR',
                                credit_to_balance: '0',
                              },
                              line_items: [
                                {
                                  id: 'txnitm_01hv97zs4wbdcf81dp61kzg13h',
                                  totals: {
                                    tax: '450968',
                                    total: '2956348',
                                    discount: '0',
                                    subtotal: '2505380',
                                  },
                                  product: {
                                    id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                                    name: 'AeroEdit Pro',
                                    type: 'standard',
                                    status: 'active',
                                    image_url:
                                      'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                                    created_at: '2023-02-23T12:43:46.605Z',
                                    updated_at: '2024-04-05T15:53:44.687Z',
                                    custom_data: {
                                      features: {
                                        sso: false,
                                        route_planning: true,
                                        payment_by_invoice: false,
                                        aircraft_performance: true,
                                        compliance_monitoring: true,
                                        flight_log_management: true,
                                      },
                                      suggested_addons: [
                                        'pro_01h1vjes1y163xfj1rh1tkfb65',
                                        'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                      ],
                                      upgrade_description:
                                        'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                                    },
                                    description:
                                      'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                                    tax_category: 'standard',
                                  },
                                  price_id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                                  quantity: 10,
                                  tax_rate: '0.18',
                                  unit_totals: {
                                    tax: '45097',
                                    total: '295635',
                                    discount: '0',
                                    subtotal: '250538',
                                  },
                                },
                                {
                                  id: 'txnitm_01hv97zs4xjqp4k3zq4x96h44s',
                                  totals: {
                                    tax: '375806',
                                    total: '2463619',
                                    discount: '0',
                                    subtotal: '2087813',
                                  },
                                  product: {
                                    id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                                    name: 'VIP support',
                                    type: 'standard',
                                    status: 'active',
                                    image_url:
                                      'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                                    created_at: '2023-02-23T13:58:17.615Z',
                                    updated_at: '2024-04-05T15:44:02.893Z',
                                    custom_data: null,
                                    description:
                                      'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                                    tax_category: 'standard',
                                  },
                                  price_id: 'pri_01gsz95g2zrkagg294kpstx54r',
                                  quantity: 1,
                                  tax_rate: '0.18',
                                  unit_totals: {
                                    tax: '375806',
                                    total: '2463619',
                                    discount: '0',
                                    subtotal: '2087813',
                                  },
                                },
                                {
                                  id: 'txnitm_01hv97zs4xjqp4k3zq51afsq64',
                                  totals: {
                                    tax: '299142',
                                    total: '1961041',
                                    discount: '0',
                                    subtotal: '1661899',
                                  },
                                  product: {
                                    id: 'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                    name: 'Custom domains',
                                    type: 'standard',
                                    status: 'active',
                                    image_url:
                                      'https://paddle.s3.amazonaws.com/user/165798/XIG7UXoJQHmlIAiKcnkA_custom-domains.png',
                                    created_at: '2023-02-23T14:01:02.441Z',
                                    updated_at: '2024-04-05T15:43:28.971Z',
                                    custom_data: null,
                                    description:
                                      'Make AeroEdit truly your own with custom domains. Custom domains reinforce your brand identity and make it easy for your team to access your account.',
                                    tax_category: 'standard',
                                  },
                                  price_id: 'pri_01gsz98e27ak2tyhexptwc58yk',
                                  quantity: 1,
                                  tax_rate: '0.18',
                                  unit_totals: {
                                    tax: '299142',
                                    total: '1961041',
                                    discount: '0',
                                    subtotal: '1661899',
                                  },
                                },
                              ],
                              payout_totals: null,
                              tax_rates_used: [
                                {
                                  totals: {
                                    tax: '1125916',
                                    total: '7381008',
                                    discount: '0',
                                    subtotal: '6255092',
                                  },
                                  tax_rate: '0.18',
                                },
                              ],
                              adjusted_totals: {
                                fee: '0',
                                tax: '1125916',
                                total: '7381008',
                                earnings: '0',
                                subtotal: '6255092',
                                grand_total: '7381008',
                                grand_total_tax: '1125916',
                                currency_code: 'INR',
                              },
                            },
                            checkout: {
                              url: 'https://aeroedit.com/pay?_ptxn=txn_01hv97zs15kbb9gxy2v6cf2wwv',
                            },
                            payments: [],
                            billed_at: null,
                            address_id: null,
                            created_at: '2024-04-12T13:29:40.776624164Z',
                            invoice_id: null,
                            updated_at: '2024-04-12T13:29:40.776624164Z',
                            business_id: null,
                            custom_data: null,
                            customer_id: null,
                            discount_id: null,
                            currency_code: 'INR',
                            billing_period: null,
                            invoice_number: null,
                            billing_details: null,
                            collection_mode: 'automatic',
                            subscription_id: null,
                          },
                          event_id: 'evt_01hv97zsncpa0sfvnjp8n2hrwn',
                          event_type: 'transaction.created',
                          occurred_at: '2024-04-12T13:29:41.292497Z',
                          notification_id: 'ntf_01hv97zsr34dfd2e6wd9cswxmr',
                        },
                        occurred_at: '2024-04-12T13:29:41.292497Z',
                        delivered_at: '2024-04-12T13:29:41.292497Z',
                        replayed_at: null,
                        origin: 'event',
                        last_attempt_at: '2024-04-12T13:29:41.292497Z',
                        retry_at: null,
                        times_attempted: 1,
                        notification_setting_id: 'ntfset_01hv6scjn6ex5bej5bdy4w9ax3',
                      },
                      {
                        id: 'ntf_01hv8z6xbf0ess9feze3x6zjs4',
                        type: 'subscription.updated',
                        status: 'delivered',
                        payload: {
                          data: {
                            id: 'sub_01hv8y5ehszzq0yv20ttx3166y',
                            items: [
                              {
                                price: {
                                  id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                                  name: 'Monthly (per seat)',
                                  type: 'standard',
                                  status: 'active',
                                  quantity: { maximum: 999, minimum: 1 },
                                  tax_mode: 'account_setting',
                                  created_at: '2023-02-23T13:55:22.538367Z',
                                  product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                                  unit_price: { amount: '3000', currency_code: 'USD' },
                                  updated_at: '2024-04-11T13:54:52.254748Z',
                                  custom_data: null,
                                  description: 'Monthly',
                                  import_meta: null,
                                  trial_period: null,
                                  billing_cycle: { interval: 'month', frequency: 1 },
                                  unit_price_overrides: [],
                                },
                                status: 'active',
                                quantity: 20,
                                recurring: true,
                                created_at: '2024-04-12T10:38:00.761Z',
                                updated_at: '2024-04-12T10:49:38.76Z',
                                trial_dates: null,
                                next_billed_at: '2024-05-12T10:37:59.556997Z',
                                previously_billed_at: '2024-04-12T10:37:59.556997Z',
                              },
                              {
                                price: {
                                  id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                                  name: 'Monthly (recurring addon)',
                                  type: 'standard',
                                  status: 'active',
                                  quantity: { maximum: 100, minimum: 1 },
                                  tax_mode: 'account_setting',
                                  created_at: '2023-06-01T13:31:12.625056Z',
                                  product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                                  unit_price: { amount: '10000', currency_code: 'USD' },
                                  updated_at: '2024-04-09T07:23:00.907834Z',
                                  custom_data: null,
                                  description: 'Monthly',
                                  import_meta: null,
                                  trial_period: null,
                                  billing_cycle: { interval: 'month', frequency: 1 },
                                  unit_price_overrides: [],
                                },
                                status: 'active',
                                quantity: 1,
                                recurring: true,
                                created_at: '2024-04-12T10:38:00.761Z',
                                updated_at: '2024-04-12T10:38:00.761Z',
                                trial_dates: null,
                                next_billed_at: '2024-05-12T10:37:59.556997Z',
                                previously_billed_at: '2024-04-12T10:37:59.556997Z',
                              },
                              {
                                price: {
                                  id: 'pri_01gsz95g2zrkagg294kpstx54r',
                                  name: 'Monthly (recurring addon)',
                                  type: 'standard',
                                  status: 'active',
                                  quantity: { maximum: 1, minimum: 1 },
                                  tax_mode: 'account_setting',
                                  created_at: '2023-02-23T13:59:52.159927Z',
                                  product_id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                                  unit_price: { amount: '25000', currency_code: 'USD' },
                                  updated_at: '2024-04-09T07:27:48.018296Z',
                                  custom_data: null,
                                  description: 'Monthly (recurring addon)',
                                  import_meta: null,
                                  trial_period: null,
                                  billing_cycle: { interval: 'month', frequency: 1 },
                                  unit_price_overrides: [],
                                },
                                status: 'active',
                                quantity: 1,
                                recurring: true,
                                created_at: '2024-04-12T10:49:38.765Z',
                                updated_at: '2024-04-12T10:49:38.765Z',
                                trial_dates: null,
                                next_billed_at: '2024-05-12T10:37:59.556997Z',
                                previously_billed_at: '2024-04-12T10:49:38.765Z',
                              },
                            ],
                            status: 'active',
                            discount: null,
                            paused_at: null,
                            address_id: 'add_01hv8y4jk511j9g2n9a2mexjbx',
                            created_at: '2024-04-12T10:38:00.761Z',
                            started_at: '2024-04-12T10:37:59.556997Z',
                            updated_at: '2024-04-12T10:56:12.174Z',
                            business_id: null,
                            canceled_at: null,
                            custom_data: null,
                            customer_id: 'ctm_01hv8wt8nffez4p2t6typn4a5j',
                            import_meta: null,
                            billing_cycle: { interval: 'month', frequency: 1 },
                            currency_code: 'USD',
                            next_billed_at: '2024-05-12T10:37:59.556997Z',
                            billing_details: null,
                            collection_mode: 'automatic',
                            first_billed_at: '2024-04-12T10:37:59.556997Z',
                            scheduled_change: null,
                            current_billing_period: {
                              ends_at: '2024-05-12T10:37:59.556997Z',
                              starts_at: '2024-04-12T10:37:59.556997Z',
                            },
                          },
                          event_id: 'evt_01hv8z6x7sa0w8g546s9zp9wqn',
                          event_type: 'subscription.updated',
                          occurred_at: '2024-04-12T10:56:17.146536Z',
                          notification_id: 'ntf_01hv8z6xbf0ess9feze3x6zjs4',
                        },
                        occurred_at: '2024-04-12T10:56:17.146536Z',
                        delivered_at: '2024-04-12T10:56:17.935256Z',
                        replayed_at: null,
                        origin: 'event',
                        last_attempt_at: '2024-04-12T10:56:17.298791Z',
                        retry_at: null,
                        times_attempted: 1,
                        notification_setting_id: 'ntfset_01hv6scjn6ex5bej5bdy4w9ax3',
                      },
                      {
                        id: 'ntf_01hv8ye54nwxqd3g1ghqb4xvyz',
                        type: 'price.updated',
                        status: 'delivered',
                        payload: {
                          data: {
                            id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                            name: 'Monthly (recurring addon)',
                            status: 'active',
                            quantity: { maximum: 100, minimum: 1 },
                            tax_mode: 'account_setting',
                            product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            unit_price: { amount: '10000', currency_code: 'USD' },
                            custom_data: null,
                            description: 'Monthly',
                            import_meta: null,
                            trial_period: null,
                            billing_cycle: { interval: 'month', frequency: 1 },
                            unit_price_overrides: [],
                          },
                          event_id: 'evt_01hv8ye51rxhagef8ejdt3aynh',
                          event_type: 'price.updated',
                          occurred_at: '2024-04-12T10:42:45.944926Z',
                          notification_id: 'ntf_01hv8ye54nwxqd3g1ghqb4xvyz',
                        },
                        occurred_at: '2024-04-12T10:42:45.944926Z',
                        delivered_at: '2024-04-12T10:42:46.558799Z',
                        replayed_at: null,
                        origin: 'event',
                        last_attempt_at: '2024-04-12T10:42:46.071552Z',
                        retry_at: null,
                        times_attempted: 1,
                        notification_setting_id: 'ntfset_01hv6scjn6ex5bej5bdy4w9ax3',
                      },
                      {
                        id: 'ntf_01hv97gex1eh5dgk66zdvx2nnv',
                        type: 'customer.created',
                        status: 'failed',
                        payload: {
                          data: {
                            id: 'ctm_01hv97ge72msbwbz81y94xbaat',
                            name: null,
                            email: 'sam@example.com',
                            locale: 'en',
                            status: 'active',
                            created_at: '2024-04-12T13:21:18.05Z',
                            updated_at: '2024-04-12T13:21:18.05Z',
                            custom_data: null,
                            import_meta: null,
                            marketing_consent: false,
                          },
                          event_id: 'evt_01hv97getvqznt2h5h9ewcdq6a',
                          event_type: 'customer.created',
                          occurred_at: '2024-04-12T13:21:18.684096Z',
                          notification_id: 'ntf_01hv97gex1eh5dgk66zdvx2nnv',
                        },
                        occurred_at: '2024-04-12T13:21:18.684096Z',
                        delivered_at: null,
                        replayed_at: null,
                        origin: 'event',
                        last_attempt_at: '2024-04-12T13:39:53.891636Z',
                        retry_at: null,
                        times_attempted: 10,
                        notification_setting_id: 'ntfset_01hv6scjn6ex5bej5bdy4w9ax3',
                      },
                      {
                        id: 'ntf_01hv97gev5hj84053cj191q10h',
                        type: 'address.created',
                        status: 'failed',
                        payload: {
                          data: {
                            id: 'add_01hv97ge7jahbj7gns16q0s2pf',
                            city: null,
                            region: null,
                            status: 'active',
                            created_at: '2024-04-12T13:21:18.066Z',
                            first_line: null,
                            updated_at: '2024-04-12T13:21:18.066Z',
                            custom_data: null,
                            customer_id: 'ctm_01hv97ge72msbwbz81y94xbaat',
                            description: null,
                            import_meta: null,
                            postal_code: null,
                            second_line: null,
                            country_code: 'PT',
                          },
                          event_id: 'evt_01hv97gera4x064k4081ws049k',
                          event_type: 'address.created',
                          occurred_at: '2024-04-12T13:21:18.602413Z',
                          notification_id: 'ntf_01hv97gev5hj84053cj191q10h',
                        },
                        occurred_at: '2024-04-12T13:21:18.602413Z',
                        delivered_at: null,
                        replayed_at: null,
                        origin: 'event',
                        last_attempt_at: '2024-04-12T13:39:52.886600Z',
                        retry_at: null,
                        times_attempted: 10,
                        notification_setting_id: 'ntfset_01hv6scjn6ex5bej5bdy4w9ax3',
                      },
                    ],
                    meta: {
                      pagination: {
                        per_page: 50,
                        estimated_total: 5,
                        next: 'https://api.paddle.com/notifications?after=ntf_01hv97gev5hj84053cj191q10h',
                        has_more: true,
                      },
                      request_id: '326bebec-4dcd-4a4d-b094-cf47f5156faf',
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
      tags: ['Notifications'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notifications/list-notifications',
        description: 'List notifications',
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          notification_setting_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(NotificationStatusQueryEnumSchema)),
            ),
          ),
          filter: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:notification_id',
    describeRoute({
      operationId: 'get-notification',
      summary: 'Get a notification',
      description:
        "Returns a notification using its ID.\n\nNotifications older than 90 days aren't retained. If you try to get a notification that's no longer retained, Paddle returns an error.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: NotificationSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a notification (200)': {
                  summary: 'Get a notification (200)',
                  value: {
                    data: {
                      id: 'ntf_01hvg8ykjrcdr4jvv9rqcbkhfa',
                      type: 'address.created',
                      status: 'failed',
                      payload: {
                        data: {
                          id: 'add_01hvg8yk4s1aqa37kxspd51bwg',
                          city: null,
                          region: null,
                          status: 'active',
                          created_at: '2024-04-15T07:01:11.449Z',
                          first_line: null,
                          updated_at: '2024-04-15T07:01:11.449Z',
                          custom_data: null,
                          customer_id: 'ctm_01gzgmxdmgkgc7p94b5kgqq82p',
                          description: null,
                          import_meta: null,
                          postal_code: '10021',
                          second_line: null,
                          country_code: 'US',
                        },
                        event_id: 'evt_01hvg8ykgj5r02vvn44b8hdp8d',
                        event_type: 'address.created',
                        occurred_at: '2024-04-15T07:01:11.826666Z',
                        notification_id: 'ntf_01hvg8ykjrcdr4jvv9rqcbkhfa',
                      },
                      occurred_at: '2024-04-15T07:01:11.826666Z',
                      delivered_at: null,
                      replayed_at: null,
                      origin: 'event',
                      last_attempt_at: '2024-04-15T07:19:56.553479Z',
                      retry_at: null,
                      times_attempted: 10,
                      notification_setting_id: 'ntfset_01hv6scjn6ex5bej5bdy4w9ax3',
                    },
                    meta: { request_id: '50aa6efc-5c11-47f4-8a7a-d13d1ffd85f2' },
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
      tags: ['Notifications'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notifications/get-notification',
        description: 'Get a notification',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ notification_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:notification_id/logs',
    describeRoute({
      operationId: 'list-notification-logs',
      summary: 'List logs for a notification',
      description:
        "Returns a paginated list of notification logs for a notification. A log includes information about delivery attempts, including failures.\n\nNotifications older than 90 days aren't retained. If you try to list logs for a notification that's no longer retained, Paddle returns an error.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(NotificationLogSchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List logs for a notification (200)': {
                  summary: 'List logs for a notification (200)',
                  value: {
                    data: [
                      {
                        id: 'ntflog_01h8c0bswct46cwamynrzs6fwr',
                        response_code: 200,
                        response_content_type: 'text/plain; charset=UTF-8',
                        response_body: '',
                        attempted_at: '2023-08-21T12:15:54.764232Z',
                      },
                      {
                        id: 'ntflog_01h8c04xjj1ybcgsawp54h5zkr',
                        response_code: 404,
                        response_content_type: 'application/json',
                        response_body:
                          '{"success":false,"error":{"message":"Token not found","id":null}}',
                        attempted_at: '2023-08-21T12:12:09.170559Z',
                      },
                      {
                        id: 'ntflog_01h8bzyx2g57ywng4edfnpycya',
                        response_code: 404,
                        response_content_type: 'application/json',
                        response_body:
                          '{"success":false,"error":{"message":"Token not found","id":null}}',
                        attempted_at: '2023-08-21T12:08:52.049462Z',
                      },
                      {
                        id: 'ntflog_01h8bzsp45tvprvrra1jq5m2n5',
                        response_code: 404,
                        response_content_type: 'application/json',
                        response_body:
                          '{"success":false,"error":{"message":"Token not found","id":null}}',
                        attempted_at: '2023-08-21T12:06:01.093936Z',
                      },
                      {
                        id: 'ntflog_01h8bzn9vr2j0hav6bqjvmfhwj',
                        response_code: 404,
                        response_content_type: 'application/json',
                        response_body:
                          '{"success":false,"error":{"message":"Token not found","id":null}}',
                        attempted_at: '2023-08-21T12:03:37.464996Z',
                      },
                      {
                        id: 'ntflog_01h8bzhqdt790wtmepa10we4ed',
                        response_code: 404,
                        response_content_type: 'application/json',
                        response_body:
                          '{"success":false,"error":{"message":"Token not found","id":null}}',
                        attempted_at: '2023-08-21T12:01:40.282965Z',
                      },
                      {
                        id: 'ntflog_01h8bzey4xs3txscjw7td3793c',
                        response_code: 404,
                        response_content_type: 'application/json',
                        response_body:
                          '{"success":false,"error":{"message":"Token not found","id":null}}',
                        attempted_at: '2023-08-21T12:00:08.861949Z',
                      },
                      {
                        id: 'ntflog_01h8bzcx9gwtcvf000ngvacnnw',
                        response_code: 404,
                        response_content_type: 'application/json',
                        response_body:
                          '{"success":false,"error":{"message":"Token not found","id":null}}',
                        attempted_at: '2023-08-21T11:59:02.448596Z',
                      },
                      {
                        id: 'ntflog_01h8bzb80ns1dtwmjsx311ztcw',
                        response_code: 404,
                        response_content_type: 'application/json',
                        response_body:
                          '{"success":false,"error":{"message":"Token not found","id":null}}',
                        attempted_at: '2023-08-21T11:58:07.893473Z',
                      },
                      {
                        id: 'ntflog_01h8bzame8ykt2zw5a11mxs110',
                        response_code: 404,
                        response_content_type: 'application/json',
                        response_body:
                          '{"success":false,"error":{"message":"Token not found","id":null}}',
                        attempted_at: '2023-08-21T11:57:47.848991Z',
                      },
                    ],
                    meta: {
                      pagination: {
                        per_page: 50,
                        estimated_total: 10,
                        next: 'https://api.paddle.com/notifications/ntf_01h8bzam1z32agrxjwhjgqk8w6/logs?after=ntflog_01h8bzame8ykt2zw5a11mxs110',
                        has_more: false,
                      },
                      request_id: 'b12dc646-6131-4801-b76a-b717d1aff37c',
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
      tags: ['Notification logs'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notification-logs/list-notification-logs',
        description: 'List logs for a notification',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ notification_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/:notification_id/replay',
    describeRoute({
      operationId: 'replay-notification',
      summary: 'Replay a notification',
      description:
        "Attempts to resend a `delivered` or `failed` notification using its ID.\n\nPaddle creates a new notification entity for the replay, related to the same `event_id`. Your response includes the new `notification_id` of the created notification.\n\nNotifications older than 90 days aren't retained. If you try to replay a notification that's no longer retained, Paddle returns an error.\n\nOnly notifications with the `origin` of `event` can be replayed. You can't replay a notification created for a replay.",
      responses: {
        '202': {
          description:
            'The request has been accepted for processing, but processing has not yet completed.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: NotificationReplaySchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Replay a notification (202)': {
                  summary: 'Replay a notification (202)',
                  value: {
                    data: { notification_id: 'ntf_01h46h1s2zabpkdks7yt4vkgkc' },
                    meta: { request_id: 'cfe92cac-86a1-49fe-ac50-20620dcd024f' },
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
      tags: ['Notifications'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notifications/replay-notification',
        description: 'Replay a notification',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ notification_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
