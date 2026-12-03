import { Type, Codec, type Static } from 'typebox'

export const NotificationSettingSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name this setting is for. This is of the form `accounts/{account_id}/notificationSetting`.',
      }),
    ),
    notificationTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('NOTIFICATION_TYPE_UNSPECIFIED'),
          Type.Literal('GOOGLE_UPDATE'),
          Type.Literal('NEW_REVIEW'),
          Type.Literal('UPDATED_REVIEW'),
          Type.Literal('NEW_CUSTOMER_MEDIA'),
          Type.Literal('NEW_QUESTION'),
          Type.Literal('UPDATED_QUESTION'),
          Type.Literal('NEW_ANSWER'),
          Type.Literal('UPDATED_ANSWER'),
          Type.Literal('DUPLICATE_LOCATION'),
          Type.Literal('LOSS_OF_VOICE_OF_MERCHANT'),
          Type.Literal('VOICE_OF_MERCHANT_UPDATED'),
        ]),
        {
          description:
            'The types of notifications that will be sent to the Pub/Sub topic. To stop receiving notifications entirely, use NotificationSettings.UpdateNotificationSetting with an empty notification_types or set the pubsub_topic to an empty string.',
        },
      ),
    ),
    pubsubTopic: Type.Optional(
      Type.String({
        description:
          'Optional. The Google Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Pub/Sub topic.',
      }),
    ),
  },
  {
    description:
      'A Google Pub/Sub topic where notifications can be published when a location is updated or has a new review. There will be only one notification setting resource per-account.',
  },
)

export type NotificationSetting = Static<typeof NotificationSettingSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()
