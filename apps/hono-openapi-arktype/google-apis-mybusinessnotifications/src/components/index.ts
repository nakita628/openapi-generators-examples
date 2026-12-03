import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const NotificationSettingSchema = type({
  'name?': type('string').describe(
    'Required. The resource name this setting is for. This is of the form `accounts/{account_id}/notificationSetting`.',
  ),
  'notificationTypes?': type(
    "'NOTIFICATION_TYPE_UNSPECIFIED' | 'GOOGLE_UPDATE' | 'NEW_REVIEW' | 'UPDATED_REVIEW' | 'NEW_CUSTOMER_MEDIA' | 'NEW_QUESTION' | 'UPDATED_QUESTION' | 'NEW_ANSWER' | 'UPDATED_ANSWER' | 'DUPLICATE_LOCATION' | 'LOSS_OF_VOICE_OF_MERCHANT' | 'VOICE_OF_MERCHANT_UPDATED'",
  )
    .array()
    .describe(
      'The types of notifications that will be sent to the Pub/Sub topic. To stop receiving notifications entirely, use NotificationSettings.UpdateNotificationSetting with an empty notification_types or set the pubsub_topic to an empty string.',
    ),
  'pubsubTopic?': type('string').describe(
    'Optional. The Google Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Pub/Sub topic.',
  ),
})
  .describe(
    'A Google Pub/Sub topic where notifications can be published when a location is updated or has a new review. There will be only one notification setting resource per-account.',
  )
  .configure({ ref: 'NotificationSetting' })

export type NotificationSetting = typeof NotificationSettingSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))
