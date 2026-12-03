import { Type, type Static } from 'typebox'

export const EndpointCreatedEventDataSchema = Type.Object(
  {
    appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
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
          examples: ['unique-ep-identifier'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'EndpointCreatedEventData',
    description: 'Sent when an endpoint is created, updated, or deleted',
  },
)

export type EndpointCreatedEventData = Static<typeof EndpointCreatedEventDataSchema>

export const EndpointCreatedEventSchema = Type.Object(
  {
    data: EndpointCreatedEventDataSchema,
    type: Type.Optional(Type.Literal('endpoint.created', { default: 'endpoint.created' })),
  },
  { ref: 'EndpointCreatedEvent', description: 'Sent when an endpoint is created.' },
)

export type EndpointCreatedEvent = Static<typeof EndpointCreatedEventSchema>

export const EndpointDeletedEventDataSchema = Type.Object(
  {
    appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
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
          examples: ['unique-ep-identifier'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'EndpointDeletedEventData',
    description: 'Sent when an endpoint is created, updated, or deleted',
  },
)

export type EndpointDeletedEventData = Static<typeof EndpointDeletedEventDataSchema>

export const EndpointDeletedEventSchema = Type.Object(
  {
    data: EndpointDeletedEventDataSchema,
    type: Type.Optional(Type.Literal('endpoint.deleted', { default: 'endpoint.deleted' })),
  },
  { ref: 'EndpointDeletedEvent', description: 'Sent when an endpoint is deleted.' },
)

export type EndpointDeletedEvent = Static<typeof EndpointDeletedEventSchema>

export const EndpointDisabledEventDataSchema = Type.Object(
  {
    appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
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
          examples: ['unique-ep-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    failSince: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'EndpointDisabledEventData',
    description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
  },
)

export type EndpointDisabledEventData = Static<typeof EndpointDisabledEventDataSchema>

export const EndpointDisabledEventSchema = Type.Object(
  {
    data: EndpointDisabledEventDataSchema,
    type: Type.Optional(Type.Literal('endpoint.disabled', { default: 'endpoint.disabled' })),
  },
  {
    ref: 'EndpointDisabledEvent',
    description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
  },
)

export type EndpointDisabledEvent = Static<typeof EndpointDisabledEventSchema>

export const EndpointUpdatedEventDataSchema = Type.Object(
  {
    appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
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
          examples: ['unique-ep-identifier'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'EndpointUpdatedEventData',
    description: 'Sent when an endpoint is created, updated, or deleted',
  },
)

export type EndpointUpdatedEventData = Static<typeof EndpointUpdatedEventDataSchema>

export const EndpointUpdatedEventSchema = Type.Object(
  {
    data: EndpointUpdatedEventDataSchema,
    type: Type.Optional(Type.Literal('endpoint.updated', { default: 'endpoint.updated' })),
  },
  { ref: 'EndpointUpdatedEvent', description: 'Sent when an endpoint is updated.' },
)

export type EndpointUpdatedEvent = Static<typeof EndpointUpdatedEventSchema>

export const MessageAttempetLastSchema = Type.Object(
  {
    id: Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    responseStatusCode: Type.Integer(),
    timestamp: Type.String({ format: 'date-time' }),
  },
  { ref: 'MessageAttempetLast' },
)

export type MessageAttempetLast = Static<typeof MessageAttempetLastSchema>

export const MessageAttemptExhaustedEventDataSchema = Type.Object(
  {
    appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          examples: ['unique-app-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    msgId: Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    msgEventId: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          examples: ['unique-msg-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    endpointId: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    lastAttempt: MessageAttempetLastSchema,
  },
  {
    ref: 'MessageAttemptExhaustedEventData',
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
  },
)

export type MessageAttemptExhaustedEventData = Static<typeof MessageAttemptExhaustedEventDataSchema>

export const MessageAttemptExhaustedEventSchema = Type.Object(
  {
    data: MessageAttemptExhaustedEventDataSchema,
    type: Type.Optional(
      Type.Literal('message.attempt.exhausted', { default: 'message.attempt.exhausted' }),
    ),
  },
  {
    ref: 'MessageAttemptExhaustedEvent',
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
  },
)

export type MessageAttemptExhaustedEvent = Static<typeof MessageAttemptExhaustedEventSchema>

export const MessageAttemptFailingEventDataSchema = Type.Object(
  {
    appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          examples: ['unique-app-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    msgId: Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    msgEventId: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          examples: ['unique-msg-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    endpointId: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    lastAttempt: MessageAttempetLastSchema,
  },
  {
    ref: 'MessageAttemptFailingEventData',
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
  },
)

export type MessageAttemptFailingEventData = Static<typeof MessageAttemptFailingEventDataSchema>

export const MessageAttemptFailingEventSchema = Type.Object(
  {
    data: MessageAttemptFailingEventDataSchema,
    type: Type.Optional(
      Type.Literal('message.attempt.failing', { default: 'message.attempt.failing' }),
    ),
  },
  {
    ref: 'MessageAttemptFailingEvent',
    description:
      "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
  },
)

export type MessageAttemptFailingEvent = Static<typeof MessageAttemptFailingEventSchema>

export const MessageAttemptRecoveredEventDataSchema = Type.Object(
  {
    appId: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          examples: ['unique-app-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    msgId: Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    msgEventId: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          examples: ['unique-msg-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    endpointId: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    lastAttempt: MessageAttempetLastSchema,
  },
  {
    ref: 'MessageAttemptRecoveredEventData',
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
  },
)

export type MessageAttemptRecoveredEventData = Static<typeof MessageAttemptRecoveredEventDataSchema>

export const MessageAttemptRecoveredEventSchema = Type.Object(
  {
    data: MessageAttemptRecoveredEventDataSchema,
    type: Type.Optional(
      Type.Literal('message.attempt.recovered', { default: 'message.attempt.recovered' }),
    ),
  },
  {
    ref: 'MessageAttemptRecoveredEvent',
    description:
      'Sent on a successful dispatch after an earlier failure op webhook has already been sent.',
  },
)

export type MessageAttemptRecoveredEvent = Static<typeof MessageAttemptRecoveredEventSchema>

export const HttpErrorOutSchema = Type.Object(
  { code: Type.String(), detail: Type.String() },
  { ref: 'HttpErrorOut' },
)

export type HttpErrorOut = Static<typeof HttpErrorOutSchema>

export const ValidationErrorItemSchema = Type.Object(
  {
    loc: Type.Array(Type.String(), {
      description:
        'The location as a [`Vec`] of [`String`]s -- often in the form `["body", "field_name"]`, `["query", "field_name"]`, etc. They may, however, be arbitrarily deep.',
    }),
    msg: Type.String({ description: 'The message accompanying the validation error item.' }),
    type: Type.String({
      description:
        'The type of error, often "type_error" or "value_error", but sometimes with more context like as "value_error.number.not_ge"',
    }),
  },
  {
    ref: 'ValidationErrorItem',
    description:
      'Validation errors have their own schema to provide context for invalid requests eg. mismatched types and out of bounds values. There may be any number of these per 422 UNPROCESSABLE ENTITY error.',
  },
)

export type ValidationErrorItem = Static<typeof ValidationErrorItemSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Array(ValidationErrorItemSchema) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const ApplicationInSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, examples: ['My first application'] }),
    throttleRate: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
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
          description: 'Optional unique identifier for the application',
          examples: ['unique-app-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String(), { default: {} })),
  },
  { ref: 'ApplicationIn' },
)

export type ApplicationIn = Static<typeof ApplicationInSchema>

export const AppPortalAccessInSchema = Type.Object(
  {
    featureFlags: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 256,
          examples: ['cool-new-feature'],
        }),
        {
          uniqueItems: true,
          description: 'The set of feature flags the created token will have access to.',
          examples: [[]],
        },
      ),
    ),
    application: Type.Optional(Type.Union([ApplicationInSchema, Type.Null()])),
  },
  { ref: 'AppPortalAccessIn' },
)

export type AppPortalAccessIn = Static<typeof AppPortalAccessInSchema>

export const AppPortalAccessOutSchema = Type.Object(
  {
    url: Type.String({
      format: 'uri',
      minLength: 1,
      maxLength: 65536,
      examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'],
    }),
    token: Type.String({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
  },
  { ref: 'AppPortalAccessOut' },
)

export type AppPortalAccessOut = Static<typeof AppPortalAccessOutSchema>

export const ApplicationOutSchema = Type.Object(
  {
    uid: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          examples: ['unique-app-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ examples: ['My first application'] }),
    throttleRate: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    metadata: Type.Record(Type.String(), Type.String()),
  },
  { ref: 'ApplicationOut' },
)

export type ApplicationOut = Static<typeof ApplicationOutSchema>

export const OrderingSchema = Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
  ref: 'Ordering',
  description: 'Defines the ordering in a listing of results.',
})

export type Ordering = Static<typeof OrderingSchema>

export const ListResponseApplicationOutSchema = Type.Object(
  {
    data: Type.Array(ApplicationOutSchema),
    iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
    prevIterator: Type.Optional(
      Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()]),
    ),
    done: Type.Boolean(),
  },
  { ref: 'ListResponse_ApplicationOut_' },
)

export type ListResponseApplicationOut = Static<typeof ListResponseApplicationOutSchema>

export const ApplicationPatchSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    throttleRate: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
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
          examples: ['unique-app-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'ApplicationPatch' },
)

export type ApplicationPatch = Static<typeof ApplicationPatchSchema>

export const EndpointInSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ examples: ['An example endpoint name'], default: '' }),
    ),
    throttleRate: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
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
          examples: ['unique-ep-identifier'],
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
    disabled: Type.Optional(Type.Boolean({ examples: [false], default: false })),
    eventTypes: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 256,
            examples: ['user.signup'],
          }),
          { minItems: 1, uniqueItems: true, examples: [['user.signup', 'user.deleted']] },
        ),
        Type.Null(),
      ]),
    ),
    channels: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 128,
            examples: ['project_1337'],
          }),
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
    metadata: Type.Optional(Type.Record(Type.String(), Type.String(), { default: {} })),
  },
  { ref: 'EndpointIn' },
)

export type EndpointIn = Static<typeof EndpointInSchema>

export const EndpointOutSchema = Type.Object(
  {
    id: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    metadata: Type.Record(Type.String(), Type.String()),
    description: Type.String({ description: 'An example endpoint name' }),
    throttleRate: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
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
          examples: ['unique-ep-identifier'],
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
    disabled: Type.Optional(Type.Boolean({ examples: [false], default: false })),
    eventTypes: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 256,
            examples: ['user.signup'],
          }),
          { minItems: 1, uniqueItems: true, examples: [['user.signup', 'user.deleted']] },
        ),
        Type.Null(),
      ]),
    ),
    channels: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 128,
            examples: ['project_1337'],
          }),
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
    updatedAt: Type.String({ format: 'date-time' }),
    expiry: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EndpointOut' },
)

export type EndpointOut = Static<typeof EndpointOutSchema>

export const ListResponseEndpointOutSchema = Type.Object(
  {
    data: Type.Array(EndpointOutSchema),
    iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
    prevIterator: Type.Optional(
      Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()]),
    ),
    done: Type.Boolean(),
  },
  { ref: 'ListResponse_EndpointOut_' },
)

export type ListResponseEndpointOut = Static<typeof ListResponseEndpointOutSchema>

export const EndpointUpdateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ examples: ['An example endpoint name'], default: '' }),
    ),
    throttleRate: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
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
          examples: ['unique-ep-identifier'],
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
    disabled: Type.Optional(Type.Boolean({ examples: [false], default: false })),
    eventTypes: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 256,
            examples: ['user.signup'],
          }),
          { minItems: 1, uniqueItems: true, examples: [['user.signup', 'user.deleted']] },
        ),
        Type.Null(),
      ]),
    ),
    channels: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 128,
            examples: ['project_1337'],
          }),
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
    metadata: Type.Optional(Type.Record(Type.String(), Type.String(), { default: {} })),
  },
  { ref: 'EndpointUpdate' },
)

export type EndpointUpdate = Static<typeof EndpointUpdateSchema>

export const EndpointPatchSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    throttleRate: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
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
          examples: ['unique-ep-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(Type.String({ format: 'uri' })),
    disabled: Type.Optional(Type.Boolean()),
    eventTypes: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 256,
            examples: ['user.signup'],
          }),
          { uniqueItems: true },
        ),
        Type.Null(),
      ]),
    ),
    channels: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 128,
            examples: ['project_1337'],
          }),
          { uniqueItems: true },
        ),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'EndpointPatch' },
)

export type EndpointPatch = Static<typeof EndpointPatchSchema>

export const EndpointSecretOutSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
      description:
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
    }),
  },
  { ref: 'EndpointSecretOut' },
)

export type EndpointSecretOut = Static<typeof EndpointSecretOutSchema>

export const EndpointSecretRotateInSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
          description:
            "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
          examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    gracePeriodSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 604800,
          description:
            'How long the old secret will be valid for, in seconds.\n\nValid values are between 0 (immediate expiry) and 7 days. The default is 24 hours.',
          default: 86400,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EndpointSecretRotateIn' },
)

export type EndpointSecretRotateIn = Static<typeof EndpointSecretRotateInSchema>

export const EndpointStatsRangeSchema = Type.Object(
  {
    since: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    until: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'EndpointStatsRange' },
)

export type EndpointStatsRange = Static<typeof EndpointStatsRangeSchema>

export const EndpointStatsSchema = Type.Object(
  {
    success: Type.Integer(),
    pending: Type.Integer(),
    sending: Type.Integer(),
    fail: Type.Integer(),
    canceled: Type.Integer(),
  },
  { ref: 'EndpointStats' },
)

export type EndpointStats = Static<typeof EndpointStatsSchema>

export const EventExampleInSchema = Type.Object(
  {
    eventType: Type.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      examples: ['user.signup'],
    }),
  },
  { ref: 'EventExampleIn' },
)

export type EventExampleIn = Static<typeof EventExampleInSchema>

export const MessageOutSchema = Type.Object(
  {
    eventId: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: 'Optional unique identifier for the message',
          examples: ['unique-msg-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    eventType: Type.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      examples: ['user.signup'],
    }),
    payload: Type.Any({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
    channels: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 128,
            examples: ['project_1337'],
          }),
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
    id: Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    timestamp: Type.String({ format: 'date-time' }),
  },
  { ref: 'MessageOut' },
)

export type MessageOut = Static<typeof MessageOutSchema>

export const RecoverInSchema = Type.Object(
  {
    since: Type.String({ format: 'date-time' }),
    until: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'RecoverIn' },
)

export type RecoverIn = Static<typeof RecoverInSchema>

export const BackgroundTaskStatusSchema = Type.Literal('running', { ref: 'BackgroundTaskStatus' })

export type BackgroundTaskStatus = Static<typeof BackgroundTaskStatusSchema>

export const BackgroundTaskTypeSchema = Type.Literal('endpoint.recover', {
  ref: 'BackgroundTaskType',
})

export type BackgroundTaskType = Static<typeof BackgroundTaskTypeSchema>

export const RecoverOutSchema = Type.Object(
  {
    id: Type.String(),
    status: BackgroundTaskStatusSchema,
    task: BackgroundTaskTypeSchema,
    updatedAt: Type.String({ format: 'date-time' }),
  },
  { ref: 'RecoverOut' },
)

export type RecoverOut = Static<typeof RecoverOutSchema>

export const EndpointHeadersOutSchema = Type.Object(
  {
    headers: Type.Record(Type.String(), Type.String(), {
      examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
    }),
    sensitive: Type.Array(Type.String(), { uniqueItems: true, examples: [['Authorization']] }),
  },
  {
    ref: 'EndpointHeadersOut',
    description:
      'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
  },
)

export type EndpointHeadersOut = Static<typeof EndpointHeadersOutSchema>

export const EndpointHeadersPatchInSchema = Type.Object(
  {
    headers: Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
      examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
    }),
  },
  { ref: 'EndpointHeadersPatchIn' },
)

export type EndpointHeadersPatchIn = Static<typeof EndpointHeadersPatchInSchema>

export const EndpointHeadersInSchema = Type.Object(
  {
    headers: Type.Record(Type.String(), Type.String(), {
      examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
    }),
  },
  { ref: 'EndpointHeadersIn' },
)

export type EndpointHeadersIn = Static<typeof EndpointHeadersInSchema>

export const EventTypeInSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      examples: ['user.signup'],
    }),
    description: Type.String({ examples: ['A user has signed up'] }),
    archived: Type.Optional(Type.Boolean({ examples: [false], default: false })),
    deprecated: Type.Optional(Type.Boolean({ default: false })),
    schemas: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), {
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
        }),
        Type.Null(),
      ]),
    ),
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
  },
  { ref: 'EventTypeIn' },
)

export type EventTypeIn = Static<typeof EventTypeInSchema>

export const EventTypeOutSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      examples: ['user.signup'],
    }),
    description: Type.String({ examples: ['A user has signed up'] }),
    archived: Type.Optional(Type.Boolean({ examples: [false], default: false })),
    deprecated: Type.Boolean(),
    schemas: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), {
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
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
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
  },
  { ref: 'EventTypeOut' },
)

export type EventTypeOut = Static<typeof EventTypeOutSchema>

export const ListResponseEventTypeOutSchema = Type.Object(
  {
    data: Type.Array(EventTypeOutSchema),
    iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
    prevIterator: Type.Optional(
      Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()]),
    ),
    done: Type.Boolean(),
  },
  { ref: 'ListResponse_EventTypeOut_' },
)

export type ListResponseEventTypeOut = Static<typeof ListResponseEventTypeOutSchema>

export const EventTypeUpdateSchema = Type.Object(
  {
    description: Type.String({ examples: ['A user has signed up'] }),
    archived: Type.Optional(Type.Boolean({ examples: [false], default: false })),
    deprecated: Type.Optional(Type.Boolean({ default: false })),
    schemas: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), {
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
        }),
        Type.Null(),
      ]),
    ),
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
  },
  { ref: 'EventTypeUpdate' },
)

export type EventTypeUpdate = Static<typeof EventTypeUpdateSchema>

export const EventTypePatchSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    archived: Type.Optional(Type.Boolean()),
    deprecated: Type.Optional(Type.Boolean()),
    schemas: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), {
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
        }),
        Type.Null(),
      ]),
    ),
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
  },
  { ref: 'EventTypePatch' },
)

export type EventTypePatch = Static<typeof EventTypePatchSchema>

export const MessageInSchema = Type.Object(
  {
    eventId: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: 'Optional unique identifier for the message',
          examples: ['unique-msg-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    eventType: Type.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      examples: ['user.signup'],
    }),
    payload: Type.Any({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
    channels: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 128,
            examples: ['project_1337'],
          }),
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
    payloadRetentionPeriod: Type.Optional(
      Type.Integer({ minimum: 5, maximum: 90, examples: [90], default: 90 }),
    ),
    application: Type.Optional(Type.Union([ApplicationInSchema, Type.Null()])),
  },
  { ref: 'MessageIn' },
)

export type MessageIn = Static<typeof MessageInSchema>

export const ListResponseMessageOutSchema = Type.Object(
  {
    data: Type.Array(MessageOutSchema),
    iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
    prevIterator: Type.Optional(
      Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()]),
    ),
    done: Type.Boolean(),
  },
  { ref: 'ListResponse_MessageOut_' },
)

export type ListResponseMessageOut = Static<typeof ListResponseMessageOutSchema>

export const BulkExpungeContentsInSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          examples: ['unique-msg-identifier'],
        }),
        { uniqueItems: true, description: 'Message ID or UID to delete', default: [] },
      ),
    ),
  },
  { ref: 'BulkExpungeContentsIn' },
)

export type BulkExpungeContentsIn = Static<typeof BulkExpungeContentsInSchema>

export const BulkExpungeStatusSchema = Type.Union(
  [Type.Literal('expunged'), Type.Literal('not-found')],
  { ref: 'BulkExpungeStatus' },
)

export type BulkExpungeStatus = Static<typeof BulkExpungeStatusSchema>

export const BulkExpungeContentsOutSchema = Type.Object(
  {
    results: Type.Record(Type.String(), BulkExpungeStatusSchema, {
      description: 'Results of expunging (by ID)',
    }),
  },
  { ref: 'BulkExpungeContentsOut' },
)

export type BulkExpungeContentsOut = Static<typeof BulkExpungeContentsOutSchema>

export const MessageStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'MessageStatus',
    description:
      'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
  },
)

export type MessageStatus = Static<typeof MessageStatusSchema>

export const MessageStatusTextSchema = Type.Union(
  [Type.Literal('success'), Type.Literal('pending'), Type.Literal('fail'), Type.Literal('sending')],
  { ref: 'MessageStatusText' },
)

export type MessageStatusText = Static<typeof MessageStatusTextSchema>

export const MessageAttemptTriggerTypeSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'MessageAttemptTriggerType',
  description: 'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1',
})

export type MessageAttemptTriggerType = Static<typeof MessageAttemptTriggerTypeSchema>

export const MessageAttemptOutSchema = Type.Object(
  {
    url: Type.String({
      format: 'uri',
      minLength: 1,
      maxLength: 65536,
      examples: ['https://example.com/webhook/'],
    }),
    response: Type.String({ examples: ['{}'] }),
    responseStatusCode: Type.Integer({ examples: [200] }),
    responseDurationMs: Type.Integer({ description: 'Response duration in milliseconds.' }),
    status: MessageStatusSchema,
    statusText: MessageStatusTextSchema,
    triggerType: MessageAttemptTriggerTypeSchema,
    msgId: Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    endpointId: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    id: Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    timestamp: Type.String({ format: 'date-time' }),
  },
  { ref: 'MessageAttemptOut' },
)

export type MessageAttemptOut = Static<typeof MessageAttemptOutSchema>

export const MessageEndpointOutSchema = Type.Object(
  {
    id: Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    status: MessageStatusSchema,
    statusText: MessageStatusTextSchema,
    nextAttempt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    description: Type.String({ description: 'An example endpoint name' }),
    throttleRate: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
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
          examples: ['unique-ep-identifier'],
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
    disabled: Type.Optional(Type.Boolean({ examples: [false], default: false })),
    eventTypes: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 256,
            examples: ['user.signup'],
          }),
          { minItems: 1, uniqueItems: true, examples: [['user.signup', 'user.deleted']] },
        ),
        Type.Null(),
      ]),
    ),
    channels: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 128,
            examples: ['project_1337'],
          }),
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
    updatedAt: Type.String({ format: 'date-time' }),
    expiry: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MessageEndpointOut' },
)

export type MessageEndpointOut = Static<typeof MessageEndpointOutSchema>

export const ListResponseMessageEndpointOutSchema = Type.Object(
  {
    data: Type.Array(MessageEndpointOutSchema),
    iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
    prevIterator: Type.Optional(
      Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()]),
    ),
    done: Type.Boolean(),
  },
  { ref: 'ListResponse_MessageEndpointOut_' },
)

export type ListResponseMessageEndpointOut = Static<typeof ListResponseMessageEndpointOutSchema>

export const EmptyResponseSchema = Type.Object({}, { ref: 'EmptyResponse' })

export type EmptyResponse = Static<typeof EmptyResponseSchema>

export const EndpointMessageOutSchema = Type.Object(
  {
    status: MessageStatusSchema,
    statusText: MessageStatusTextSchema,
    nextAttempt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    eventId: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: 'Optional unique identifier for the message',
          examples: ['unique-msg-identifier'],
        }),
        Type.Null(),
      ]),
    ),
    eventType: Type.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      examples: ['user.signup'],
    }),
    payload: Type.Any({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
    channels: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 128,
            examples: ['project_1337'],
          }),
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
    id: Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    timestamp: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'EndpointMessageOut',
    description:
      'A model containing information on a given message plus additional fields on the last attempt for that message.',
  },
)

export type EndpointMessageOut = Static<typeof EndpointMessageOutSchema>

export const ListResponseEndpointMessageOutSchema = Type.Object(
  {
    data: Type.Array(EndpointMessageOutSchema),
    iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
    prevIterator: Type.Optional(
      Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()]),
    ),
    done: Type.Boolean(),
  },
  { ref: 'ListResponse_EndpointMessageOut_' },
)

export type ListResponseEndpointMessageOut = Static<typeof ListResponseEndpointMessageOutSchema>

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
    ref: 'StatusCodeClass',
    description:
      'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
  },
)

export type StatusCodeClass = Static<typeof StatusCodeClassSchema>

export const ListResponseMessageAttemptOutSchema = Type.Object(
  {
    data: Type.Array(MessageAttemptOutSchema),
    iterator: Type.Optional(Type.Union([Type.String({ examples: ['iterator'] }), Type.Null()])),
    prevIterator: Type.Optional(
      Type.Union([Type.String({ examples: ['-iterator'] }), Type.Null()]),
    ),
    done: Type.Boolean(),
  },
  { ref: 'ListResponse_MessageAttemptOut_' },
)

export type ListResponseMessageAttemptOut = Static<typeof ListResponseMessageAttemptOutSchema>

export const HTTPBearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'HTTP Bearer token passed in the `Authorization` header',
}
