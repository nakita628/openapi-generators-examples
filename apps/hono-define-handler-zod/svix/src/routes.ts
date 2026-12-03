import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EndpointCreatedEventDataSchema = z
  .object({
    appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({ examples: ['unique-app-identifier'] })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    endpointUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({ examples: ['unique-ep-identifier'] })
      .exactOptional(),
  })
  .meta({ description: 'Sent when an endpoint is created, updated, or deleted' })

export type EndpointCreatedEventData = z.infer<typeof EndpointCreatedEventDataSchema>

export const EndpointCreatedEventSchema = z
  .object({
    data: EndpointCreatedEventDataSchema,
    type: z.literal('endpoint.created').default('endpoint.created'),
  })
  .meta({ description: 'Sent when an endpoint is created.' })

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
      .meta({ examples: ['unique-app-identifier'] })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    endpointUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({ examples: ['unique-ep-identifier'] })
      .exactOptional(),
  })
  .meta({ description: 'Sent when an endpoint is created, updated, or deleted' })

export type EndpointDeletedEventData = z.infer<typeof EndpointDeletedEventDataSchema>

export const EndpointDeletedEventSchema = z
  .object({
    data: EndpointDeletedEventDataSchema,
    type: z.literal('endpoint.deleted').default('endpoint.deleted'),
  })
  .meta({ description: 'Sent when an endpoint is deleted.' })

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
      .meta({ examples: ['unique-app-identifier'] })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    endpointUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({ examples: ['unique-ep-identifier'] })
      .exactOptional(),
    failSince: z.iso.datetime({ offset: true }),
  })
  .meta({
    description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
  })

export type EndpointDisabledEventData = z.infer<typeof EndpointDisabledEventDataSchema>

export const EndpointDisabledEventSchema = z
  .object({
    data: EndpointDisabledEventDataSchema,
    type: z.literal('endpoint.disabled').default('endpoint.disabled'),
  })
  .meta({
    description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
  })

export type EndpointDisabledEvent = z.infer<typeof EndpointDisabledEventSchema>

export const EndpointUpdatedEventDataSchema = z
  .object({
    appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({ examples: ['unique-app-identifier'] })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    endpointUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({ examples: ['unique-ep-identifier'] })
      .exactOptional(),
  })
  .meta({ description: 'Sent when an endpoint is created, updated, or deleted' })

export type EndpointUpdatedEventData = z.infer<typeof EndpointUpdatedEventDataSchema>

export const EndpointUpdatedEventSchema = z
  .object({
    data: EndpointUpdatedEventDataSchema,
    type: z.literal('endpoint.updated').default('endpoint.updated'),
  })
  .meta({ description: 'Sent when an endpoint is updated.' })

export type EndpointUpdatedEvent = z.infer<typeof EndpointUpdatedEventSchema>

export const MessageAttempetLastSchema = z.object({
  id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  responseStatusCode: z.int(),
  timestamp: z.iso.datetime({ offset: true }),
})

export type MessageAttempetLast = z.infer<typeof MessageAttempetLastSchema>

export const MessageAttemptExhaustedEventDataSchema = z
  .object({
    appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({ examples: ['unique-app-identifier'] })
      .exactOptional(),
    msgId: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    msgEventId: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({ examples: ['unique-msg-identifier'] })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    lastAttempt: MessageAttempetLastSchema,
  })
  .meta({
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
  })

export type MessageAttemptExhaustedEventData = z.infer<
  typeof MessageAttemptExhaustedEventDataSchema
>

export const MessageAttemptExhaustedEventSchema = z
  .object({
    data: MessageAttemptExhaustedEventDataSchema,
    type: z.literal('message.attempt.exhausted').default('message.attempt.exhausted'),
  })
  .meta({
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
  })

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
      .meta({ examples: ['unique-app-identifier'] })
      .exactOptional(),
    msgId: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    msgEventId: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({ examples: ['unique-msg-identifier'] })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    lastAttempt: MessageAttempetLastSchema,
  })
  .meta({
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
  })

export type MessageAttemptFailingEventData = z.infer<typeof MessageAttemptFailingEventDataSchema>

export const MessageAttemptFailingEventSchema = z
  .object({
    data: MessageAttemptFailingEventDataSchema,
    type: z.literal('message.attempt.failing').default('message.attempt.failing'),
  })
  .meta({
    description:
      "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
  })

export type MessageAttemptFailingEvent = z.infer<typeof MessageAttemptFailingEventSchema>

export const MessageAttemptRecoveredEventDataSchema = z
  .object({
    appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    appUid: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({ examples: ['unique-app-identifier'] })
      .exactOptional(),
    msgId: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    msgEventId: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({ examples: ['unique-msg-identifier'] })
      .exactOptional(),
    endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    lastAttempt: MessageAttempetLastSchema,
  })
  .meta({
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
  })

export type MessageAttemptRecoveredEventData = z.infer<
  typeof MessageAttemptRecoveredEventDataSchema
>

export const MessageAttemptRecoveredEventSchema = z
  .object({
    data: MessageAttemptRecoveredEventDataSchema,
    type: z.literal('message.attempt.recovered').default('message.attempt.recovered'),
  })
  .meta({
    description:
      'Sent on a successful dispatch after an earlier failure op webhook has already been sent.',
  })

export type MessageAttemptRecoveredEvent = z.infer<typeof MessageAttemptRecoveredEventSchema>

export const HttpErrorOutSchema = z.object({ code: z.string(), detail: z.string() })

export type HttpErrorOut = z.infer<typeof HttpErrorOutSchema>

export const ValidationErrorItemSchema = z
  .object({
    loc: z
      .array(z.string())
      .meta({
        description:
          'The location as a [`Vec`] of [`String`]s -- often in the form `["body", "field_name"]`, `["query", "field_name"]`, etc. They may, however, be arbitrarily deep.',
      }),
    msg: z.string().meta({ description: 'The message accompanying the validation error item.' }),
    type: z
      .string()
      .meta({
        description:
          'The type of error, often "type_error" or "value_error", but sometimes with more context like as "value_error.number.not_ge"',
      }),
  })
  .meta({
    description:
      'Validation errors have their own schema to provide context for invalid requests eg. mismatched types and out of bounds values. There may be any number of these per 422 UNPROCESSABLE ENTITY error.',
  })

export type ValidationErrorItem = z.infer<typeof ValidationErrorItemSchema>

export const HTTPValidationErrorSchema = z.object({ detail: z.array(ValidationErrorItemSchema) })

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const ApplicationInSchema = z.object({
  name: z
    .string()
    .min(1)
    .meta({ examples: ['My first application'] }),
  throttleRate: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description:
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
    })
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
  metadata: z.record(z.string(), z.string()).default({}).exactOptional(),
})

export type ApplicationIn = z.infer<typeof ApplicationInSchema>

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
    .meta({
      description: 'The set of feature flags the created token will have access to.',
      examples: [[]],
    })
    .exactOptional(),
  application: ApplicationInSchema.nullable()
    .meta({
      description:
        'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
    })
    .exactOptional(),
})

export type AppPortalAccessIn = z.infer<typeof AppPortalAccessInSchema>

export const AppPortalAccessOutSchema = z.object({
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'] }),
  token: z.string().meta({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
})

export type AppPortalAccessOut = z.infer<typeof AppPortalAccessOutSchema>

export const ApplicationOutSchema = z.object({
  uid: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .min(1)
    .max(256)
    .nullable()
    .meta({ examples: ['unique-app-identifier'] })
    .exactOptional(),
  name: z.string().meta({ examples: ['My first application'] }),
  throttleRate: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
    })
    .exactOptional(),
  id: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  metadata: z.record(z.string(), z.string()),
})

export type ApplicationOut = z.infer<typeof ApplicationOutSchema>

export const OrderingSchema = z
  .enum(['ascending', 'descending'])
  .meta({ description: 'Defines the ordering in a listing of results.' })

export type Ordering = z.infer<typeof OrderingSchema>

export const ListResponseApplicationOutSchema = z.object({
  data: z.array(ApplicationOutSchema),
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
  done: z.boolean(),
})

export type ListResponseApplicationOut = z.infer<typeof ListResponseApplicationOutSchema>

export const ApplicationPatchSchema = z.object({
  name: z.string().exactOptional(),
  throttleRate: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
    })
    .exactOptional(),
  uid: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .min(1)
    .max(256)
    .nullable()
    .meta({ examples: ['unique-app-identifier'] })
    .exactOptional(),
  metadata: z.record(z.string(), z.string()).exactOptional(),
})

export type ApplicationPatch = z.infer<typeof ApplicationPatchSchema>

export const EndpointInSchema = z.object({
  description: z
    .string()
    .default('')
    .meta({ examples: ['An example endpoint name'] })
    .exactOptional(),
  throttleRate: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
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
      examples: ['unique-ep-identifier'],
    })
    .exactOptional(),
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://example.com/webhook/'] }),
  disabled: z
    .boolean()
    .default(false)
    .meta({ examples: [false] })
    .exactOptional(),
  eventTypes: z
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
  metadata: z.record(z.string(), z.string()).default({}).exactOptional(),
})

export type EndpointIn = z.infer<typeof EndpointInSchema>

export const EndpointOutSchema = z.object({
  id: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  metadata: z.record(z.string(), z.string()),
  description: z.string().meta({ description: 'An example endpoint name' }),
  throttleRate: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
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
      examples: ['unique-ep-identifier'],
    })
    .exactOptional(),
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://example.com/webhook/'] }),
  disabled: z
    .boolean()
    .default(false)
    .meta({ examples: [false] })
    .exactOptional(),
  eventTypes: z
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
  updatedAt: z.iso.datetime({ offset: true }),
  expiry: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
    })
    .exactOptional(),
})

export type EndpointOut = z.infer<typeof EndpointOutSchema>

export const ListResponseEndpointOutSchema = z.object({
  data: z.array(EndpointOutSchema),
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
  done: z.boolean(),
})

export type ListResponseEndpointOut = z.infer<typeof ListResponseEndpointOutSchema>

export const EndpointUpdateSchema = z.object({
  description: z
    .string()
    .default('')
    .meta({ examples: ['An example endpoint name'] })
    .exactOptional(),
  throttleRate: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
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
      examples: ['unique-ep-identifier'],
    })
    .exactOptional(),
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://example.com/webhook/'] }),
  disabled: z
    .boolean()
    .default(false)
    .meta({ examples: [false] })
    .exactOptional(),
  eventTypes: z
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
  metadata: z.record(z.string(), z.string()).default({}).exactOptional(),
})

export type EndpointUpdate = z.infer<typeof EndpointUpdateSchema>

export const EndpointPatchSchema = z.object({
  description: z.string().exactOptional(),
  throttleRate: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
    })
    .exactOptional(),
  uid: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .min(1)
    .max(256)
    .nullable()
    .meta({ examples: ['unique-ep-identifier'] })
    .exactOptional(),
  url: z.url().exactOptional(),
  disabled: z.boolean().exactOptional(),
  eventTypes: z
    .array(
      z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .meta({ examples: ['user.signup'] }),
    )
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  channels: z
    .array(
      z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(128)
        .meta({ examples: ['project_1337'] }),
    )
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  metadata: z.record(z.string(), z.string()).exactOptional(),
})

export type EndpointPatch = z.infer<typeof EndpointPatchSchema>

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
    .default(null)
    .meta({
      description:
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
    })
    .exactOptional(),
  gracePeriodSeconds: z
    .uint32()
    .min(0)
    .max(604800)
    .nullable()
    .default(86400)
    .meta({
      description:
        'How long the old secret will be valid for, in seconds.\n\nValid values are between 0 (immediate expiry) and 7 days. The default is 24 hours.',
    })
    .exactOptional(),
})

export type EndpointSecretRotateIn = z.infer<typeof EndpointSecretRotateInSchema>

export const EndpointStatsRangeSchema = z.object({
  since: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type EndpointStatsRange = z.infer<typeof EndpointStatsRangeSchema>

export const EndpointStatsSchema = z.object({
  success: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  pending: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  sending: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  fail: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  canceled: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type EndpointStats = z.infer<typeof EndpointStatsSchema>

export const EventExampleInSchema = z.object({
  eventType: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .max(256)
    .meta({ examples: ['user.signup'] }),
})

export type EventExampleIn = z.infer<typeof EventExampleInSchema>

export const MessageOutSchema = z.object({
  eventId: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .min(1)
    .max(256)
    .nullable()
    .meta({
      description: 'Optional unique identifier for the message',
      examples: ['unique-msg-identifier'],
    })
    .exactOptional(),
  eventType: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .max(256)
    .meta({ examples: ['user.signup'] }),
  payload: z.any().meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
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
  id: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  timestamp: z.iso.datetime({ offset: true }),
})

export type MessageOut = z.infer<typeof MessageOutSchema>

export const RecoverInSchema = z.object({
  since: z.iso.datetime({ offset: true }),
  until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type RecoverIn = z.infer<typeof RecoverInSchema>

export const BackgroundTaskStatusSchema = z.literal('running')

export type BackgroundTaskStatus = z.infer<typeof BackgroundTaskStatusSchema>

export const BackgroundTaskTypeSchema = z.literal('endpoint.recover')

export type BackgroundTaskType = z.infer<typeof BackgroundTaskTypeSchema>

export const RecoverOutSchema = z.object({
  id: z.string(),
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
  updatedAt: z.iso.datetime({ offset: true }),
})

export type RecoverOut = z.infer<typeof RecoverOutSchema>

export const EndpointHeadersOutSchema = z
  .object({
    headers: z
      .record(z.string(), z.string())
      .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
    sensitive: z
      .array(z.string())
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
    .record(z.string(), z.string().nullable())
    .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
})

export type EndpointHeadersPatchIn = z.infer<typeof EndpointHeadersPatchInSchema>

export const EndpointHeadersInSchema = z.object({
  headers: z
    .record(z.string(), z.string())
    .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
})

export type EndpointHeadersIn = z.infer<typeof EndpointHeadersInSchema>

export const EventTypeInSchema = z.object({
  name: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .max(256)
    .meta({ examples: ['user.signup'] }),
  description: z.string().meta({ examples: ['A user has signed up'] }),
  archived: z
    .boolean()
    .default(false)
    .meta({ examples: [false] })
    .exactOptional(),
  deprecated: z.boolean().default(false).exactOptional(),
  schemas: z
    .record(z.string(), z.any())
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
  featureFlag: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .max(256)
    .nullable()
    .meta({ examples: ['cool-new-feature'] })
    .exactOptional(),
})

export type EventTypeIn = z.infer<typeof EventTypeInSchema>

export const EventTypeOutSchema = z.object({
  name: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .max(256)
    .meta({ examples: ['user.signup'] }),
  description: z.string().meta({ examples: ['A user has signed up'] }),
  archived: z
    .boolean()
    .default(false)
    .meta({ examples: [false] })
    .exactOptional(),
  deprecated: z.boolean(),
  schemas: z
    .record(z.string(), z.any())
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
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  featureFlag: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .max(256)
    .nullable()
    .meta({ examples: ['cool-new-feature'] })
    .exactOptional(),
})

export type EventTypeOut = z.infer<typeof EventTypeOutSchema>

export const ListResponseEventTypeOutSchema = z.object({
  data: z.array(EventTypeOutSchema),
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
  done: z.boolean(),
})

export type ListResponseEventTypeOut = z.infer<typeof ListResponseEventTypeOutSchema>

export const EventTypeUpdateSchema = z.object({
  description: z.string().meta({ examples: ['A user has signed up'] }),
  archived: z
    .boolean()
    .default(false)
    .meta({ examples: [false] })
    .exactOptional(),
  deprecated: z.boolean().default(false).exactOptional(),
  schemas: z
    .record(z.string(), z.any())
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
  featureFlag: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .max(256)
    .nullable()
    .meta({ examples: ['cool-new-feature'] })
    .exactOptional(),
})

export type EventTypeUpdate = z.infer<typeof EventTypeUpdateSchema>

export const EventTypePatchSchema = z.object({
  description: z.string().exactOptional(),
  archived: z.boolean().exactOptional(),
  deprecated: z.boolean().exactOptional(),
  schemas: z
    .record(z.string(), z.any())
    .nullable()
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
    })
    .exactOptional(),
  featureFlag: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .max(256)
    .nullable()
    .meta({ examples: ['cool-new-feature'] })
    .exactOptional(),
})

export type EventTypePatch = z.infer<typeof EventTypePatchSchema>

export const MessageInSchema = z.object({
  eventId: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .min(1)
    .max(256)
    .nullable()
    .meta({
      description: 'Optional unique identifier for the message',
      examples: ['unique-msg-identifier'],
    })
    .exactOptional(),
  eventType: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .max(256)
    .meta({ examples: ['user.signup'] }),
  payload: z.any().meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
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
  payloadRetentionPeriod: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(5n).max(90n))
    .default(90n)
    .meta({ examples: [90] })
    .exactOptional(),
  application: ApplicationInSchema.nullable()
    .meta({
      description:
        'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
    })
    .exactOptional(),
})

export type MessageIn = z.infer<typeof MessageInSchema>

export const ListResponseMessageOutSchema = z.object({
  data: z.array(MessageOutSchema),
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
  done: z.boolean(),
})

export type ListResponseMessageOut = z.infer<typeof ListResponseMessageOutSchema>

export const BulkExpungeContentsInSchema = z.object({
  ids: z
    .array(
      z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-msg-identifier'] }),
    )
    .refine((val) => new Set(val).size === val.length)
    .default([])
    .meta({ description: 'Message ID or UID to delete' })
    .exactOptional(),
})

export type BulkExpungeContentsIn = z.infer<typeof BulkExpungeContentsInSchema>

export const BulkExpungeStatusSchema = z.enum(['expunged', 'not-found'])

export type BulkExpungeStatus = z.infer<typeof BulkExpungeStatusSchema>

export const BulkExpungeContentsOutSchema = z.object({
  results: z
    .record(z.string(), BulkExpungeStatusSchema)
    .meta({ description: 'Results of expunging (by ID)' }),
})

export type BulkExpungeContentsOut = z.infer<typeof BulkExpungeContentsOutSchema>

export const MessageStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
  })

export type MessageStatus = z.infer<typeof MessageStatusSchema>

export const MessageStatusTextSchema = z.enum(['success', 'pending', 'fail', 'sending'])

export type MessageStatusText = z.infer<typeof MessageStatusTextSchema>

export const MessageAttemptTriggerTypeSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1' })

export type MessageAttemptTriggerType = z.infer<typeof MessageAttemptTriggerTypeSchema>

export const MessageAttemptOutSchema = z.object({
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://example.com/webhook/'] }),
  response: z.string().meta({ examples: ['{}'] }),
  responseStatusCode: z.int().meta({ examples: [200] }),
  responseDurationMs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Response duration in milliseconds.' }),
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  triggerType: MessageAttemptTriggerTypeSchema,
  msgId: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  timestamp: z.iso.datetime({ offset: true }),
})

export type MessageAttemptOut = z.infer<typeof MessageAttemptOutSchema>

export const MessageEndpointOutSchema = z.object({
  id: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  nextAttempt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  description: z.string().meta({ description: 'An example endpoint name' }),
  throttleRate: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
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
      examples: ['unique-ep-identifier'],
    })
    .exactOptional(),
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://example.com/webhook/'] }),
  disabled: z
    .boolean()
    .default(false)
    .meta({ examples: [false] })
    .exactOptional(),
  eventTypes: z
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
  updatedAt: z.iso.datetime({ offset: true }),
  expiry: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
    })
    .exactOptional(),
})

export type MessageEndpointOut = z.infer<typeof MessageEndpointOutSchema>

export const ListResponseMessageEndpointOutSchema = z.object({
  data: z.array(MessageEndpointOutSchema),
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
  done: z.boolean(),
})

export type ListResponseMessageEndpointOut = z.infer<typeof ListResponseMessageEndpointOutSchema>

export const EmptyResponseSchema = z.object({})

export type EmptyResponse = z.infer<typeof EmptyResponseSchema>

export const EndpointMessageOutSchema = z
  .object({
    status: MessageStatusSchema,
    statusText: MessageStatusTextSchema,
    nextAttempt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    eventId: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Optional unique identifier for the message',
        examples: ['unique-msg-identifier'],
      })
      .exactOptional(),
    eventType: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
    payload: z.any().meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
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
    id: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
    timestamp: z.iso.datetime({ offset: true }),
  })
  .meta({
    description:
      'A model containing information on a given message plus additional fields on the last attempt for that message.',
  })

export type EndpointMessageOut = z.infer<typeof EndpointMessageOutSchema>

export const ListResponseEndpointMessageOutSchema = z.object({
  data: z.array(EndpointMessageOutSchema),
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
  done: z.boolean(),
})

export type ListResponseEndpointMessageOut = z.infer<typeof ListResponseEndpointMessageOutSchema>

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

export const ListResponseMessageAttemptOutSchema = z.object({
  data: z.array(MessageAttemptOutSchema),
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
  done: z.boolean(),
})

export type ListResponseMessageAttemptOut = z.infer<typeof ListResponseMessageAttemptOutSchema>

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
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
})

export const postApiV1AuthAppPortalAccessAppIdHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
  }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: AppPortalAccessInSchema,
  response: AppPortalAccessOutSchema,
})

export const getApiV1AppHandler = defineHandler({
  query: z.object({
    limit: z.coerce
      .bigint()
      .pipe(z.uint64().min(0n))
      .meta({ description: 'Limit the number of returned items' })
      .exactOptional(),
    iterator: z
      .string()
      .nullable()
      .meta({
        description: 'The iterator returned from a prior invocation',
        examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      })
      .exactOptional(),
    order: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        OrderingSchema.nullable().meta({ description: 'The sorting order of the returned items' }),
      )
      .exactOptional(),
  }),
  response: ListResponseApplicationOutSchema,
})

export const postApiV1AppHandler = defineHandler({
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
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: ApplicationInSchema,
  response: ApplicationOutSchema,
})

export const getApiV1AppAppIdHandler = defineHandler({ response: ApplicationOutSchema })

export const putApiV1AppAppIdHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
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
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
  }),
  query: z.object({
    limit: z.coerce
      .bigint()
      .pipe(z.uint64().min(0n))
      .meta({ description: 'Limit the number of returned items' })
      .exactOptional(),
    iterator: z
      .string()
      .nullable()
      .meta({
        description: 'The iterator returned from a prior invocation',
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      })
      .exactOptional(),
    order: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        OrderingSchema.nullable().meta({ description: 'The sorting order of the returned items' }),
      )
      .exactOptional(),
  }),
  response: ListResponseEndpointOutSchema,
})

export const postApiV1AppAppIdEndpointHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
  }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: EndpointInSchema,
  response: EndpointOutSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  response: EndpointOutSchema,
})

export const putApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  json: EndpointUpdateSchema,
  response: EndpointOutSchema,
})

export const deleteApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
})

export const patchApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  json: EndpointPatchSchema,
  response: EndpointOutSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdSecretHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  response: EndpointSecretOutSchema,
})

export const postApiV1AppAppIdEndpointEndpointIdSecretRotateHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: EndpointSecretRotateInSchema,
  response: EndpointSecretOutSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdStatsHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  query: z.object({
    since: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  }),
  response: EndpointStatsSchema,
})

export const postApiV1AppAppIdEndpointEndpointIdSendExampleHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: EventExampleInSchema,
  response: MessageOutSchema,
})

export const postApiV1AppAppIdEndpointEndpointIdRecoverHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: RecoverInSchema,
  response: RecoverOutSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdHeadersHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  response: EndpointHeadersOutSchema,
})

export const putApiV1AppAppIdEndpointEndpointIdHeadersHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  json: EndpointHeadersInSchema,
})

export const patchApiV1AppAppIdEndpointEndpointIdHeadersHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  json: EndpointHeadersPatchInSchema,
})

export const getApiV1EventTypeHandler = defineHandler({
  query: z.object({
    limit: z.coerce
      .bigint()
      .pipe(z.uint64().min(0n))
      .meta({ description: 'Limit the number of returned items' })
      .exactOptional(),
    iterator: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .nullable()
      .meta({
        description: 'The iterator returned from a prior invocation',
        examples: ['user.signup'],
      })
      .exactOptional(),
    order: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        OrderingSchema.nullable().meta({ description: 'The sorting order of the returned items' }),
      )
      .exactOptional(),
    include_archived: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'When `true` archived (deleted but not expunged) items are included in the response',
      })
      .exactOptional(),
    with_content: z
      .stringbool()
      .default(false)
      .meta({
        description: 'When `true` the full item (including the schema) is included in the response',
      })
      .exactOptional(),
  }),
  response: ListResponseEventTypeOutSchema,
})

export const postApiV1EventTypeHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: EventTypeInSchema,
  response: EventTypeOutSchema,
})

export const getApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: z.object({
    event_type_name: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
  }),
  response: EventTypeOutSchema,
})

export const putApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: z.object({
    event_type_name: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
  }),
  json: EventTypeUpdateSchema,
  response: EventTypeOutSchema,
})

export const deleteApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: z.object({
    event_type_name: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
  }),
  query: z.object({
    expunge: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
      })
      .exactOptional(),
  }),
})

export const patchApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: z.object({
    event_type_name: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(256)
      .meta({ examples: ['user.signup'] }),
  }),
  json: EventTypePatchSchema,
  response: EventTypeOutSchema,
})

export const getApiV1AppAppIdMsgHandler = defineHandler({
  query: z.object({
    limit: z.coerce
      .bigint()
      .pipe(z.uint64().min(0n))
      .meta({ description: 'Limit the number of returned items' })
      .exactOptional(),
    iterator: z
      .string()
      .nullable()
      .meta({
        description: 'The iterator returned from a prior invocation',
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      })
      .exactOptional(),
    channel: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(128)
      .nullable()
      .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
      .exactOptional(),
    before: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Only include items created before a certain date' })
      .exactOptional(),
    after: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Only include items created after a certain date' })
      .exactOptional(),
    with_content: z
      .stringbool()
      .default(true)
      .meta({ description: 'When `true` message payloads are included in the response' })
      .exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .string()
                  .regex(/^[a-zA-Z0-9\-_.]+$/)
                  .max(256)
                  .meta({ examples: ['user.signup'] }),
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .nullable()
          .meta({ description: 'Filter response based on the event type' }),
      )
      .exactOptional(),
  }),
  response: ListResponseMessageOutSchema,
})

export const postApiV1AppAppIdMsgHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
  }),
  query: z.object({
    with_content: z
      .stringbool()
      .default(true)
      .meta({ description: 'When `true` message payloads are included in the response' })
      .exactOptional(),
  }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: MessageInSchema,
  response: MessageOutSchema,
})

export const getApiV1AppAppIdMsgMsgIdHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-msg-identifier'] }),
  }),
  query: z.object({
    with_content: z
      .stringbool()
      .default(true)
      .meta({ description: 'When `true` message payloads are included in the response' })
      .exactOptional(),
  }),
  response: MessageOutSchema,
})

export const deleteApiV1AppAppIdMsgMsgIdContentHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-msg-identifier'] }),
  }),
})

export const postApiV1AppAppIdMsgBulkExpungeHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
  }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: BulkExpungeContentsInSchema,
  response: BulkExpungeContentsOutSchema,
})

export const getApiV1AppAppIdMsgMsgIdAttemptAttemptIdHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-msg-identifier'] }),
    attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  }),
  response: MessageAttemptOutSchema,
})

export const deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-msg-identifier'] }),
    attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  }),
})

export const getApiV1AppAppIdMsgMsgIdEndpointHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-msg-identifier'] }),
  }),
  query: z.object({
    limit: z.coerce
      .bigint()
      .pipe(z.uint64().min(0n))
      .meta({ description: 'Limit the number of returned items' })
      .exactOptional(),
    iterator: z
      .string()
      .nullable()
      .meta({
        description: 'The iterator returned from a prior invocation',
        examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      })
      .exactOptional(),
  }),
  response: ListResponseMessageEndpointOutSchema,
})

export const postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-msg-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  response: EmptyResponseSchema,
})

export const getApiV1AppAppIdEndpointEndpointIdMsgHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  query: z.object({
    limit: z.coerce
      .bigint()
      .pipe(z.uint64().min(0n))
      .meta({ description: 'Limit the number of returned items' })
      .exactOptional(),
    iterator: z
      .string()
      .nullable()
      .meta({
        description: 'The iterator returned from a prior invocation',
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      })
      .exactOptional(),
    channel: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(128)
      .nullable()
      .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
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
          .meta({ description: 'Filter response based on the delivery status' }),
      )
      .exactOptional(),
    before: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Only include items created before a certain date' })
      .exactOptional(),
    after: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Only include items created after a certain date' })
      .exactOptional(),
    with_content: z
      .stringbool()
      .default(true)
      .meta({ description: 'When `true` message payloads are included in the response' })
      .exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .string()
                  .regex(/^[a-zA-Z0-9\-_.]+$/)
                  .max(256)
                  .meta({ examples: ['user.signup'] }),
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .nullable()
          .meta({ description: 'Filter response based on the event type' }),
      )
      .exactOptional(),
  }),
  response: ListResponseEndpointMessageOutSchema,
})

export const getApiV1AppAppIdAttemptEndpointEndpointIdHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-ep-identifier'] }),
  }),
  query: z.object({
    limit: z.coerce
      .bigint()
      .pipe(z.uint64().min(0n))
      .meta({ description: 'Limit the number of returned items' })
      .exactOptional(),
    iterator: z
      .string()
      .nullable()
      .meta({
        description: 'The iterator returned from a prior invocation',
        examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      })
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
          .meta({ description: 'Filter response based on the delivery status' }),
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
          .meta({ description: 'Filter response based on the HTTP status code' }),
      )
      .exactOptional(),
    channel: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(128)
      .nullable()
      .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
      .exactOptional(),
    before: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Only include items created before a certain date' })
      .exactOptional(),
    after: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Only include items created after a certain date' })
      .exactOptional(),
    with_content: z
      .stringbool()
      .default(true)
      .meta({ description: 'When `true` attempt content is included in the response' })
      .exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .string()
                  .regex(/^[a-zA-Z0-9\-_.]+$/)
                  .max(256)
                  .meta({ examples: ['user.signup'] }),
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .nullable()
          .meta({ description: 'Filter response based on the event type' }),
      )
      .exactOptional(),
  }),
  response: ListResponseMessageAttemptOutSchema,
})

export const getApiV1AppAppIdAttemptMsgMsgIdHandler = defineHandler({
  param: z.object({
    app_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-app-identifier'] }),
    msg_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .meta({ examples: ['unique-msg-identifier'] }),
  }),
  query: z.object({
    limit: z.coerce
      .bigint()
      .pipe(z.uint64().min(0n))
      .meta({ description: 'Limit the number of returned items' })
      .exactOptional(),
    iterator: z
      .string()
      .nullable()
      .meta({
        description: 'The iterator returned from a prior invocation',
        examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      })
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
          .meta({ description: 'Filter response based on the delivery status' }),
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
          .meta({ description: 'Filter response based on the HTTP status code' }),
      )
      .exactOptional(),
    channel: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .max(128)
      .nullable()
      .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
      .exactOptional(),
    endpoint_id: z
      .string()
      .regex(/^[a-zA-Z0-9\-_.]+$/)
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description: 'Filter the attempts based on the attempted endpoint',
        examples: ['unique-ep-identifier'],
      })
      .exactOptional(),
    before: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Only include items created before a certain date' })
      .exactOptional(),
    after: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Only include items created after a certain date' })
      .exactOptional(),
    with_content: z
      .stringbool()
      .default(true)
      .meta({ description: 'When `true` attempt content is included in the response' })
      .exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .string()
                  .regex(/^[a-zA-Z0-9\-_.]+$/)
                  .max(256)
                  .meta({ examples: ['user.signup'] }),
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .nullable()
          .meta({ description: 'Filter response based on the event type' }),
      )
      .exactOptional(),
  }),
  response: ListResponseMessageAttemptOutSchema,
})
