import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const UrlNotificationSchema = Schema.Struct({
  notifyTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['URL_NOTIFICATION_TYPE_UNSPECIFIED', 'URL_UPDATED', 'URL_DELETED']).annotate({
      description: 'The URL life cycle event that Google is being notified about.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
    }),
  ),
})
  .annotate({
    description:
      '`UrlNotification` is the resource used in all Indexing API calls. It describes one event in the life cycle of a Web Document.',
  })
  .annotate({ identifier: 'UrlNotification' })

export type UrlNotification = Schema.Schema.Type<typeof UrlNotificationSchema>

export const UrlNotificationMetadataSchema = Schema.Struct({
  latestRemove: Schema.optionalKey(
    UrlNotificationSchema.annotate({
      description: 'Latest notification received with type `URL_REMOVED`.',
    }),
  ),
  latestUpdate: Schema.optionalKey(
    UrlNotificationSchema.annotate({
      description: 'Latest notification received with type `URL_UPDATED`.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to which this metadata refers.' }),
  ),
})
  .annotate({
    description:
      'Summary of the most recent Indexing API notifications successfully received, for a given URL.',
  })
  .annotate({ identifier: 'UrlNotificationMetadata' })

export type UrlNotificationMetadata = Schema.Schema.Type<typeof UrlNotificationMetadataSchema>

export const PublishUrlNotificationResponseSchema = Schema.Struct({
  urlNotificationMetadata: Schema.optionalKey(
    UrlNotificationMetadataSchema.annotate({
      description: 'Description of the notification events received for this URL.',
    }),
  ),
})
  .annotate({ description: 'Output for PublishUrlNotification' })
  .annotate({ identifier: 'PublishUrlNotificationResponse' })

export type PublishUrlNotificationResponse = Schema.Schema.Type<
  typeof PublishUrlNotificationResponseSchema
>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
