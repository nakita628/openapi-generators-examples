import * as v from 'valibot'

export const AppPortalAccessInSchema = v.pipe(
  v.object({
    featureFlags: v.pipe(
      v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
              v.metadata({ examples: ['cool-new-feature'] }),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        [],
      ),
      v.metadata({ examples: [[]] }),
    ),
  }),
  v.metadata({ ref: 'AppPortalAccessIn' }),
)

export type AppPortalAccessIn = v.InferOutput<typeof AppPortalAccessInSchema>

export const AppPortalAccessOutSchema = v.pipe(
  v.object({
    token: v.pipe(v.string(), v.metadata({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] })),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
      v.metadata({ examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'] }),
    ),
  }),
  v.metadata({ ref: 'AppPortalAccessOut' }),
)

export type AppPortalAccessOut = v.InferOutput<typeof AppPortalAccessOutSchema>

export const ApplicationInSchema = v.pipe(
  v.object({
    metadata: v.optional(v.nullable(v.record(v.string(), v.string()))),
    name: v.pipe(v.string(), v.metadata({ examples: ['My first application'] })),
    rateLimit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.gtValue(0))),
        v.metadata({ examples: [1000] }),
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
  }),
  v.metadata({ ref: 'ApplicationIn' }),
)

export type ApplicationIn = v.InferOutput<typeof ApplicationInSchema>

export const ApplicationOutSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    metadata: v.optional(v.nullable(v.record(v.string(), v.string()))),
    name: v.pipe(v.string(), v.metadata({ examples: ['My first application'] })),
    rateLimit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.gtValue(0))),
        v.metadata({ examples: [1000] }),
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
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'ApplicationOut' }),
)

export type ApplicationOut = v.InferOutput<typeof ApplicationOutSchema>

export const ApplicationTokenExpireInSchema = v.pipe(
  v.partial(
    v.object({
      expiry: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(259200))),
        v.description('How many seconds until the old key is expired.'),
        v.metadata({ examples: [60] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ApplicationTokenExpireIn' }),
)

export type ApplicationTokenExpireIn = v.InferOutput<typeof ApplicationTokenExpireInSchema>

export const BackgroundTaskOpWebhookStatusSchema = v.pipe(
  v.pipe(v.picklist(['finished', 'failed']), v.description('An enumeration.')),
  v.metadata({ ref: 'BackgroundTaskOpWebhookStatus' }),
)

export type BackgroundTaskOpWebhookStatus = v.InferOutput<
  typeof BackgroundTaskOpWebhookStatusSchema
>

export const BackgroundTaskOpWebhookTypeSchema = v.pipe(
  v.pipe(v.literal('application.stats'), v.description('An enumeration.')),
  v.metadata({ ref: 'BackgroundTaskOpWebhookType' }),
)

export type BackgroundTaskOpWebhookType = v.InferOutput<typeof BackgroundTaskOpWebhookTypeSchema>

export const BackgroundTaskFinishedEventDataSchema = v.pipe(
  v.object({
    data: v.object({}),
    status: BackgroundTaskOpWebhookStatusSchema,
    task: BackgroundTaskOpWebhookTypeSchema,
    taskId: v.pipe(v.string(), v.metadata({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  }),
  v.metadata({ ref: 'BackgroundTaskFinishedEventData' }),
)

export type BackgroundTaskFinishedEventData = v.InferOutput<
  typeof BackgroundTaskFinishedEventDataSchema
>

export const BackgroundTaskFinishedEventSchema = v.pipe(
  v.pipe(
    v.object({
      data: BackgroundTaskFinishedEventDataSchema,
      type: v.optional(v.literal('background_task.finished'), 'background_task.finished'),
    }),
    v.description('Sent when a background task finishes.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'BackgroundTaskFinishedEvent' }),
)

export type BackgroundTaskFinishedEvent = v.InferOutput<typeof BackgroundTaskFinishedEventSchema>

export const BackgroundTaskStatusSchema = v.pipe(
  v.pipe(v.picklist(['running', 'finished', 'failed']), v.description('An enumeration.')),
  v.metadata({ ref: 'BackgroundTaskStatus' }),
)

export type BackgroundTaskStatus = v.InferOutput<typeof BackgroundTaskStatusSchema>

export const BackgroundTaskTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['endpoint.replay', 'endpoint.recover', 'application.stats']),
    v.description('An enumeration.'),
  ),
  v.metadata({ ref: 'BackgroundTaskType' }),
)

export type BackgroundTaskType = v.InferOutput<typeof BackgroundTaskTypeSchema>

export const BackgroundTaskOutSchema = v.pipe(
  v.object({
    data: v.object({}),
    id: v.pipe(v.string(), v.metadata({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    status: BackgroundTaskStatusSchema,
    task: BackgroundTaskTypeSchema,
  }),
  v.metadata({ ref: 'BackgroundTaskOut' }),
)

export type BackgroundTaskOut = v.InferOutput<typeof BackgroundTaskOutSchema>

export const DashboardAccessOutSchema = v.pipe(
  v.object({
    token: v.pipe(v.string(), v.metadata({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] })),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
      v.metadata({ examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'] }),
    ),
  }),
  v.metadata({ ref: 'DashboardAccessOut' }),
)

export type DashboardAccessOut = v.InferOutput<typeof DashboardAccessOutSchema>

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
        v.description('Optional unique identifier for the application'),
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
        v.description('Optional unique identifier for the endpoint'),
        v.metadata({ examples: ['unique-endpoint-identifier'] }),
      ),
    ),
  }),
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
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'EndpointCreatedEvent' }),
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
        v.description('Optional unique identifier for the application'),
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
        v.description('Optional unique identifier for the endpoint'),
        v.metadata({ examples: ['unique-endpoint-identifier'] }),
      ),
    ),
  }),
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
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'EndpointDeletedEvent' }),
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
        v.description('Optional unique identifier for the application'),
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
        v.description('Optional unique identifier for the endpoint'),
        v.metadata({ examples: ['unique-endpoint-identifier'] }),
      ),
    ),
    failSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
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
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'EndpointDisabledEvent' }),
)

export type EndpointDisabledEvent = v.InferOutput<typeof EndpointDisabledEventSchema>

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

export const EndpointHeadersOutSchema = v.pipe(
  v.pipe(
    v.object({
      headers: v.pipe(
        v.record(v.string(), v.string()),
        v.metadata({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
      ),
      sensitive: v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['X-Foobar'] }))),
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
      v.record(v.string(), v.string()),
      v.metadata({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
    ),
  }),
  v.metadata({ ref: 'EndpointHeadersPatchIn' }),
)

export type EndpointHeadersPatchIn = v.InferOutput<typeof EndpointHeadersPatchInSchema>

export const EndpointInSchema = v.pipe(
  v.object({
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
    description: v.pipe(
      v.optional(v.string(), ''),
      v.metadata({ examples: ['An example endpoint name'] }),
    ),
    disabled: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
    filterTypes: v.optional(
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
    metadata: v.optional(v.nullable(v.record(v.string(), v.string()))),
    rateLimit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        v.metadata({ examples: [1000] }),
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
        v.metadata({ examples: ['unique-endpoint-identifier'] }),
      ),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
      v.metadata({ examples: ['https://example.com/webhook/'] }),
    ),
    version: v.pipe(v.pipe(v.number(), v.integer(), v.gtValue(0)), v.metadata({ examples: [1] })),
  }),
  v.metadata({ ref: 'EndpointIn' }),
)

export type EndpointIn = v.InferOutput<typeof EndpointInSchema>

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

export const EndpointMessageOutSchema = v.pipe(
  v.object({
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
        v.metadata({ examples: ['evt_pNZKtWg8Azow'] }),
      ),
    ),
    eventType: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
      v.metadata({ examples: ['user.signup'] }),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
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
    payload: v.pipe(
      v.object({}),
      v.metadata({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
    ),
    status: MessageStatusSchema,
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'EndpointMessageOut' }),
)

export type EndpointMessageOut = v.InferOutput<typeof EndpointMessageOutSchema>

export const EndpointOutSchema = v.pipe(
  v.object({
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
    description: v.pipe(
      v.optional(v.string(), ''),
      v.metadata({ examples: ['An example endpoint name'] }),
    ),
    disabled: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
    filterTypes: v.optional(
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
    id: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    metadata: v.optional(v.nullable(v.record(v.string(), v.string()))),
    rateLimit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        v.metadata({ examples: [1000] }),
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
        v.metadata({ examples: ['unique-endpoint-identifier'] }),
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
      v.metadata({ examples: ['https://example.com/webhook/'] }),
    ),
    version: v.pipe(v.pipe(v.number(), v.integer(), v.gtValue(0)), v.metadata({ examples: [1] })),
  }),
  v.metadata({ ref: 'EndpointOut' }),
)

export type EndpointOut = v.InferOutput<typeof EndpointOutSchema>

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
  v.partial(
    v.object({
      key: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))),
        v.description(
          "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
        ),
        v.metadata({ examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'EndpointSecretRotateIn' }),
)

export type EndpointSecretRotateIn = v.InferOutput<typeof EndpointSecretRotateInSchema>

export const EndpointStatsSchema = v.pipe(
  v.object({
    fail: v.pipe(v.number(), v.integer()),
    pending: v.pipe(v.number(), v.integer()),
    sending: v.pipe(v.number(), v.integer()),
    success: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'EndpointStats' }),
)

export type EndpointStats = v.InferOutput<typeof EndpointStatsSchema>

export const EndpointTransformationInSchema = v.pipe(
  v.object({
    code: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(51200)))),
    enabled: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'EndpointTransformationIn' }),
)

export type EndpointTransformationIn = v.InferOutput<typeof EndpointTransformationInSchema>

export const EndpointTransformationOutSchema = v.pipe(
  v.object({
    code: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(51200)))),
    enabled: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'EndpointTransformationOut' }),
)

export type EndpointTransformationOut = v.InferOutput<typeof EndpointTransformationOutSchema>

export const EndpointUpdateSchema = v.pipe(
  v.object({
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
    description: v.pipe(
      v.optional(v.string(), ''),
      v.metadata({ examples: ['An example endpoint name'] }),
    ),
    disabled: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
    filterTypes: v.optional(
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
    metadata: v.optional(v.nullable(v.record(v.string(), v.string()))),
    rateLimit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        v.metadata({ examples: [1000] }),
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
        v.metadata({ examples: ['unique-endpoint-identifier'] }),
      ),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
      v.metadata({ examples: ['https://example.com/webhook/'] }),
    ),
    version: v.pipe(v.pipe(v.number(), v.integer(), v.gtValue(0)), v.metadata({ examples: [1] })),
  }),
  v.metadata({ ref: 'EndpointUpdate' }),
)

export type EndpointUpdate = v.InferOutput<typeof EndpointUpdateSchema>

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
        v.description('Optional unique identifier for the application'),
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
        v.description('Optional unique identifier for the endpoint'),
        v.metadata({ examples: ['unique-endpoint-identifier'] }),
      ),
    ),
  }),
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
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'EndpointUpdatedEvent' }),
)

export type EndpointUpdatedEvent = v.InferOutput<typeof EndpointUpdatedEventSchema>

export const EventTypeInSchema = v.pipe(
  v.object({
    archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
    description: v.pipe(v.string(), v.metadata({ examples: ['A user has signed up'] })),
    featureFlag: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
        v.metadata({ examples: ['cool-new-feature'] }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
      v.metadata({ examples: ['user.signup'] }),
    ),
    schemas: v.optional(
      v.pipe(
        v.nullable(
          v.record(
            v.string(),
            v.pipe(
              v.object({}),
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
          ),
        ),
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
  }),
  v.metadata({ ref: 'EventTypeIn' }),
)

export type EventTypeIn = v.InferOutput<typeof EventTypeInSchema>

export const EventTypeOutSchema = v.pipe(
  v.object({
    archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(v.string(), v.metadata({ examples: ['A user has signed up'] })),
    featureFlag: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
        v.metadata({ examples: ['cool-new-feature'] }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
      v.metadata({ examples: ['user.signup'] }),
    ),
    schemas: v.optional(
      v.pipe(
        v.nullable(
          v.record(
            v.string(),
            v.pipe(
              v.object({}),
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
          ),
        ),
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
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'EventTypeOut' }),
)

export type EventTypeOut = v.InferOutput<typeof EventTypeOutSchema>

export const EventTypeUpdateSchema = v.pipe(
  v.object({
    archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
    description: v.pipe(v.string(), v.metadata({ examples: ['A user has signed up'] })),
    featureFlag: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
        v.metadata({ examples: ['cool-new-feature'] }),
      ),
    ),
    schemas: v.optional(
      v.pipe(
        v.nullable(
          v.record(
            v.string(),
            v.pipe(
              v.object({}),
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
          ),
        ),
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
  }),
  v.metadata({ ref: 'EventTypeUpdate' }),
)

export type EventTypeUpdate = v.InferOutput<typeof EventTypeUpdateSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({ loc: v.array(v.string()), msg: v.string(), type: v.string() }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const HttpErrorOutSchema = v.pipe(
  v.object({ code: v.string(), detail: v.string() }),
  v.metadata({ ref: 'HttpErrorOut' }),
)

export type HttpErrorOut = v.InferOutput<typeof HttpErrorOutSchema>

export const IntegrationInSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['Example Integration'] })) }),
  v.metadata({ ref: 'IntegrationIn' }),
)

export type IntegrationIn = v.InferOutput<typeof IntegrationInSchema>

export const IntegrationKeyOutSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.metadata({ examples: ['integsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] })),
  }),
  v.metadata({ ref: 'IntegrationKeyOut' }),
)

export type IntegrationKeyOut = v.InferOutput<typeof IntegrationKeyOutSchema>

export const IntegrationOutSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Example Integration'] })),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'IntegrationOut' }),
)

export type IntegrationOut = v.InferOutput<typeof IntegrationOutSchema>

export const IntegrationUpdateSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['Example Integration'] })) }),
  v.metadata({ ref: 'IntegrationUpdate' }),
)

export type IntegrationUpdate = v.InferOutput<typeof IntegrationUpdateSchema>

export const ListResponseApplicationOutSchema = v.pipe(
  v.object({
    data: v.array(ApplicationOutSchema),
    done: v.boolean(),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
  }),
  v.metadata({ ref: 'ListResponse_ApplicationOut_' }),
)

export type ListResponseApplicationOut = v.InferOutput<typeof ListResponseApplicationOutSchema>

export const ListResponseBackgroundTaskOutSchema = v.pipe(
  v.object({
    data: v.array(BackgroundTaskOutSchema),
    done: v.boolean(),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
  }),
  v.metadata({ ref: 'ListResponse_BackgroundTaskOut_' }),
)

export type ListResponseBackgroundTaskOut = v.InferOutput<
  typeof ListResponseBackgroundTaskOutSchema
>

export const ListResponseEndpointMessageOutSchema = v.pipe(
  v.object({
    data: v.array(EndpointMessageOutSchema),
    done: v.boolean(),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
  }),
  v.metadata({ ref: 'ListResponse_EndpointMessageOut_' }),
)

export type ListResponseEndpointMessageOut = v.InferOutput<
  typeof ListResponseEndpointMessageOutSchema
>

export const ListResponseEndpointOutSchema = v.pipe(
  v.object({
    data: v.array(EndpointOutSchema),
    done: v.boolean(),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
  }),
  v.metadata({ ref: 'ListResponse_EndpointOut_' }),
)

export type ListResponseEndpointOut = v.InferOutput<typeof ListResponseEndpointOutSchema>

export const ListResponseEventTypeOutSchema = v.pipe(
  v.object({
    data: v.array(EventTypeOutSchema),
    done: v.boolean(),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
  }),
  v.metadata({ ref: 'ListResponse_EventTypeOut_' }),
)

export type ListResponseEventTypeOut = v.InferOutput<typeof ListResponseEventTypeOutSchema>

export const ListResponseIntegrationOutSchema = v.pipe(
  v.object({
    data: v.array(IntegrationOutSchema),
    done: v.boolean(),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
  }),
  v.metadata({ ref: 'ListResponse_IntegrationOut_' }),
)

export type ListResponseIntegrationOut = v.InferOutput<typeof ListResponseIntegrationOutSchema>

export const MessageAttemptTriggerTypeSchema = v.pipe(
  v.pipe(
    v.union([v.literal(0), v.literal(1)]),
    v.description('The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1'),
  ),
  v.metadata({ ref: 'MessageAttemptTriggerType' }),
)

export type MessageAttemptTriggerType = v.InferOutput<typeof MessageAttemptTriggerTypeSchema>

export const MessageAttemptEndpointOutSchema = v.pipe(
  v.object({
    endpointId: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    msgId: v.pipe(v.string(), v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    response: v.pipe(v.string(), v.metadata({ examples: ['{}'] })),
    responseStatusCode: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
    status: MessageStatusSchema,
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    triggerType: MessageAttemptTriggerTypeSchema,
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
      v.metadata({ examples: ['https://example.com/webhook/'] }),
    ),
  }),
  v.metadata({ ref: 'MessageAttemptEndpointOut' }),
)

export type MessageAttemptEndpointOut = v.InferOutput<typeof MessageAttemptEndpointOutSchema>

export const ListResponseMessageAttemptEndpointOutSchema = v.pipe(
  v.object({
    data: v.array(MessageAttemptEndpointOutSchema),
    done: v.boolean(),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
  }),
  v.metadata({ ref: 'ListResponse_MessageAttemptEndpointOut_' }),
)

export type ListResponseMessageAttemptEndpointOut = v.InferOutput<
  typeof ListResponseMessageAttemptEndpointOutSchema
>

export const MessageAttemptOutSchema = v.pipe(
  v.object({
    endpointId: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    msgId: v.pipe(v.string(), v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    response: v.pipe(v.string(), v.metadata({ examples: ['{}'] })),
    responseStatusCode: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
    status: MessageStatusSchema,
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    triggerType: MessageAttemptTriggerTypeSchema,
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
      v.metadata({ examples: ['https://example.com/webhook/'] }),
    ),
  }),
  v.metadata({ ref: 'MessageAttemptOut' }),
)

export type MessageAttemptOut = v.InferOutput<typeof MessageAttemptOutSchema>

export const ListResponseMessageAttemptOutSchema = v.pipe(
  v.object({
    data: v.array(MessageAttemptOutSchema),
    done: v.boolean(),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
  }),
  v.metadata({ ref: 'ListResponse_MessageAttemptOut_' }),
)

export type ListResponseMessageAttemptOut = v.InferOutput<
  typeof ListResponseMessageAttemptOutSchema
>

export const MessageEndpointOutSchema = v.pipe(
  v.object({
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
    description: v.pipe(
      v.optional(v.string(), ''),
      v.metadata({ examples: ['An example endpoint name'] }),
    ),
    disabled: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
    filterTypes: v.optional(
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
    id: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    metadata: v.optional(v.nullable(v.record(v.string(), v.string()))),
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
    rateLimit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        v.metadata({ examples: [1000] }),
      ),
    ),
    status: MessageStatusSchema,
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
        v.metadata({ examples: ['unique-endpoint-identifier'] }),
      ),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
      v.metadata({ examples: ['https://example.com/webhook/'] }),
    ),
    version: v.pipe(v.pipe(v.number(), v.integer(), v.gtValue(0)), v.metadata({ examples: [1] })),
  }),
  v.metadata({ ref: 'MessageEndpointOut' }),
)

export type MessageEndpointOut = v.InferOutput<typeof MessageEndpointOutSchema>

export const ListResponseMessageEndpointOutSchema = v.pipe(
  v.object({
    data: v.array(MessageEndpointOutSchema),
    done: v.boolean(),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
  }),
  v.metadata({ ref: 'ListResponse_MessageEndpointOut_' }),
)

export type ListResponseMessageEndpointOut = v.InferOutput<
  typeof ListResponseMessageEndpointOutSchema
>

export const MessageOutSchema = v.pipe(
  v.object({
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
        v.metadata({ examples: ['evt_pNZKtWg8Azow'] }),
      ),
    ),
    eventType: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
      v.metadata({ examples: ['user.signup'] }),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    payload: v.pipe(
      v.object({}),
      v.metadata({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
    ),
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

export const ListResponseMessageOutSchema = v.pipe(
  v.object({
    data: v.array(MessageOutSchema),
    done: v.boolean(),
    iterator: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['iterator'] }))),
    prevIterator: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-iterator'] })),
    ),
  }),
  v.metadata({ ref: 'ListResponse_MessageOut_' }),
)

export type ListResponseMessageOut = v.InferOutput<typeof ListResponseMessageOutSchema>

export const MessageAttemptFailedDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    responseStatusCode: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [500] })),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'MessageAttemptFailedData' }),
)

export type MessageAttemptFailedData = v.InferOutput<typeof MessageAttemptFailedDataSchema>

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
        v.description('Optional unique identifier for the application'),
        v.metadata({ examples: ['unique-app-identifier'] }),
      ),
    ),
    endpointId: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    lastAttempt: MessageAttemptFailedDataSchema,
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
        v.description('Optional unique identifier for the message'),
        v.metadata({ examples: ['evt_pNZKtWg8Azow'] }),
      ),
    ),
    msgId: v.pipe(v.string(), v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  }),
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
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'MessageAttemptExhaustedEvent' }),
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
        v.description('Optional unique identifier for the application'),
        v.metadata({ examples: ['unique-app-identifier'] }),
      ),
    ),
    endpointId: v.pipe(v.string(), v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    lastAttempt: MessageAttemptFailedDataSchema,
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
        v.description('Optional unique identifier for the message'),
        v.metadata({ examples: ['evt_pNZKtWg8Azow'] }),
      ),
    ),
    msgId: v.pipe(v.string(), v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
  }),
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
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'MessageAttemptFailingEvent' }),
)

export type MessageAttemptFailingEvent = v.InferOutput<typeof MessageAttemptFailingEventSchema>

export const MessageInSchema = v.pipe(
  v.object({
    application: v.optional(v.nullable(ApplicationInSchema)),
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
        v.metadata({ examples: ['evt_pNZKtWg8Azow'] }),
      ),
    ),
    eventType: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
      v.metadata({ examples: ['user.signup'] }),
    ),
    payload: v.pipe(
      v.object({}),
      v.metadata({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
    ),
    payloadRetentionPeriod: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(90)), 90),
      v.description('The retention period for the payload (in days).'),
      v.metadata({ examples: [90] }),
    ),
  }),
  v.metadata({ ref: 'MessageIn' }),
)

export type MessageIn = v.InferOutput<typeof MessageInSchema>

export const OrderingSchema = v.pipe(
  v.pipe(
    v.picklist(['ascending', 'descending']),
    v.description('Defines the ordering in a listing of results.'),
  ),
  v.metadata({ ref: 'Ordering' }),
)

export type Ordering = v.InferOutput<typeof OrderingSchema>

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

export const RecoverOutSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    status: BackgroundTaskStatusSchema,
    task: v.optional(v.literal('endpoint.recover'), 'endpoint.recover'),
  }),
  v.metadata({ ref: 'RecoverOut' }),
)

export type RecoverOut = v.InferOutput<typeof RecoverOutSchema>

export const ReplayInSchema = v.pipe(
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
  v.metadata({ ref: 'ReplayIn' }),
)

export type ReplayIn = v.InferOutput<typeof ReplayInSchema>

export const ReplayOutSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })),
    status: BackgroundTaskStatusSchema,
    task: v.optional(v.literal('endpoint.replay'), 'endpoint.replay'),
  }),
  v.metadata({ ref: 'ReplayOut' }),
)

export type ReplayOut = v.InferOutput<typeof ReplayOutSchema>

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

export const WebhookTypesSchema = v.pipe(
  v.pipe(
    v.object({
      a: EndpointDisabledEventSchema,
      a1: MessageAttemptFailingEventSchema,
      a2: BackgroundTaskFinishedEventSchema,
      b: EndpointCreatedEventSchema,
      c: EndpointUpdatedEventSchema,
      d: EndpointDeletedEventSchema,
      e: MessageAttemptExhaustedEventSchema,
    }),
    v.description('All of the webhook types that we support'),
  ),
  v.metadata({ ref: 'WebhookTypes' }),
)

export type WebhookTypes = v.InferOutput<typeof WebhookTypesSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
