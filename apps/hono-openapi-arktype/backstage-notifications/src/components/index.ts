import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const NotificationSeveritySchema = type("'critical' | 'high' | 'normal' | 'low'").configure({
  ref: 'NotificationSeverity',
})

export type NotificationSeverity = typeof NotificationSeveritySchema.infer

export const NotificationPayloadSchema = type({
  title: type('string').describe('Notification title'),
  'description?': type('string').describe('Optional longer description for the notification'),
  'link?': type('string').describe('Optional link where the notification is pointing to'),
  'severity?': NotificationSeveritySchema,
  'topic?': type('string').describe('Optional notification topic'),
  'scope?': type('string').describe(
    'Notification scope, can be used to re-send same notifications in case the scope and origin matches.',
  ),
  'icon?': type('string').describe('Optional notification icon'),
  'metadata?': type('unknown').describe('Optional additional customizable metadata.'),
}).configure({ ref: 'NotificationPayload' })

export type NotificationPayload = typeof NotificationPayloadSchema.infer

export const NotificationResponsePayloadSchema = type({
  title: 'string',
  'description?': 'string | null',
  'link?': 'string | null',
  'severity?': NotificationSeveritySchema,
  'topic?': 'string | null',
  'scope?': 'string | null',
  'icon?': 'string | null',
  'metadata?': 'unknown',
})
  .describe(
    'Response variant of NotificationPayload. Optional string fields may be returned as null when unset.',
  )
  .configure({ ref: 'NotificationResponsePayload' })

export type NotificationResponsePayload = typeof NotificationResponsePayloadSchema.infer

export const NotificationSchema = type({
  id: type('string').describe('Unique identifier for the notification.'),
  user: type('string | null').describe(
    'User entity reference, or null for broadcast notifications.',
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'saved?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'read?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  origin: type('string').describe("Origin of the notification (the sender's reference)."),
  payload: NotificationResponsePayloadSchema,
}).configure({ ref: 'Notification' })

export type Notification = typeof NotificationSchema.infer

export const NotificationStatusSchema = type({
  unread: 'number.integer',
  read: 'number.integer',
}).configure({ ref: 'NotificationStatus' })

export type NotificationStatus = typeof NotificationStatusSchema.infer

export const TopicSettingSchema = type({ id: 'string', enabled: 'boolean' }).configure({
  ref: 'TopicSetting',
})

export type TopicSetting = typeof TopicSettingSchema.infer

export const OriginSettingSchema = type({
  id: 'string',
  enabled: 'boolean',
  'topics?': type(TopicSettingSchema).array(),
}).configure({ ref: 'OriginSetting' })

export type OriginSetting = typeof OriginSettingSchema.infer

export const ChannelSettingSchema = type({
  id: 'string',
  'enabled?': 'boolean',
  origins: type(OriginSettingSchema).array(),
}).configure({ ref: 'ChannelSetting' })

export type ChannelSetting = typeof ChannelSettingSchema.infer

export const NotificationSettingsSchema = type({
  channels: type(ChannelSettingSchema).array(),
}).configure({ ref: 'NotificationSettings' })

export type NotificationSettings = typeof NotificationSettingsSchema.infer

export const EntityRefSchema = type('string | string[]')
  .describe('A single entity ref, or a list of entity refs.')
  .configure({ ref: 'EntityRef' })

export type EntityRef = typeof EntityRefSchema.infer

export const OrderFieldSchema = type('string | string[]')
  .describe('One or more "field,direction" pairs, given as a single string or an array of strings.')
  .configure({ ref: 'OrderField' })

export type OrderField = typeof OrderFieldSchema.infer

export const NotificationRecipientsSchema = type(
  type({ type: "'entity'", entityRef: EntityRefSchema, 'excludeEntityRef?': EntityRefSchema }),
)
  .or(type({ type: "'broadcast'" }))
  .configure({ ref: 'NotificationRecipients' })

export type NotificationRecipients = typeof NotificationRecipientsSchema.infer

export const NotificationSendOptionsSchema = type({
  recipients: NotificationRecipientsSchema,
  payload: NotificationPayloadSchema,
}).configure({ ref: 'NotificationSendOptions' })

export type NotificationSendOptions = typeof NotificationSendOptionsSchema.infer

export const UpdateNotificationsRequestSchema = type({
  ids: 'string[]',
  'read?': 'boolean',
  'saved?': 'boolean',
}).configure({ ref: 'UpdateNotificationsRequest' })

export type UpdateNotificationsRequest = typeof UpdateNotificationsRequestSchema.infer

export const ListNotificationsResponseSchema = type({
  totalCount: 'number.integer',
  notifications: type(NotificationSchema).array(),
}).configure({ ref: 'ListNotificationsResponse' })

export type ListNotificationsResponse = typeof ListNotificationsResponseSchema.infer

export const GetTopicsResponseSchema = type({ topics: 'string[]' }).configure({
  ref: 'GetTopicsResponse',
})

export type GetTopicsResponse = typeof GetTopicsResponseSchema.infer

export const ErrorSchema = type({
  error: type({ name: 'string', message: 'string' }),
  request: type({ method: 'string', url: 'string' }),
  response: type({ statusCode: 'number' }),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const NotificationIdParamsSchema = resolver(type('string'))
export const OffsetParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const OrderFieldParamsSchema = resolver(OrderFieldSchema)
export const TopicParamsSchema = resolver(type('string'))
export const SearchParamsSchema = resolver(type('string'))
export const ReadParamsSchema = resolver(type("'true' | 'false'"))
export const SavedParamsSchema = resolver(type("'true' | 'false'"))
export const CreatedAfterParamsSchema = resolver(type('string'))
export const MinimumSeverityParamsSchema = resolver(NotificationSeveritySchema)

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: resolver(ErrorSchema) } },
}
