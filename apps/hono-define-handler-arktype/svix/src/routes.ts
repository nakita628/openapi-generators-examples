import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EndpointCreatedEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  'endpointUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
}).describe('Sent when an endpoint is created, updated, or deleted')

export type EndpointCreatedEventData = typeof EndpointCreatedEventDataSchema.infer

export const EndpointCreatedEventSchema = type({
  data: EndpointCreatedEventDataSchema,
  type: "'endpoint.created'",
}).describe('Sent when an endpoint is created.')

export type EndpointCreatedEvent = typeof EndpointCreatedEventSchema.infer

export const EndpointDeletedEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  'endpointUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
}).describe('Sent when an endpoint is created, updated, or deleted')

export type EndpointDeletedEventData = typeof EndpointDeletedEventDataSchema.infer

export const EndpointDeletedEventSchema = type({
  data: EndpointDeletedEventDataSchema,
  type: "'endpoint.deleted'",
}).describe('Sent when an endpoint is deleted.')

export type EndpointDeletedEvent = typeof EndpointDeletedEventSchema.infer

export const EndpointDisabledEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  'endpointUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  failSince: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Sent when an endpoint has been automatically disabled after continuous failures.')

export type EndpointDisabledEventData = typeof EndpointDisabledEventDataSchema.infer

export const EndpointDisabledEventSchema = type({
  data: EndpointDisabledEventDataSchema,
  type: "'endpoint.disabled'",
}).describe('Sent when an endpoint has been automatically disabled after continuous failures.')

export type EndpointDisabledEvent = typeof EndpointDisabledEventSchema.infer

export const EndpointUpdatedEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  'endpointUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
}).describe('Sent when an endpoint is created, updated, or deleted')

export type EndpointUpdatedEventData = typeof EndpointUpdatedEventDataSchema.infer

export const EndpointUpdatedEventSchema = type({
  data: EndpointUpdatedEventDataSchema,
  type: "'endpoint.updated'",
}).describe('Sent when an endpoint is updated.')

export type EndpointUpdatedEvent = typeof EndpointUpdatedEventSchema.infer

export const MessageAttempetLastSchema = type({
  id: 'string',
  responseStatusCode: 'number.integer',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type MessageAttempetLast = typeof MessageAttempetLastSchema.infer

export const MessageAttemptExhaustedEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  msgId: 'string',
  'msgEventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  lastAttempt: MessageAttempetLastSchema,
}).describe(
  'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
)

export type MessageAttemptExhaustedEventData = typeof MessageAttemptExhaustedEventDataSchema.infer

export const MessageAttemptExhaustedEventSchema = type({
  data: MessageAttemptExhaustedEventDataSchema,
  type: "'message.attempt.exhausted'",
}).describe(
  'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
)

export type MessageAttemptExhaustedEvent = typeof MessageAttemptExhaustedEventSchema.infer

export const MessageAttemptFailingEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  msgId: 'string',
  'msgEventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  lastAttempt: MessageAttempetLastSchema,
}).describe(
  'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
)

export type MessageAttemptFailingEventData = typeof MessageAttemptFailingEventDataSchema.infer

export const MessageAttemptFailingEventSchema = type({
  data: MessageAttemptFailingEventDataSchema,
  type: "'message.attempt.failing'",
}).describe(
  "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
)

export type MessageAttemptFailingEvent = typeof MessageAttemptFailingEventSchema.infer

export const MessageAttemptRecoveredEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  msgId: 'string',
  'msgEventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  endpointId: 'string',
  lastAttempt: MessageAttempetLastSchema,
}).describe(
  'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
)

export type MessageAttemptRecoveredEventData = typeof MessageAttemptRecoveredEventDataSchema.infer

export const MessageAttemptRecoveredEventSchema = type({
  data: MessageAttemptRecoveredEventDataSchema,
  type: "'message.attempt.recovered'",
}).describe(
  'Sent on a successful dispatch after an earlier failure op webhook has already been sent.',
)

export type MessageAttemptRecoveredEvent = typeof MessageAttemptRecoveredEventSchema.infer

export const HttpErrorOutSchema = type({ code: 'string', detail: 'string' })

export type HttpErrorOut = typeof HttpErrorOutSchema.infer

export const ValidationErrorItemSchema = type({
  loc: type('string[]').describe(
    'The location as a [`Vec`] of [`String`]s -- often in the form `["body", "field_name"]`, `["query", "field_name"]`, etc. They may, however, be arbitrarily deep.',
  ),
  msg: type('string').describe('The message accompanying the validation error item.'),
  type: type('string').describe(
    'The type of error, often "type_error" or "value_error", but sometimes with more context like as "value_error.number.not_ge"',
  ),
}).describe(
  'Validation errors have their own schema to provide context for invalid requests eg. mismatched types and out of bounds values. There may be any number of these per 422 UNPROCESSABLE ENTITY error.',
)

export type ValidationErrorItem = typeof ValidationErrorItemSchema.infer

export const HTTPValidationErrorSchema = type({ detail: type(ValidationErrorItemSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const ApplicationInSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'throttleRate?': type('number.integer >= 1 | null').describe(
    "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the application'),
  'metadata?': type({ '[string]': 'string' }),
})

export type ApplicationIn = typeof ApplicationInSchema.infer

export const AppPortalAccessInSchema = type({
  'featureFlags?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The set of feature flags the created token will have access to.'),
  'application?': type(ApplicationInSchema)
    .or('null')
    .describe(
      'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
    ),
})

export type AppPortalAccessIn = typeof AppPortalAccessInSchema.infer

export const AppPortalAccessOutSchema = type({
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  token: 'string',
})

export type AppPortalAccessOut = typeof AppPortalAccessOutSchema.infer

export const ApplicationOutSchema = type({
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  name: 'string',
  'throttleRate?': type('number.integer >= 0 | null').describe(
    "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
  ),
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  metadata: type({ '[string]': 'string' }),
})

export type ApplicationOut = typeof ApplicationOutSchema.infer

export const OrderingSchema = type("'ascending' | 'descending'").describe(
  'Defines the ordering in a listing of results.',
)

export type Ordering = typeof OrderingSchema.infer

export const ListResponseApplicationOutSchema = type({
  data: type(ApplicationOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseApplicationOut = typeof ListResponseApplicationOutSchema.infer

export const ApplicationPatchSchema = type({
  'name?': 'string',
  'throttleRate?': type('number.integer >= 0 | null').describe(
    "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  'metadata?': type({ '[string]': 'string' }),
})

export type ApplicationPatch = typeof ApplicationPatchSchema.infer

export const EndpointInSchema = type({
  'description?': 'string',
  'throttleRate?': type('number.integer >= 1 | null').describe(
    'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  'disabled?': 'boolean',
  'eventTypes?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 10'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of message channels this endpoint listens to (omit for all)'),
  'secret?': type(type('string').and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))
    .or('null')
    .describe(
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    ),
  'metadata?': type({ '[string]': 'string' }),
})

export type EndpointIn = typeof EndpointInSchema.infer

export const EndpointOutSchema = type({
  id: 'string',
  metadata: type({ '[string]': 'string' }),
  description: type('string').describe('An example endpoint name'),
  'throttleRate?': type('number.integer >= 0 | null').describe(
    'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  'disabled?': 'boolean',
  'eventTypes?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 10'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of message channels this endpoint listens to (omit for all)'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiry?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
    ),
})

export type EndpointOut = typeof EndpointOutSchema.infer

export const ListResponseEndpointOutSchema = type({
  data: type(EndpointOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseEndpointOut = typeof ListResponseEndpointOutSchema.infer

export const EndpointUpdateSchema = type({
  'description?': 'string',
  'throttleRate?': type('number.integer >= 1 | null').describe(
    'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  'disabled?': 'boolean',
  'eventTypes?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 10'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of message channels this endpoint listens to (omit for all)'),
  'metadata?': type({ '[string]': 'string' }),
})

export type EndpointUpdate = typeof EndpointUpdateSchema.infer

export const EndpointPatchSchema = type({
  'description?': 'string',
  'throttleRate?': type('number.integer >= 0 | null').describe(
    'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  'url?': 'string.url',
  'disabled?': 'boolean',
  'eventTypes?': type(
    type(
      type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    )
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'channels?': type(
    type(
      type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    )
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'metadata?': type({ '[string]': 'string' }),
})

export type EndpointPatch = typeof EndpointPatchSchema.infer

export const EndpointSecretOutSchema = type({
  key: type('string')
    .and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
    .describe(
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    ),
})

export type EndpointSecretOut = typeof EndpointSecretOutSchema.infer

export const EndpointSecretRotateInSchema = type({
  'key?': type(type('string').and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))
    .or('null')
    .describe(
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    ),
  'gracePeriodSeconds?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 & number.integer <= 604800 | null',
  ).describe(
    'How long the old secret will be valid for, in seconds.\n\nValid values are between 0 (immediate expiry) and 7 days. The default is 24 hours.',
  ),
})

export type EndpointSecretRotateIn = typeof EndpointSecretRotateInSchema.infer

export const EndpointStatsRangeSchema = type({
  'since?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type EndpointStatsRange = typeof EndpointStatsRangeSchema.infer

export const EndpointStatsSchema = type({
  success: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  pending: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  sending: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  fail: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  canceled: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type EndpointStats = typeof EndpointStatsSchema.infer

export const EventExampleInSchema = type({
  eventType: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
})

export type EventExampleIn = typeof EventExampleInSchema.infer

export const MessageOutSchema = type({
  'eventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the message'),
  eventType: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  payload: 'unknown',
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 5'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of free-form identifiers that endpoints can filter by'),
  id: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type MessageOut = typeof MessageOutSchema.infer

export const RecoverInSchema = type({
  since: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type RecoverIn = typeof RecoverInSchema.infer

export const BackgroundTaskStatusSchema = type("'running'")

export type BackgroundTaskStatus = typeof BackgroundTaskStatusSchema.infer

export const BackgroundTaskTypeSchema = type("'endpoint.recover'")

export type BackgroundTaskType = typeof BackgroundTaskTypeSchema.infer

export const RecoverOutSchema = type({
  id: 'string',
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type RecoverOut = typeof RecoverOutSchema.infer

export const EndpointHeadersOutSchema = type({
  headers: type({ '[string]': 'string' }),
  sensitive: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe(
  'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
)

export type EndpointHeadersOut = typeof EndpointHeadersOutSchema.infer

export const EndpointHeadersPatchInSchema = type({ headers: type({ '[string]': 'string | null' }) })

export type EndpointHeadersPatchIn = typeof EndpointHeadersPatchInSchema.infer

export const EndpointHeadersInSchema = type({ headers: type({ '[string]': 'string' }) })

export type EndpointHeadersIn = typeof EndpointHeadersInSchema.infer

export const EventTypeInSchema = type({
  name: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  description: 'string',
  'archived?': 'boolean',
  'deprecated?': 'boolean',
  'schemas?': type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('The schema for the event type for a specific version as a JSON schema.'),
  'featureFlag?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
})

export type EventTypeIn = typeof EventTypeInSchema.infer

export const EventTypeOutSchema = type({
  name: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  description: 'string',
  'archived?': 'boolean',
  deprecated: 'boolean',
  'schemas?': type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('The schema for the event type for a specific version as a JSON schema.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'featureFlag?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
})

export type EventTypeOut = typeof EventTypeOutSchema.infer

export const ListResponseEventTypeOutSchema = type({
  data: type(EventTypeOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseEventTypeOut = typeof ListResponseEventTypeOutSchema.infer

export const EventTypeUpdateSchema = type({
  description: 'string',
  'archived?': 'boolean',
  'deprecated?': 'boolean',
  'schemas?': type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('The schema for the event type for a specific version as a JSON schema.'),
  'featureFlag?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
})

export type EventTypeUpdate = typeof EventTypeUpdateSchema.infer

export const EventTypePatchSchema = type({
  'description?': 'string',
  'archived?': 'boolean',
  'deprecated?': 'boolean',
  'schemas?': type(type({ '[string]': 'unknown' })).or('null'),
  'featureFlag?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
})

export type EventTypePatch = typeof EventTypePatchSchema.infer

export const MessageInSchema = type({
  'eventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the message'),
  eventType: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  payload: 'unknown',
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 5'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of free-form identifiers that endpoints can filter by'),
  'payloadRetentionPeriod?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 5n || ctx.mustBe('at least 5'))
    .narrow((data, ctx) => data <= 90n || ctx.mustBe('at most 90')),
  'application?': type(ApplicationInSchema)
    .or('null')
    .describe(
      'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
    ),
})

export type MessageIn = typeof MessageInSchema.infer

export const ListResponseMessageOutSchema = type({
  data: type(MessageOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseMessageOut = typeof ListResponseMessageOutSchema.infer

export const BulkExpungeContentsInSchema = type({
  'ids?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Message ID or UID to delete'),
})

export type BulkExpungeContentsIn = typeof BulkExpungeContentsInSchema.infer

export const BulkExpungeStatusSchema = type("'expunged' | 'not-found'")

export type BulkExpungeStatus = typeof BulkExpungeStatusSchema.infer

export const BulkExpungeContentsOutSchema = type({
  results: type({ '[string]': BulkExpungeStatusSchema }).describe('Results of expunging (by ID)'),
})

export type BulkExpungeContentsOut = typeof BulkExpungeContentsOutSchema.infer

export const MessageStatusSchema = type('0 | 1 | 2 | 3').describe(
  'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
)

export type MessageStatus = typeof MessageStatusSchema.infer

export const MessageStatusTextSchema = type("'success' | 'pending' | 'fail' | 'sending'")

export type MessageStatusText = typeof MessageStatusTextSchema.infer

export const MessageAttemptTriggerTypeSchema = type('0 | 1').describe(
  'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1',
)

export type MessageAttemptTriggerType = typeof MessageAttemptTriggerTypeSchema.infer

export const MessageAttemptOutSchema = type({
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  response: 'string',
  responseStatusCode: 'number.integer',
  responseDurationMs: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Response duration in milliseconds.'),
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  triggerType: MessageAttemptTriggerTypeSchema,
  msgId: 'string',
  endpointId: 'string',
  id: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type MessageAttemptOut = typeof MessageAttemptOutSchema.infer

export const MessageEndpointOutSchema = type({
  id: 'string',
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  'nextAttempt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  description: type('string').describe('An example endpoint name'),
  'throttleRate?': type('number.integer >= 0 | null').describe(
    'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
  ),
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  'disabled?': 'boolean',
  'eventTypes?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 10'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of message channels this endpoint listens to (omit for all)'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiry?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
    ),
})

export type MessageEndpointOut = typeof MessageEndpointOutSchema.infer

export const ListResponseMessageEndpointOutSchema = type({
  data: type(MessageEndpointOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseMessageEndpointOut = typeof ListResponseMessageEndpointOutSchema.infer

export const EmptyResponseSchema = type({})

export type EmptyResponse = typeof EmptyResponseSchema.infer

export const EndpointMessageOutSchema = type({
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  'nextAttempt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'eventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the message'),
  eventType: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  payload: 'unknown',
  'channels?': type(
    type(
      type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 5'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('List of free-form identifiers that endpoints can filter by'),
  id: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe(
  'A model containing information on a given message plus additional fields on the last attempt for that message.',
)

export type EndpointMessageOut = typeof EndpointMessageOutSchema.infer

export const ListResponseEndpointMessageOutSchema = type({
  data: type(EndpointMessageOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseEndpointMessageOut = typeof ListResponseEndpointMessageOutSchema.infer

export const StatusCodeClassSchema = type('0 | 100 | 200 | 300 | 400 | 500').describe(
  'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
)

export type StatusCodeClass = typeof StatusCodeClassSchema.infer

export const ListResponseMessageAttemptOutSchema = type({
  data: type(MessageAttemptOutSchema).array(),
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
  done: 'boolean',
})

export type ListResponseMessageAttemptOut = typeof ListResponseMessageAttemptOutSchema.infer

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
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
})

export const postApiV1AuthAppPortalAccessAppIdHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': AppPortalAccessInSchema['~standard'] },
  response: { '~standard': AppPortalAccessOutSchema['~standard'] },
})

export const getApiV1AppHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
      'order?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(OrderingSchema).or('null').describe('The sorting order of the returned items'),
      ),
    })['~standard'],
  },
  response: { '~standard': ListResponseApplicationOutSchema['~standard'] },
})

export const postApiV1AppHandler = defineHandler({
  query: {
    '~standard': type({
      'get_if_exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': ApplicationInSchema['~standard'] },
  response: { '~standard': ApplicationOutSchema['~standard'] },
})

export const getApiV1AppAppIdHandler = defineHandler({
  response: { '~standard': ApplicationOutSchema['~standard'] },
})

export const putApiV1AppAppIdHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  json: { '~standard': ApplicationInSchema['~standard'] },
  response: { '~standard': ApplicationOutSchema['~standard'] },
})

export const deleteApiV1AppAppIdHandler = defineHandler({})

export const patchApiV1AppAppIdHandler = defineHandler({
  json: { '~standard': ApplicationPatchSchema['~standard'] },
  response: { '~standard': ApplicationOutSchema['~standard'] },
})

export const getApiV1AppAppIdEndpointHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
      'order?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(OrderingSchema).or('null').describe('The sorting order of the returned items'),
      ),
    })['~standard'],
  },
  response: { '~standard': ListResponseEndpointOutSchema['~standard'] },
})

export const postApiV1AppAppIdEndpointHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': EndpointInSchema['~standard'] },
  response: { '~standard': EndpointOutSchema['~standard'] },
})

export const getApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  response: { '~standard': EndpointOutSchema['~standard'] },
})

export const putApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  json: { '~standard': EndpointUpdateSchema['~standard'] },
  response: { '~standard': EndpointOutSchema['~standard'] },
})

export const deleteApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
})

export const patchApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  json: { '~standard': EndpointPatchSchema['~standard'] },
  response: { '~standard': EndpointOutSchema['~standard'] },
})

export const getApiV1AppAppIdEndpointEndpointIdSecretHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  response: { '~standard': EndpointSecretOutSchema['~standard'] },
})

export const postApiV1AppAppIdEndpointEndpointIdSecretRotateHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': EndpointSecretRotateInSchema['~standard'] },
  response: { '~standard': EndpointSecretOutSchema['~standard'] },
})

export const getApiV1AppAppIdEndpointEndpointIdStatsHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'since?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'until?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    })['~standard'],
  },
  response: { '~standard': EndpointStatsSchema['~standard'] },
})

export const postApiV1AppAppIdEndpointEndpointIdSendExampleHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': EventExampleInSchema['~standard'] },
  response: { '~standard': MessageOutSchema['~standard'] },
})

export const postApiV1AppAppIdEndpointEndpointIdRecoverHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': RecoverInSchema['~standard'] },
  response: { '~standard': RecoverOutSchema['~standard'] },
})

export const getApiV1AppAppIdEndpointEndpointIdHeadersHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  response: { '~standard': EndpointHeadersOutSchema['~standard'] },
})

export const putApiV1AppAppIdEndpointEndpointIdHeadersHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  json: { '~standard': EndpointHeadersInSchema['~standard'] },
})

export const patchApiV1AppAppIdEndpointEndpointIdHeadersHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  json: { '~standard': EndpointHeadersPatchInSchema['~standard'] },
})

export const getApiV1EventTypeHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe('The iterator returned from a prior invocation'),
      'order?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(OrderingSchema).or('null').describe('The sorting order of the returned items'),
      ),
      'include_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When `true` archived (deleted but not expunged) items are included in the response',
        ),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` the full item (including the schema) is included in the response'),
    })['~standard'],
  },
  response: { '~standard': ListResponseEventTypeOutSchema['~standard'] },
})

export const postApiV1EventTypeHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': EventTypeInSchema['~standard'] },
  response: { '~standard': EventTypeOutSchema['~standard'] },
})

export const getApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: {
    '~standard': type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  response: { '~standard': EventTypeOutSchema['~standard'] },
})

export const putApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: {
    '~standard': type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  json: { '~standard': EventTypeUpdateSchema['~standard'] },
  response: { '~standard': EventTypeOutSchema['~standard'] },
})

export const deleteApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: {
    '~standard': type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expunge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
        ),
    })['~standard'],
  },
})

export const patchApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: {
    '~standard': type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  json: { '~standard': EventTypePatchSchema['~standard'] },
  response: { '~standard': EventTypeOutSchema['~standard'] },
})

export const getApiV1AppAppIdMsgHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Filter response based on the channel'),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created before a certain date'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created after a certain date'),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` message payloads are included in the response'),
      'event_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .and(/^[a-zA-Z0-9\-_.]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        )
          .or('null')
          .describe('Filter response based on the event type'),
      ),
    })['~standard'],
  },
  response: { '~standard': ListResponseMessageOutSchema['~standard'] },
})

export const postApiV1AppAppIdMsgHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` message payloads are included in the response'),
    })['~standard'],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': MessageInSchema['~standard'] },
  response: { '~standard': MessageOutSchema['~standard'] },
})

export const getApiV1AppAppIdMsgMsgIdHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` message payloads are included in the response'),
    })['~standard'],
  },
  response: { '~standard': MessageOutSchema['~standard'] },
})

export const deleteApiV1AppAppIdMsgMsgIdContentHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
})

export const postApiV1AppAppIdMsgBulkExpungeHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  json: { '~standard': BulkExpungeContentsInSchema['~standard'] },
  response: { '~standard': BulkExpungeContentsOutSchema['~standard'] },
})

export const getApiV1AppAppIdMsgMsgIdAttemptAttemptIdHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      attempt_id: 'string',
    })['~standard'],
  },
  response: { '~standard': MessageAttemptOutSchema['~standard'] },
})

export const deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      attempt_id: 'string',
    })['~standard'],
  },
})

export const getApiV1AppAppIdMsgMsgIdEndpointHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
    })['~standard'],
  },
  response: { '~standard': ListResponseMessageEndpointOutSchema['~standard'] },
})

export const postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
  response: { '~standard': EmptyResponseSchema['~standard'] },
})

export const getApiV1AppAppIdEndpointEndpointIdMsgHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Filter response based on the channel'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3'),
        )
          .or('null')
          .describe('Filter response based on the delivery status'),
      ),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created before a certain date'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created after a certain date'),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` message payloads are included in the response'),
      'event_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .and(/^[a-zA-Z0-9\-_.]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        )
          .or('null')
          .describe('Filter response based on the event type'),
      ),
    })['~standard'],
  },
  response: { '~standard': ListResponseEndpointMessageOutSchema['~standard'] },
})

export const getApiV1AppAppIdAttemptEndpointEndpointIdHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3'),
        )
          .or('null')
          .describe('Filter response based on the delivery status'),
      ),
      'status_code_class?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 100 | 200 | 300 | 400 | 500'),
        )
          .or('null')
          .describe('Filter response based on the HTTP status code'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Filter response based on the channel'),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created before a certain date'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created after a certain date'),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` attempt content is included in the response'),
      'event_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .and(/^[a-zA-Z0-9\-_.]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        )
          .or('null')
          .describe('Filter response based on the event type'),
      ),
    })['~standard'],
  },
  response: { '~standard': ListResponseMessageAttemptOutSchema['~standard'] },
})

export const getApiV1AppAppIdAttemptMsgMsgIdHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3'),
        )
          .or('null')
          .describe('Filter response based on the delivery status'),
      ),
      'status_code_class?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 100 | 200 | 300 | 400 | 500'),
        )
          .or('null')
          .describe('Filter response based on the HTTP status code'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Filter response based on the channel'),
      'endpoint_id?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe('Filter the attempts based on the attempted endpoint'),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created before a certain date'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created after a certain date'),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` attempt content is included in the response'),
      'event_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .and(/^[a-zA-Z0-9\-_.]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        )
          .or('null')
          .describe('Filter response based on the event type'),
      ),
    })['~standard'],
  },
  response: { '~standard': ListResponseMessageAttemptOutSchema['~standard'] },
})
