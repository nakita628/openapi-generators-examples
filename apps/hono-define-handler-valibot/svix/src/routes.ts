import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EndpointCreatedEventDataSchema = v.pipe(
  v.object({
    appId: v.pipe(v.string(), v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    appUid: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-app-identifier'] }),
      ),
    ),
    endpointId: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    endpointUid: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-ep-identifier'] }),
      ),
    ),
  }),
  v.description('Sent when an endpoint is created, updated, or deleted'),
)

export type EndpointCreatedEventData = v.InferOutput<typeof EndpointCreatedEventDataSchema>

export const EndpointCreatedEventSchema = v.pipe(
  v.object({
    data: EndpointCreatedEventDataSchema,
    type: v.optional(v.literal('endpoint.created'), 'endpoint.created'),
  }),
  v.description('Sent when an endpoint is created.'),
)

export type EndpointCreatedEvent = v.InferOutput<typeof EndpointCreatedEventSchema>

export const EndpointDeletedEventDataSchema = v.pipe(
  v.object({
    appId: v.pipe(v.string(), v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    appUid: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-app-identifier'] }),
      ),
    ),
    endpointId: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    endpointUid: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-ep-identifier'] }),
      ),
    ),
  }),
  v.description('Sent when an endpoint is created, updated, or deleted'),
)

export type EndpointDeletedEventData = v.InferOutput<typeof EndpointDeletedEventDataSchema>

export const EndpointDeletedEventSchema = v.pipe(
  v.object({
    data: EndpointDeletedEventDataSchema,
    type: v.optional(v.literal('endpoint.deleted'), 'endpoint.deleted'),
  }),
  v.description('Sent when an endpoint is deleted.'),
)

export type EndpointDeletedEvent = v.InferOutput<typeof EndpointDeletedEventSchema>

export const EndpointDisabledEventDataSchema = v.pipe(
  v.object({
    appId: v.pipe(v.string(), v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    appUid: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-app-identifier'] }),
      ),
    ),
    endpointId: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    endpointUid: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-ep-identifier'] }),
      ),
    ),
    failSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Sent when an endpoint has been automatically disabled after continuous failures.'),
)

export type EndpointDisabledEventData = v.InferOutput<typeof EndpointDisabledEventDataSchema>

export const EndpointDisabledEventSchema = v.pipe(
  v.object({
    data: EndpointDisabledEventDataSchema,
    type: v.optional(v.literal('endpoint.disabled'), 'endpoint.disabled'),
  }),
  v.description('Sent when an endpoint has been automatically disabled after continuous failures.'),
)

export type EndpointDisabledEvent = v.InferOutput<typeof EndpointDisabledEventSchema>

export const EndpointUpdatedEventDataSchema = v.pipe(
  v.object({
    appId: v.pipe(v.string(), v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    appUid: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-app-identifier'] }),
      ),
    ),
    endpointId: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    endpointUid: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-ep-identifier'] }),
      ),
    ),
  }),
  v.description('Sent when an endpoint is created, updated, or deleted'),
)

export type EndpointUpdatedEventData = v.InferOutput<typeof EndpointUpdatedEventDataSchema>

export const EndpointUpdatedEventSchema = v.pipe(
  v.object({
    data: EndpointUpdatedEventDataSchema,
    type: v.optional(v.literal('endpoint.updated'), 'endpoint.updated'),
  }),
  v.description('Sent when an endpoint is updated.'),
)

export type EndpointUpdatedEvent = v.InferOutput<typeof EndpointUpdatedEventSchema>

export const MessageAttempetLastSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  responseStatusCode: v.pipe(v.number(), v.integer()),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type MessageAttempetLast = v.InferOutput<typeof MessageAttempetLastSchema>

export const MessageAttemptExhaustedEventDataSchema = v.pipe(
  v.object({
    appId: v.pipe(v.string(), v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    appUid: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-app-identifier'] }),
      ),
    ),
    msgId: v.pipe(v.string(), v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    msgEventId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-msg-identifier'] }),
      ),
    ),
    endpointId: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    lastAttempt: MessageAttempetLastSchema,
  }),
  v.description(
    'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
  ),
)

export type MessageAttemptExhaustedEventData = v.InferOutput<
  typeof MessageAttemptExhaustedEventDataSchema
>

export const MessageAttemptExhaustedEventSchema = v.pipe(
  v.object({
    data: MessageAttemptExhaustedEventDataSchema,
    type: v.optional(v.literal('message.attempt.exhausted'), 'message.attempt.exhausted'),
  }),
  v.description(
    'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
  ),
)

export type MessageAttemptExhaustedEvent = v.InferOutput<typeof MessageAttemptExhaustedEventSchema>

export const MessageAttemptFailingEventDataSchema = v.pipe(
  v.object({
    appId: v.pipe(v.string(), v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    appUid: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-app-identifier'] }),
      ),
    ),
    msgId: v.pipe(v.string(), v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    msgEventId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-msg-identifier'] }),
      ),
    ),
    endpointId: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    lastAttempt: MessageAttempetLastSchema,
  }),
  v.description(
    'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
  ),
)

export type MessageAttemptFailingEventData = v.InferOutput<
  typeof MessageAttemptFailingEventDataSchema
>

export const MessageAttemptFailingEventSchema = v.pipe(
  v.object({
    data: MessageAttemptFailingEventDataSchema,
    type: v.optional(v.literal('message.attempt.failing'), 'message.attempt.failing'),
  }),
  v.description(
    "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
  ),
)

export type MessageAttemptFailingEvent = v.InferOutput<typeof MessageAttemptFailingEventSchema>

export const MessageAttemptRecoveredEventDataSchema = v.pipe(
  v.object({
    appId: v.pipe(v.string(), v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    appUid: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-app-identifier'] }),
      ),
    ),
    msgId: v.pipe(v.string(), v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    msgEventId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-msg-identifier'] }),
      ),
    ),
    endpointId: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    lastAttempt: MessageAttempetLastSchema,
  }),
  v.description(
    'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
  ),
)

export type MessageAttemptRecoveredEventData = v.InferOutput<
  typeof MessageAttemptRecoveredEventDataSchema
>

export const MessageAttemptRecoveredEventSchema = v.pipe(
  v.object({
    data: MessageAttemptRecoveredEventDataSchema,
    type: v.optional(v.literal('message.attempt.recovered'), 'message.attempt.recovered'),
  }),
  v.description(
    'Sent on a successful dispatch after an earlier failure op webhook has already been sent.',
  ),
)

export type MessageAttemptRecoveredEvent = v.InferOutput<typeof MessageAttemptRecoveredEventSchema>

export const HttpErrorOutSchema = v.object({ code: v.string(), detail: v.string() })

export type HttpErrorOut = v.InferOutput<typeof HttpErrorOutSchema>

export const ValidationErrorItemSchema = v.pipe(
  v.object({
    loc: v.pipe(
      v.array(v.string()),
      v.description(
        'The location as a [`Vec`] of [`String`]s -- often in the form `["body", "field_name"]`, `["query", "field_name"]`, etc. They may, however, be arbitrarily deep.',
      ),
    ),
    msg: v.pipe(v.string(), v.description('The message accompanying the validation error item.')),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of error, often "type_error" or "value_error", but sometimes with more context like as "value_error.number.not_ge"',
      ),
    ),
  }),
  v.description(
    'Validation errors have their own schema to provide context for invalid requests eg. mismatched types and out of bounds values. There may be any number of these per 422 UNPROCESSABLE ENTITY error.',
  ),
)

export type ValidationErrorItem = v.InferOutput<typeof ValidationErrorItemSchema>

export const HTTPValidationErrorSchema = v.object({ detail: v.array(ValidationErrorItemSchema) })

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const ApplicationInSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['My first application'] }),
  ),
  throttleRate: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description(
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
      ),
    ),
  ),
  uid: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      ),
      v.description('Optional unique identifier for the application'),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
  ),
  metadata: v.optional(v.record(v.string(), v.string()), {}),
})

export type ApplicationIn = v.InferOutput<typeof ApplicationInSchema>

export const AppPortalAccessInSchema = v.partial(
  v.object({
    featureFlags: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
            v.metadata({ examples: ['cool-new-feature'] }),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('The set of feature flags the created token will have access to.'),
      v.metadata({ examples: [[]] }),
    ),
    application: v.pipe(
      v.nullable(ApplicationInSchema),
      v.description(
        'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
      ),
    ),
  }),
)

export type AppPortalAccessIn = v.InferOutput<typeof AppPortalAccessInSchema>

export const AppPortalAccessOutSchema = v.object({
  url: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
    v.metadata({ examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'] }),
  ),
  token: v.pipe(v.string(), v.metadata({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] })),
})

export type AppPortalAccessOut = v.InferOutput<typeof AppPortalAccessOutSchema>

export const ApplicationOutSchema = v.object({
  uid: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      ),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
  ),
  name: v.pipe(v.string(), v.metadata({ examples: ['My first application'] })),
  throttleRate: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
      ),
    ),
  ),
  id: v.pipe(v.string(), v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  metadata: v.record(v.string(), v.string()),
})

export type ApplicationOut = v.InferOutput<typeof ApplicationOutSchema>

export const OrderingSchema = v.pipe(
  v.picklist(['ascending', 'descending']),
  v.description('Defines the ordering in a listing of results.'),
)

export type Ordering = v.InferOutput<typeof OrderingSchema>

export const ListResponseApplicationOutSchema = v.object({
  data: v.array(ApplicationOutSchema),
  iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
  prevIterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] }))),
  done: v.boolean(),
})

export type ListResponseApplicationOut = v.InferOutput<typeof ListResponseApplicationOutSchema>

export const ApplicationPatchSchema = v.partial(
  v.object({
    name: v.string(),
    throttleRate: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
      ),
    ),
    uid: v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      ),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    metadata: v.record(v.string(), v.string()),
  }),
)

export type ApplicationPatch = v.InferOutput<typeof ApplicationPatchSchema>

export const EndpointInSchema = v.object({
  description: v.pipe(
    v.optional(v.string(), ''),
    v.metadata({ examples: ['An example endpoint name'] }),
  ),
  throttleRate: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description(
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      ),
    ),
  ),
  uid: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      ),
      v.description('Optional unique identifier for the endpoint'),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
    v.metadata({ examples: ['https://example.com/webhook/'] }),
  ),
  disabled: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
  eventTypes: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
              v.metadata({ examples: ['user.signup'] }),
            ),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.metadata({ examples: [['user.signup', 'user.deleted']] }),
    ),
  ),
  channels: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128)),
              v.metadata({ examples: ['project_1337'] }),
            ),
          ),
          v.minLength(1),
          v.maxLength(10),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.description('List of message channels this endpoint listens to (omit for all)'),
      v.metadata({ examples: [['project_123', 'group_2']] }),
    ),
  ),
  secret: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))),
      v.description(
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      ),
      v.metadata({ examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'] }),
    ),
  ),
  metadata: v.optional(v.record(v.string(), v.string()), {}),
})

export type EndpointIn = v.InferOutput<typeof EndpointInSchema>

export const EndpointOutSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  metadata: v.record(v.string(), v.string()),
  description: v.pipe(v.string(), v.description('An example endpoint name')),
  throttleRate: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      ),
    ),
  ),
  uid: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      ),
      v.description('Optional unique identifier for the endpoint'),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
    v.metadata({ examples: ['https://example.com/webhook/'] }),
  ),
  disabled: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
  eventTypes: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
              v.metadata({ examples: ['user.signup'] }),
            ),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.metadata({ examples: [['user.signup', 'user.deleted']] }),
    ),
  ),
  channels: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128)),
              v.metadata({ examples: ['project_1337'] }),
            ),
          ),
          v.minLength(1),
          v.maxLength(10),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.description('List of message channels this endpoint listens to (omit for all)'),
      v.metadata({ examples: [['project_123', 'group_2']] }),
    ),
  ),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiry: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
      ),
    ),
  ),
})

export type EndpointOut = v.InferOutput<typeof EndpointOutSchema>

export const ListResponseEndpointOutSchema = v.object({
  data: v.array(EndpointOutSchema),
  iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
  prevIterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] }))),
  done: v.boolean(),
})

export type ListResponseEndpointOut = v.InferOutput<typeof ListResponseEndpointOutSchema>

export const EndpointUpdateSchema = v.object({
  description: v.pipe(
    v.optional(v.string(), ''),
    v.metadata({ examples: ['An example endpoint name'] }),
  ),
  throttleRate: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description(
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      ),
    ),
  ),
  uid: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      ),
      v.description('Optional unique identifier for the endpoint'),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
    v.metadata({ examples: ['https://example.com/webhook/'] }),
  ),
  disabled: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
  eventTypes: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
              v.metadata({ examples: ['user.signup'] }),
            ),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.metadata({ examples: [['user.signup', 'user.deleted']] }),
    ),
  ),
  channels: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128)),
              v.metadata({ examples: ['project_1337'] }),
            ),
          ),
          v.minLength(1),
          v.maxLength(10),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.description('List of message channels this endpoint listens to (omit for all)'),
      v.metadata({ examples: [['project_123', 'group_2']] }),
    ),
  ),
  metadata: v.optional(v.record(v.string(), v.string()), {}),
})

export type EndpointUpdate = v.InferOutput<typeof EndpointUpdateSchema>

export const EndpointPatchSchema = v.partial(
  v.object({
    description: v.string(),
    throttleRate: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      ),
    ),
    uid: v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      ),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
    url: v.pipe(v.string(), v.url()),
    disabled: v.boolean(),
    eventTypes: v.nullable(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
            v.metadata({ examples: ['user.signup'] }),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    channels: v.nullable(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128)),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    metadata: v.record(v.string(), v.string()),
  }),
)

export type EndpointPatch = v.InferOutput<typeof EndpointPatchSchema>

export const EndpointSecretOutSchema = v.object({
  key: v.pipe(
    v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)),
    v.description(
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    ),
    v.metadata({ examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'] }),
  ),
})

export type EndpointSecretOut = v.InferOutput<typeof EndpointSecretOutSchema>

export const EndpointSecretRotateInSchema = v.object({
  key: v.pipe(
    v.optional(v.nullable(v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))), null),
    v.description(
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    ),
    v.metadata({ examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'] }),
  ),
  gracePeriodSeconds: v.pipe(
    v.optional(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(0),
          v.maxValue(4294967295),
          v.minValue(0),
          v.maxValue(604800),
        ),
      ),
      86400,
    ),
    v.description(
      'How long the old secret will be valid for, in seconds.\n\nValid values are between 0 (immediate expiry) and 7 days. The default is 24 hours.',
    ),
  ),
})

export type EndpointSecretRotateIn = v.InferOutput<typeof EndpointSecretRotateInSchema>

export const EndpointStatsRangeSchema = v.partial(
  v.object({
    since: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    until: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type EndpointStatsRange = v.InferOutput<typeof EndpointStatsRangeSchema>

export const EndpointStatsSchema = v.object({
  success: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  pending: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  sending: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  fail: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  canceled: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type EndpointStats = v.InferOutput<typeof EndpointStatsSchema>

export const EventExampleInSchema = v.object({
  eventType: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
    v.metadata({ examples: ['user.signup'] }),
  ),
})

export type EventExampleIn = v.InferOutput<typeof EventExampleInSchema>

export const MessageOutSchema = v.object({
  eventId: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      ),
      v.description('Optional unique identifier for the message'),
      v.metadata({ examples: ['unique-msg-identifier'] }),
    ),
  ),
  eventType: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
    v.metadata({ examples: ['user.signup'] }),
  ),
  payload: v.pipe(
    v.any(),
    v.metadata({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
  ),
  channels: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128)),
              v.metadata({ examples: ['project_1337'] }),
            ),
          ),
          v.minLength(1),
          v.maxLength(5),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.description('List of free-form identifiers that endpoints can filter by'),
      v.metadata({ examples: [['project_123', 'group_2']] }),
    ),
  ),
  id: v.pipe(v.string(), v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type MessageOut = v.InferOutput<typeof MessageOutSchema>

export const RecoverInSchema = v.object({
  since: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  until: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type RecoverIn = v.InferOutput<typeof RecoverInSchema>

export const BackgroundTaskStatusSchema = v.literal('running')

export type BackgroundTaskStatus = v.InferOutput<typeof BackgroundTaskStatusSchema>

export const BackgroundTaskTypeSchema = v.literal('endpoint.recover')

export type BackgroundTaskType = v.InferOutput<typeof BackgroundTaskTypeSchema>

export const RecoverOutSchema = v.object({
  id: v.string(),
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type RecoverOut = v.InferOutput<typeof RecoverOutSchema>

export const EndpointHeadersOutSchema = v.pipe(
  v.object({
    headers: v.pipe(
      v.record(v.string(), v.string()),
      v.metadata({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
    ),
    sensitive: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.metadata({ examples: [['Authorization']] }),
    ),
  }),
  v.description(
    'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
  ),
)

export type EndpointHeadersOut = v.InferOutput<typeof EndpointHeadersOutSchema>

export const EndpointHeadersPatchInSchema = v.object({
  headers: v.pipe(
    v.record(v.string(), v.nullable(v.string())),
    v.metadata({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
  ),
})

export type EndpointHeadersPatchIn = v.InferOutput<typeof EndpointHeadersPatchInSchema>

export const EndpointHeadersInSchema = v.object({
  headers: v.pipe(
    v.record(v.string(), v.string()),
    v.metadata({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
  ),
})

export type EndpointHeadersIn = v.InferOutput<typeof EndpointHeadersInSchema>

export const EventTypeInSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
    v.metadata({ examples: ['user.signup'] }),
  ),
  description: v.pipe(v.string(), v.metadata({ examples: ['A user has signed up'] })),
  archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
  deprecated: v.optional(v.boolean(), false),
  schemas: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), v.any())),
      v.description('The schema for the event type for a specific version as a JSON schema.'),
      v.metadata({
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
    ),
  ),
  featureFlag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
      v.metadata({ examples: ['cool-new-feature'] }),
    ),
  ),
})

export type EventTypeIn = v.InferOutput<typeof EventTypeInSchema>

export const EventTypeOutSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
    v.metadata({ examples: ['user.signup'] }),
  ),
  description: v.pipe(v.string(), v.metadata({ examples: ['A user has signed up'] })),
  archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
  deprecated: v.boolean(),
  schemas: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), v.any())),
      v.description('The schema for the event type for a specific version as a JSON schema.'),
      v.metadata({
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
    ),
  ),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  featureFlag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
      v.metadata({ examples: ['cool-new-feature'] }),
    ),
  ),
})

export type EventTypeOut = v.InferOutput<typeof EventTypeOutSchema>

export const ListResponseEventTypeOutSchema = v.object({
  data: v.array(EventTypeOutSchema),
  iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
  prevIterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] }))),
  done: v.boolean(),
})

export type ListResponseEventTypeOut = v.InferOutput<typeof ListResponseEventTypeOutSchema>

export const EventTypeUpdateSchema = v.object({
  description: v.pipe(v.string(), v.metadata({ examples: ['A user has signed up'] })),
  archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
  deprecated: v.optional(v.boolean(), false),
  schemas: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), v.any())),
      v.description('The schema for the event type for a specific version as a JSON schema.'),
      v.metadata({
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
    ),
  ),
  featureFlag: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
      v.metadata({ examples: ['cool-new-feature'] }),
    ),
  ),
})

export type EventTypeUpdate = v.InferOutput<typeof EventTypeUpdateSchema>

export const EventTypePatchSchema = v.partial(
  v.object({
    description: v.string(),
    archived: v.boolean(),
    deprecated: v.boolean(),
    schemas: v.pipe(
      v.nullable(v.record(v.string(), v.any())),
      v.metadata({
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
    ),
    featureFlag: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
      v.metadata({ examples: ['cool-new-feature'] }),
    ),
  }),
)

export type EventTypePatch = v.InferOutput<typeof EventTypePatchSchema>

export const MessageInSchema = v.object({
  eventId: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      ),
      v.description('Optional unique identifier for the message'),
      v.metadata({ examples: ['unique-msg-identifier'] }),
    ),
  ),
  eventType: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
    v.metadata({ examples: ['user.signup'] }),
  ),
  payload: v.pipe(
    v.any(),
    v.metadata({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
  ),
  channels: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128)),
              v.metadata({ examples: ['project_1337'] }),
            ),
          ),
          v.minLength(1),
          v.maxLength(5),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.description('List of free-form identifiers that endpoints can filter by'),
      v.metadata({ examples: [['project_123', 'group_2']] }),
    ),
  ),
  payloadRetentionPeriod: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(5n),
        v.maxValue(90n),
      ),
      90n,
    ),
    v.metadata({ examples: [90] }),
  ),
  application: v.optional(
    v.pipe(
      v.nullable(ApplicationInSchema),
      v.description(
        'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
      ),
    ),
  ),
})

export type MessageIn = v.InferOutput<typeof MessageInSchema>

export const ListResponseMessageOutSchema = v.object({
  data: v.array(MessageOutSchema),
  iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
  prevIterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] }))),
  done: v.boolean(),
})

export type ListResponseMessageOut = v.InferOutput<typeof ListResponseMessageOutSchema>

export const BulkExpungeContentsInSchema = v.object({
  ids: v.pipe(
    v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9\-_.]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.metadata({ examples: ['unique-msg-identifier'] }),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      [],
    ),
    v.description('Message ID or UID to delete'),
  ),
})

export type BulkExpungeContentsIn = v.InferOutput<typeof BulkExpungeContentsInSchema>

export const BulkExpungeStatusSchema = v.picklist(['expunged', 'not-found'])

export type BulkExpungeStatus = v.InferOutput<typeof BulkExpungeStatusSchema>

export const BulkExpungeContentsOutSchema = v.object({
  results: v.pipe(
    v.record(v.string(), BulkExpungeStatusSchema),
    v.description('Results of expunging (by ID)'),
  ),
})

export type BulkExpungeContentsOut = v.InferOutput<typeof BulkExpungeContentsOutSchema>

export const MessageStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
  ),
)

export type MessageStatus = v.InferOutput<typeof MessageStatusSchema>

export const MessageStatusTextSchema = v.picklist(['success', 'pending', 'fail', 'sending'])

export type MessageStatusText = v.InferOutput<typeof MessageStatusTextSchema>

export const MessageAttemptTriggerTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1'),
)

export type MessageAttemptTriggerType = v.InferOutput<typeof MessageAttemptTriggerTypeSchema>

export const MessageAttemptOutSchema = v.object({
  url: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
    v.metadata({ examples: ['https://example.com/webhook/'] }),
  ),
  response: v.pipe(v.string(), v.metadata({ examples: ['{}'] })),
  responseStatusCode: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
  responseDurationMs: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Response duration in milliseconds.'),
  ),
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  triggerType: MessageAttemptTriggerTypeSchema,
  msgId: v.pipe(v.string(), v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  endpointId: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  id: v.pipe(v.string(), v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type MessageAttemptOut = v.InferOutput<typeof MessageAttemptOutSchema>

export const MessageEndpointOutSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  nextAttempt: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  description: v.pipe(v.string(), v.description('An example endpoint name')),
  throttleRate: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      ),
    ),
  ),
  uid: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      ),
      v.description('Optional unique identifier for the endpoint'),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
    v.metadata({ examples: ['https://example.com/webhook/'] }),
  ),
  disabled: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
  eventTypes: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
              v.metadata({ examples: ['user.signup'] }),
            ),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.metadata({ examples: [['user.signup', 'user.deleted']] }),
    ),
  ),
  channels: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128)),
              v.metadata({ examples: ['project_1337'] }),
            ),
          ),
          v.minLength(1),
          v.maxLength(10),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.description('List of message channels this endpoint listens to (omit for all)'),
      v.metadata({ examples: [['project_123', 'group_2']] }),
    ),
  ),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiry: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
      ),
    ),
  ),
})

export type MessageEndpointOut = v.InferOutput<typeof MessageEndpointOutSchema>

export const ListResponseMessageEndpointOutSchema = v.object({
  data: v.array(MessageEndpointOutSchema),
  iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
  prevIterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] }))),
  done: v.boolean(),
})

export type ListResponseMessageEndpointOut = v.InferOutput<
  typeof ListResponseMessageEndpointOutSchema
>

export const EmptyResponseSchema = v.object({})

export type EmptyResponse = v.InferOutput<typeof EmptyResponseSchema>

export const EndpointMessageOutSchema = v.pipe(
  v.object({
    status: MessageStatusSchema,
    statusText: MessageStatusTextSchema,
    nextAttempt: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    eventId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.description('Optional unique identifier for the message'),
        v.metadata({ examples: ['unique-msg-identifier'] }),
      ),
    ),
    eventType: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
      v.metadata({ examples: ['user.signup'] }),
    ),
    payload: v.pipe(
      v.any(),
      v.metadata({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
    ),
    channels: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128)),
                v.metadata({ examples: ['project_1337'] }),
              ),
            ),
            v.minLength(1),
            v.maxLength(5),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        v.description('List of free-form identifiers that endpoints can filter by'),
        v.metadata({ examples: [['project_123', 'group_2']] }),
      ),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description(
    'A model containing information on a given message plus additional fields on the last attempt for that message.',
  ),
)

export type EndpointMessageOut = v.InferOutput<typeof EndpointMessageOutSchema>

export const ListResponseEndpointMessageOutSchema = v.object({
  data: v.array(EndpointMessageOutSchema),
  iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
  prevIterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] }))),
  done: v.boolean(),
})

export type ListResponseEndpointMessageOut = v.InferOutput<
  typeof ListResponseEndpointMessageOutSchema
>

export const StatusCodeClassSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(100),
    v.literal(200),
    v.literal(300),
    v.literal(400),
    v.literal(500),
  ]),
  v.description(
    'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
  ),
)

export type StatusCodeClass = v.InferOutput<typeof StatusCodeClassSchema>

export const ListResponseMessageAttemptOutSchema = v.object({
  data: v.array(MessageAttemptOutSchema),
  iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
  prevIterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] }))),
  done: v.boolean(),
})

export type ListResponseMessageAttemptOut = v.InferOutput<
  typeof ListResponseMessageAttemptOutSchema
>

export const HTTPBearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'HTTP Bearer token passed in the `Authorization` header',
}

export const getApiV1HealthPingHandler = defineHandler({})

export const headApiV1HealthPingHandler = defineHandler({})

export const getApiV1HealthHandler = defineHandler({})

export const headApiV1HealthHandler = defineHandler({})

export const postApiV1AuthLogoutHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
})

export const postApiV1AuthAppPortalAccessAppIdHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: AppPortalAccessInSchema,
  response: AppPortalAccessOutSchema,
})

export const getApiV1AppHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('Limit the number of returned items'),
      ),
      iterator: v.pipe(
        v.nullable(v.string()),
        v.description('The iterator returned from a prior invocation'),
        v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      ),
      order: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(OrderingSchema),
        ),
        v.description('The sorting order of the returned items'),
      ),
    }),
  ),
  response: ListResponseApplicationOutSchema,
})

export const postApiV1AppHandler = defineHandler({
  query: v.object({
    get_if_exists: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: ApplicationInSchema,
  response: ApplicationOutSchema,
})

export const getApiV1AppAppIdHandler = defineHandler({ response: ApplicationOutSchema })

export const putApiV1AppAppIdHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
  }),
  json: ApplicationInSchema,
  response: ApplicationOutSchema,
})

export const deleteApiV1AppAppIdHandler = defineHandler({})

export const patchApiV1AppAppIdHandler = defineHandler({
  json: ApplicationPatchSchema,
  response: ApplicationOutSchema,
})

export const getApiV1AppAppIdEndpointHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('Limit the number of returned items'),
      ),
      iterator: v.pipe(
        v.nullable(v.string()),
        v.description('The iterator returned from a prior invocation'),
        v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      ),
      order: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(OrderingSchema),
        ),
        v.description('The sorting order of the returned items'),
      ),
    }),
  ),
  response: ListResponseEndpointOutSchema,
})

export const postApiV1AppAppIdEndpointHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: EndpointInSchema,
  response: EndpointOutSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  response: EndpointOutSchema,
})

export const putApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  json: EndpointUpdateSchema,
  response: EndpointOutSchema,
})

export const deleteApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
})

export const patchApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  json: EndpointPatchSchema,
  response: EndpointOutSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdSecretHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  response: EndpointSecretOutSchema,
})

export const postApiV1AppAppIdEndpointEndpointIdSecretRotateHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: EndpointSecretRotateInSchema,
  response: EndpointSecretOutSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdStatsHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  query: v.partial(
    v.object({
      since: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: EndpointStatsSchema,
})

export const postApiV1AppAppIdEndpointEndpointIdSendExampleHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: EventExampleInSchema,
  response: MessageOutSchema,
})

export const postApiV1AppAppIdEndpointEndpointIdRecoverHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: RecoverInSchema,
  response: RecoverOutSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdHeadersHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  response: EndpointHeadersOutSchema,
})

export const putApiV1AppAppIdEndpointEndpointIdHeadersHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  json: EndpointHeadersInSchema,
})

export const patchApiV1AppAppIdEndpointEndpointIdHeadersHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  json: EndpointHeadersPatchInSchema,
})

export const getApiV1EventTypeHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('Limit the number of returned items'),
      ),
    ),
    iterator: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
        v.description('The iterator returned from a prior invocation'),
        v.metadata({ examples: ['user.signup'] }),
      ),
    ),
    order: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(OrderingSchema),
        ),
        v.description('The sorting order of the returned items'),
      ),
    ),
    include_archived: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'When `true` archived (deleted but not expunged) items are included in the response',
      ),
    ),
    with_content: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('When `true` the full item (including the schema) is included in the response'),
    ),
  }),
  response: ListResponseEventTypeOutSchema,
})

export const postApiV1EventTypeHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: EventTypeInSchema,
  response: EventTypeOutSchema,
})

export const getApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: v.object({
    event_type_name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
      v.metadata({ examples: ['user.signup'] }),
    ),
  }),
  response: EventTypeOutSchema,
})

export const putApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: v.object({
    event_type_name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
      v.metadata({ examples: ['user.signup'] }),
    ),
  }),
  json: EventTypeUpdateSchema,
  response: EventTypeOutSchema,
})

export const deleteApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: v.object({
    event_type_name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
      v.metadata({ examples: ['user.signup'] }),
    ),
  }),
  query: v.object({
    expunge: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
      ),
    ),
  }),
})

export const patchApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: v.object({
    event_type_name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
      v.metadata({ examples: ['user.signup'] }),
    ),
  }),
  json: EventTypePatchSchema,
  response: EventTypeOutSchema,
})

export const getApiV1AppAppIdMsgHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('Limit the number of returned items'),
      ),
    ),
    iterator: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The iterator returned from a prior invocation'),
        v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
        v.description('Filter response based on the channel'),
        v.metadata({ examples: ['project_1337'] }),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Only include items created before a certain date'),
      ),
    ),
    after: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Only include items created after a certain date'),
      ),
    ),
    with_content: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description('When `true` message payloads are included in the response'),
    ),
    event_types: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                  v.metadata({ examples: ['user.signup'] }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        v.description('Filter response based on the event type'),
      ),
    ),
  }),
  response: ListResponseMessageOutSchema,
})

export const postApiV1AppAppIdMsgHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
  }),
  query: v.object({
    with_content: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description('When `true` message payloads are included in the response'),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: MessageInSchema,
  response: MessageOutSchema,
})

export const getApiV1AppAppIdMsgMsgIdHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    msg_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-msg-identifier'] }),
    ),
  }),
  query: v.object({
    with_content: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description('When `true` message payloads are included in the response'),
    ),
  }),
  response: MessageOutSchema,
})

export const deleteApiV1AppAppIdMsgMsgIdContentHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    msg_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-msg-identifier'] }),
    ),
  }),
})

export const postApiV1AppAppIdMsgBulkExpungeHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: BulkExpungeContentsInSchema,
  response: BulkExpungeContentsOutSchema,
})

export const getApiV1AppAppIdMsgMsgIdAttemptAttemptIdHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    msg_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-msg-identifier'] }),
    ),
    attempt_id: v.pipe(v.string(), v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  }),
  response: MessageAttemptOutSchema,
})

export const deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    msg_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-msg-identifier'] }),
    ),
    attempt_id: v.pipe(v.string(), v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  }),
})

export const getApiV1AppAppIdMsgMsgIdEndpointHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    msg_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-msg-identifier'] }),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('Limit the number of returned items'),
      ),
      iterator: v.pipe(
        v.nullable(v.string()),
        v.description('The iterator returned from a prior invocation'),
        v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      ),
    }),
  ),
  response: ListResponseMessageEndpointOutSchema,
})

export const postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    msg_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-msg-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  response: EmptyResponseSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdMsgHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('Limit the number of returned items'),
      ),
    ),
    iterator: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The iterator returned from a prior invocation'),
        v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
        v.description('Filter response based on the channel'),
        v.metadata({ examples: ['project_1337'] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
            ),
          ),
        ),
        v.description('Filter response based on the delivery status'),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Only include items created before a certain date'),
      ),
    ),
    after: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Only include items created after a certain date'),
      ),
    ),
    with_content: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description('When `true` message payloads are included in the response'),
    ),
    event_types: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                  v.metadata({ examples: ['user.signup'] }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        v.description('Filter response based on the event type'),
      ),
    ),
  }),
  response: ListResponseEndpointMessageOutSchema,
})

export const getApiV1AppAppIdAttemptEndpointEndpointIdHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    endpoint_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-ep-identifier'] }),
    ),
  }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('Limit the number of returned items'),
      ),
    ),
    iterator: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The iterator returned from a prior invocation'),
        v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
            ),
          ),
        ),
        v.description('Filter response based on the delivery status'),
      ),
    ),
    status_code_class: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 100, 200, 300, 400, 500] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(100),
                v.literal(200),
                v.literal(300),
                v.literal(400),
                v.literal(500),
              ]),
            ),
          ),
        ),
        v.description('Filter response based on the HTTP status code'),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
        v.description('Filter response based on the channel'),
        v.metadata({ examples: ['project_1337'] }),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Only include items created before a certain date'),
      ),
    ),
    after: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Only include items created after a certain date'),
      ),
    ),
    with_content: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description('When `true` attempt content is included in the response'),
    ),
    event_types: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                  v.metadata({ examples: ['user.signup'] }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        v.description('Filter response based on the event type'),
      ),
    ),
  }),
  response: ListResponseMessageAttemptOutSchema,
})

export const getApiV1AppAppIdAttemptMsgMsgIdHandler = defineHandler({
  param: v.object({
    app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-app-identifier'] }),
    ),
    msg_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['unique-msg-identifier'] }),
    ),
  }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('Limit the number of returned items'),
      ),
    ),
    iterator: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The iterator returned from a prior invocation'),
        v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
            ),
          ),
        ),
        v.description('Filter response based on the delivery status'),
      ),
    ),
    status_code_class: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 100, 200, 300, 400, 500] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(100),
                v.literal(200),
                v.literal(300),
                v.literal(400),
                v.literal(500),
              ]),
            ),
          ),
        ),
        v.description('Filter response based on the HTTP status code'),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
        v.description('Filter response based on the channel'),
        v.metadata({ examples: ['project_1337'] }),
      ),
    ),
    endpoint_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.description('Filter the attempts based on the attempted endpoint'),
        v.metadata({ examples: ['unique-ep-identifier'] }),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Only include items created before a certain date'),
      ),
    ),
    after: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Only include items created after a certain date'),
      ),
    ),
    with_content: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description('When `true` attempt content is included in the response'),
    ),
    event_types: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                  v.metadata({ examples: ['user.signup'] }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        v.description('Filter response based on the event type'),
      ),
    ),
  }),
  response: ListResponseMessageAttemptOutSchema,
})
