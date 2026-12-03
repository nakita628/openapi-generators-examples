import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  NotificationSettingTrafficSourceSchema,
  NotificationSettingSchema,
  NotificationSettingCreateSchema,
  NotificationSettingUpdateSchema,
} from '../components'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification-settings',
    describeRoute({
      operationId: 'list-notification-settings',
      summary: 'List notification settings',
      description: 'Returns a paginated list of notification settings (notification destinations).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(NotificationSettingSchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List notification settings (200)': {
                  summary: 'List notification settings (200)',
                  value: {
                    data: [
                      {
                        id: 'ntfset_01gkpjp8bkm3tm53kdgkx6sms7',
                        description: 'Slack notifications',
                        type: 'url',
                        destination: 'https://hooks.slack.com/example',
                        active: true,
                        api_version: 1,
                        include_sensitive_fields: false,
                        traffic_source: 'all',
                        subscribed_events: [
                          {
                            name: 'transaction.billed',
                            description: 'Occurs when a transaction is billed.',
                            group: 'Transaction',
                            available_versions: [1],
                          },
                          {
                            name: 'transaction.canceled',
                            description: 'Occurs when a transaction is canceled.',
                            group: 'Transaction',
                            available_versions: [1],
                          },
                          {
                            name: 'transaction.completed',
                            description: 'Occurs when a transaction is completed.',
                            group: 'Transaction',
                            available_versions: [1],
                          },
                          {
                            name: 'transaction.created',
                            description: 'Occurs when a transaction is created.',
                            group: 'Transaction',
                            available_versions: [1],
                          },
                          {
                            name: 'transaction.payment_failed',
                            description: 'Occurs when a payment fails for a transaction.',
                            group: 'Transaction',
                            available_versions: [1],
                          },
                          {
                            name: 'transaction.ready',
                            description: 'Occurs when a transaction is ready.',
                            group: 'Transaction',
                            available_versions: [1],
                          },
                          {
                            name: 'transaction.updated',
                            description: 'Occurs when a transaction is updated.',
                            group: 'Transaction',
                            available_versions: [1],
                          },
                          {
                            name: 'subscription.activated',
                            description: 'Occurs when a subscription is activated.',
                            group: 'Subscription',
                            available_versions: [1],
                          },
                          {
                            name: 'subscription.canceled',
                            description: 'Occurs when a subscription is canceled.',
                            group: 'Subscription',
                            available_versions: [1],
                          },
                          {
                            name: 'subscription.created',
                            description: 'Occurs when a subscription is created.',
                            group: 'Subscription',
                            available_versions: [1],
                          },
                          {
                            name: 'subscription.past_due',
                            description: 'Occurs when a subscription is past due.',
                            group: 'Subscription',
                            available_versions: [1],
                          },
                          {
                            name: 'subscription.paused',
                            description: 'Occurs when a subscription is paused.',
                            group: 'Subscription',
                            available_versions: [1],
                          },
                          {
                            name: 'subscription.resumed',
                            description: 'Occurs when a subscription is resumed.',
                            group: 'Subscription',
                            available_versions: [1],
                          },
                          {
                            name: 'subscription.trialing',
                            description: 'Occurs when a subscription is trialing.',
                            group: 'Subscription',
                            available_versions: [1],
                          },
                          {
                            name: 'subscription.updated',
                            description: 'Occurs when a subscription is updated.',
                            group: 'Subscription',
                            available_versions: [1],
                          },
                        ],
                        endpoint_secret_key:
                          'pdl_ntfset_01gkpjp8bkm3tm53kdgkx6sms7_6h3qd3uFSi9YCD3OLYAShQI90XTI5vEI',
                      },
                    ],
                    meta: {
                      pagination: {
                        per_page: 200,
                        estimated_total: 1,
                        next: 'https://api.paddle.com/notification-settings?after=ntfset_01gt21c5pdx9q1e4mh1xrsjjn6',
                        has_more: false,
                      },
                      request_id: '237fec70-9edb-4d93-90d9-e19ffa8bfe48',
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
      tags: ['Notification settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notification-settings/list-notification-settings',
        description: 'List notification settings',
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          traffic_source: Schema.optionalKey(NotificationSettingTrafficSourceSchema),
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
    '/notification-settings',
    describeRoute({
      operationId: 'create-notification-setting',
      summary: 'Create a notification setting',
      description:
        "Creates a new notification setting (notification destination).\n\nPass an array of event type names to `subscribed_events` to say which events you'd like to subscribe to. Paddle responds with the full event type object for each event type.\n\nIf successful, your response includes a copy of the new notification setting entity. Use the returned `endpoint_secret_key` for webhook signature verification.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: NotificationSettingSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Create a notification setting (201)': {
                  summary: 'Create a notification setting (201)',
                  value: {
                    data: {
                      id: 'ntfset_01gkpjp8bkm3tm53kdgkx6sms7',
                      description: 'Slack notifications',
                      type: 'url',
                      destination: 'https://hooks.slack.com/example',
                      active: true,
                      api_version: 1,
                      include_sensitive_fields: false,
                      traffic_source: 'all',
                      subscribed_events: [
                        {
                          name: 'transaction.billed',
                          description: 'Occurs when a transaction is billed.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.canceled',
                          description: 'Occurs when a transaction is canceled.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.completed',
                          description: 'Occurs when a transaction is completed.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.created',
                          description: 'Occurs when a transaction is created.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.payment_failed',
                          description: 'Occurs when a payment fails for a transaction.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.ready',
                          description: 'Occurs when a transaction is ready.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.updated',
                          description: 'Occurs when a transaction is updated.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.activated',
                          description: 'Occurs when a subscription is activated.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.canceled',
                          description: 'Occurs when a subscription is canceled.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.created',
                          description: 'Occurs when a subscription is created.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.past_due',
                          description: 'Occurs when a subscription is past due.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.paused',
                          description: 'Occurs when a subscription is paused.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.resumed',
                          description: 'Occurs when a subscription is resumed.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.trialing',
                          description: 'Occurs when a subscription is trialing.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.updated',
                          description: 'Occurs when a subscription is updated.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                      ],
                      endpoint_secret_key:
                        'pdl_ntfset_01gkpjp8bkm3tm53kdgkx6sms7_6h3qd3uFSi9YCD3OLYAShQI90XTI5vEI',
                    },
                    meta: { request_id: 'fd55d51a-6242-4645-8572-af2a8b6f41b6' },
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
      tags: ['Notification settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notification-settings/create-notification-setting',
        description: 'Create a notification setting',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(NotificationSettingCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification-settings/:notification_setting_id',
    describeRoute({
      operationId: 'get-notification-setting',
      summary: 'Get a notification setting',
      description: 'Returns a notification setting (notification destination) using its ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: NotificationSettingSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a notification setting (200)': {
                  summary: 'Get a notification setting (200)',
                  value: {
                    data: {
                      id: 'ntfset_01gkpjp8bkm3tm53kdgkx6sms7',
                      description: 'Slack notifications',
                      type: 'url',
                      destination: 'https://hooks.slack.com/example',
                      active: true,
                      api_version: 1,
                      include_sensitive_fields: false,
                      traffic_source: 'all',
                      subscribed_events: [
                        {
                          name: 'transaction.billed',
                          description: 'Occurs when a transaction is billed.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.canceled',
                          description: 'Occurs when a transaction is canceled.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.completed',
                          description: 'Occurs when a transaction is completed.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.created',
                          description: 'Occurs when a transaction is created.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.payment_failed',
                          description: 'Occurs when a payment fails for a transaction.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.ready',
                          description: 'Occurs when a transaction is ready.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.updated',
                          description: 'Occurs when a transaction is updated.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.activated',
                          description: 'Occurs when a subscription is activated.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.canceled',
                          description: 'Occurs when a subscription is canceled.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.created',
                          description: 'Occurs when a subscription is created.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.past_due',
                          description: 'Occurs when a subscription is past due.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.paused',
                          description: 'Occurs when a subscription is paused.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.resumed',
                          description: 'Occurs when a subscription is resumed.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.trialing',
                          description: 'Occurs when a subscription is trialing.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.updated',
                          description: 'Occurs when a subscription is updated.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                      ],
                      endpoint_secret_key:
                        'pdl_ntfset_01gkpjp8bkm3tm53kdgkx6sms7_6h3qd3uFSi9YCD3OLYAShQI90XTI5vEI',
                    },
                    meta: { request_id: 'c45900af-c48b-46cd-a917-126e433feb21' },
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
      tags: ['Notification settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notification-settings/get-notification-setting',
        description: 'Get a notification setting',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ notification_setting_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification-settings/:notification_setting_id',
    describeRoute({
      operationId: 'delete-notification-setting',
      summary: 'Delete a notification setting',
      description:
        "Deletes a notification setting (notification destination) using its ID.\n\nWhen you delete a notification setting, it's permanently removed from your account. Paddle stops sending events to your destination, and you'll lose access to all the logs for this notification setting.\n\nThere's no way to recover a deleted notification setting. Deactivate a notification setting using the update notification setting operation if you'll need access to the logs or want to reactivate later on.",
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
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
      tags: ['Notification settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notification-settings/delete-notification-setting',
        description: 'Delete a notification setting',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ notification_setting_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification-settings/:notification_setting_id',
    describeRoute({
      operationId: 'update-notification-setting',
      summary: 'Update a notification setting',
      description:
        "Updates a notification setting (notification destination) using its ID.\n\nWhen updating subscribed events, send the complete list of event types that you'd like to subscribe to — including existing event types. If you omit event types, they're removed from the notification setting.\n\nYou only need to pass an event type name. Paddle responds with the full event type object for each event type.\n\nIf successful, your response includes a copy of the updated notification setting entity.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: NotificationSettingSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update a notification setting (200)': {
                  summary: 'Update a notification setting (200)',
                  value: {
                    data: {
                      id: 'ntfset_01gkpjp8bkm3tm53kdgkx6sms7',
                      description: 'Slack notifications (old)',
                      type: 'url',
                      destination: 'https://hooks.slack.com/example',
                      active: false,
                      api_version: 1,
                      include_sensitive_fields: false,
                      traffic_source: 'all',
                      subscribed_events: [
                        {
                          name: 'transaction.billed',
                          description: 'Occurs when a transaction is billed.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.canceled',
                          description: 'Occurs when a transaction is canceled.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.completed',
                          description: 'Occurs when a transaction is completed.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.created',
                          description: 'Occurs when a transaction is created.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.payment_failed',
                          description: 'Occurs when a payment fails for a transaction.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.ready',
                          description: 'Occurs when a transaction is ready.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'transaction.updated',
                          description: 'Occurs when a transaction is updated.',
                          group: 'Transaction',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.activated',
                          description: 'Occurs when a subscription is activated.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.canceled',
                          description: 'Occurs when a subscription is canceled.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.created',
                          description: 'Occurs when a subscription is created.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.past_due',
                          description: 'Occurs when a subscription is past due.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.paused',
                          description: 'Occurs when a subscription is paused.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.resumed',
                          description: 'Occurs when a subscription is resumed.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.trialing',
                          description: 'Occurs when a subscription is trialing.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                        {
                          name: 'subscription.updated',
                          description: 'Occurs when a subscription is updated.',
                          group: 'Subscription',
                          available_versions: [1],
                        },
                      ],
                      endpoint_secret_key:
                        'pdl_ntfset_01gkpjp8bkm3tm53kdgkx6sms7_6h3qd3uFSi9YCD3OLYAShQI90XTI5vEI',
                    },
                    meta: { request_id: 'be464f91-8050-49df-a351-994b25da3714' },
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
      tags: ['Notification settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notification-settings/update-notification-setting',
        description: 'Update a notification setting',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ notification_setting_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(NotificationSettingUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
