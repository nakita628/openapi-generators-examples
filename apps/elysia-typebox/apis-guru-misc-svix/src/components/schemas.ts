import { t } from 'elysia'

export const AppPortalAccessInSchema = t.Object(
  {
    featureFlags: t.Optional(
      t.Array(
        t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'cool-new-feature' }),
        { uniqueItems: true, example: [], title: 'Featureflags', default: [] },
      ),
    ),
  },
  { title: 'AppPortalAccessIn' },
)

export const AppPortalAccessOutSchema = t.Object(
  {
    token: t.String({ example: 'appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O', title: 'Token' }),
    url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 65536,
      example: 'https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl',
      title: 'Url',
    }),
  },
  { title: 'AppPortalAccessOut' },
)

export const ApplicationInSchema = t.Object(
  {
    metadata: t.Optional(
      t.Union([t.Record(t.String(), t.String(), { title: 'Metadata' }), t.Null()]),
    ),
    name: t.String({ example: 'My first application', title: 'Name' }),
    rateLimit: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          example: 1000,
          title: 'Ratelimit',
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
          title: 'Uid',
          description: 'Optional unique identifier for the application',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'ApplicationIn' },
)

export const ApplicationOutSchema = t.Object(
  {
    createdAt: t.Date({ title: 'Createdat' }),
    id: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Id' }),
    metadata: t.Optional(
      t.Union([t.Record(t.String(), t.String(), { title: 'Metadata' }), t.Null()]),
    ),
    name: t.String({ example: 'My first application', title: 'Name' }),
    rateLimit: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          example: 1000,
          title: 'Ratelimit',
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
          title: 'Uid',
          description: 'Optional unique identifier for the application',
        }),
        t.Null(),
      ]),
    ),
    updatedAt: t.Date({ title: 'Updatedat' }),
  },
  { title: 'ApplicationOut' },
)

export const ApplicationTokenExpireInSchema = t.Object(
  {
    expiry: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 259200,
          example: 60,
          title: 'Expiry',
          description: 'How many seconds until the old key is expired.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'ApplicationTokenExpireIn' },
)

export const BackgroundTaskOpWebhookStatusSchema = t.UnionEnum(['finished', 'failed'], {
  title: 'BackgroundTaskOpWebhookStatus',
  description: 'An enumeration.',
  default: undefined,
})

export const BackgroundTaskOpWebhookTypeSchema = t.Literal('application.stats', {
  title: 'BackgroundTaskOpWebhookType',
  description: 'An enumeration.',
})

export const BackgroundTaskFinishedEventDataSchema = t.Object(
  {
    data: t.Object({}, { title: 'Data' }),
    status: BackgroundTaskOpWebhookStatusSchema,
    task: BackgroundTaskOpWebhookTypeSchema,
    taskId: t.String({ example: 'qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Taskid' }),
  },
  { title: 'BackgroundTaskFinishedEventData' },
)

export const BackgroundTaskFinishedEventSchema = t.Object(
  {
    data: BackgroundTaskFinishedEventDataSchema,
    type: t.Optional(
      t.Literal('background_task.finished', { title: 'Type', default: 'background_task.finished' }),
    ),
  },
  {
    example: {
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
    title: 'BackgroundTaskFinishedEvent',
    description: 'Sent when a background task finishes.',
  },
)

export const BackgroundTaskStatusSchema = t.UnionEnum(['running', 'finished', 'failed'], {
  title: 'BackgroundTaskStatus',
  description: 'An enumeration.',
  default: undefined,
})

export const BackgroundTaskTypeSchema = t.UnionEnum(
  ['endpoint.replay', 'endpoint.recover', 'application.stats'],
  { title: 'BackgroundTaskType', description: 'An enumeration.', default: undefined },
)

export const BackgroundTaskOutSchema = t.Object(
  {
    data: t.Object({}, { title: 'Data' }),
    id: t.String({ example: 'qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Id' }),
    status: BackgroundTaskStatusSchema,
    task: BackgroundTaskTypeSchema,
  },
  { title: 'BackgroundTaskOut' },
)

export const DashboardAccessOutSchema = t.Object(
  {
    token: t.String({ example: 'appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O', title: 'Token' }),
    url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 65536,
      example: 'https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl',
      title: 'Url',
    }),
  },
  { title: 'DashboardAccessOut' },
)

export const EndpointCreatedEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Appid' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
          title: 'Appuid',
          description: 'Optional unique identifier for the application',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Endpointid' }),
    endpointUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-endpoint-identifier',
          title: 'Endpointuid',
          description: 'Optional unique identifier for the endpoint',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'EndpointCreatedEventData' },
)

export const EndpointCreatedEventSchema = t.Object(
  {
    data: EndpointCreatedEventDataSchema,
    type: t.Optional(t.Literal('endpoint.created', { title: 'Type', default: 'endpoint.created' })),
  },
  {
    example: {
      data: {
        appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        appUid: 'unique-app-identifier',
        endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        endpointUid: 'unique-endpoint-identifier',
      },
      type: 'endpoint.created',
    },
    title: 'EndpointCreatedEvent',
    description: 'Sent when an endpoint is created.',
  },
)

export const EndpointDeletedEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Appid' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
          title: 'Appuid',
          description: 'Optional unique identifier for the application',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Endpointid' }),
    endpointUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-endpoint-identifier',
          title: 'Endpointuid',
          description: 'Optional unique identifier for the endpoint',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'EndpointDeletedEventData' },
)

export const EndpointDeletedEventSchema = t.Object(
  {
    data: EndpointDeletedEventDataSchema,
    type: t.Optional(t.Literal('endpoint.deleted', { title: 'Type', default: 'endpoint.deleted' })),
  },
  {
    example: {
      data: {
        appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        appUid: 'unique-app-identifier',
        endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        endpointUid: 'unique-endpoint-identifier',
      },
      type: 'endpoint.deleted',
    },
    title: 'EndpointDeletedEvent',
    description: 'Sent when an endpoint is deleted.',
  },
)

export const EndpointDisabledEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Appid' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
          title: 'Appuid',
          description: 'Optional unique identifier for the application',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Endpointid' }),
    endpointUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-endpoint-identifier',
          title: 'Endpointuid',
          description: 'Optional unique identifier for the endpoint',
        }),
        t.Null(),
      ]),
    ),
    failSince: t.Date({ title: 'Failsince' }),
  },
  { title: 'EndpointDisabledEventData' },
)

export const EndpointDisabledEventSchema = t.Object(
  {
    data: EndpointDisabledEventDataSchema,
    type: t.Optional(
      t.Literal('endpoint.disabled', { title: 'Type', default: 'endpoint.disabled' }),
    ),
  },
  {
    example: {
      data: {
        appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        appUid: 'unique-app-identifier',
        endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        endpointUid: 'unique-endpoint-identifier',
        failSince: '1970-01-01T00:00:00',
      },
      type: 'endpoint.disabled',
    },
    title: 'EndpointDisabledEvent',
    description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
  },
)

export const EndpointHeadersInSchema = t.Object(
  {
    headers: t.Record(t.String(), t.String(), {
      example: { 'X-Example': '123', 'X-Foobar': 'Bar' },
      title: 'Headers',
    }),
  },
  { title: 'EndpointHeadersIn' },
)

export const EndpointHeadersOutSchema = t.Object(
  {
    headers: t.Record(t.String(), t.String(), {
      example: { 'X-Example': '123', 'X-Foobar': 'Bar' },
      title: 'Headers',
    }),
    sensitive: t.Array(t.String({ example: 'X-Foobar' }), {
      uniqueItems: true,
      example: ['Authorization'],
      title: 'Sensitive',
    }),
  },
  {
    title: 'EndpointHeadersOut',
    description:
      'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
  },
)

export const EndpointHeadersPatchInSchema = t.Object(
  {
    headers: t.Record(t.String(), t.String(), {
      example: { 'X-Example': '123', 'X-Foobar': 'Bar' },
      title: 'Headers',
    }),
  },
  { title: 'EndpointHeadersPatchIn' },
)

export const EndpointInSchema = t.Object(
  {
    channels: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
          {
            minItems: 1,
            maxItems: 10,
            uniqueItems: true,
            example: ['project_123', 'group_2'],
            title: 'Channels',
            description: 'List of message channels this endpoint listens to (omit for all)',
          },
        ),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.String({ example: 'An example endpoint name', title: 'Description', default: '' }),
    ),
    disabled: t.Optional(t.Boolean({ example: false, title: 'Disabled', default: false })),
    filterTypes: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
          {
            minItems: 1,
            uniqueItems: true,
            example: ['user.signup', 'user.deleted'],
            title: 'Filtertypes',
          },
        ),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(
      t.Union([t.Record(t.String(), t.String(), { title: 'Metadata' }), t.Null()]),
    ),
    rateLimit: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 65535, example: 1000, title: 'Ratelimit' }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(
      t.Union([
        t.String({
          pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
          example: 'whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD',
          title: 'Secret',
          description:
            "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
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
          example: 'unique-endpoint-identifier',
          title: 'Uid',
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
      title: 'Url',
    }),
    version: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      example: 1,
      title: 'Version',
    }),
  },
  { title: 'EndpointIn' },
)

export const MessageStatusSchema = t.UnionEnum([0, 1, 2, 3], {
  title: 'MessageStatus',
  description:
    'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
  default: undefined,
})

export const EndpointMessageOutSchema = t.Object(
  {
    channels: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
          {
            minItems: 1,
            maxItems: 5,
            uniqueItems: true,
            example: ['project_123', 'group_2'],
            title: 'Channels',
            description: 'List of free-form identifiers that endpoints can filter by',
          },
        ),
        t.Null(),
      ]),
    ),
    eventId: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'evt_pNZKtWg8Azow',
          title: 'Eventid',
          description: 'Optional unique identifier for the message',
        }),
        t.Null(),
      ]),
    ),
    eventType: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      example: 'user.signup',
      title: 'Eventtype',
    }),
    id: t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Id' }),
    nextAttempt: t.Optional(t.Union([t.Date({ title: 'Nextattempt' }), t.Null()])),
    payload: t.Object(
      {},
      { example: { email: 'test@example.com', username: 'test_user' }, title: 'Payload' },
    ),
    status: MessageStatusSchema,
    timestamp: t.Date({ title: 'Timestamp' }),
  },
  { title: 'EndpointMessageOut' },
)

export const EndpointOutSchema = t.Object(
  {
    channels: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
          {
            minItems: 1,
            maxItems: 10,
            uniqueItems: true,
            example: ['project_123', 'group_2'],
            title: 'Channels',
            description: 'List of message channels this endpoint listens to (omit for all)',
          },
        ),
        t.Null(),
      ]),
    ),
    createdAt: t.Date({ title: 'Createdat' }),
    description: t.Optional(
      t.String({ example: 'An example endpoint name', title: 'Description', default: '' }),
    ),
    disabled: t.Optional(t.Boolean({ example: false, title: 'Disabled', default: false })),
    filterTypes: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
          {
            minItems: 1,
            uniqueItems: true,
            example: ['user.signup', 'user.deleted'],
            title: 'Filtertypes',
          },
        ),
        t.Null(),
      ]),
    ),
    id: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Id' }),
    metadata: t.Optional(
      t.Union([t.Record(t.String(), t.String(), { title: 'Metadata' }), t.Null()]),
    ),
    rateLimit: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 65535, example: 1000, title: 'Ratelimit' }),
        t.Null(),
      ]),
    ),
    uid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-endpoint-identifier',
          title: 'Uid',
          description: 'Optional unique identifier for the endpoint',
        }),
        t.Null(),
      ]),
    ),
    updatedAt: t.Date({ title: 'Updatedat' }),
    url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 65536,
      example: 'https://example.com/webhook/',
      title: 'Url',
    }),
    version: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      example: 1,
      title: 'Version',
    }),
  },
  { title: 'EndpointOut' },
)

export const EndpointSecretOutSchema = t.Object(
  {
    key: t.String({
      pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
      example: 'whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD',
      title: 'Key',
      description:
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    }),
  },
  { title: 'EndpointSecretOut' },
)

export const EndpointSecretRotateInSchema = t.Object(
  {
    key: t.Optional(
      t.Union([
        t.String({
          pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
          example: 'whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD',
          title: 'Key',
          description:
            "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'EndpointSecretRotateIn' },
)

export const EndpointStatsSchema = t.Object(
  {
    fail: t.Integer({ maximum: 9007199254740991, title: 'Fail' }),
    pending: t.Integer({ maximum: 9007199254740991, title: 'Pending' }),
    sending: t.Integer({ maximum: 9007199254740991, title: 'Sending' }),
    success: t.Integer({ maximum: 9007199254740991, title: 'Success' }),
  },
  { title: 'EndpointStats' },
)

export const EndpointTransformationInSchema = t.Object(
  {
    code: t.Optional(
      t.Union([t.String({ minLength: 10, maxLength: 51200, title: 'Code' }), t.Null()]),
    ),
    enabled: t.Optional(t.Boolean({ title: 'Enabled', default: false })),
  },
  { title: 'EndpointTransformationIn' },
)

export const EndpointTransformationOutSchema = t.Object(
  {
    code: t.Optional(
      t.Union([t.String({ minLength: 10, maxLength: 51200, title: 'Code' }), t.Null()]),
    ),
    enabled: t.Optional(t.Boolean({ title: 'Enabled', default: false })),
  },
  { title: 'EndpointTransformationOut' },
)

export const EndpointUpdateSchema = t.Object(
  {
    channels: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
          {
            minItems: 1,
            maxItems: 10,
            uniqueItems: true,
            example: ['project_123', 'group_2'],
            title: 'Channels',
            description: 'List of message channels this endpoint listens to (omit for all)',
          },
        ),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.String({ example: 'An example endpoint name', title: 'Description', default: '' }),
    ),
    disabled: t.Optional(t.Boolean({ example: false, title: 'Disabled', default: false })),
    filterTypes: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
          {
            minItems: 1,
            uniqueItems: true,
            example: ['user.signup', 'user.deleted'],
            title: 'Filtertypes',
          },
        ),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(
      t.Union([t.Record(t.String(), t.String(), { title: 'Metadata' }), t.Null()]),
    ),
    rateLimit: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 65535, example: 1000, title: 'Ratelimit' }),
        t.Null(),
      ]),
    ),
    uid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-endpoint-identifier',
          title: 'Uid',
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
      title: 'Url',
    }),
    version: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      example: 1,
      title: 'Version',
    }),
  },
  { title: 'EndpointUpdate' },
)

export const EndpointUpdatedEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Appid' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
          title: 'Appuid',
          description: 'Optional unique identifier for the application',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Endpointid' }),
    endpointUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-endpoint-identifier',
          title: 'Endpointuid',
          description: 'Optional unique identifier for the endpoint',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'EndpointUpdatedEventData' },
)

export const EndpointUpdatedEventSchema = t.Object(
  {
    data: EndpointUpdatedEventDataSchema,
    type: t.Optional(t.Literal('endpoint.updated', { title: 'Type', default: 'endpoint.updated' })),
  },
  {
    example: {
      data: {
        appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        appUid: 'unique-app-identifier',
        endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        endpointUid: 'unique-endpoint-identifier',
      },
      type: 'endpoint.updated',
    },
    title: 'EndpointUpdatedEvent',
    description: 'Sent when an endpoint is updated.',
  },
)

export const EventTypeInSchema = t.Object(
  {
    archived: t.Optional(t.Boolean({ example: false, title: 'Archived', default: false })),
    description: t.String({ example: 'A user has signed up', title: 'Description' }),
    featureFlag: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 256,
          example: 'cool-new-feature',
          title: 'Featureflag',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      example: 'user.signup',
      title: 'Name',
    }),
    schemas: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Object(
            {},
            {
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
            },
          ),
          {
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
            title: 'Schemas',
            description: 'The schema for the event type for a specific version as a JSON schema.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { title: 'EventTypeIn' },
)

export const EventTypeOutSchema = t.Object(
  {
    archived: t.Optional(t.Boolean({ example: false, title: 'Archived', default: false })),
    createdAt: t.Date({ title: 'Createdat' }),
    description: t.String({ example: 'A user has signed up', title: 'Description' }),
    featureFlag: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 256,
          example: 'cool-new-feature',
          title: 'Featureflag',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      example: 'user.signup',
      title: 'Name',
    }),
    schemas: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Object(
            {},
            {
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
            },
          ),
          {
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
            title: 'Schemas',
            description: 'The schema for the event type for a specific version as a JSON schema.',
          },
        ),
        t.Null(),
      ]),
    ),
    updatedAt: t.Date({ title: 'Updatedat' }),
  },
  { title: 'EventTypeOut' },
)

export const EventTypeUpdateSchema = t.Object(
  {
    archived: t.Optional(t.Boolean({ example: false, title: 'Archived', default: false })),
    description: t.String({ example: 'A user has signed up', title: 'Description' }),
    featureFlag: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 256,
          example: 'cool-new-feature',
          title: 'Featureflag',
        }),
        t.Null(),
      ]),
    ),
    schemas: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Object(
            {},
            {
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
            },
          ),
          {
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
            title: 'Schemas',
            description: 'The schema for the event type for a specific version as a JSON schema.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { title: 'EventTypeUpdate' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.String(), { title: 'Location' }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const HttpErrorOutSchema = t.Object(
  { code: t.String({ title: 'Code' }), detail: t.String({ title: 'Detail' }) },
  { title: 'HttpError' },
)

export const IntegrationInSchema = t.Object(
  { name: t.String({ example: 'Example Integration', title: 'Name' }) },
  { title: 'IntegrationIn' },
)

export const IntegrationKeyOutSchema = t.Object(
  { key: t.String({ example: 'integsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O', title: 'Key' }) },
  { title: 'IntegrationKeyOut' },
)

export const IntegrationOutSchema = t.Object(
  {
    createdAt: t.Date({ title: 'Createdat' }),
    id: t.String({ example: 'integ_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Id' }),
    name: t.String({ example: 'Example Integration', title: 'Name' }),
    updatedAt: t.Date({ title: 'Updatedat' }),
  },
  { title: 'IntegrationOut' },
)

export const IntegrationUpdateSchema = t.Object(
  { name: t.String({ example: 'Example Integration', title: 'Name' }) },
  { title: 'IntegrationUpdate' },
)

export const ListResponseApplicationOutSchema = t.Object(
  {
    data: t.Array(ApplicationOutSchema, { title: 'Data' }),
    done: t.Boolean({ title: 'Done' }),
    iterator: t.Optional(t.Union([t.String({ example: 'iterator', title: 'Iterator' }), t.Null()])),
    prevIterator: t.Optional(
      t.Union([t.String({ example: '-iterator', title: 'Previterator' }), t.Null()]),
    ),
  },
  { title: 'ListResponse[ApplicationOut]' },
)

export const ListResponseBackgroundTaskOutSchema = t.Object(
  {
    data: t.Array(BackgroundTaskOutSchema, { title: 'Data' }),
    done: t.Boolean({ title: 'Done' }),
    iterator: t.Optional(t.Union([t.String({ example: 'iterator', title: 'Iterator' }), t.Null()])),
    prevIterator: t.Optional(
      t.Union([t.String({ example: '-iterator', title: 'Previterator' }), t.Null()]),
    ),
  },
  { title: 'ListResponse[BackgroundTaskOut]' },
)

export const ListResponseEndpointMessageOutSchema = t.Object(
  {
    data: t.Array(EndpointMessageOutSchema, { title: 'Data' }),
    done: t.Boolean({ title: 'Done' }),
    iterator: t.Optional(t.Union([t.String({ example: 'iterator', title: 'Iterator' }), t.Null()])),
    prevIterator: t.Optional(
      t.Union([t.String({ example: '-iterator', title: 'Previterator' }), t.Null()]),
    ),
  },
  { title: 'ListResponse[EndpointMessageOut]' },
)

export const ListResponseEndpointOutSchema = t.Object(
  {
    data: t.Array(EndpointOutSchema, { title: 'Data' }),
    done: t.Boolean({ title: 'Done' }),
    iterator: t.Optional(t.Union([t.String({ example: 'iterator', title: 'Iterator' }), t.Null()])),
    prevIterator: t.Optional(
      t.Union([t.String({ example: '-iterator', title: 'Previterator' }), t.Null()]),
    ),
  },
  { title: 'ListResponse[EndpointOut]' },
)

export const ListResponseEventTypeOutSchema = t.Object(
  {
    data: t.Array(EventTypeOutSchema, { title: 'Data' }),
    done: t.Boolean({ title: 'Done' }),
    iterator: t.Optional(t.Union([t.String({ example: 'iterator', title: 'Iterator' }), t.Null()])),
    prevIterator: t.Optional(
      t.Union([t.String({ example: '-iterator', title: 'Previterator' }), t.Null()]),
    ),
  },
  { title: 'ListResponse[EventTypeOut]' },
)

export const ListResponseIntegrationOutSchema = t.Object(
  {
    data: t.Array(IntegrationOutSchema, { title: 'Data' }),
    done: t.Boolean({ title: 'Done' }),
    iterator: t.Optional(t.Union([t.String({ example: 'iterator', title: 'Iterator' }), t.Null()])),
  },
  { title: 'ListResponse[IntegrationOut]' },
)

export const MessageAttemptTriggerTypeSchema = t.UnionEnum([0, 1], {
  title: 'MessageAttemptTriggerType',
  description: 'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1',
  default: undefined,
})

export const MessageAttemptEndpointOutSchema = t.Object(
  {
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Endpointid' }),
    id: t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Id' }),
    msgId: t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Msgid' }),
    response: t.String({ example: '{}', title: 'Response' }),
    responseStatusCode: t.Integer({
      maximum: 9007199254740991,
      example: 200,
      title: 'Responsestatuscode',
    }),
    status: MessageStatusSchema,
    timestamp: t.Date({ title: 'Timestamp' }),
    triggerType: MessageAttemptTriggerTypeSchema,
    url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 65536,
      example: 'https://example.com/webhook/',
      title: 'Url',
    }),
  },
  { title: 'MessageAttemptEndpointOut' },
)

export const ListResponseMessageAttemptEndpointOutSchema = t.Object(
  {
    data: t.Array(MessageAttemptEndpointOutSchema, { title: 'Data' }),
    done: t.Boolean({ title: 'Done' }),
    iterator: t.Optional(t.Union([t.String({ example: 'iterator', title: 'Iterator' }), t.Null()])),
    prevIterator: t.Optional(
      t.Union([t.String({ example: '-iterator', title: 'Previterator' }), t.Null()]),
    ),
  },
  { title: 'ListResponse[MessageAttemptEndpointOut]' },
)

export const MessageAttemptOutSchema = t.Object(
  {
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Endpointid' }),
    id: t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Id' }),
    msgId: t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Msgid' }),
    response: t.String({ example: '{}', title: 'Response' }),
    responseStatusCode: t.Integer({
      maximum: 9007199254740991,
      example: 200,
      title: 'Responsestatuscode',
    }),
    status: MessageStatusSchema,
    timestamp: t.Date({ title: 'Timestamp' }),
    triggerType: MessageAttemptTriggerTypeSchema,
    url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 65536,
      example: 'https://example.com/webhook/',
      title: 'Url',
    }),
  },
  { title: 'MessageAttemptOut' },
)

export const ListResponseMessageAttemptOutSchema = t.Object(
  {
    data: t.Array(MessageAttemptOutSchema, { title: 'Data' }),
    done: t.Boolean({ title: 'Done' }),
    iterator: t.Optional(t.Union([t.String({ example: 'iterator', title: 'Iterator' }), t.Null()])),
    prevIterator: t.Optional(
      t.Union([t.String({ example: '-iterator', title: 'Previterator' }), t.Null()]),
    ),
  },
  { title: 'ListResponse[MessageAttemptOut]' },
)

export const MessageEndpointOutSchema = t.Object(
  {
    channels: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
          {
            minItems: 1,
            maxItems: 10,
            uniqueItems: true,
            example: ['project_123', 'group_2'],
            title: 'Channels',
            description: 'List of message channels this endpoint listens to (omit for all)',
          },
        ),
        t.Null(),
      ]),
    ),
    createdAt: t.Date({ title: 'Createdat' }),
    description: t.Optional(
      t.String({ example: 'An example endpoint name', title: 'Description', default: '' }),
    ),
    disabled: t.Optional(t.Boolean({ example: false, title: 'Disabled', default: false })),
    filterTypes: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
          {
            minItems: 1,
            uniqueItems: true,
            example: ['user.signup', 'user.deleted'],
            title: 'Filtertypes',
          },
        ),
        t.Null(),
      ]),
    ),
    id: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Id' }),
    metadata: t.Optional(
      t.Union([t.Record(t.String(), t.String(), { title: 'Metadata' }), t.Null()]),
    ),
    nextAttempt: t.Optional(t.Union([t.Date({ title: 'Nextattempt' }), t.Null()])),
    rateLimit: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 65535, example: 1000, title: 'Ratelimit' }),
        t.Null(),
      ]),
    ),
    status: MessageStatusSchema,
    uid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-endpoint-identifier',
          title: 'Uid',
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
      title: 'Url',
    }),
    version: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      example: 1,
      title: 'Version',
    }),
  },
  { title: 'MessageEndpointOut' },
)

export const ListResponseMessageEndpointOutSchema = t.Object(
  {
    data: t.Array(MessageEndpointOutSchema, { title: 'Data' }),
    done: t.Boolean({ title: 'Done' }),
    iterator: t.Optional(t.Union([t.String({ example: 'iterator', title: 'Iterator' }), t.Null()])),
  },
  { title: 'ListResponse[MessageEndpointOut]' },
)

export const MessageOutSchema = t.Object(
  {
    channels: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
          {
            minItems: 1,
            maxItems: 5,
            uniqueItems: true,
            example: ['project_123', 'group_2'],
            title: 'Channels',
            description: 'List of free-form identifiers that endpoints can filter by',
          },
        ),
        t.Null(),
      ]),
    ),
    eventId: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'evt_pNZKtWg8Azow',
          title: 'Eventid',
          description: 'Optional unique identifier for the message',
        }),
        t.Null(),
      ]),
    ),
    eventType: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      example: 'user.signup',
      title: 'Eventtype',
    }),
    id: t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Id' }),
    payload: t.Object(
      {},
      { example: { email: 'test@example.com', username: 'test_user' }, title: 'Payload' },
    ),
    timestamp: t.Date({ title: 'Timestamp' }),
  },
  { title: 'MessageOut' },
)

export const ListResponseMessageOutSchema = t.Object(
  {
    data: t.Array(MessageOutSchema, { title: 'Data' }),
    done: t.Boolean({ title: 'Done' }),
    iterator: t.Optional(t.Union([t.String({ example: 'iterator', title: 'Iterator' }), t.Null()])),
    prevIterator: t.Optional(
      t.Union([t.String({ example: '-iterator', title: 'Previterator' }), t.Null()]),
    ),
  },
  { title: 'ListResponse[MessageOut]' },
)

export const MessageAttemptFailedDataSchema = t.Object(
  {
    id: t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Id' }),
    responseStatusCode: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      title: 'Responsestatuscode',
    }),
    timestamp: t.Date({ title: 'Timestamp' }),
  },
  { title: 'MessageAttemptFailedData' },
)

export const MessageAttemptExhaustedEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Appid' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
          title: 'Appuid',
          description: 'Optional unique identifier for the application',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Endpointid' }),
    lastAttempt: MessageAttemptFailedDataSchema,
    msgEventId: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'evt_pNZKtWg8Azow',
          title: 'Msgeventid',
          description: 'Optional unique identifier for the message',
        }),
        t.Null(),
      ]),
    ),
    msgId: t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Msgid' }),
  },
  { title: 'MessageAttemptExhaustedEventData' },
)

export const MessageAttemptExhaustedEventSchema = t.Object(
  {
    data: MessageAttemptExhaustedEventDataSchema,
    type: t.Optional(
      t.Literal('message.attempt.exhausted', {
        title: 'Type',
        default: 'message.attempt.exhausted',
      }),
    ),
  },
  {
    example: {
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
    title: 'MessageAttemptExhaustedEvent',
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
  },
)

export const MessageAttemptFailingEventDataSchema = t.Object(
  {
    appId: t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Appid' }),
    appUid: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-app-identifier',
          title: 'Appuid',
          description: 'Optional unique identifier for the application',
        }),
        t.Null(),
      ]),
    ),
    endpointId: t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Endpointid' }),
    lastAttempt: MessageAttemptFailedDataSchema,
    msgEventId: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'evt_pNZKtWg8Azow',
          title: 'Msgeventid',
          description: 'Optional unique identifier for the message',
        }),
        t.Null(),
      ]),
    ),
    msgId: t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Msgid' }),
  },
  { title: 'MessageAttemptFailingEventData' },
)

export const MessageAttemptFailingEventSchema = t.Object(
  {
    data: MessageAttemptFailingEventDataSchema,
    type: t.Optional(
      t.Literal('message.attempt.failing', { title: 'Type', default: 'message.attempt.failing' }),
    ),
  },
  {
    example: {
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
    title: 'MessageAttemptFailingEvent',
    description:
      "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
  },
)

export const MessageInSchema = t.Object(
  {
    application: t.Optional(ApplicationInSchema),
    channels: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 128, example: 'project_1337' }),
          {
            minItems: 1,
            maxItems: 5,
            uniqueItems: true,
            example: ['project_123', 'group_2'],
            title: 'Channels',
            description: 'List of free-form identifiers that endpoints can filter by',
          },
        ),
        t.Null(),
      ]),
    ),
    eventId: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'evt_pNZKtWg8Azow',
          title: 'Eventid',
          description: 'Optional unique identifier for the message',
        }),
        t.Null(),
      ]),
    ),
    eventType: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      example: 'user.signup',
      title: 'Eventtype',
    }),
    payload: t.Object(
      {},
      { example: { email: 'test@example.com', username: 'test_user' }, title: 'Payload' },
    ),
    payloadRetentionPeriod: t.Optional(
      t.Integer({
        minimum: 5,
        maximum: 90,
        example: 90,
        title: 'Payloadretentionperiod',
        description: 'The retention period for the payload (in days).',
        default: 90,
      }),
    ),
  },
  { title: 'MessageIn' },
)

export const OrderingSchema = t.UnionEnum(['ascending', 'descending'], {
  title: 'Ordering',
  description: 'Defines the ordering in a listing of results.',
  default: undefined,
})

export const RecoverInSchema = t.Object(
  {
    since: t.Date({ title: 'Since' }),
    until: t.Optional(t.Union([t.Date({ title: 'Until' }), t.Null()])),
  },
  { title: 'RecoverIn' },
)

export const RecoverOutSchema = t.Object(
  {
    id: t.String({ example: 'qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Id' }),
    status: BackgroundTaskStatusSchema,
    task: t.Optional(t.Literal('endpoint.recover', { title: 'Task', default: 'endpoint.recover' })),
  },
  { title: 'RecoverOut' },
)

export const ReplayInSchema = t.Object(
  {
    since: t.Date({ title: 'Since' }),
    until: t.Optional(t.Union([t.Date({ title: 'Until' }), t.Null()])),
  },
  { title: 'ReplayIn' },
)

export const ReplayOutSchema = t.Object(
  {
    id: t.String({ example: 'qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Id' }),
    status: BackgroundTaskStatusSchema,
    task: t.Optional(t.Literal('endpoint.replay', { title: 'Task', default: 'endpoint.replay' })),
  },
  { title: 'ReplayOut' },
)

export const StatusCodeClassSchema = t.UnionEnum([0, 100, 200, 300, 400, 500], {
  title: 'StatusCodeClass',
  description:
    'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
  default: undefined,
})

export const WebhookTypesSchema = t.Object(
  {
    a: EndpointDisabledEventSchema,
    a1: MessageAttemptFailingEventSchema,
    a2: BackgroundTaskFinishedEventSchema,
    b: EndpointCreatedEventSchema,
    c: EndpointUpdatedEventSchema,
    d: EndpointDeletedEventSchema,
    e: MessageAttemptExhaustedEventSchema,
  },
  { title: 'WebhookTypes', description: 'All of the webhook types that we support' },
)
