import { Type, Codec, type Static } from 'typebox'

export const UrlNotificationSchema = Type.Object(
  {
    notifyTime: Type.Optional(
      Type.String({
        description:
          'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('URL_NOTIFICATION_TYPE_UNSPECIFIED'),
          Type.Literal('URL_UPDATED'),
          Type.Literal('URL_DELETED'),
        ],
        { description: 'The URL life cycle event that Google is being notified about.' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
      }),
    ),
  },
  {
    description:
      '`UrlNotification` is the resource used in all Indexing API calls. It describes one event in the life cycle of a Web Document.',
  },
)

export type UrlNotification = Static<typeof UrlNotificationSchema>

export const UrlNotificationMetadataSchema = Type.Object(
  {
    latestRemove: Type.Optional(UrlNotificationSchema),
    latestUpdate: Type.Optional(UrlNotificationSchema),
    url: Type.Optional(Type.String({ description: 'URL to which this metadata refers.' })),
  },
  {
    description:
      'Summary of the most recent Indexing API notifications successfully received, for a given URL.',
  },
)

export type UrlNotificationMetadata = Static<typeof UrlNotificationMetadataSchema>

export const PublishUrlNotificationResponseSchema = Type.Object(
  { urlNotificationMetadata: Type.Optional(UrlNotificationMetadataSchema) },
  { description: 'Output for PublishUrlNotification' },
)

export type PublishUrlNotificationResponse = Static<typeof PublishUrlNotificationResponseSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()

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
