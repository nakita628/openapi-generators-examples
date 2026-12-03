import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(
        v.array(v.string()),
        v.description(
          'The data entries in a CSV file row, as a string array rather than a single comma-separated string.',
        ),
      ),
    }),
  ),
  v.description('A representation of a single data row in a CSV file.'),
)

export type GoogleCloudAdvisorynotificationsV1CsvCsvRow = v.InferOutput<
  typeof GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema
>

export const GoogleCloudAdvisorynotificationsV1CsvSchema = v.pipe(
  v.partial(
    v.object({
      dataRows: v.pipe(
        v.array(GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema),
        v.description(
          'The list of data rows in a CSV file, as string arrays rather than as a single comma-separated string.',
        ),
      ),
      headers: v.pipe(
        v.array(v.string()),
        v.description('The list of headers for data columns in a CSV file.'),
      ),
    }),
  ),
  v.description(
    'A representation of a CSV file attachment, as a list of column headers and a list of data rows.',
  ),
)

export type GoogleCloudAdvisorynotificationsV1Csv = v.InferOutput<
  typeof GoogleCloudAdvisorynotificationsV1CsvSchema
>

export const GoogleCloudAdvisorynotificationsV1AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      csv: v.pipe(
        GoogleCloudAdvisorynotificationsV1CsvSchema,
        v.description('A CSV file attachment. Max size is 10 MB.'),
      ),
      displayName: v.pipe(v.string(), v.description('The title of the attachment.')),
    }),
  ),
  v.description('Attachment with specific information about the issue.'),
)

export type GoogleCloudAdvisorynotificationsV1Attachment = v.InferOutput<
  typeof GoogleCloudAdvisorynotificationsV1AttachmentSchema
>

export const GoogleCloudAdvisorynotificationsV1TextSchema = v.pipe(
  v.partial(
    v.object({
      enText: v.pipe(v.string(), v.description('The English copy.')),
      localizationState: v.pipe(
        v.picklist([
          'LOCALIZATION_STATE_UNSPECIFIED',
          'LOCALIZATION_STATE_NOT_APPLICABLE',
          'LOCALIZATION_STATE_PENDING',
          'LOCALIZATION_STATE_COMPLETED',
        ]),
        v.description('Status of the localization.'),
      ),
      localizedText: v.pipe(
        v.string(),
        v.description('The requested localized copy (if applicable).'),
      ),
    }),
  ),
  v.description('A text object containing the English text and its localized copies.'),
)

export type GoogleCloudAdvisorynotificationsV1Text = v.InferOutput<
  typeof GoogleCloudAdvisorynotificationsV1TextSchema
>

export const GoogleCloudAdvisorynotificationsV1MessageBodySchema = v.pipe(
  v.partial(
    v.object({
      text: v.pipe(
        GoogleCloudAdvisorynotificationsV1TextSchema,
        v.description('The text content of the message body.'),
      ),
    }),
  ),
  v.description('A message body containing text.'),
)

export type GoogleCloudAdvisorynotificationsV1MessageBody = v.InferOutput<
  typeof GoogleCloudAdvisorynotificationsV1MessageBodySchema
>

export const GoogleCloudAdvisorynotificationsV1MessageSchema = v.pipe(
  v.partial(
    v.object({
      attachments: v.pipe(
        v.array(GoogleCloudAdvisorynotificationsV1AttachmentSchema),
        v.description('The attachments to download.'),
      ),
      body: v.pipe(
        GoogleCloudAdvisorynotificationsV1MessageBodySchema,
        v.description('The message content.'),
      ),
      createTime: v.pipe(v.string(), v.description('The Message creation timestamp.')),
      localizationTime: v.pipe(v.string(), v.description('Time when Message was localized')),
    }),
  ),
  v.description('A message which contains notification details.'),
)

export type GoogleCloudAdvisorynotificationsV1Message = v.InferOutput<
  typeof GoogleCloudAdvisorynotificationsV1MessageSchema
>

export const GoogleCloudAdvisorynotificationsV1SubjectSchema = v.pipe(
  v.partial(
    v.object({
      text: v.pipe(
        GoogleCloudAdvisorynotificationsV1TextSchema,
        v.description('The text content.'),
      ),
    }),
  ),
  v.description('A subject line of a notification.'),
)

export type GoogleCloudAdvisorynotificationsV1Subject = v.InferOutput<
  typeof GoogleCloudAdvisorynotificationsV1SubjectSchema
>

export const GoogleCloudAdvisorynotificationsV1NotificationSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time the notification was created.'),
        v.metadata({ readOnly: true }),
      ),
      messages: v.pipe(
        v.array(GoogleCloudAdvisorynotificationsV1MessageSchema),
        v.description('A list of messages in the notification.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the notification. Format: organizations/{organization}/locations/{location}/notifications/{notification}.',
        ),
      ),
      notificationType: v.pipe(
        v.picklist([
          'NOTIFICATION_TYPE_UNSPECIFIED',
          'NOTIFICATION_TYPE_SECURITY_PRIVACY_ADVISORY',
          'NOTIFICATION_TYPE_SENSITIVE_ACTIONS',
        ]),
        v.description('Type of notification'),
      ),
      subject: v.pipe(
        GoogleCloudAdvisorynotificationsV1SubjectSchema,
        v.description('The subject line of the notification.'),
      ),
    }),
  ),
  v.description('A notification object for notifying customers about security and privacy issues.'),
)

export type GoogleCloudAdvisorynotificationsV1Notification = v.InferOutput<
  typeof GoogleCloudAdvisorynotificationsV1NotificationSchema
>

export const GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      notifications: v.pipe(
        v.array(GoogleCloudAdvisorynotificationsV1NotificationSchema),
        v.description('List of notifications under a given parent.'),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Estimation of a total number of notifications.'),
      ),
    }),
  ),
  v.description('Response of ListNotifications endpoint.'),
)

export type GoogleCloudAdvisorynotificationsV1ListNotificationsResponse = v.InferOutput<
  typeof GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      languageCode: v.string(),
    }),
  ),
  response: GoogleCloudAdvisorynotificationsV1NotificationSchema,
})

export const getV1ParentNotificationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist(['NOTIFICATION_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema,
})
