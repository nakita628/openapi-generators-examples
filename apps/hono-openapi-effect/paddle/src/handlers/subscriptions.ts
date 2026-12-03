import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  SubscriptionIdSchema,
  SubscriptionHistoryActionQuerySchema,
  SubscriptionHistorySourceQuerySchema,
  SubscriptionHistoryActorTypeQuerySchema,
  SubscriptionHistoryReasonQuerySchema,
  SubscriptionHistorySchema,
  SubscriptionIncludesSchema,
  SubscriptionSchema,
  CollectionModeQuerySchema,
  ScheduledChangeActionQuerySchema,
  SubscriptionStatusQuerySchema,
  SubscriptionIncludeEnumSchema,
  SubscriptionUpdateSchema,
  SubscriptionPreviewSchema,
  SubscriptionCancelSchema,
  SubscriptionPauseSchema,
  SubscriptionResumeSchema,
  SubscriptionTransactionIncludesSchema,
  SubscriptionChargeSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions/:subscription_id/history',
    describeRoute({
      operationId: 'list-subscription-history',
      summary: 'List history for a subscription',
      description:
        "Returns a paginated list of history entries for a subscription. Use the query parameters to filter and page through results.\n\nSubscription history records the changes made to a subscription over its lifetime, so you can see what changed, when it happened, where it originated, and who made the change. Each change is a separate history entry, and some entries also include a reason.\n\nPaddle began recording subscription history on June 29, 2026. For subscriptions that existed before then, Paddle automatically creates `subscription_created` and `subscription_canceled` entries and attempts to infer details from the subscription's initial state.\n\nHistory entries are ordered by newest first by default (`id` in descending order).",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(SubscriptionHistorySchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List history for a subscription (200)': {
                  summary: 'List history for a subscription (200)',
                  value: {
                    data: [
                      {
                        id: 'subhis_01k0w2m6p8x9y0z1a2b3c4d5e6',
                        group_id: 'subhisgrp_01k0w2m6p8x9y0z1a2b3c4d5e6',
                        subscription_id: 'sub_01hv959anj4zrw503h2acawb3p',
                        occurred_at: '2024-05-02T11:20:31Z',
                        source: 'customer_portal',
                        actor: { type: 'customer', id: 'ctm_01hv8wt8nffez4p2t6typn4a5j' },
                        reason: 'customer_request',
                        detail: {
                          action: 'subscription_canceled',
                          effective_from: 'next_billing_period',
                        },
                      },
                      {
                        id: 'subhis_01k0w1f5n7w8x9y0z1a2b3c4d5',
                        group_id: 'subhisgrp_01k0w1f5n7w8x9y0z1a2b3c4d5',
                        subscription_id: 'sub_01hv959anj4zrw503h2acawb3p',
                        occurred_at: '2024-04-12T12:42:28Z',
                        source: 'system',
                        actor: { type: 'system', id: null },
                        reason: null,
                        detail: {
                          action: 'subscription_activated',
                          status: 'active',
                          first_billed_at: '2024-04-12T12:42:28Z',
                          next_billed_at: '2024-05-12T12:42:28Z',
                          current_billing_period: {
                            starts_at: '2024-04-12T12:42:28Z',
                            ends_at: '2024-05-12T12:42:28Z',
                          },
                          transaction_id: 'txn_01h89231k3a1q8mn6p4r5s7t9v',
                        },
                      },
                      {
                        id: 'subhis_01k0w0a4m6v7w8x9y0z1a2b3c4',
                        group_id: 'subhisgrp_01k0w0a4m6v7w8x9y0z1a2b3c4',
                        subscription_id: 'sub_01hv959anj4zrw503h2acawb3p',
                        occurred_at: '2024-04-12T12:42:27Z',
                        source: 'checkout',
                        actor: { type: 'customer', id: 'ctm_01hv8wt8nffez4p2t6typn4a5j' },
                        reason: null,
                        detail: {
                          action: 'subscription_created',
                          status: 'active',
                          collection_mode: 'automatic',
                          billing_details: null,
                          customer: null,
                          address: null,
                          business: null,
                          currency_code: 'USD',
                          current_billing_period: {
                            starts_at: '2024-04-12T12:42:27Z',
                            ends_at: '2024-05-12T12:42:27Z',
                          },
                          billing_cycle: { frequency: 1, interval: 'month' },
                          items: null,
                          custom_data: null,
                          discount: null,
                          has_payment_method: true,
                        },
                      },
                    ],
                    meta: {
                      request_id: '170e71a2-ed13-4f45-b002-45693f5361b4',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/subscriptions/sub_01hv959anj4zrw503h2acawb3p/history?after=subhis_01k0w0a4m6v7w8x9y0z1a2b3c4',
                        has_more: false,
                        estimated_total: 3,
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
      tags: ['Subscription history'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/subscription-history/list-subscription-history',
        description: 'List history for a subscription',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: SubscriptionIdSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SubscriptionHistoryActionQuerySchema)),
            ),
          ),
          source: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SubscriptionHistorySourceQuerySchema)),
            ),
          ),
          actor_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SubscriptionHistoryActorTypeQuerySchema)),
            ),
          ),
          actor_id: Schema.optionalKey(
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
          reason: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SubscriptionHistoryReasonQuerySchema)),
            ),
          ),
          occurred_at: Schema.optionalKey(Schema.String),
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
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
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
    '/subscriptions',
    describeRoute({
      operationId: 'list-subscriptions',
      summary: 'List subscriptions',
      description:
        'Returns a paginated list of subscriptions. Use the query parameters to page through results.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(SubscriptionSchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List subscriptions (200)': {
                  summary: 'List subscriptions (200)',
                  value: {
                    data: [
                      {
                        id: 'sub_01hv959anj4zrw503h2acawb3p',
                        status: 'active',
                        customer_id: 'ctm_01hv8wt8nffez4p2t6typn4a5j',
                        address_id: 'add_01hv958rbhm5n0r6h3tmna4gtv',
                        business_id: null,
                        currency_code: 'USD',
                        created_at: '2024-04-12T12:42:27.89Z',
                        updated_at: '2024-04-12T12:44:51.309Z',
                        started_at: '2024-04-12T12:42:27.185672Z',
                        first_billed_at: '2024-04-12T12:42:27.185672Z',
                        next_billed_at: '2024-05-12T12:44:51.27Z',
                        paused_at: null,
                        canceled_at: null,
                        collection_mode: 'automatic',
                        billing_details: null,
                        current_billing_period: {
                          starts_at: '2024-04-12T12:44:51.27Z',
                          ends_at: '2024-05-12T12:44:51.27Z',
                        },
                        billing_cycle: { frequency: 1, interval: 'month' },
                        scheduled_change: null,
                        items: [
                          {
                            status: 'active',
                            quantity: 10,
                            recurring: true,
                            created_at: '2024-04-12T12:42:27.89Z',
                            updated_at: '2024-04-12T12:44:51.311Z',
                            previously_billed_at: '2024-04-12T12:44:51.27Z',
                            next_billed_at: '2024-05-12T12:44:51.27Z',
                            trial_dates: null,
                            price: {
                              id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                              product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                              type: 'standard',
                              description: 'Monthly',
                              name: 'Monthly (per seat)',
                              tax_mode: 'account_setting',
                              billing_cycle: { frequency: 1, interval: 'month' },
                              trial_period: null,
                              unit_price: { amount: '3000', currency_code: 'USD' },
                              unit_price_overrides: [],
                              custom_data: null,
                              status: 'active',
                              quantity: { minimum: 1, maximum: 999 },
                              import_meta: null,
                              created_at: '2023-02-23T13:55:22.538367Z',
                              updated_at: '2024-04-11T13:54:52.254748Z',
                            },
                            product: {
                              id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                              name: 'AeroEdit Pro',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                              custom_data: {
                                features: {
                                  aircraft_performance: true,
                                  compliance_monitoring: true,
                                  flight_log_management: true,
                                  payment_by_invoice: false,
                                  route_planning: true,
                                  sso: false,
                                },
                                suggested_addons: [
                                  'pro_01h1vjes1y163xfj1rh1tkfb65',
                                  'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                ],
                                upgrade_description:
                                  'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                              },
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-02-23T12:43:46.605Z',
                              updated_at: '2024-04-05T15:53:44.687Z',
                            },
                          },
                          {
                            status: 'active',
                            quantity: 1,
                            recurring: true,
                            created_at: '2024-04-12T12:42:27.89Z',
                            updated_at: '2024-04-12T12:44:51.312Z',
                            previously_billed_at: '2024-04-12T12:44:51.27Z',
                            next_billed_at: '2024-05-12T12:44:51.27Z',
                            trial_dates: null,
                            price: {
                              id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                              product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                              type: 'standard',
                              description: 'Monthly',
                              name: 'Monthly (recurring addon)',
                              tax_mode: 'account_setting',
                              billing_cycle: { frequency: 1, interval: 'month' },
                              trial_period: null,
                              unit_price: { amount: '10000', currency_code: 'USD' },
                              unit_price_overrides: [],
                              custom_data: null,
                              status: 'active',
                              quantity: { minimum: 1, maximum: 100 },
                              import_meta: null,
                              created_at: '2023-06-01T13:31:12.625056Z',
                              updated_at: '2024-04-12T10:42:45.476453Z',
                            },
                            product: {
                              id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                              name: 'Analytics addon',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                              custom_data: null,
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-06-01T13:30:50.302Z',
                              updated_at: '2024-04-05T15:47:17.163Z',
                            },
                          },
                        ],
                        custom_data: null,
                        management_urls: {
                          update_payment_method:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv959anj4zrw503h2acawb3p/update-payment-method',
                          cancel:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv959anj4zrw503h2acawb3p/cancel',
                          view_subscription:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv959anj4zrw503h2acawb3p/view-subscription',
                        },
                        discount: null,
                        import_meta: null,
                        consent_requirements: [],
                      },
                      {
                        id: 'sub_01hv915hmgnwqd9n5yxgy8t60c',
                        status: 'paused',
                        customer_id: 'ctm_01hv8wt8nffez4p2t6typn4a5j',
                        address_id: 'add_01hv914saqwe9wk1sbxyy9q7kq',
                        business_id: null,
                        currency_code: 'USD',
                        created_at: '2024-04-12T11:30:29.648Z',
                        updated_at: '2024-04-12T12:41:53.197Z',
                        started_at: '2024-04-12T11:30:29.637Z',
                        first_billed_at: '2024-04-12T11:31:09.996Z',
                        next_billed_at: null,
                        paused_at: '2024-04-12T12:41:53.193Z',
                        canceled_at: null,
                        collection_mode: 'automatic',
                        billing_details: null,
                        current_billing_period: null,
                        billing_cycle: { frequency: 1, interval: 'month' },
                        scheduled_change: null,
                        items: [
                          {
                            status: 'active',
                            quantity: 10,
                            recurring: true,
                            created_at: '2024-04-12T11:30:29.648Z',
                            updated_at: '2024-04-12T12:41:09.265Z',
                            previously_billed_at: '2024-04-12T12:41:09.234Z',
                            next_billed_at: null,
                            trial_dates: {
                              starts_at: '2024-04-12T11:30:29.637Z',
                              ends_at: '2024-04-12T11:31:09.996Z',
                            },
                            price: {
                              id: 'pri_01hv0vax6rv18t4tamj848ne4d',
                              product_id: 'pro_01htz88xpr0mm7b3ta2pjkr7w2',
                              type: 'standard',
                              description: 'Monthly (per seat) with 14 day trial',
                              name: 'Monthly (per seat)',
                              tax_mode: 'account_setting',
                              billing_cycle: { frequency: 1, interval: 'month' },
                              trial_period: {
                                frequency: 14,
                                interval: 'day',
                                requires_payment_method: false,
                              },
                              unit_price: { amount: '500', currency_code: 'USD' },
                              unit_price_overrides: [
                                {
                                  country_codes: ['IE', 'FR', 'DE'],
                                  unit_price: { amount: '700', currency_code: 'EUR' },
                                },
                                {
                                  country_codes: ['GB'],
                                  unit_price: { amount: '600', currency_code: 'GBP' },
                                },
                              ],
                              custom_data: null,
                              status: 'active',
                              quantity: { minimum: 1, maximum: 100 },
                              import_meta: null,
                              created_at: '2024-04-09T07:14:38.424504Z',
                              updated_at: '2024-04-09T07:15:53.950721Z',
                            },
                            product: {
                              id: 'pro_01htz88xpr0mm7b3ta2pjkr7w2',
                              name: 'AeroEdit for learner pilots',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Essential tools for student pilots to manage flight logs, analyze performance, and plan routes, and ensure compliance. Valid student pilot certificate from the FAA required.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                              custom_data: {
                                features: {
                                  aircraft_performance: true,
                                  compliance_monitoring: false,
                                  flight_log_management: true,
                                  payment_by_invoice: false,
                                  route_planning: true,
                                  sso: false,
                                },
                                suggested_addons: [
                                  'pro_01h1vjes1y163xfj1rh1tkfb65',
                                  'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                ],
                                upgrade_description: null,
                              },
                              status: 'active',
                              import_meta: null,
                              created_at: '2024-04-08T16:22:16.024Z',
                              updated_at: '2024-04-08T16:27:59.074Z',
                            },
                          },
                        ],
                        custom_data: null,
                        management_urls: {
                          update_payment_method:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv915hmgnwqd9n5yxgy8t60c/update-payment-method',
                          cancel:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv915hmgnwqd9n5yxgy8t60c/cancel',
                          view_subscription:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv915hmgnwqd9n5yxgy8t60c/view-subscription',
                        },
                        discount: null,
                        import_meta: null,
                        consent_requirements: [],
                      },
                      {
                        id: 'sub_01hv8y5ehszzq0yv20ttx3166y',
                        status: 'canceled',
                        customer_id: 'ctm_01hv8wt8nffez4p2t6typn4a5j',
                        address_id: 'add_01hv8y4jk511j9g2n9a2mexjbx',
                        business_id: null,
                        currency_code: 'USD',
                        created_at: '2024-04-12T10:38:00.761Z',
                        updated_at: '2024-04-12T11:24:54.873Z',
                        started_at: '2024-04-12T10:37:59.556997Z',
                        first_billed_at: '2024-04-12T10:37:59.556997Z',
                        next_billed_at: null,
                        paused_at: null,
                        canceled_at: '2024-04-12T11:24:54.868Z',
                        collection_mode: 'automatic',
                        billing_details: null,
                        current_billing_period: null,
                        billing_cycle: { frequency: 1, interval: 'month' },
                        scheduled_change: null,
                        items: [
                          {
                            status: 'active',
                            quantity: 20,
                            recurring: true,
                            created_at: '2024-04-12T10:38:00.761Z',
                            updated_at: '2024-04-12T10:49:38.76Z',
                            previously_billed_at: '2024-04-12T10:37:59.556997Z',
                            next_billed_at: null,
                            trial_dates: null,
                            price: {
                              id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                              product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                              type: 'standard',
                              description: 'Monthly',
                              name: 'Monthly (per seat)',
                              tax_mode: 'account_setting',
                              billing_cycle: { frequency: 1, interval: 'month' },
                              trial_period: null,
                              unit_price: { amount: '3000', currency_code: 'USD' },
                              unit_price_overrides: [],
                              custom_data: null,
                              status: 'active',
                              quantity: { minimum: 1, maximum: 999 },
                              import_meta: null,
                              created_at: '2023-02-23T13:55:22.538367Z',
                              updated_at: '2024-04-11T13:54:52.254748Z',
                            },
                            product: {
                              id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                              name: 'AeroEdit Pro',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                              custom_data: {
                                features: {
                                  aircraft_performance: true,
                                  compliance_monitoring: true,
                                  flight_log_management: true,
                                  payment_by_invoice: false,
                                  route_planning: true,
                                  sso: false,
                                },
                                suggested_addons: [
                                  'pro_01h1vjes1y163xfj1rh1tkfb65',
                                  'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                ],
                                upgrade_description:
                                  'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                              },
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-02-23T12:43:46.605Z',
                              updated_at: '2024-04-05T15:53:44.687Z',
                            },
                          },
                          {
                            status: 'active',
                            quantity: 1,
                            recurring: true,
                            created_at: '2024-04-12T10:38:00.761Z',
                            updated_at: '2024-04-12T10:38:00.761Z',
                            previously_billed_at: '2024-04-12T10:37:59.556997Z',
                            next_billed_at: null,
                            trial_dates: null,
                            price: {
                              id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                              product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                              type: 'standard',
                              description: 'Monthly',
                              name: 'Monthly (recurring addon)',
                              tax_mode: 'account_setting',
                              billing_cycle: { frequency: 1, interval: 'month' },
                              trial_period: null,
                              unit_price: { amount: '10000', currency_code: 'USD' },
                              unit_price_overrides: [],
                              custom_data: null,
                              status: 'active',
                              quantity: { minimum: 1, maximum: 100 },
                              import_meta: null,
                              created_at: '2023-06-01T13:31:12.625056Z',
                              updated_at: '2024-04-09T07:23:00.907834Z',
                            },
                            product: {
                              id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                              name: 'Analytics addon',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                              custom_data: null,
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-06-01T13:30:50.302Z',
                              updated_at: '2024-04-05T15:47:17.163Z',
                            },
                          },
                          {
                            status: 'active',
                            quantity: 1,
                            recurring: true,
                            created_at: '2024-04-12T10:49:38.765Z',
                            updated_at: '2024-04-12T10:49:38.765Z',
                            previously_billed_at: '2024-04-12T10:49:38.765Z',
                            next_billed_at: null,
                            trial_dates: null,
                            price: {
                              id: 'pri_01gsz95g2zrkagg294kpstx54r',
                              product_id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                              type: 'standard',
                              description: 'Monthly (recurring addon)',
                              name: 'Monthly (recurring addon)',
                              tax_mode: 'account_setting',
                              billing_cycle: { frequency: 1, interval: 'month' },
                              trial_period: null,
                              unit_price: { amount: '25000', currency_code: 'USD' },
                              unit_price_overrides: [],
                              custom_data: null,
                              status: 'active',
                              quantity: { minimum: 1, maximum: 1 },
                              import_meta: null,
                              created_at: '2023-02-23T13:59:52.159927Z',
                              updated_at: '2024-04-09T07:27:48.018296Z',
                            },
                            product: {
                              id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                              name: 'VIP support',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                              custom_data: null,
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-02-23T13:58:17.615Z',
                              updated_at: '2024-04-05T15:44:02.893Z',
                            },
                          },
                        ],
                        custom_data: null,
                        management_urls: {
                          update_payment_method:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/update-payment-method',
                          cancel:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/cancel',
                          view_subscription:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/view-subscription',
                        },
                        discount: null,
                        import_meta: null,
                        consent_requirements: [],
                      },
                      {
                        id: 'sub_01hv8xqmay5w5rfsnzkxzgy0yp',
                        status: 'active',
                        customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                        address_id: 'add_01hv8gq3318ktkfengj2r75gfx',
                        business_id: null,
                        currency_code: 'USD',
                        created_at: '2024-04-12T10:30:27.934Z',
                        updated_at: '2024-04-12T10:30:27.934Z',
                        started_at: '2024-04-12T00:00:00Z',
                        first_billed_at: '2024-04-12T00:00:00Z',
                        next_billed_at: '2025-04-12T00:00:00Z',
                        paused_at: null,
                        canceled_at: null,
                        collection_mode: 'manual',
                        billing_details: {
                          enable_checkout: false,
                          purchase_order_number: 'PO-123',
                          additional_information: null,
                          payment_terms: { frequency: 2, interval: 'week' },
                        },
                        current_billing_period: {
                          starts_at: '2024-04-12T00:00:00Z',
                          ends_at: '2025-04-12T00:00:00Z',
                        },
                        billing_cycle: { frequency: 1, interval: 'year' },
                        scheduled_change: null,
                        items: [
                          {
                            status: 'active',
                            quantity: 50,
                            recurring: true,
                            created_at: '2024-04-12T10:30:27.934Z',
                            updated_at: '2024-04-12T10:30:27.934Z',
                            previously_billed_at: '2024-04-12T00:00:00Z',
                            next_billed_at: '2025-04-12T00:00:00Z',
                            trial_dates: null,
                            price: {
                              id: 'pri_01gsz91wy9k1yn7kx82aafwvea',
                              product_id: 'pro_01gsz4vmqbjk3x4vvtafffd540',
                              type: 'standard',
                              description: 'Annual',
                              name: 'Annual (per seat)',
                              tax_mode: 'account_setting',
                              billing_cycle: { frequency: 1, interval: 'year' },
                              trial_period: null,
                              unit_price: { amount: '50000', currency_code: 'USD' },
                              unit_price_overrides: [],
                              custom_data: null,
                              status: 'active',
                              quantity: { minimum: 1, maximum: 100 },
                              import_meta: null,
                              created_at: '2023-02-23T13:57:54.249913Z',
                              updated_at: '2024-04-05T14:32:00.471447Z',
                            },
                            product: {
                              id: 'pro_01gsz4vmqbjk3x4vvtafffd540',
                              name: 'AeroEdit Enterprise',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'The ultimate solution for organizations, featuring all Pro capabilities plus multi-user support, advanced data storage capabilities, plus personalized onboarding, dedicated account management, and the ability to pay via invoice.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/Ws808ziTS76a6YbnMkiK_enterprise.png',
                              custom_data: {
                                features: {
                                  aircraft_performance: true,
                                  compliance_monitoring: true,
                                  flight_log_management: true,
                                  payment_by_invoice: true,
                                  route_planning: true,
                                  sso: true,
                                },
                                suggested_addons: [],
                                upgrade_description:
                                  'Ready to reach new heights? Upgrade to enterprise to unlock single sign-on, payment by invoice, and dedicated account management.',
                              },
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-02-23T12:44:34.923Z',
                              updated_at: '2024-04-05T15:58:28.309Z',
                            },
                          },
                          {
                            status: 'active',
                            quantity: 1,
                            recurring: true,
                            created_at: '2024-04-12T10:30:27.934Z',
                            updated_at: '2024-04-12T10:30:27.934Z',
                            previously_billed_at: '2024-04-12T00:00:00Z',
                            next_billed_at: '2025-04-12T00:00:00Z',
                            trial_dates: null,
                            price: {
                              id: 'pri_01gsz96z29d88jrmsf2ztbfgjg',
                              product_id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                              type: 'standard',
                              description: 'Annual (recurring addon)',
                              name: 'Annual (recurring addon)',
                              tax_mode: 'account_setting',
                              billing_cycle: { frequency: 1, interval: 'year' },
                              trial_period: null,
                              unit_price: { amount: '300000', currency_code: 'USD' },
                              unit_price_overrides: [],
                              custom_data: null,
                              status: 'active',
                              quantity: { minimum: 1, maximum: 1 },
                              import_meta: null,
                              created_at: '2023-02-23T14:00:40.265185Z',
                              updated_at: '2024-03-25T14:31:18.587603Z',
                            },
                            product: {
                              id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                              name: 'VIP support',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                              custom_data: null,
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-02-23T13:58:17.615Z',
                              updated_at: '2024-04-05T15:44:02.893Z',
                            },
                          },
                        ],
                        custom_data: null,
                        management_urls: {
                          update_payment_method: null,
                          cancel:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv8xqmay5w5rfsnzkxzgy0yp/cancel',
                          view_subscription:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv8xqmay5w5rfsnzkxzgy0yp/view-subscription',
                        },
                        discount: null,
                        import_meta: null,
                        consent_requirements: [],
                      },
                      {
                        id: 'sub_01hv8x29kz0t586xy6zn1a62ny',
                        status: 'past_due',
                        customer_id: 'ctm_01hv8wt8nffez4p2t6typn4a5j',
                        address_id: 'add_01hv8wt8ny8ms5vtm71bj8vcdd',
                        business_id: null,
                        currency_code: 'USD',
                        created_at: '2024-04-12T10:18:48.831Z',
                        updated_at: '2024-05-12T10:19:26.014628Z',
                        started_at: '2024-04-12T10:18:47.635628Z',
                        first_billed_at: '2024-04-12T10:18:47.635628Z',
                        next_billed_at: '2024-06-12T10:18:47.635628Z',
                        paused_at: null,
                        canceled_at: null,
                        collection_mode: 'automatic',
                        billing_details: null,
                        current_billing_period: {
                          starts_at: '2024-05-12T10:18:47.635628Z',
                          ends_at: '2024-06-12T10:18:47.635628Z',
                        },
                        billing_cycle: { frequency: 1, interval: 'month' },
                        scheduled_change: null,
                        items: [
                          {
                            status: 'active',
                            quantity: 10,
                            recurring: true,
                            created_at: '2024-04-12T10:18:48.831Z',
                            updated_at: '2024-05-12T10:19:26.007628Z',
                            previously_billed_at: '2024-05-12T10:18:47.635628Z',
                            next_billed_at: '2024-06-12T10:18:47.635628Z',
                            trial_dates: null,
                            price: {
                              id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                              product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                              type: 'standard',
                              description: 'Monthly',
                              name: 'Monthly (per seat)',
                              tax_mode: 'account_setting',
                              billing_cycle: { frequency: 1, interval: 'month' },
                              trial_period: null,
                              unit_price: { amount: '3000', currency_code: 'USD' },
                              unit_price_overrides: [],
                              custom_data: null,
                              status: 'active',
                              quantity: { minimum: 1, maximum: 999 },
                              import_meta: null,
                              created_at: '2023-02-23T13:55:22.538367Z',
                              updated_at: '2024-04-11T13:54:52.254748Z',
                            },
                            product: {
                              id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                              name: 'AeroEdit Pro',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                              custom_data: {
                                features: {
                                  aircraft_performance: true,
                                  compliance_monitoring: true,
                                  flight_log_management: true,
                                  payment_by_invoice: false,
                                  route_planning: true,
                                  sso: false,
                                },
                                suggested_addons: [
                                  'pro_01h1vjes1y163xfj1rh1tkfb65',
                                  'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                ],
                                upgrade_description:
                                  'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                              },
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-02-23T12:43:46.605Z',
                              updated_at: '2024-04-05T15:53:44.687Z',
                            },
                          },
                          {
                            status: 'active',
                            quantity: 1,
                            recurring: true,
                            created_at: '2024-04-12T10:18:48.831Z',
                            updated_at: '2024-05-12T10:19:26.010628Z',
                            previously_billed_at: '2024-05-12T10:18:47.635628Z',
                            next_billed_at: '2024-06-12T10:18:47.635628Z',
                            trial_dates: null,
                            price: {
                              id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                              product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                              type: 'standard',
                              description: 'Monthly',
                              name: 'Monthly (recurring addon)',
                              tax_mode: 'account_setting',
                              billing_cycle: { frequency: 1, interval: 'month' },
                              trial_period: null,
                              unit_price: { amount: '10000', currency_code: 'USD' },
                              unit_price_overrides: [],
                              custom_data: null,
                              status: 'active',
                              quantity: { minimum: 1, maximum: 100 },
                              import_meta: null,
                              created_at: '2023-06-01T13:31:12.625056Z',
                              updated_at: '2024-04-09T07:23:00.907834Z',
                            },
                            product: {
                              id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                              name: 'Analytics addon',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                              custom_data: null,
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-06-01T13:30:50.302Z',
                              updated_at: '2024-04-05T15:47:17.163Z',
                            },
                          },
                        ],
                        custom_data: null,
                        management_urls: {
                          update_payment_method:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv8x29kz0t586xy6zn1a62ny/update-payment-method',
                          cancel:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv8x29kz0t586xy6zn1a62ny/cancel',
                          view_subscription:
                            'https://buyer-portal.paddle.com/subscriptions/sub_01hv8x29kz0t586xy6zn1a62ny/view-subscription',
                        },
                        discount: null,
                        import_meta: null,
                        consent_requirements: [],
                      },
                    ],
                    meta: {
                      request_id: '170e71a2-ed13-4f45-b002-45693f5361b4',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/subscriptions?after=sub_01hv8x29kz0t586xy6zn1a62ny',
                        has_more: false,
                        estimated_total: 1,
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
      tags: ['Subscriptions'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/subscriptions/list-subscriptions',
        description: 'List subscriptions',
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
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
          address_id: Schema.optionalKey(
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
          collection_mode: Schema.optionalKey(CollectionModeQuerySchema),
          customer_id: Schema.optionalKey(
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
          price_id: Schema.optionalKey(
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
          scheduled_change_action: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ScheduledChangeActionQuerySchema)),
            ),
          ),
          next_billed_at: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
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
              Schema.decodeTo(Schema.Array(SubscriptionStatusQuerySchema)),
            ),
          ),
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
    '/subscriptions/:subscription_id',
    describeRoute({
      operationId: 'get-subscription',
      summary: 'Get a subscription',
      description:
        'Returns a subscription using its ID.\n\nUse the `include` parameter to include transaction information in the response.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SubscriptionIncludesSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a subscription (200)': {
                  summary: 'Get a subscription (200)',
                  value: {
                    data: {
                      id: 'sub_01hv8y5ehszzq0yv20ttx3166y',
                      status: 'active',
                      customer_id: 'ctm_01hv8wt8nffez4p2t6typn4a5j',
                      address_id: 'add_01hv8y4jk511j9g2n9a2mexjbx',
                      business_id: null,
                      currency_code: 'USD',
                      created_at: '2024-04-12T10:38:00.761Z',
                      updated_at: '2024-04-12T10:38:00.761Z',
                      started_at: '2024-04-12T10:37:59.556997Z',
                      first_billed_at: '2024-04-12T10:37:59.556997Z',
                      next_billed_at: '2024-05-12T10:37:59.556997Z',
                      paused_at: null,
                      canceled_at: null,
                      collection_mode: 'automatic',
                      billing_details: null,
                      current_billing_period: {
                        starts_at: '2024-04-12T10:37:59.556997Z',
                        ends_at: '2024-05-12T10:37:59.556997Z',
                      },
                      billing_cycle: { frequency: 1, interval: 'month' },
                      scheduled_change: null,
                      items: [
                        {
                          status: 'active',
                          quantity: 10,
                          recurring: true,
                          created_at: '2024-04-12T10:38:00.761Z',
                          updated_at: '2024-04-12T10:38:00.761Z',
                          previously_billed_at: '2024-04-12T10:37:59.556997Z',
                          next_billed_at: '2024-05-12T10:37:59.556997Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                            product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (per seat)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '3000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 999 },
                            import_meta: null,
                            created_at: '2023-02-23T13:55:22.538367Z',
                            updated_at: '2024-04-11T13:54:52.254748Z',
                          },
                          product: {
                            id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            name: 'AeroEdit Pro',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                            custom_data: {
                              features: {
                                aircraft_performance: true,
                                compliance_monitoring: true,
                                flight_log_management: true,
                                payment_by_invoice: false,
                                route_planning: true,
                                sso: false,
                              },
                              suggested_addons: [
                                'pro_01h1vjes1y163xfj1rh1tkfb65',
                                'pro_01gsz97mq9pa4fkyy0wqenepkz',
                              ],
                              upgrade_description:
                                'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                            },
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-02-23T12:43:46.605Z',
                            updated_at: '2024-04-05T15:53:44.687Z',
                          },
                        },
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-04-12T10:38:00.761Z',
                          updated_at: '2024-04-12T10:38:00.761Z',
                          previously_billed_at: '2024-04-12T10:37:59.556997Z',
                          next_billed_at: '2024-05-12T10:37:59.556997Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                            product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '10000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 100 },
                            import_meta: null,
                            created_at: '2023-06-01T13:31:12.625056Z',
                            updated_at: '2024-04-09T07:23:00.907834Z',
                          },
                          product: {
                            id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            name: 'Analytics addon',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                            custom_data: null,
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-06-01T13:30:50.302Z',
                            updated_at: '2024-04-05T15:47:17.163Z',
                          },
                        },
                      ],
                      custom_data: null,
                      management_urls: {
                        update_payment_method:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/update-payment-method',
                        cancel:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/cancel',
                        view_subscription:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/view-subscription',
                      },
                      discount: null,
                      import_meta: null,
                      consent_requirements: [],
                    },
                    meta: { request_id: 'e9ce8070-295a-4c8b-9180-7ab58dc31072' },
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
      tags: ['Subscriptions'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/subscriptions/get-subscription',
        description: 'Get a subscription',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SubscriptionIncludeEnumSchema)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscription_id',
    describeRoute({
      operationId: 'update-subscription',
      summary: 'Update a subscription',
      description:
        "Updates a subscription using its ID.\n\nWhen making changes to items or the next billing date for a subscription, you must include the `proration_billing_mode` field to tell Paddle how to bill for those changes.\n\nSend the complete list of items that you'd like to be on a subscription — including existing items. If you omit items, they're removed from the subscription.\n\nFor each item, send `price_id` and `quantity`. Paddle responds with the full price object for each price. If you're updating an existing item, you can omit the `quantity` if you don't want to update it.\n\nIf successful, your response includes a copy of the updated subscription entity. When an update results in an immediate charge, responses may take longer than usual while a payment attempt is processed.\n\nYou can't update a subscription that's `past_due`, except to remove a scheduled change by setting `scheduled_change` to `null`.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update a subscription (200)': {
                  summary: 'Update a subscription (200)',
                  value: {
                    data: {
                      id: 'sub_01hv8y5ehszzq0yv20ttx3166y',
                      status: 'active',
                      customer_id: 'ctm_01hv8wt8nffez4p2t6typn4a5j',
                      address_id: 'add_01hv8y4jk511j9g2n9a2mexjbx',
                      business_id: null,
                      currency_code: 'USD',
                      created_at: '2024-04-12T10:38:00.761Z',
                      updated_at: '2024-04-12T10:49:38.771Z',
                      started_at: '2024-04-12T10:37:59.556997Z',
                      first_billed_at: '2024-04-12T10:37:59.556997Z',
                      next_billed_at: '2024-05-12T10:37:59.556997Z',
                      paused_at: null,
                      canceled_at: null,
                      collection_mode: 'automatic',
                      billing_details: null,
                      current_billing_period: {
                        starts_at: '2024-04-12T10:37:59.556997Z',
                        ends_at: '2024-05-12T10:37:59.556997Z',
                      },
                      billing_cycle: { frequency: 1, interval: 'month' },
                      scheduled_change: null,
                      items: [
                        {
                          status: 'active',
                          quantity: 20,
                          recurring: true,
                          created_at: '2024-04-12T10:38:00.761Z',
                          updated_at: '2024-04-12T10:49:38.76Z',
                          previously_billed_at: '2024-04-12T10:37:59.556997Z',
                          next_billed_at: '2024-05-12T10:37:59.556997Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                            product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (per seat)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '3000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 999 },
                            import_meta: null,
                            created_at: '2023-02-23T13:55:22.538367Z',
                            updated_at: '2024-04-11T13:54:52.254748Z',
                          },
                          product: {
                            id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            name: 'AeroEdit Pro',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                            custom_data: {
                              features: {
                                aircraft_performance: true,
                                compliance_monitoring: true,
                                flight_log_management: true,
                                payment_by_invoice: false,
                                route_planning: true,
                                sso: false,
                              },
                              suggested_addons: [
                                'pro_01h1vjes1y163xfj1rh1tkfb65',
                                'pro_01gsz97mq9pa4fkyy0wqenepkz',
                              ],
                              upgrade_description:
                                'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                            },
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-02-23T12:43:46.605Z',
                            updated_at: '2024-04-05T15:53:44.687Z',
                          },
                        },
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-04-12T10:38:00.761Z',
                          updated_at: '2024-04-12T10:38:00.761Z',
                          previously_billed_at: '2024-04-12T10:37:59.556997Z',
                          next_billed_at: '2024-05-12T10:37:59.556997Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                            product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '10000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 100 },
                            import_meta: null,
                            created_at: '2023-06-01T13:31:12.625056Z',
                            updated_at: '2024-04-09T07:23:00.907834Z',
                          },
                          product: {
                            id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            name: 'Analytics addon',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                            custom_data: null,
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-06-01T13:30:50.302Z',
                            updated_at: '2024-04-05T15:47:17.163Z',
                          },
                        },
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-04-12T10:49:38.765Z',
                          updated_at: '2024-04-12T10:49:38.765Z',
                          previously_billed_at: '2024-04-12T10:49:38.765Z',
                          next_billed_at: '2024-05-12T10:37:59.556997Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz95g2zrkagg294kpstx54r',
                            product_id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                            type: 'standard',
                            description: 'Monthly (recurring addon)',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '25000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 1 },
                            import_meta: null,
                            created_at: '2023-02-23T13:59:52.159927Z',
                            updated_at: '2024-04-09T07:27:48.018296Z',
                          },
                          product: {
                            id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                            name: 'VIP support',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                            custom_data: null,
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-02-23T13:58:17.615Z',
                            updated_at: '2024-04-05T15:44:02.893Z',
                          },
                        },
                      ],
                      custom_data: null,
                      management_urls: {
                        update_payment_method:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/update-payment-method',
                        cancel:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/cancel',
                        view_subscription:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/view-subscription',
                      },
                      discount: null,
                      import_meta: null,
                      consent_requirements: [],
                    },
                    meta: { request_id: 'fd763d79-df30-41dd-9c59-adde4cf02cd3' },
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
      tags: ['Subscriptions'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/subscriptions/update-subscription',
        description: 'Update a subscription',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/cancel',
    describeRoute({
      operationId: 'cancel-subscription',
      summary: 'Cancel a subscription',
      description:
        "Cancels a subscription using its ID.\n\nBy default, active subscriptions are canceled at the end of the billing period. When you send a request to cancel, Paddle creates a `scheduled_change` against the subscription entity to say that it should cancel at the end of the current billing period. Its `status` remains `active` until after the effective date of the scheduled change, at which point it changes to `canceled`.\n\nYou can cancel a subscription right away by including `effective_from` in your request, setting the value to `immediately`. If successful, your response includes a copy of the updated subscription entity with the `status` of `canceled`. Paused subscriptions can only be canceled immediately, so you must set `effective_from` to `immediately` to cancel them.\n\nYou can cancel subscriptions that are `past_due`. If you cancel at the end of the billing period, the `status` remains `past_due` until the end of the current billing period. Cancel immediately to stop the subscription right away.\n\nYou can't reinstate a canceled subscription.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Cancel a subscription (200)': {
                  summary: 'Cancel a subscription (200)',
                  value: {
                    data: {
                      id: 'sub_01hv8y5ehszzq0yv20ttx3166y',
                      status: 'canceled',
                      customer_id: 'ctm_01hv8wt8nffez4p2t6typn4a5j',
                      address_id: 'add_01hv8y4jk511j9g2n9a2mexjbx',
                      business_id: null,
                      currency_code: 'USD',
                      created_at: '2024-04-12T10:38:00.761Z',
                      updated_at: '2024-04-12T11:24:54.873Z',
                      started_at: '2024-04-12T10:37:59.556997Z',
                      first_billed_at: '2024-04-12T10:37:59.556997Z',
                      next_billed_at: null,
                      paused_at: null,
                      canceled_at: '2024-04-12T11:24:54.868Z',
                      collection_mode: 'automatic',
                      billing_details: null,
                      current_billing_period: null,
                      billing_cycle: { frequency: 1, interval: 'month' },
                      scheduled_change: null,
                      items: [
                        {
                          status: 'active',
                          quantity: 20,
                          recurring: true,
                          created_at: '2024-04-12T10:38:00.761Z',
                          updated_at: '2024-04-12T10:49:38.76Z',
                          previously_billed_at: '2024-04-12T10:37:59.556997Z',
                          next_billed_at: null,
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                            product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (per seat)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '3000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 999 },
                            import_meta: null,
                            created_at: '2023-02-23T13:55:22.538367Z',
                            updated_at: '2024-04-11T13:54:52.254748Z',
                          },
                          product: {
                            id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            name: 'AeroEdit Pro',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                            custom_data: {
                              features: {
                                aircraft_performance: true,
                                compliance_monitoring: true,
                                flight_log_management: true,
                                payment_by_invoice: false,
                                route_planning: true,
                                sso: false,
                              },
                              suggested_addons: [
                                'pro_01h1vjes1y163xfj1rh1tkfb65',
                                'pro_01gsz97mq9pa4fkyy0wqenepkz',
                              ],
                              upgrade_description:
                                'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                            },
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-02-23T12:43:46.605Z',
                            updated_at: '2024-04-05T15:53:44.687Z',
                          },
                        },
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-04-12T10:38:00.761Z',
                          updated_at: '2024-04-12T10:38:00.761Z',
                          previously_billed_at: '2024-04-12T10:37:59.556997Z',
                          next_billed_at: null,
                          trial_dates: null,
                          price: {
                            id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                            product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '10000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 100 },
                            import_meta: null,
                            created_at: '2023-06-01T13:31:12.625056Z',
                            updated_at: '2024-04-09T07:23:00.907834Z',
                          },
                          product: {
                            id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            name: 'Analytics addon',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                            custom_data: null,
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-06-01T13:30:50.302Z',
                            updated_at: '2024-04-05T15:47:17.163Z',
                          },
                        },
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-04-12T10:49:38.765Z',
                          updated_at: '2024-04-12T10:49:38.765Z',
                          previously_billed_at: '2024-04-12T10:49:38.765Z',
                          next_billed_at: null,
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz95g2zrkagg294kpstx54r',
                            product_id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                            type: 'standard',
                            description: 'Monthly (recurring addon)',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '25000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 1 },
                            import_meta: null,
                            created_at: '2023-02-23T13:59:52.159927Z',
                            updated_at: '2024-04-09T07:27:48.018296Z',
                          },
                          product: {
                            id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                            name: 'VIP support',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                            custom_data: null,
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-02-23T13:58:17.615Z',
                            updated_at: '2024-04-05T15:44:02.893Z',
                          },
                        },
                      ],
                      custom_data: null,
                      management_urls: {
                        update_payment_method:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/update-payment-method',
                        cancel:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/cancel',
                        view_subscription:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/view-subscription',
                      },
                      discount: null,
                      import_meta: null,
                      consent_requirements: [],
                    },
                    meta: { request_id: 'f21058d1-281a-4877-bb3b-261a753d08c4' },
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
      tags: ['Subscriptions'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/subscriptions/cancel-subscription',
        description: 'Cancel a subscription',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionCancelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/pause',
    describeRoute({
      operationId: 'pause-subscription',
      summary: 'Pause a subscription',
      description:
        "Pauses a subscription using its ID.\n\nBy default, subscriptions are paused at the end of the billing period. When you send a request to pause, Paddle creates a `scheduled_change` against the subscription entity to say that it should pause at the end of the current billing period. Its `status` remains `active` until after the effective date of the scheduled change, at which point it changes to `paused`.\n\nYou can pause a subscription right away by including `effective_from` in your request, setting the value to `immediately`. If successful, your response includes a copy of the updated subscription entity with the `status` of `paused`.\n\nTo set a resume date, include the `resume_at` field in your request. The subscription remains paused until the resume date, or until you send a resume request. Omit to create an open-ended pause. The subscription remains paused indefinitely, until you send a resume request.\n\nYou can pause subscriptions that are `past_due`, but you can't set `on_resume` to `continue_existing_billing_period` for them.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Pause a subscription (200)': {
                  summary: 'Pause a subscription (200)',
                  value: {
                    data: {
                      id: 'sub_01hv8y5ehszzq0yv20ttx3166y',
                      status: 'active',
                      customer_id: 'ctm_01hv8wt8nffez4p2t6typn4a5j',
                      address_id: 'add_01hv8y4jk511j9g2n9a2mexjbx',
                      business_id: null,
                      currency_code: 'USD',
                      created_at: '2024-04-12T10:38:00.761Z',
                      updated_at: '2024-04-12T11:20:30.779Z',
                      started_at: '2024-04-12T10:37:59.556997Z',
                      first_billed_at: '2024-04-12T10:37:59.556997Z',
                      next_billed_at: '2024-09-01T16:30:00Z',
                      paused_at: null,
                      canceled_at: null,
                      collection_mode: 'automatic',
                      billing_details: null,
                      current_billing_period: {
                        starts_at: '2024-04-12T10:37:59.556997Z',
                        ends_at: '2024-05-12T10:37:59.556997Z',
                      },
                      billing_cycle: { frequency: 1, interval: 'month' },
                      scheduled_change: {
                        action: 'pause',
                        effective_at: '2024-05-12T10:37:59.556997Z',
                        resume_at: '2024-09-01T16:30:00Z',
                      },
                      items: [
                        {
                          status: 'active',
                          quantity: 20,
                          recurring: true,
                          created_at: '2024-04-12T10:38:00.761Z',
                          updated_at: '2024-04-12T10:49:38.76Z',
                          previously_billed_at: '2024-04-12T10:37:59.556997Z',
                          next_billed_at: '2024-09-01T16:30:00Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                            product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (per seat)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '3000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 999 },
                            import_meta: null,
                            created_at: '2023-02-23T13:55:22.538367Z',
                            updated_at: '2024-04-11T13:54:52.254748Z',
                          },
                          product: {
                            id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            name: 'AeroEdit Pro',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                            custom_data: {
                              features: {
                                aircraft_performance: true,
                                compliance_monitoring: true,
                                flight_log_management: true,
                                payment_by_invoice: false,
                                route_planning: true,
                                sso: false,
                              },
                              suggested_addons: [
                                'pro_01h1vjes1y163xfj1rh1tkfb65',
                                'pro_01gsz97mq9pa4fkyy0wqenepkz',
                              ],
                              upgrade_description:
                                'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                            },
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-02-23T12:43:46.605Z',
                            updated_at: '2024-04-05T15:53:44.687Z',
                          },
                        },
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-04-12T10:38:00.761Z',
                          updated_at: '2024-04-12T10:38:00.761Z',
                          previously_billed_at: '2024-04-12T10:37:59.556997Z',
                          next_billed_at: '2024-09-01T16:30:00Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                            product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '10000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 100 },
                            import_meta: null,
                            created_at: '2023-06-01T13:31:12.625056Z',
                            updated_at: '2024-04-09T07:23:00.907834Z',
                          },
                          product: {
                            id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            name: 'Analytics addon',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                            custom_data: null,
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-06-01T13:30:50.302Z',
                            updated_at: '2024-04-05T15:47:17.163Z',
                          },
                        },
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-04-12T10:49:38.765Z',
                          updated_at: '2024-04-12T10:49:38.765Z',
                          previously_billed_at: '2024-04-12T10:49:38.765Z',
                          next_billed_at: '2024-09-01T16:30:00Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz95g2zrkagg294kpstx54r',
                            product_id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                            type: 'standard',
                            description: 'Monthly (recurring addon)',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '25000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 1 },
                            import_meta: null,
                            created_at: '2023-02-23T13:59:52.159927Z',
                            updated_at: '2024-04-09T07:27:48.018296Z',
                          },
                          product: {
                            id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                            name: 'VIP support',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                            custom_data: null,
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-02-23T13:58:17.615Z',
                            updated_at: '2024-04-05T15:44:02.893Z',
                          },
                        },
                      ],
                      custom_data: null,
                      management_urls: {
                        update_payment_method:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/update-payment-method',
                        cancel:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/cancel',
                        view_subscription:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/view-subscription',
                      },
                      discount: null,
                      import_meta: null,
                      consent_requirements: [],
                    },
                    meta: { request_id: 'e7987bba-d56d-445f-8bce-2e3fa03f610b' },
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
      tags: ['Subscriptions'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/subscriptions/pause-subscription',
        description: 'Pause a subscription',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionPauseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/resume',
    describeRoute({
      operationId: 'resume-subscription',
      summary: 'Resume a paused subscription',
      description:
        "Resumes a paused subscription using its ID. Only `paused` subscriptions can be resumed. If an `active` subscription has a scheduled change to pause in the future, use this operation to set or change the resume date.\n\nYou can't resume a `canceled` subscription.\n\nOn resume, Paddle bills for a subscription immediately by default. Subscription billing dates are recalculated based on the resume date. Use the `on_resume` field to change this behavior.\n\nIf successful, Paddle returns a copy of the updated subscription entity:\n\n* When resuming a `paused` subscription immediately, the subscription status is `active`, and billing dates are updated to reflect the resume date.\n* When scheduling a `paused` subscription to resume on a date in the future, the subscription status is `paused`, and `scheduled_change.action` is `resume` with `scheduled_change.effective_at` set to the scheduled resume date.\n* When changing the resume date for an `active` subscription that's scheduled to pause, the subscription status remains `active`, and `scheduled_change.resume_at` is updated on the existing `pause` scheduled change.\n\nThis operation may result in an immediate charge, so responses may take longer than usual while a payment attempt is processed.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Resume a paused subscription (200)': {
                  summary: 'Resume a paused subscription (200)',
                  value: {
                    data: {
                      id: 'sub_01hv959anj4zrw503h2acawb3p',
                      status: 'active',
                      customer_id: 'ctm_01hv8wt8nffez4p2t6typn4a5j',
                      address_id: 'add_01hv958rbhm5n0r6h3tmna4gtv',
                      business_id: null,
                      currency_code: 'USD',
                      created_at: '2024-04-12T12:42:27.89Z',
                      updated_at: '2024-04-12T12:44:51.309Z',
                      started_at: '2024-04-12T12:42:27.185672Z',
                      first_billed_at: '2024-04-12T12:42:27.185672Z',
                      next_billed_at: '2024-05-12T12:44:51.27Z',
                      paused_at: null,
                      canceled_at: null,
                      collection_mode: 'automatic',
                      billing_details: null,
                      current_billing_period: {
                        starts_at: '2024-04-12T12:44:51.27Z',
                        ends_at: '2024-05-12T12:44:51.27Z',
                      },
                      billing_cycle: { frequency: 1, interval: 'month' },
                      scheduled_change: null,
                      items: [
                        {
                          status: 'active',
                          quantity: 10,
                          recurring: true,
                          created_at: '2024-04-12T12:42:27.89Z',
                          updated_at: '2024-04-12T12:44:51.311Z',
                          previously_billed_at: '2024-04-12T12:44:51.27Z',
                          next_billed_at: '2024-05-12T12:44:51.27Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                            product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (per seat)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '3000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 999 },
                            import_meta: null,
                            created_at: '2023-02-23T13:55:22.538367Z',
                            updated_at: '2024-04-11T13:54:52.254748Z',
                          },
                          product: {
                            id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            name: 'AeroEdit Pro',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                            custom_data: {
                              features: {
                                aircraft_performance: true,
                                compliance_monitoring: true,
                                flight_log_management: true,
                                payment_by_invoice: false,
                                route_planning: true,
                                sso: false,
                              },
                              suggested_addons: [
                                'pro_01h1vjes1y163xfj1rh1tkfb65',
                                'pro_01gsz97mq9pa4fkyy0wqenepkz',
                              ],
                              upgrade_description:
                                'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                            },
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-02-23T12:43:46.605Z',
                            updated_at: '2024-04-05T15:53:44.687Z',
                          },
                        },
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-04-12T12:42:27.89Z',
                          updated_at: '2024-04-12T12:44:51.312Z',
                          previously_billed_at: '2024-04-12T12:44:51.27Z',
                          next_billed_at: '2024-05-12T12:44:51.27Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                            product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '10000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 100 },
                            import_meta: null,
                            created_at: '2023-06-01T13:31:12.625056Z',
                            updated_at: '2024-04-12T10:42:45.476453Z',
                          },
                          product: {
                            id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            name: 'Analytics addon',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                            custom_data: null,
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-06-01T13:30:50.302Z',
                            updated_at: '2024-04-05T15:47:17.163Z',
                          },
                        },
                      ],
                      custom_data: null,
                      management_urls: {
                        update_payment_method:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv959anj4zrw503h2acawb3p/update-payment-method',
                        cancel:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv959anj4zrw503h2acawb3p/cancel',
                        view_subscription:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv959anj4zrw503h2acawb3p/view-subscription',
                      },
                      discount: null,
                      import_meta: null,
                      consent_requirements: [],
                    },
                    meta: { request_id: '7c010829-486c-4fb6-ac5d-44fbea7723d0' },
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
      tags: ['Subscriptions'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/subscriptions/resume-subscription',
        description: 'Resume a paused subscription',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionResumeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/activate',
    describeRoute({
      operationId: 'activate-subscription',
      summary: 'Activate a trialing subscription',
      description:
        'Activates a trialing subscription using its ID. Only automatically-collected subscriptions where the status is `trialing` can be activated.\n\nOn activation, Paddle bills for a subscription immediately. Subscription billing dates are recalculated based on the activation date (the time the activation request is made).\n\nIf successful, Paddle returns a copy of the updated subscription entity. The subscription status is `active`, and billing dates are updated to reflect the activation date.\n\nThis operation results in an immediate charge, so responses may take longer than usual while a payment attempt is processed.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Activate a trialing subscription (200)': {
                  summary: 'Activate a trialing subscription (200)',
                  value: {
                    data: {
                      id: 'sub_01hv915hmgnwqd9n5yxgy8t60c',
                      status: 'active',
                      customer_id: 'ctm_01hv8wt8nffez4p2t6typn4a5j',
                      address_id: 'add_01hv914saqwe9wk1sbxyy9q7kq',
                      business_id: null,
                      currency_code: 'USD',
                      created_at: '2024-04-12T11:30:29.648Z',
                      updated_at: '2024-04-12T11:31:10.027Z',
                      started_at: '2024-04-12T11:30:29.637Z',
                      first_billed_at: '2024-04-12T11:31:09.996Z',
                      next_billed_at: '2024-05-12T11:31:09.996Z',
                      paused_at: null,
                      canceled_at: null,
                      collection_mode: 'automatic',
                      billing_details: null,
                      current_billing_period: {
                        starts_at: '2024-04-12T11:31:09.996Z',
                        ends_at: '2024-05-12T11:31:09.996Z',
                      },
                      billing_cycle: { frequency: 1, interval: 'month' },
                      scheduled_change: null,
                      items: [
                        {
                          status: 'active',
                          quantity: 10,
                          recurring: true,
                          created_at: '2024-04-12T11:30:29.648Z',
                          updated_at: '2024-04-12T11:31:10.029Z',
                          previously_billed_at: '2024-04-12T11:31:09.996Z',
                          next_billed_at: '2024-05-12T11:31:09.996Z',
                          trial_dates: {
                            starts_at: '2024-04-12T11:30:29.637Z',
                            ends_at: '2024-04-12T11:31:09.996Z',
                          },
                          price: {
                            id: 'pri_01hv0vax6rv18t4tamj848ne4d',
                            product_id: 'pro_01htz88xpr0mm7b3ta2pjkr7w2',
                            type: 'standard',
                            description: 'Monthly (per seat) with 14 day trial',
                            name: 'Monthly (per seat)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: {
                              frequency: 14,
                              interval: 'day',
                              requires_payment_method: false,
                            },
                            unit_price: { amount: '500', currency_code: 'USD' },
                            unit_price_overrides: [
                              {
                                country_codes: ['IE', 'FR', 'DE'],
                                unit_price: { amount: '700', currency_code: 'EUR' },
                              },
                              {
                                country_codes: ['GB'],
                                unit_price: { amount: '600', currency_code: 'GBP' },
                              },
                            ],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 100 },
                            import_meta: null,
                            created_at: '2024-04-09T07:14:38.424504Z',
                            updated_at: '2024-04-09T07:15:53.950721Z',
                          },
                          product: {
                            id: 'pro_01htz88xpr0mm7b3ta2pjkr7w2',
                            name: 'AeroEdit for learner pilots',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Essential tools for student pilots to manage flight logs, analyze performance, and plan routes, and ensure compliance. Valid student pilot certificate from the FAA required.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                            custom_data: {
                              features: {
                                aircraft_performance: true,
                                compliance_monitoring: false,
                                flight_log_management: true,
                                payment_by_invoice: false,
                                route_planning: true,
                                sso: false,
                              },
                              suggested_addons: [
                                'pro_01h1vjes1y163xfj1rh1tkfb65',
                                'pro_01gsz97mq9pa4fkyy0wqenepkz',
                              ],
                              upgrade_description: null,
                            },
                            status: 'active',
                            import_meta: null,
                            created_at: '2024-04-08T16:22:16.024Z',
                            updated_at: '2024-04-08T16:27:59.074Z',
                          },
                        },
                      ],
                      custom_data: null,
                      management_urls: {
                        update_payment_method:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv915hmgnwqd9n5yxgy8t60c/update-payment-method',
                        cancel:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv915hmgnwqd9n5yxgy8t60c/cancel',
                        view_subscription:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv915hmgnwqd9n5yxgy8t60c/view-subscription',
                      },
                      discount: null,
                      import_meta: null,
                      consent_requirements: [],
                    },
                    meta: { request_id: '8e6362d5-caaa-43d9-8ec5-f912c35b697d' },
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
      tags: ['Subscriptions'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/subscriptions/activate-subscription',
        description: 'Activate a trialing subscription',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscription_id/update-payment-method-transaction',
    describeRoute({
      operationId: 'get-subscription-update-payment-method-transaction',
      summary: 'Get a transaction to update payment method',
      description:
        'Returns a transaction that you can pass to a checkout to let customers update their payment details. Only for subscriptions where `collection_mode` is `automatic`.\n\nThe transaction returned depends on the status of the related subscription:\n\n* Where a subscription is `past_due`, it returns the most recent `past_due` transaction.\n* Where a subscription is `active`, it creates a new zero amount transaction for the items on a subscription.\n\nYou can use the returned `checkout.url`, or pass the returned transaction ID to Paddle.js to open a checkout to present customers with a way of updating their payment details.\n\nThe `customer`, `address`, `business`, `discount`, `adjustments` and `adjustments_totals` properties are only returned in the response if the API key has read permissions for those related entities.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SubscriptionTransactionIncludesSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a transaction to update payment method (200)': {
                  summary: 'Get a transaction to update payment method (200)',
                  value: {
                    data: {
                      id: 'txn_01jspbekkwn03q6zp8bezp3tv2',
                      status: 'ready',
                      customer_id: 'ctm_01jspbafm96p2ppbe85921nf6p',
                      address_id: 'add_01jspbafmrn485m030p7kx9dbr',
                      business_id: null,
                      custom_data: null,
                      origin: 'subscription_payment_method_change',
                      collection_mode: 'automatic',
                      subscription_id: 'sub_01jspbbyjtkycfmjf7ye85yvp2',
                      invoice_id: null,
                      invoice_number: null,
                      discount_id: null,
                      billing_details: null,
                      billing_period: {
                        starts_at: '2025-04-25T11:29:46.915899Z',
                        ends_at: '2025-04-25T11:29:46.915899Z',
                      },
                      currency_code: 'USD',
                      created_at: '2025-04-25T11:31:14.986430069Z',
                      updated_at: '2025-04-25T11:31:14.986430069Z',
                      billed_at: null,
                      revised_at: null,
                      items: [
                        {
                          price: {
                            id: 'pri_01jspaymrp8mpq0fxdgwxy5vwh',
                            product_id: 'pro_01jspay5m2ry6s10w1m9xfthvz',
                            type: 'standard',
                            description:
                              'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                            name: 'AeroEdit VIP',
                            billing_cycle: { interval: 'month', frequency: 1 },
                            tax_mode: 'account_setting',
                            unit_price: { amount: '30000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 1 },
                            import_meta: null,
                            created_at: '2025-04-25T11:22:31.574394Z',
                            updated_at: '2025-04-25T11:22:31.574395Z',
                            trial_period: null,
                          },
                          quantity: 1,
                          proration: {
                            rate: '0',
                            billing_period: {
                              starts_at: '2025-04-25T11:29:46.915899Z',
                              ends_at: '2025-05-25T11:29:46.915899Z',
                            },
                          },
                        },
                      ],
                      details: {
                        tax_rates_used: [
                          {
                            tax_rate: '0.08875',
                            totals: { subtotal: '0', discount: '0', tax: '0', total: '0' },
                          },
                        ],
                        totals: {
                          subtotal: '0',
                          tax: '0',
                          discount: '0',
                          total: '0',
                          grand_total: '0',
                          grand_total_tax: '0',
                          fee: null,
                          credit: '0',
                          currency_code: 'USD',
                          balance: '0',
                          credit_to_balance: '0',
                          earnings: null,
                        },
                        adjusted_totals: {
                          subtotal: '0',
                          tax: '0',
                          total: '0',
                          grand_total: '0',
                          grand_total_tax: '0',
                          fee: null,
                          earnings: null,
                          currency_code: 'USD',
                          retained_fee: '0',
                        },
                        payout_totals: null,
                        adjusted_payout_totals: null,
                        line_items: [
                          {
                            id: 'txnitm_01jspbekwp0ajkz6qxj4wdmzf3',
                            price_id: 'pri_01jspaymrp8mpq0fxdgwxy5vwh',
                            quantity: 1,
                            totals: { subtotal: '0', tax: '0', discount: '0', total: '0' },
                            product: {
                              id: 'pro_01jspay5m2ry6s10w1m9xfthvz',
                              name: 'AeroEdit VIP',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                              custom_data: null,
                              status: 'active',
                              import_meta: null,
                              created_at: '2025-04-25T11:22:16.066Z',
                              updated_at: '2025-04-25T11:22:16.066Z',
                            },
                            tax_rate: '0.08875',
                            unit_totals: { subtotal: '0', discount: '0', tax: '0', total: '0' },
                            proration: {
                              rate: '0',
                              billing_period: {
                                starts_at: '2025-04-25T11:29:46.915899Z',
                                ends_at: '2025-05-25T11:29:46.915899Z',
                              },
                            },
                          },
                        ],
                      },
                      payments: [],
                      checkout: {
                        url: 'https://aeroedit.com/pay?_ptxn=txn_01hv8zbfzrnfr6b4hfexhk4e7h',
                      },
                      customer: {
                        id: 'ctm_01jspbafm96p2ppbe85921nf6p',
                        name: null,
                        email: 'sam@example.com',
                        locale: 'en',
                        marketing_consent: false,
                        custom_data: null,
                        status: 'active',
                        created_at: '2025-04-25T11:28:59.529Z',
                        updated_at: '2025-04-25T11:28:59.529Z',
                        import_meta: null,
                      },
                      address: {
                        id: 'add_01jspbafmrn485m030p7kx9dbr',
                        customer_id: 'ctm_01jspbafm96p2ppbe85921nf6p',
                        description: null,
                        first_line: null,
                        second_line: null,
                        city: null,
                        postal_code: '10021',
                        region: null,
                        country_code: 'US',
                        status: 'active',
                        custom_data: null,
                        import_meta: null,
                        created_at: '2025-04-25T11:28:59.544Z',
                        updated_at: '2025-04-25T11:28:59.544Z',
                      },
                      adjustments_totals: {
                        subtotal: '0',
                        tax: '0',
                        total: '0',
                        fee: '0',
                        earnings: '0',
                        breakdown: { credit: '0', refund: '0', chargeback: '0' },
                        currency_code: 'USD',
                        retained_fee: '0',
                      },
                      available_payment_methods: ['apple_pay', 'card', 'paypal', 'google_pay'],
                      adjustments: [],
                    },
                    meta: { request_id: 'c73663c7-7308-4af5-9cf2-4cc9f7372196' },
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
      tags: ['Subscriptions'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/subscriptions/update-payment-method',
        description: 'Get a transaction to update payment method',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscription_id/preview',
    describeRoute({
      operationId: 'preview-subscription-update',
      summary: 'Preview an update to a subscription',
      description:
        "Previews an update for a subscription without applying those changes. Typically used for previewing proration before making changes to a subscription.\n\nIf successful, your response includes `immediate_transaction`, `next_transaction`, and `recurring_transaction_details` so you can see expected transactions for the changes.\n\nThe `update_summary` object contains details of prorated credits and charges created, along with the overall result of the update.\n\nYou can't preview updates for a subscription that's `past_due`, except to remove a scheduled change by setting `scheduled_change` to `null`.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SubscriptionPreviewSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Preview an update to a subscription (200)': {
                  summary: 'Preview an update to a subscription (200)',
                  value: {
                    data: {
                      status: 'active',
                      customer_id: 'ctm_01hrffh7gvp29kc7xahm8wddwa',
                      address_id: 'add_01hxh60j19j6gj877cywv20g13',
                      business_id: null,
                      currency_code: 'USD',
                      created_at: '2024-05-10T12:01:47.199Z',
                      updated_at: '2024-05-13T10:36:58.039Z',
                      started_at: '2024-05-10T12:01:46.293348Z',
                      first_billed_at: '2024-05-10T12:01:46.293348Z',
                      next_billed_at: '2024-06-10T12:01:46.293348Z',
                      paused_at: null,
                      canceled_at: null,
                      collection_mode: 'automatic',
                      billing_details: null,
                      current_billing_period: {
                        starts_at: '2024-05-10T12:01:46.293348Z',
                        ends_at: '2024-06-10T12:01:46.293348Z',
                      },
                      billing_cycle: { frequency: 1, interval: 'month' },
                      recurring_transaction_details: {
                        tax_rates_used: [
                          {
                            tax_rate: '0.08875',
                            totals: {
                              subtotal: '95000',
                              discount: '0',
                              tax: '8431',
                              total: '103431',
                            },
                          },
                        ],
                        totals: {
                          subtotal: '95000',
                          tax: '8431',
                          discount: '0',
                          total: '103431',
                          fee: null,
                          credit: '0',
                          credit_to_balance: '0',
                          balance: '103431',
                          grand_total: '103431',
                          grand_total_tax: '8431',
                          earnings: null,
                          currency_code: 'USD',
                        },
                        line_items: [
                          {
                            price_id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                            quantity: 1,
                            totals: {
                              subtotal: '10000',
                              tax: '887',
                              discount: '0',
                              total: '10887',
                            },
                            product: {
                              id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                              name: 'Analytics addon',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                              custom_data: null,
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-06-01T13:30:50.302Z',
                              updated_at: '2024-04-05T15:47:17.163Z',
                            },
                            tax_rate: '0.08875',
                            unit_totals: {
                              subtotal: '10000',
                              discount: '0',
                              tax: '887',
                              total: '10887',
                            },
                            proration: {
                              rate: '1',
                              billing_period: {
                                starts_at: '2024-05-10T12:01:46.293348Z',
                                ends_at: '2024-06-10T12:01:46.293348Z',
                              },
                            },
                          },
                          {
                            price_id: 'pri_01gsz95g2zrkagg294kpstx54r',
                            quantity: 1,
                            totals: {
                              subtotal: '25000',
                              tax: '2219',
                              discount: '0',
                              total: '27219',
                            },
                            product: {
                              id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                              name: 'VIP support',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                              custom_data: null,
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-02-23T13:58:17.615Z',
                              updated_at: '2024-04-05T15:44:02.893Z',
                            },
                            tax_rate: '0.08875',
                            unit_totals: {
                              subtotal: '25000',
                              discount: '0',
                              tax: '2219',
                              total: '27219',
                            },
                            proration: {
                              rate: '1',
                              billing_period: {
                                starts_at: '2024-05-10T12:01:46.293348Z',
                                ends_at: '2024-06-10T12:01:46.293348Z',
                              },
                            },
                          },
                          {
                            price_id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                            quantity: 20,
                            totals: {
                              subtotal: '60000',
                              tax: '5325',
                              discount: '0',
                              total: '65325',
                            },
                            product: {
                              id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                              name: 'AeroEdit Pro',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                              custom_data: {
                                features: {
                                  aircraft_performance: true,
                                  compliance_monitoring: true,
                                  flight_log_management: true,
                                  payment_by_invoice: false,
                                  route_planning: true,
                                  sso: false,
                                },
                                suggested_addons: [
                                  'pro_01h1vjes1y163xfj1rh1tkfb65',
                                  'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                ],
                                upgrade_description:
                                  'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                              },
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-02-23T12:43:46.605Z',
                              updated_at: '2024-04-05T15:53:44.687Z',
                            },
                            tax_rate: '0.08875',
                            unit_totals: {
                              subtotal: '3000',
                              discount: '0',
                              tax: '266',
                              total: '3266',
                            },
                            proration: {
                              rate: '1',
                              billing_period: {
                                starts_at: '2024-05-10T12:01:46.293348Z',
                                ends_at: '2024-06-10T12:01:46.293348Z',
                              },
                            },
                          },
                        ],
                      },
                      next_transaction: {
                        billing_period: {
                          starts_at: '2024-06-10T12:01:46.293348Z',
                          ends_at: '2024-07-10T12:01:46.293348Z',
                        },
                        details: {
                          tax_rates_used: [
                            {
                              tax_rate: '0.08875',
                              totals: {
                                subtotal: '95000',
                                discount: '0',
                                tax: '8431',
                                total: '103431',
                              },
                            },
                          ],
                          totals: {
                            subtotal: '95000',
                            tax: '8431',
                            discount: '0',
                            total: '103431',
                            fee: null,
                            credit: '0',
                            credit_to_balance: '0',
                            balance: '103431',
                            grand_total: '103431',
                            grand_total_tax: '8431',
                            earnings: null,
                            currency_code: 'USD',
                          },
                          line_items: [
                            {
                              price_id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                              quantity: 1,
                              totals: {
                                subtotal: '10000',
                                tax: '887',
                                discount: '0',
                                total: '10887',
                              },
                              product: {
                                id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                                name: 'Analytics addon',
                                type: 'standard',
                                tax_category: 'standard',
                                description:
                                  'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                                image_url:
                                  'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                                custom_data: null,
                                status: 'active',
                                import_meta: null,
                                created_at: '2023-06-01T13:30:50.302Z',
                                updated_at: '2024-04-05T15:47:17.163Z',
                              },
                              tax_rate: '0.08875',
                              unit_totals: {
                                subtotal: '10000',
                                discount: '0',
                                tax: '887',
                                total: '10887',
                              },
                              proration: {
                                rate: '1',
                                billing_period: {
                                  starts_at: '2024-06-10T12:01:46.293348Z',
                                  ends_at: '2024-07-10T12:01:46.293348Z',
                                },
                              },
                            },
                            {
                              price_id: 'pri_01gsz95g2zrkagg294kpstx54r',
                              quantity: 1,
                              totals: {
                                subtotal: '25000',
                                tax: '2219',
                                discount: '0',
                                total: '27219',
                              },
                              product: {
                                id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                                name: 'VIP support',
                                type: 'standard',
                                tax_category: 'standard',
                                description:
                                  'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                                image_url:
                                  'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                                custom_data: null,
                                status: 'active',
                                import_meta: null,
                                created_at: '2023-02-23T13:58:17.615Z',
                                updated_at: '2024-04-05T15:44:02.893Z',
                              },
                              tax_rate: '0.08875',
                              unit_totals: {
                                subtotal: '25000',
                                discount: '0',
                                tax: '2219',
                                total: '27219',
                              },
                              proration: {
                                rate: '1',
                                billing_period: {
                                  starts_at: '2024-06-10T12:01:46.293348Z',
                                  ends_at: '2024-07-10T12:01:46.293348Z',
                                },
                              },
                            },
                            {
                              price_id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                              quantity: 20,
                              totals: {
                                subtotal: '60000',
                                tax: '5325',
                                discount: '0',
                                total: '65325',
                              },
                              product: {
                                id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                                name: 'AeroEdit Pro',
                                type: 'standard',
                                tax_category: 'standard',
                                description:
                                  'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                                image_url:
                                  'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                                custom_data: {
                                  features: {
                                    aircraft_performance: true,
                                    compliance_monitoring: true,
                                    flight_log_management: true,
                                    payment_by_invoice: false,
                                    route_planning: true,
                                    sso: false,
                                  },
                                  suggested_addons: [
                                    'pro_01h1vjes1y163xfj1rh1tkfb65',
                                    'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                  ],
                                  upgrade_description:
                                    'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                                },
                                status: 'active',
                                import_meta: null,
                                created_at: '2023-02-23T12:43:46.605Z',
                                updated_at: '2024-04-05T15:53:44.687Z',
                              },
                              tax_rate: '0.08875',
                              unit_totals: {
                                subtotal: '3000',
                                discount: '0',
                                tax: '266',
                                total: '3266',
                              },
                              proration: {
                                rate: '1',
                                billing_period: {
                                  starts_at: '2024-06-10T12:01:46.293348Z',
                                  ends_at: '2024-07-10T12:01:46.293348Z',
                                },
                              },
                            },
                          ],
                        },
                        adjustments: [],
                      },
                      immediate_transaction: {
                        billing_period: {
                          starts_at: '2024-05-13T10:36:59.473Z',
                          ends_at: '2024-06-10T12:01:46.293348Z',
                        },
                        details: {
                          tax_rates_used: [
                            {
                              tax_rate: '0.08875',
                              totals: {
                                subtotal: '72410',
                                discount: '0',
                                tax: '6428',
                                total: '78838',
                              },
                            },
                          ],
                          totals: {
                            subtotal: '72410',
                            tax: '6428',
                            discount: '0',
                            total: '78838',
                            fee: null,
                            credit: '0',
                            credit_to_balance: '0',
                            balance: '78838',
                            grand_total: '78838',
                            grand_total_tax: '6428',
                            earnings: null,
                            currency_code: 'USD',
                          },
                          line_items: [
                            {
                              price_id: 'pri_01gsz95g2zrkagg294kpstx54r',
                              quantity: 1,
                              totals: {
                                subtotal: '22628',
                                tax: '2009',
                                discount: '0',
                                total: '24637',
                              },
                              product: {
                                id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                                name: 'VIP support',
                                type: 'standard',
                                tax_category: 'standard',
                                description:
                                  'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                                image_url:
                                  'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                                custom_data: null,
                                status: 'active',
                                import_meta: null,
                                created_at: '2023-02-23T13:58:17.615Z',
                                updated_at: '2024-04-05T15:44:02.893Z',
                              },
                              tax_rate: '0.08875',
                              unit_totals: {
                                subtotal: '22628',
                                discount: '0',
                                tax: '2009',
                                total: '24637',
                              },
                              proration: {
                                rate: '0.90513',
                                billing_period: {
                                  starts_at: '2024-05-13T10:36:57.967Z',
                                  ends_at: '2024-06-10T12:01:46.293348Z',
                                },
                              },
                            },
                            {
                              price_id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                              quantity: 20,
                              totals: {
                                subtotal: '54308',
                                tax: '4820',
                                discount: '0',
                                total: '59128',
                              },
                              product: {
                                id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                                name: 'AeroEdit Pro',
                                type: 'standard',
                                tax_category: 'standard',
                                description:
                                  'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                                image_url:
                                  'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                                custom_data: {
                                  features: {
                                    aircraft_performance: true,
                                    compliance_monitoring: true,
                                    flight_log_management: true,
                                    payment_by_invoice: false,
                                    route_planning: true,
                                    sso: false,
                                  },
                                  suggested_addons: [
                                    'pro_01h1vjes1y163xfj1rh1tkfb65',
                                    'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                  ],
                                  upgrade_description:
                                    'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                                },
                                status: 'active',
                                import_meta: null,
                                created_at: '2023-02-23T12:43:46.605Z',
                                updated_at: '2024-04-05T15:53:44.687Z',
                              },
                              tax_rate: '0.08875',
                              unit_totals: {
                                subtotal: '2715',
                                discount: '0',
                                tax: '241',
                                total: '2956',
                              },
                              proration: {
                                rate: '0.90513',
                                billing_period: {
                                  starts_at: '2024-05-13T10:36:57.97Z',
                                  ends_at: '2024-06-10T12:01:46.293348Z',
                                },
                              },
                            },
                            {
                              price_id: 'pri_01gsz8ntc6z7npqqp6j4ys0w1w',
                              quantity: -5,
                              totals: {
                                subtotal: '-4526',
                                tax: '-401',
                                discount: '0',
                                total: '-4927',
                              },
                              product: {
                                id: 'pro_01gsz4s0w61y0pp88528f1wvvb',
                                name: 'AeroEdit Basic',
                                type: 'standard',
                                tax_category: 'standard',
                                description:
                                  'Ideal for hobbyist pilots AeroEdit Basic offers flight log creation, editing, basic performance tracking, route planning, and export options.',
                                image_url:
                                  'https://paddle.s3.amazonaws.com/user/165798/oi0r8qNmQzuNpj9pLHcT_basic.png',
                                custom_data: {
                                  features: {
                                    aircraft_performance: false,
                                    compliance_monitoring: false,
                                    flight_log_management: true,
                                    payment_by_invoice: false,
                                    route_planning: false,
                                    sso: false,
                                  },
                                  suggested_addons: [
                                    'pro_01h1vjes1y163xfj1rh1tkfb65',
                                    'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                  ],
                                  upgrade_description: null,
                                },
                                status: 'active',
                                import_meta: null,
                                created_at: '2023-02-23T12:43:09.062Z',
                                updated_at: '2024-04-05T15:56:39.477Z',
                              },
                              tax_rate: '0.08875',
                              unit_totals: {
                                subtotal: '905',
                                discount: '0',
                                tax: '80',
                                total: '985',
                              },
                              proration: {
                                rate: '0.90513',
                                billing_period: {
                                  starts_at: '2024-05-13T10:36:57.959Z',
                                  ends_at: '2024-06-10T12:01:46.293348Z',
                                },
                              },
                            },
                          ],
                        },
                        adjustments: [],
                      },
                      scheduled_change: null,
                      items: [
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-05-10T12:01:47.199Z',
                          updated_at: '2024-05-10T12:01:47.199Z',
                          previously_billed_at: '2024-05-10T12:01:46.293348Z',
                          next_billed_at: '2024-06-10T12:01:46.293348Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                            product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '10000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 100 },
                            import_meta: null,
                            created_at: '2023-06-01T13:31:12.625056Z',
                            updated_at: '2024-04-12T10:42:45.476453Z',
                          },
                          product: {
                            id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            name: 'Analytics addon',
                            type: 'standard',
                            description:
                              'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                            tax_category: 'standard',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                            custom_data: null,
                            status: 'active',
                            created_at: '2023-06-01T13:30:50.302Z',
                            updated_at: '2024-04-05T15:47:17.163Z',
                            import_meta: null,
                          },
                        },
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-05-13T10:36:57.964Z',
                          updated_at: '2024-05-13T10:36:57.964Z',
                          previously_billed_at: '2024-05-13T10:36:57.964Z',
                          next_billed_at: '2024-06-10T12:01:46.293348Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz95g2zrkagg294kpstx54r',
                            product_id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                            type: 'standard',
                            description: 'Monthly (recurring addon)',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '25000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 1 },
                            import_meta: null,
                            created_at: '2023-02-23T13:59:52.159927Z',
                            updated_at: '2024-04-09T07:27:48.018296Z',
                          },
                          product: {
                            id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                            name: 'VIP support',
                            type: 'standard',
                            description:
                              'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                            tax_category: 'standard',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                            custom_data: null,
                            status: 'active',
                            created_at: '2023-02-23T13:58:17.615Z',
                            updated_at: '2024-04-05T15:44:02.893Z',
                            import_meta: null,
                          },
                        },
                        {
                          status: 'active',
                          quantity: 20,
                          recurring: true,
                          created_at: '2024-05-13T10:36:57.964Z',
                          updated_at: '2024-05-13T10:36:57.964Z',
                          previously_billed_at: '2024-05-13T10:36:57.964Z',
                          next_billed_at: '2024-06-10T12:01:46.293348Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                            product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (per seat)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '3000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 999 },
                            import_meta: null,
                            created_at: '2023-02-23T13:55:22.538367Z',
                            updated_at: '2024-04-11T13:54:52.254748Z',
                          },
                          product: {
                            id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            name: 'AeroEdit Pro',
                            type: 'standard',
                            description:
                              'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                            tax_category: 'standard',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                            custom_data: {
                              features: {
                                aircraft_performance: true,
                                compliance_monitoring: true,
                                flight_log_management: true,
                                payment_by_invoice: false,
                                route_planning: true,
                                sso: false,
                              },
                              suggested_addons: [
                                'pro_01h1vjes1y163xfj1rh1tkfb65',
                                'pro_01gsz97mq9pa4fkyy0wqenepkz',
                              ],
                              upgrade_description:
                                'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                            },
                            status: 'active',
                            created_at: '2023-02-23T12:43:46.605Z',
                            updated_at: '2024-04-05T15:53:44.687Z',
                            import_meta: null,
                          },
                        },
                      ],
                      custom_data: null,
                      management_urls: {
                        update_payment_method:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hxh62z5zb2jeebtnrjfkk15b/update-payment-method',
                        cancel:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hxh62z5zb2jeebtnrjfkk15b/cancel',
                        view_subscription:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hxh62z5zb2jeebtnrjfkk15b/view-subscription',
                      },
                      discount: null,
                      update_summary: {
                        credit: { amount: '-4927', currency_code: 'USD' },
                        charge: { amount: '83765', currency_code: 'USD' },
                        result: { action: 'charge', amount: '78838', currency_code: 'USD' },
                      },
                      import_meta: null,
                      consent_requirements: [],
                    },
                    meta: { request_id: 'd3d9d246-7adf-4f6f-a960-c17e0f314071' },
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
      tags: ['Subscriptions'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/subscriptions/preview-subscription',
        description: 'Preview an update to a subscription',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/charge',
    describeRoute({
      operationId: 'create-subscription-charge',
      summary: 'Create a one-time charge for a subscription',
      description:
        "Creates a new one-time charge for a subscription. Use to bill non-recurring items to a subscription. Non-recurring items are price entities where the `billing_cycle` is `null`.\n\nYou can't create one-time charges for subscriptions that are `past_due`.\n\nIf successful, Paddle responds with the updated subscription entity. However, one-time charges aren't held against the subscription entity, so the charges billed aren't returned in the response.\n\nOnce created, to get details of a one-time charge:\n\n* When created with `effective_from` as `next_billing_period`, get the subscription the charge was billed to and use the `include` query parameter with the `next_transaction` value.\n* When created with `effective_from` as `immediately`, list transactions and use the `subscription_id` query parameter with the subscription ID of the subscription the charge was billed to.\n\nWhen an update results in an immediate charge, responses may take longer than usual while a payment attempt is processed.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Create a one-time charge for a subscription (201)': {
                  summary: 'Create a one-time charge for a subscription (201)',
                  value: {
                    data: {
                      id: 'sub_01hv8y5ehszzq0yv20ttx3166y',
                      status: 'active',
                      customer_id: 'ctm_01hv8wt8nffez4p2t6typn4a5j',
                      address_id: 'add_01hv8y4jk511j9g2n9a2mexjbx',
                      business_id: null,
                      currency_code: 'USD',
                      created_at: '2024-04-12T10:38:00.761Z',
                      updated_at: '2024-04-12T10:56:12.174Z',
                      started_at: '2024-04-12T10:37:59.556997Z',
                      first_billed_at: '2024-04-12T10:37:59.556997Z',
                      next_billed_at: '2024-05-12T10:37:59.556997Z',
                      paused_at: null,
                      canceled_at: null,
                      collection_mode: 'automatic',
                      billing_details: null,
                      current_billing_period: {
                        starts_at: '2024-04-12T10:37:59.556997Z',
                        ends_at: '2024-05-12T10:37:59.556997Z',
                      },
                      billing_cycle: { frequency: 1, interval: 'month' },
                      scheduled_change: null,
                      items: [
                        {
                          status: 'active',
                          quantity: 20,
                          recurring: true,
                          created_at: '2024-04-12T10:38:00.761Z',
                          updated_at: '2024-04-12T10:49:38.76Z',
                          previously_billed_at: '2024-04-12T10:37:59.556997Z',
                          next_billed_at: '2024-05-12T10:37:59.556997Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                            product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (per seat)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '3000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 999 },
                            import_meta: null,
                            created_at: '2023-02-23T13:55:22.538367Z',
                            updated_at: '2024-04-11T13:54:52.254748Z',
                          },
                          product: {
                            id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                            name: 'AeroEdit Pro',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                            custom_data: {
                              features: {
                                aircraft_performance: true,
                                compliance_monitoring: true,
                                flight_log_management: true,
                                payment_by_invoice: false,
                                route_planning: true,
                                sso: false,
                              },
                              suggested_addons: [
                                'pro_01h1vjes1y163xfj1rh1tkfb65',
                                'pro_01gsz97mq9pa4fkyy0wqenepkz',
                              ],
                              upgrade_description:
                                'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                            },
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-02-23T12:43:46.605Z',
                            updated_at: '2024-04-05T15:53:44.687Z',
                          },
                        },
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-04-12T10:38:00.761Z',
                          updated_at: '2024-04-12T10:38:00.761Z',
                          previously_billed_at: '2024-04-12T10:37:59.556997Z',
                          next_billed_at: '2024-05-12T10:37:59.556997Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                            product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '10000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 100 },
                            import_meta: null,
                            created_at: '2023-06-01T13:31:12.625056Z',
                            updated_at: '2024-04-09T07:23:00.907834Z',
                          },
                          product: {
                            id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            name: 'Analytics addon',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                            custom_data: null,
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-06-01T13:30:50.302Z',
                            updated_at: '2024-04-05T15:47:17.163Z',
                          },
                        },
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-04-12T10:49:38.765Z',
                          updated_at: '2024-04-12T10:49:38.765Z',
                          previously_billed_at: '2024-04-12T10:49:38.765Z',
                          next_billed_at: '2024-05-12T10:37:59.556997Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz95g2zrkagg294kpstx54r',
                            product_id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                            type: 'standard',
                            description: 'Monthly (recurring addon)',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '25000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 1 },
                            import_meta: null,
                            created_at: '2023-02-23T13:59:52.159927Z',
                            updated_at: '2024-04-09T07:27:48.018296Z',
                          },
                          product: {
                            id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                            name: 'VIP support',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                            custom_data: null,
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-02-23T13:58:17.615Z',
                            updated_at: '2024-04-05T15:44:02.893Z',
                          },
                        },
                      ],
                      custom_data: null,
                      management_urls: {
                        update_payment_method:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/update-payment-method',
                        cancel:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/cancel',
                        view_subscription:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hv8y5ehszzq0yv20ttx3166y/view-subscription',
                      },
                      discount: null,
                      import_meta: null,
                      consent_requirements: [],
                    },
                    meta: { request_id: '53283483-dbd9-4987-9aa1-94656326dc58' },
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
      tags: ['Subscriptions'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/subscriptions/create-one-time-charge',
        description: 'Create a one-time charge for a subscription',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionChargeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/charge/preview',
    describeRoute({
      operationId: 'preview-subscription-charge',
      summary: 'Preview a one-time charge for a subscription',
      description:
        "Previews creating a one-time charge for a subscription without billing that charge. Typically used for previewing calculations before making changes to a subscription.\n\nOne-time charges are non-recurring items. These are price entities where the `billing_cycle` is `null`.\n\nYou can't preview one-time charges for subscriptions that are `past_due`.\n\nIf successful, your response includes `immediate_transaction`, `next_transaction`, and `recurring_transaction_details` so you can see expected transactions for the changes.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SubscriptionPreviewSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Preview a one-time charge for a subscription (200)': {
                  summary: 'Preview a one-time charge for a subscription (200)',
                  value: {
                    data: {
                      status: 'active',
                      customer_id: 'ctm_01hrffh7gvp29kc7xahm8wddwa',
                      address_id: 'add_01hxh60j19j6gj877cywv20g13',
                      business_id: null,
                      currency_code: 'USD',
                      created_at: '2024-05-10T12:01:47.199Z',
                      updated_at: '2024-05-13T10:40:04.576Z',
                      started_at: '2024-05-10T12:01:46.293348Z',
                      first_billed_at: '2024-05-10T12:01:46.293348Z',
                      next_billed_at: '2024-06-10T12:01:46.293348Z',
                      paused_at: null,
                      canceled_at: null,
                      collection_mode: 'automatic',
                      billing_details: null,
                      current_billing_period: {
                        starts_at: '2024-05-10T12:01:46.293348Z',
                        ends_at: '2024-06-10T12:01:46.293348Z',
                      },
                      billing_cycle: { frequency: 1, interval: 'month' },
                      recurring_transaction_details: {
                        tax_rates_used: [
                          {
                            tax_rate: '0.08875',
                            totals: {
                              subtotal: '15000',
                              discount: '0',
                              tax: '1331',
                              total: '16331',
                            },
                          },
                        ],
                        totals: {
                          subtotal: '15000',
                          tax: '1331',
                          discount: '0',
                          total: '16331',
                          fee: null,
                          credit: '0',
                          credit_to_balance: '0',
                          balance: '16331',
                          grand_total: '16331',
                          grand_total_tax: '1331',
                          earnings: null,
                          currency_code: 'USD',
                        },
                        line_items: [
                          {
                            price_id: 'pri_01gsz8ntc6z7npqqp6j4ys0w1w',
                            quantity: 5,
                            totals: { subtotal: '5000', tax: '444', discount: '0', total: '5444' },
                            product: {
                              id: 'pro_01gsz4s0w61y0pp88528f1wvvb',
                              name: 'AeroEdit Basic',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Ideal for hobbyist pilots AeroEdit Basic offers flight log creation, editing, basic performance tracking, route planning, and export options.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/oi0r8qNmQzuNpj9pLHcT_basic.png',
                              custom_data: {
                                features: {
                                  aircraft_performance: false,
                                  compliance_monitoring: false,
                                  flight_log_management: true,
                                  payment_by_invoice: false,
                                  route_planning: false,
                                  sso: false,
                                },
                                suggested_addons: [
                                  'pro_01h1vjes1y163xfj1rh1tkfb65',
                                  'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                ],
                                upgrade_description: null,
                              },
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-02-23T12:43:09.062Z',
                              updated_at: '2024-04-05T15:56:39.477Z',
                            },
                            tax_rate: '0.08875',
                            unit_totals: {
                              subtotal: '1000',
                              discount: '0',
                              tax: '89',
                              total: '1089',
                            },
                            proration: {
                              rate: '1',
                              billing_period: {
                                starts_at: '2024-05-10T12:01:46.293348Z',
                                ends_at: '2024-06-10T12:01:46.293348Z',
                              },
                            },
                          },
                          {
                            price_id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                            quantity: 1,
                            totals: {
                              subtotal: '10000',
                              tax: '887',
                              discount: '0',
                              total: '10887',
                            },
                            product: {
                              id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                              name: 'Analytics addon',
                              type: 'standard',
                              tax_category: 'standard',
                              description:
                                'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                              image_url:
                                'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                              custom_data: null,
                              status: 'active',
                              import_meta: null,
                              created_at: '2023-06-01T13:30:50.302Z',
                              updated_at: '2024-04-05T15:47:17.163Z',
                            },
                            tax_rate: '0.08875',
                            unit_totals: {
                              subtotal: '10000',
                              discount: '0',
                              tax: '887',
                              total: '10887',
                            },
                            proration: {
                              rate: '1',
                              billing_period: {
                                starts_at: '2024-05-10T12:01:46.293348Z',
                                ends_at: '2024-06-10T12:01:46.293348Z',
                              },
                            },
                          },
                        ],
                      },
                      next_transaction: {
                        billing_period: {
                          starts_at: '2024-06-10T12:01:46.293348Z',
                          ends_at: '2024-07-10T12:01:46.293348Z',
                        },
                        details: {
                          tax_rates_used: [
                            {
                              tax_rate: '0.08875',
                              totals: {
                                subtotal: '15000',
                                discount: '0',
                                tax: '1331',
                                total: '16331',
                              },
                            },
                          ],
                          totals: {
                            subtotal: '15000',
                            tax: '1331',
                            discount: '0',
                            total: '16331',
                            fee: null,
                            credit: '0',
                            credit_to_balance: '0',
                            balance: '16331',
                            grand_total: '16331',
                            grand_total_tax: '1331',
                            earnings: null,
                            currency_code: 'USD',
                          },
                          line_items: [
                            {
                              price_id: 'pri_01gsz8ntc6z7npqqp6j4ys0w1w',
                              quantity: 5,
                              totals: {
                                subtotal: '5000',
                                tax: '444',
                                discount: '0',
                                total: '5444',
                              },
                              product: {
                                id: 'pro_01gsz4s0w61y0pp88528f1wvvb',
                                name: 'AeroEdit Basic',
                                type: 'standard',
                                tax_category: 'standard',
                                description:
                                  'Ideal for hobbyist pilots AeroEdit Basic offers flight log creation, editing, basic performance tracking, route planning, and export options.',
                                image_url:
                                  'https://paddle.s3.amazonaws.com/user/165798/oi0r8qNmQzuNpj9pLHcT_basic.png',
                                custom_data: {
                                  features: {
                                    aircraft_performance: false,
                                    compliance_monitoring: false,
                                    flight_log_management: true,
                                    payment_by_invoice: false,
                                    route_planning: false,
                                    sso: false,
                                  },
                                  suggested_addons: [
                                    'pro_01h1vjes1y163xfj1rh1tkfb65',
                                    'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                  ],
                                  upgrade_description: null,
                                },
                                status: 'active',
                                import_meta: null,
                                created_at: '2023-02-23T12:43:09.062Z',
                                updated_at: '2024-04-05T15:56:39.477Z',
                              },
                              tax_rate: '0.08875',
                              unit_totals: {
                                subtotal: '1000',
                                discount: '0',
                                tax: '89',
                                total: '1089',
                              },
                              proration: {
                                rate: '1',
                                billing_period: {
                                  starts_at: '2024-06-10T12:01:46.293348Z',
                                  ends_at: '2024-07-10T12:01:46.293348Z',
                                },
                              },
                            },
                            {
                              price_id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                              quantity: 1,
                              totals: {
                                subtotal: '10000',
                                tax: '887',
                                discount: '0',
                                total: '10887',
                              },
                              product: {
                                id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                                name: 'Analytics addon',
                                type: 'standard',
                                tax_category: 'standard',
                                description:
                                  'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                                image_url:
                                  'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                                custom_data: null,
                                status: 'active',
                                import_meta: null,
                                created_at: '2023-06-01T13:30:50.302Z',
                                updated_at: '2024-04-05T15:47:17.163Z',
                              },
                              tax_rate: '0.08875',
                              unit_totals: {
                                subtotal: '10000',
                                discount: '0',
                                tax: '887',
                                total: '10887',
                              },
                              proration: {
                                rate: '1',
                                billing_period: {
                                  starts_at: '2024-06-10T12:01:46.293348Z',
                                  ends_at: '2024-07-10T12:01:46.293348Z',
                                },
                              },
                            },
                          ],
                        },
                        adjustments: [],
                      },
                      immediate_transaction: {
                        billing_period: {
                          starts_at: '2024-05-13T10:40:05.929Z',
                          ends_at: '2024-06-10T12:01:46.293348Z',
                        },
                        details: {
                          tax_rates_used: [
                            {
                              tax_rate: '0.08875',
                              totals: {
                                subtotal: '19900',
                                discount: '0',
                                tax: '1766',
                                total: '21666',
                              },
                            },
                          ],
                          totals: {
                            subtotal: '19900',
                            tax: '1766',
                            discount: '0',
                            total: '21666',
                            fee: null,
                            credit: '0',
                            credit_to_balance: '0',
                            balance: '21666',
                            grand_total: '21666',
                            grand_total_tax: '1766',
                            earnings: null,
                            currency_code: 'USD',
                          },
                          line_items: [
                            {
                              price_id: 'pri_01gsz98e27ak2tyhexptwc58yk',
                              quantity: 1,
                              totals: {
                                subtotal: '19900',
                                tax: '1766',
                                discount: '0',
                                total: '21666',
                              },
                              product: {
                                id: 'pro_01gsz97mq9pa4fkyy0wqenepkz',
                                name: 'Custom domains',
                                type: 'standard',
                                tax_category: 'standard',
                                description:
                                  'Make AeroEdit truly your own with custom domains. Custom domains reinforce your brand identity and make it easy for your team to access your account.',
                                image_url:
                                  'https://paddle.s3.amazonaws.com/user/165798/XIG7UXoJQHmlIAiKcnkA_custom-domains.png',
                                custom_data: null,
                                status: 'active',
                                import_meta: null,
                                created_at: '2023-02-23T14:01:02.441Z',
                                updated_at: '2024-04-05T15:43:28.971Z',
                              },
                              tax_rate: '0.08875',
                              unit_totals: {
                                subtotal: '19900',
                                discount: '0',
                                tax: '1766',
                                total: '21666',
                              },
                              proration: null,
                            },
                          ],
                        },
                        adjustments: [],
                      },
                      scheduled_change: null,
                      items: [
                        {
                          status: 'active',
                          quantity: 5,
                          recurring: true,
                          created_at: '2024-05-10T12:01:47.199Z',
                          updated_at: '2024-05-10T12:01:47.199Z',
                          previously_billed_at: '2024-05-10T12:01:46.293348Z',
                          next_billed_at: '2024-06-10T12:01:46.293348Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01gsz8ntc6z7npqqp6j4ys0w1w',
                            product_id: 'pro_01gsz4s0w61y0pp88528f1wvvb',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (per seat)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '1000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 100 },
                            import_meta: null,
                            created_at: '2023-02-23T13:51:18.406674Z',
                            updated_at: '2024-04-05T14:29:40.000454Z',
                          },
                          product: {
                            id: 'pro_01gsz4s0w61y0pp88528f1wvvb',
                            name: 'AeroEdit Basic',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Ideal for hobbyist pilots AeroEdit Basic offers flight log creation, editing, basic performance tracking, route planning, and export options.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/oi0r8qNmQzuNpj9pLHcT_basic.png',
                            custom_data: null,
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-02-23T12:43:09.062Z',
                            updated_at: '2024-04-05T15:56:39.477Z',
                          },
                        },
                        {
                          status: 'active',
                          quantity: 1,
                          recurring: true,
                          created_at: '2024-05-10T12:01:47.199Z',
                          updated_at: '2024-05-10T12:01:47.199Z',
                          previously_billed_at: '2024-05-10T12:01:46.293348Z',
                          next_billed_at: '2024-06-10T12:01:46.293348Z',
                          trial_dates: null,
                          price: {
                            id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                            product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            type: 'standard',
                            description: 'Monthly',
                            name: 'Monthly (recurring addon)',
                            tax_mode: 'account_setting',
                            billing_cycle: { frequency: 1, interval: 'month' },
                            trial_period: null,
                            unit_price: { amount: '10000', currency_code: 'USD' },
                            unit_price_overrides: [],
                            custom_data: null,
                            status: 'active',
                            quantity: { minimum: 1, maximum: 100 },
                            import_meta: null,
                            created_at: '2023-06-01T13:31:12.625056Z',
                            updated_at: '2024-04-12T10:42:45.476453Z',
                          },
                          product: {
                            id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                            name: 'Analytics addon',
                            type: 'standard',
                            tax_category: 'standard',
                            description:
                              'Unlock advanced insights into your flight data with enhanced analytics and reporting features.',
                            image_url:
                              'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                            custom_data: null,
                            status: 'active',
                            import_meta: null,
                            created_at: '2023-06-01T13:30:50.302Z',
                            updated_at: '2024-04-05T15:47:17.163Z',
                          },
                        },
                      ],
                      custom_data: null,
                      management_urls: {
                        update_payment_method:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hxh62z5zb2jeebtnrjfkk15b/update-payment-method',
                        cancel:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hxh62z5zb2jeebtnrjfkk15b/cancel',
                        view_subscription:
                          'https://buyer-portal.paddle.com/subscriptions/sub_01hxh62z5zb2jeebtnrjfkk15b/view-subscription',
                      },
                      discount: null,
                      update_summary: {
                        credit: { amount: '0', currency_code: 'USD' },
                        charge: { amount: '21666', currency_code: 'USD' },
                        result: { action: 'charge', amount: '21666', currency_code: 'USD' },
                      },
                      import_meta: null,
                      consent_requirements: [],
                    },
                    meta: { request_id: '03130bfb-77f3-4fa9-b5a6-b31b06139377' },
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
      tags: ['Subscriptions'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/subscriptions/preview-subscription-charge',
        description: 'Preview a one-time charge for a subscription',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionChargeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
