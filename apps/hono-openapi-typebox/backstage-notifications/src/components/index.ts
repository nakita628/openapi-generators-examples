import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const NotificationSeveritySchema = Type.Union(
  [Type.Literal('critical'), Type.Literal('high'), Type.Literal('normal'), Type.Literal('low')],
  { ref: 'NotificationSeverity' },
)

export type NotificationSeverity = Static<typeof NotificationSeveritySchema>

export const NotificationPayloadSchema = Type.Object(
  {
    title: Type.String({ description: 'Notification title' }),
    description: Type.Optional(
      Type.String({ description: 'Optional longer description for the notification' }),
    ),
    link: Type.Optional(
      Type.String({ description: 'Optional link where the notification is pointing to' }),
    ),
    severity: Type.Optional(NotificationSeveritySchema),
    topic: Type.Optional(Type.String({ description: 'Optional notification topic' })),
    scope: Type.Optional(
      Type.String({
        description:
          'Notification scope, can be used to re-send same notifications in case the scope and origin matches.',
      }),
    ),
    icon: Type.Optional(Type.String({ description: 'Optional notification icon' })),
    metadata: Type.Optional(
      Type.Any({ description: 'Optional additional customizable metadata.' }),
    ),
  },
  { ref: 'NotificationPayload' },
)

export type NotificationPayload = Static<typeof NotificationPayloadSchema>

export const NotificationResponsePayloadSchema = Type.Object(
  {
    title: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    link: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    severity: Type.Optional(NotificationSeveritySchema),
    topic: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scope: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    icon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(Type.Any()),
  },
  {
    ref: 'NotificationResponsePayload',
    description:
      'Response variant of NotificationPayload. Optional string fields may be returned as null when unset.',
  },
)

export type NotificationResponsePayload = Static<typeof NotificationResponsePayloadSchema>

export const NotificationSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the notification.' }),
    user: Type.Union([
      Type.String({ description: 'User entity reference, or null for broadcast notifications.' }),
      Type.Null(),
    ]),
    created: Type.String({ format: 'date-time' }),
    saved: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    read: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    updated: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    origin: Type.String({ description: "Origin of the notification (the sender's reference)." }),
    payload: NotificationResponsePayloadSchema,
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationStatusSchema = Type.Object(
  { unread: Type.Integer(), read: Type.Integer() },
  { ref: 'NotificationStatus' },
)

export type NotificationStatus = Static<typeof NotificationStatusSchema>

export const TopicSettingSchema = Type.Object(
  { id: Type.String(), enabled: Type.Boolean() },
  { ref: 'TopicSetting' },
)

export type TopicSetting = Static<typeof TopicSettingSchema>

export const OriginSettingSchema = Type.Object(
  {
    id: Type.String(),
    enabled: Type.Boolean(),
    topics: Type.Optional(Type.Array(TopicSettingSchema)),
  },
  { ref: 'OriginSetting' },
)

export type OriginSetting = Static<typeof OriginSettingSchema>

export const ChannelSettingSchema = Type.Object(
  {
    id: Type.String(),
    enabled: Type.Optional(Type.Boolean()),
    origins: Type.Array(OriginSettingSchema),
  },
  { ref: 'ChannelSetting' },
)

export type ChannelSetting = Static<typeof ChannelSettingSchema>

export const NotificationSettingsSchema = Type.Object(
  { channels: Type.Array(ChannelSettingSchema) },
  { ref: 'NotificationSettings' },
)

export type NotificationSettings = Static<typeof NotificationSettingsSchema>

export const EntityRefSchema = Type.Union([Type.String(), Type.Array(Type.String())], {
  ref: 'EntityRef',
  description: 'A single entity ref, or a list of entity refs.',
})

export type EntityRef = Static<typeof EntityRefSchema>

export const OrderFieldSchema = Type.Union([Type.String(), Type.Array(Type.String())], {
  ref: 'OrderField',
  description:
    'One or more "field,direction" pairs, given as a single string or an array of strings.',
})

export type OrderField = Static<typeof OrderFieldSchema>

export const NotificationRecipientsSchema = Type.Union(
  [
    Type.Object({
      type: Type.Literal('entity'),
      entityRef: EntityRefSchema,
      excludeEntityRef: Type.Optional(EntityRefSchema),
    }),
    Type.Object({ type: Type.Literal('broadcast') }),
  ],
  { ref: 'NotificationRecipients' },
)

export type NotificationRecipients = Static<typeof NotificationRecipientsSchema>

export const NotificationSendOptionsSchema = Type.Object(
  { recipients: NotificationRecipientsSchema, payload: NotificationPayloadSchema },
  { ref: 'NotificationSendOptions' },
)

export type NotificationSendOptions = Static<typeof NotificationSendOptionsSchema>

export const UpdateNotificationsRequestSchema = Type.Object(
  {
    ids: Type.Array(Type.String()),
    read: Type.Optional(Type.Boolean()),
    saved: Type.Optional(Type.Boolean()),
  },
  { ref: 'UpdateNotificationsRequest' },
)

export type UpdateNotificationsRequest = Static<typeof UpdateNotificationsRequestSchema>

export const ListNotificationsResponseSchema = Type.Object(
  { totalCount: Type.Integer(), notifications: Type.Array(NotificationSchema) },
  { ref: 'ListNotificationsResponse' },
)

export type ListNotificationsResponse = Static<typeof ListNotificationsResponseSchema>

export const GetTopicsResponseSchema = Type.Object(
  { topics: Type.Array(Type.String()) },
  { ref: 'GetTopicsResponse' },
)

export type GetTopicsResponse = Static<typeof GetTopicsResponseSchema>

export const ErrorSchema = Type.Object(
  {
    error: Type.Object({ name: Type.String(), message: Type.String() }),
    request: Type.Object({ method: Type.String(), url: Type.String() }),
    response: Type.Object({ statusCode: Type.Number() }),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const NotificationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OrderFieldParamsSchema = resolver(toStandardSchemaV1(OrderFieldSchema))
export const TopicParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SearchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ReadParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('true'), Type.Literal('false')])),
)
export const SavedParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('true'), Type.Literal('false')])),
)
export const CreatedAfterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MinimumSeverityParamsSchema = resolver(toStandardSchemaV1(NotificationSeveritySchema))

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: {
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
  },
}
