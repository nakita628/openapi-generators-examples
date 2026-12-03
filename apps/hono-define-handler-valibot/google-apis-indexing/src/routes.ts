import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UrlNotificationSchema = v.pipe(
  v.partial(
    v.object({
      notifyTime: v.pipe(
        v.string(),
        v.description(
          'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
        ),
      ),
      type: v.pipe(
        v.picklist(['URL_NOTIFICATION_TYPE_UNSPECIFIED', 'URL_UPDATED', 'URL_DELETED']),
        v.description('The URL life cycle event that Google is being notified about.'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
        ),
      ),
    }),
  ),
  v.description(
    '`UrlNotification` is the resource used in all Indexing API calls. It describes one event in the life cycle of a Web Document.',
  ),
)

export type UrlNotification = v.InferOutput<typeof UrlNotificationSchema>

export const UrlNotificationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      latestRemove: v.pipe(
        UrlNotificationSchema,
        v.description('Latest notification received with type `URL_REMOVED`.'),
      ),
      latestUpdate: v.pipe(
        UrlNotificationSchema,
        v.description('Latest notification received with type `URL_UPDATED`.'),
      ),
      url: v.pipe(v.string(), v.description('URL to which this metadata refers.')),
    }),
  ),
  v.description(
    'Summary of the most recent Indexing API notifications successfully received, for a given URL.',
  ),
)

export type UrlNotificationMetadata = v.InferOutput<typeof UrlNotificationMetadataSchema>

export const PublishUrlNotificationResponseSchema = v.pipe(
  v.partial(
    v.object({
      urlNotificationMetadata: v.pipe(
        UrlNotificationMetadataSchema,
        v.description('Description of the notification events received for this URL.'),
      ),
    }),
  ),
  v.description('Output for PublishUrlNotification'),
)

export type PublishUrlNotificationResponse = v.InferOutput<
  typeof PublishUrlNotificationResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: { 'https://www.googleapis.com/auth/indexing': 'Submit data to Google for indexing' },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: { 'https://www.googleapis.com/auth/indexing': 'Submit data to Google for indexing' },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV3UrlNotificationsMetadataHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      url: v.string(),
    }),
  ),
  response: UrlNotificationMetadataSchema,
})

export const postV3UrlNotificationsPublishHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UrlNotificationSchema,
  response: PublishUrlNotificationResponseSchema,
})
