import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AppPortalAccessInSchema = z.object({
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

export type AppPortalAccessIn = z.infer<typeof AppPortalAccessInSchema>

export const AppPortalAccessOutSchema = z.object({
  token: z.string().meta({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'] }),
})

export type AppPortalAccessOut = z.infer<typeof AppPortalAccessOutSchema>

export const ApplicationInSchema = z.object({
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

export type ApplicationIn = z.infer<typeof ApplicationInSchema>

export const ApplicationOutSchema = z.object({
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

export type ApplicationOut = z.infer<typeof ApplicationOutSchema>

export const ApplicationTokenExpireInSchema = z.object({
  expiry: z
    .int()
    .min(0)
    .max(259200)
    .nullable()
    .meta({ description: 'How many seconds until the old key is expired.', examples: [60] })
    .exactOptional(),
})

export type ApplicationTokenExpireIn = z.infer<typeof ApplicationTokenExpireInSchema>

export const BackgroundTaskOpWebhookStatusSchema = z
  .enum(['finished', 'failed'])
  .meta({ description: 'An enumeration.' })

export type BackgroundTaskOpWebhookStatus = z.infer<typeof BackgroundTaskOpWebhookStatusSchema>

export const BackgroundTaskOpWebhookTypeSchema = z
  .literal('application.stats')
  .meta({ description: 'An enumeration.' })

export type BackgroundTaskOpWebhookType = z.infer<typeof BackgroundTaskOpWebhookTypeSchema>

export const BackgroundTaskFinishedEventDataSchema = z.object({
  data: z.object({}),
  status: BackgroundTaskOpWebhookStatusSchema,
  task: BackgroundTaskOpWebhookTypeSchema,
  taskId: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
})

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

export type BackgroundTaskFinishedEvent = z.infer<typeof BackgroundTaskFinishedEventSchema>

export const BackgroundTaskStatusSchema = z
  .enum(['running', 'finished', 'failed'])
  .meta({ description: 'An enumeration.' })

export type BackgroundTaskStatus = z.infer<typeof BackgroundTaskStatusSchema>

export const BackgroundTaskTypeSchema = z
  .enum(['endpoint.replay', 'endpoint.recover', 'application.stats'])
  .meta({ description: 'An enumeration.' })

export type BackgroundTaskType = z.infer<typeof BackgroundTaskTypeSchema>

export const BackgroundTaskOutSchema = z.object({
  data: z.object({}),
  id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
})

export type BackgroundTaskOut = z.infer<typeof BackgroundTaskOutSchema>

export const DashboardAccessOutSchema = z.object({
  token: z.string().meta({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'] }),
})

export type DashboardAccessOut = z.infer<typeof DashboardAccessOutSchema>

export const EndpointCreatedEventDataSchema = z.object({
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

export type EndpointCreatedEvent = z.infer<typeof EndpointCreatedEventSchema>

export const EndpointDeletedEventDataSchema = z.object({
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

export type EndpointDeletedEvent = z.infer<typeof EndpointDeletedEventSchema>

export const EndpointDisabledEventDataSchema = z.object({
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

export type EndpointDisabledEvent = z.infer<typeof EndpointDisabledEventSchema>

export const EndpointHeadersInSchema = z.object({
  headers: z
    .record(z.string(), z.string())
    .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
})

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

export type EndpointHeadersOut = z.infer<typeof EndpointHeadersOutSchema>

export const EndpointHeadersPatchInSchema = z.object({
  headers: z
    .record(z.string(), z.string())
    .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
})

export type EndpointHeadersPatchIn = z.infer<typeof EndpointHeadersPatchInSchema>

export const EndpointInSchema = z.object({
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

export type EndpointIn = z.infer<typeof EndpointInSchema>

export const MessageStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
  })

export type MessageStatus = z.infer<typeof MessageStatusSchema>

export const EndpointMessageOutSchema = z.object({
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
  payload: z.object({}).meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
  status: MessageStatusSchema,
  timestamp: z.iso.datetime({ offset: true }),
})

export type EndpointMessageOut = z.infer<typeof EndpointMessageOutSchema>

export const EndpointOutSchema = z.object({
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

export type EndpointOut = z.infer<typeof EndpointOutSchema>

export const EndpointSecretOutSchema = z.object({
  key: z
    .string()
    .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
    .meta({
      description:
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
    }),
})

export type EndpointSecretOut = z.infer<typeof EndpointSecretOutSchema>

export const EndpointSecretRotateInSchema = z.object({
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

export type EndpointSecretRotateIn = z.infer<typeof EndpointSecretRotateInSchema>

export const EndpointStatsSchema = z.object({
  fail: z.int(),
  pending: z.int(),
  sending: z.int(),
  success: z.int(),
})

export type EndpointStats = z.infer<typeof EndpointStatsSchema>

export const EndpointTransformationInSchema = z.object({
  code: z.string().min(10).max(51200).nullable().exactOptional(),
  enabled: z.boolean().default(false).exactOptional(),
})

export type EndpointTransformationIn = z.infer<typeof EndpointTransformationInSchema>

export const EndpointTransformationOutSchema = z.object({
  code: z.string().min(10).max(51200).nullable().exactOptional(),
  enabled: z.boolean().default(false).exactOptional(),
})

export type EndpointTransformationOut = z.infer<typeof EndpointTransformationOutSchema>

export const EndpointUpdateSchema = z.object({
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

export type EndpointUpdate = z.infer<typeof EndpointUpdateSchema>

export const EndpointUpdatedEventDataSchema = z.object({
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

export type EndpointUpdatedEvent = z.infer<typeof EndpointUpdatedEventSchema>

export const EventTypeInSchema = z.object({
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

export type EventTypeIn = z.infer<typeof EventTypeInSchema>

export const EventTypeOutSchema = z.object({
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

export type EventTypeOut = z.infer<typeof EventTypeOutSchema>

export const EventTypeUpdateSchema = z.object({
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

export type EventTypeUpdate = z.infer<typeof EventTypeUpdateSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const HttpErrorOutSchema = z.object({ code: z.string(), detail: z.string() })

export type HttpErrorOut = z.infer<typeof HttpErrorOutSchema>

export const IntegrationInSchema = z.object({
  name: z.string().meta({ examples: ['Example Integration'] }),
})

export type IntegrationIn = z.infer<typeof IntegrationInSchema>

export const IntegrationKeyOutSchema = z.object({
  key: z.string().meta({ examples: ['integsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
})

export type IntegrationKeyOut = z.infer<typeof IntegrationKeyOutSchema>

export const IntegrationOutSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  name: z.string().meta({ examples: ['Example Integration'] }),
  updatedAt: z.iso.datetime({ offset: true }),
})

export type IntegrationOut = z.infer<typeof IntegrationOutSchema>

export const IntegrationUpdateSchema = z.object({
  name: z.string().meta({ examples: ['Example Integration'] }),
})

export type IntegrationUpdate = z.infer<typeof IntegrationUpdateSchema>

export const ListResponseApplicationOutSchema = z.object({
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

export type ListResponseApplicationOut = z.infer<typeof ListResponseApplicationOutSchema>

export const ListResponseBackgroundTaskOutSchema = z.object({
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

export type ListResponseBackgroundTaskOut = z.infer<typeof ListResponseBackgroundTaskOutSchema>

export const ListResponseEndpointMessageOutSchema = z.object({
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

export type ListResponseEndpointMessageOut = z.infer<typeof ListResponseEndpointMessageOutSchema>

export const ListResponseEndpointOutSchema = z.object({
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

export type ListResponseEndpointOut = z.infer<typeof ListResponseEndpointOutSchema>

export const ListResponseEventTypeOutSchema = z.object({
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

export type ListResponseEventTypeOut = z.infer<typeof ListResponseEventTypeOutSchema>

export const ListResponseIntegrationOutSchema = z.object({
  data: z.array(IntegrationOutSchema),
  done: z.boolean(),
  iterator: z
    .string()
    .nullable()
    .meta({ examples: ['iterator'] })
    .exactOptional(),
})

export type ListResponseIntegrationOut = z.infer<typeof ListResponseIntegrationOutSchema>

export const MessageAttemptTriggerTypeSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1' })

export type MessageAttemptTriggerType = z.infer<typeof MessageAttemptTriggerTypeSchema>

export const MessageAttemptEndpointOutSchema = z.object({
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

export type MessageAttemptEndpointOut = z.infer<typeof MessageAttemptEndpointOutSchema>

export const ListResponseMessageAttemptEndpointOutSchema = z.object({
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

export type ListResponseMessageAttemptEndpointOut = z.infer<
  typeof ListResponseMessageAttemptEndpointOutSchema
>

export const MessageAttemptOutSchema = z.object({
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

export type MessageAttemptOut = z.infer<typeof MessageAttemptOutSchema>

export const ListResponseMessageAttemptOutSchema = z.object({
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

export type ListResponseMessageAttemptOut = z.infer<typeof ListResponseMessageAttemptOutSchema>

export const MessageEndpointOutSchema = z.object({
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

export type MessageEndpointOut = z.infer<typeof MessageEndpointOutSchema>

export const ListResponseMessageEndpointOutSchema = z.object({
  data: z.array(MessageEndpointOutSchema),
  done: z.boolean(),
  iterator: z
    .string()
    .nullable()
    .meta({ examples: ['iterator'] })
    .exactOptional(),
})

export type ListResponseMessageEndpointOut = z.infer<typeof ListResponseMessageEndpointOutSchema>

export const MessageOutSchema = z.object({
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
  payload: z.object({}).meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
  timestamp: z.iso.datetime({ offset: true }),
})

export type MessageOut = z.infer<typeof MessageOutSchema>

export const ListResponseMessageOutSchema = z.object({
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

export type ListResponseMessageOut = z.infer<typeof ListResponseMessageOutSchema>

export const MessageAttemptFailedDataSchema = z.object({
  id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  responseStatusCode: z.int().meta({ examples: [500] }),
  timestamp: z.iso.datetime({ offset: true }),
})

export type MessageAttemptFailedData = z.infer<typeof MessageAttemptFailedDataSchema>

export const MessageAttemptExhaustedEventDataSchema = z.object({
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

export type MessageAttemptExhaustedEvent = z.infer<typeof MessageAttemptExhaustedEventSchema>

export const MessageAttemptFailingEventDataSchema = z.object({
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

export type MessageAttemptFailingEvent = z.infer<typeof MessageAttemptFailingEventSchema>

export const MessageInSchema = z.object({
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
  payload: z.object({}).meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
  payloadRetentionPeriod: z
    .int()
    .min(5)
    .max(90)
    .default(90)
    .meta({ description: 'The retention period for the payload (in days).', examples: [90] })
    .exactOptional(),
})

export type MessageIn = z.infer<typeof MessageInSchema>

export const OrderingSchema = z
  .enum(['ascending', 'descending'])
  .meta({ description: 'Defines the ordering in a listing of results.' })

export type Ordering = z.infer<typeof OrderingSchema>

export const RecoverInSchema = z.object({
  since: z.iso.datetime({ offset: true }),
  until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type RecoverIn = z.infer<typeof RecoverInSchema>

export const RecoverOutSchema = z.object({
  id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: BackgroundTaskStatusSchema,
  task: z.literal('endpoint.recover').default('endpoint.recover').exactOptional(),
})

export type RecoverOut = z.infer<typeof RecoverOutSchema>

export const ReplayInSchema = z.object({
  since: z.iso.datetime({ offset: true }),
  until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type ReplayIn = z.infer<typeof ReplayInSchema>

export const ReplayOutSchema = z.object({
  id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: BackgroundTaskStatusSchema,
  task: z.literal('endpoint.replay').default('endpoint.replay').exactOptional(),
})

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

export type WebhookTypes = z.infer<typeof WebhookTypesSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getApiV1AppIndexHandler = defineHandler({
  query: z.object({
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .default(50)
      .exactOptional(),
    order: OrderingSchema.default('descending').exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ListResponseApplicationOutSchema,
})

export const postApiV1AppIndexHandler = defineHandler({
  query: z.object({
    get_if_exists: z
      .stringbool()
      .default(false)
      .meta({
        description:
          "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
      })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: ApplicationInSchema,
  response: ApplicationOutSchema,
})

export const getApiV1AppAppIdIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ApplicationOutSchema,
})

export const putApiV1AppAppIdIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: ApplicationInSchema,
  response: ApplicationOutSchema,
})

export const deleteApiV1AppAppIdIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
})

export const getApiV1AppAppIdAttemptEndpointEndpointIdIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  query: z.object({
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .default(50)
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
          )
          .nullable()
          .meta({
            description:
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
          }),
      )
      .exactOptional(),
    status_code_class: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(100),
              z.literal(200),
              z.literal(300),
              z.literal(400),
              z.literal(500),
            ]),
          )
          .nullable()
          .meta({
            description:
              'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
          }),
      )
      .exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[a-zA-Z0-9\-_.]+$/)
                .max(256)
                .meta({ examples: ['user.signup'] }),
            ),
          )
          .nullable(),
      )
      .exactOptional(),
    channel: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(128)
      .nullable()
      .meta({ examples: ['project_1337'] })
      .exactOptional(),
    before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ListResponseMessageAttemptOutSchema,
})

export const getApiV1AppAppIdAttemptMsgMsgIdIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The message's ID or eventID",
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  query: z.object({
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      })
      .exactOptional(),
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .default(50)
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
          )
          .nullable()
          .meta({
            description:
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
          }),
      )
      .exactOptional(),
    status_code_class: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(100),
              z.literal(200),
              z.literal(300),
              z.literal(400),
              z.literal(500),
            ]),
          )
          .nullable()
          .meta({
            description:
              'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
          }),
      )
      .exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[a-zA-Z0-9\-_.]+$/)
                .max(256)
                .meta({ examples: ['user.signup'] }),
            ),
          )
          .nullable(),
      )
      .exactOptional(),
    channel: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(128)
      .nullable()
      .meta({ examples: ['project_1337'] })
      .exactOptional(),
    before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ListResponseMessageAttemptOutSchema,
})

export const getApiV1AppAppIdEndpointIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  query: z.object({
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .default(50)
      .exactOptional(),
    order: OrderingSchema.default('descending').exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ListResponseEndpointOutSchema,
})

export const postApiV1AppAppIdEndpointIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: EndpointInSchema,
  response: EndpointOutSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdIndexHandler = defineHandler({
  param: z.object({
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: EndpointOutSchema,
})

export const putApiV1AppAppIdEndpointEndpointIdIndexHandler = defineHandler({
  param: z.object({
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: EndpointUpdateSchema,
  response: EndpointOutSchema,
})

export const deleteApiV1AppAppIdEndpointEndpointIdIndexHandler = defineHandler({
  param: z.object({
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
})

export const getApiV1AppAppIdEndpointEndpointIdHeadersIndexHandler = defineHandler({
  param: z.object({
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: EndpointHeadersOutSchema,
})

export const putApiV1AppAppIdEndpointEndpointIdHeadersIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: EndpointHeadersInSchema,
})

export const patchApiV1AppAppIdEndpointEndpointIdHeadersIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: EndpointHeadersPatchInSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdMsgIndexHandler = defineHandler({
  param: z.object({
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  query: z.object({
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .default(50)
      .exactOptional(),
    channel: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(128)
      .nullable()
      .meta({ examples: ['project_1337'] })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
          )
          .nullable()
          .meta({
            description:
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
          }),
      )
      .exactOptional(),
    before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ListResponseEndpointMessageOutSchema,
})

export const postApiV1AppAppIdEndpointEndpointIdRecoverIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: RecoverInSchema,
  response: RecoverOutSchema,
})

export const postApiV1AppAppIdEndpointEndpointIdReplayMissingIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: ReplayInSchema,
  response: ReplayOutSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdSecretIndexHandler = defineHandler({
  param: z.object({
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: EndpointSecretOutSchema,
})

export const postApiV1AppAppIdEndpointEndpointIdSecretRotateIndexHandler = defineHandler({
  param: z.object({
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: EndpointSecretRotateInSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdStatsIndexHandler = defineHandler({
  param: z.object({
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  query: z.object({
    since: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: EndpointStatsSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdTransformationIndexHandler = defineHandler({
  param: z.object({
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: EndpointTransformationOutSchema,
})

export const patchApiV1AppAppIdEndpointEndpointIdTransformationIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: EndpointTransformationInSchema,
})

export const getApiV1AppAppIdIntegrationIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  query: z.object({
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ListResponseIntegrationOutSchema,
})

export const postApiV1AppAppIdIntegrationIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: IntegrationInSchema,
  response: IntegrationOutSchema,
})

export const getApiV1AppAppIdIntegrationIntegIdIndexHandler = defineHandler({
  param: z.object({
    integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: IntegrationOutSchema,
})

export const putApiV1AppAppIdIntegrationIntegIdIndexHandler = defineHandler({
  param: z.object({
    integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: IntegrationUpdateSchema,
  response: IntegrationOutSchema,
})

export const deleteApiV1AppAppIdIntegrationIntegIdIndexHandler = defineHandler({
  param: z.object({
    integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
})

export const getApiV1AppAppIdIntegrationIntegIdKeyIndexHandler = defineHandler({
  param: z.object({
    integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: IntegrationKeyOutSchema,
})

export const postApiV1AppAppIdIntegrationIntegIdKeyRotateIndexHandler = defineHandler({
  param: z.object({
    integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: IntegrationKeyOutSchema,
})

export const getApiV1AppAppIdMsgIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  query: z.object({
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .default(50)
      .exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[a-zA-Z0-9\-_.]+$/)
                .max(256)
                .meta({ examples: ['user.signup'] }),
            ),
          )
          .nullable(),
      )
      .exactOptional(),
    channel: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(128)
      .nullable()
      .meta({ examples: ['project_1337'] })
      .exactOptional(),
    before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ListResponseMessageOutSchema,
})

export const postApiV1AppAppIdMsgIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  query: z.object({ with_content: z.stringbool().default(true).exactOptional() }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: MessageInSchema,
  response: MessageOutSchema,
})

export const getApiV1AppAppIdMsgMsgIdIndexHandler = defineHandler({
  param: z.object({
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The message's ID or eventID",
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: MessageOutSchema,
})

export const getApiV1AppAppIdMsgMsgIdAttemptIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The message's ID or eventID",
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  query: z.object({
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .default(50)
      .exactOptional(),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      })
      .exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[a-zA-Z0-9\-_.]+$/)
                .max(256)
                .meta({ examples: ['user.signup'] }),
            ),
          )
          .nullable(),
      )
      .exactOptional(),
    channel: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(128)
      .nullable()
      .meta({ examples: ['project_1337'] })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
          )
          .nullable()
          .meta({
            description:
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
          }),
      )
      .exactOptional(),
    before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ListResponseMessageAttemptOutSchema,
})

export const getApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexHandler = defineHandler({
  param: z.object({
    attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The message's ID or eventID",
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: MessageAttemptOutSchema,
})

export const deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentIndexHandler = defineHandler({
  param: z.object({
    attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The message's ID or eventID",
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
})

export const deleteApiV1AppAppIdMsgMsgIdContentIndexHandler = defineHandler({
  param: z.object({
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The message's ID or eventID",
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
})

export const getApiV1AppAppIdMsgMsgIdEndpointIndexHandler = defineHandler({
  param: z.object({
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The message's ID or eventID",
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  query: z.object({
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['msgep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .default(50)
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ListResponseMessageEndpointOutSchema,
})

export const getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexHandler = defineHandler({
  param: z.object({
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The message's ID or eventID",
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  query: z.object({
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .default(50)
      .exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[a-zA-Z0-9\-_.]+$/)
                .max(256)
                .meta({ examples: ['user.signup'] }),
            ),
          )
          .nullable(),
      )
      .exactOptional(),
    channel: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(128)
      .nullable()
      .meta({ examples: ['project_1337'] })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
          )
          .nullable()
          .meta({
            description:
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
          }),
      )
      .exactOptional(),
    before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ListResponseMessageAttemptEndpointOutSchema,
})

export const postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendIndexHandler = defineHandler({
  param: z.object({
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The endpoint's ID or UID",
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The message's ID or eventID",
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
})

export const postApiV1AuthAppPortalAccessAppIdIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: AppPortalAccessInSchema,
  response: AppPortalAccessOutSchema,
})

export const postApiV1AuthAppAppIdExpireAllIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: ApplicationTokenExpireInSchema,
})

export const postApiV1AuthDashboardAccessAppIdIndexHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({
        description: "The application's ID or UID",
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: DashboardAccessOutSchema,
})

export const postApiV1AuthLogoutIndexHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
})

export const getApiV1BackgroundTaskIndexHandler = defineHandler({
  query: z.object({
    iterator: z
      .string()
      .nullable()
      .meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .default(50)
      .exactOptional(),
    order: OrderingSchema.default('descending').exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ListResponseBackgroundTaskOutSchema,
})

export const getApiV1BackgroundTaskTaskIdIndexHandler = defineHandler({
  param: z.object({
    task_id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: BackgroundTaskOutSchema,
})

export const getApiV1EventTypeIndexHandler = defineHandler({
  query: z.object({
    iterator: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .nullable()
      .meta({ examples: ['user.signup'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .default(50)
      .exactOptional(),
    with_content: z.stringbool().default(false).exactOptional(),
    include_archived: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: ListResponseEventTypeOutSchema,
})

export const postApiV1EventTypeIndexHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: EventTypeInSchema,
  response: EventTypeOutSchema,
})

export const getApiV1EventTypeEventTypeNameIndexHandler = defineHandler({
  param: z.object({
    event_type_name: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  response: EventTypeOutSchema,
})

export const putApiV1EventTypeEventTypeNameIndexHandler = defineHandler({
  param: z.object({
    event_type_name: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
  json: EventTypeUpdateSchema,
  response: EventTypeOutSchema,
})

export const deleteApiV1EventTypeEventTypeNameIndexHandler = defineHandler({
  param: z.object({
    event_type_name: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
  }),
  query: z.object({ expunge: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
})

export const getApiV1HealthIndexHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .nullable()
      .meta({ description: "The request's idempotency key" })
      .exactOptional(),
  }),
})
