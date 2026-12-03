import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const NotificationSettingSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name this setting is for. This is of the form `accounts/{account_id}/notificationSetting`.',
      })
      .exactOptional(),
    notificationTypes: z
      .array(
        z.enum([
          'NOTIFICATION_TYPE_UNSPECIFIED',
          'GOOGLE_UPDATE',
          'NEW_REVIEW',
          'UPDATED_REVIEW',
          'NEW_CUSTOMER_MEDIA',
          'NEW_QUESTION',
          'UPDATED_QUESTION',
          'NEW_ANSWER',
          'UPDATED_ANSWER',
          'DUPLICATE_LOCATION',
          'LOSS_OF_VOICE_OF_MERCHANT',
          'VOICE_OF_MERCHANT_UPDATED',
        ]),
      )
      .meta({
        description:
          'The types of notifications that will be sent to the Pub/Sub topic. To stop receiving notifications entirely, use NotificationSettings.UpdateNotificationSetting with an empty notification_types or set the pubsub_topic to an empty string.',
      })
      .exactOptional(),
    pubsubTopic: z
      .string()
      .meta({
        description:
          'Optional. The Google Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Pub/Sub topic.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Google Pub/Sub topic where notifications can be published when a location is updated or has a new review. There will be only one notification setting resource per-account.',
  })
  .meta({ ref: 'NotificationSetting' })

export type NotificationSetting = z.infer<typeof NotificationSettingSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())
