import { t } from 'elysia'

export const GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(t.String(), {
        description:
          'The data entries in a CSV file row, as a string array rather than a single comma-separated string.',
      }),
    ),
  },
  { description: 'A representation of a single data row in a CSV file.' },
)

export const GoogleCloudAdvisorynotificationsV1CsvSchema = t.Object(
  {
    dataRows: t.Optional(
      t.Array(GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema, {
        description:
          'The list of data rows in a CSV file, as string arrays rather than as a single comma-separated string.',
      }),
    ),
    headers: t.Optional(
      t.Array(t.String(), { description: 'The list of headers for data columns in a CSV file.' }),
    ),
  },
  {
    description:
      'A representation of a CSV file attachment, as a list of column headers and a list of data rows.',
  },
)

export const GoogleCloudAdvisorynotificationsV1AttachmentSchema = t.Object(
  {
    csv: t.Optional(GoogleCloudAdvisorynotificationsV1CsvSchema),
    displayName: t.Optional(t.String({ description: 'The title of the attachment.' })),
  },
  { description: 'Attachment with specific information about the issue.' },
)

export const GoogleCloudAdvisorynotificationsV1TextSchema = t.Object(
  {
    enText: t.Optional(t.String({ description: 'The English copy.' })),
    localizationState: t.Optional(
      t.UnionEnum(
        [
          'LOCALIZATION_STATE_UNSPECIFIED',
          'LOCALIZATION_STATE_NOT_APPLICABLE',
          'LOCALIZATION_STATE_PENDING',
          'LOCALIZATION_STATE_COMPLETED',
        ],
        { description: 'Status of the localization.', default: undefined },
      ),
    ),
    localizedText: t.Optional(
      t.String({ description: 'The requested localized copy (if applicable).' }),
    ),
  },
  { description: 'A text object containing the English text and its localized copies.' },
)

export const GoogleCloudAdvisorynotificationsV1MessageBodySchema = t.Object(
  { text: t.Optional(GoogleCloudAdvisorynotificationsV1TextSchema) },
  { description: 'A message body containing text.' },
)

export const GoogleCloudAdvisorynotificationsV1MessageSchema = t.Object(
  {
    attachments: t.Optional(
      t.Array(GoogleCloudAdvisorynotificationsV1AttachmentSchema, {
        description: 'The attachments to download.',
      }),
    ),
    body: t.Optional(GoogleCloudAdvisorynotificationsV1MessageBodySchema),
    createTime: t.Optional(t.String({ description: 'The Message creation timestamp.' })),
    localizationTime: t.Optional(t.String({ description: 'Time when Message was localized' })),
  },
  { description: 'A message which contains notification details.' },
)

export const GoogleCloudAdvisorynotificationsV1SubjectSchema = t.Object(
  { text: t.Optional(GoogleCloudAdvisorynotificationsV1TextSchema) },
  { description: 'A subject line of a notification.' },
)

export const GoogleCloudAdvisorynotificationsV1NotificationSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time the notification was created.', readOnly: true }),
    ),
    messages: t.Optional(
      t.Array(GoogleCloudAdvisorynotificationsV1MessageSchema, {
        description: 'A list of messages in the notification.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the notification. Format: organizations/{organization}/locations/{location}/notifications/{notification}.',
      }),
    ),
    notificationType: t.Optional(
      t.UnionEnum(
        [
          'NOTIFICATION_TYPE_UNSPECIFIED',
          'NOTIFICATION_TYPE_SECURITY_PRIVACY_ADVISORY',
          'NOTIFICATION_TYPE_SENSITIVE_ACTIONS',
        ],
        { description: 'Type of notification', default: undefined },
      ),
    ),
    subject: t.Optional(GoogleCloudAdvisorynotificationsV1SubjectSchema),
  },
  {
    description: 'A notification object for notifying customers about security and privacy issues.',
  },
)

export const GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    notifications: t.Optional(
      t.Array(GoogleCloudAdvisorynotificationsV1NotificationSchema, {
        description: 'List of notifications under a given parent.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Estimation of a total number of notifications.',
      }),
    ),
  },
  { description: 'Response of ListNotifications endpoint.' },
)
