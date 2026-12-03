import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const UrlNotificationSchema = z
  .object({
    notifyTime: z
      .string()
      .meta({
        description:
          'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
      })
      .exactOptional(),
    type: z
      .enum(['URL_NOTIFICATION_TYPE_UNSPECIFIED', 'URL_UPDATED', 'URL_DELETED'])
      .meta({ description: 'The URL life cycle event that Google is being notified about.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '`UrlNotification` is the resource used in all Indexing API calls. It describes one event in the life cycle of a Web Document.',
  })
  .meta({ ref: 'UrlNotification' })

export type UrlNotification = z.infer<typeof UrlNotificationSchema>

export const UrlNotificationMetadataSchema = z
  .object({
    latestRemove: UrlNotificationSchema.meta({
      description: 'Latest notification received with type `URL_REMOVED`.',
    }).exactOptional(),
    latestUpdate: UrlNotificationSchema.meta({
      description: 'Latest notification received with type `URL_UPDATED`.',
    }).exactOptional(),
    url: z.string().meta({ description: 'URL to which this metadata refers.' }).exactOptional(),
  })
  .meta({
    description:
      'Summary of the most recent Indexing API notifications successfully received, for a given URL.',
  })
  .meta({ ref: 'UrlNotificationMetadata' })

export type UrlNotificationMetadata = z.infer<typeof UrlNotificationMetadataSchema>

export const PublishUrlNotificationResponseSchema = z
  .object({
    urlNotificationMetadata: UrlNotificationMetadataSchema.meta({
      description: 'Description of the notification events received for this URL.',
    }).exactOptional(),
  })
  .meta({ description: 'Output for PublishUrlNotification' })
  .meta({ ref: 'PublishUrlNotificationResponse' })

export type PublishUrlNotificationResponse = z.infer<typeof PublishUrlNotificationResponseSchema>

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
