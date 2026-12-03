import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The data entries in a CSV file row, as a string array rather than a single comma-separated string.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAdvisorynotificationsV1CsvCsvRow',
    description: 'A representation of a single data row in a CSV file.',
  },
)

export type GoogleCloudAdvisorynotificationsV1CsvCsvRow = Static<
  typeof GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema
>

export const GoogleCloudAdvisorynotificationsV1CsvSchema = Type.Object(
  {
    dataRows: Type.Optional(
      Type.Array(GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema, {
        description:
          'The list of data rows in a CSV file, as string arrays rather than as a single comma-separated string.',
      }),
    ),
    headers: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of headers for data columns in a CSV file.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAdvisorynotificationsV1Csv',
    description:
      'A representation of a CSV file attachment, as a list of column headers and a list of data rows.',
  },
)

export type GoogleCloudAdvisorynotificationsV1Csv = Static<
  typeof GoogleCloudAdvisorynotificationsV1CsvSchema
>

export const GoogleCloudAdvisorynotificationsV1AttachmentSchema = Type.Object(
  {
    csv: Type.Optional(GoogleCloudAdvisorynotificationsV1CsvSchema),
    displayName: Type.Optional(Type.String({ description: 'The title of the attachment.' })),
  },
  {
    ref: 'GoogleCloudAdvisorynotificationsV1Attachment',
    description: 'Attachment with specific information about the issue.',
  },
)

export type GoogleCloudAdvisorynotificationsV1Attachment = Static<
  typeof GoogleCloudAdvisorynotificationsV1AttachmentSchema
>

export const GoogleCloudAdvisorynotificationsV1TextSchema = Type.Object(
  {
    enText: Type.Optional(Type.String({ description: 'The English copy.' })),
    localizationState: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOCALIZATION_STATE_UNSPECIFIED'),
          Type.Literal('LOCALIZATION_STATE_NOT_APPLICABLE'),
          Type.Literal('LOCALIZATION_STATE_PENDING'),
          Type.Literal('LOCALIZATION_STATE_COMPLETED'),
        ],
        { description: 'Status of the localization.' },
      ),
    ),
    localizedText: Type.Optional(
      Type.String({ description: 'The requested localized copy (if applicable).' }),
    ),
  },
  {
    ref: 'GoogleCloudAdvisorynotificationsV1Text',
    description: 'A text object containing the English text and its localized copies.',
  },
)

export type GoogleCloudAdvisorynotificationsV1Text = Static<
  typeof GoogleCloudAdvisorynotificationsV1TextSchema
>

export const GoogleCloudAdvisorynotificationsV1MessageBodySchema = Type.Object(
  { text: Type.Optional(GoogleCloudAdvisorynotificationsV1TextSchema) },
  {
    ref: 'GoogleCloudAdvisorynotificationsV1MessageBody',
    description: 'A message body containing text.',
  },
)

export type GoogleCloudAdvisorynotificationsV1MessageBody = Static<
  typeof GoogleCloudAdvisorynotificationsV1MessageBodySchema
>

export const GoogleCloudAdvisorynotificationsV1MessageSchema = Type.Object(
  {
    attachments: Type.Optional(
      Type.Array(GoogleCloudAdvisorynotificationsV1AttachmentSchema, {
        description: 'The attachments to download.',
      }),
    ),
    body: Type.Optional(GoogleCloudAdvisorynotificationsV1MessageBodySchema),
    createTime: Type.Optional(Type.String({ description: 'The Message creation timestamp.' })),
    localizationTime: Type.Optional(
      Type.String({ description: 'Time when Message was localized' }),
    ),
  },
  {
    ref: 'GoogleCloudAdvisorynotificationsV1Message',
    description: 'A message which contains notification details.',
  },
)

export type GoogleCloudAdvisorynotificationsV1Message = Static<
  typeof GoogleCloudAdvisorynotificationsV1MessageSchema
>

export const GoogleCloudAdvisorynotificationsV1SubjectSchema = Type.Object(
  { text: Type.Optional(GoogleCloudAdvisorynotificationsV1TextSchema) },
  {
    ref: 'GoogleCloudAdvisorynotificationsV1Subject',
    description: 'A subject line of a notification.',
  },
)

export type GoogleCloudAdvisorynotificationsV1Subject = Static<
  typeof GoogleCloudAdvisorynotificationsV1SubjectSchema
>

export const GoogleCloudAdvisorynotificationsV1NotificationSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time the notification was created.',
        readOnly: true,
      }),
    ),
    messages: Type.Optional(
      Type.Array(GoogleCloudAdvisorynotificationsV1MessageSchema, {
        description: 'A list of messages in the notification.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the notification. Format: organizations/{organization}/locations/{location}/notifications/{notification}.',
      }),
    ),
    notificationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NOTIFICATION_TYPE_UNSPECIFIED'),
          Type.Literal('NOTIFICATION_TYPE_SECURITY_PRIVACY_ADVISORY'),
          Type.Literal('NOTIFICATION_TYPE_SENSITIVE_ACTIONS'),
        ],
        { description: 'Type of notification' },
      ),
    ),
    subject: Type.Optional(GoogleCloudAdvisorynotificationsV1SubjectSchema),
  },
  {
    ref: 'GoogleCloudAdvisorynotificationsV1Notification',
    description: 'A notification object for notifying customers about security and privacy issues.',
  },
)

export type GoogleCloudAdvisorynotificationsV1Notification = Static<
  typeof GoogleCloudAdvisorynotificationsV1NotificationSchema
>

export const GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    notifications: Type.Optional(
      Type.Array(GoogleCloudAdvisorynotificationsV1NotificationSchema, {
        description: 'List of notifications under a given parent.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({ description: 'Estimation of a total number of notifications.' }),
    ),
  },
  {
    ref: 'GoogleCloudAdvisorynotificationsV1ListNotificationsResponse',
    description: 'Response of ListNotifications endpoint.',
  },
)

export type GoogleCloudAdvisorynotificationsV1ListNotificationsResponse = Static<
  typeof GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
