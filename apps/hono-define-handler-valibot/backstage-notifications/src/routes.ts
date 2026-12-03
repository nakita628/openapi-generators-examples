import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NotificationSeveritySchema = v.picklist(['critical', 'high', 'normal', 'low'])

export type NotificationSeverity = v.InferOutput<typeof NotificationSeveritySchema>

export const NotificationPayloadSchema = v.object({
  title: v.pipe(v.string(), v.description('Notification title')),
  description: v.optional(
    v.pipe(v.string(), v.description('Optional longer description for the notification')),
  ),
  link: v.optional(
    v.pipe(v.string(), v.description('Optional link where the notification is pointing to')),
  ),
  severity: v.optional(NotificationSeveritySchema),
  topic: v.optional(v.pipe(v.string(), v.description('Optional notification topic'))),
  scope: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Notification scope, can be used to re-send same notifications in case the scope and origin matches.',
      ),
    ),
  ),
  icon: v.optional(v.pipe(v.string(), v.description('Optional notification icon'))),
  metadata: v.optional(
    v.pipe(v.any(), v.description('Optional additional customizable metadata.')),
  ),
})

export type NotificationPayload = v.InferOutput<typeof NotificationPayloadSchema>

export const NotificationResponsePayloadSchema = v.pipe(
  v.object({
    title: v.string(),
    description: v.optional(v.nullable(v.string())),
    link: v.optional(v.nullable(v.string())),
    severity: v.optional(NotificationSeveritySchema),
    topic: v.optional(v.nullable(v.string())),
    scope: v.optional(v.nullable(v.string())),
    icon: v.optional(v.nullable(v.string())),
    metadata: v.optional(v.any()),
  }),
  v.description(
    'Response variant of NotificationPayload. Optional string fields may be returned as null when unset.',
  ),
)

export type NotificationResponsePayload = v.InferOutput<typeof NotificationResponsePayloadSchema>

export const NotificationSchema = v.object({
  id: v.pipe(v.string(), v.description('Unique identifier for the notification.')),
  user: v.pipe(
    v.nullable(v.string()),
    v.description('User entity reference, or null for broadcast notifications.'),
  ),
  created: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  saved: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  read: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  updated: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  origin: v.pipe(v.string(), v.description("Origin of the notification (the sender's reference).")),
  payload: NotificationResponsePayloadSchema,
})

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationStatusSchema = v.object({
  unread: v.pipe(v.number(), v.integer()),
  read: v.pipe(v.number(), v.integer()),
})

export type NotificationStatus = v.InferOutput<typeof NotificationStatusSchema>

export const TopicSettingSchema = v.object({ id: v.string(), enabled: v.boolean() })

export type TopicSetting = v.InferOutput<typeof TopicSettingSchema>

export const OriginSettingSchema = v.object({
  id: v.string(),
  enabled: v.boolean(),
  topics: v.optional(v.array(TopicSettingSchema)),
})

export type OriginSetting = v.InferOutput<typeof OriginSettingSchema>

export const ChannelSettingSchema = v.object({
  id: v.string(),
  enabled: v.optional(v.boolean()),
  origins: v.array(OriginSettingSchema),
})

export type ChannelSetting = v.InferOutput<typeof ChannelSettingSchema>

export const NotificationSettingsSchema = v.object({ channels: v.array(ChannelSettingSchema) })

export type NotificationSettings = v.InferOutput<typeof NotificationSettingsSchema>

export const EntityRefSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.description('A single entity ref, or a list of entity refs.'),
)

export type EntityRef = v.InferOutput<typeof EntityRefSchema>

export const OrderFieldSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.description(
    'One or more "field,direction" pairs, given as a single string or an array of strings.',
  ),
)

export type OrderField = v.InferOutput<typeof OrderFieldSchema>

export const NotificationRecipientsSchema = v.union([
  v.object({
    type: v.literal('entity'),
    entityRef: EntityRefSchema,
    excludeEntityRef: v.optional(EntityRefSchema),
  }),
  v.object({ type: v.literal('broadcast') }),
])

export type NotificationRecipients = v.InferOutput<typeof NotificationRecipientsSchema>

export const NotificationSendOptionsSchema = v.object({
  recipients: NotificationRecipientsSchema,
  payload: NotificationPayloadSchema,
})

export type NotificationSendOptions = v.InferOutput<typeof NotificationSendOptionsSchema>

export const UpdateNotificationsRequestSchema = v.object({
  ids: v.array(v.string()),
  read: v.optional(v.boolean()),
  saved: v.optional(v.boolean()),
})

export type UpdateNotificationsRequest = v.InferOutput<typeof UpdateNotificationsRequestSchema>

export const ListNotificationsResponseSchema = v.object({
  totalCount: v.pipe(v.number(), v.integer()),
  notifications: v.array(NotificationSchema),
})

export type ListNotificationsResponse = v.InferOutput<typeof ListNotificationsResponseSchema>

export const GetTopicsResponseSchema = v.object({ topics: v.array(v.string()) })

export type GetTopicsResponse = v.InferOutput<typeof GetTopicsResponseSchema>

export const ErrorSchema = v.object({
  error: v.object({ name: v.string(), message: v.string() }),
  request: v.object({ method: v.string(), url: v.string() }),
  response: v.object({ statusCode: v.number() }),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const NotificationIdParamsSchema = v.string()
export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const LimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const OrderFieldParamsSchema = OrderFieldSchema
export const TopicParamsSchema = v.string()
export const SearchParamsSchema = v.string()
export const ReadParamsSchema = v.picklist(['true', 'false'])
export const SavedParamsSchema = v.picklist(['true', 'false'])
export const CreatedAfterParamsSchema = v.string()
export const MinimumSeverityParamsSchema = NotificationSeveritySchema

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

export const getHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      orderField: v.pipe(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
        v.description(
          'One or more "field,direction" pairs, given as a single string or an array of strings.',
        ),
      ),
      topic: v.string(),
      search: v.string(),
      read: v.picklist(['true', 'false']),
      saved: v.picklist(['true', 'false']),
      createdAfter: v.string(),
      minimumSeverity: NotificationSeveritySchema,
    }),
  ),
  response: ListNotificationsResponseSchema,
})

export const postHandler = defineHandler({
  json: NotificationSendOptionsSchema,
  response: v.array(NotificationSchema),
})

export const getNotificationsHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      orderField: v.pipe(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
        v.description(
          'One or more "field,direction" pairs, given as a single string or an array of strings.',
        ),
      ),
      topic: v.string(),
      search: v.string(),
      read: v.picklist(['true', 'false']),
      saved: v.picklist(['true', 'false']),
      createdAfter: v.string(),
      minimumSeverity: NotificationSeveritySchema,
    }),
  ),
  response: ListNotificationsResponseSchema,
})

export const postNotificationsHandler = defineHandler({
  json: NotificationSendOptionsSchema,
  response: v.array(NotificationSchema),
})

export const postNotificationsUpdateHandler = defineHandler({
  json: UpdateNotificationsRequestSchema,
  response: v.array(NotificationSchema),
})

export const getNotificationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: NotificationSchema,
})

export const postUpdateHandler = defineHandler({
  json: UpdateNotificationsRequestSchema,
  response: v.array(NotificationSchema),
})

export const getStatusHandler = defineHandler({ response: NotificationStatusSchema })

export const getSettingsHandler = defineHandler({ response: NotificationSettingsSchema })

export const postSettingsHandler = defineHandler({
  json: NotificationSettingsSchema,
  response: NotificationSettingsSchema,
})

export const getTopicsHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      read: v.picklist(['true', 'false']),
      saved: v.picklist(['true', 'false']),
      createdAfter: v.string(),
      minimumSeverity: NotificationSeveritySchema,
    }),
  ),
  response: GetTopicsResponseSchema,
})

export const getIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: NotificationSchema,
})
