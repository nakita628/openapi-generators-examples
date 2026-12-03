import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountSuspensionDetailsSchema = type({
  'abuseReason?': type(
    "'ACCOUNT_SUSPENSION_ABUSE_REASON_UNSPECIFIED' | 'TOS_VIOLATION' | 'SPAM' | 'PHISHING' | 'TRAFFIC_PUMPING' | 'FRAUD' | 'NUMBER_HARVESTING' | 'PAYMENTS_FRAUD' | 'UNWANTED_CONTENT'",
  ).describe('The reason why this account is receiving an account suspension warning.'),
  'productName?': type('string').describe(
    'The name of the product being abused. This is restricted to only the following values: "Gmail" "Google Workspace" "Payments" "Voice" "YouTube" "Other"',
  ),
}).describe('Details about why an account is receiving an account suspension warning.')

export type AccountSuspensionDetails = typeof AccountSuspensionDetailsSchema.infer

export const AccountSuspensionWarningSchema = type({
  'appealWindow?': type('string').describe(
    'The amount of time remaining to appeal an imminent suspension. After this window has elapsed, the account will be suspended. Only populated if the account suspension is in WARNING state.',
  ),
  'state?': type(
    "'ACCOUNT_SUSPENSION_WARNING_STATE_UNSPECIFIED' | 'WARNING' | 'SUSPENDED' | 'APPEAL_APPROVED' | 'APPEAL_SUBMITTED'",
  ).describe('Account suspension warning state.'),
  'suspensionDetails?': type(AccountSuspensionDetailsSchema)
    .array()
    .describe('Details about why an account is being suspended.'),
}).describe("LINT.IfChange A warning that the customer's account is about to be suspended.")

export type AccountSuspensionWarning = typeof AccountSuspensionWarningSchema.infer

export const LoginDetailsSchema = type({
  'ipAddress?': type('string').describe(
    'Optional. The human-readable IP address (for example, `11.22.33.44`) that is associated with the warning event.',
  ),
  'loginTime?': type('string').describe(
    "Optional. The successful login time that is associated with the warning event. This isn't present for blocked login attempts.",
  ),
}).describe('The details of the login action.')

export type LoginDetails = typeof LoginDetailsSchema.infer

export const AccountWarningSchema = type({
  'email?': type('string').describe('Required. The email of the user that this event belongs to.'),
  'loginDetails?': LoginDetailsSchema.describe(
    'Optional. Details of the login action associated with the warning event. This is only available for: * Suspicious login * Suspicious login (less secure app) * Suspicious programmatic login * User suspended (suspicious activity)',
  ),
}).describe('Alerts for user account warning events.')

export type AccountWarning = typeof AccountWarningSchema.infer

export const ActionInfoSchema = type({}).describe('Metadata related to the action.')

export type ActionInfo = typeof ActionInfoSchema.infer

export const ActivityRuleSchema = type({
  'actionNames?': type('string[]').describe(
    'List of action names associated with the rule threshold.',
  ),
  'createTime?': type('string').describe('Rule create timestamp.'),
  'description?': type('string').describe('Description of the rule.'),
  'displayName?': type('string').describe('Alert display name.'),
  'name?': type('string').describe('Rule name.'),
  'query?': type('string').describe(
    'Query that is used to get the data from the associated source.',
  ),
  'supersededAlerts?': type('string[]').describe(
    'List of alert IDs superseded by this alert. It is used to indicate that this alert is essentially extension of superseded alerts and we found the relationship after creating these alerts.',
  ),
  'supersedingAlert?': type('string').describe(
    'Alert ID superseding this alert. It is used to indicate that superseding alert is essentially extension of this alert and we found the relationship after creating both alerts.',
  ),
  'threshold?': type('string').describe('Alert threshold is for example “COUNT > 5”.'),
  'triggerSource?': type('string').describe(
    'The trigger sources for this rule. * GMAIL_EVENTS * DEVICE_EVENTS * USER_EVENTS',
  ),
  'updateTime?': type('string').describe('The timestamp of the last update to the rule.'),
  'windowSize?': type('string').describe(
    'Rule window size. Possible values are 1 hour or 24 hours.',
  ),
}).describe('Alerts from Google Workspace Security Center rules service configured by an admin.')

export type ActivityRule = typeof ActivityRuleSchema.infer

export const AlertMetadataSchema = type({
  'alertId?': type('string').describe('Output only. The alert identifier.'),
  'assignee?': type('string').describe('The email address of the user assigned to the alert.'),
  'customerId?': type('string').describe(
    'Output only. The unique identifier of the Google Workspace account of the customer.',
  ),
  'etag?': type('string').describe(
    'Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of an alert metadata from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform metadata updates in order to avoid race conditions: An `etag` is returned in the response which contains alert metadata, and systems are expected to put that etag in the request to update alert metadata to ensure that their change will be applied to the same version of the alert metadata. If no `etag` is provided in the call to update alert metadata, then the existing alert metadata is overwritten blindly.',
  ),
  'severity?': type('string').describe(
    "The severity value of the alert. Alert Center will set this field at alert creation time, default's to an empty string when it could not be determined. The supported values for update actions on this field are the following: * HIGH * MEDIUM * LOW",
  ),
  'status?': type('string').describe(
    'The current status of the alert. The supported values are the following: * NOT_STARTED * IN_PROGRESS * CLOSED',
  ),
  'updateTime?': type('string').describe('Output only. The time this metadata was last updated.'),
}).describe('An alert metadata.')

export type AlertMetadata = typeof AlertMetadataSchema.infer

export const AlertSchema = type({
  'alertId?': type('string').describe('Output only. The unique identifier for the alert.'),
  'createTime?': type('string').describe('Output only. The time this alert was created.'),
  'customerId?': type('string').describe(
    'Output only. The unique identifier of the Google Workspace account of the customer.',
  ),
  'data?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Optional. The data associated with this alert, for example google.apps.alertcenter.type.DeviceCompromised.',
  ),
  'deleted?': type('boolean').describe('Output only. `True` if this alert is marked for deletion.'),
  'endTime?': type('string').describe(
    'Optional. The time the event that caused this alert ceased being active. If provided, the end time must not be earlier than the start time. If not provided, it indicates an ongoing alert.',
  ),
  'etag?': type('string').describe(
    'Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of an alert from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform alert updates in order to avoid race conditions: An `etag` is returned in the response which contains alerts, and systems are expected to put that etag in the request to update alert to ensure that their change will be applied to the same version of the alert. If no `etag` is provided in the call to update alert, then the existing alert is overwritten blindly.',
  ),
  'metadata?': AlertMetadataSchema.describe(
    'Output only. The metadata associated with this alert.',
  ),
  'securityInvestigationToolLink?': type('string').describe(
    'Output only. An optional [Security Investigation Tool](https://support.google.com/a/answer/7575955) query for this alert.',
  ),
  'source?': type('string').describe(
    'Required. A unique identifier for the system that reported the alert. This is output only after alert is created. Supported sources are any of the following: * Google Operations * Mobile device management * Gmail phishing * Data Loss Prevention * Domain wide takeout * State sponsored attack * Google identity * Apps outage',
  ),
  'startTime?': type('string').describe(
    'Required. The time the event that caused this alert was started or detected.',
  ),
  'type?': type('string').describe(
    'Required. The type of the alert. This is output only after alert is created. For a list of available alert types see [Google Workspace Alert types](https://developers.google.com/admin-sdk/alertcenter/reference/alert-types).',
  ),
  'updateTime?': type('string').describe('Output only. The time this alert was last updated.'),
}).describe('An alert affecting a customer.')

export type Alert = typeof AlertSchema.infer

export const AlertFeedbackSchema = type({
  'alertId?': type('string').describe('Output only. The alert identifier.'),
  'createTime?': type('string').describe('Output only. The time this feedback was created.'),
  'customerId?': type('string').describe(
    'Output only. The unique identifier of the Google Workspace account of the customer.',
  ),
  'email?': type('string').describe(
    'Output only. The email of the user that provided the feedback.',
  ),
  'feedbackId?': type('string').describe('Output only. The unique identifier for the feedback.'),
  'type?': type(
    "'ALERT_FEEDBACK_TYPE_UNSPECIFIED' | 'NOT_USEFUL' | 'SOMEWHAT_USEFUL' | 'VERY_USEFUL'",
  ).describe('Required. The type of the feedback.'),
}).describe('A customer feedback about an alert.')

export type AlertFeedback = typeof AlertFeedbackSchema.infer

export const ApnsCertificateExpirationInfoSchema = type({
  'appleId?': type('string').describe(
    "The Apple ID used to create the certificate. It may be blank if admins didn't enter it.",
  ),
  'expirationTime?': type('string').describe('The expiration date of the APNS certificate.'),
  'uid?': type('string').describe('The UID of the certificate.'),
}).describe(
  'The explanation message associated with "APNS certificate is expiring soon" and "APNS certificate has expired" alerts.',
)

export type ApnsCertificateExpirationInfo = typeof ApnsCertificateExpirationInfoSchema.infer

export const RequestInfoSchema = type({
  'appDeveloperEmail?': type('string[]').describe(
    'List of app developers who triggered notifications for above application.',
  ),
  'appKey?': type('string').describe('Required. The application that requires the SQL setup.'),
  'numberOfRequests?': type('string').describe(
    'Required. Number of requests sent for this application to set up default SQL instance.',
  ),
}).describe('Requests for one application that needs default SQL setup.')

export type RequestInfo = typeof RequestInfoSchema.infer

export const AppMakerSqlSetupNotificationSchema = type({
  'requestInfo?': type(RequestInfoSchema)
    .array()
    .describe('List of applications with requests for default SQL set up.'),
}).describe('Alerts from App Maker to notify admins to set up default SQL instance.')

export type AppMakerSqlSetupNotification = typeof AppMakerSqlSetupNotificationSchema.infer

export const AppSettingsChangedSchema = type({
  'alertDetails?': type('string').describe(
    'Any other associated alert details, for example, AlertConfiguration.',
  ),
  'name?': type('string').describe('Rule name'),
}).describe(
  'Alerts from AppSettingsChanged bucket Rules configured by Admin which contain the below rules. Calendar settings changed Drive settings changed Email settings changed Mobile settings changed',
)

export type AppSettingsChanged = typeof AppSettingsChangedSchema.infer

export const MergeInfoSchema = type({
  'newAlertId?': type('string').describe(
    'Optional. New alert ID. Reference the [google.apps.alertcenter.Alert] with this ID for the current state.',
  ),
  'newIncidentTrackingId?': type('string').describe(
    'The new tracking ID from the parent incident.',
  ),
}).describe('New alert tracking numbers.')

export type MergeInfo = typeof MergeInfoSchema.infer

export const AppsOutageSchema = type({
  'dashboardUri?': type('string').describe(
    'Link to the outage event in Google Workspace Status Dashboard',
  ),
  'incidentTrackingId?': type('string').describe('Incident tracking ID.'),
  'mergeInfo?': MergeInfoSchema.describe(
    'Indicates new alert details under which the outage is communicated. Only populated when Status is MERGED.',
  ),
  'nextUpdateTime?': type('string').describe(
    'Timestamp by which the next update is expected to arrive.',
  ),
  'products?': type('string[]').describe('List of products impacted by the outage.'),
  'resolutionTime?': type('string').describe(
    'Timestamp when the outage is expected to be resolved, or has confirmed resolution. Provided only when known.',
  ),
  'status?': type(
    "'STATUS_UNSPECIFIED' | 'NEW' | 'ONGOING' | 'RESOLVED' | 'FALSE_POSITIVE' | 'PARTIALLY_RESOLVED' | 'MERGED' | 'DOWNGRADED'",
  ).describe('Current outage status.'),
}).describe('An outage incident reported for a Google Workspace service.')

export type AppsOutage = typeof AppsOutageSchema.infer

export const CsvRowSchema = type({
  'entries?': type('string[]').describe(
    'The data entries in a CSV file row, as a string array rather than a single comma-separated string.',
  ),
}).describe('A representation of a single data row in a CSV file.')

export type CsvRow = typeof CsvRowSchema.infer

export const CsvSchema = type({
  'dataRows?': type(CsvRowSchema)
    .array()
    .describe(
      'The list of data rows in a CSV file, as string arrays rather than as a single comma-separated string.',
    ),
  'headers?': type('string[]').describe('The list of headers for data columns in a CSV file.'),
}).describe(
  'A representation of a CSV file attachment, as a list of column headers and a list of data rows.',
)

export type Csv = typeof CsvSchema.infer

export const AttachmentSchema = type({
  'csv?': CsvSchema.describe('A CSV file attachment.'),
}).describe('Attachment with application-specific information about an alert.')

export type Attachment = typeof AttachmentSchema.infer

export const DomainIdSchema = type({
  'customerPrimaryDomain?': type('string').describe('The primary domain for the customer.'),
}).describe('Domain ID of Gmail phishing alerts.')

export type DomainId = typeof DomainIdSchema.infer

export const UserSchema = type({
  'displayName?': type('string').describe('Display name of the user.'),
  'emailAddress?': type('string').describe('Email address of the user.'),
}).describe('A user.')

export type User = typeof UserSchema.infer

export const MaliciousEntitySchema = type({
  'displayName?': type('string').describe('The header from display name.'),
  'entity?': UserSchema.describe('The actor who triggered a gmail phishing alert.'),
  'fromHeader?': type('string').describe('The sender email address.'),
}).describe('Entity whose actions triggered a Gmail phishing alert.')

export type MaliciousEntity = typeof MaliciousEntitySchema.infer

export const GmailMessageInfoSchema = type({
  'attachmentsSha256Hash?': type('string[]').describe(
    "The `SHA256` hash of email's attachment and all MIME parts.",
  ),
  'date?': type('string').describe('The date of the event related to this email.'),
  'md5HashMessageBody?': type('string').describe('The hash of the message body text.'),
  'md5HashSubject?': type('string').describe(
    "The MD5 Hash of email's subject (only available for reported emails).",
  ),
  'messageBodySnippet?': type('string').describe(
    'The snippet of the message body text (only available for reported emails).',
  ),
  'messageId?': type('string').describe('The message ID.'),
  'recipient?': type('string').describe('The recipient of this email.'),
  'sentTime?': type('string').describe('The sent time of the email.'),
  'subjectText?': type('string').describe(
    'The email subject text (only available for reported emails).',
  ),
}).describe('Details of a message in phishing spike alert.')

export type GmailMessageInfo = typeof GmailMessageInfoSchema.infer

export const BadWhitelistSchema = type({
  'domainId?': DomainIdSchema.describe('The domain ID.'),
  'maliciousEntity?': MaliciousEntitySchema.describe(
    'The entity whose actions triggered a Gmail phishing alert.',
  ),
  'messages?': type(GmailMessageInfoSchema)
    .array()
    .describe('The list of messages contained by this alert.'),
  'sourceIp?': type('string').describe(
    'The source IP address of the malicious email, for example, `127.0.0.1`.',
  ),
}).describe(
  'Alert for setting the domain or IP that malicious email comes from as whitelisted domain or IP in Gmail advanced settings.',
)

export type BadWhitelist = typeof BadWhitelistSchema.infer

export const BatchDeleteAlertsRequestSchema = type({
  'alertId?': type('string[]').describe('Required. The list of alert IDs to delete.'),
  'customerId?': type('string').describe(
    'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
  ),
}).describe('A request to perform batch delete on alerts.')

export type BatchDeleteAlertsRequest = typeof BatchDeleteAlertsRequestSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const BatchDeleteAlertsResponseSchema = type({
  'failedAlertStatus?': type({ '[string]': StatusSchema }).describe(
    'The status details for each failed `alert_id`.',
  ),
  'successAlertIds?': type('string[]').describe('The successful list of alert IDs.'),
}).describe('Response to batch delete operation on alerts.')

export type BatchDeleteAlertsResponse = typeof BatchDeleteAlertsResponseSchema.infer

export const BatchUndeleteAlertsRequestSchema = type({
  'alertId?': type('string[]').describe('Required. The list of alert IDs to undelete.'),
  'customerId?': type('string').describe(
    'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
  ),
}).describe('A request to perform batch undelete on alerts.')

export type BatchUndeleteAlertsRequest = typeof BatchUndeleteAlertsRequestSchema.infer

export const BatchUndeleteAlertsResponseSchema = type({
  'failedAlertStatus?': type({ '[string]': StatusSchema }).describe(
    'The status details for each failed `alert_id`.',
  ),
  'successAlertIds?': type('string[]').describe('The successful list of alert IDs.'),
}).describe('Response to batch undelete operation on alerts.')

export type BatchUndeleteAlertsResponse = typeof BatchUndeleteAlertsResponseSchema.infer

export const CloudPubsubTopicSchema = type({
  'payloadFormat?': type("'PAYLOAD_FORMAT_UNSPECIFIED' | 'JSON'").describe(
    'Optional. The format of the payload that would be sent. If not specified the format will be JSON.',
  ),
  'topicName?': type('string').describe(
    'The `name` field of a Cloud Pubsub [Topic] (https://cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#Topic).',
  ),
}).describe(
  'A reference to a Cloud Pubsub topic. To register for notifications, the owner of the topic must grant `alerts-api-push-notifications@system.gserviceaccount.com` the `projects.topics.publish` permission.',
)

export type CloudPubsubTopic = typeof CloudPubsubTopicSchema.infer

export const DeviceCompromisedSecurityDetailSchema = type({
  'deviceCompromisedState?': type('string').describe(
    'The device compromised state. Possible values are "`Compromised`" or "`Not Compromised`".',
  ),
  'deviceId?': type('string').describe('Required. The device ID.'),
  'deviceModel?': type('string').describe('The model of the device.'),
  'deviceType?': type('string').describe('The type of the device.'),
  'iosVendorId?': type('string').describe('Required for iOS, empty for others.'),
  'resourceId?': type('string').describe('The device resource ID.'),
  'serialNumber?': type('string').describe('The serial number of the device.'),
}).describe('Detailed information of a single MDM device compromised event.')

export type DeviceCompromisedSecurityDetail = typeof DeviceCompromisedSecurityDetailSchema.infer

export const DeviceCompromisedSchema = type({
  'email?': type('string').describe('The email of the user this alert was created for.'),
  'events?': type(DeviceCompromisedSecurityDetailSchema)
    .array()
    .describe('Required. The list of security events.'),
}).describe('A mobile device compromised alert. Derived from audit logs.')

export type DeviceCompromised = typeof DeviceCompromisedSchema.infer

export const PredefinedDetectorInfoSchema = type({
  'detectorName?': type('string').describe('Name that uniquely identifies the detector.'),
}).describe('Detector provided by Google.')

export type PredefinedDetectorInfo = typeof PredefinedDetectorInfoSchema.infer

export const UserDefinedDetectorInfoSchema = type({
  'displayName?': type('string').describe('Display name of the detector.'),
  'resourceName?': type('string').describe('Resource name that uniquely identifies the detector.'),
}).describe('Detector defined by administrators.')

export type UserDefinedDetectorInfo = typeof UserDefinedDetectorInfoSchema.infer

export const MatchInfoSchema = type({
  'predefinedDetector?': PredefinedDetectorInfoSchema.describe(
    'For matched detector predefined by Google.',
  ),
  'userDefinedDetector?': UserDefinedDetectorInfoSchema.describe(
    'For matched detector defined by administrators.',
  ),
}).describe('Proto that contains match information from the condition part of the rule.')

export type MatchInfo = typeof MatchInfoSchema.infer

export const ResourceInfoSchema = type({
  'documentId?': type('string').describe('Drive file ID.'),
  'resourceTitle?': type('string').describe(
    'Title of the resource, for example email subject, or document title.',
  ),
}).describe('Proto that contains resource information.')

export type ResourceInfo = typeof ResourceInfoSchema.infer

export const RuleInfoSchema = type({
  'displayName?': type('string').describe('User provided name of the rule.'),
  'resourceName?': type('string').describe('Resource name that uniquely identifies the rule.'),
}).describe('Proto that contains rule information.')

export type RuleInfo = typeof RuleInfoSchema.infer

export const RuleViolationInfoSchema = type({
  'dataSource?': type("'DATA_SOURCE_UNSPECIFIED' | 'DRIVE'").describe('Source of the data.'),
  'matchInfo?': type(MatchInfoSchema)
    .array()
    .describe('List of matches that were found in the resource content.'),
  'recipients?': type('string[]').describe(
    "Resource recipients. For Drive, they are grantees that the Drive file was shared with at the time of rule triggering. Valid values include user emails, group emails, domains, or 'anyone' if the file was publicly accessible. If the file was private the recipients list will be empty. For Gmail, they are emails of the users or groups that the Gmail message was sent to.",
  ),
  'resourceInfo?': ResourceInfoSchema.describe('Details of the resource which violated the rule.'),
  'ruleInfo?': RuleInfoSchema.describe('Details of the violated rule.'),
  'suppressedActionTypes?': type(
    "'ACTION_TYPE_UNSPECIFIED' | 'DRIVE_BLOCK_EXTERNAL_SHARING' | 'DRIVE_WARN_ON_EXTERNAL_SHARING' | 'DELETE_WEBPROTECT_EVIDENCE' | 'ALERT' | 'RULE_ACTIVATE' | 'RULE_DEACTIVATE'",
  )
    .array()
    .describe('Actions suppressed due to other actions with higher priority.'),
  'trigger?': type("'TRIGGER_UNSPECIFIED' | 'DRIVE_SHARE'").describe('Trigger of the rule.'),
  'triggeredActionInfo?': type(ActionInfoSchema)
    .array()
    .describe('Metadata related to the triggered actions.'),
  'triggeredActionTypes?': type(
    "'ACTION_TYPE_UNSPECIFIED' | 'DRIVE_BLOCK_EXTERNAL_SHARING' | 'DRIVE_WARN_ON_EXTERNAL_SHARING' | 'DELETE_WEBPROTECT_EVIDENCE' | 'ALERT' | 'RULE_ACTIVATE' | 'RULE_DEACTIVATE'",
  )
    .array()
    .describe('Actions applied as a consequence of the rule being triggered.'),
  'triggeringUserEmail?': type('string').describe(
    'Email of the user who caused the violation. Value could be empty if not applicable, for example, a violation found by drive continuous scan.',
  ),
}).describe(
  'Common alert information about violated rules that are configured by Google Workspace administrators.',
)

export type RuleViolationInfo = typeof RuleViolationInfoSchema.infer

export const DlpRuleViolationSchema = type({
  'ruleViolationInfo?': RuleViolationInfoSchema.describe(
    'Details about the violated DLP rule. Admins can use the predefined detectors provided by Google Cloud DLP https://cloud.google.com/dlp/ when setting up a DLP rule. Matched Cloud DLP detectors in this violation if any will be captured in the MatchInfo.predefined_detector.',
  ),
}).describe('Alerts that get triggered on violations of Data Loss Prevention (DLP) rules.')

export type DlpRuleViolation = typeof DlpRuleViolationSchema.infer

export const DomainWideTakeoutInitiatedSchema = type({
  'email?': type('string').describe('The email of the admin who initiated the takeout.'),
  'takeoutRequestId?': type('string').describe('The takeout request ID.'),
}).describe(
  'A takeout operation for the entire domain was initiated by an admin. Derived from audit logs.',
)

export type DomainWideTakeoutInitiated = typeof DomainWideTakeoutInitiatedSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GoogleOperationsSchema = type({
  'affectedUserEmails?': type('string[]').describe(
    'The list of emails which correspond to the users directly affected by the incident.',
  ),
  'attachmentData?': AttachmentSchema.describe(
    'Optional. Application-specific data for an incident, provided when the Google Workspace application which reported the incident cannot be completely restored to a valid state.',
  ),
  'description?': type('string').describe('A detailed, freeform incident description.'),
  'domain?': type('string').describe('Customer domain for email template personalization.'),
  'header?': type('string').describe(
    'A header to display above the incident message. Typically used to attach a localized notice on the timeline for followup comms translations.',
  ),
  'title?': type('string').describe('A one-line incident description.'),
}).describe('An incident reported by Google Operations for a Google Workspace application.')

export type GoogleOperations = typeof GoogleOperationsSchema.infer

export const ListAlertFeedbackResponseSchema = type({
  'feedback?': type(AlertFeedbackSchema)
    .array()
    .describe(
      'The list of alert feedback. Feedback entries for each alert are ordered by creation time descending.',
    ),
}).describe('Response message for an alert feedback listing request.')

export type ListAlertFeedbackResponse = typeof ListAlertFeedbackResponseSchema.infer

export const ListAlertsResponseSchema = type({
  'alerts?': type(AlertSchema).array().describe('The list of alerts.'),
  'nextPageToken?': type('string').describe(
    'The token for the next page. If not empty, indicates that there may be more alerts that match the listing request; this value can be used in a subsequent ListAlertsRequest to get alerts continuing from last result of the current list call.',
  ),
}).describe('Response message for an alert listing request.')

export type ListAlertsResponse = typeof ListAlertsResponseSchema.infer

export const MailPhishingSchema = type({
  'domainId?': DomainIdSchema.describe('The domain ID.'),
  'isInternal?': type('boolean').describe(
    'If `true`, the email originated from within the organization.',
  ),
  'maliciousEntity?': MaliciousEntitySchema.describe(
    'The entity whose actions triggered a Gmail phishing alert.',
  ),
  'messages?': type(GmailMessageInfoSchema)
    .array()
    .describe('The list of messages contained by this alert.'),
  'systemActionType?': type(
    "'SYSTEM_ACTION_TYPE_UNSPECIFIED' | 'NO_OPERATION' | 'REMOVED_FROM_INBOX'",
  ).describe('System actions on the messages.'),
}).describe(
  'Proto for all phishing alerts with common payload. Supported types are any of the following: * User reported phishing * User reported spam spike * Suspicious message reported * Phishing reclassification * Malware reclassification * Gmail potential employee spoofing',
)

export type MailPhishing = typeof MailPhishingSchema.infer

export const MandatoryServiceAnnouncementSchema = type({
  'description?': type('string').describe('Detailed, freeform text describing the announcement'),
  'title?': type('string').describe('One line summary of the announcement'),
}).describe(
  'Alert Created by the MSA team for communications necessary for continued use of Google Workspace Products.',
)

export type MandatoryServiceAnnouncement = typeof MandatoryServiceAnnouncementSchema.infer

export const NotificationSchema = type({
  'cloudPubsubTopic?': CloudPubsubTopicSchema.describe('A Google Cloud Pub/sub topic destination.'),
}).describe(
  'Settings for callback notifications. For more details see [Google Workspace Alert Notification](https://developers.google.com/admin-sdk/alertcenter/guides/notifications).',
)

export type Notification = typeof NotificationSchema.infer

export const PhishingSpikeSchema = type({
  'domainId?': DomainIdSchema.describe('The domain ID.'),
  'isInternal?': type('boolean').describe(
    'If `true`, the email originated from within the organization.',
  ),
  'maliciousEntity?': MaliciousEntitySchema.describe(
    'The entity whose actions triggered a Gmail phishing alert.',
  ),
  'messages?': type(GmailMessageInfoSchema)
    .array()
    .describe('The list of messages contained by this alert.'),
}).describe(
  'Alert for a spike in user reported phishing. *Warning*: This type has been deprecated. Use [MailPhishing](/admin-sdk/alertcenter/reference/rest/v1beta1/MailPhishing) instead.',
)

export type PhishingSpike = typeof PhishingSpikeSchema.infer

export const PrimaryAdminChangedEventSchema = type({
  'domain?': type('string').describe('domain in which actioned occurred'),
  'previousAdminEmail?': type('string').describe(
    'Email of person who was the primary admin before the action',
  ),
  'updatedAdminEmail?': type('string').describe(
    'Email of person who is the primary admin after the action',
  ),
}).describe(
  "Event occurred when primary admin changed in customer's account. The event are being received from insight forwarder",
)

export type PrimaryAdminChangedEvent = typeof PrimaryAdminChangedEventSchema.infer

export const ReportingRuleSchema = type({
  'alertDetails?': type('string').describe(
    'Any other associated alert details, for example, AlertConfiguration.',
  ),
  'name?': type('string').describe('Rule name'),
  'query?': type('string').describe(
    'Alert Rule query Sample Query query { condition { filter { expected_application_id: 777491262838 expected_event_name: "indexable_content_change" filter_op: IN } } conjunction_operator: OR }',
  ),
}).describe('Alerts from Reporting Rules configured by Admin.')

export type ReportingRule = typeof ReportingRuleSchema.infer

export const SSOProfileCreatedEventSchema = type({
  'inboundSsoProfileName?': type('string').describe('sso profile name which got created'),
}).describe(
  "Event occurred when SSO Profile created in customer's account. The event are being received from insight forwarder",
)

export type SSOProfileCreatedEvent = typeof SSOProfileCreatedEventSchema.infer

export const SSOProfileDeletedEventSchema = type({
  'inboundSsoProfileName?': type('string').describe('sso profile name which got deleted'),
}).describe(
  "Event occurred when SSO Profile deleted in customer's account. The event are being received from insight forwarder",
)

export type SSOProfileDeletedEvent = typeof SSOProfileDeletedEventSchema.infer

export const SSOProfileUpdatedEventSchema = type({
  'inboundSsoProfileChanges?': type('string').describe('changes made to sso profile'),
  'inboundSsoProfileName?': type('string').describe('sso profile name which got updated'),
}).describe(
  "Event occurred when SSO Profile updated in customer's account. The event are being received from insight forwarder",
)

export type SSOProfileUpdatedEvent = typeof SSOProfileUpdatedEventSchema.infer

export const SuperAdminPasswordResetEventSchema = type({
  'userEmail?': type('string').describe('email of person whose password was reset'),
}).describe(
  "Event occurred when password was reset for super admin in customer's account. The event are being received from insight forwarder",
)

export type SuperAdminPasswordResetEvent = typeof SuperAdminPasswordResetEventSchema.infer

export const SensitiveAdminActionSchema = type({
  'actorEmail?': type('string').describe('Email of person who performed the action'),
  'eventTime?': type('string').describe('The time at which event occurred'),
  'primaryAdminChangedEvent?': PrimaryAdminChangedEventSchema.describe(
    "Event occurred when primary admin changed in customer's account",
  ),
  'ssoProfileCreatedEvent?': SSOProfileCreatedEventSchema.describe(
    "Event occurred when SSO Profile created in customer's account",
  ),
  'ssoProfileDeletedEvent?': SSOProfileDeletedEventSchema.describe(
    "Event occurred when SSO Profile deleted in customer's account",
  ),
  'ssoProfileUpdatedEvent?': SSOProfileUpdatedEventSchema.describe(
    "Event occurred when SSO Profile updated in customer's account",
  ),
  'superAdminPasswordResetEvent?': SuperAdminPasswordResetEventSchema.describe(
    "Event occurred when password was reset for super admin in customer's account",
  ),
}).describe('Alert that is triggered when Sensitive Admin Action occur in customer account.')

export type SensitiveAdminAction = typeof SensitiveAdminActionSchema.infer

export const SettingsSchema = type({
  'notifications?': type(NotificationSchema).array().describe('The list of notifications.'),
}).describe('Customer-level settings.')

export type Settings = typeof SettingsSchema.infer

export const StateSponsoredAttackSchema = type({
  'email?': type('string').describe('The email of the user this incident was created for.'),
}).describe('A state-sponsored attack alert. Derived from audit logs.')

export type StateSponsoredAttack = typeof StateSponsoredAttackSchema.infer

export const SuspiciousActivitySecurityDetailSchema = type({
  'deviceId?': type('string').describe('Required. The device ID.'),
  'deviceModel?': type('string').describe('The model of the device.'),
  'deviceProperty?': type('string').describe('The device property which was changed.'),
  'deviceType?': type('string').describe('The type of the device.'),
  'iosVendorId?': type('string').describe('Required for iOS, empty for others.'),
  'newValue?': type('string').describe('The new value of the device property after the change.'),
  'oldValue?': type('string').describe('The old value of the device property before the change.'),
  'resourceId?': type('string').describe('The device resource ID.'),
  'serialNumber?': type('string').describe('The serial number of the device.'),
}).describe('Detailed information of a single MDM suspicious activity event.')

export type SuspiciousActivitySecurityDetail = typeof SuspiciousActivitySecurityDetailSchema.infer

export const SuspiciousActivitySchema = type({
  'email?': type('string').describe('The email of the user this alert was created for.'),
  'events?': type(SuspiciousActivitySecurityDetailSchema)
    .array()
    .describe('Required. The list of security events.'),
}).describe('A mobile suspicious activity alert. Derived from audit logs.')

export type SuspiciousActivity = typeof SuspiciousActivitySchema.infer

export const TransferErrorSchema = type({
  'email?': type('string').describe(
    "User's email address. This may be unavailable if the entity was deleted.",
  ),
  'entityType?': type(
    "'TRANSFER_ENTITY_TYPE_UNSPECIFIED' | 'TRANSFER_AUTO_ATTENDANT' | 'TRANSFER_RING_GROUP' | 'TRANSFER_USER'",
  ).describe(
    'Type of entity being transferred to. For ring group members, this should always be USER.',
  ),
  'id?': type('string').describe('Ring group or auto attendant ID. Not set for users.'),
  'invalidReason?': type(
    "'TRANSFER_INVALID_REASON_UNSPECIFIED' | 'TRANSFER_TARGET_DELETED' | 'UNLICENSED' | 'SUSPENDED' | 'NO_PHONE_NUMBER'",
  ).describe('Reason for the error.'),
  'name?': type('string').describe(
    "User's full name, or the ring group / auto attendant name. This may be unavailable if the entity was deleted.",
  ),
}).describe('Details for an invalid transfer or forward.')

export type TransferError = typeof TransferErrorSchema.infer

export const TransferMisconfigurationSchema = type({
  'errors?': type(TransferErrorSchema)
    .array()
    .describe('Details for each invalid transfer or forward.'),
}).describe('Error related to transferring or forwarding a phone call.')

export type TransferMisconfiguration = typeof TransferMisconfigurationSchema.infer

export const UndeleteAlertRequestSchema = type({
  'customerId?': type('string').describe(
    'Optional. The unique identifier of the Google Workspace account of the customer the alert is associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
  ),
}).describe('A request to undelete a specific alert that was marked for deletion.')

export type UndeleteAlertRequest = typeof UndeleteAlertRequestSchema.infer

export const UserChangesSchema = type({ 'name?': type('string').describe('Rule name') }).describe(
  'Alerts from UserChanges bucket Rules for predefined rules which contain the below rules. Suspended user made active New user Added User suspended (by admin) User granted admin privileges User admin privileges revoked User deleted Users password changed',
)

export type UserChanges = typeof UserChangesSchema.infer

export const VoicemailRecipientErrorSchema = type({
  'email?': type('string').describe(
    'Email address of the invalid recipient. This may be unavailable if the recipient was deleted.',
  ),
  'invalidReason?': type(
    "'EMAIL_INVALID_REASON_UNSPECIFIED' | 'OUT_OF_QUOTA' | 'RECIPIENT_DELETED'",
  ).describe('Reason for the error.'),
}).describe('Issue(s) with a voicemail recipient.')

export type VoicemailRecipientError = typeof VoicemailRecipientErrorSchema.infer

export const VoicemailMisconfigurationSchema = type({
  'errors?': type(VoicemailRecipientErrorSchema)
    .array()
    .describe('Issue(s) with voicemail recipients.'),
}).describe('Issue(s) with sending to voicemail.')

export type VoicemailMisconfiguration = typeof VoicemailMisconfigurationSchema.infer

export const VoiceMisconfigurationSchema = type({
  'entityName?': type('string').describe('Name of the entity whose configuration is now invalid.'),
  'entityType?': type("'ENTITY_TYPE_UNSPECIFIED' | 'AUTO_ATTENDANT' | 'RING_GROUP'").describe(
    'Type of the entity whose configuration is now invalid.',
  ),
  'fixUri?': type('string').describe('Link that the admin can follow to fix the issue.'),
  'membersMisconfiguration?': TransferMisconfigurationSchema.describe(
    'Issue(s) with members of a ring group.',
  ),
  'transferMisconfiguration?': TransferMisconfigurationSchema.describe(
    'Issue(s) with transferring or forwarding to an external entity.',
  ),
  'voicemailMisconfiguration?': VoicemailMisconfigurationSchema.describe(
    'Issue(s) with sending to voicemail.',
  ),
}).describe(
  'An alert triggered when Google Voice configuration becomes invalid, generally due to an external entity being modified or deleted.',
)

export type VoiceMisconfiguration = typeof VoiceMisconfigurationSchema.infer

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
      'customerId?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAlertsResponseSchema['~standard'] },
})

export const getV1beta1AlertsAlertIdHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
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
      'customerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': AlertSchema['~standard'] },
})

export const deleteV1beta1AlertsAlertIdHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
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
      'customerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1beta1AlertsAlertIdFeedbackHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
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
      'customerId?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAlertFeedbackResponseSchema['~standard'] },
})

export const postV1beta1AlertsAlertIdFeedbackHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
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
      'customerId?': 'string',
    })['~standard'],
  },
  json: { '~standard': AlertFeedbackSchema['~standard'] },
  response: { '~standard': AlertFeedbackSchema['~standard'] },
})

export const getV1beta1AlertsAlertIdMetadataHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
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
      'customerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': AlertMetadataSchema['~standard'] },
})

export const postV1beta1AlertsAlertIdUndeleteHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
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
    })['~standard'],
  },
  json: { '~standard': UndeleteAlertRequestSchema['~standard'] },
  response: { '~standard': AlertSchema['~standard'] },
})

export const postV1beta1AlertsBatchDeleteHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': BatchDeleteAlertsRequestSchema['~standard'] },
  response: { '~standard': BatchDeleteAlertsResponseSchema['~standard'] },
})

export const postV1beta1AlertsBatchUndeleteHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': BatchUndeleteAlertsRequestSchema['~standard'] },
  response: { '~standard': BatchUndeleteAlertsResponseSchema['~standard'] },
})

export const getV1beta1SettingsHandler = defineHandler({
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
      'customerId?': 'string',
    })['~standard'],
  },
  response: { '~standard': SettingsSchema['~standard'] },
})

export const patchV1beta1SettingsHandler = defineHandler({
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
      'customerId?': 'string',
    })['~standard'],
  },
  json: { '~standard': SettingsSchema['~standard'] },
  response: { '~standard': SettingsSchema['~standard'] },
})
