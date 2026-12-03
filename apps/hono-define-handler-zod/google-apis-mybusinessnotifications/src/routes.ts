import { defineHandler } from 'hono/factory'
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

export type NotificationSetting = z.infer<typeof NotificationSettingSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: NotificationSettingSchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: NotificationSettingSchema,
  response: NotificationSettingSchema,
})
