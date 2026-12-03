import { type } from 'arktype'

export const GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema = type({
  'entries?': type('string[]').describe(
    'The data entries in a CSV file row, as a string array rather than a single comma-separated string.',
  ),
}).describe('A representation of a single data row in a CSV file.')

export type GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema =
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

export type GoogleCloudAdvisorynotificationsV1CsvSchema =
  typeof GoogleCloudAdvisorynotificationsV1CsvSchema.infer

export const GoogleCloudAdvisorynotificationsV1AttachmentSchema = type({
  'csv?': GoogleCloudAdvisorynotificationsV1CsvSchema.describe(
    'A CSV file attachment. Max size is 10 MB.',
  ),
  'displayName?': type('string').describe('The title of the attachment.'),
}).describe('Attachment with specific information about the issue.')

export type GoogleCloudAdvisorynotificationsV1AttachmentSchema =
  typeof GoogleCloudAdvisorynotificationsV1AttachmentSchema.infer

export const GoogleCloudAdvisorynotificationsV1TextSchema = type({
  'enText?': type('string').describe('The English copy.'),
  'localizationState?': type(
    "'LOCALIZATION_STATE_UNSPECIFIED' | 'LOCALIZATION_STATE_NOT_APPLICABLE' | 'LOCALIZATION_STATE_PENDING' | 'LOCALIZATION_STATE_COMPLETED'",
  ).describe('Status of the localization.'),
  'localizedText?': type('string').describe('The requested localized copy (if applicable).'),
}).describe('A text object containing the English text and its localized copies.')

export type GoogleCloudAdvisorynotificationsV1TextSchema =
  typeof GoogleCloudAdvisorynotificationsV1TextSchema.infer

export const GoogleCloudAdvisorynotificationsV1MessageBodySchema = type({
  'text?': GoogleCloudAdvisorynotificationsV1TextSchema.describe(
    'The text content of the message body.',
  ),
}).describe('A message body containing text.')

export type GoogleCloudAdvisorynotificationsV1MessageBodySchema =
  typeof GoogleCloudAdvisorynotificationsV1MessageBodySchema.infer

export const GoogleCloudAdvisorynotificationsV1MessageSchema = type({
  'attachments?': type(GoogleCloudAdvisorynotificationsV1AttachmentSchema)
    .array()
    .describe('The attachments to download.'),
  'body?': GoogleCloudAdvisorynotificationsV1MessageBodySchema.describe('The message content.'),
  'createTime?': type('string').describe('The Message creation timestamp.'),
  'localizationTime?': type('string').describe('Time when Message was localized'),
}).describe('A message which contains notification details.')

export type GoogleCloudAdvisorynotificationsV1MessageSchema =
  typeof GoogleCloudAdvisorynotificationsV1MessageSchema.infer

export const GoogleCloudAdvisorynotificationsV1SubjectSchema = type({
  'text?': GoogleCloudAdvisorynotificationsV1TextSchema.describe('The text content.'),
}).describe('A subject line of a notification.')

export type GoogleCloudAdvisorynotificationsV1SubjectSchema =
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

export type GoogleCloudAdvisorynotificationsV1NotificationSchema =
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

export type GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema =
  typeof GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema.infer
