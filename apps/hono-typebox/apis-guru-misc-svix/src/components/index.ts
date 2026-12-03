import { Type, type Static } from 'typebox'

export const AppPortalAccessInSchema = Type.Object({
  featureFlags: Type.Optional(
    Type.Array(
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        maxLength: 256,
        examples: ['cool-new-feature'],
      }),
      { uniqueItems: true, examples: [[]], default: [] },
    ),
  ),
})

export type AppPortalAccessIn = Static<typeof AppPortalAccessInSchema>

export const AppPortalAccessOutSchema = Type.Object({
  token: Type.String({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
  url: Type.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'],
  }),
})

export type AppPortalAccessOut = Static<typeof AppPortalAccessOutSchema>

export const ApplicationInSchema = Type.Object({
  metadata: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
  name: Type.String({ examples: ['My first application'] }),
  rateLimit: Type.Optional(
    Type.Union([Type.Integer({ exclusiveMinimum: 0, examples: [1000] }), Type.Null()]),
  ),
  uid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      }),
      Type.Null(),
    ]),
  ),
})

export type ApplicationIn = Static<typeof ApplicationInSchema>

export const ApplicationOutSchema = Type.Object({
  createdAt: Type.String({ format: 'date-time' }),
  id: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  metadata: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
  name: Type.String({ examples: ['My first application'] }),
  rateLimit: Type.Optional(
    Type.Union([Type.Integer({ exclusiveMinimum: 0, examples: [1000] }), Type.Null()]),
  ),
  uid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      }),
      Type.Null(),
    ]),
  ),
  updatedAt: Type.String({ format: 'date-time' }),
})

export type ApplicationOut = Static<typeof ApplicationOutSchema>

export const ApplicationTokenExpireInSchema = Type.Object({
  expiry: Type.Optional(
    Type.Union([
      Type.Integer({
        minimum: 0,
        maximum: 259200,
        description: 'How many seconds until the old key is expired.',
        examples: [60],
      }),
      Type.Null(),
    ]),
  ),
})

export type ApplicationTokenExpireIn = Static<typeof ApplicationTokenExpireInSchema>

export const BackgroundTaskOpWebhookStatusSchema = Type.Union(
  [Type.Literal('finished'), Type.Literal('failed')],
  { description: 'An enumeration.' },
)

export type BackgroundTaskOpWebhookStatus = Static<typeof BackgroundTaskOpWebhookStatusSchema>

export const BackgroundTaskOpWebhookTypeSchema = Type.Literal('application.stats', {
  description: 'An enumeration.',
})

export type BackgroundTaskOpWebhookType = Static<typeof BackgroundTaskOpWebhookTypeSchema>

export const BackgroundTaskFinishedEventDataSchema = Type.Object({
  data: Type.Object({}),
  status: BackgroundTaskOpWebhookStatusSchema,
  task: BackgroundTaskOpWebhookTypeSchema,
  taskId: Type.String({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
})

export type BackgroundTaskFinishedEventData = Static<typeof BackgroundTaskFinishedEventDataSchema>

export const BackgroundTaskFinishedEventSchema = Type.Object(
  {
    data: BackgroundTaskFinishedEventDataSchema,
    type: Type.Optional(
      Type.Literal('background_task.finished', { default: 'background_task.finished' }),
    ),
  },
  {
    description: 'Sent when a background task finishes.',
    examples: [
      {
        data: {
          data: {
            appStats: [{ appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2', messageDestinations: 343 }],
          },
          status: 'finished',
          task: 'application.stats',
          taskId: 'qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        },
        type: 'background_task.finished',
      },
    ],
  },
)

export type BackgroundTaskFinishedEvent = Static<typeof BackgroundTaskFinishedEventSchema>

export const BackgroundTaskStatusSchema = Type.Union(
  [Type.Literal('running'), Type.Literal('finished'), Type.Literal('failed')],
  { description: 'An enumeration.' },
)

export type BackgroundTaskStatus = Static<typeof BackgroundTaskStatusSchema>

export const BackgroundTaskTypeSchema = Type.Union(
  [
    Type.Literal('endpoint.replay'),
    Type.Literal('endpoint.recover'),
    Type.Literal('application.stats'),
  ],
  { description: 'An enumeration.' },
)

export type BackgroundTaskType = Static<typeof BackgroundTaskTypeSchema>

export const BackgroundTaskOutSchema = Type.Object({
  data: Type.Object({}),
  id: Type.String({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
})

export type BackgroundTaskOut = Static<typeof BackgroundTaskOutSchema>

export const DashboardAccessOutSchema = Type.Object({
  token: Type.String({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
  url: Type.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'],
  }),
})

export type DashboardAccessOut = Static<typeof DashboardAccessOutSchema>

export const EndpointCreatedEventDataSchema = Type.Object({
  appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      }),
      Type.Null(),
    ]),
  ),
  endpointId: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      }),
      Type.Null(),
    ]),
  ),
})

export type EndpointCreatedEventData = Static<typeof EndpointCreatedEventDataSchema>

export const EndpointCreatedEventSchema = Type.Object(
  {
    data: EndpointCreatedEventDataSchema,
    type: Type.Optional(Type.Literal('endpoint.created', { default: 'endpoint.created' })),
  },
  {
    description: 'Sent when an endpoint is created.',
    examples: [
      {
        data: {
          appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          appUid: 'unique-app-identifier',
          endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          endpointUid: 'unique-endpoint-identifier',
        },
        type: 'endpoint.created',
      },
    ],
  },
)

export type EndpointCreatedEvent = Static<typeof EndpointCreatedEventSchema>

export const EndpointDeletedEventDataSchema = Type.Object({
  appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      }),
      Type.Null(),
    ]),
  ),
  endpointId: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      }),
      Type.Null(),
    ]),
  ),
})

export type EndpointDeletedEventData = Static<typeof EndpointDeletedEventDataSchema>

export const EndpointDeletedEventSchema = Type.Object(
  {
    data: EndpointDeletedEventDataSchema,
    type: Type.Optional(Type.Literal('endpoint.deleted', { default: 'endpoint.deleted' })),
  },
  {
    description: 'Sent when an endpoint is deleted.',
    examples: [
      {
        data: {
          appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          appUid: 'unique-app-identifier',
          endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          endpointUid: 'unique-endpoint-identifier',
        },
        type: 'endpoint.deleted',
      },
    ],
  },
)

export type EndpointDeletedEvent = Static<typeof EndpointDeletedEventSchema>

export const EndpointDisabledEventDataSchema = Type.Object({
  appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      }),
      Type.Null(),
    ]),
  ),
  endpointId: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      }),
      Type.Null(),
    ]),
  ),
  failSince: Type.String({ format: 'date-time' }),
})

export type EndpointDisabledEventData = Static<typeof EndpointDisabledEventDataSchema>

export const EndpointDisabledEventSchema = Type.Object(
  {
    data: EndpointDisabledEventDataSchema,
    type: Type.Optional(Type.Literal('endpoint.disabled', { default: 'endpoint.disabled' })),
  },
  {
    description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
    examples: [
      {
        data: {
          appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          appUid: 'unique-app-identifier',
          endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          endpointUid: 'unique-endpoint-identifier',
          failSince: '1970-01-01T00:00:00',
        },
        type: 'endpoint.disabled',
      },
    ],
  },
)

export type EndpointDisabledEvent = Static<typeof EndpointDisabledEventSchema>

export const EndpointHeadersInSchema = Type.Object({
  headers: Type.Record(Type.String(), Type.String(), {
    examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
  }),
})

export type EndpointHeadersIn = Static<typeof EndpointHeadersInSchema>

export const EndpointHeadersOutSchema = Type.Object(
  {
    headers: Type.Record(Type.String(), Type.String(), {
      examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
    }),
    sensitive: Type.Array(Type.String({ examples: ['X-Foobar'] }), {
      uniqueItems: true,
      examples: [['Authorization']],
    }),
  },
  {
    description:
      'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
  },
)

export type EndpointHeadersOut = Static<typeof EndpointHeadersOutSchema>

export const EndpointHeadersPatchInSchema = Type.Object({
  headers: Type.Record(Type.String(), Type.String(), {
    examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
  }),
})

export type EndpointHeadersPatchIn = Static<typeof EndpointHeadersPatchInSchema>

export const EndpointInSchema = Type.Object({
  channels: Type.Optional(
    Type.Union([
      Type.Array(
        Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, examples: ['project_1337'] }),
        {
          minItems: 1,
          maxItems: 10,
          uniqueItems: true,
          description: 'List of message channels this endpoint listens to (omit for all)',
          examples: [['project_123', 'group_2']],
        },
      ),
      Type.Null(),
    ]),
  ),
  description: Type.Optional(Type.String({ examples: ['An example endpoint name'], default: '' })),
  disabled: Type.Optional(Type.Boolean({ examples: [false], default: false })),
  filterTypes: Type.Optional(
    Type.Union([
      Type.Array(
        Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, examples: ['user.signup'] }),
        { minItems: 1, uniqueItems: true, examples: [['user.signup', 'user.deleted']] },
      ),
      Type.Null(),
    ]),
  ),
  metadata: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
  rateLimit: Type.Optional(
    Type.Union([Type.Integer({ minimum: 1, maximum: 65535, examples: [1000] }), Type.Null()]),
  ),
  secret: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
        description:
          "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
        examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
      }),
      Type.Null(),
    ]),
  ),
  uid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      }),
      Type.Null(),
    ]),
  ),
  url: Type.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    examples: ['https://example.com/webhook/'],
  }),
  version: Type.Integer({ exclusiveMinimum: 0, examples: [1] }),
})

export type EndpointIn = Static<typeof EndpointInSchema>

export const MessageStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    description:
      'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
  },
)

export type MessageStatus = Static<typeof MessageStatusSchema>

export const EndpointMessageOutSchema = Type.Object({
  channels: Type.Optional(
    Type.Union([
      Type.Array(
        Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, examples: ['project_1337'] }),
        {
          minItems: 1,
          maxItems: 5,
          uniqueItems: true,
          description: 'List of free-form identifiers that endpoints can filter by',
          examples: [['project_123', 'group_2']],
        },
      ),
      Type.Null(),
    ]),
  ),
  eventId: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the message',
        examples: ['evt_pNZKtWg8Azow'],
      }),
      Type.Null(),
    ]),
  ),
  eventType: Type.String({
    pattern: '^[a-zA-Z0-9\\-_.]+$',
    maxLength: 256,
    examples: ['user.signup'],
  }),
  id: Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  nextAttempt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  payload: Type.Object({}, { examples: [{ email: 'test@example.com', username: 'test_user' }] }),
  status: MessageStatusSchema,
  timestamp: Type.String({ format: 'date-time' }),
})

export type EndpointMessageOut = Static<typeof EndpointMessageOutSchema>

export const EndpointOutSchema = Type.Object({
  channels: Type.Optional(
    Type.Union([
      Type.Array(
        Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, examples: ['project_1337'] }),
        {
          minItems: 1,
          maxItems: 10,
          uniqueItems: true,
          description: 'List of message channels this endpoint listens to (omit for all)',
          examples: [['project_123', 'group_2']],
        },
      ),
      Type.Null(),
    ]),
  ),
  createdAt: Type.String({ format: 'date-time' }),
  description: Type.Optional(Type.String({ examples: ['An example endpoint name'], default: '' })),
  disabled: Type.Optional(Type.Boolean({ examples: [false], default: false })),
  filterTypes: Type.Optional(
    Type.Union([
      Type.Array(
        Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, examples: ['user.signup'] }),
        { minItems: 1, uniqueItems: true, examples: [['user.signup', 'user.deleted']] },
      ),
      Type.Null(),
    ]),
  ),
  id: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  metadata: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
  rateLimit: Type.Optional(
    Type.Union([Type.Integer({ minimum: 1, maximum: 65535, examples: [1000] }), Type.Null()]),
  ),
  uid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      }),
      Type.Null(),
    ]),
  ),
  updatedAt: Type.String({ format: 'date-time' }),
  url: Type.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    examples: ['https://example.com/webhook/'],
  }),
  version: Type.Integer({ exclusiveMinimum: 0, examples: [1] }),
})

export type EndpointOut = Static<typeof EndpointOutSchema>

export const EndpointSecretOutSchema = Type.Object({
  key: Type.String({
    pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
    description:
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
  }),
})

export type EndpointSecretOut = Static<typeof EndpointSecretOutSchema>

export const EndpointSecretRotateInSchema = Type.Object({
  key: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
        description:
          "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
        examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
      }),
      Type.Null(),
    ]),
  ),
})

export type EndpointSecretRotateIn = Static<typeof EndpointSecretRotateInSchema>

export const EndpointStatsSchema = Type.Object({
  fail: Type.Integer(),
  pending: Type.Integer(),
  sending: Type.Integer(),
  success: Type.Integer(),
})

export type EndpointStats = Static<typeof EndpointStatsSchema>

export const EndpointTransformationInSchema = Type.Object({
  code: Type.Optional(Type.Union([Type.String({ minLength: 10, maxLength: 51200 }), Type.Null()])),
  enabled: Type.Optional(Type.Boolean({ default: false })),
})

export type EndpointTransformationIn = Static<typeof EndpointTransformationInSchema>

export const EndpointTransformationOutSchema = Type.Object({
  code: Type.Optional(Type.Union([Type.String({ minLength: 10, maxLength: 51200 }), Type.Null()])),
  enabled: Type.Optional(Type.Boolean({ default: false })),
})

export type EndpointTransformationOut = Static<typeof EndpointTransformationOutSchema>

export const EndpointUpdateSchema = Type.Object({
  channels: Type.Optional(
    Type.Union([
      Type.Array(
        Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, examples: ['project_1337'] }),
        {
          minItems: 1,
          maxItems: 10,
          uniqueItems: true,
          description: 'List of message channels this endpoint listens to (omit for all)',
          examples: [['project_123', 'group_2']],
        },
      ),
      Type.Null(),
    ]),
  ),
  description: Type.Optional(Type.String({ examples: ['An example endpoint name'], default: '' })),
  disabled: Type.Optional(Type.Boolean({ examples: [false], default: false })),
  filterTypes: Type.Optional(
    Type.Union([
      Type.Array(
        Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, examples: ['user.signup'] }),
        { minItems: 1, uniqueItems: true, examples: [['user.signup', 'user.deleted']] },
      ),
      Type.Null(),
    ]),
  ),
  metadata: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
  rateLimit: Type.Optional(
    Type.Union([Type.Integer({ minimum: 1, maximum: 65535, examples: [1000] }), Type.Null()]),
  ),
  uid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      }),
      Type.Null(),
    ]),
  ),
  url: Type.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    examples: ['https://example.com/webhook/'],
  }),
  version: Type.Integer({ exclusiveMinimum: 0, examples: [1] }),
})

export type EndpointUpdate = Static<typeof EndpointUpdateSchema>

export const EndpointUpdatedEventDataSchema = Type.Object({
  appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      }),
      Type.Null(),
    ]),
  ),
  endpointId: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      }),
      Type.Null(),
    ]),
  ),
})

export type EndpointUpdatedEventData = Static<typeof EndpointUpdatedEventDataSchema>

export const EndpointUpdatedEventSchema = Type.Object(
  {
    data: EndpointUpdatedEventDataSchema,
    type: Type.Optional(Type.Literal('endpoint.updated', { default: 'endpoint.updated' })),
  },
  {
    description: 'Sent when an endpoint is updated.',
    examples: [
      {
        data: {
          appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          appUid: 'unique-app-identifier',
          endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          endpointUid: 'unique-endpoint-identifier',
        },
        type: 'endpoint.updated',
      },
    ],
  },
)

export type EndpointUpdatedEvent = Static<typeof EndpointUpdatedEventSchema>

export const EventTypeInSchema = Type.Object({
  archived: Type.Optional(Type.Boolean({ examples: [false], default: false })),
  description: Type.String({ examples: ['A user has signed up'] }),
  featureFlag: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        maxLength: 256,
        examples: ['cool-new-feature'],
      }),
      Type.Null(),
    ]),
  ),
  name: Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, examples: ['user.signup'] }),
  schemas: Type.Optional(
    Type.Union([
      Type.Record(
        Type.String(),
        Type.Object(
          {},
          {
            examples: [
              {
                description: 'An invoice was paid by a user',
                properties: {
                  invoiceId: { description: 'The invoice id', type: 'string' },
                  userId: { description: 'The user id', type: 'string' },
                },
                required: ['invoiceId', 'userId'],
                title: 'Invoice Paid Event',
                type: 'object',
              },
            ],
          },
        ),
        {
          description: 'The schema for the event type for a specific version as a JSON schema.',
          examples: [
            {
              '1': {
                description: 'An invoice was paid by a user',
                properties: {
                  invoiceId: { description: 'The invoice id', type: 'string' },
                  userId: { description: 'The user id', type: 'string' },
                },
                required: ['invoiceId', 'userId'],
                title: 'Invoice Paid Event',
                type: 'object',
              },
            },
          ],
        },
      ),
      Type.Null(),
    ]),
  ),
})

export type EventTypeIn = Static<typeof EventTypeInSchema>

export const EventTypeOutSchema = Type.Object({
  archived: Type.Optional(Type.Boolean({ examples: [false], default: false })),
  createdAt: Type.String({ format: 'date-time' }),
  description: Type.String({ examples: ['A user has signed up'] }),
  featureFlag: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        maxLength: 256,
        examples: ['cool-new-feature'],
      }),
      Type.Null(),
    ]),
  ),
  name: Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, examples: ['user.signup'] }),
  schemas: Type.Optional(
    Type.Union([
      Type.Record(
        Type.String(),
        Type.Object(
          {},
          {
            examples: [
              {
                description: 'An invoice was paid by a user',
                properties: {
                  invoiceId: { description: 'The invoice id', type: 'string' },
                  userId: { description: 'The user id', type: 'string' },
                },
                required: ['invoiceId', 'userId'],
                title: 'Invoice Paid Event',
                type: 'object',
              },
            ],
          },
        ),
        {
          description: 'The schema for the event type for a specific version as a JSON schema.',
          examples: [
            {
              '1': {
                description: 'An invoice was paid by a user',
                properties: {
                  invoiceId: { description: 'The invoice id', type: 'string' },
                  userId: { description: 'The user id', type: 'string' },
                },
                required: ['invoiceId', 'userId'],
                title: 'Invoice Paid Event',
                type: 'object',
              },
            },
          ],
        },
      ),
      Type.Null(),
    ]),
  ),
  updatedAt: Type.String({ format: 'date-time' }),
})

export type EventTypeOut = Static<typeof EventTypeOutSchema>

export const EventTypeUpdateSchema = Type.Object({
  archived: Type.Optional(Type.Boolean({ examples: [false], default: false })),
  description: Type.String({ examples: ['A user has signed up'] }),
  featureFlag: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        maxLength: 256,
        examples: ['cool-new-feature'],
      }),
      Type.Null(),
    ]),
  ),
  schemas: Type.Optional(
    Type.Union([
      Type.Record(
        Type.String(),
        Type.Object(
          {},
          {
            examples: [
              {
                description: 'An invoice was paid by a user',
                properties: {
                  invoiceId: { description: 'The invoice id', type: 'string' },
                  userId: { description: 'The user id', type: 'string' },
                },
                required: ['invoiceId', 'userId'],
                title: 'Invoice Paid Event',
                type: 'object',
              },
            ],
          },
        ),
        {
          description: 'The schema for the event type for a specific version as a JSON schema.',
          examples: [
            {
              '1': {
                description: 'An invoice was paid by a user',
                properties: {
                  invoiceId: { description: 'The invoice id', type: 'string' },
                  userId: { description: 'The user id', type: 'string' },
                },
                required: ['invoiceId', 'userId'],
                title: 'Invoice Paid Event',
                type: 'object',
              },
            },
          ],
        },
      ),
      Type.Null(),
    ]),
  ),
})

export type EventTypeUpdate = Static<typeof EventTypeUpdateSchema>

export const ValidationErrorSchema = Type.Object({
  loc: Type.Array(Type.String()),
  msg: Type.String(),
  type: Type.String(),
})

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object({
  detail: Type.Optional(Type.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const HttpErrorOutSchema = Type.Object({ code: Type.String(), detail: Type.String() })

export type HttpErrorOut = Static<typeof HttpErrorOutSchema>

export const IntegrationInSchema = Type.Object({
  name: Type.String({ examples: ['Example Integration'] }),
})

export type IntegrationIn = Static<typeof IntegrationInSchema>

export const IntegrationKeyOutSchema = Type.Object({
  key: Type.String({ examples: ['integsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
})

export type IntegrationKeyOut = Static<typeof IntegrationKeyOutSchema>

export const IntegrationOutSchema = Type.Object({
  createdAt: Type.String({ format: 'date-time' }),
  id: Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  name: Type.String({ examples: ['Example Integration'] }),
  updatedAt: Type.String({ format: 'date-time' }),
})

export type IntegrationOut = Static<typeof IntegrationOutSchema>

export const IntegrationUpdateSchema = Type.Object({
  name: Type.String({ examples: ['Example Integration'] }),
})

export type IntegrationUpdate = Static<typeof IntegrationUpdateSchema>

export const ListResponseApplicationOutSchema = Type.Object({
  data: Type.Array(ApplicationOutSchema),
  done: Type.Boolean(),
  iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
  prevIterator: Type.Optional(Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()])),
})

export type ListResponseApplicationOut = Static<typeof ListResponseApplicationOutSchema>

export const ListResponseBackgroundTaskOutSchema = Type.Object({
  data: Type.Array(BackgroundTaskOutSchema),
  done: Type.Boolean(),
  iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
  prevIterator: Type.Optional(Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()])),
})

export type ListResponseBackgroundTaskOut = Static<typeof ListResponseBackgroundTaskOutSchema>

export const ListResponseEndpointMessageOutSchema = Type.Object({
  data: Type.Array(EndpointMessageOutSchema),
  done: Type.Boolean(),
  iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
  prevIterator: Type.Optional(Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()])),
})

export type ListResponseEndpointMessageOut = Static<typeof ListResponseEndpointMessageOutSchema>

export const ListResponseEndpointOutSchema = Type.Object({
  data: Type.Array(EndpointOutSchema),
  done: Type.Boolean(),
  iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
  prevIterator: Type.Optional(Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()])),
})

export type ListResponseEndpointOut = Static<typeof ListResponseEndpointOutSchema>

export const ListResponseEventTypeOutSchema = Type.Object({
  data: Type.Array(EventTypeOutSchema),
  done: Type.Boolean(),
  iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
  prevIterator: Type.Optional(Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()])),
})

export type ListResponseEventTypeOut = Static<typeof ListResponseEventTypeOutSchema>

export const ListResponseIntegrationOutSchema = Type.Object({
  data: Type.Array(IntegrationOutSchema),
  done: Type.Boolean(),
  iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
})

export type ListResponseIntegrationOut = Static<typeof ListResponseIntegrationOutSchema>

export const MessageAttemptTriggerTypeSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  description: 'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1',
})

export type MessageAttemptTriggerType = Static<typeof MessageAttemptTriggerTypeSchema>

export const MessageAttemptEndpointOutSchema = Type.Object({
  endpointId: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  id: Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  msgId: Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  response: Type.String({ examples: ['{}'] }),
  responseStatusCode: Type.Integer({ examples: [200] }),
  status: MessageStatusSchema,
  timestamp: Type.String({ format: 'date-time' }),
  triggerType: MessageAttemptTriggerTypeSchema,
  url: Type.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    examples: ['https://example.com/webhook/'],
  }),
})

export type MessageAttemptEndpointOut = Static<typeof MessageAttemptEndpointOutSchema>

export const ListResponseMessageAttemptEndpointOutSchema = Type.Object({
  data: Type.Array(MessageAttemptEndpointOutSchema),
  done: Type.Boolean(),
  iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
  prevIterator: Type.Optional(Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()])),
})

export type ListResponseMessageAttemptEndpointOut = Static<
  typeof ListResponseMessageAttemptEndpointOutSchema
>

export const MessageAttemptOutSchema = Type.Object({
  endpointId: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  id: Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  msgId: Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  response: Type.String({ examples: ['{}'] }),
  responseStatusCode: Type.Integer({ examples: [200] }),
  status: MessageStatusSchema,
  timestamp: Type.String({ format: 'date-time' }),
  triggerType: MessageAttemptTriggerTypeSchema,
  url: Type.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    examples: ['https://example.com/webhook/'],
  }),
})

export type MessageAttemptOut = Static<typeof MessageAttemptOutSchema>

export const ListResponseMessageAttemptOutSchema = Type.Object({
  data: Type.Array(MessageAttemptOutSchema),
  done: Type.Boolean(),
  iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
  prevIterator: Type.Optional(Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()])),
})

export type ListResponseMessageAttemptOut = Static<typeof ListResponseMessageAttemptOutSchema>

export const MessageEndpointOutSchema = Type.Object({
  channels: Type.Optional(
    Type.Union([
      Type.Array(
        Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, examples: ['project_1337'] }),
        {
          minItems: 1,
          maxItems: 10,
          uniqueItems: true,
          description: 'List of message channels this endpoint listens to (omit for all)',
          examples: [['project_123', 'group_2']],
        },
      ),
      Type.Null(),
    ]),
  ),
  createdAt: Type.String({ format: 'date-time' }),
  description: Type.Optional(Type.String({ examples: ['An example endpoint name'], default: '' })),
  disabled: Type.Optional(Type.Boolean({ examples: [false], default: false })),
  filterTypes: Type.Optional(
    Type.Union([
      Type.Array(
        Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, examples: ['user.signup'] }),
        { minItems: 1, uniqueItems: true, examples: [['user.signup', 'user.deleted']] },
      ),
      Type.Null(),
    ]),
  ),
  id: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  metadata: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
  nextAttempt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  rateLimit: Type.Optional(
    Type.Union([Type.Integer({ minimum: 1, maximum: 65535, examples: [1000] }), Type.Null()]),
  ),
  status: MessageStatusSchema,
  uid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      }),
      Type.Null(),
    ]),
  ),
  url: Type.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    examples: ['https://example.com/webhook/'],
  }),
  version: Type.Integer({ exclusiveMinimum: 0, examples: [1] }),
})

export type MessageEndpointOut = Static<typeof MessageEndpointOutSchema>

export const ListResponseMessageEndpointOutSchema = Type.Object({
  data: Type.Array(MessageEndpointOutSchema),
  done: Type.Boolean(),
  iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
})

export type ListResponseMessageEndpointOut = Static<typeof ListResponseMessageEndpointOutSchema>

export const MessageOutSchema = Type.Object({
  channels: Type.Optional(
    Type.Union([
      Type.Array(
        Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, examples: ['project_1337'] }),
        {
          minItems: 1,
          maxItems: 5,
          uniqueItems: true,
          description: 'List of free-form identifiers that endpoints can filter by',
          examples: [['project_123', 'group_2']],
        },
      ),
      Type.Null(),
    ]),
  ),
  eventId: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the message',
        examples: ['evt_pNZKtWg8Azow'],
      }),
      Type.Null(),
    ]),
  ),
  eventType: Type.String({
    pattern: '^[a-zA-Z0-9\\-_.]+$',
    maxLength: 256,
    examples: ['user.signup'],
  }),
  id: Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  payload: Type.Object({}, { examples: [{ email: 'test@example.com', username: 'test_user' }] }),
  timestamp: Type.String({ format: 'date-time' }),
})

export type MessageOut = Static<typeof MessageOutSchema>

export const ListResponseMessageOutSchema = Type.Object({
  data: Type.Array(MessageOutSchema),
  done: Type.Boolean(),
  iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
  prevIterator: Type.Optional(Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()])),
})

export type ListResponseMessageOut = Static<typeof ListResponseMessageOutSchema>

export const MessageAttemptFailedDataSchema = Type.Object({
  id: Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  responseStatusCode: Type.Integer({ examples: [500] }),
  timestamp: Type.String({ format: 'date-time' }),
})

export type MessageAttemptFailedData = Static<typeof MessageAttemptFailedDataSchema>

export const MessageAttemptExhaustedEventDataSchema = Type.Object({
  appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      }),
      Type.Null(),
    ]),
  ),
  endpointId: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  lastAttempt: MessageAttemptFailedDataSchema,
  msgEventId: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the message',
        examples: ['evt_pNZKtWg8Azow'],
      }),
      Type.Null(),
    ]),
  ),
  msgId: Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
})

export type MessageAttemptExhaustedEventData = Static<typeof MessageAttemptExhaustedEventDataSchema>

export const MessageAttemptExhaustedEventSchema = Type.Object(
  {
    data: MessageAttemptExhaustedEventDataSchema,
    type: Type.Optional(
      Type.Literal('message.attempt.exhausted', { default: 'message.attempt.exhausted' }),
    ),
  },
  {
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
    examples: [
      {
        data: {
          appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          appUid: 'unique-app-identifier',
          endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          lastAttempt: {
            id: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2',
            responseStatusCode: 500,
            timestamp: '1970-01-01T00:00:00',
          },
          msgEventId: 'unique-msg-identifier',
          msgId: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        },
        type: 'message.attempt.exhausted',
      },
    ],
  },
)

export type MessageAttemptExhaustedEvent = Static<typeof MessageAttemptExhaustedEventSchema>

export const MessageAttemptFailingEventDataSchema = Type.Object({
  appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      }),
      Type.Null(),
    ]),
  ),
  endpointId: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  lastAttempt: MessageAttemptFailedDataSchema,
  msgEventId: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the message',
        examples: ['evt_pNZKtWg8Azow'],
      }),
      Type.Null(),
    ]),
  ),
  msgId: Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
})

export type MessageAttemptFailingEventData = Static<typeof MessageAttemptFailingEventDataSchema>

export const MessageAttemptFailingEventSchema = Type.Object(
  {
    data: MessageAttemptFailingEventDataSchema,
    type: Type.Optional(
      Type.Literal('message.attempt.failing', { default: 'message.attempt.failing' }),
    ),
  },
  {
    description:
      "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
    examples: [
      {
        data: {
          appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          appUid: 'unique-app-identifier',
          endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          lastAttempt: {
            id: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2',
            responseStatusCode: 500,
            timestamp: '1970-01-01T00:00:00',
          },
          msgEventId: 'unique-msg-identifier',
          msgId: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        },
        type: 'message.attempt.failing',
      },
    ],
  },
)

export type MessageAttemptFailingEvent = Static<typeof MessageAttemptFailingEventSchema>

export const MessageInSchema = Type.Object({
  application: Type.Optional(Type.Union([ApplicationInSchema, Type.Null()])),
  channels: Type.Optional(
    Type.Union([
      Type.Array(
        Type.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, examples: ['project_1337'] }),
        {
          minItems: 1,
          maxItems: 5,
          uniqueItems: true,
          description: 'List of free-form identifiers that endpoints can filter by',
          examples: [['project_123', 'group_2']],
        },
      ),
      Type.Null(),
    ]),
  ),
  eventId: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        description: 'Optional unique identifier for the message',
        examples: ['evt_pNZKtWg8Azow'],
      }),
      Type.Null(),
    ]),
  ),
  eventType: Type.String({
    pattern: '^[a-zA-Z0-9\\-_.]+$',
    maxLength: 256,
    examples: ['user.signup'],
  }),
  payload: Type.Object({}, { examples: [{ email: 'test@example.com', username: 'test_user' }] }),
  payloadRetentionPeriod: Type.Optional(
    Type.Integer({
      minimum: 5,
      maximum: 90,
      description: 'The retention period for the payload (in days).',
      examples: [90],
      default: 90,
    }),
  ),
})

export type MessageIn = Static<typeof MessageInSchema>

export const OrderingSchema = Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
  description: 'Defines the ordering in a listing of results.',
})

export type Ordering = Static<typeof OrderingSchema>

export const RecoverInSchema = Type.Object({
  since: Type.String({ format: 'date-time' }),
  until: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
})

export type RecoverIn = Static<typeof RecoverInSchema>

export const RecoverOutSchema = Type.Object({
  id: Type.String({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: BackgroundTaskStatusSchema,
  task: Type.Optional(Type.Literal('endpoint.recover', { default: 'endpoint.recover' })),
})

export type RecoverOut = Static<typeof RecoverOutSchema>

export const ReplayInSchema = Type.Object({
  since: Type.String({ format: 'date-time' }),
  until: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
})

export type ReplayIn = Static<typeof ReplayInSchema>

export const ReplayOutSchema = Type.Object({
  id: Type.String({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: BackgroundTaskStatusSchema,
  task: Type.Optional(Type.Literal('endpoint.replay', { default: 'endpoint.replay' })),
})

export type ReplayOut = Static<typeof ReplayOutSchema>

export const StatusCodeClassSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(100),
    Type.Literal(200),
    Type.Literal(300),
    Type.Literal(400),
    Type.Literal(500),
  ],
  {
    description:
      'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
  },
)

export type StatusCodeClass = Static<typeof StatusCodeClassSchema>

export const WebhookTypesSchema = Type.Object(
  {
    a: EndpointDisabledEventSchema,
    a1: MessageAttemptFailingEventSchema,
    a2: BackgroundTaskFinishedEventSchema,
    b: EndpointCreatedEventSchema,
    c: EndpointUpdatedEventSchema,
    d: EndpointDeletedEventSchema,
    e: MessageAttemptExhaustedEventSchema,
  },
  { description: 'All of the webhook types that we support' },
)

export type WebhookTypes = Static<typeof WebhookTypesSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
