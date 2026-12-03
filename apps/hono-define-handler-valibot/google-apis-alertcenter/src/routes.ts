import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountSuspensionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      abuseReason: v.pipe(
        v.picklist([
          'ACCOUNT_SUSPENSION_ABUSE_REASON_UNSPECIFIED',
          'TOS_VIOLATION',
          'SPAM',
          'PHISHING',
          'TRAFFIC_PUMPING',
          'FRAUD',
          'NUMBER_HARVESTING',
          'PAYMENTS_FRAUD',
          'UNWANTED_CONTENT',
        ]),
        v.description('The reason why this account is receiving an account suspension warning.'),
      ),
      productName: v.pipe(
        v.string(),
        v.description(
          'The name of the product being abused. This is restricted to only the following values: "Gmail" "Google Workspace" "Payments" "Voice" "YouTube" "Other"',
        ),
      ),
    }),
  ),
  v.description('Details about why an account is receiving an account suspension warning.'),
)

export type AccountSuspensionDetails = v.InferOutput<typeof AccountSuspensionDetailsSchema>

export const AccountSuspensionWarningSchema = v.pipe(
  v.partial(
    v.object({
      appealWindow: v.pipe(
        v.string(),
        v.description(
          'The amount of time remaining to appeal an imminent suspension. After this window has elapsed, the account will be suspended. Only populated if the account suspension is in WARNING state.',
        ),
      ),
      state: v.pipe(
        v.picklist([
          'ACCOUNT_SUSPENSION_WARNING_STATE_UNSPECIFIED',
          'WARNING',
          'SUSPENDED',
          'APPEAL_APPROVED',
          'APPEAL_SUBMITTED',
        ]),
        v.description('Account suspension warning state.'),
      ),
      suspensionDetails: v.pipe(
        v.array(AccountSuspensionDetailsSchema),
        v.description('Details about why an account is being suspended.'),
      ),
    }),
  ),
  v.description("LINT.IfChange A warning that the customer's account is about to be suspended."),
)

export type AccountSuspensionWarning = v.InferOutput<typeof AccountSuspensionWarningSchema>

export const LoginDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ipAddress: v.pipe(
        v.string(),
        v.description(
          'Optional. The human-readable IP address (for example, `11.22.33.44`) that is associated with the warning event.',
        ),
      ),
      loginTime: v.pipe(
        v.string(),
        v.description(
          "Optional. The successful login time that is associated with the warning event. This isn't present for blocked login attempts.",
        ),
      ),
    }),
  ),
  v.description('The details of the login action.'),
)

export type LoginDetails = v.InferOutput<typeof LoginDetailsSchema>

export const AccountWarningSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('Required. The email of the user that this event belongs to.'),
      ),
      loginDetails: v.pipe(
        LoginDetailsSchema,
        v.description(
          'Optional. Details of the login action associated with the warning event. This is only available for: * Suspicious login * Suspicious login (less secure app) * Suspicious programmatic login * User suspended (suspicious activity)',
        ),
      ),
    }),
  ),
  v.description('Alerts for user account warning events.'),
)

export type AccountWarning = v.InferOutput<typeof AccountWarningSchema>

export const ActionInfoSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata related to the action.'),
)

export type ActionInfo = v.InferOutput<typeof ActionInfoSchema>

export const ActivityRuleSchema = v.pipe(
  v.partial(
    v.object({
      actionNames: v.pipe(
        v.array(v.string()),
        v.description('List of action names associated with the rule threshold.'),
      ),
      createTime: v.pipe(v.string(), v.description('Rule create timestamp.')),
      description: v.pipe(v.string(), v.description('Description of the rule.')),
      displayName: v.pipe(v.string(), v.description('Alert display name.')),
      name: v.pipe(v.string(), v.description('Rule name.')),
      query: v.pipe(
        v.string(),
        v.description('Query that is used to get the data from the associated source.'),
      ),
      supersededAlerts: v.pipe(
        v.array(v.string()),
        v.description(
          'List of alert IDs superseded by this alert. It is used to indicate that this alert is essentially extension of superseded alerts and we found the relationship after creating these alerts.',
        ),
      ),
      supersedingAlert: v.pipe(
        v.string(),
        v.description(
          'Alert ID superseding this alert. It is used to indicate that superseding alert is essentially extension of this alert and we found the relationship after creating both alerts.',
        ),
      ),
      threshold: v.pipe(v.string(), v.description('Alert threshold is for example “COUNT > 5”.')),
      triggerSource: v.pipe(
        v.string(),
        v.description(
          'The trigger sources for this rule. * GMAIL_EVENTS * DEVICE_EVENTS * USER_EVENTS',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('The timestamp of the last update to the rule.'),
      ),
      windowSize: v.pipe(
        v.string(),
        v.description('Rule window size. Possible values are 1 hour or 24 hours.'),
      ),
    }),
  ),
  v.description(
    'Alerts from Google Workspace Security Center rules service configured by an admin.',
  ),
)

export type ActivityRule = v.InferOutput<typeof ActivityRuleSchema>

export const AlertMetadataSchema = v.pipe(
  v.partial(
    v.object({
      alertId: v.pipe(v.string(), v.description('Output only. The alert identifier.')),
      assignee: v.pipe(
        v.string(),
        v.description('The email address of the user assigned to the alert.'),
      ),
      customerId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique identifier of the Google Workspace account of the customer.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of an alert metadata from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform metadata updates in order to avoid race conditions: An `etag` is returned in the response which contains alert metadata, and systems are expected to put that etag in the request to update alert metadata to ensure that their change will be applied to the same version of the alert metadata. If no `etag` is provided in the call to update alert metadata, then the existing alert metadata is overwritten blindly.',
        ),
      ),
      severity: v.pipe(
        v.string(),
        v.description(
          "The severity value of the alert. Alert Center will set this field at alert creation time, default's to an empty string when it could not be determined. The supported values for update actions on this field are the following: * HIGH * MEDIUM * LOW",
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The current status of the alert. The supported values are the following: * NOT_STARTED * IN_PROGRESS * CLOSED',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time this metadata was last updated.'),
      ),
    }),
  ),
  v.description('An alert metadata.'),
)

export type AlertMetadata = v.InferOutput<typeof AlertMetadataSchema>

export const AlertSchema = v.pipe(
  v.partial(
    v.object({
      alertId: v.pipe(
        v.string(),
        v.description('Output only. The unique identifier for the alert.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time this alert was created.'),
      ),
      customerId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique identifier of the Google Workspace account of the customer.',
        ),
      ),
      data: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Optional. The data associated with this alert, for example google.apps.alertcenter.type.DeviceCompromised.',
        ),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Output only. `True` if this alert is marked for deletion.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Optional. The time the event that caused this alert ceased being active. If provided, the end time must not be earlier than the start time. If not provided, it indicates an ongoing alert.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of an alert from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform alert updates in order to avoid race conditions: An `etag` is returned in the response which contains alerts, and systems are expected to put that etag in the request to update alert to ensure that their change will be applied to the same version of the alert. If no `etag` is provided in the call to update alert, then the existing alert is overwritten blindly.',
        ),
      ),
      metadata: v.pipe(
        AlertMetadataSchema,
        v.description('Output only. The metadata associated with this alert.'),
      ),
      securityInvestigationToolLink: v.pipe(
        v.string(),
        v.description(
          'Output only. An optional [Security Investigation Tool](https://support.google.com/a/answer/7575955) query for this alert.',
        ),
      ),
      source: v.pipe(
        v.string(),
        v.description(
          'Required. A unique identifier for the system that reported the alert. This is output only after alert is created. Supported sources are any of the following: * Google Operations * Mobile device management * Gmail phishing * Data Loss Prevention * Domain wide takeout * State sponsored attack * Google identity * Apps outage',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Required. The time the event that caused this alert was started or detected.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Required. The type of the alert. This is output only after alert is created. For a list of available alert types see [Google Workspace Alert types](https://developers.google.com/admin-sdk/alertcenter/reference/alert-types).',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time this alert was last updated.'),
      ),
    }),
  ),
  v.description('An alert affecting a customer.'),
)

export type Alert = v.InferOutput<typeof AlertSchema>

export const AlertFeedbackSchema = v.pipe(
  v.partial(
    v.object({
      alertId: v.pipe(v.string(), v.description('Output only. The alert identifier.')),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time this feedback was created.'),
      ),
      customerId: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique identifier of the Google Workspace account of the customer.',
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description('Output only. The email of the user that provided the feedback.'),
      ),
      feedbackId: v.pipe(
        v.string(),
        v.description('Output only. The unique identifier for the feedback.'),
      ),
      type: v.pipe(
        v.picklist([
          'ALERT_FEEDBACK_TYPE_UNSPECIFIED',
          'NOT_USEFUL',
          'SOMEWHAT_USEFUL',
          'VERY_USEFUL',
        ]),
        v.description('Required. The type of the feedback.'),
      ),
    }),
  ),
  v.description('A customer feedback about an alert.'),
)

export type AlertFeedback = v.InferOutput<typeof AlertFeedbackSchema>

export const ApnsCertificateExpirationInfoSchema = v.pipe(
  v.partial(
    v.object({
      appleId: v.pipe(
        v.string(),
        v.description(
          "The Apple ID used to create the certificate. It may be blank if admins didn't enter it.",
        ),
      ),
      expirationTime: v.pipe(
        v.string(),
        v.description('The expiration date of the APNS certificate.'),
      ),
      uid: v.pipe(v.string(), v.description('The UID of the certificate.')),
    }),
  ),
  v.description(
    'The explanation message associated with "APNS certificate is expiring soon" and "APNS certificate has expired" alerts.',
  ),
)

export type ApnsCertificateExpirationInfo = v.InferOutput<
  typeof ApnsCertificateExpirationInfoSchema
>

export const RequestInfoSchema = v.pipe(
  v.partial(
    v.object({
      appDeveloperEmail: v.pipe(
        v.array(v.string()),
        v.description('List of app developers who triggered notifications for above application.'),
      ),
      appKey: v.pipe(
        v.string(),
        v.description('Required. The application that requires the SQL setup.'),
      ),
      numberOfRequests: v.pipe(
        v.string(),
        v.description(
          'Required. Number of requests sent for this application to set up default SQL instance.',
        ),
      ),
    }),
  ),
  v.description('Requests for one application that needs default SQL setup.'),
)

export type RequestInfo = v.InferOutput<typeof RequestInfoSchema>

export const AppMakerSqlSetupNotificationSchema = v.pipe(
  v.partial(
    v.object({
      requestInfo: v.pipe(
        v.array(RequestInfoSchema),
        v.description('List of applications with requests for default SQL set up.'),
      ),
    }),
  ),
  v.description('Alerts from App Maker to notify admins to set up default SQL instance.'),
)

export type AppMakerSqlSetupNotification = v.InferOutput<typeof AppMakerSqlSetupNotificationSchema>

export const AppSettingsChangedSchema = v.pipe(
  v.partial(
    v.object({
      alertDetails: v.pipe(
        v.string(),
        v.description('Any other associated alert details, for example, AlertConfiguration.'),
      ),
      name: v.pipe(v.string(), v.description('Rule name')),
    }),
  ),
  v.description(
    'Alerts from AppSettingsChanged bucket Rules configured by Admin which contain the below rules. Calendar settings changed Drive settings changed Email settings changed Mobile settings changed',
  ),
)

export type AppSettingsChanged = v.InferOutput<typeof AppSettingsChangedSchema>

export const MergeInfoSchema = v.pipe(
  v.partial(
    v.object({
      newAlertId: v.pipe(
        v.string(),
        v.description(
          'Optional. New alert ID. Reference the [google.apps.alertcenter.Alert] with this ID for the current state.',
        ),
      ),
      newIncidentTrackingId: v.pipe(
        v.string(),
        v.description('The new tracking ID from the parent incident.'),
      ),
    }),
  ),
  v.description('New alert tracking numbers.'),
)

export type MergeInfo = v.InferOutput<typeof MergeInfoSchema>

export const AppsOutageSchema = v.pipe(
  v.partial(
    v.object({
      dashboardUri: v.pipe(
        v.string(),
        v.description('Link to the outage event in Google Workspace Status Dashboard'),
      ),
      incidentTrackingId: v.pipe(v.string(), v.description('Incident tracking ID.')),
      mergeInfo: v.pipe(
        MergeInfoSchema,
        v.description(
          'Indicates new alert details under which the outage is communicated. Only populated when Status is MERGED.',
        ),
      ),
      nextUpdateTime: v.pipe(
        v.string(),
        v.description('Timestamp by which the next update is expected to arrive.'),
      ),
      products: v.pipe(
        v.array(v.string()),
        v.description('List of products impacted by the outage.'),
      ),
      resolutionTime: v.pipe(
        v.string(),
        v.description(
          'Timestamp when the outage is expected to be resolved, or has confirmed resolution. Provided only when known.',
        ),
      ),
      status: v.pipe(
        v.picklist([
          'STATUS_UNSPECIFIED',
          'NEW',
          'ONGOING',
          'RESOLVED',
          'FALSE_POSITIVE',
          'PARTIALLY_RESOLVED',
          'MERGED',
          'DOWNGRADED',
        ]),
        v.description('Current outage status.'),
      ),
    }),
  ),
  v.description('An outage incident reported for a Google Workspace service.'),
)

export type AppsOutage = v.InferOutput<typeof AppsOutageSchema>

export const CsvRowSchema = v.pipe(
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

export type CsvRow = v.InferOutput<typeof CsvRowSchema>

export const CsvSchema = v.pipe(
  v.partial(
    v.object({
      dataRows: v.pipe(
        v.array(CsvRowSchema),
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

export type Csv = v.InferOutput<typeof CsvSchema>

export const AttachmentSchema = v.pipe(
  v.partial(v.object({ csv: v.pipe(CsvSchema, v.description('A CSV file attachment.')) })),
  v.description('Attachment with application-specific information about an alert.'),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const DomainIdSchema = v.pipe(
  v.partial(
    v.object({
      customerPrimaryDomain: v.pipe(
        v.string(),
        v.description('The primary domain for the customer.'),
      ),
    }),
  ),
  v.description('Domain ID of Gmail phishing alerts.'),
)

export type DomainId = v.InferOutput<typeof DomainIdSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('Display name of the user.')),
      emailAddress: v.pipe(v.string(), v.description('Email address of the user.')),
    }),
  ),
  v.description('A user.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const MaliciousEntitySchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The header from display name.')),
      entity: v.pipe(UserSchema, v.description('The actor who triggered a gmail phishing alert.')),
      fromHeader: v.pipe(v.string(), v.description('The sender email address.')),
    }),
  ),
  v.description('Entity whose actions triggered a Gmail phishing alert.'),
)

export type MaliciousEntity = v.InferOutput<typeof MaliciousEntitySchema>

export const GmailMessageInfoSchema = v.pipe(
  v.partial(
    v.object({
      attachmentsSha256Hash: v.pipe(
        v.array(v.string()),
        v.description("The `SHA256` hash of email's attachment and all MIME parts."),
      ),
      date: v.pipe(v.string(), v.description('The date of the event related to this email.')),
      md5HashMessageBody: v.pipe(v.string(), v.description('The hash of the message body text.')),
      md5HashSubject: v.pipe(
        v.string(),
        v.description("The MD5 Hash of email's subject (only available for reported emails)."),
      ),
      messageBodySnippet: v.pipe(
        v.string(),
        v.description('The snippet of the message body text (only available for reported emails).'),
      ),
      messageId: v.pipe(v.string(), v.description('The message ID.')),
      recipient: v.pipe(v.string(), v.description('The recipient of this email.')),
      sentTime: v.pipe(v.string(), v.description('The sent time of the email.')),
      subjectText: v.pipe(
        v.string(),
        v.description('The email subject text (only available for reported emails).'),
      ),
    }),
  ),
  v.description('Details of a message in phishing spike alert.'),
)

export type GmailMessageInfo = v.InferOutput<typeof GmailMessageInfoSchema>

export const BadWhitelistSchema = v.pipe(
  v.partial(
    v.object({
      domainId: v.pipe(DomainIdSchema, v.description('The domain ID.')),
      maliciousEntity: v.pipe(
        MaliciousEntitySchema,
        v.description('The entity whose actions triggered a Gmail phishing alert.'),
      ),
      messages: v.pipe(
        v.array(GmailMessageInfoSchema),
        v.description('The list of messages contained by this alert.'),
      ),
      sourceIp: v.pipe(
        v.string(),
        v.description('The source IP address of the malicious email, for example, `127.0.0.1`.'),
      ),
    }),
  ),
  v.description(
    'Alert for setting the domain or IP that malicious email comes from as whitelisted domain or IP in Gmail advanced settings.',
  ),
)

export type BadWhitelist = v.InferOutput<typeof BadWhitelistSchema>

export const BatchDeleteAlertsRequestSchema = v.pipe(
  v.partial(
    v.object({
      alertId: v.pipe(
        v.array(v.string()),
        v.description('Required. The list of alert IDs to delete.'),
      ),
      customerId: v.pipe(
        v.string(),
        v.description(
          'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
        ),
      ),
    }),
  ),
  v.description('A request to perform batch delete on alerts.'),
)

export type BatchDeleteAlertsRequest = v.InferOutput<typeof BatchDeleteAlertsRequestSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const BatchDeleteAlertsResponseSchema = v.pipe(
  v.partial(
    v.object({
      failedAlertStatus: v.pipe(
        v.record(v.string(), StatusSchema),
        v.description('The status details for each failed `alert_id`.'),
      ),
      successAlertIds: v.pipe(
        v.array(v.string()),
        v.description('The successful list of alert IDs.'),
      ),
    }),
  ),
  v.description('Response to batch delete operation on alerts.'),
)

export type BatchDeleteAlertsResponse = v.InferOutput<typeof BatchDeleteAlertsResponseSchema>

export const BatchUndeleteAlertsRequestSchema = v.pipe(
  v.partial(
    v.object({
      alertId: v.pipe(
        v.array(v.string()),
        v.description('Required. The list of alert IDs to undelete.'),
      ),
      customerId: v.pipe(
        v.string(),
        v.description(
          'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
        ),
      ),
    }),
  ),
  v.description('A request to perform batch undelete on alerts.'),
)

export type BatchUndeleteAlertsRequest = v.InferOutput<typeof BatchUndeleteAlertsRequestSchema>

export const BatchUndeleteAlertsResponseSchema = v.pipe(
  v.partial(
    v.object({
      failedAlertStatus: v.pipe(
        v.record(v.string(), StatusSchema),
        v.description('The status details for each failed `alert_id`.'),
      ),
      successAlertIds: v.pipe(
        v.array(v.string()),
        v.description('The successful list of alert IDs.'),
      ),
    }),
  ),
  v.description('Response to batch undelete operation on alerts.'),
)

export type BatchUndeleteAlertsResponse = v.InferOutput<typeof BatchUndeleteAlertsResponseSchema>

export const CloudPubsubTopicSchema = v.pipe(
  v.partial(
    v.object({
      payloadFormat: v.pipe(
        v.picklist(['PAYLOAD_FORMAT_UNSPECIFIED', 'JSON']),
        v.description(
          'Optional. The format of the payload that would be sent. If not specified the format will be JSON.',
        ),
      ),
      topicName: v.pipe(
        v.string(),
        v.description(
          'The `name` field of a Cloud Pubsub [Topic] (https://cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#Topic).',
        ),
      ),
    }),
  ),
  v.description(
    'A reference to a Cloud Pubsub topic. To register for notifications, the owner of the topic must grant `alerts-api-push-notifications@system.gserviceaccount.com` the `projects.topics.publish` permission.',
  ),
)

export type CloudPubsubTopic = v.InferOutput<typeof CloudPubsubTopicSchema>

export const DeviceCompromisedSecurityDetailSchema = v.pipe(
  v.partial(
    v.object({
      deviceCompromisedState: v.pipe(
        v.string(),
        v.description(
          'The device compromised state. Possible values are "`Compromised`" or "`Not Compromised`".',
        ),
      ),
      deviceId: v.pipe(v.string(), v.description('Required. The device ID.')),
      deviceModel: v.pipe(v.string(), v.description('The model of the device.')),
      deviceType: v.pipe(v.string(), v.description('The type of the device.')),
      iosVendorId: v.pipe(v.string(), v.description('Required for iOS, empty for others.')),
      resourceId: v.pipe(v.string(), v.description('The device resource ID.')),
      serialNumber: v.pipe(v.string(), v.description('The serial number of the device.')),
    }),
  ),
  v.description('Detailed information of a single MDM device compromised event.'),
)

export type DeviceCompromisedSecurityDetail = v.InferOutput<
  typeof DeviceCompromisedSecurityDetailSchema
>

export const DeviceCompromisedSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('The email of the user this alert was created for.')),
      events: v.pipe(
        v.array(DeviceCompromisedSecurityDetailSchema),
        v.description('Required. The list of security events.'),
      ),
    }),
  ),
  v.description('A mobile device compromised alert. Derived from audit logs.'),
)

export type DeviceCompromised = v.InferOutput<typeof DeviceCompromisedSchema>

export const PredefinedDetectorInfoSchema = v.pipe(
  v.partial(
    v.object({
      detectorName: v.pipe(
        v.string(),
        v.description('Name that uniquely identifies the detector.'),
      ),
    }),
  ),
  v.description('Detector provided by Google.'),
)

export type PredefinedDetectorInfo = v.InferOutput<typeof PredefinedDetectorInfoSchema>

export const UserDefinedDetectorInfoSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('Display name of the detector.')),
      resourceName: v.pipe(
        v.string(),
        v.description('Resource name that uniquely identifies the detector.'),
      ),
    }),
  ),
  v.description('Detector defined by administrators.'),
)

export type UserDefinedDetectorInfo = v.InferOutput<typeof UserDefinedDetectorInfoSchema>

export const MatchInfoSchema = v.pipe(
  v.partial(
    v.object({
      predefinedDetector: v.pipe(
        PredefinedDetectorInfoSchema,
        v.description('For matched detector predefined by Google.'),
      ),
      userDefinedDetector: v.pipe(
        UserDefinedDetectorInfoSchema,
        v.description('For matched detector defined by administrators.'),
      ),
    }),
  ),
  v.description('Proto that contains match information from the condition part of the rule.'),
)

export type MatchInfo = v.InferOutput<typeof MatchInfoSchema>

export const ResourceInfoSchema = v.pipe(
  v.partial(
    v.object({
      documentId: v.pipe(v.string(), v.description('Drive file ID.')),
      resourceTitle: v.pipe(
        v.string(),
        v.description('Title of the resource, for example email subject, or document title.'),
      ),
    }),
  ),
  v.description('Proto that contains resource information.'),
)

export type ResourceInfo = v.InferOutput<typeof ResourceInfoSchema>

export const RuleInfoSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('User provided name of the rule.')),
      resourceName: v.pipe(
        v.string(),
        v.description('Resource name that uniquely identifies the rule.'),
      ),
    }),
  ),
  v.description('Proto that contains rule information.'),
)

export type RuleInfo = v.InferOutput<typeof RuleInfoSchema>

export const RuleViolationInfoSchema = v.pipe(
  v.partial(
    v.object({
      dataSource: v.pipe(
        v.picklist(['DATA_SOURCE_UNSPECIFIED', 'DRIVE']),
        v.description('Source of the data.'),
      ),
      matchInfo: v.pipe(
        v.array(MatchInfoSchema),
        v.description('List of matches that were found in the resource content.'),
      ),
      recipients: v.pipe(
        v.array(v.string()),
        v.description(
          "Resource recipients. For Drive, they are grantees that the Drive file was shared with at the time of rule triggering. Valid values include user emails, group emails, domains, or 'anyone' if the file was publicly accessible. If the file was private the recipients list will be empty. For Gmail, they are emails of the users or groups that the Gmail message was sent to.",
        ),
      ),
      resourceInfo: v.pipe(
        ResourceInfoSchema,
        v.description('Details of the resource which violated the rule.'),
      ),
      ruleInfo: v.pipe(RuleInfoSchema, v.description('Details of the violated rule.')),
      suppressedActionTypes: v.pipe(
        v.array(
          v.picklist([
            'ACTION_TYPE_UNSPECIFIED',
            'DRIVE_BLOCK_EXTERNAL_SHARING',
            'DRIVE_WARN_ON_EXTERNAL_SHARING',
            'DELETE_WEBPROTECT_EVIDENCE',
            'ALERT',
            'RULE_ACTIVATE',
            'RULE_DEACTIVATE',
          ]),
        ),
        v.description('Actions suppressed due to other actions with higher priority.'),
      ),
      trigger: v.pipe(
        v.picklist(['TRIGGER_UNSPECIFIED', 'DRIVE_SHARE']),
        v.description('Trigger of the rule.'),
      ),
      triggeredActionInfo: v.pipe(
        v.array(ActionInfoSchema),
        v.description('Metadata related to the triggered actions.'),
      ),
      triggeredActionTypes: v.pipe(
        v.array(
          v.picklist([
            'ACTION_TYPE_UNSPECIFIED',
            'DRIVE_BLOCK_EXTERNAL_SHARING',
            'DRIVE_WARN_ON_EXTERNAL_SHARING',
            'DELETE_WEBPROTECT_EVIDENCE',
            'ALERT',
            'RULE_ACTIVATE',
            'RULE_DEACTIVATE',
          ]),
        ),
        v.description('Actions applied as a consequence of the rule being triggered.'),
      ),
      triggeringUserEmail: v.pipe(
        v.string(),
        v.description(
          'Email of the user who caused the violation. Value could be empty if not applicable, for example, a violation found by drive continuous scan.',
        ),
      ),
    }),
  ),
  v.description(
    'Common alert information about violated rules that are configured by Google Workspace administrators.',
  ),
)

export type RuleViolationInfo = v.InferOutput<typeof RuleViolationInfoSchema>

export const DlpRuleViolationSchema = v.pipe(
  v.partial(
    v.object({
      ruleViolationInfo: v.pipe(
        RuleViolationInfoSchema,
        v.description(
          'Details about the violated DLP rule. Admins can use the predefined detectors provided by Google Cloud DLP https://cloud.google.com/dlp/ when setting up a DLP rule. Matched Cloud DLP detectors in this violation if any will be captured in the MatchInfo.predefined_detector.',
        ),
      ),
    }),
  ),
  v.description('Alerts that get triggered on violations of Data Loss Prevention (DLP) rules.'),
)

export type DlpRuleViolation = v.InferOutput<typeof DlpRuleViolationSchema>

export const DomainWideTakeoutInitiatedSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('The email of the admin who initiated the takeout.')),
      takeoutRequestId: v.pipe(v.string(), v.description('The takeout request ID.')),
    }),
  ),
  v.description(
    'A takeout operation for the entire domain was initiated by an admin. Derived from audit logs.',
  ),
)

export type DomainWideTakeoutInitiated = v.InferOutput<typeof DomainWideTakeoutInitiatedSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GoogleOperationsSchema = v.pipe(
  v.partial(
    v.object({
      affectedUserEmails: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of emails which correspond to the users directly affected by the incident.',
        ),
      ),
      attachmentData: v.pipe(
        AttachmentSchema,
        v.description(
          'Optional. Application-specific data for an incident, provided when the Google Workspace application which reported the incident cannot be completely restored to a valid state.',
        ),
      ),
      description: v.pipe(v.string(), v.description('A detailed, freeform incident description.')),
      domain: v.pipe(
        v.string(),
        v.description('Customer domain for email template personalization.'),
      ),
      header: v.pipe(
        v.string(),
        v.description(
          'A header to display above the incident message. Typically used to attach a localized notice on the timeline for followup comms translations.',
        ),
      ),
      title: v.pipe(v.string(), v.description('A one-line incident description.')),
    }),
  ),
  v.description('An incident reported by Google Operations for a Google Workspace application.'),
)

export type GoogleOperations = v.InferOutput<typeof GoogleOperationsSchema>

export const ListAlertFeedbackResponseSchema = v.pipe(
  v.partial(
    v.object({
      feedback: v.pipe(
        v.array(AlertFeedbackSchema),
        v.description(
          'The list of alert feedback. Feedback entries for each alert are ordered by creation time descending.',
        ),
      ),
    }),
  ),
  v.description('Response message for an alert feedback listing request.'),
)

export type ListAlertFeedbackResponse = v.InferOutput<typeof ListAlertFeedbackResponseSchema>

export const ListAlertsResponseSchema = v.pipe(
  v.partial(
    v.object({
      alerts: v.pipe(v.array(AlertSchema), v.description('The list of alerts.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token for the next page. If not empty, indicates that there may be more alerts that match the listing request; this value can be used in a subsequent ListAlertsRequest to get alerts continuing from last result of the current list call.',
        ),
      ),
    }),
  ),
  v.description('Response message for an alert listing request.'),
)

export type ListAlertsResponse = v.InferOutput<typeof ListAlertsResponseSchema>

export const MailPhishingSchema = v.pipe(
  v.partial(
    v.object({
      domainId: v.pipe(DomainIdSchema, v.description('The domain ID.')),
      isInternal: v.pipe(
        v.boolean(),
        v.description('If `true`, the email originated from within the organization.'),
      ),
      maliciousEntity: v.pipe(
        MaliciousEntitySchema,
        v.description('The entity whose actions triggered a Gmail phishing alert.'),
      ),
      messages: v.pipe(
        v.array(GmailMessageInfoSchema),
        v.description('The list of messages contained by this alert.'),
      ),
      systemActionType: v.pipe(
        v.picklist(['SYSTEM_ACTION_TYPE_UNSPECIFIED', 'NO_OPERATION', 'REMOVED_FROM_INBOX']),
        v.description('System actions on the messages.'),
      ),
    }),
  ),
  v.description(
    'Proto for all phishing alerts with common payload. Supported types are any of the following: * User reported phishing * User reported spam spike * Suspicious message reported * Phishing reclassification * Malware reclassification * Gmail potential employee spoofing',
  ),
)

export type MailPhishing = v.InferOutput<typeof MailPhishingSchema>

export const MandatoryServiceAnnouncementSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Detailed, freeform text describing the announcement'),
      ),
      title: v.pipe(v.string(), v.description('One line summary of the announcement')),
    }),
  ),
  v.description(
    'Alert Created by the MSA team for communications necessary for continued use of Google Workspace Products.',
  ),
)

export type MandatoryServiceAnnouncement = v.InferOutput<typeof MandatoryServiceAnnouncementSchema>

export const NotificationSchema = v.pipe(
  v.partial(
    v.object({
      cloudPubsubTopic: v.pipe(
        CloudPubsubTopicSchema,
        v.description('A Google Cloud Pub/sub topic destination.'),
      ),
    }),
  ),
  v.description(
    'Settings for callback notifications. For more details see [Google Workspace Alert Notification](https://developers.google.com/admin-sdk/alertcenter/guides/notifications).',
  ),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const PhishingSpikeSchema = v.pipe(
  v.partial(
    v.object({
      domainId: v.pipe(DomainIdSchema, v.description('The domain ID.')),
      isInternal: v.pipe(
        v.boolean(),
        v.description('If `true`, the email originated from within the organization.'),
      ),
      maliciousEntity: v.pipe(
        MaliciousEntitySchema,
        v.description('The entity whose actions triggered a Gmail phishing alert.'),
      ),
      messages: v.pipe(
        v.array(GmailMessageInfoSchema),
        v.description('The list of messages contained by this alert.'),
      ),
    }),
  ),
  v.description(
    'Alert for a spike in user reported phishing. *Warning*: This type has been deprecated. Use [MailPhishing](/admin-sdk/alertcenter/reference/rest/v1beta1/MailPhishing) instead.',
  ),
)

export type PhishingSpike = v.InferOutput<typeof PhishingSpikeSchema>

export const PrimaryAdminChangedEventSchema = v.pipe(
  v.partial(
    v.object({
      domain: v.pipe(v.string(), v.description('domain in which actioned occurred')),
      previousAdminEmail: v.pipe(
        v.string(),
        v.description('Email of person who was the primary admin before the action'),
      ),
      updatedAdminEmail: v.pipe(
        v.string(),
        v.description('Email of person who is the primary admin after the action'),
      ),
    }),
  ),
  v.description(
    "Event occurred when primary admin changed in customer's account. The event are being received from insight forwarder",
  ),
)

export type PrimaryAdminChangedEvent = v.InferOutput<typeof PrimaryAdminChangedEventSchema>

export const ReportingRuleSchema = v.pipe(
  v.partial(
    v.object({
      alertDetails: v.pipe(
        v.string(),
        v.description('Any other associated alert details, for example, AlertConfiguration.'),
      ),
      name: v.pipe(v.string(), v.description('Rule name')),
      query: v.pipe(
        v.string(),
        v.description(
          'Alert Rule query Sample Query query { condition { filter { expected_application_id: 777491262838 expected_event_name: "indexable_content_change" filter_op: IN } } conjunction_operator: OR }',
        ),
      ),
    }),
  ),
  v.description('Alerts from Reporting Rules configured by Admin.'),
)

export type ReportingRule = v.InferOutput<typeof ReportingRuleSchema>

export const SSOProfileCreatedEventSchema = v.pipe(
  v.partial(
    v.object({
      inboundSsoProfileName: v.pipe(
        v.string(),
        v.description('sso profile name which got created'),
      ),
    }),
  ),
  v.description(
    "Event occurred when SSO Profile created in customer's account. The event are being received from insight forwarder",
  ),
)

export type SSOProfileCreatedEvent = v.InferOutput<typeof SSOProfileCreatedEventSchema>

export const SSOProfileDeletedEventSchema = v.pipe(
  v.partial(
    v.object({
      inboundSsoProfileName: v.pipe(
        v.string(),
        v.description('sso profile name which got deleted'),
      ),
    }),
  ),
  v.description(
    "Event occurred when SSO Profile deleted in customer's account. The event are being received from insight forwarder",
  ),
)

export type SSOProfileDeletedEvent = v.InferOutput<typeof SSOProfileDeletedEventSchema>

export const SSOProfileUpdatedEventSchema = v.pipe(
  v.partial(
    v.object({
      inboundSsoProfileChanges: v.pipe(v.string(), v.description('changes made to sso profile')),
      inboundSsoProfileName: v.pipe(
        v.string(),
        v.description('sso profile name which got updated'),
      ),
    }),
  ),
  v.description(
    "Event occurred when SSO Profile updated in customer's account. The event are being received from insight forwarder",
  ),
)

export type SSOProfileUpdatedEvent = v.InferOutput<typeof SSOProfileUpdatedEventSchema>

export const SuperAdminPasswordResetEventSchema = v.pipe(
  v.partial(
    v.object({
      userEmail: v.pipe(v.string(), v.description('email of person whose password was reset')),
    }),
  ),
  v.description(
    "Event occurred when password was reset for super admin in customer's account. The event are being received from insight forwarder",
  ),
)

export type SuperAdminPasswordResetEvent = v.InferOutput<typeof SuperAdminPasswordResetEventSchema>

export const SensitiveAdminActionSchema = v.pipe(
  v.partial(
    v.object({
      actorEmail: v.pipe(v.string(), v.description('Email of person who performed the action')),
      eventTime: v.pipe(v.string(), v.description('The time at which event occurred')),
      primaryAdminChangedEvent: v.pipe(
        PrimaryAdminChangedEventSchema,
        v.description("Event occurred when primary admin changed in customer's account"),
      ),
      ssoProfileCreatedEvent: v.pipe(
        SSOProfileCreatedEventSchema,
        v.description("Event occurred when SSO Profile created in customer's account"),
      ),
      ssoProfileDeletedEvent: v.pipe(
        SSOProfileDeletedEventSchema,
        v.description("Event occurred when SSO Profile deleted in customer's account"),
      ),
      ssoProfileUpdatedEvent: v.pipe(
        SSOProfileUpdatedEventSchema,
        v.description("Event occurred when SSO Profile updated in customer's account"),
      ),
      superAdminPasswordResetEvent: v.pipe(
        SuperAdminPasswordResetEventSchema,
        v.description(
          "Event occurred when password was reset for super admin in customer's account",
        ),
      ),
    }),
  ),
  v.description('Alert that is triggered when Sensitive Admin Action occur in customer account.'),
)

export type SensitiveAdminAction = v.InferOutput<typeof SensitiveAdminActionSchema>

export const SettingsSchema = v.pipe(
  v.partial(
    v.object({
      notifications: v.pipe(
        v.array(NotificationSchema),
        v.description('The list of notifications.'),
      ),
    }),
  ),
  v.description('Customer-level settings.'),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const StateSponsoredAttackSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('The email of the user this incident was created for.'),
      ),
    }),
  ),
  v.description('A state-sponsored attack alert. Derived from audit logs.'),
)

export type StateSponsoredAttack = v.InferOutput<typeof StateSponsoredAttackSchema>

export const SuspiciousActivitySecurityDetailSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(v.string(), v.description('Required. The device ID.')),
      deviceModel: v.pipe(v.string(), v.description('The model of the device.')),
      deviceProperty: v.pipe(v.string(), v.description('The device property which was changed.')),
      deviceType: v.pipe(v.string(), v.description('The type of the device.')),
      iosVendorId: v.pipe(v.string(), v.description('Required for iOS, empty for others.')),
      newValue: v.pipe(
        v.string(),
        v.description('The new value of the device property after the change.'),
      ),
      oldValue: v.pipe(
        v.string(),
        v.description('The old value of the device property before the change.'),
      ),
      resourceId: v.pipe(v.string(), v.description('The device resource ID.')),
      serialNumber: v.pipe(v.string(), v.description('The serial number of the device.')),
    }),
  ),
  v.description('Detailed information of a single MDM suspicious activity event.'),
)

export type SuspiciousActivitySecurityDetail = v.InferOutput<
  typeof SuspiciousActivitySecurityDetailSchema
>

export const SuspiciousActivitySchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('The email of the user this alert was created for.')),
      events: v.pipe(
        v.array(SuspiciousActivitySecurityDetailSchema),
        v.description('Required. The list of security events.'),
      ),
    }),
  ),
  v.description('A mobile suspicious activity alert. Derived from audit logs.'),
)

export type SuspiciousActivity = v.InferOutput<typeof SuspiciousActivitySchema>

export const TransferErrorSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description("User's email address. This may be unavailable if the entity was deleted."),
      ),
      entityType: v.pipe(
        v.picklist([
          'TRANSFER_ENTITY_TYPE_UNSPECIFIED',
          'TRANSFER_AUTO_ATTENDANT',
          'TRANSFER_RING_GROUP',
          'TRANSFER_USER',
        ]),
        v.description(
          'Type of entity being transferred to. For ring group members, this should always be USER.',
        ),
      ),
      id: v.pipe(v.string(), v.description('Ring group or auto attendant ID. Not set for users.')),
      invalidReason: v.pipe(
        v.picklist([
          'TRANSFER_INVALID_REASON_UNSPECIFIED',
          'TRANSFER_TARGET_DELETED',
          'UNLICENSED',
          'SUSPENDED',
          'NO_PHONE_NUMBER',
        ]),
        v.description('Reason for the error.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "User's full name, or the ring group / auto attendant name. This may be unavailable if the entity was deleted.",
        ),
      ),
    }),
  ),
  v.description('Details for an invalid transfer or forward.'),
)

export type TransferError = v.InferOutput<typeof TransferErrorSchema>

export const TransferMisconfigurationSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.array(TransferErrorSchema),
        v.description('Details for each invalid transfer or forward.'),
      ),
    }),
  ),
  v.description('Error related to transferring or forwarding a phone call.'),
)

export type TransferMisconfiguration = v.InferOutput<typeof TransferMisconfigurationSchema>

export const UndeleteAlertRequestSchema = v.pipe(
  v.partial(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.description(
          'Optional. The unique identifier of the Google Workspace account of the customer the alert is associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
        ),
      ),
    }),
  ),
  v.description('A request to undelete a specific alert that was marked for deletion.'),
)

export type UndeleteAlertRequest = v.InferOutput<typeof UndeleteAlertRequestSchema>

export const UserChangesSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('Rule name')) })),
  v.description(
    'Alerts from UserChanges bucket Rules for predefined rules which contain the below rules. Suspended user made active New user Added User suspended (by admin) User granted admin privileges User admin privileges revoked User deleted Users password changed',
  ),
)

export type UserChanges = v.InferOutput<typeof UserChangesSchema>

export const VoicemailRecipientErrorSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description(
          'Email address of the invalid recipient. This may be unavailable if the recipient was deleted.',
        ),
      ),
      invalidReason: v.pipe(
        v.picklist(['EMAIL_INVALID_REASON_UNSPECIFIED', 'OUT_OF_QUOTA', 'RECIPIENT_DELETED']),
        v.description('Reason for the error.'),
      ),
    }),
  ),
  v.description('Issue(s) with a voicemail recipient.'),
)

export type VoicemailRecipientError = v.InferOutput<typeof VoicemailRecipientErrorSchema>

export const VoicemailMisconfigurationSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.array(VoicemailRecipientErrorSchema),
        v.description('Issue(s) with voicemail recipients.'),
      ),
    }),
  ),
  v.description('Issue(s) with sending to voicemail.'),
)

export type VoicemailMisconfiguration = v.InferOutput<typeof VoicemailMisconfigurationSchema>

export const VoiceMisconfigurationSchema = v.pipe(
  v.partial(
    v.object({
      entityName: v.pipe(
        v.string(),
        v.description('Name of the entity whose configuration is now invalid.'),
      ),
      entityType: v.pipe(
        v.picklist(['ENTITY_TYPE_UNSPECIFIED', 'AUTO_ATTENDANT', 'RING_GROUP']),
        v.description('Type of the entity whose configuration is now invalid.'),
      ),
      fixUri: v.pipe(v.string(), v.description('Link that the admin can follow to fix the issue.')),
      membersMisconfiguration: v.pipe(
        TransferMisconfigurationSchema,
        v.description('Issue(s) with members of a ring group.'),
      ),
      transferMisconfiguration: v.pipe(
        TransferMisconfigurationSchema,
        v.description('Issue(s) with transferring or forwarding to an external entity.'),
      ),
      voicemailMisconfiguration: v.pipe(
        VoicemailMisconfigurationSchema,
        v.description('Issue(s) with sending to voicemail.'),
      ),
    }),
  ),
  v.description(
    'An alert triggered when Google Voice configuration becomes invalid, generally due to an external entity being modified or deleted.',
  ),
)

export type VoiceMisconfiguration = v.InferOutput<typeof VoiceMisconfigurationSchema>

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
        'https://www.googleapis.com/auth/apps.alerts':
          "See and delete your domain's G Suite alerts, and send alert feedback",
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
        'https://www.googleapis.com/auth/apps.alerts':
          "See and delete your domain's G Suite alerts, and send alert feedback",
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1beta1AlertsHandler = defineHandler({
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
      customerId: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAlertsResponseSchema,
})

export const getV1beta1AlertsAlertIdHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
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
      customerId: v.string(),
    }),
  ),
  response: AlertSchema,
})

export const deleteV1beta1AlertsAlertIdHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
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
      customerId: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const getV1beta1AlertsAlertIdFeedbackHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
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
      customerId: v.string(),
      filter: v.string(),
    }),
  ),
  response: ListAlertFeedbackResponseSchema,
})

export const postV1beta1AlertsAlertIdFeedbackHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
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
      customerId: v.string(),
    }),
  ),
  json: AlertFeedbackSchema,
  response: AlertFeedbackSchema,
})

export const getV1beta1AlertsAlertIdMetadataHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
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
      customerId: v.string(),
    }),
  ),
  response: AlertMetadataSchema,
})

export const postV1beta1AlertsAlertIdUndeleteHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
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
    }),
  ),
  json: UndeleteAlertRequestSchema,
  response: AlertSchema,
})

export const postV1beta1AlertsBatchDeleteHandler = defineHandler({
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
    }),
  ),
  json: BatchDeleteAlertsRequestSchema,
  response: BatchDeleteAlertsResponseSchema,
})

export const postV1beta1AlertsBatchUndeleteHandler = defineHandler({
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
    }),
  ),
  json: BatchUndeleteAlertsRequestSchema,
  response: BatchUndeleteAlertsResponseSchema,
})

export const getV1beta1SettingsHandler = defineHandler({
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
      customerId: v.string(),
    }),
  ),
  response: SettingsSchema,
})

export const patchV1beta1SettingsHandler = defineHandler({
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
      customerId: v.string(),
    }),
  ),
  json: SettingsSchema,
  response: SettingsSchema,
})
