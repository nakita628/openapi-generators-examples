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

export type AppPortalAccessInSchema = typeof AppPortalAccessInSchema.infer

export const AppPortalAccessOutSchema = type({
  token: 'string',
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
})

export type AppPortalAccessOutSchema = typeof AppPortalAccessOutSchema.infer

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

export type ApplicationInSchema = typeof ApplicationInSchema.infer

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

export type ApplicationOutSchema = typeof ApplicationOutSchema.infer

export const ApplicationTokenExpireInSchema = type({
  'expiry?': type('number.integer >= 0 & number.integer <= 259200 | null').describe(
    'How many seconds until the old key is expired.',
  ),
})

export type ApplicationTokenExpireInSchema = typeof ApplicationTokenExpireInSchema.infer

export const BackgroundTaskOpWebhookStatusSchema =
  type("'finished' | 'failed'").describe('An enumeration.')

export type BackgroundTaskOpWebhookStatusSchema = typeof BackgroundTaskOpWebhookStatusSchema.infer

export const BackgroundTaskOpWebhookTypeSchema =
  type("'application.stats'").describe('An enumeration.')

export type BackgroundTaskOpWebhookTypeSchema = typeof BackgroundTaskOpWebhookTypeSchema.infer

export const BackgroundTaskFinishedEventDataSchema = type({
  data: type({}),
  status: BackgroundTaskOpWebhookStatusSchema,
  task: BackgroundTaskOpWebhookTypeSchema,
  taskId: 'string',
})

export type BackgroundTaskFinishedEventDataSchema =
  typeof BackgroundTaskFinishedEventDataSchema.infer

export const BackgroundTaskFinishedEventSchema = type({
  data: BackgroundTaskFinishedEventDataSchema,
  'type?': "'background_task.finished'",
}).describe('Sent when a background task finishes.')

export type BackgroundTaskFinishedEventSchema = typeof BackgroundTaskFinishedEventSchema.infer

export const BackgroundTaskStatusSchema = type("'running' | 'finished' | 'failed'").describe(
  'An enumeration.',
)

export type BackgroundTaskStatusSchema = typeof BackgroundTaskStatusSchema.infer

export const BackgroundTaskTypeSchema = type(
  "'endpoint.replay' | 'endpoint.recover' | 'application.stats'",
).describe('An enumeration.')

export type BackgroundTaskTypeSchema = typeof BackgroundTaskTypeSchema.infer

export const BackgroundTaskOutSchema = type({
  data: type({}),
  id: 'string',
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
})

export type BackgroundTaskOutSchema = typeof BackgroundTaskOutSchema.infer

export const DashboardAccessOutSchema = type({
  token: 'string',
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
})

export type DashboardAccessOutSchema = typeof DashboardAccessOutSchema.infer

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

export type EndpointCreatedEventDataSchema = typeof EndpointCreatedEventDataSchema.infer

export const EndpointCreatedEventSchema = type({
  data: EndpointCreatedEventDataSchema,
  'type?': "'endpoint.created'",
}).describe('Sent when an endpoint is created.')

export type EndpointCreatedEventSchema = typeof EndpointCreatedEventSchema.infer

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

export type EndpointDeletedEventDataSchema = typeof EndpointDeletedEventDataSchema.infer

export const EndpointDeletedEventSchema = type({
  data: EndpointDeletedEventDataSchema,
  'type?': "'endpoint.deleted'",
}).describe('Sent when an endpoint is deleted.')

export type EndpointDeletedEventSchema = typeof EndpointDeletedEventSchema.infer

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

export type EndpointDisabledEventDataSchema = typeof EndpointDisabledEventDataSchema.infer

export const EndpointDisabledEventSchema = type({
  data: EndpointDisabledEventDataSchema,
  'type?': "'endpoint.disabled'",
}).describe('Sent when an endpoint has been automatically disabled after continuous failures.')

export type EndpointDisabledEventSchema = typeof EndpointDisabledEventSchema.infer

export const EndpointHeadersInSchema = type({ headers: type({ '[string]': 'string' }) })

export type EndpointHeadersInSchema = typeof EndpointHeadersInSchema.infer

export const EndpointHeadersOutSchema = type({
  headers: type({ '[string]': 'string' }),
  sensitive: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe(
  'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
)

export type EndpointHeadersOutSchema = typeof EndpointHeadersOutSchema.infer

export const EndpointHeadersPatchInSchema = type({ headers: type({ '[string]': 'string' }) })

export type EndpointHeadersPatchInSchema = typeof EndpointHeadersPatchInSchema.infer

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

export type EndpointInSchema = typeof EndpointInSchema.infer

export const MessageStatusSchema = type('0 | 1 | 2 | 3').describe(
  'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
)

export type MessageStatusSchema = typeof MessageStatusSchema.infer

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

export type EndpointMessageOutSchema = typeof EndpointMessageOutSchema.infer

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

export type EndpointOutSchema = typeof EndpointOutSchema.infer

export const EndpointSecretOutSchema = type({
  key: type('string')
    .and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
    .describe(
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    ),
})

export type EndpointSecretOutSchema = typeof EndpointSecretOutSchema.infer

export const EndpointSecretRotateInSchema = type({
  'key?': type(type('string').and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))
    .or('null')
    .describe(
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    ),
})

export type EndpointSecretRotateInSchema = typeof EndpointSecretRotateInSchema.infer

export const EndpointStatsSchema = type({
  fail: 'number.integer',
  pending: 'number.integer',
  sending: 'number.integer',
  success: 'number.integer',
})

export type EndpointStatsSchema = typeof EndpointStatsSchema.infer

export const EndpointTransformationInSchema = type({
  'code?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
      .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters')),
  ).or('null'),
  'enabled?': 'boolean',
})

export type EndpointTransformationInSchema = typeof EndpointTransformationInSchema.infer

export const EndpointTransformationOutSchema = type({
  'code?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
      .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters')),
  ).or('null'),
  'enabled?': 'boolean',
})

export type EndpointTransformationOutSchema = typeof EndpointTransformationOutSchema.infer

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

export type EndpointUpdateSchema = typeof EndpointUpdateSchema.infer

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

export type EndpointUpdatedEventDataSchema = typeof EndpointUpdatedEventDataSchema.infer

export const EndpointUpdatedEventSchema = type({
  data: EndpointUpdatedEventDataSchema,
  'type?': "'endpoint.updated'",
}).describe('Sent when an endpoint is updated.')

export type EndpointUpdatedEventSchema = typeof EndpointUpdatedEventSchema.infer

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

export type EventTypeInSchema = typeof EventTypeInSchema.infer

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

export type EventTypeOutSchema = typeof EventTypeOutSchema.infer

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

export type EventTypeUpdateSchema = typeof EventTypeUpdateSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationErrorSchema = typeof HTTPValidationErrorSchema.infer

export const HttpErrorOutSchema = type({ code: 'string', detail: 'string' })

export type HttpErrorOutSchema = typeof HttpErrorOutSchema.infer

export const IntegrationInSchema = type({ name: 'string' })

export type IntegrationInSchema = typeof IntegrationInSchema.infer

export const IntegrationKeyOutSchema = type({ key: 'string' })

export type IntegrationKeyOutSchema = typeof IntegrationKeyOutSchema.infer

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

export type IntegrationOutSchema = typeof IntegrationOutSchema.infer

export const IntegrationUpdateSchema = type({ name: 'string' })

export type IntegrationUpdateSchema = typeof IntegrationUpdateSchema.infer

export const ListResponseApplicationOutSchema = type({
  data: type(ApplicationOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseApplicationOutSchema = typeof ListResponseApplicationOutSchema.infer

export const ListResponseBackgroundTaskOutSchema = type({
  data: type(BackgroundTaskOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseBackgroundTaskOutSchema = typeof ListResponseBackgroundTaskOutSchema.infer

export const ListResponseEndpointMessageOutSchema = type({
  data: type(EndpointMessageOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseEndpointMessageOutSchema = typeof ListResponseEndpointMessageOutSchema.infer

export const ListResponseEndpointOutSchema = type({
  data: type(EndpointOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseEndpointOutSchema = typeof ListResponseEndpointOutSchema.infer

export const ListResponseEventTypeOutSchema = type({
  data: type(EventTypeOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseEventTypeOutSchema = typeof ListResponseEventTypeOutSchema.infer

export const ListResponseIntegrationOutSchema = type({
  data: type(IntegrationOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
})

export type ListResponseIntegrationOutSchema = typeof ListResponseIntegrationOutSchema.infer

export const MessageAttemptTriggerTypeSchema = type('0 | 1').describe(
  'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1',
)

export type MessageAttemptTriggerTypeSchema = typeof MessageAttemptTriggerTypeSchema.infer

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

export type MessageAttemptEndpointOutSchema = typeof MessageAttemptEndpointOutSchema.infer

export const ListResponseMessageAttemptEndpointOutSchema = type({
  data: type(MessageAttemptEndpointOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseMessageAttemptEndpointOutSchema =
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

export type MessageAttemptOutSchema = typeof MessageAttemptOutSchema.infer

export const ListResponseMessageAttemptOutSchema = type({
  data: type(MessageAttemptOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseMessageAttemptOutSchema = typeof ListResponseMessageAttemptOutSchema.infer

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

export type MessageEndpointOutSchema = typeof MessageEndpointOutSchema.infer

export const ListResponseMessageEndpointOutSchema = type({
  data: type(MessageEndpointOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
})

export type ListResponseMessageEndpointOutSchema = typeof ListResponseMessageEndpointOutSchema.infer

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

export type MessageOutSchema = typeof MessageOutSchema.infer

export const ListResponseMessageOutSchema = type({
  data: type(MessageOutSchema).array(),
  done: 'boolean',
  'iterator?': 'string | null',
  'prevIterator?': 'string | null',
})

export type ListResponseMessageOutSchema = typeof ListResponseMessageOutSchema.infer

export const MessageAttemptFailedDataSchema = type({
  id: 'string',
  responseStatusCode: 'number.integer',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type MessageAttemptFailedDataSchema = typeof MessageAttemptFailedDataSchema.infer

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

export type MessageAttemptExhaustedEventDataSchema =
  typeof MessageAttemptExhaustedEventDataSchema.infer

export const MessageAttemptExhaustedEventSchema = type({
  data: MessageAttemptExhaustedEventDataSchema,
  'type?': "'message.attempt.exhausted'",
}).describe(
  'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
)

export type MessageAttemptExhaustedEventSchema = typeof MessageAttemptExhaustedEventSchema.infer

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

export type MessageAttemptFailingEventDataSchema = typeof MessageAttemptFailingEventDataSchema.infer

export const MessageAttemptFailingEventSchema = type({
  data: MessageAttemptFailingEventDataSchema,
  'type?': "'message.attempt.failing'",
}).describe(
  "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
)

export type MessageAttemptFailingEventSchema = typeof MessageAttemptFailingEventSchema.infer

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

export type MessageInSchema = typeof MessageInSchema.infer

export const OrderingSchema = type("'ascending' | 'descending'").describe(
  'Defines the ordering in a listing of results.',
)

export type OrderingSchema = typeof OrderingSchema.infer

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

export type RecoverInSchema = typeof RecoverInSchema.infer

export const RecoverOutSchema = type({
  id: 'string',
  status: BackgroundTaskStatusSchema,
  'task?': "'endpoint.recover'",
})

export type RecoverOutSchema = typeof RecoverOutSchema.infer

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

export type ReplayInSchema = typeof ReplayInSchema.infer

export const ReplayOutSchema = type({
  id: 'string',
  status: BackgroundTaskStatusSchema,
  'task?': "'endpoint.replay'",
})

export type ReplayOutSchema = typeof ReplayOutSchema.infer

export const StatusCodeClassSchema = type('0 | 100 | 200 | 300 | 400 | 500').describe(
  'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
)

export type StatusCodeClassSchema = typeof StatusCodeClassSchema.infer

export const WebhookTypesSchema = type({
  a: EndpointDisabledEventSchema,
  a1: MessageAttemptFailingEventSchema,
  a2: BackgroundTaskFinishedEventSchema,
  b: EndpointCreatedEventSchema,
  c: EndpointUpdatedEventSchema,
  d: EndpointDeletedEventSchema,
  e: MessageAttemptExhaustedEventSchema,
}).describe('All of the webhook types that we support')

export type WebhookTypesSchema = typeof WebhookTypesSchema.infer
