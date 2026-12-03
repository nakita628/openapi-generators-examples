import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Array(NotificationSettingSchema),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String()),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          traffic_source: Type.Optional(NotificationSettingTrafficSourceSchema),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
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
                toStandardSchemaV1(
                  Type.Object({ data: NotificationSettingSchema, meta: MetaSchema }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      tags: ['Notification settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notification-settings/create-notification-setting',
        description: 'Create a notification setting',
      },
    }),
    validator('json', toStandardSchemaV1(NotificationSettingCreateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({ data: NotificationSettingSchema, meta: MetaSchema }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      tags: ['Notification settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notification-settings/get-notification-setting',
        description: 'Get a notification setting',
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ notification_setting_id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      tags: ['Notification settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notification-settings/delete-notification-setting',
        description: 'Delete a notification setting',
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ notification_setting_id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({ data: NotificationSettingSchema, meta: MetaSchema }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      tags: ['Notification settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/notification-settings/update-notification-setting',
        description: 'Update a notification setting',
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ notification_setting_id: Type.String() }))),
    validator('json', toStandardSchemaV1(NotificationSettingUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
