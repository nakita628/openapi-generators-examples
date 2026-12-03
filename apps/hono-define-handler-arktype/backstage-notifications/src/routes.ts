import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NotificationSeveritySchema = type("'critical' | 'high' | 'normal' | 'low'")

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
})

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
}).describe(
  'Response variant of NotificationPayload. Optional string fields may be returned as null when unset.',
)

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
})

export type Notification = typeof NotificationSchema.infer

export const NotificationStatusSchema = type({ unread: 'number.integer', read: 'number.integer' })

export type NotificationStatus = typeof NotificationStatusSchema.infer

export const TopicSettingSchema = type({ id: 'string', enabled: 'boolean' })

export type TopicSetting = typeof TopicSettingSchema.infer

export const OriginSettingSchema = type({
  id: 'string',
  enabled: 'boolean',
  'topics?': type(TopicSettingSchema).array(),
})

export type OriginSetting = typeof OriginSettingSchema.infer

export const ChannelSettingSchema = type({
  id: 'string',
  'enabled?': 'boolean',
  origins: type(OriginSettingSchema).array(),
})

export type ChannelSetting = typeof ChannelSettingSchema.infer

export const NotificationSettingsSchema = type({ channels: type(ChannelSettingSchema).array() })

export type NotificationSettings = typeof NotificationSettingsSchema.infer

export const EntityRefSchema = type('string | string[]').describe(
  'A single entity ref, or a list of entity refs.',
)

export type EntityRef = typeof EntityRefSchema.infer

export const OrderFieldSchema = type('string | string[]').describe(
  'One or more "field,direction" pairs, given as a single string or an array of strings.',
)

export type OrderField = typeof OrderFieldSchema.infer

export const NotificationRecipientsSchema = type(
  type({ type: "'entity'", entityRef: EntityRefSchema, 'excludeEntityRef?': EntityRefSchema }),
).or(type({ type: "'broadcast'" }))

export type NotificationRecipients = typeof NotificationRecipientsSchema.infer

export const NotificationSendOptionsSchema = type({
  recipients: NotificationRecipientsSchema,
  payload: NotificationPayloadSchema,
})

export type NotificationSendOptions = typeof NotificationSendOptionsSchema.infer

export const UpdateNotificationsRequestSchema = type({
  ids: 'string[]',
  'read?': 'boolean',
  'saved?': 'boolean',
})

export type UpdateNotificationsRequest = typeof UpdateNotificationsRequestSchema.infer

export const ListNotificationsResponseSchema = type({
  totalCount: 'number.integer',
  notifications: type(NotificationSchema).array(),
})

export type ListNotificationsResponse = typeof ListNotificationsResponseSchema.infer

export const GetTopicsResponseSchema = type({ topics: 'string[]' })

export type GetTopicsResponse = typeof GetTopicsResponseSchema.infer

export const ErrorSchema = type({
  error: type({ name: 'string', message: 'string' }),
  request: type({ method: 'string', url: 'string' }),
  response: type({ statusCode: 'number' }),
})

export type Error = typeof ErrorSchema.infer

export const NotificationIdParamsSchema = type('string')
export const OffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const OrderFieldParamsSchema = OrderFieldSchema
export const TopicParamsSchema = type('string')
export const SearchParamsSchema = type('string')
export const ReadParamsSchema = type("'true' | 'false'")
export const SavedParamsSchema = type("'true' | 'false'")
export const CreatedAfterParamsSchema = type('string')
export const MinimumSeverityParamsSchema = NotificationSeveritySchema

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

export const getHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'orderField?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'One or more "field,direction" pairs, given as a single string or an array of strings.',
        ),
      'topic?': 'string',
      'search?': 'string',
      'read?': "'true' | 'false'",
      'saved?': "'true' | 'false'",
      'createdAfter?': 'string',
      'minimumSeverity?': NotificationSeveritySchema,
    })['~standard'],
  },
  response: { '~standard': ListNotificationsResponseSchema['~standard'] },
})

export const postHandler = defineHandler({
  json: { '~standard': NotificationSendOptionsSchema['~standard'] },
  response: { '~standard': type(NotificationSchema).array()['~standard'] },
})

export const getNotificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'orderField?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'One or more "field,direction" pairs, given as a single string or an array of strings.',
        ),
      'topic?': 'string',
      'search?': 'string',
      'read?': "'true' | 'false'",
      'saved?': "'true' | 'false'",
      'createdAfter?': 'string',
      'minimumSeverity?': NotificationSeveritySchema,
    })['~standard'],
  },
  response: { '~standard': ListNotificationsResponseSchema['~standard'] },
})

export const postNotificationsHandler = defineHandler({
  json: { '~standard': NotificationSendOptionsSchema['~standard'] },
  response: { '~standard': type(NotificationSchema).array()['~standard'] },
})

export const postNotificationsUpdateHandler = defineHandler({
  json: { '~standard': UpdateNotificationsRequestSchema['~standard'] },
  response: { '~standard': type(NotificationSchema).array()['~standard'] },
})

export const getNotificationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': NotificationSchema['~standard'] },
})

export const postUpdateHandler = defineHandler({
  json: { '~standard': UpdateNotificationsRequestSchema['~standard'] },
  response: { '~standard': type(NotificationSchema).array()['~standard'] },
})

export const getStatusHandler = defineHandler({
  response: { '~standard': NotificationStatusSchema['~standard'] },
})

export const getSettingsHandler = defineHandler({
  response: { '~standard': NotificationSettingsSchema['~standard'] },
})

export const postSettingsHandler = defineHandler({
  json: { '~standard': NotificationSettingsSchema['~standard'] },
  response: { '~standard': NotificationSettingsSchema['~standard'] },
})

export const getTopicsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'read?': "'true' | 'false'",
      'saved?': "'true' | 'false'",
      'createdAfter?': 'string',
      'minimumSeverity?': NotificationSeveritySchema,
    })['~standard'],
  },
  response: { '~standard': GetTopicsResponseSchema['~standard'] },
})

export const getIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': NotificationSchema['~standard'] },
})
