import { Effect, Schema } from 'effect'

export const AppPortalAccessInSchema = Schema.Struct({
  featureFlags: Schema.Array(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
  )
    .check(Schema.isUnique())
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ jsonSchemaExamples: [[]] }),
}).annotate({ identifier: 'AppPortalAccessIn' })

export type AppPortalAccessIn = Schema.Schema.Type<typeof AppPortalAccessInSchema>

export const AppPortalAccessOutSchema = Schema.Struct({
  token: Schema.String.annotate({ jsonSchemaExamples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'],
  }),
}).annotate({ identifier: 'AppPortalAccessOut' })

export type AppPortalAccessOut = Schema.Schema.Type<typeof AppPortalAccessOutSchema>

export const ApplicationInSchema = Schema.Struct({
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  name: Schema.String.annotate({ jsonSchemaExamples: ['My first application'] }),
  rateLimit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))).annotate({
      jsonSchemaExamples: [1000],
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the application',
      jsonSchemaExamples: ['unique-app-identifier'],
    }),
  ),
}).annotate({ identifier: 'ApplicationIn' })

export type ApplicationIn = Schema.Schema.Type<typeof ApplicationInSchema>

export const ApplicationOutSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  name: Schema.String.annotate({ jsonSchemaExamples: ['My first application'] }),
  rateLimit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))).annotate({
      jsonSchemaExamples: [1000],
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the application',
      jsonSchemaExamples: ['unique-app-identifier'],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'ApplicationOut' })

export type ApplicationOut = Schema.Schema.Type<typeof ApplicationOutSchema>

export const ApplicationTokenExpireInSchema = Schema.Struct({
  expiry: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(259200),
      ),
    ).annotate({
      description: 'How many seconds until the old key is expired.',
      jsonSchemaExamples: [60],
    }),
  ),
}).annotate({ identifier: 'ApplicationTokenExpireIn' })

export type ApplicationTokenExpireIn = Schema.Schema.Type<typeof ApplicationTokenExpireInSchema>

export const BackgroundTaskOpWebhookStatusSchema = Schema.Literals(['finished', 'failed'])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'BackgroundTaskOpWebhookStatus' })

export type BackgroundTaskOpWebhookStatus = Schema.Schema.Type<
  typeof BackgroundTaskOpWebhookStatusSchema
>

export const BackgroundTaskOpWebhookTypeSchema = Schema.Literal('application.stats')
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'BackgroundTaskOpWebhookType' })

export type BackgroundTaskOpWebhookType = Schema.Schema.Type<
  typeof BackgroundTaskOpWebhookTypeSchema
>

export const BackgroundTaskFinishedEventDataSchema = Schema.Struct({
  data: Schema.Struct({}),
  status: BackgroundTaskOpWebhookStatusSchema,
  task: BackgroundTaskOpWebhookTypeSchema,
  taskId: Schema.String.annotate({ jsonSchemaExamples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
}).annotate({ identifier: 'BackgroundTaskFinishedEventData' })

export type BackgroundTaskFinishedEventData = Schema.Schema.Type<
  typeof BackgroundTaskFinishedEventDataSchema
>

export const BackgroundTaskFinishedEventSchema = Schema.Struct({
  data: BackgroundTaskFinishedEventDataSchema,
  type: Schema.Literal('background_task.finished').pipe(
    Schema.withDecodingDefault(Effect.succeed('background_task.finished')),
  ),
})
  .annotate({
    description: 'Sent when a background task finishes.',
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'BackgroundTaskFinishedEvent' })

export type BackgroundTaskFinishedEvent = Schema.Schema.Type<
  typeof BackgroundTaskFinishedEventSchema
>

export const BackgroundTaskStatusSchema = Schema.Literals(['running', 'finished', 'failed'])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'BackgroundTaskStatus' })

export type BackgroundTaskStatus = Schema.Schema.Type<typeof BackgroundTaskStatusSchema>

export const BackgroundTaskTypeSchema = Schema.Literals([
  'endpoint.replay',
  'endpoint.recover',
  'application.stats',
])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'BackgroundTaskType' })

export type BackgroundTaskType = Schema.Schema.Type<typeof BackgroundTaskTypeSchema>

export const BackgroundTaskOutSchema = Schema.Struct({
  data: Schema.Struct({}),
  id: Schema.String.annotate({ jsonSchemaExamples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
}).annotate({ identifier: 'BackgroundTaskOut' })

export type BackgroundTaskOut = Schema.Schema.Type<typeof BackgroundTaskOutSchema>

export const DashboardAccessOutSchema = Schema.Struct({
  token: Schema.String.annotate({ jsonSchemaExamples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'],
  }),
}).annotate({ identifier: 'DashboardAccessOut' })

export type DashboardAccessOut = Schema.Schema.Type<typeof DashboardAccessOutSchema>

export const EndpointCreatedEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the application',
      jsonSchemaExamples: ['unique-app-identifier'],
    }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-endpoint-identifier'],
    }),
  ),
}).annotate({ identifier: 'EndpointCreatedEventData' })

export type EndpointCreatedEventData = Schema.Schema.Type<typeof EndpointCreatedEventDataSchema>

export const EndpointCreatedEventSchema = Schema.Struct({
  data: EndpointCreatedEventDataSchema,
  type: Schema.Literal('endpoint.created').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.created')),
  ),
})
  .annotate({
    description: 'Sent when an endpoint is created.',
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'EndpointCreatedEvent' })

export type EndpointCreatedEvent = Schema.Schema.Type<typeof EndpointCreatedEventSchema>

export const EndpointDeletedEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the application',
      jsonSchemaExamples: ['unique-app-identifier'],
    }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-endpoint-identifier'],
    }),
  ),
}).annotate({ identifier: 'EndpointDeletedEventData' })

export type EndpointDeletedEventData = Schema.Schema.Type<typeof EndpointDeletedEventDataSchema>

export const EndpointDeletedEventSchema = Schema.Struct({
  data: EndpointDeletedEventDataSchema,
  type: Schema.Literal('endpoint.deleted').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.deleted')),
  ),
})
  .annotate({
    description: 'Sent when an endpoint is deleted.',
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'EndpointDeletedEvent' })

export type EndpointDeletedEvent = Schema.Schema.Type<typeof EndpointDeletedEventSchema>

export const EndpointDisabledEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the application',
      jsonSchemaExamples: ['unique-app-identifier'],
    }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-endpoint-identifier'],
    }),
  ),
  failSince: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'EndpointDisabledEventData' })

export type EndpointDisabledEventData = Schema.Schema.Type<typeof EndpointDisabledEventDataSchema>

export const EndpointDisabledEventSchema = Schema.Struct({
  data: EndpointDisabledEventDataSchema,
  type: Schema.Literal('endpoint.disabled').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.disabled')),
  ),
})
  .annotate({
    description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'EndpointDisabledEvent' })

export type EndpointDisabledEvent = Schema.Schema.Type<typeof EndpointDisabledEventSchema>

export const EndpointHeadersInSchema = Schema.Struct({
  headers: Schema.Record(Schema.String, Schema.String).annotate({
    jsonSchemaExamples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
  }),
}).annotate({ identifier: 'EndpointHeadersIn' })

export type EndpointHeadersIn = Schema.Schema.Type<typeof EndpointHeadersInSchema>

export const EndpointHeadersOutSchema = Schema.Struct({
  headers: Schema.Record(Schema.String, Schema.String).annotate({
    jsonSchemaExamples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
  }),
  sensitive: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['X-Foobar'] }))
    .check(Schema.isUnique())
    .annotate({ jsonSchemaExamples: [['Authorization']] }),
})
  .annotate({
    description:
      'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
  })
  .annotate({ identifier: 'EndpointHeadersOut' })

export type EndpointHeadersOut = Schema.Schema.Type<typeof EndpointHeadersOutSchema>

export const EndpointHeadersPatchInSchema = Schema.Struct({
  headers: Schema.Record(Schema.String, Schema.String).annotate({
    jsonSchemaExamples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
  }),
}).annotate({ identifier: 'EndpointHeadersPatchIn' })

export type EndpointHeadersPatchIn = Schema.Schema.Type<typeof EndpointHeadersPatchInSchema>

export const EndpointInSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
    ).annotate({
      description: 'List of message channels this endpoint listens to (omit for all)',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['An example endpoint name'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  filterTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
  ),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  rateLimit: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ).annotate({ jsonSchemaExamples: [1000] }),
  ),
  secret: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)),
    ).annotate({
      description:
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      jsonSchemaExamples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-endpoint-identifier'],
    }),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
    jsonSchemaExamples: [1],
  }),
}).annotate({ identifier: 'EndpointIn' })

export type EndpointIn = Schema.Schema.Type<typeof EndpointInSchema>

export const MessageStatusSchema = Schema.Literals([0, 1, 2, 3])
  .annotate({
    description:
      'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
  })
  .annotate({ identifier: 'MessageStatus' })

export type MessageStatus = Schema.Schema.Type<typeof MessageStatusSchema>

export const EndpointMessageOutSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
    ).annotate({
      description: 'List of free-form identifiers that endpoints can filter by',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  eventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the message',
      jsonSchemaExamples: ['evt_pNZKtWg8Azow'],
    }),
  ),
  eventType: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  id: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  nextAttempt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  payload: Schema.Struct({}).annotate({
    jsonSchemaExamples: [{ email: 'test@example.com', username: 'test_user' }],
  }),
  status: MessageStatusSchema,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'EndpointMessageOut' })

export type EndpointMessageOut = Schema.Schema.Type<typeof EndpointMessageOutSchema>

export const EndpointOutSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
    ).annotate({
      description: 'List of message channels this endpoint listens to (omit for all)',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['An example endpoint name'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  filterTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
  ),
  id: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  rateLimit: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ).annotate({ jsonSchemaExamples: [1000] }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-endpoint-identifier'],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
    jsonSchemaExamples: [1],
  }),
}).annotate({ identifier: 'EndpointOut' })

export type EndpointOut = Schema.Schema.Type<typeof EndpointOutSchema>

export const EndpointSecretOutSchema = Schema.Struct({
  key: Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)).annotate({
    description:
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    jsonSchemaExamples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
  }),
}).annotate({ identifier: 'EndpointSecretOut' })

export type EndpointSecretOut = Schema.Schema.Type<typeof EndpointSecretOutSchema>

export const EndpointSecretRotateInSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)),
    ).annotate({
      description:
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      jsonSchemaExamples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
    }),
  ),
}).annotate({ identifier: 'EndpointSecretRotateIn' })

export type EndpointSecretRotateIn = Schema.Schema.Type<typeof EndpointSecretRotateInSchema>

export const EndpointStatsSchema = Schema.Struct({
  fail: Schema.Number.check(Schema.isInt()),
  pending: Schema.Number.check(Schema.isInt()),
  sending: Schema.Number.check(Schema.isInt()),
  success: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'EndpointStats' })

export type EndpointStats = Schema.Schema.Type<typeof EndpointStatsSchema>

export const EndpointTransformationInSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 10, {
          expected: 'a string of at least 10 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 51200, {
          expected: 'a string of at most 51200 characters',
        }),
      ),
    ),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'EndpointTransformationIn' })

export type EndpointTransformationIn = Schema.Schema.Type<typeof EndpointTransformationInSchema>

export const EndpointTransformationOutSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 10, {
          expected: 'a string of at least 10 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 51200, {
          expected: 'a string of at most 51200 characters',
        }),
      ),
    ),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'EndpointTransformationOut' })

export type EndpointTransformationOut = Schema.Schema.Type<typeof EndpointTransformationOutSchema>

export const EndpointUpdateSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
    ).annotate({
      description: 'List of message channels this endpoint listens to (omit for all)',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['An example endpoint name'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  filterTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
  ),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  rateLimit: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ).annotate({ jsonSchemaExamples: [1000] }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-endpoint-identifier'],
    }),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
    jsonSchemaExamples: [1],
  }),
}).annotate({ identifier: 'EndpointUpdate' })

export type EndpointUpdate = Schema.Schema.Type<typeof EndpointUpdateSchema>

export const EndpointUpdatedEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the application',
      jsonSchemaExamples: ['unique-app-identifier'],
    }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-endpoint-identifier'],
    }),
  ),
}).annotate({ identifier: 'EndpointUpdatedEventData' })

export type EndpointUpdatedEventData = Schema.Schema.Type<typeof EndpointUpdatedEventDataSchema>

export const EndpointUpdatedEventSchema = Schema.Struct({
  data: EndpointUpdatedEventDataSchema,
  type: Schema.Literal('endpoint.updated').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.updated')),
  ),
})
  .annotate({
    description: 'Sent when an endpoint is updated.',
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'EndpointUpdatedEvent' })

export type EndpointUpdatedEvent = Schema.Schema.Type<typeof EndpointUpdatedEventSchema>

export const EventTypeInSchema = Schema.Struct({
  archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  description: Schema.String.annotate({ jsonSchemaExamples: ['A user has signed up'] }),
  featureFlag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
  ),
  name: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  schemas: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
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
    ).annotate({
      description: 'The schema for the event type for a specific version as a JSON schema.',
      jsonSchemaExamples: [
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
}).annotate({ identifier: 'EventTypeIn' })

export type EventTypeIn = Schema.Schema.Type<typeof EventTypeInSchema>

export const EventTypeOutSchema = Schema.Struct({
  archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  description: Schema.String.annotate({ jsonSchemaExamples: ['A user has signed up'] }),
  featureFlag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
  ),
  name: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  schemas: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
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
    ).annotate({
      description: 'The schema for the event type for a specific version as a JSON schema.',
      jsonSchemaExamples: [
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
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'EventTypeOut' })

export type EventTypeOut = Schema.Schema.Type<typeof EventTypeOutSchema>

export const EventTypeUpdateSchema = Schema.Struct({
  archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  description: Schema.String.annotate({ jsonSchemaExamples: ['A user has signed up'] }),
  featureFlag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
  ),
  schemas: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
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
    ).annotate({
      description: 'The schema for the event type for a specific version as a JSON schema.',
      jsonSchemaExamples: [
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
}).annotate({ identifier: 'EventTypeUpdate' })

export type EventTypeUpdate = Schema.Schema.Type<typeof EventTypeUpdateSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
}).annotate({ identifier: 'HTTPValidationError' })

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const HttpErrorOutSchema = Schema.Struct({
  code: Schema.String,
  detail: Schema.String,
}).annotate({ identifier: 'HttpErrorOut' })

export type HttpErrorOut = Schema.Schema.Type<typeof HttpErrorOutSchema>

export const IntegrationInSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['Example Integration'] }),
}).annotate({ identifier: 'IntegrationIn' })

export type IntegrationIn = Schema.Schema.Type<typeof IntegrationInSchema>

export const IntegrationKeyOutSchema = Schema.Struct({
  key: Schema.String.annotate({ jsonSchemaExamples: ['integsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
}).annotate({ identifier: 'IntegrationKeyOut' })

export type IntegrationKeyOut = Schema.Schema.Type<typeof IntegrationKeyOutSchema>

export const IntegrationOutSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String.annotate({ jsonSchemaExamples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Example Integration'] }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'IntegrationOut' })

export type IntegrationOut = Schema.Schema.Type<typeof IntegrationOutSchema>

export const IntegrationUpdateSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['Example Integration'] }),
}).annotate({ identifier: 'IntegrationUpdate' })

export type IntegrationUpdate = Schema.Schema.Type<typeof IntegrationUpdateSchema>

export const ListResponseApplicationOutSchema = Schema.Struct({
  data: Schema.Array(ApplicationOutSchema),
  done: Schema.Boolean,
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
}).annotate({ identifier: 'ListResponse_ApplicationOut_' })

export type ListResponseApplicationOut = Schema.Schema.Type<typeof ListResponseApplicationOutSchema>

export const ListResponseBackgroundTaskOutSchema = Schema.Struct({
  data: Schema.Array(BackgroundTaskOutSchema),
  done: Schema.Boolean,
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
}).annotate({ identifier: 'ListResponse_BackgroundTaskOut_' })

export type ListResponseBackgroundTaskOut = Schema.Schema.Type<
  typeof ListResponseBackgroundTaskOutSchema
>

export const ListResponseEndpointMessageOutSchema = Schema.Struct({
  data: Schema.Array(EndpointMessageOutSchema),
  done: Schema.Boolean,
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
}).annotate({ identifier: 'ListResponse_EndpointMessageOut_' })

export type ListResponseEndpointMessageOut = Schema.Schema.Type<
  typeof ListResponseEndpointMessageOutSchema
>

export const ListResponseEndpointOutSchema = Schema.Struct({
  data: Schema.Array(EndpointOutSchema),
  done: Schema.Boolean,
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
}).annotate({ identifier: 'ListResponse_EndpointOut_' })

export type ListResponseEndpointOut = Schema.Schema.Type<typeof ListResponseEndpointOutSchema>

export const ListResponseEventTypeOutSchema = Schema.Struct({
  data: Schema.Array(EventTypeOutSchema),
  done: Schema.Boolean,
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
}).annotate({ identifier: 'ListResponse_EventTypeOut_' })

export type ListResponseEventTypeOut = Schema.Schema.Type<typeof ListResponseEventTypeOutSchema>

export const ListResponseIntegrationOutSchema = Schema.Struct({
  data: Schema.Array(IntegrationOutSchema),
  done: Schema.Boolean,
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
}).annotate({ identifier: 'ListResponse_IntegrationOut_' })

export type ListResponseIntegrationOut = Schema.Schema.Type<typeof ListResponseIntegrationOutSchema>

export const MessageAttemptTriggerTypeSchema = Schema.Literals([0, 1])
  .annotate({ description: 'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1' })
  .annotate({ identifier: 'MessageAttemptTriggerType' })

export type MessageAttemptTriggerType = Schema.Schema.Type<typeof MessageAttemptTriggerTypeSchema>

export const MessageAttemptEndpointOutSchema = Schema.Struct({
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  id: Schema.String.annotate({ jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  msgId: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  response: Schema.String.annotate({ jsonSchemaExamples: ['{}'] }),
  responseStatusCode: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
  status: MessageStatusSchema,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  triggerType: MessageAttemptTriggerTypeSchema,
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
}).annotate({ identifier: 'MessageAttemptEndpointOut' })

export type MessageAttemptEndpointOut = Schema.Schema.Type<typeof MessageAttemptEndpointOutSchema>

export const ListResponseMessageAttemptEndpointOutSchema = Schema.Struct({
  data: Schema.Array(MessageAttemptEndpointOutSchema),
  done: Schema.Boolean,
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
}).annotate({ identifier: 'ListResponse_MessageAttemptEndpointOut_' })

export type ListResponseMessageAttemptEndpointOut = Schema.Schema.Type<
  typeof ListResponseMessageAttemptEndpointOutSchema
>

export const MessageAttemptOutSchema = Schema.Struct({
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  id: Schema.String.annotate({ jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  msgId: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  response: Schema.String.annotate({ jsonSchemaExamples: ['{}'] }),
  responseStatusCode: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
  status: MessageStatusSchema,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  triggerType: MessageAttemptTriggerTypeSchema,
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
}).annotate({ identifier: 'MessageAttemptOut' })

export type MessageAttemptOut = Schema.Schema.Type<typeof MessageAttemptOutSchema>

export const ListResponseMessageAttemptOutSchema = Schema.Struct({
  data: Schema.Array(MessageAttemptOutSchema),
  done: Schema.Boolean,
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
}).annotate({ identifier: 'ListResponse_MessageAttemptOut_' })

export type ListResponseMessageAttemptOut = Schema.Schema.Type<
  typeof ListResponseMessageAttemptOutSchema
>

export const MessageEndpointOutSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
    ).annotate({
      description: 'List of message channels this endpoint listens to (omit for all)',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['An example endpoint name'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  filterTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
  ),
  id: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  nextAttempt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  rateLimit: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ).annotate({ jsonSchemaExamples: [1000] }),
  ),
  status: MessageStatusSchema,
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-endpoint-identifier'],
    }),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
    jsonSchemaExamples: [1],
  }),
}).annotate({ identifier: 'MessageEndpointOut' })

export type MessageEndpointOut = Schema.Schema.Type<typeof MessageEndpointOutSchema>

export const ListResponseMessageEndpointOutSchema = Schema.Struct({
  data: Schema.Array(MessageEndpointOutSchema),
  done: Schema.Boolean,
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
}).annotate({ identifier: 'ListResponse_MessageEndpointOut_' })

export type ListResponseMessageEndpointOut = Schema.Schema.Type<
  typeof ListResponseMessageEndpointOutSchema
>

export const MessageOutSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
    ).annotate({
      description: 'List of free-form identifiers that endpoints can filter by',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  eventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the message',
      jsonSchemaExamples: ['evt_pNZKtWg8Azow'],
    }),
  ),
  eventType: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  id: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  payload: Schema.Struct({}).annotate({
    jsonSchemaExamples: [{ email: 'test@example.com', username: 'test_user' }],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'MessageOut' })

export type MessageOut = Schema.Schema.Type<typeof MessageOutSchema>

export const ListResponseMessageOutSchema = Schema.Struct({
  data: Schema.Array(MessageOutSchema),
  done: Schema.Boolean,
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
}).annotate({ identifier: 'ListResponse_MessageOut_' })

export type ListResponseMessageOut = Schema.Schema.Type<typeof ListResponseMessageOutSchema>

export const MessageAttemptFailedDataSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  responseStatusCode: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [500] }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'MessageAttemptFailedData' })

export type MessageAttemptFailedData = Schema.Schema.Type<typeof MessageAttemptFailedDataSchema>

export const MessageAttemptExhaustedEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the application',
      jsonSchemaExamples: ['unique-app-identifier'],
    }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  lastAttempt: MessageAttemptFailedDataSchema,
  msgEventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the message',
      jsonSchemaExamples: ['evt_pNZKtWg8Azow'],
    }),
  ),
  msgId: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
}).annotate({ identifier: 'MessageAttemptExhaustedEventData' })

export type MessageAttemptExhaustedEventData = Schema.Schema.Type<
  typeof MessageAttemptExhaustedEventDataSchema
>

export const MessageAttemptExhaustedEventSchema = Schema.Struct({
  data: MessageAttemptExhaustedEventDataSchema,
  type: Schema.Literal('message.attempt.exhausted').pipe(
    Schema.withDecodingDefault(Effect.succeed('message.attempt.exhausted')),
  ),
})
  .annotate({
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'MessageAttemptExhaustedEvent' })

export type MessageAttemptExhaustedEvent = Schema.Schema.Type<
  typeof MessageAttemptExhaustedEventSchema
>

export const MessageAttemptFailingEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the application',
      jsonSchemaExamples: ['unique-app-identifier'],
    }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  lastAttempt: MessageAttemptFailedDataSchema,
  msgEventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the message',
      jsonSchemaExamples: ['evt_pNZKtWg8Azow'],
    }),
  ),
  msgId: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
}).annotate({ identifier: 'MessageAttemptFailingEventData' })

export type MessageAttemptFailingEventData = Schema.Schema.Type<
  typeof MessageAttemptFailingEventDataSchema
>

export const MessageAttemptFailingEventSchema = Schema.Struct({
  data: MessageAttemptFailingEventDataSchema,
  type: Schema.Literal('message.attempt.failing').pipe(
    Schema.withDecodingDefault(Effect.succeed('message.attempt.failing')),
  ),
})
  .annotate({
    description:
      "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'MessageAttemptFailingEvent' })

export type MessageAttemptFailingEvent = Schema.Schema.Type<typeof MessageAttemptFailingEventSchema>

export const MessageInSchema = Schema.Struct({
  application: Schema.optionalKey(Schema.NullOr(ApplicationInSchema)),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
    ).annotate({
      description: 'List of free-form identifiers that endpoints can filter by',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  eventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the message',
      jsonSchemaExamples: ['evt_pNZKtWg8Azow'],
    }),
  ),
  eventType: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  payload: Schema.Struct({}).annotate({
    jsonSchemaExamples: [{ email: 'test@example.com', username: 'test_user' }],
  }),
  payloadRetentionPeriod: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(5),
    Schema.isLessThanOrEqualTo(90),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(90)))
    .annotate({
      description: 'The retention period for the payload (in days).',
      jsonSchemaExamples: [90],
    }),
}).annotate({ identifier: 'MessageIn' })

export type MessageIn = Schema.Schema.Type<typeof MessageInSchema>

export const OrderingSchema = Schema.Literals(['ascending', 'descending'])
  .annotate({ description: 'Defines the ordering in a listing of results.' })
  .annotate({ identifier: 'Ordering' })

export type Ordering = Schema.Schema.Type<typeof OrderingSchema>

export const RecoverInSchema = Schema.Struct({
  since: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({ identifier: 'RecoverIn' })

export type RecoverIn = Schema.Schema.Type<typeof RecoverInSchema>

export const RecoverOutSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: BackgroundTaskStatusSchema,
  task: Schema.Literal('endpoint.recover').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.recover')),
  ),
}).annotate({ identifier: 'RecoverOut' })

export type RecoverOut = Schema.Schema.Type<typeof RecoverOutSchema>

export const ReplayInSchema = Schema.Struct({
  since: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({ identifier: 'ReplayIn' })

export type ReplayIn = Schema.Schema.Type<typeof ReplayInSchema>

export const ReplayOutSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: BackgroundTaskStatusSchema,
  task: Schema.Literal('endpoint.replay').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.replay')),
  ),
}).annotate({ identifier: 'ReplayOut' })

export type ReplayOut = Schema.Schema.Type<typeof ReplayOutSchema>

export const StatusCodeClassSchema = Schema.Literals([0, 100, 200, 300, 400, 500])
  .annotate({
    description:
      'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
  })
  .annotate({ identifier: 'StatusCodeClass' })

export type StatusCodeClass = Schema.Schema.Type<typeof StatusCodeClassSchema>

export const WebhookTypesSchema = Schema.Struct({
  a: EndpointDisabledEventSchema,
  a1: MessageAttemptFailingEventSchema,
  a2: BackgroundTaskFinishedEventSchema,
  b: EndpointCreatedEventSchema,
  c: EndpointUpdatedEventSchema,
  d: EndpointDeletedEventSchema,
  e: MessageAttemptExhaustedEventSchema,
})
  .annotate({ description: 'All of the webhook types that we support' })
  .annotate({ identifier: 'WebhookTypes' })

export type WebhookTypes = Schema.Schema.Type<typeof WebhookTypesSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
