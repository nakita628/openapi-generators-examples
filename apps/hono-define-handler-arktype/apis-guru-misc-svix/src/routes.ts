import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AppPortalAccessInSchema = type({
  'featureFlags?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type AppPortalAccessIn = typeof AppPortalAccessInSchema.infer

export const AppPortalAccessOutSchema = type({
  token: 'string',
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
})

export type AppPortalAccessOut = typeof AppPortalAccessOutSchema.infer

export const ApplicationInSchema = type({
  'metadata?': type(type({ '[string]': 'string' })).or('null'),
  name: 'string',
  'rateLimit?': 'number.integer > 0 | null',
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the application'),
})

export type ApplicationIn = typeof ApplicationInSchema.infer

export const ApplicationOutSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
  'metadata?': type(type({ '[string]': 'string' })).or('null'),
  name: 'string',
  'rateLimit?': 'number.integer > 0 | null',
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the application'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ApplicationOut = typeof ApplicationOutSchema.infer

export const ApplicationTokenExpireInSchema = type({
  'expiry?': type('number.integer >= 0 & number.integer <= 259200 | null').describe(
    'How many seconds until the old key is expired.',
  ),
})

export type ApplicationTokenExpireIn = typeof ApplicationTokenExpireInSchema.infer

export const BackgroundTaskOpWebhookStatusSchema =
  type("'finished' | 'failed'").describe('An enumeration.')

export type BackgroundTaskOpWebhookStatus = typeof BackgroundTaskOpWebhookStatusSchema.infer

export const BackgroundTaskOpWebhookTypeSchema =
  type("'application.stats'").describe('An enumeration.')

export type BackgroundTaskOpWebhookType = typeof BackgroundTaskOpWebhookTypeSchema.infer

export const BackgroundTaskFinishedEventDataSchema = type({
  data: type({}),
  status: BackgroundTaskOpWebhookStatusSchema,
  task: BackgroundTaskOpWebhookTypeSchema,
  taskId: 'string',
})

export type BackgroundTaskFinishedEventData = typeof BackgroundTaskFinishedEventDataSchema.infer

export const BackgroundTaskFinishedEventSchema = type({
  data: BackgroundTaskFinishedEventDataSchema,
  'type?': "'background_task.finished'",
}).describe('Sent when a background task finishes.')

export type BackgroundTaskFinishedEvent = typeof BackgroundTaskFinishedEventSchema.infer

export const BackgroundTaskStatusSchema = type("'running' | 'finished' | 'failed'").describe(
  'An enumeration.',
)

export type BackgroundTaskStatus = typeof BackgroundTaskStatusSchema.infer

export const BackgroundTaskTypeSchema = type(
  "'endpoint.replay' | 'endpoint.recover' | 'application.stats'",
).describe('An enumeration.')

export type BackgroundTaskType = typeof BackgroundTaskTypeSchema.infer

export const BackgroundTaskOutSchema = type({
  data: type({}),
  id: 'string',
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
})

export type BackgroundTaskOut = typeof BackgroundTaskOutSchema.infer

export const DashboardAccessOutSchema = type({
  token: 'string',
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
})

export type DashboardAccessOut = typeof DashboardAccessOutSchema.infer

export const EndpointCreatedEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the application'),
  endpointId: 'string',
  'endpointUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
})

export type EndpointCreatedEventData = typeof EndpointCreatedEventDataSchema.infer

export const EndpointCreatedEventSchema = type({
  data: EndpointCreatedEventDataSchema,
  'type?': "'endpoint.created'",
}).describe('Sent when an endpoint is created.')

export type EndpointCreatedEvent = typeof EndpointCreatedEventSchema.infer

export const EndpointDeletedEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the application'),
  endpointId: 'string',
  'endpointUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
})

export type EndpointDeletedEventData = typeof EndpointDeletedEventDataSchema.infer

export const EndpointDeletedEventSchema = type({
  data: EndpointDeletedEventDataSchema,
  'type?': "'endpoint.deleted'",
}).describe('Sent when an endpoint is deleted.')

export type EndpointDeletedEvent = typeof EndpointDeletedEventSchema.infer

export const EndpointDisabledEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the application'),
  endpointId: 'string',
  'endpointUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
  failSince: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type EndpointDisabledEventData = typeof EndpointDisabledEventDataSchema.infer

export const EndpointDisabledEventSchema = type({
  data: EndpointDisabledEventDataSchema,
  'type?': "'endpoint.disabled'",
}).describe('Sent when an endpoint has been automatically disabled after continuous failures.')

export type EndpointDisabledEvent = typeof EndpointDisabledEventSchema.infer

export const EndpointHeadersInSchema = type({ headers: type({ '[string]': 'string' }) })

export type EndpointHeadersIn = typeof EndpointHeadersInSchema.infer

export const EndpointHeadersOutSchema = type({
  headers: type({ '[string]': 'string' }),
  sensitive: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe(
  'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
)

export type EndpointHeadersOut = typeof EndpointHeadersOutSchema.infer

export const EndpointHeadersPatchInSchema = type({ headers: type({ '[string]': 'string' }) })

export type EndpointHeadersPatchIn = typeof EndpointHeadersPatchInSchema.infer

export const EndpointInSchema = type({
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
  'description?': 'string',
  'disabled?': 'boolean',
  'filterTypes?': type(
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
  'metadata?': type(type({ '[string]': 'string' })).or('null'),
  'rateLimit?': 'number.integer >= 1 & number.integer <= 65535 | null',
  'secret?': type(type('string').and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))
    .or('null')
    .describe(
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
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
  version: 'number.integer > 0',
})

export type EndpointIn = typeof EndpointInSchema.infer

export const MessageStatusSchema = type('0 | 1 | 2 | 3').describe(
  'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
)

export type MessageStatus = typeof MessageStatusSchema.infer

export const EndpointMessageOutSchema = type({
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
  id: 'string',
  'nextAttempt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  payload: type({}),
  status: MessageStatusSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type EndpointMessageOut = typeof EndpointMessageOutSchema.infer

export const EndpointOutSchema = type({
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
  'description?': 'string',
  'disabled?': 'boolean',
  'filterTypes?': type(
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
  id: 'string',
  'metadata?': type(type({ '[string]': 'string' })).or('null'),
  'rateLimit?': 'number.integer >= 1 & number.integer <= 65535 | null',
  'uid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  version: 'number.integer > 0',
})

export type EndpointOut = typeof EndpointOutSchema.infer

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
})

export type EndpointSecretRotateIn = typeof EndpointSecretRotateInSchema.infer

export const EndpointStatsSchema = type({
  fail: 'number.integer',
  pending: 'number.integer',
  sending: 'number.integer',
  success: 'number.integer',
})

export type EndpointStats = typeof EndpointStatsSchema.infer

export const EndpointTransformationInSchema = type({
  'code?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
      .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters')),
  ).or('null'),
  'enabled?': 'boolean',
})

export type EndpointTransformationIn = typeof EndpointTransformationInSchema.infer

export const EndpointTransformationOutSchema = type({
  'code?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
      .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters')),
  ).or('null'),
  'enabled?': 'boolean',
})

export type EndpointTransformationOut = typeof EndpointTransformationOutSchema.infer

export const EndpointUpdateSchema = type({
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
  'description?': 'string',
  'disabled?': 'boolean',
  'filterTypes?': type(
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
  'metadata?': type(type({ '[string]': 'string' })).or('null'),
  'rateLimit?': 'number.integer >= 1 & number.integer <= 65535 | null',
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
  version: 'number.integer > 0',
})

export type EndpointUpdate = typeof EndpointUpdateSchema.infer

export const EndpointUpdatedEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the application'),
  endpointId: 'string',
  'endpointUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the endpoint'),
})

export type EndpointUpdatedEventData = typeof EndpointUpdatedEventDataSchema.infer

export const EndpointUpdatedEventSchema = type({
  data: EndpointUpdatedEventDataSchema,
  'type?': "'endpoint.updated'",
}).describe('Sent when an endpoint is updated.')

export type EndpointUpdatedEvent = typeof EndpointUpdatedEventSchema.infer

export const EventTypeInSchema = type({
  'archived?': 'boolean',
  description: 'string',
  'featureFlag?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  name: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'schemas?': type(type({ '[string]': type({}) }))
    .or('null')
    .describe('The schema for the event type for a specific version as a JSON schema.'),
})

export type EventTypeIn = typeof EventTypeInSchema.infer

export const EventTypeOutSchema = type({
  'archived?': 'boolean',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: 'string',
  'featureFlag?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  name: type('string')
    .and(/^[a-zA-Z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'schemas?': type(type({ '[string]': type({}) }))
    .or('null')
    .describe('The schema for the event type for a specific version as a JSON schema.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type EventTypeOut = typeof EventTypeOutSchema.infer

export const EventTypeUpdateSchema = type({
  'archived?': 'boolean',
  description: 'string',
  'featureFlag?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  ).or('null'),
  'schemas?': type(type({ '[string]': type({}) }))
    .or('null')
    .describe('The schema for the event type for a specific version as a JSON schema.'),
})

export type EventTypeUpdate = typeof EventTypeUpdateSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const HttpErrorOutSchema = type({ code: 'string', detail: 'string' })

export type HttpErrorOut = typeof HttpErrorOutSchema.infer

export const IntegrationInSchema = type({ name: 'string' })

export type IntegrationIn = typeof IntegrationInSchema.infer

export const IntegrationKeyOutSchema = type({ key: 'string' })

export type IntegrationKeyOut = typeof IntegrationKeyOutSchema.infer

export const IntegrationOutSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
  name: 'string',
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type IntegrationOut = typeof IntegrationOutSchema.infer

export const IntegrationUpdateSchema = type({ name: 'string' })

export type IntegrationUpdate = typeof IntegrationUpdateSchema.infer

export const ListResponseApplicationOutSchema = type({
  data: type(ApplicationOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseApplicationOut = typeof ListResponseApplicationOutSchema.infer

export const ListResponseBackgroundTaskOutSchema = type({
  data: type(BackgroundTaskOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseBackgroundTaskOut = typeof ListResponseBackgroundTaskOutSchema.infer

export const ListResponseEndpointMessageOutSchema = type({
  data: type(EndpointMessageOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseEndpointMessageOut = typeof ListResponseEndpointMessageOutSchema.infer

export const ListResponseEndpointOutSchema = type({
  data: type(EndpointOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseEndpointOut = typeof ListResponseEndpointOutSchema.infer

export const ListResponseEventTypeOutSchema = type({
  data: type(EventTypeOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseEventTypeOut = typeof ListResponseEventTypeOutSchema.infer

export const ListResponseIntegrationOutSchema = type({
  data: type(IntegrationOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
})

export type ListResponseIntegrationOut = typeof ListResponseIntegrationOutSchema.infer

export const MessageAttemptTriggerTypeSchema = type('0 | 1').describe(
  'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1',
)

export type MessageAttemptTriggerType = typeof MessageAttemptTriggerTypeSchema.infer

export const MessageAttemptEndpointOutSchema = type({
  endpointId: 'string',
  id: 'string',
  msgId: 'string',
  response: 'string',
  responseStatusCode: 'number.integer',
  status: MessageStatusSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  triggerType: MessageAttemptTriggerTypeSchema,
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
})

export type MessageAttemptEndpointOut = typeof MessageAttemptEndpointOutSchema.infer

export const ListResponseMessageAttemptEndpointOutSchema = type({
  data: type(MessageAttemptEndpointOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseMessageAttemptEndpointOut =
  typeof ListResponseMessageAttemptEndpointOutSchema.infer

export const MessageAttemptOutSchema = type({
  endpointId: 'string',
  id: 'string',
  msgId: 'string',
  response: 'string',
  responseStatusCode: 'number.integer',
  status: MessageStatusSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  triggerType: MessageAttemptTriggerTypeSchema,
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
})

export type MessageAttemptOut = typeof MessageAttemptOutSchema.infer

export const ListResponseMessageAttemptOutSchema = type({
  data: type(MessageAttemptOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseMessageAttemptOut = typeof ListResponseMessageAttemptOutSchema.infer

export const MessageEndpointOutSchema = type({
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
  'description?': 'string',
  'disabled?': 'boolean',
  'filterTypes?': type(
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
  id: 'string',
  'metadata?': type(type({ '[string]': 'string' })).or('null'),
  'nextAttempt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'rateLimit?': 'number.integer >= 1 & number.integer <= 65535 | null',
  status: MessageStatusSchema,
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
  version: 'number.integer > 0',
})

export type MessageEndpointOut = typeof MessageEndpointOutSchema.infer

export const ListResponseMessageEndpointOutSchema = type({
  data: type(MessageEndpointOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
})

export type ListResponseMessageEndpointOut = typeof ListResponseMessageEndpointOutSchema.infer

export const MessageOutSchema = type({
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
  id: 'string',
  payload: type({}),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type MessageOut = typeof MessageOutSchema.infer

export const ListResponseMessageOutSchema = type({
  data: type(MessageOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseMessageOut = typeof ListResponseMessageOutSchema.infer

export const MessageAttemptFailedDataSchema = type({
  id: 'string',
  responseStatusCode: 'number.integer',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type MessageAttemptFailedData = typeof MessageAttemptFailedDataSchema.infer

export const MessageAttemptExhaustedEventDataSchema = type({
  appId: 'string',
  'appUid?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the application'),
  endpointId: 'string',
  lastAttempt: MessageAttemptFailedDataSchema,
  'msgEventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the message'),
  msgId: 'string',
})

export type MessageAttemptExhaustedEventData = typeof MessageAttemptExhaustedEventDataSchema.infer

export const MessageAttemptExhaustedEventSchema = type({
  data: MessageAttemptExhaustedEventDataSchema,
  'type?': "'message.attempt.exhausted'",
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
  )
    .or('null')
    .describe('Optional unique identifier for the application'),
  endpointId: 'string',
  lastAttempt: MessageAttemptFailedDataSchema,
  'msgEventId?': type(
    type('string')
      .and(/^[a-zA-Z0-9\-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe('Optional unique identifier for the message'),
  msgId: 'string',
})

export type MessageAttemptFailingEventData = typeof MessageAttemptFailingEventDataSchema.infer

export const MessageAttemptFailingEventSchema = type({
  data: MessageAttemptFailingEventDataSchema,
  'type?': "'message.attempt.failing'",
}).describe(
  "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
)

export type MessageAttemptFailingEvent = typeof MessageAttemptFailingEventSchema.infer

export const MessageInSchema = type({
  'application?': type(ApplicationInSchema).or('null'),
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
  payload: type({}),
  'payloadRetentionPeriod?': type('number.integer >= 5 & number.integer <= 90').describe(
    'The retention period for the payload (in days).',
  ),
})

export type MessageIn = typeof MessageInSchema.infer

export const OrderingSchema = type("'ascending' | 'descending'").describe(
  'Defines the ordering in a listing of results.',
)

export type Ordering = typeof OrderingSchema.infer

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

export const RecoverOutSchema = type({
  id: 'string',
  status: BackgroundTaskStatusSchema,
  'task?': "'endpoint.recover'",
})

export type RecoverOut = typeof RecoverOutSchema.infer

export const ReplayInSchema = type({
  since: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type ReplayIn = typeof ReplayInSchema.infer

export const ReplayOutSchema = type({
  id: 'string',
  status: BackgroundTaskStatusSchema,
  'task?': "'endpoint.replay'",
})

export type ReplayOut = typeof ReplayOutSchema.infer

export const StatusCodeClassSchema = type('0 | 100 | 200 | 300 | 400 | 500').describe(
  'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
)

export type StatusCodeClass = typeof StatusCodeClassSchema.infer

export const WebhookTypesSchema = type({
  a: EndpointDisabledEventSchema,
  a1: MessageAttemptFailingEventSchema,
  a2: BackgroundTaskFinishedEventSchema,
  b: EndpointCreatedEventSchema,
  c: EndpointUpdatedEventSchema,
  d: EndpointDeletedEventSchema,
  e: MessageAttemptExhaustedEventSchema,
}).describe('All of the webhook types that we support')

export type WebhookTypes = typeof WebhookTypesSchema.infer

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getApiV1AppIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'iterator?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'order?': OrderingSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ListResponseApplicationOutSchema['~standard'] },
})

export const postApiV1AppIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'get_if_exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': ApplicationInSchema['~standard'] },
  response: { '~standard': ApplicationOutSchema['~standard'] },
})

export const getApiV1AppAppIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ApplicationOutSchema['~standard'] },
})

export const putApiV1AppAppIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': ApplicationInSchema['~standard'] },
  response: { '~standard': ApplicationOutSchema['~standard'] },
})

export const deleteApiV1AppAppIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
})

export const getApiV1AppAppIdAttemptEndpointEndpointIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'iterator?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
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
          .describe(
            'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
          ),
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
          .describe(
            'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
          ),
      ),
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
            ).array(),
          ),
        ).or('null'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ListResponseMessageAttemptOutSchema['~standard'] },
})

export const getApiV1AppAppIdAttemptMsgMsgIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'endpoint_id?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe("The endpoint's ID or UID"),
      'iterator?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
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
          .describe(
            'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
          ),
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
          .describe(
            'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
          ),
      ),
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
            ).array(),
          ),
        ).or('null'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ListResponseMessageAttemptOutSchema['~standard'] },
})

export const getApiV1AppAppIdEndpointIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'iterator?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'order?': OrderingSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ListResponseEndpointOutSchema['~standard'] },
})

export const postApiV1AppAppIdEndpointIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': EndpointInSchema['~standard'] },
  response: { '~standard': EndpointOutSchema['~standard'] },
})

export const getApiV1AppAppIdEndpointEndpointIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': EndpointOutSchema['~standard'] },
})

export const putApiV1AppAppIdEndpointEndpointIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': EndpointUpdateSchema['~standard'] },
  response: { '~standard': EndpointOutSchema['~standard'] },
})

export const deleteApiV1AppAppIdEndpointEndpointIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
})

export const getApiV1AppAppIdEndpointEndpointIdHeadersIndexHandler = defineHandler({
  param: {
    '~standard': type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': EndpointHeadersOutSchema['~standard'] },
})

export const putApiV1AppAppIdEndpointEndpointIdHeadersIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': EndpointHeadersInSchema['~standard'] },
})

export const patchApiV1AppAppIdEndpointEndpointIdHeadersIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': EndpointHeadersPatchInSchema['~standard'] },
})

export const getApiV1AppAppIdEndpointEndpointIdMsgIndexHandler = defineHandler({
  param: {
    '~standard': type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'iterator?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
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
          .describe(
            'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
          ),
      ),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ListResponseEndpointMessageOutSchema['~standard'] },
})

export const postApiV1AppAppIdEndpointEndpointIdRecoverIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': RecoverInSchema['~standard'] },
  response: { '~standard': RecoverOutSchema['~standard'] },
})

export const postApiV1AppAppIdEndpointEndpointIdReplayMissingIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': ReplayInSchema['~standard'] },
  response: { '~standard': ReplayOutSchema['~standard'] },
})

export const getApiV1AppAppIdEndpointEndpointIdSecretIndexHandler = defineHandler({
  param: {
    '~standard': type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': EndpointSecretOutSchema['~standard'] },
})

export const postApiV1AppAppIdEndpointEndpointIdSecretRotateIndexHandler = defineHandler({
  param: {
    '~standard': type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': EndpointSecretRotateInSchema['~standard'] },
})

export const getApiV1AppAppIdEndpointEndpointIdStatsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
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
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': EndpointStatsSchema['~standard'] },
})

export const getApiV1AppAppIdEndpointEndpointIdTransformationIndexHandler = defineHandler({
  param: {
    '~standard': type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': EndpointTransformationOutSchema['~standard'] },
})

export const patchApiV1AppAppIdEndpointEndpointIdTransformationIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': EndpointTransformationInSchema['~standard'] },
})

export const getApiV1AppAppIdIntegrationIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'iterator?': 'string | null',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ListResponseIntegrationOutSchema['~standard'] },
})

export const postApiV1AppAppIdIntegrationIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': IntegrationInSchema['~standard'] },
  response: { '~standard': IntegrationOutSchema['~standard'] },
})

export const getApiV1AppAppIdIntegrationIntegIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      integ_id: 'string',
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': IntegrationOutSchema['~standard'] },
})

export const putApiV1AppAppIdIntegrationIntegIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      integ_id: 'string',
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': IntegrationUpdateSchema['~standard'] },
  response: { '~standard': IntegrationOutSchema['~standard'] },
})

export const deleteApiV1AppAppIdIntegrationIntegIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      integ_id: 'string',
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
})

export const getApiV1AppAppIdIntegrationIntegIdKeyIndexHandler = defineHandler({
  param: {
    '~standard': type({
      integ_id: 'string',
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': IntegrationKeyOutSchema['~standard'] },
})

export const postApiV1AppAppIdIntegrationIntegIdKeyRotateIndexHandler = defineHandler({
  param: {
    '~standard': type({
      integ_id: 'string',
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': IntegrationKeyOutSchema['~standard'] },
})

export const getApiV1AppAppIdMsgIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'iterator?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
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
            ).array(),
          ),
        ).or('null'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ListResponseMessageOutSchema['~standard'] },
})

export const postApiV1AppAppIdMsgIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': MessageInSchema['~standard'] },
  response: { '~standard': MessageOutSchema['~standard'] },
})

export const getApiV1AppAppIdMsgMsgIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': MessageOutSchema['~standard'] },
})

export const getApiV1AppAppIdMsgMsgIdAttemptIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'iterator?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'endpoint_id?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe("The endpoint's ID or UID"),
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
            ).array(),
          ),
        ).or('null'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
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
          .describe(
            'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
          ),
      ),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ListResponseMessageAttemptOutSchema['~standard'] },
})

export const getApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      attempt_id: 'string',
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': MessageAttemptOutSchema['~standard'] },
})

export const deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentIndexHandler = defineHandler({
  param: {
    '~standard': type({
      attempt_id: 'string',
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
})

export const deleteApiV1AppAppIdMsgMsgIdContentIndexHandler = defineHandler({
  param: {
    '~standard': type({
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
})

export const getApiV1AppAppIdMsgMsgIdEndpointIndexHandler = defineHandler({
  param: {
    '~standard': type({
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'iterator?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ListResponseMessageEndpointOutSchema['~standard'] },
})

export const getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexHandler = defineHandler({
  param: {
    '~standard': type({
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'iterator?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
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
            ).array(),
          ),
        ).or('null'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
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
          .describe(
            'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
          ),
      ),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ListResponseMessageAttemptEndpointOutSchema['~standard'] },
})

export const postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendIndexHandler = defineHandler({
  param: {
    '~standard': type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
})

export const postApiV1AuthAppPortalAccessAppIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': AppPortalAccessInSchema['~standard'] },
  response: { '~standard': AppPortalAccessOutSchema['~standard'] },
})

export const postApiV1AuthAppAppIdExpireAllIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': ApplicationTokenExpireInSchema['~standard'] },
})

export const postApiV1AuthDashboardAccessAppIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': DashboardAccessOutSchema['~standard'] },
})

export const postApiV1AuthLogoutIndexHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
})

export const getApiV1BackgroundTaskIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'iterator?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'order?': OrderingSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ListResponseBackgroundTaskOutSchema['~standard'] },
})

export const getApiV1BackgroundTaskTaskIdIndexHandler = defineHandler({
  param: { '~standard': type({ task_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': BackgroundTaskOutSchema['~standard'] },
})

export const getApiV1EventTypeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'iterator?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).or('null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': ListResponseEventTypeOutSchema['~standard'] },
})

export const postApiV1EventTypeIndexHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': EventTypeInSchema['~standard'] },
  response: { '~standard': EventTypeOutSchema['~standard'] },
})

export const getApiV1EventTypeEventTypeNameIndexHandler = defineHandler({
  param: {
    '~standard': type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  response: { '~standard': EventTypeOutSchema['~standard'] },
})

export const putApiV1EventTypeEventTypeNameIndexHandler = defineHandler({
  param: {
    '~standard': type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
  json: { '~standard': EventTypeUpdateSchema['~standard'] },
  response: { '~standard': EventTypeOutSchema['~standard'] },
})

export const deleteApiV1EventTypeEventTypeNameIndexHandler = defineHandler({
  param: {
    '~standard': type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expunge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
})

export const getApiV1HealthIndexHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': type('string | null').describe("The request's idempotency key"),
    })['~standard'],
  },
})
