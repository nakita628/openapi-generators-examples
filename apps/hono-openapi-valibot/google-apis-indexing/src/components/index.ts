import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const UrlNotificationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UrlNotification' }),
)

export type UrlNotification = v.InferOutput<typeof UrlNotificationSchema>

export const UrlNotificationMetadataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UrlNotificationMetadata' }),
)

export type UrlNotificationMetadata = v.InferOutput<typeof UrlNotificationMetadataSchema>

export const PublishUrlNotificationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        urlNotificationMetadata: v.pipe(
          UrlNotificationMetadataSchema,
          v.description('Description of the notification events received for this URL.'),
        ),
      }),
    ),
    v.description('Output for PublishUrlNotification'),
  ),
  v.metadata({ ref: 'PublishUrlNotificationResponse' }),
)

export type PublishUrlNotificationResponse = v.InferOutput<
  typeof PublishUrlNotificationResponseSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
