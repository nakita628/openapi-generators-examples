import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema = type({
  'entries?': type('string[]').describe(
    'The data entries in a CSV file row, as a string array rather than a single comma-separated string.',
  ),
}).describe('A representation of a single data row in a CSV file.')

export type GoogleCloudAdvisorynotificationsV1CsvCsvRow =
  typeof GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema.infer

export const GoogleCloudAdvisorynotificationsV1CsvSchema = type({
  'dataRows?': type(GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema)
    .array()
    .describe(
      'The list of data rows in a CSV file, as string arrays rather than as a single comma-separated string.',
    ),
  'headers?': type('string[]').describe('The list of headers for data columns in a CSV file.'),
}).describe(
  'A representation of a CSV file attachment, as a list of column headers and a list of data rows.',
)

export type GoogleCloudAdvisorynotificationsV1Csv =
  typeof GoogleCloudAdvisorynotificationsV1CsvSchema.infer

export const GoogleCloudAdvisorynotificationsV1AttachmentSchema = type({
  'csv?': GoogleCloudAdvisorynotificationsV1CsvSchema.describe(
    'A CSV file attachment. Max size is 10 MB.',
  ),
  'displayName?': type('string').describe('The title of the attachment.'),
}).describe('Attachment with specific information about the issue.')

export type GoogleCloudAdvisorynotificationsV1Attachment =
  typeof GoogleCloudAdvisorynotificationsV1AttachmentSchema.infer

export const GoogleCloudAdvisorynotificationsV1TextSchema = type({
  'enText?': type('string').describe('The English copy.'),
  'localizationState?': type(
    "'LOCALIZATION_STATE_UNSPECIFIED' | 'LOCALIZATION_STATE_NOT_APPLICABLE' | 'LOCALIZATION_STATE_PENDING' | 'LOCALIZATION_STATE_COMPLETED'",
  ).describe('Status of the localization.'),
  'localizedText?': type('string').describe('The requested localized copy (if applicable).'),
}).describe('A text object containing the English text and its localized copies.')

export type GoogleCloudAdvisorynotificationsV1Text =
  typeof GoogleCloudAdvisorynotificationsV1TextSchema.infer

export const GoogleCloudAdvisorynotificationsV1MessageBodySchema = type({
  'text?': GoogleCloudAdvisorynotificationsV1TextSchema.describe(
    'The text content of the message body.',
  ),
}).describe('A message body containing text.')

export type GoogleCloudAdvisorynotificationsV1MessageBody =
  typeof GoogleCloudAdvisorynotificationsV1MessageBodySchema.infer

export const GoogleCloudAdvisorynotificationsV1MessageSchema = type({
  'attachments?': type(GoogleCloudAdvisorynotificationsV1AttachmentSchema)
    .array()
    .describe('The attachments to download.'),
  'body?': GoogleCloudAdvisorynotificationsV1MessageBodySchema.describe('The message content.'),
  'createTime?': type('string').describe('The Message creation timestamp.'),
  'localizationTime?': type('string').describe('Time when Message was localized'),
}).describe('A message which contains notification details.')

export type GoogleCloudAdvisorynotificationsV1Message =
  typeof GoogleCloudAdvisorynotificationsV1MessageSchema.infer

export const GoogleCloudAdvisorynotificationsV1SubjectSchema = type({
  'text?': GoogleCloudAdvisorynotificationsV1TextSchema.describe('The text content.'),
}).describe('A subject line of a notification.')

export type GoogleCloudAdvisorynotificationsV1Subject =
  typeof GoogleCloudAdvisorynotificationsV1SubjectSchema.infer

export const GoogleCloudAdvisorynotificationsV1NotificationSchema = type({
  'createTime?': type('string').describe('Output only. Time the notification was created.'),
  'messages?': type(GoogleCloudAdvisorynotificationsV1MessageSchema)
    .array()
    .describe('A list of messages in the notification.'),
  'name?': type('string').describe(
    'The resource name of the notification. Format: organizations/{organization}/locations/{location}/notifications/{notification}.',
  ),
  'notificationType?': type(
    "'NOTIFICATION_TYPE_UNSPECIFIED' | 'NOTIFICATION_TYPE_SECURITY_PRIVACY_ADVISORY' | 'NOTIFICATION_TYPE_SENSITIVE_ACTIONS'",
  ).describe('Type of notification'),
  'subject?': GoogleCloudAdvisorynotificationsV1SubjectSchema.describe(
    'The subject line of the notification.',
  ),
}).describe('A notification object for notifying customers about security and privacy issues.')

export type GoogleCloudAdvisorynotificationsV1Notification =
  typeof GoogleCloudAdvisorynotificationsV1NotificationSchema.infer

export const GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'notifications?': type(GoogleCloudAdvisorynotificationsV1NotificationSchema)
    .array()
    .describe('List of notifications under a given parent.'),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Estimation of a total number of notifications.',
  ),
}).describe('Response of ListNotifications endpoint.')

export type GoogleCloudAdvisorynotificationsV1ListNotificationsResponse =
  typeof GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema.infer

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
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'languageCode?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudAdvisorynotificationsV1NotificationSchema['~standard'] },
})

export const getV1ParentNotificationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'NOTIFICATION_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema['~standard'],
  },
})
