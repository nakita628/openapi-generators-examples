import * as v from 'valibot'

export const EndpointCreatedEventDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EndpointCreatedEventData' }),
)

export type EndpointCreatedEventData = v.InferOutput<typeof EndpointCreatedEventDataSchema>

export const EndpointCreatedEventSchema = v.pipe(
  v.pipe(
    v.object({
      data: EndpointCreatedEventDataSchema,
      type: v.optional(v.literal('endpoint.created'), 'endpoint.created'),
    }),
    v.description('Sent when an endpoint is created.'),
  ),
  v.metadata({ ref: 'EndpointCreatedEvent' }),
)

export type EndpointCreatedEvent = v.InferOutput<typeof EndpointCreatedEventSchema>

export const EndpointDeletedEventDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EndpointDeletedEventData' }),
)

export type EndpointDeletedEventData = v.InferOutput<typeof EndpointDeletedEventDataSchema>

export const EndpointDeletedEventSchema = v.pipe(
  v.pipe(
    v.object({
      data: EndpointDeletedEventDataSchema,
      type: v.optional(v.literal('endpoint.deleted'), 'endpoint.deleted'),
    }),
    v.description('Sent when an endpoint is deleted.'),
  ),
  v.metadata({ ref: 'EndpointDeletedEvent' }),
)

export type EndpointDeletedEvent = v.InferOutput<typeof EndpointDeletedEventSchema>

export const EndpointDisabledEventDataSchema = v.pipe(
  v.pipe(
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
    v.description(
      'Sent when an endpoint has been automatically disabled after continuous failures.',
    ),
  ),
  v.metadata({ ref: 'EndpointDisabledEventData' }),
)

export type EndpointDisabledEventData = v.InferOutput<typeof EndpointDisabledEventDataSchema>

export const EndpointDisabledEventSchema = v.pipe(
  v.pipe(
    v.object({
      data: EndpointDisabledEventDataSchema,
      type: v.optional(v.literal('endpoint.disabled'), 'endpoint.disabled'),
    }),
    v.description(
      'Sent when an endpoint has been automatically disabled after continuous failures.',
    ),
  ),
  v.metadata({ ref: 'EndpointDisabledEvent' }),
)

export type EndpointDisabledEvent = v.InferOutput<typeof EndpointDisabledEventSchema>

export const EndpointUpdatedEventDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EndpointUpdatedEventData' }),
)

export type EndpointUpdatedEventData = v.InferOutput<typeof EndpointUpdatedEventDataSchema>

export const EndpointUpdatedEventSchema = v.pipe(
  v.pipe(
    v.object({
      data: EndpointUpdatedEventDataSchema,
      type: v.optional(v.literal('endpoint.updated'), 'endpoint.updated'),
    }),
    v.description('Sent when an endpoint is updated.'),
  ),
  v.metadata({ ref: 'EndpointUpdatedEvent' }),
)

export type EndpointUpdatedEvent = v.InferOutput<typeof EndpointUpdatedEventSchema>

export const MessageAttempetLastSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    responseStatusCode: v.pipe(v.number(), v.integer()),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'MessageAttempetLast' }),
)

export type MessageAttempetLast = v.InferOutput<typeof MessageAttempetLastSchema>

export const MessageAttemptExhaustedEventDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MessageAttemptExhaustedEventData' }),
)

export type MessageAttemptExhaustedEventData = v.InferOutput<
  typeof MessageAttemptExhaustedEventDataSchema
>

export const MessageAttemptExhaustedEventSchema = v.pipe(
  v.pipe(
    v.object({
      data: MessageAttemptExhaustedEventDataSchema,
      type: v.optional(v.literal('message.attempt.exhausted'), 'message.attempt.exhausted'),
    }),
    v.description(
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
    ),
  ),
  v.metadata({ ref: 'MessageAttemptExhaustedEvent' }),
)

export type MessageAttemptExhaustedEvent = v.InferOutput<typeof MessageAttemptExhaustedEventSchema>

export const MessageAttemptFailingEventDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MessageAttemptFailingEventData' }),
)

export type MessageAttemptFailingEventData = v.InferOutput<
  typeof MessageAttemptFailingEventDataSchema
>

export const MessageAttemptFailingEventSchema = v.pipe(
  v.pipe(
    v.object({
      data: MessageAttemptFailingEventDataSchema,
      type: v.optional(v.literal('message.attempt.failing'), 'message.attempt.failing'),
    }),
    v.description(
      "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
    ),
  ),
  v.metadata({ ref: 'MessageAttemptFailingEvent' }),
)

export type MessageAttemptFailingEvent = v.InferOutput<typeof MessageAttemptFailingEventSchema>

export const MessageAttemptRecoveredEventDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MessageAttemptRecoveredEventData' }),
)

export type MessageAttemptRecoveredEventData = v.InferOutput<
  typeof MessageAttemptRecoveredEventDataSchema
>

export const MessageAttemptRecoveredEventSchema = v.pipe(
  v.pipe(
    v.object({
      data: MessageAttemptRecoveredEventDataSchema,
      type: v.optional(v.literal('message.attempt.recovered'), 'message.attempt.recovered'),
    }),
    v.description(
      'Sent on a successful dispatch after an earlier failure op webhook has already been sent.',
    ),
  ),
  v.metadata({ ref: 'MessageAttemptRecoveredEvent' }),
)

export type MessageAttemptRecoveredEvent = v.InferOutput<typeof MessageAttemptRecoveredEventSchema>

export const HttpErrorOutSchema = v.pipe(
  v.object({ code: v.string(), detail: v.string() }),
  v.metadata({ ref: 'HttpErrorOut' }),
)

export type HttpErrorOut = v.InferOutput<typeof HttpErrorOutSchema>

export const ValidationErrorItemSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ValidationErrorItem' }),
)

export type ValidationErrorItem = v.InferOutput<typeof ValidationErrorItemSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.object({ detail: v.array(ValidationErrorItemSchema) }),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const ApplicationInSchema = v.pipe(
  v.object({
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
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.description('Optional unique identifier for the application'),
        v.metadata({ examples: ['unique-app-identifier'] }),
      ),
    ),
    metadata: v.optional(v.record(v.string(), v.string()), {}),
  }),
  v.metadata({ ref: 'ApplicationIn' }),
)

export type ApplicationIn = v.InferOutput<typeof ApplicationInSchema>

export const AppPortalAccessInSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppPortalAccessIn' }),
)

export type AppPortalAccessIn = v.InferOutput<typeof AppPortalAccessInSchema>

export const AppPortalAccessOutSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
      v.metadata({ examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'] }),
    ),
    token: v.pipe(v.string(), v.metadata({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] })),
  }),
  v.metadata({ ref: 'AppPortalAccessOut' }),
)

export type AppPortalAccessOut = v.InferOutput<typeof AppPortalAccessOutSchema>

export const ApplicationOutSchema = v.pipe(
  v.object({
    uid: v.optional(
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
  }),
  v.metadata({ ref: 'ApplicationOut' }),
)

export type ApplicationOut = v.InferOutput<typeof ApplicationOutSchema>

export const OrderingSchema = v.pipe(
  v.pipe(
    v.picklist(['ascending', 'descending']),
    v.description('Defines the ordering in a listing of results.'),
  ),
  v.metadata({ ref: 'Ordering' }),
)

export type Ordering = v.InferOutput<typeof OrderingSchema>

export const ListResponseApplicationOutSchema = v.pipe(
  v.object({
    data: v.array(ApplicationOutSchema),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
    done: v.boolean(),
  }),
  v.metadata({ ref: 'ListResponse_ApplicationOut_' }),
)

export type ListResponseApplicationOut = v.InferOutput<typeof ListResponseApplicationOutSchema>

export const ApplicationPatchSchema = v.pipe(
  v.partial(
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
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        v.metadata({ examples: ['unique-app-identifier'] }),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'ApplicationPatch' }),
)

export type ApplicationPatch = v.InferOutput<typeof ApplicationPatchSchema>

export const EndpointInSchema = v.pipe(
  v.object({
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
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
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
  }),
  v.metadata({ ref: 'EndpointIn' }),
)

export type EndpointIn = v.InferOutput<typeof EndpointInSchema>

export const EndpointOutSchema = v.pipe(
  v.object({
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
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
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
  }),
  v.metadata({ ref: 'EndpointOut' }),
)

export type EndpointOut = v.InferOutput<typeof EndpointOutSchema>

export const ListResponseEndpointOutSchema = v.pipe(
  v.object({
    data: v.array(EndpointOutSchema),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
    done: v.boolean(),
  }),
  v.metadata({ ref: 'ListResponse_EndpointOut_' }),
)

export type ListResponseEndpointOut = v.InferOutput<typeof ListResponseEndpointOutSchema>

export const EndpointUpdateSchema = v.pipe(
  v.object({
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
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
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
  }),
  v.metadata({ ref: 'EndpointUpdate' }),
)

export type EndpointUpdate = v.InferOutput<typeof EndpointUpdateSchema>

export const EndpointPatchSchema = v.pipe(
  v.partial(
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
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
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
  ),
  v.metadata({ ref: 'EndpointPatch' }),
)

export type EndpointPatch = v.InferOutput<typeof EndpointPatchSchema>

export const EndpointSecretOutSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)),
      v.description(
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      ),
      v.metadata({ examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'] }),
    ),
  }),
  v.metadata({ ref: 'EndpointSecretOut' }),
)

export type EndpointSecretOut = v.InferOutput<typeof EndpointSecretOutSchema>

export const EndpointSecretRotateInSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.optional(
        v.nullable(v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))),
        null,
      ),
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
  }),
  v.metadata({ ref: 'EndpointSecretRotateIn' }),
)

export type EndpointSecretRotateIn = v.InferOutput<typeof EndpointSecretRotateInSchema>

export const EndpointStatsRangeSchema = v.pipe(
  v.partial(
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
  v.metadata({ ref: 'EndpointStatsRange' }),
)

export type EndpointStatsRange = v.InferOutput<typeof EndpointStatsRangeSchema>

export const EndpointStatsSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    pending: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sending: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    fail: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    canceled: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({ ref: 'EndpointStats' }),
)

export type EndpointStats = v.InferOutput<typeof EndpointStatsSchema>

export const EventExampleInSchema = v.pipe(
  v.object({
    eventType: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
      v.metadata({ examples: ['user.signup'] }),
    ),
  }),
  v.metadata({ ref: 'EventExampleIn' }),
)

export type EventExampleIn = v.InferOutput<typeof EventExampleInSchema>

export const MessageOutSchema = v.pipe(
  v.object({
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
  v.metadata({ ref: 'MessageOut' }),
)

export type MessageOut = v.InferOutput<typeof MessageOutSchema>

export const RecoverInSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RecoverIn' }),
)

export type RecoverIn = v.InferOutput<typeof RecoverInSchema>

export const BackgroundTaskStatusSchema = v.pipe(
  v.literal('running'),
  v.metadata({ ref: 'BackgroundTaskStatus' }),
)

export type BackgroundTaskStatus = v.InferOutput<typeof BackgroundTaskStatusSchema>

export const BackgroundTaskTypeSchema = v.pipe(
  v.literal('endpoint.recover'),
  v.metadata({ ref: 'BackgroundTaskType' }),
)

export type BackgroundTaskType = v.InferOutput<typeof BackgroundTaskTypeSchema>

export const RecoverOutSchema = v.pipe(
  v.object({
    id: v.string(),
    status: BackgroundTaskStatusSchema,
    task: BackgroundTaskTypeSchema,
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'RecoverOut' }),
)

export type RecoverOut = v.InferOutput<typeof RecoverOutSchema>

export const EndpointHeadersOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EndpointHeadersOut' }),
)

export type EndpointHeadersOut = v.InferOutput<typeof EndpointHeadersOutSchema>

export const EndpointHeadersPatchInSchema = v.pipe(
  v.object({
    headers: v.pipe(
      v.record(v.string(), v.nullable(v.string())),
      v.metadata({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
    ),
  }),
  v.metadata({ ref: 'EndpointHeadersPatchIn' }),
)

export type EndpointHeadersPatchIn = v.InferOutput<typeof EndpointHeadersPatchInSchema>

export const EndpointHeadersInSchema = v.pipe(
  v.object({
    headers: v.pipe(
      v.record(v.string(), v.string()),
      v.metadata({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
    ),
  }),
  v.metadata({ ref: 'EndpointHeadersIn' }),
)

export type EndpointHeadersIn = v.InferOutput<typeof EndpointHeadersInSchema>

export const EventTypeInSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EventTypeIn' }),
)

export type EventTypeIn = v.InferOutput<typeof EventTypeInSchema>

export const EventTypeOutSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EventTypeOut' }),
)

export type EventTypeOut = v.InferOutput<typeof EventTypeOutSchema>

export const ListResponseEventTypeOutSchema = v.pipe(
  v.object({
    data: v.array(EventTypeOutSchema),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
    done: v.boolean(),
  }),
  v.metadata({ ref: 'ListResponse_EventTypeOut_' }),
)

export type ListResponseEventTypeOut = v.InferOutput<typeof ListResponseEventTypeOutSchema>

export const EventTypeUpdateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EventTypeUpdate' }),
)

export type EventTypeUpdate = v.InferOutput<typeof EventTypeUpdateSchema>

export const EventTypePatchSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EventTypePatch' }),
)

export type EventTypePatch = v.InferOutput<typeof EventTypePatchSchema>

export const MessageInSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'MessageIn' }),
)

export type MessageIn = v.InferOutput<typeof MessageInSchema>

export const ListResponseMessageOutSchema = v.pipe(
  v.object({
    data: v.array(MessageOutSchema),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
    done: v.boolean(),
  }),
  v.metadata({ ref: 'ListResponse_MessageOut_' }),
)

export type ListResponseMessageOut = v.InferOutput<typeof ListResponseMessageOutSchema>

export const BulkExpungeContentsInSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BulkExpungeContentsIn' }),
)

export type BulkExpungeContentsIn = v.InferOutput<typeof BulkExpungeContentsInSchema>

export const BulkExpungeStatusSchema = v.pipe(
  v.picklist(['expunged', 'not-found']),
  v.metadata({ ref: 'BulkExpungeStatus' }),
)

export type BulkExpungeStatus = v.InferOutput<typeof BulkExpungeStatusSchema>

export const BulkExpungeContentsOutSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.record(v.string(), BulkExpungeStatusSchema),
      v.description('Results of expunging (by ID)'),
    ),
  }),
  v.metadata({ ref: 'BulkExpungeContentsOut' }),
)

export type BulkExpungeContentsOut = v.InferOutput<typeof BulkExpungeContentsOutSchema>

export const MessageStatusSchema = v.pipe(
  v.pipe(
    v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
    v.description(
      'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
    ),
  ),
  v.metadata({ ref: 'MessageStatus' }),
)

export type MessageStatus = v.InferOutput<typeof MessageStatusSchema>

export const MessageStatusTextSchema = v.pipe(
  v.picklist(['success', 'pending', 'fail', 'sending']),
  v.metadata({ ref: 'MessageStatusText' }),
)

export type MessageStatusText = v.InferOutput<typeof MessageStatusTextSchema>

export const MessageAttemptTriggerTypeSchema = v.pipe(
  v.pipe(
    v.union([v.literal(0), v.literal(1)]),
    v.description('The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1'),
  ),
  v.metadata({ ref: 'MessageAttemptTriggerType' }),
)

export type MessageAttemptTriggerType = v.InferOutput<typeof MessageAttemptTriggerTypeSchema>

export const MessageAttemptOutSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'MessageAttemptOut' }),
)

export type MessageAttemptOut = v.InferOutput<typeof MessageAttemptOutSchema>

export const MessageEndpointOutSchema = v.pipe(
  v.object({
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
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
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
  }),
  v.metadata({ ref: 'MessageEndpointOut' }),
)

export type MessageEndpointOut = v.InferOutput<typeof MessageEndpointOutSchema>

export const ListResponseMessageEndpointOutSchema = v.pipe(
  v.object({
    data: v.array(MessageEndpointOutSchema),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
    done: v.boolean(),
  }),
  v.metadata({ ref: 'ListResponse_MessageEndpointOut_' }),
)

export type ListResponseMessageEndpointOut = v.InferOutput<
  typeof ListResponseMessageEndpointOutSchema
>

export const EmptyResponseSchema = v.pipe(v.object({}), v.metadata({ ref: 'EmptyResponse' }))

export type EmptyResponse = v.InferOutput<typeof EmptyResponseSchema>

export const EndpointMessageOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EndpointMessageOut' }),
)

export type EndpointMessageOut = v.InferOutput<typeof EndpointMessageOutSchema>

export const ListResponseEndpointMessageOutSchema = v.pipe(
  v.object({
    data: v.array(EndpointMessageOutSchema),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
    done: v.boolean(),
  }),
  v.metadata({ ref: 'ListResponse_EndpointMessageOut_' }),
)

export type ListResponseEndpointMessageOut = v.InferOutput<
  typeof ListResponseEndpointMessageOutSchema
>

export const StatusCodeClassSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'StatusCodeClass' }),
)

export type StatusCodeClass = v.InferOutput<typeof StatusCodeClassSchema>

export const ListResponseMessageAttemptOutSchema = v.pipe(
  v.object({
    data: v.array(MessageAttemptOutSchema),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
    done: v.boolean(),
  }),
  v.metadata({ ref: 'ListResponse_MessageAttemptOut_' }),
)

export type ListResponseMessageAttemptOut = v.InferOutput<
  typeof ListResponseMessageAttemptOutSchema
>

export const HTTPBearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'HTTP Bearer token passed in the `Authorization` header',
}
