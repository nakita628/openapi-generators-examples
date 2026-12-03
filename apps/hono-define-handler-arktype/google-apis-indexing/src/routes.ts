import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
}).describe(
  '`UrlNotification` is the resource used in all Indexing API calls. It describes one event in the life cycle of a Web Document.',
)

export type UrlNotification = typeof UrlNotificationSchema.infer

export const UrlNotificationMetadataSchema = type({
  'latestRemove?': UrlNotificationSchema.describe(
    'Latest notification received with type `URL_REMOVED`.',
  ),
  'latestUpdate?': UrlNotificationSchema.describe(
    'Latest notification received with type `URL_UPDATED`.',
  ),
  'url?': type('string').describe('URL to which this metadata refers.'),
}).describe(
  'Summary of the most recent Indexing API notifications successfully received, for a given URL.',
)

export type UrlNotificationMetadata = typeof UrlNotificationMetadataSchema.infer

export const PublishUrlNotificationResponseSchema = type({
  'urlNotificationMetadata?': UrlNotificationMetadataSchema.describe(
    'Description of the notification events received for this URL.',
  ),
}).describe('Output for PublishUrlNotification')

export type PublishUrlNotificationResponse = typeof PublishUrlNotificationResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'url?': 'string',
    })['~standard'],
  },
  response: { '~standard': UrlNotificationMetadataSchema['~standard'] },
})

export const postV3UrlNotificationsPublishHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UrlNotificationSchema['~standard'] },
  response: { '~standard': PublishUrlNotificationResponseSchema['~standard'] },
})
