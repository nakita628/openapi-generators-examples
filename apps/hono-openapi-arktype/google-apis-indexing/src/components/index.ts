import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const UrlNotificationSchema = type({
  'notifyTime?': type('string').describe(
    'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
  ),
  'type?': type("'URL_NOTIFICATION_TYPE_UNSPECIFIED' | 'URL_UPDATED' | 'URL_DELETED'").describe(
    'The URL life cycle event that Google is being notified about.',
  ),
  'url?': type('string').describe(
    'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
  ),
})
  .describe(
    '`UrlNotification` is the resource used in all Indexing API calls. It describes one event in the life cycle of a Web Document.',
  )
  .configure({ ref: 'UrlNotification' })

export type UrlNotification = typeof UrlNotificationSchema.infer

export const UrlNotificationMetadataSchema = type({
  'latestRemove?': UrlNotificationSchema.describe(
    'Latest notification received with type `URL_REMOVED`.',
  ),
  'latestUpdate?': UrlNotificationSchema.describe(
    'Latest notification received with type `URL_UPDATED`.',
  ),
  'url?': type('string').describe('URL to which this metadata refers.'),
})
  .describe(
    'Summary of the most recent Indexing API notifications successfully received, for a given URL.',
  )
  .configure({ ref: 'UrlNotificationMetadata' })

export type UrlNotificationMetadata = typeof UrlNotificationMetadataSchema.infer

export const PublishUrlNotificationResponseSchema = type({
  'urlNotificationMetadata?': UrlNotificationMetadataSchema.describe(
    'Description of the notification events received for this URL.',
  ),
})
  .describe('Output for PublishUrlNotification')
  .configure({ ref: 'PublishUrlNotificationResponse' })

export type PublishUrlNotificationResponse = typeof PublishUrlNotificationResponseSchema.infer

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
