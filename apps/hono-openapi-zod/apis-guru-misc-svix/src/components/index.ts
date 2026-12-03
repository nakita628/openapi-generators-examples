import * as z from 'zod'

export const AppPortalAccessInSchema = z
  .object({
    featureFlags: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['cool-new-feature'] }),
      )
      .refine((val) => new Set(val).size === val.length)
      .default([])
      .meta({ examples: [[]] })
      .exactOptional(),
  })
  .meta({ ref: 'AppPortalAccessIn' })

export type AppPortalAccessIn = z.infer<typeof AppPortalAccessInSchema>

export const AppPortalAccessOutSchema = z
  .object({
    token: z.string().meta({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
    url: z
      .url()
      .min(1)
      .max(65536)
      .meta({ examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'] }),
  })
  .meta({ ref: 'AppPortalAccessOut' })

export type AppPortalAccessOut = z.infer<typeof AppPortalAccessOutSchema>

export const ApplicationInSchema = z
  .object({
    metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
    name: z.string().meta({ examples: ['My first application'] }),
    rateLimit: z
      .int()
      .positive()
      .nullable()
      .meta({ examples: [1000] })
      .exactOptional(),
    uid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ApplicationIn' })

export type ApplicationIn = z.infer<typeof ApplicationInSchema>

export const ApplicationOutSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }),
    id: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
    name: z.string().meta({ examples: ['My first application'] }),
    rateLimit: z
      .int()
      .positive()
      .nullable()
      .meta({ examples: [1000] })
      .exactOptional(),
    uid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      })
      .exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'ApplicationOut' })

export type ApplicationOut = z.infer<typeof ApplicationOutSchema>

export const ApplicationTokenExpireInSchema = z
  .object({
    expiry: z
      .int()
      .min(0)
      .max(259200)
      .nullable()
      .meta({ description: 'How many seconds until the old key is expired.', examples: [60] })
      .exactOptional(),
  })
  .meta({ ref: 'ApplicationTokenExpireIn' })

export type ApplicationTokenExpireIn = z.infer<typeof ApplicationTokenExpireInSchema>

export const BackgroundTaskOpWebhookStatusSchema = z
  .enum(['finished', 'failed'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'BackgroundTaskOpWebhookStatus' })

export type BackgroundTaskOpWebhookStatus = z.infer<typeof BackgroundTaskOpWebhookStatusSchema>

export const BackgroundTaskOpWebhookTypeSchema = z
  .literal('application.stats')
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'BackgroundTaskOpWebhookType' })

export type BackgroundTaskOpWebhookType = z.infer<typeof BackgroundTaskOpWebhookTypeSchema>

export const BackgroundTaskFinishedEventDataSchema = z
  .object({
    data: z.object({}),
    status: BackgroundTaskOpWebhookStatusSchema,
    task: BackgroundTaskOpWebhookTypeSchema,
    taskId: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  })
  .meta({ ref: 'BackgroundTaskFinishedEventData' })

export type BackgroundTaskFinishedEventData = z.infer<typeof BackgroundTaskFinishedEventDataSchema>

export const BackgroundTaskFinishedEventSchema = z
  .object({
    data: BackgroundTaskFinishedEventDataSchema,
    type: z.literal('background_task.finished').default('background_task.finished').exactOptional(),
  })
  .meta({
    description: 'Sent when a background task finishes.',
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
  })
  .meta({ ref: 'BackgroundTaskFinishedEvent' })

export type BackgroundTaskFinishedEvent = z.infer<typeof BackgroundTaskFinishedEventSchema>

export const BackgroundTaskStatusSchema = z
  .enum(['running', 'finished', 'failed'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'BackgroundTaskStatus' })

export type BackgroundTaskStatus = z.infer<typeof BackgroundTaskStatusSchema>

export const BackgroundTaskTypeSchema = z
  .enum(['endpoint.replay', 'endpoint.recover', 'application.stats'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'BackgroundTaskType' })

export type BackgroundTaskType = z.infer<typeof BackgroundTaskTypeSchema>

export const BackgroundTaskOutSchema = z
  .object({
    data: z.object({}),
    id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    status: BackgroundTaskStatusSchema,
    task: BackgroundTaskTypeSchema,
  })
  .meta({ ref: 'BackgroundTaskOut' })

export type BackgroundTaskOut = z.infer<typeof BackgroundTaskOutSchema>

export const DashboardAccessOutSchema = z
  .object({
    token: z.string().meta({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
    url: z
      .url()
      .min(1)
      .max(65536)
      .meta({ examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'] }),
  })
  .meta({ ref: 'DashboardAccessOut' })

export type DashboardAccessOut = z.infer<typeof DashboardAccessOutSchema>

export const EndpointCreatedEventDataSchema = z
  .object({
    appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    endpointUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'EndpointCreatedEventData' })

export type EndpointCreatedEventData = z.infer<typeof EndpointCreatedEventDataSchema>

export const EndpointCreatedEventSchema = z
  .object({
    data: EndpointCreatedEventDataSchema,
    type: z.literal('endpoint.created').default('endpoint.created').exactOptional(),
  })
  .meta({
    description: 'Sent when an endpoint is created.',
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
  })
  .meta({ ref: 'EndpointCreatedEvent' })

export type EndpointCreatedEvent = z.infer<typeof EndpointCreatedEventSchema>

export const EndpointDeletedEventDataSchema = z
  .object({
    appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    endpointUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'EndpointDeletedEventData' })

export type EndpointDeletedEventData = z.infer<typeof EndpointDeletedEventDataSchema>

export const EndpointDeletedEventSchema = z
  .object({
    data: EndpointDeletedEventDataSchema,
    type: z.literal('endpoint.deleted').default('endpoint.deleted').exactOptional(),
  })
  .meta({
    description: 'Sent when an endpoint is deleted.',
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
  })
  .meta({ ref: 'EndpointDeletedEvent' })

export type EndpointDeletedEvent = z.infer<typeof EndpointDeletedEventSchema>

export const EndpointDisabledEventDataSchema = z
  .object({
    appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    endpointUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      })
      .exactOptional(),
    failSince: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'EndpointDisabledEventData' })

export type EndpointDisabledEventData = z.infer<typeof EndpointDisabledEventDataSchema>

export const EndpointDisabledEventSchema = z
  .object({
    data: EndpointDisabledEventDataSchema,
    type: z.literal('endpoint.disabled').default('endpoint.disabled').exactOptional(),
  })
  .meta({
    description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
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
  })
  .meta({ ref: 'EndpointDisabledEvent' })

export type EndpointDisabledEvent = z.infer<typeof EndpointDisabledEventSchema>

export const EndpointHeadersInSchema = z
  .object({
    headers: z
      .record(z.string(), z.string())
      .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
  })
  .meta({ ref: 'EndpointHeadersIn' })

export type EndpointHeadersIn = z.infer<typeof EndpointHeadersInSchema>

export const EndpointHeadersOutSchema = z
  .object({
    headers: z
      .record(z.string(), z.string())
      .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
    sensitive: z
      .array(z.string().meta({ examples: ['X-Foobar'] }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ examples: [['Authorization']] }),
  })
  .meta({
    description:
      'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
  })
  .meta({ ref: 'EndpointHeadersOut' })

export type EndpointHeadersOut = z.infer<typeof EndpointHeadersOutSchema>

export const EndpointHeadersPatchInSchema = z
  .object({
    headers: z
      .record(z.string(), z.string())
      .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
  })
  .meta({ ref: 'EndpointHeadersPatchIn' })

export type EndpointHeadersPatchIn = z.infer<typeof EndpointHeadersPatchInSchema>

export const EndpointInSchema = z
  .object({
    channels: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .meta({ examples: ['project_1337'] }),
      )
      .min(1)
      .max(10)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({
        description: 'List of message channels this endpoint listens to (omit for all)',
        examples: [['project_123', 'group_2']],
      })
      .exactOptional(),
    description: z
      .string()
      .default('')
      .meta({ examples: ['An example endpoint name'] })
      .exactOptional(),
    disabled: z
      .boolean()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
    filterTypes: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({ examples: [['user.signup', 'user.deleted']] })
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
    rateLimit: z
      .int()
      .min(1)
      .max(65535)
      .nullable()
      .meta({ examples: [1000] })
      .exactOptional(),
    secret: z
      .string()
      .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
      .nullable()
      .meta({
        description:
          "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
        examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
      })
      .exactOptional(),
    uid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      })
      .exactOptional(),
    url: z
      .url()
      .min(1)
      .max(65536)
      .meta({ examples: ['https://example.com/webhook/'] }),
    version: z
      .int()
      .positive()
      .meta({ examples: [1] }),
  })
  .meta({ ref: 'EndpointIn' })

export type EndpointIn = z.infer<typeof EndpointInSchema>

export const MessageStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
  })
  .meta({ ref: 'MessageStatus' })

export type MessageStatus = z.infer<typeof MessageStatusSchema>

export const EndpointMessageOutSchema = z
  .object({
    channels: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .meta({ examples: ['project_1337'] }),
      )
      .min(1)
      .max(5)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({
        description: 'List of free-form identifiers that endpoints can filter by',
        examples: [['project_123', 'group_2']],
      })
      .exactOptional(),
    eventId: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the message',
        examples: ['evt_pNZKtWg8Azow'],
      })
      .exactOptional(),
    eventType: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
    id: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    nextAttempt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    payload: z
      .object({})
      .meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
    status: MessageStatusSchema,
    timestamp: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'EndpointMessageOut' })

export type EndpointMessageOut = z.infer<typeof EndpointMessageOutSchema>

export const EndpointOutSchema = z
  .object({
    channels: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .meta({ examples: ['project_1337'] }),
      )
      .min(1)
      .max(10)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({
        description: 'List of message channels this endpoint listens to (omit for all)',
        examples: [['project_123', 'group_2']],
      })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }),
    description: z
      .string()
      .default('')
      .meta({ examples: ['An example endpoint name'] })
      .exactOptional(),
    disabled: z
      .boolean()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
    filterTypes: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({ examples: [['user.signup', 'user.deleted']] })
      .exactOptional(),
    id: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
    rateLimit: z
      .int()
      .min(1)
      .max(65535)
      .nullable()
      .meta({ examples: [1000] })
      .exactOptional(),
    uid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      })
      .exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }),
    url: z
      .url()
      .min(1)
      .max(65536)
      .meta({ examples: ['https://example.com/webhook/'] }),
    version: z
      .int()
      .positive()
      .meta({ examples: [1] }),
  })
  .meta({ ref: 'EndpointOut' })

export type EndpointOut = z.infer<typeof EndpointOutSchema>

export const EndpointSecretOutSchema = z
  .object({
    key: z
      .string()
      .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
      .meta({
        description:
          "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
        examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
      }),
  })
  .meta({ ref: 'EndpointSecretOut' })

export type EndpointSecretOut = z.infer<typeof EndpointSecretOutSchema>

export const EndpointSecretRotateInSchema = z
  .object({
    key: z
      .string()
      .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
      .nullable()
      .meta({
        description:
          "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
        examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'EndpointSecretRotateIn' })

export type EndpointSecretRotateIn = z.infer<typeof EndpointSecretRotateInSchema>

export const EndpointStatsSchema = z
  .object({ fail: z.int(), pending: z.int(), sending: z.int(), success: z.int() })
  .meta({ ref: 'EndpointStats' })

export type EndpointStats = z.infer<typeof EndpointStatsSchema>

export const EndpointTransformationInSchema = z
  .object({
    code: z.string().min(10).max(51200).nullable().exactOptional(),
    enabled: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'EndpointTransformationIn' })

export type EndpointTransformationIn = z.infer<typeof EndpointTransformationInSchema>

export const EndpointTransformationOutSchema = z
  .object({
    code: z.string().min(10).max(51200).nullable().exactOptional(),
    enabled: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'EndpointTransformationOut' })

export type EndpointTransformationOut = z.infer<typeof EndpointTransformationOutSchema>

export const EndpointUpdateSchema = z
  .object({
    channels: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .meta({ examples: ['project_1337'] }),
      )
      .min(1)
      .max(10)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({
        description: 'List of message channels this endpoint listens to (omit for all)',
        examples: [['project_123', 'group_2']],
      })
      .exactOptional(),
    description: z
      .string()
      .default('')
      .meta({ examples: ['An example endpoint name'] })
      .exactOptional(),
    disabled: z
      .boolean()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
    filterTypes: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({ examples: [['user.signup', 'user.deleted']] })
      .exactOptional(),
    metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
    rateLimit: z
      .int()
      .min(1)
      .max(65535)
      .nullable()
      .meta({ examples: [1000] })
      .exactOptional(),
    uid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      })
      .exactOptional(),
    url: z
      .url()
      .min(1)
      .max(65536)
      .meta({ examples: ['https://example.com/webhook/'] }),
    version: z
      .int()
      .positive()
      .meta({ examples: [1] }),
  })
  .meta({ ref: 'EndpointUpdate' })

export type EndpointUpdate = z.infer<typeof EndpointUpdateSchema>

export const EndpointUpdatedEventDataSchema = z
  .object({
    appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    endpointUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'EndpointUpdatedEventData' })

export type EndpointUpdatedEventData = z.infer<typeof EndpointUpdatedEventDataSchema>

export const EndpointUpdatedEventSchema = z
  .object({
    data: EndpointUpdatedEventDataSchema,
    type: z.literal('endpoint.updated').default('endpoint.updated').exactOptional(),
  })
  .meta({
    description: 'Sent when an endpoint is updated.',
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
  })
  .meta({ ref: 'EndpointUpdatedEvent' })

export type EndpointUpdatedEvent = z.infer<typeof EndpointUpdatedEventSchema>

export const EventTypeInSchema = z
  .object({
    archived: z
      .boolean()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
    description: z.string().meta({ examples: ['A user has signed up'] }),
    featureFlag: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .nullable()
      .meta({ examples: ['cool-new-feature'] })
      .exactOptional(),
    name: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
    schemas: z
      .record(
        z.string(),
        z
          .object({})
          .meta({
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
      )
      .nullable()
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ ref: 'EventTypeIn' })

export type EventTypeIn = z.infer<typeof EventTypeInSchema>

export const EventTypeOutSchema = z
  .object({
    archived: z
      .boolean()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }),
    description: z.string().meta({ examples: ['A user has signed up'] }),
    featureFlag: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .nullable()
      .meta({ examples: ['cool-new-feature'] })
      .exactOptional(),
    name: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
    schemas: z
      .record(
        z.string(),
        z
          .object({})
          .meta({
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
      )
      .nullable()
      .meta({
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
      })
      .exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'EventTypeOut' })

export type EventTypeOut = z.infer<typeof EventTypeOutSchema>

export const EventTypeUpdateSchema = z
  .object({
    archived: z
      .boolean()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
    description: z.string().meta({ examples: ['A user has signed up'] }),
    featureFlag: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .nullable()
      .meta({ examples: ['cool-new-feature'] })
      .exactOptional(),
    schemas: z
      .record(
        z.string(),
        z
          .object({})
          .meta({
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
      )
      .nullable()
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ ref: 'EventTypeUpdate' })

export type EventTypeUpdate = z.infer<typeof EventTypeUpdateSchema>

export const ValidationErrorSchema = z
  .object({ loc: z.array(z.string()), msg: z.string(), type: z.string() })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z
  .object({ detail: z.array(ValidationErrorSchema).exactOptional() })
  .meta({ ref: 'HTTPValidationError' })

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const HttpErrorOutSchema = z
  .object({ code: z.string(), detail: z.string() })
  .meta({ ref: 'HttpErrorOut' })

export type HttpErrorOut = z.infer<typeof HttpErrorOutSchema>

export const IntegrationInSchema = z
  .object({ name: z.string().meta({ examples: ['Example Integration'] }) })
  .meta({ ref: 'IntegrationIn' })

export type IntegrationIn = z.infer<typeof IntegrationInSchema>

export const IntegrationKeyOutSchema = z
  .object({ key: z.string().meta({ examples: ['integsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }) })
  .meta({ ref: 'IntegrationKeyOut' })

export type IntegrationKeyOut = z.infer<typeof IntegrationKeyOutSchema>

export const IntegrationOutSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }),
    id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    name: z.string().meta({ examples: ['Example Integration'] }),
    updatedAt: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'IntegrationOut' })

export type IntegrationOut = z.infer<typeof IntegrationOutSchema>

export const IntegrationUpdateSchema = z
  .object({ name: z.string().meta({ examples: ['Example Integration'] }) })
  .meta({ ref: 'IntegrationUpdate' })

export type IntegrationUpdate = z.infer<typeof IntegrationUpdateSchema>

export const ListResponseApplicationOutSchema = z
  .object({
    data: z.array(ApplicationOutSchema),
    done: z.boolean(),
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['iterator'] })
      .exactOptional(),
    prevIterator: z
      .string()
      .nullable()
      .meta({ examples: ['-iterator'] })
      .exactOptional(),
  })
  .meta({ ref: 'ListResponse_ApplicationOut_' })

export type ListResponseApplicationOut = z.infer<typeof ListResponseApplicationOutSchema>

export const ListResponseBackgroundTaskOutSchema = z
  .object({
    data: z.array(BackgroundTaskOutSchema),
    done: z.boolean(),
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['iterator'] })
      .exactOptional(),
    prevIterator: z
      .string()
      .nullable()
      .meta({ examples: ['-iterator'] })
      .exactOptional(),
  })
  .meta({ ref: 'ListResponse_BackgroundTaskOut_' })

export type ListResponseBackgroundTaskOut = z.infer<typeof ListResponseBackgroundTaskOutSchema>

export const ListResponseEndpointMessageOutSchema = z
  .object({
    data: z.array(EndpointMessageOutSchema),
    done: z.boolean(),
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['iterator'] })
      .exactOptional(),
    prevIterator: z
      .string()
      .nullable()
      .meta({ examples: ['-iterator'] })
      .exactOptional(),
  })
  .meta({ ref: 'ListResponse_EndpointMessageOut_' })

export type ListResponseEndpointMessageOut = z.infer<typeof ListResponseEndpointMessageOutSchema>

export const ListResponseEndpointOutSchema = z
  .object({
    data: z.array(EndpointOutSchema),
    done: z.boolean(),
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['iterator'] })
      .exactOptional(),
    prevIterator: z
      .string()
      .nullable()
      .meta({ examples: ['-iterator'] })
      .exactOptional(),
  })
  .meta({ ref: 'ListResponse_EndpointOut_' })

export type ListResponseEndpointOut = z.infer<typeof ListResponseEndpointOutSchema>

export const ListResponseEventTypeOutSchema = z
  .object({
    data: z.array(EventTypeOutSchema),
    done: z.boolean(),
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['iterator'] })
      .exactOptional(),
    prevIterator: z
      .string()
      .nullable()
      .meta({ examples: ['-iterator'] })
      .exactOptional(),
  })
  .meta({ ref: 'ListResponse_EventTypeOut_' })

export type ListResponseEventTypeOut = z.infer<typeof ListResponseEventTypeOutSchema>

export const ListResponseIntegrationOutSchema = z
  .object({
    data: z.array(IntegrationOutSchema),
    done: z.boolean(),
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['iterator'] })
      .exactOptional(),
  })
  .meta({ ref: 'ListResponse_IntegrationOut_' })

export type ListResponseIntegrationOut = z.infer<typeof ListResponseIntegrationOutSchema>

export const MessageAttemptTriggerTypeSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1' })
  .meta({ ref: 'MessageAttemptTriggerType' })

export type MessageAttemptTriggerType = z.infer<typeof MessageAttemptTriggerTypeSchema>

export const MessageAttemptEndpointOutSchema = z
  .object({
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    msgId: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    response: z.string().meta({ examples: ['{}'] }),
    responseStatusCode: z.int().meta({ examples: [200] }),
    status: MessageStatusSchema,
    timestamp: z.iso.datetime({ offset: true }),
    triggerType: MessageAttemptTriggerTypeSchema,
    url: z
      .url()
      .min(1)
      .max(65536)
      .meta({ examples: ['https://example.com/webhook/'] }),
  })
  .meta({ ref: 'MessageAttemptEndpointOut' })

export type MessageAttemptEndpointOut = z.infer<typeof MessageAttemptEndpointOutSchema>

export const ListResponseMessageAttemptEndpointOutSchema = z
  .object({
    data: z.array(MessageAttemptEndpointOutSchema),
    done: z.boolean(),
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['iterator'] })
      .exactOptional(),
    prevIterator: z
      .string()
      .nullable()
      .meta({ examples: ['-iterator'] })
      .exactOptional(),
  })
  .meta({ ref: 'ListResponse_MessageAttemptEndpointOut_' })

export type ListResponseMessageAttemptEndpointOut = z.infer<
  typeof ListResponseMessageAttemptEndpointOutSchema
>

export const MessageAttemptOutSchema = z
  .object({
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    msgId: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    response: z.string().meta({ examples: ['{}'] }),
    responseStatusCode: z.int().meta({ examples: [200] }),
    status: MessageStatusSchema,
    timestamp: z.iso.datetime({ offset: true }),
    triggerType: MessageAttemptTriggerTypeSchema,
    url: z
      .url()
      .min(1)
      .max(65536)
      .meta({ examples: ['https://example.com/webhook/'] }),
  })
  .meta({ ref: 'MessageAttemptOut' })

export type MessageAttemptOut = z.infer<typeof MessageAttemptOutSchema>

export const ListResponseMessageAttemptOutSchema = z
  .object({
    data: z.array(MessageAttemptOutSchema),
    done: z.boolean(),
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['iterator'] })
      .exactOptional(),
    prevIterator: z
      .string()
      .nullable()
      .meta({ examples: ['-iterator'] })
      .exactOptional(),
  })
  .meta({ ref: 'ListResponse_MessageAttemptOut_' })

export type ListResponseMessageAttemptOut = z.infer<typeof ListResponseMessageAttemptOutSchema>

export const MessageEndpointOutSchema = z
  .object({
    channels: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .meta({ examples: ['project_1337'] }),
      )
      .min(1)
      .max(10)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({
        description: 'List of message channels this endpoint listens to (omit for all)',
        examples: [['project_123', 'group_2']],
      })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }),
    description: z
      .string()
      .default('')
      .meta({ examples: ['An example endpoint name'] })
      .exactOptional(),
    disabled: z
      .boolean()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
    filterTypes: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({ examples: [['user.signup', 'user.deleted']] })
      .exactOptional(),
    id: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
    nextAttempt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    rateLimit: z
      .int()
      .min(1)
      .max(65535)
      .nullable()
      .meta({ examples: [1000] })
      .exactOptional(),
    status: MessageStatusSchema,
    uid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the endpoint',
        examples: ['unique-endpoint-identifier'],
      })
      .exactOptional(),
    url: z
      .url()
      .min(1)
      .max(65536)
      .meta({ examples: ['https://example.com/webhook/'] }),
    version: z
      .int()
      .positive()
      .meta({ examples: [1] }),
  })
  .meta({ ref: 'MessageEndpointOut' })

export type MessageEndpointOut = z.infer<typeof MessageEndpointOutSchema>

export const ListResponseMessageEndpointOutSchema = z
  .object({
    data: z.array(MessageEndpointOutSchema),
    done: z.boolean(),
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['iterator'] })
      .exactOptional(),
  })
  .meta({ ref: 'ListResponse_MessageEndpointOut_' })

export type ListResponseMessageEndpointOut = z.infer<typeof ListResponseMessageEndpointOutSchema>

export const MessageOutSchema = z
  .object({
    channels: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .meta({ examples: ['project_1337'] }),
      )
      .min(1)
      .max(5)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({
        description: 'List of free-form identifiers that endpoints can filter by',
        examples: [['project_123', 'group_2']],
      })
      .exactOptional(),
    eventId: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the message',
        examples: ['evt_pNZKtWg8Azow'],
      })
      .exactOptional(),
    eventType: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
    id: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    payload: z
      .object({})
      .meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
    timestamp: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'MessageOut' })

export type MessageOut = z.infer<typeof MessageOutSchema>

export const ListResponseMessageOutSchema = z
  .object({
    data: z.array(MessageOutSchema),
    done: z.boolean(),
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['iterator'] })
      .exactOptional(),
    prevIterator: z
      .string()
      .nullable()
      .meta({ examples: ['-iterator'] })
      .exactOptional(),
  })
  .meta({ ref: 'ListResponse_MessageOut_' })

export type ListResponseMessageOut = z.infer<typeof ListResponseMessageOutSchema>

export const MessageAttemptFailedDataSchema = z
  .object({
    id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    responseStatusCode: z.int().meta({ examples: [500] }),
    timestamp: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'MessageAttemptFailedData' })

export type MessageAttemptFailedData = z.infer<typeof MessageAttemptFailedDataSchema>

export const MessageAttemptExhaustedEventDataSchema = z
  .object({
    appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    lastAttempt: MessageAttemptFailedDataSchema,
    msgEventId: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the message',
        examples: ['evt_pNZKtWg8Azow'],
      })
      .exactOptional(),
    msgId: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  })
  .meta({ ref: 'MessageAttemptExhaustedEventData' })

export type MessageAttemptExhaustedEventData = z.infer<
  typeof MessageAttemptExhaustedEventDataSchema
>

export const MessageAttemptExhaustedEventSchema = z
  .object({
    data: MessageAttemptExhaustedEventDataSchema,
    type: z
      .literal('message.attempt.exhausted')
      .default('message.attempt.exhausted')
      .exactOptional(),
  })
  .meta({
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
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
  })
  .meta({ ref: 'MessageAttemptExhaustedEvent' })

export type MessageAttemptExhaustedEvent = z.infer<typeof MessageAttemptExhaustedEventSchema>

export const MessageAttemptFailingEventDataSchema = z
  .object({
    appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the application',
        examples: ['unique-app-identifier'],
      })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    lastAttempt: MessageAttemptFailedDataSchema,
    msgEventId: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the message',
        examples: ['evt_pNZKtWg8Azow'],
      })
      .exactOptional(),
    msgId: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  })
  .meta({ ref: 'MessageAttemptFailingEventData' })

export type MessageAttemptFailingEventData = z.infer<typeof MessageAttemptFailingEventDataSchema>

export const MessageAttemptFailingEventSchema = z
  .object({
    data: MessageAttemptFailingEventDataSchema,
    type: z.literal('message.attempt.failing').default('message.attempt.failing').exactOptional(),
  })
  .meta({
    description:
      "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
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
  })
  .meta({ ref: 'MessageAttemptFailingEvent' })

export type MessageAttemptFailingEvent = z.infer<typeof MessageAttemptFailingEventSchema>

export const MessageInSchema = z
  .object({
    application: ApplicationInSchema.nullable().exactOptional(),
    channels: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .meta({ examples: ['project_1337'] }),
      )
      .min(1)
      .max(5)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({
        description: 'List of free-form identifiers that endpoints can filter by',
        examples: [['project_123', 'group_2']],
      })
      .exactOptional(),
    eventId: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the message',
        examples: ['evt_pNZKtWg8Azow'],
      })
      .exactOptional(),
    eventType: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
    payload: z
      .object({})
      .meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
    payloadRetentionPeriod: z
      .int()
      .min(5)
      .max(90)
      .default(90)
      .meta({ description: 'The retention period for the payload (in days).', examples: [90] })
      .exactOptional(),
  })
  .meta({ ref: 'MessageIn' })

export type MessageIn = z.infer<typeof MessageInSchema>

export const OrderingSchema = z
  .enum(['ascending', 'descending'])
  .meta({ description: 'Defines the ordering in a listing of results.' })
  .meta({ ref: 'Ordering' })

export type Ordering = z.infer<typeof OrderingSchema>

export const RecoverInSchema = z
  .object({
    since: z.iso.datetime({ offset: true }),
    until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'RecoverIn' })

export type RecoverIn = z.infer<typeof RecoverInSchema>

export const RecoverOutSchema = z
  .object({
    id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    status: BackgroundTaskStatusSchema,
    task: z.literal('endpoint.recover').default('endpoint.recover').exactOptional(),
  })
  .meta({ ref: 'RecoverOut' })

export type RecoverOut = z.infer<typeof RecoverOutSchema>

export const ReplayInSchema = z
  .object({
    since: z.iso.datetime({ offset: true }),
    until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'ReplayIn' })

export type ReplayIn = z.infer<typeof ReplayInSchema>

export const ReplayOutSchema = z
  .object({
    id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    status: BackgroundTaskStatusSchema,
    task: z.literal('endpoint.replay').default('endpoint.replay').exactOptional(),
  })
  .meta({ ref: 'ReplayOut' })

export type ReplayOut = z.infer<typeof ReplayOutSchema>

export const StatusCodeClassSchema = z
  .union([
    z.literal(0),
    z.literal(100),
    z.literal(200),
    z.literal(300),
    z.literal(400),
    z.literal(500),
  ])
  .meta({
    description:
      'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
  })
  .meta({ ref: 'StatusCodeClass' })

export type StatusCodeClass = z.infer<typeof StatusCodeClassSchema>

export const WebhookTypesSchema = z
  .object({
    a: EndpointDisabledEventSchema,
    a1: MessageAttemptFailingEventSchema,
    a2: BackgroundTaskFinishedEventSchema,
    b: EndpointCreatedEventSchema,
    c: EndpointUpdatedEventSchema,
    d: EndpointDeletedEventSchema,
    e: MessageAttemptExhaustedEventSchema,
  })
  .meta({ description: 'All of the webhook types that we support' })
  .meta({ ref: 'WebhookTypes' })

export type WebhookTypes = z.infer<typeof WebhookTypesSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
