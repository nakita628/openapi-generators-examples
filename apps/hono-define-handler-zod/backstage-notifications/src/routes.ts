import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NotificationSeveritySchema = z.enum(['critical', 'high', 'normal', 'low'])

export type NotificationSeverity = z.infer<typeof NotificationSeveritySchema>

export const NotificationPayloadSchema = z.object({
  title: z.string().meta({ description: 'Notification title' }),
  description: z
    .string()
    .meta({ description: 'Optional longer description for the notification' })
    .exactOptional(),
  link: z
    .string()
    .meta({ description: 'Optional link where the notification is pointing to' })
    .exactOptional(),
  severity: NotificationSeveritySchema.exactOptional(),
  topic: z.string().meta({ description: 'Optional notification topic' }).exactOptional(),
  scope: z
    .string()
    .meta({
      description:
        'Notification scope, can be used to re-send same notifications in case the scope and origin matches.',
    })
    .exactOptional(),
  icon: z.string().meta({ description: 'Optional notification icon' }).exactOptional(),
  metadata: z
    .any()
    .meta({ description: 'Optional additional customizable metadata.' })
    .exactOptional(),
})

export type NotificationPayload = z.infer<typeof NotificationPayloadSchema>

export const NotificationResponsePayloadSchema = z
  .object({
    title: z.string(),
    description: z.string().nullable().exactOptional(),
    link: z.string().nullable().exactOptional(),
    severity: NotificationSeveritySchema.exactOptional(),
    topic: z.string().nullable().exactOptional(),
    scope: z.string().nullable().exactOptional(),
    icon: z.string().nullable().exactOptional(),
    metadata: z.any().exactOptional(),
  })
  .meta({
    description:
      'Response variant of NotificationPayload. Optional string fields may be returned as null when unset.',
  })

export type NotificationResponsePayload = z.infer<typeof NotificationResponsePayloadSchema>

export const NotificationSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for the notification.' }),
  user: z
    .string()
    .nullable()
    .meta({ description: 'User entity reference, or null for broadcast notifications.' }),
  created: z.iso.datetime({ offset: true }),
  saved: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  read: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  updated: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  origin: z.string().meta({ description: "Origin of the notification (the sender's reference)." }),
  payload: NotificationResponsePayloadSchema,
})

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationStatusSchema = z.object({ unread: z.int(), read: z.int() })

export type NotificationStatus = z.infer<typeof NotificationStatusSchema>

export const TopicSettingSchema = z.object({ id: z.string(), enabled: z.boolean() })

export type TopicSetting = z.infer<typeof TopicSettingSchema>

export const OriginSettingSchema = z.object({
  id: z.string(),
  enabled: z.boolean(),
  topics: z.array(TopicSettingSchema).exactOptional(),
})

export type OriginSetting = z.infer<typeof OriginSettingSchema>

export const ChannelSettingSchema = z.object({
  id: z.string(),
  enabled: z.boolean().exactOptional(),
  origins: z.array(OriginSettingSchema),
})

export type ChannelSetting = z.infer<typeof ChannelSettingSchema>

export const NotificationSettingsSchema = z.object({ channels: z.array(ChannelSettingSchema) })

export type NotificationSettings = z.infer<typeof NotificationSettingsSchema>

export const EntityRefSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ description: 'A single entity ref, or a list of entity refs.' })

export type EntityRef = z.infer<typeof EntityRefSchema>

export const OrderFieldSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({
    description:
      'One or more "field,direction" pairs, given as a single string or an array of strings.',
  })

export type OrderField = z.infer<typeof OrderFieldSchema>

export const NotificationRecipientsSchema = z.xor([
  z.object({
    type: z.literal('entity'),
    entityRef: EntityRefSchema,
    excludeEntityRef: EntityRefSchema.exactOptional(),
  }),
  z.object({ type: z.literal('broadcast') }),
])

export type NotificationRecipients = z.infer<typeof NotificationRecipientsSchema>

export const NotificationSendOptionsSchema = z.object({
  recipients: NotificationRecipientsSchema,
  payload: NotificationPayloadSchema,
})

export type NotificationSendOptions = z.infer<typeof NotificationSendOptionsSchema>

export const UpdateNotificationsRequestSchema = z.object({
  ids: z.array(z.string()),
  read: z.boolean().exactOptional(),
  saved: z.boolean().exactOptional(),
})

export type UpdateNotificationsRequest = z.infer<typeof UpdateNotificationsRequestSchema>

export const ListNotificationsResponseSchema = z.object({
  totalCount: z.int(),
  notifications: z.array(NotificationSchema),
})

export type ListNotificationsResponse = z.infer<typeof ListNotificationsResponseSchema>

export const GetTopicsResponseSchema = z.object({ topics: z.array(z.string()) })

export type GetTopicsResponse = z.infer<typeof GetTopicsResponseSchema>

export const ErrorSchema = z.object({
  error: z.object({ name: z.string(), message: z.string() }),
  request: z.object({ method: z.string(), url: z.string() }),
  response: z.object({ statusCode: z.number() }),
})

export type Error = z.infer<typeof ErrorSchema>

export const NotificationIdParamsSchema = z.string()
export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const LimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const OrderFieldParamsSchema = OrderFieldSchema
export const TopicParamsSchema = z.string()
export const SearchParamsSchema = z.string()
export const ReadParamsSchema = z.enum(['true', 'false'])
export const SavedParamsSchema = z.enum(['true', 'false'])
export const CreatedAfterParamsSchema = z.string()
export const MinimumSeverityParamsSchema = NotificationSeveritySchema

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

export const getHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    orderField: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .meta({
        description:
          'One or more "field,direction" pairs, given as a single string or an array of strings.',
      })
      .exactOptional(),
    topic: z.string().exactOptional(),
    search: z.string().exactOptional(),
    read: z.enum(['true', 'false']).exactOptional(),
    saved: z.enum(['true', 'false']).exactOptional(),
    createdAfter: z.string().exactOptional(),
    minimumSeverity: NotificationSeveritySchema.exactOptional(),
  }),
  response: ListNotificationsResponseSchema,
})

export const postHandler = defineHandler({
  json: NotificationSendOptionsSchema,
  response: z.array(NotificationSchema),
})

export const getNotificationsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    orderField: z
      .union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .meta({
        description:
          'One or more "field,direction" pairs, given as a single string or an array of strings.',
      })
      .exactOptional(),
    topic: z.string().exactOptional(),
    search: z.string().exactOptional(),
    read: z.enum(['true', 'false']).exactOptional(),
    saved: z.enum(['true', 'false']).exactOptional(),
    createdAfter: z.string().exactOptional(),
    minimumSeverity: NotificationSeveritySchema.exactOptional(),
  }),
  response: ListNotificationsResponseSchema,
})

export const postNotificationsHandler = defineHandler({
  json: NotificationSendOptionsSchema,
  response: z.array(NotificationSchema),
})

export const postNotificationsUpdateHandler = defineHandler({
  json: UpdateNotificationsRequestSchema,
  response: z.array(NotificationSchema),
})

export const getNotificationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: NotificationSchema,
})

export const postUpdateHandler = defineHandler({
  json: UpdateNotificationsRequestSchema,
  response: z.array(NotificationSchema),
})

export const getStatusHandler = defineHandler({ response: NotificationStatusSchema })

export const getSettingsHandler = defineHandler({ response: NotificationSettingsSchema })

export const postSettingsHandler = defineHandler({
  json: NotificationSettingsSchema,
  response: NotificationSettingsSchema,
})

export const getTopicsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    read: z.enum(['true', 'false']).exactOptional(),
    saved: z.enum(['true', 'false']).exactOptional(),
    createdAfter: z.string().exactOptional(),
    minimumSeverity: NotificationSeveritySchema.exactOptional(),
  }),
  response: GetTopicsResponseSchema,
})

export const getIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: NotificationSchema,
})
