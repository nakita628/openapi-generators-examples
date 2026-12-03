import { defineHandler } from 'hono/factory'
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
}).annotate({
  description:
    '`UrlNotification` is the resource used in all Indexing API calls. It describes one event in the life cycle of a Web Document.',
})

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
}).annotate({
  description:
    'Summary of the most recent Indexing API notifications successfully received, for a given URL.',
})

export type UrlNotificationMetadata = Schema.Schema.Type<typeof UrlNotificationMetadataSchema>

export const PublishUrlNotificationResponseSchema = Schema.Struct({
  urlNotificationMetadata: Schema.optionalKey(
    UrlNotificationMetadataSchema.annotate({
      description: 'Description of the notification events received for this URL.',
    }),
  ),
}).annotate({ description: 'Output for PublishUrlNotification' })

export type PublishUrlNotificationResponse = Schema.Schema.Type<
  typeof PublishUrlNotificationResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UrlNotificationMetadataSchema),
})

export const postV3UrlNotificationsPublishHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UrlNotificationSchema),
  response: Schema.toStandardSchemaV1(PublishUrlNotificationResponseSchema),
})
