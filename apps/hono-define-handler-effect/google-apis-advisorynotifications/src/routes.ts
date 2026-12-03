import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The data entries in a CSV file row, as a string array rather than a single comma-separated string.',
    }),
  ),
}).annotate({ description: 'A representation of a single data row in a CSV file.' })

export type GoogleCloudAdvisorynotificationsV1CsvCsvRow = Schema.Schema.Type<
  typeof GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema
>

export const GoogleCloudAdvisorynotificationsV1CsvSchema = Schema.Struct({
  dataRows: Schema.optionalKey(
    Schema.Array(GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema).annotate({
      description:
        'The list of data rows in a CSV file, as string arrays rather than as a single comma-separated string.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of headers for data columns in a CSV file.',
    }),
  ),
}).annotate({
  description:
    'A representation of a CSV file attachment, as a list of column headers and a list of data rows.',
})

export type GoogleCloudAdvisorynotificationsV1Csv = Schema.Schema.Type<
  typeof GoogleCloudAdvisorynotificationsV1CsvSchema
>

export const GoogleCloudAdvisorynotificationsV1AttachmentSchema = Schema.Struct({
  csv: Schema.optionalKey(
    GoogleCloudAdvisorynotificationsV1CsvSchema.annotate({
      description: 'A CSV file attachment. Max size is 10 MB.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the attachment.' }),
  ),
}).annotate({ description: 'Attachment with specific information about the issue.' })

export type GoogleCloudAdvisorynotificationsV1Attachment = Schema.Schema.Type<
  typeof GoogleCloudAdvisorynotificationsV1AttachmentSchema
>

export const GoogleCloudAdvisorynotificationsV1TextSchema = Schema.Struct({
  enText: Schema.optionalKey(Schema.String.annotate({ description: 'The English copy.' })),
  localizationState: Schema.optionalKey(
    Schema.Literals([
      'LOCALIZATION_STATE_UNSPECIFIED',
      'LOCALIZATION_STATE_NOT_APPLICABLE',
      'LOCALIZATION_STATE_PENDING',
      'LOCALIZATION_STATE_COMPLETED',
    ]).annotate({ description: 'Status of the localization.' }),
  ),
  localizedText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The requested localized copy (if applicable).' }),
  ),
}).annotate({ description: 'A text object containing the English text and its localized copies.' })

export type GoogleCloudAdvisorynotificationsV1Text = Schema.Schema.Type<
  typeof GoogleCloudAdvisorynotificationsV1TextSchema
>

export const GoogleCloudAdvisorynotificationsV1MessageBodySchema = Schema.Struct({
  text: Schema.optionalKey(
    GoogleCloudAdvisorynotificationsV1TextSchema.annotate({
      description: 'The text content of the message body.',
    }),
  ),
}).annotate({ description: 'A message body containing text.' })

export type GoogleCloudAdvisorynotificationsV1MessageBody = Schema.Schema.Type<
  typeof GoogleCloudAdvisorynotificationsV1MessageBodySchema
>

export const GoogleCloudAdvisorynotificationsV1MessageSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Array(GoogleCloudAdvisorynotificationsV1AttachmentSchema).annotate({
      description: 'The attachments to download.',
    }),
  ),
  body: Schema.optionalKey(
    GoogleCloudAdvisorynotificationsV1MessageBodySchema.annotate({
      description: 'The message content.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Message creation timestamp.' }),
  ),
  localizationTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when Message was localized' }),
  ),
}).annotate({ description: 'A message which contains notification details.' })

export type GoogleCloudAdvisorynotificationsV1Message = Schema.Schema.Type<
  typeof GoogleCloudAdvisorynotificationsV1MessageSchema
>

export const GoogleCloudAdvisorynotificationsV1SubjectSchema = Schema.Struct({
  text: Schema.optionalKey(
    GoogleCloudAdvisorynotificationsV1TextSchema.annotate({ description: 'The text content.' }),
  ),
}).annotate({ description: 'A subject line of a notification.' })

export type GoogleCloudAdvisorynotificationsV1Subject = Schema.Schema.Type<
  typeof GoogleCloudAdvisorynotificationsV1SubjectSchema
>

export const GoogleCloudAdvisorynotificationsV1NotificationSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the notification was created.',
      readOnly: true,
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(GoogleCloudAdvisorynotificationsV1MessageSchema).annotate({
      description: 'A list of messages in the notification.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the notification. Format: organizations/{organization}/locations/{location}/notifications/{notification}.',
    }),
  ),
  notificationType: Schema.optionalKey(
    Schema.Literals([
      'NOTIFICATION_TYPE_UNSPECIFIED',
      'NOTIFICATION_TYPE_SECURITY_PRIVACY_ADVISORY',
      'NOTIFICATION_TYPE_SENSITIVE_ACTIONS',
    ]).annotate({ description: 'Type of notification' }),
  ),
  subject: Schema.optionalKey(
    GoogleCloudAdvisorynotificationsV1SubjectSchema.annotate({
      description: 'The subject line of the notification.',
    }),
  ),
}).annotate({
  description: 'A notification object for notifying customers about security and privacy issues.',
})

export type GoogleCloudAdvisorynotificationsV1Notification = Schema.Schema.Type<
  typeof GoogleCloudAdvisorynotificationsV1NotificationSchema
>

export const GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  notifications: Schema.optionalKey(
    Schema.Array(GoogleCloudAdvisorynotificationsV1NotificationSchema).annotate({
      description: 'List of notifications under a given parent.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Estimation of a total number of notifications.',
    }),
  ),
}).annotate({ description: 'Response of ListNotifications endpoint.' })

export type GoogleCloudAdvisorynotificationsV1ListNotificationsResponse = Schema.Schema.Type<
  typeof GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema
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

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      languageCode: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudAdvisorynotificationsV1NotificationSchema),
})

export const getV1ParentNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['NOTIFICATION_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema,
  ),
})
