import { t } from 'elysia'

export const EndpointCreatedEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    endpointUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-ep-identifier',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Sent when an endpoint is created, updated, or deleted' },
)

export const EndpointCreatedEventSchema = t.Object(
  {
    data: EndpointCreatedEventDataSchema,
    type: t.Literal('endpoint.created', { default: 'endpoint.created' }),
  },
  { description: 'Sent when an endpoint is created.' },
)

export const EndpointDeletedEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    endpointUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-ep-identifier',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Sent when an endpoint is created, updated, or deleted' },
)

export const EndpointDeletedEventSchema = t.Object(
  {
    data: EndpointDeletedEventDataSchema,
    type: t.Literal('endpoint.deleted', { default: 'endpoint.deleted' }),
  },
  { description: 'Sent when an endpoint is deleted.' },
)

export const EndpointDisabledEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    endpointUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-ep-identifier',
        }),
        t.Null(),
      ]),
    ),
    failSince: t.Date(),
  },
  {
    description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
  },
)

export const EndpointDisabledEventSchema = t.Object(
  {
    data: EndpointDisabledEventDataSchema,
    type: t.Literal('endpoint.disabled', { default: 'endpoint.disabled' }),
  },
  {
    description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
  },
)

export const EndpointUpdatedEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    endpointUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-ep-identifier',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Sent when an endpoint is created, updated, or deleted' },
)

export const EndpointUpdatedEventSchema = t.Object(
  {
    data: EndpointUpdatedEventDataSchema,
    type: t.Literal('endpoint.updated', { default: 'endpoint.updated' }),
  },
  { description: 'Sent when an endpoint is updated.' },
)

export const MessageAttempetLastSchema = t.Object({
  id: t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
  responseStatusCode: t.Integer({ format: 'int16', maximum: 9007199254740991 }),
  timestamp: t.Date(),
})

export const MessageAttemptExhaustedEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
        }),
        t.Null(),
      ]),
    ),
    msgId: t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    msgEventId: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-msg-identifier',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    lastAttempt: MessageAttempetLastSchema,
  },
  {
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
  },
)

export const MessageAttemptExhaustedEventSchema = t.Object(
  {
    data: MessageAttemptExhaustedEventDataSchema,
    type: t.Literal('message.attempt.exhausted', { default: 'message.attempt.exhausted' }),
  },
  {
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
  },
)

export const MessageAttemptFailingEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
        }),
        t.Null(),
      ]),
    ),
    msgId: t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    msgEventId: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-msg-identifier',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    lastAttempt: MessageAttempetLastSchema,
  },
  {
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
  },
)

export const MessageAttemptFailingEventSchema = t.Object(
  {
    data: MessageAttemptFailingEventDataSchema,
    type: t.Literal('message.attempt.failing', { default: 'message.attempt.failing' }),
  },
  {
    description:
      "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
  },
)

export const MessageAttemptRecoveredEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
        }),
        t.Null(),
      ]),
    ),
    msgId: t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    msgEventId: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-msg-identifier',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    lastAttempt: MessageAttempetLastSchema,
  },
  {
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
  },
)

export const MessageAttemptRecoveredEventSchema = t.Object(
  {
    data: MessageAttemptRecoveredEventDataSchema,
    type: t.Literal('message.attempt.recovered', { default: 'message.attempt.recovered' }),
  },
  {
    description:
      'Sent on a successful dispatch after an earlier failure op webhook has already been sent.',
  },
)

export const HttpErrorOutSchema = t.Object(
  { code: t.String(), detail: t.String() },
  { title: 'HttpError' },
)

export const ValidationErrorItemSchema = t.Object(
  {
    loc: t.Array(t.String(), {
      description:
        'The location as a [`Vec`] of [`String`]s -- often in the form `["body", "field_name"]`, `["query", "field_name"]`, etc. They may, however, be arbitrarily deep.',
    }),
    msg: t.String({ description: 'The message accompanying the validation error item.' }),
    type: t.String({
      description:
        'The type of error, often "type_error" or "value_error", but sometimes with more context like as "value_error.number.not_ge"',
    }),
  },
  {
    description:
      'Validation errors have their own schema to provide context for invalid requests eg. mismatched types and out of bounds values. There may be any number of these per 422 UNPROCESSABLE ENTITY error.',
  },
)

export const HTTPValidationErrorSchema = t.Object({ detail: t.Array(ValidationErrorItemSchema) })

export const ApplicationInSchema = t.Object({
  name: t.String({ minLength: 1, example: 'My first application' }),
  throttleRate: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint16',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
      }),
      t.Null(),
    ]),
  ),
  uid: t.Optional(
    t.Union([
      t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'unique-app-identifier',
        description: 'Optional unique identifier for the application',
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(t.Record(t.String(), t.String(), { default: {} })),
})

export const AppPortalAccessInSchema = t.Object({
  featureFlags: t.Optional(
    t.Array(
      t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'cool-new-feature' }),
      {
        uniqueItems: true,
        example: [],
        description: 'The set of feature flags the created token will have access to.',
      },
    ),
  ),
  application: t.Optional(ApplicationInSchema),
})

export const AppPortalAccessOutSchema = t.Object({
  url: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    example: 'https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl',
  }),
  token: t.String({ example: 'appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O' }),
})

export const ApplicationOutSchema = t.Object({
  uid: t.Optional(
    t.Union([
      t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'unique-app-identifier',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ example: 'My first application' }),
  throttleRate: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint16',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
      }),
      t.Null(),
    ]),
  ),
  id: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  metadata: t.Record(t.String(), t.String()),
})

export const OrderingSchema = t.UnionEnum(['ascending', 'descending'], {
  description: 'Defines the ordering in a listing of results.',
  default: undefined,
})

export const ListResponseApplicationOutSchema = t.Object({
  data: t.Array(ApplicationOutSchema),
  iterator: t.Optional(t.Union([t.String({ example: 'iterator' }), t.Null()])),
  prevIterator: t.Optional(t.Union([t.String({ example: '-iterator' }), t.Null()])),
  done: t.Boolean(),
})

export const ApplicationPatchSchema = t.Object({
  name: t.Optional(t.String()),
  throttleRate: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint16',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
      }),
      t.Null(),
    ]),
  ),
  uid: t.Optional(
    t.Union([
      t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'unique-app-identifier',
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(t.Record(t.String(), t.String())),
})

export const EndpointInSchema = t.Object({
  description: t.Optional(t.String({ example: 'An example endpoint name', default: '' })),
  throttleRate: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint16',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      }),
      t.Null(),
    ]),
  ),
  uid: t.Optional(
    t.Union([
      t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'unique-ep-identifier',
        description: 'Optional unique identifier for the endpoint',
      }),
      t.Null(),
    ]),
  ),
  url: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    example: 'https://example.com/webhook/',
  }),
  disabled: t.Optional(t.Boolean({ example: false, default: false })),
  eventTypes: t.Optional(
    t.Union([
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
        { minItems: 1, uniqueItems: true, example: ['user.signup', 'user.deleted'] },
      ),
      t.Null(),
    ]),
  ),
  channels: t.Optional(
    t.Union([
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
        {
          minItems: 1,
          maxItems: 10,
          uniqueItems: true,
          example: ['project_123', 'group_2'],
          description: 'List of message channels this endpoint listens to (omit for all)',
        },
      ),
      t.Null(),
    ]),
  ),
  secret: t.Optional(
    t.Union([
      t.String({
        pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
        example: 'whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD',
        description:
          "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(t.Record(t.String(), t.String(), { default: {} })),
})

export const EndpointOutSchema = t.Object({
  id: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
  metadata: t.Record(t.String(), t.String()),
  description: t.String({ description: 'An example endpoint name' }),
  throttleRate: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint16',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      }),
      t.Null(),
    ]),
  ),
  uid: t.Optional(
    t.Union([
      t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'unique-ep-identifier',
        description: 'Optional unique identifier for the endpoint',
      }),
      t.Null(),
    ]),
  ),
  url: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    example: 'https://example.com/webhook/',
  }),
  disabled: t.Optional(t.Boolean({ example: false, default: false })),
  eventTypes: t.Optional(
    t.Union([
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
        { minItems: 1, uniqueItems: true, example: ['user.signup', 'user.deleted'] },
      ),
      t.Null(),
    ]),
  ),
  channels: t.Optional(
    t.Union([
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
        {
          minItems: 1,
          maxItems: 10,
          uniqueItems: true,
          example: ['project_123', 'group_2'],
          description: 'List of message channels this endpoint listens to (omit for all)',
        },
      ),
      t.Null(),
    ]),
  ),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  expiry: t.Optional(
    t.Union([
      t.Date({
        description:
          'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
      }),
      t.Null(),
    ]),
  ),
})

export const ListResponseEndpointOutSchema = t.Object({
  data: t.Array(EndpointOutSchema),
  iterator: t.Optional(t.Union([t.String({ example: 'iterator' }), t.Null()])),
  prevIterator: t.Optional(t.Union([t.String({ example: '-iterator' }), t.Null()])),
  done: t.Boolean(),
})

export const EndpointUpdateSchema = t.Object({
  description: t.Optional(t.String({ example: 'An example endpoint name', default: '' })),
  throttleRate: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint16',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      }),
      t.Null(),
    ]),
  ),
  uid: t.Optional(
    t.Union([
      t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'unique-ep-identifier',
        description: 'Optional unique identifier for the endpoint',
      }),
      t.Null(),
    ]),
  ),
  url: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    example: 'https://example.com/webhook/',
  }),
  disabled: t.Optional(t.Boolean({ example: false, default: false })),
  eventTypes: t.Optional(
    t.Union([
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
        { minItems: 1, uniqueItems: true, example: ['user.signup', 'user.deleted'] },
      ),
      t.Null(),
    ]),
  ),
  channels: t.Optional(
    t.Union([
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
        {
          minItems: 1,
          maxItems: 10,
          uniqueItems: true,
          example: ['project_123', 'group_2'],
          description: 'List of message channels this endpoint listens to (omit for all)',
        },
      ),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(t.Record(t.String(), t.String(), { default: {} })),
})

export const EndpointPatchSchema = t.Object({
  description: t.Optional(t.String()),
  throttleRate: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint16',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      }),
      t.Null(),
    ]),
  ),
  uid: t.Optional(
    t.Union([
      t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'unique-ep-identifier',
      }),
      t.Null(),
    ]),
  ),
  url: t.Optional(t.String({ format: 'uri' })),
  disabled: t.Optional(t.Boolean()),
  eventTypes: t.Optional(
    t.Union([
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
        { uniqueItems: true },
      ),
      t.Null(),
    ]),
  ),
  channels: t.Optional(
    t.Union([
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
        { uniqueItems: true },
      ),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(t.Record(t.String(), t.String())),
})

export const EndpointSecretOutSchema = t.Object({
  key: t.String({
    pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
    example: 'whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD',
    description:
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
  }),
})

export const EndpointSecretRotateInSchema = t.Object({
  key: t.Optional(
    t.Union([
      t.String({
        pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
        example: 'whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD',
        description:
          "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
        default: null,
      }),
      t.Null(),
    ]),
  ),
  gracePeriodSeconds: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        minimum: 0,
        maximum: 604800,
        description:
          'How long the old secret will be valid for, in seconds.\n\nValid values are between 0 (immediate expiry) and 7 days. The default is 24 hours.',
        default: 86400,
      }),
      t.Null(),
    ]),
  ),
})

export const EndpointStatsRangeSchema = t.Object({
  since: t.Optional(t.Union([t.Date(), t.Null()])),
  until: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const EndpointStatsSchema = t.Object({
  success: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  pending: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  sending: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  fail: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  canceled: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const EventExampleInSchema = t.Object({
  eventType: t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
})

export const MessageOutSchema = t.Object({
  eventId: t.Optional(
    t.Union([
      t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'unique-msg-identifier',
        description: 'Optional unique identifier for the message',
      }),
      t.Null(),
    ]),
  ),
  eventType: t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
  payload: t.Object({}, { example: { email: 'test@example.com', username: 'test_user' } }),
  channels: t.Optional(
    t.Union([
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
        {
          minItems: 1,
          maxItems: 5,
          uniqueItems: true,
          example: ['project_123', 'group_2'],
          description: 'List of free-form identifiers that endpoints can filter by',
        },
      ),
      t.Null(),
    ]),
  ),
  id: t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
  timestamp: t.Date(),
})

export const RecoverInSchema = t.Object({
  since: t.Date(),
  until: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const BackgroundTaskStatusSchema = t.Literal('running')

export const BackgroundTaskTypeSchema = t.Literal('endpoint.recover')

export const RecoverOutSchema = t.Object({
  id: t.String(),
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
  updatedAt: t.Date(),
})

export const EndpointHeadersOutSchema = t.Object(
  {
    headers: t.Record(t.String(), t.String(), {
      example: { 'X-Example': '123', 'X-Foobar': 'Bar' },
    }),
    sensitive: t.Array(t.String(), { uniqueItems: true, example: ['Authorization'] }),
  },
  {
    description:
      'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
  },
)

export const EndpointHeadersPatchInSchema = t.Object({
  headers: t.Record(t.String(), t.Union([t.String(), t.Null()]), {
    example: { 'X-Example': '123', 'X-Foobar': 'Bar' },
  }),
})

export const EndpointHeadersInSchema = t.Object({
  headers: t.Record(t.String(), t.String(), { example: { 'X-Example': '123', 'X-Foobar': 'Bar' } }),
})

export const EventTypeInSchema = t.Object({
  name: t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
  description: t.String({ example: 'A user has signed up' }),
  archived: t.Optional(t.Boolean({ example: false, default: false })),
  deprecated: t.Optional(t.Boolean({ default: false })),
  schemas: t.Optional(
    t.Union([
      t.Record(t.String(), t.Object({}), {
        example: {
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
        description: 'The schema for the event type for a specific version as a JSON schema.',
      }),
      t.Null(),
    ]),
  ),
  featureFlag: t.Optional(
    t.Union([
      t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'cool-new-feature' }),
      t.Null(),
    ]),
  ),
})

export const EventTypeOutSchema = t.Object({
  name: t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
  description: t.String({ example: 'A user has signed up' }),
  archived: t.Optional(t.Boolean({ example: false, default: false })),
  deprecated: t.Boolean(),
  schemas: t.Optional(
    t.Union([
      t.Record(t.String(), t.Object({}), {
        example: {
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
        description: 'The schema for the event type for a specific version as a JSON schema.',
      }),
      t.Null(),
    ]),
  ),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  featureFlag: t.Optional(
    t.Union([
      t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'cool-new-feature' }),
      t.Null(),
    ]),
  ),
})

export const ListResponseEventTypeOutSchema = t.Object({
  data: t.Array(EventTypeOutSchema),
  iterator: t.Optional(t.Union([t.String({ example: 'iterator' }), t.Null()])),
  prevIterator: t.Optional(t.Union([t.String({ example: '-iterator' }), t.Null()])),
  done: t.Boolean(),
})

export const EventTypeUpdateSchema = t.Object({
  description: t.String({ example: 'A user has signed up' }),
  archived: t.Optional(t.Boolean({ example: false, default: false })),
  deprecated: t.Optional(t.Boolean({ default: false })),
  schemas: t.Optional(
    t.Union([
      t.Record(t.String(), t.Object({}), {
        example: {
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
        description: 'The schema for the event type for a specific version as a JSON schema.',
      }),
      t.Null(),
    ]),
  ),
  featureFlag: t.Optional(
    t.Union([
      t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'cool-new-feature' }),
      t.Null(),
    ]),
  ),
})

export const EventTypePatchSchema = t.Object({
  description: t.Optional(t.String()),
  archived: t.Optional(t.Boolean()),
  deprecated: t.Optional(t.Boolean()),
  schemas: t.Optional(
    t.Union([
      t.Record(t.String(), t.Object({}), {
        example: {
          description: 'An invoice was paid by a user',
          properties: {
            invoiceId: { description: 'The invoice id', type: 'string' },
            userId: { description: 'The user id', type: 'string' },
          },
          required: ['invoiceId', 'userId'],
          title: 'Invoice Paid Event',
          type: 'object',
        },
      }),
      t.Null(),
    ]),
  ),
  featureFlag: t.Optional(
    t.Union([
      t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'cool-new-feature' }),
      t.Null(),
    ]),
  ),
})

export const MessageInSchema = t.Object({
  eventId: t.Optional(
    t.Union([
      t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'unique-msg-identifier',
        description: 'Optional unique identifier for the message',
      }),
      t.Null(),
    ]),
  ),
  eventType: t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
  payload: t.Object({}, { example: { email: 'test@example.com', username: 'test_user' } }),
  channels: t.Optional(
    t.Union([
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
        {
          minItems: 1,
          maxItems: 5,
          uniqueItems: true,
          example: ['project_123', 'group_2'],
          description: 'List of free-form identifiers that endpoints can filter by',
        },
      ),
      t.Null(),
    ]),
  ),
  payloadRetentionPeriod: t.Optional(
    t.Integer({ format: 'int64', minimum: 5, maximum: 90, example: 90, default: 90 }),
  ),
  application: t.Optional(ApplicationInSchema),
})

export const ListResponseMessageOutSchema = t.Object({
  data: t.Array(MessageOutSchema),
  iterator: t.Optional(t.Union([t.String({ example: 'iterator' }), t.Null()])),
  prevIterator: t.Optional(t.Union([t.String({ example: '-iterator' }), t.Null()])),
  done: t.Boolean(),
})

export const BulkExpungeContentsInSchema = t.Object({
  ids: t.Optional(
    t.Array(
      t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'unique-msg-identifier',
      }),
      { uniqueItems: true, description: 'Message ID or UID to delete', default: [] },
    ),
  ),
})

export const BulkExpungeStatusSchema = t.UnionEnum(['expunged', 'not-found'], {
  default: undefined,
})

export const BulkExpungeContentsOutSchema = t.Object({
  results: t.Record(t.String(), BulkExpungeStatusSchema, {
    description: 'Results of expunging (by ID)',
  }),
})

export const MessageStatusSchema = t.UnionEnum([0, 1, 2, 3], {
  title: 'MessageStatus',
  description:
    'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
  default: undefined,
})

export const MessageStatusTextSchema = t.UnionEnum(['success', 'pending', 'fail', 'sending'], {
  default: undefined,
})

export const MessageAttemptTriggerTypeSchema = t.UnionEnum([0, 1], {
  title: 'MessageAttemptTriggerType',
  description: 'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1',
  default: undefined,
})

export const MessageAttemptOutSchema = t.Object({
  url: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    example: 'https://example.com/webhook/',
  }),
  response: t.String({ example: '{}' }),
  responseStatusCode: t.Integer({ format: 'int16', maximum: 9007199254740991, example: 200 }),
  responseDurationMs: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Response duration in milliseconds.',
  }),
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  triggerType: MessageAttemptTriggerTypeSchema,
  msgId: t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
  endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
  id: t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
  timestamp: t.Date(),
})

export const MessageEndpointOutSchema = t.Object({
  id: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  nextAttempt: t.Optional(t.Union([t.Date(), t.Null()])),
  description: t.String({ description: 'An example endpoint name' }),
  throttleRate: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint16',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      }),
      t.Null(),
    ]),
  ),
  uid: t.Optional(
    t.Union([
      t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'unique-ep-identifier',
        description: 'Optional unique identifier for the endpoint',
      }),
      t.Null(),
    ]),
  ),
  url: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 65536,
    example: 'https://example.com/webhook/',
  }),
  disabled: t.Optional(t.Boolean({ example: false, default: false })),
  eventTypes: t.Optional(
    t.Union([
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
        { minItems: 1, uniqueItems: true, example: ['user.signup', 'user.deleted'] },
      ),
      t.Null(),
    ]),
  ),
  channels: t.Optional(
    t.Union([
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
        {
          minItems: 1,
          maxItems: 10,
          uniqueItems: true,
          example: ['project_123', 'group_2'],
          description: 'List of message channels this endpoint listens to (omit for all)',
        },
      ),
      t.Null(),
    ]),
  ),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  expiry: t.Optional(
    t.Union([
      t.Date({
        description:
          'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
      }),
      t.Null(),
    ]),
  ),
})

export const ListResponseMessageEndpointOutSchema = t.Object({
  data: t.Array(MessageEndpointOutSchema),
  iterator: t.Optional(t.Union([t.String({ example: 'iterator' }), t.Null()])),
  prevIterator: t.Optional(t.Union([t.String({ example: '-iterator' }), t.Null()])),
  done: t.Boolean(),
})

export const EmptyResponseSchema = t.Object({})

export const EndpointMessageOutSchema = t.Object(
  {
    status: MessageStatusSchema,
    statusText: MessageStatusTextSchema,
    nextAttempt: t.Optional(t.Union([t.Date(), t.Null()])),
    eventId: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-msg-identifier',
          description: 'Optional unique identifier for the message',
        }),
        t.Null(),
      ]),
    ),
    eventType: t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
    payload: t.Object({}, { example: { email: 'test@example.com', username: 'test_user' } }),
    channels: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
          {
            minItems: 1,
            maxItems: 5,
            uniqueItems: true,
            example: ['project_123', 'group_2'],
            description: 'List of free-form identifiers that endpoints can filter by',
          },
        ),
        t.Null(),
      ]),
    ),
    id: t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
    timestamp: t.Date(),
  },
  {
    description:
      'A model containing information on a given message plus additional fields on the last attempt for that message.',
  },
)

export const ListResponseEndpointMessageOutSchema = t.Object({
  data: t.Array(EndpointMessageOutSchema),
  iterator: t.Optional(t.Union([t.String({ example: 'iterator' }), t.Null()])),
  prevIterator: t.Optional(t.Union([t.String({ example: '-iterator' }), t.Null()])),
  done: t.Boolean(),
})

export const StatusCodeClassSchema = t.UnionEnum([0, 100, 200, 300, 400, 500], {
  title: 'StatusCodeClass',
  description:
    'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
  default: undefined,
})

export const ListResponseMessageAttemptOutSchema = t.Object({
  data: t.Array(MessageAttemptOutSchema),
  iterator: t.Optional(t.Union([t.String({ example: 'iterator' }), t.Null()])),
  prevIterator: t.Optional(t.Union([t.String({ example: '-iterator' }), t.Null()])),
  done: t.Boolean(),
})
