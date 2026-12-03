import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccountSuspensionDetailsSchema = Schema.Struct({
  abuseReason: Schema.optionalKey(
    Schema.Literals([
      'ACCOUNT_SUSPENSION_ABUSE_REASON_UNSPECIFIED',
      'TOS_VIOLATION',
      'SPAM',
      'PHISHING',
      'TRAFFIC_PUMPING',
      'FRAUD',
      'NUMBER_HARVESTING',
      'PAYMENTS_FRAUD',
      'UNWANTED_CONTENT',
    ]).annotate({
      description: 'The reason why this account is receiving an account suspension warning.',
    }),
  ),
  productName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the product being abused. This is restricted to only the following values: "Gmail" "Google Workspace" "Payments" "Voice" "YouTube" "Other"',
    }),
  ),
}).annotate({
  description: 'Details about why an account is receiving an account suspension warning.',
})

export type AccountSuspensionDetails = Schema.Schema.Type<typeof AccountSuspensionDetailsSchema>

export const AccountSuspensionWarningSchema = Schema.Struct({
  appealWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amount of time remaining to appeal an imminent suspension. After this window has elapsed, the account will be suspended. Only populated if the account suspension is in WARNING state.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'ACCOUNT_SUSPENSION_WARNING_STATE_UNSPECIFIED',
      'WARNING',
      'SUSPENDED',
      'APPEAL_APPROVED',
      'APPEAL_SUBMITTED',
    ]).annotate({ description: 'Account suspension warning state.' }),
  ),
  suspensionDetails: Schema.optionalKey(
    Schema.Array(AccountSuspensionDetailsSchema).annotate({
      description: 'Details about why an account is being suspended.',
    }),
  ),
}).annotate({
  description: "LINT.IfChange A warning that the customer's account is about to be suspended.",
})

export type AccountSuspensionWarning = Schema.Schema.Type<typeof AccountSuspensionWarningSchema>

export const LoginDetailsSchema = Schema.Struct({
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The human-readable IP address (for example, `11.22.33.44`) that is associated with the warning event.',
    }),
  ),
  loginTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The successful login time that is associated with the warning event. This isn't present for blocked login attempts.",
    }),
  ),
}).annotate({ description: 'The details of the login action.' })

export type LoginDetails = Schema.Schema.Type<typeof LoginDetailsSchema>

export const AccountWarningSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The email of the user that this event belongs to.',
    }),
  ),
  loginDetails: Schema.optionalKey(
    LoginDetailsSchema.annotate({
      description:
        'Optional. Details of the login action associated with the warning event. This is only available for: * Suspicious login * Suspicious login (less secure app) * Suspicious programmatic login * User suspended (suspicious activity)',
    }),
  ),
}).annotate({ description: 'Alerts for user account warning events.' })

export type AccountWarning = Schema.Schema.Type<typeof AccountWarningSchema>

export const ActionInfoSchema = Schema.Struct({}).annotate({
  description: 'Metadata related to the action.',
})

export type ActionInfo = Schema.Schema.Type<typeof ActionInfoSchema>

export const ActivityRuleSchema = Schema.Struct({
  actionNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of action names associated with the rule threshold.',
    }),
  ),
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'Rule create timestamp.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the rule.' }),
  ),
  displayName: Schema.optionalKey(Schema.String.annotate({ description: 'Alert display name.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule name.' })),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Query that is used to get the data from the associated source.',
    }),
  ),
  supersededAlerts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of alert IDs superseded by this alert. It is used to indicate that this alert is essentially extension of superseded alerts and we found the relationship after creating these alerts.',
    }),
  ),
  supersedingAlert: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Alert ID superseding this alert. It is used to indicate that superseding alert is essentially extension of this alert and we found the relationship after creating both alerts.',
    }),
  ),
  threshold: Schema.optionalKey(
    Schema.String.annotate({ description: 'Alert threshold is for example “COUNT > 5”.' }),
  ),
  triggerSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The trigger sources for this rule. * GMAIL_EVENTS * DEVICE_EVENTS * USER_EVENTS',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of the last update to the rule.' }),
  ),
  windowSize: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rule window size. Possible values are 1 hour or 24 hours.',
    }),
  ),
}).annotate({
  description: 'Alerts from Google Workspace Security Center rules service configured by an admin.',
})

export type ActivityRule = Schema.Schema.Type<typeof ActivityRuleSchema>

export const AlertMetadataSchema = Schema.Struct({
  alertId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The alert identifier.' }),
  ),
  assignee: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the user assigned to the alert.' }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique identifier of the Google Workspace account of the customer.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of an alert metadata from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform metadata updates in order to avoid race conditions: An `etag` is returned in the response which contains alert metadata, and systems are expected to put that etag in the request to update alert metadata to ensure that their change will be applied to the same version of the alert metadata. If no `etag` is provided in the call to update alert metadata, then the existing alert metadata is overwritten blindly.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The severity value of the alert. Alert Center will set this field at alert creation time, default's to an empty string when it could not be determined. The supported values for update actions on this field are the following: * HIGH * MEDIUM * LOW",
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current status of the alert. The supported values are the following: * NOT_STARTED * IN_PROGRESS * CLOSED',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this metadata was last updated.',
    }),
  ),
}).annotate({ description: 'An alert metadata.' })

export type AlertMetadata = Schema.Schema.Type<typeof AlertMetadataSchema>

export const AlertSchema = Schema.Struct({
  alertId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The unique identifier for the alert.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time this alert was created.' }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique identifier of the Google Workspace account of the customer.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Optional. The data associated with this alert, for example google.apps.alertcenter.type.DeviceCompromised.',
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. `True` if this alert is marked for deletion.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The time the event that caused this alert ceased being active. If provided, the end time must not be earlier than the start time. If not provided, it indicates an ongoing alert.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of an alert from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform alert updates in order to avoid race conditions: An `etag` is returned in the response which contains alerts, and systems are expected to put that etag in the request to update alert to ensure that their change will be applied to the same version of the alert. If no `etag` is provided in the call to update alert, then the existing alert is overwritten blindly.',
    }),
  ),
  metadata: Schema.optionalKey(
    AlertMetadataSchema.annotate({
      description: 'Output only. The metadata associated with this alert.',
    }),
  ),
  securityInvestigationToolLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. An optional [Security Investigation Tool](https://support.google.com/a/answer/7575955) query for this alert.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A unique identifier for the system that reported the alert. This is output only after alert is created. Supported sources are any of the following: * Google Operations * Mobile device management * Gmail phishing * Data Loss Prevention * Domain wide takeout * State sponsored attack * Google identity * Apps outage',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The time the event that caused this alert was started or detected.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The type of the alert. This is output only after alert is created. For a list of available alert types see [Google Workspace Alert types](https://developers.google.com/admin-sdk/alertcenter/reference/alert-types).',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time this alert was last updated.' }),
  ),
}).annotate({ description: 'An alert affecting a customer.' })

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const AlertFeedbackSchema = Schema.Struct({
  alertId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The alert identifier.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time this feedback was created.' }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique identifier of the Google Workspace account of the customer.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The email of the user that provided the feedback.',
    }),
  ),
  feedbackId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The unique identifier for the feedback.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'ALERT_FEEDBACK_TYPE_UNSPECIFIED',
      'NOT_USEFUL',
      'SOMEWHAT_USEFUL',
      'VERY_USEFUL',
    ]).annotate({ description: 'Required. The type of the feedback.' }),
  ),
}).annotate({ description: 'A customer feedback about an alert.' })

export type AlertFeedback = Schema.Schema.Type<typeof AlertFeedbackSchema>

export const ApnsCertificateExpirationInfoSchema = Schema.Struct({
  appleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Apple ID used to create the certificate. It may be blank if admins didn't enter it.",
    }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expiration date of the APNS certificate.' }),
  ),
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'The UID of the certificate.' })),
}).annotate({
  description:
    'The explanation message associated with "APNS certificate is expiring soon" and "APNS certificate has expired" alerts.',
})

export type ApnsCertificateExpirationInfo = Schema.Schema.Type<
  typeof ApnsCertificateExpirationInfoSchema
>

export const RequestInfoSchema = Schema.Struct({
  appDeveloperEmail: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of app developers who triggered notifications for above application.',
    }),
  ),
  appKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The application that requires the SQL setup.',
    }),
  ),
  numberOfRequests: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Number of requests sent for this application to set up default SQL instance.',
    }),
  ),
}).annotate({ description: 'Requests for one application that needs default SQL setup.' })

export type RequestInfo = Schema.Schema.Type<typeof RequestInfoSchema>

export const AppMakerSqlSetupNotificationSchema = Schema.Struct({
  requestInfo: Schema.optionalKey(
    Schema.Array(RequestInfoSchema).annotate({
      description: 'List of applications with requests for default SQL set up.',
    }),
  ),
}).annotate({
  description: 'Alerts from App Maker to notify admins to set up default SQL instance.',
})

export type AppMakerSqlSetupNotification = Schema.Schema.Type<
  typeof AppMakerSqlSetupNotificationSchema
>

export const AppSettingsChangedSchema = Schema.Struct({
  alertDetails: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Any other associated alert details, for example, AlertConfiguration.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule name' })),
}).annotate({
  description:
    'Alerts from AppSettingsChanged bucket Rules configured by Admin which contain the below rules. Calendar settings changed Drive settings changed Email settings changed Mobile settings changed',
})

export type AppSettingsChanged = Schema.Schema.Type<typeof AppSettingsChangedSchema>

export const MergeInfoSchema = Schema.Struct({
  newAlertId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. New alert ID. Reference the [google.apps.alertcenter.Alert] with this ID for the current state.',
    }),
  ),
  newIncidentTrackingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new tracking ID from the parent incident.' }),
  ),
}).annotate({ description: 'New alert tracking numbers.' })

export type MergeInfo = Schema.Schema.Type<typeof MergeInfoSchema>

export const AppsOutageSchema = Schema.Struct({
  dashboardUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the outage event in Google Workspace Status Dashboard',
    }),
  ),
  incidentTrackingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Incident tracking ID.' }),
  ),
  mergeInfo: Schema.optionalKey(
    MergeInfoSchema.annotate({
      description:
        'Indicates new alert details under which the outage is communicated. Only populated when Status is MERGED.',
    }),
  ),
  nextUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp by which the next update is expected to arrive.',
    }),
  ),
  products: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of products impacted by the outage.',
    }),
  ),
  resolutionTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp when the outage is expected to be resolved, or has confirmed resolution. Provided only when known.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'NEW',
      'ONGOING',
      'RESOLVED',
      'FALSE_POSITIVE',
      'PARTIALLY_RESOLVED',
      'MERGED',
      'DOWNGRADED',
    ]).annotate({ description: 'Current outage status.' }),
  ),
}).annotate({ description: 'An outage incident reported for a Google Workspace service.' })

export type AppsOutage = Schema.Schema.Type<typeof AppsOutageSchema>

export const CsvRowSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The data entries in a CSV file row, as a string array rather than a single comma-separated string.',
    }),
  ),
}).annotate({ description: 'A representation of a single data row in a CSV file.' })

export type CsvRow = Schema.Schema.Type<typeof CsvRowSchema>

export const CsvSchema = Schema.Struct({
  dataRows: Schema.optionalKey(
    Schema.Array(CsvRowSchema).annotate({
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

export type Csv = Schema.Schema.Type<typeof CsvSchema>

export const AttachmentSchema = Schema.Struct({
  csv: Schema.optionalKey(CsvSchema.annotate({ description: 'A CSV file attachment.' })),
}).annotate({ description: 'Attachment with application-specific information about an alert.' })

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const DomainIdSchema = Schema.Struct({
  customerPrimaryDomain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary domain for the customer.' }),
  ),
}).annotate({ description: 'Domain ID of Gmail phishing alerts.' })

export type DomainId = Schema.Schema.Type<typeof DomainIdSchema>

export const UserSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the user.' }),
  ),
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the user.' }),
  ),
}).annotate({ description: 'A user.' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const MaliciousEntitySchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The header from display name.' }),
  ),
  entity: Schema.optionalKey(
    UserSchema.annotate({ description: 'The actor who triggered a gmail phishing alert.' }),
  ),
  fromHeader: Schema.optionalKey(
    Schema.String.annotate({ description: 'The sender email address.' }),
  ),
}).annotate({ description: 'Entity whose actions triggered a Gmail phishing alert.' })

export type MaliciousEntity = Schema.Schema.Type<typeof MaliciousEntitySchema>

export const GmailMessageInfoSchema = Schema.Struct({
  attachmentsSha256Hash: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The `SHA256` hash of email's attachment and all MIME parts.",
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date of the event related to this email.' }),
  ),
  md5HashMessageBody: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hash of the message body text.' }),
  ),
  md5HashSubject: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MD5 Hash of email's subject (only available for reported emails).",
    }),
  ),
  messageBodySnippet: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The snippet of the message body text (only available for reported emails).',
    }),
  ),
  messageId: Schema.optionalKey(Schema.String.annotate({ description: 'The message ID.' })),
  recipient: Schema.optionalKey(
    Schema.String.annotate({ description: 'The recipient of this email.' }),
  ),
  sentTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The sent time of the email.' }),
  ),
  subjectText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email subject text (only available for reported emails).',
    }),
  ),
}).annotate({ description: 'Details of a message in phishing spike alert.' })

export type GmailMessageInfo = Schema.Schema.Type<typeof GmailMessageInfoSchema>

export const BadWhitelistSchema = Schema.Struct({
  domainId: Schema.optionalKey(DomainIdSchema.annotate({ description: 'The domain ID.' })),
  maliciousEntity: Schema.optionalKey(
    MaliciousEntitySchema.annotate({
      description: 'The entity whose actions triggered a Gmail phishing alert.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(GmailMessageInfoSchema).annotate({
      description: 'The list of messages contained by this alert.',
    }),
  ),
  sourceIp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source IP address of the malicious email, for example, `127.0.0.1`.',
    }),
  ),
}).annotate({
  description:
    'Alert for setting the domain or IP that malicious email comes from as whitelisted domain or IP in Gmail advanced settings.',
})

export type BadWhitelist = Schema.Schema.Type<typeof BadWhitelistSchema>

export const BatchDeleteAlertsRequestSchema = Schema.Struct({
  alertId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. The list of alert IDs to delete.',
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
    }),
  ),
}).annotate({ description: 'A request to perform batch delete on alerts.' })

export type BatchDeleteAlertsRequest = Schema.Schema.Type<typeof BatchDeleteAlertsRequestSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const BatchDeleteAlertsResponseSchema = Schema.Struct({
  failedAlertStatus: Schema.optionalKey(
    Schema.Record(Schema.String, StatusSchema).annotate({
      description: 'The status details for each failed `alert_id`.',
    }),
  ),
  successAlertIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The successful list of alert IDs.' }),
  ),
}).annotate({ description: 'Response to batch delete operation on alerts.' })

export type BatchDeleteAlertsResponse = Schema.Schema.Type<typeof BatchDeleteAlertsResponseSchema>

export const BatchUndeleteAlertsRequestSchema = Schema.Struct({
  alertId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. The list of alert IDs to undelete.',
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
    }),
  ),
}).annotate({ description: 'A request to perform batch undelete on alerts.' })

export type BatchUndeleteAlertsRequest = Schema.Schema.Type<typeof BatchUndeleteAlertsRequestSchema>

export const BatchUndeleteAlertsResponseSchema = Schema.Struct({
  failedAlertStatus: Schema.optionalKey(
    Schema.Record(Schema.String, StatusSchema).annotate({
      description: 'The status details for each failed `alert_id`.',
    }),
  ),
  successAlertIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The successful list of alert IDs.' }),
  ),
}).annotate({ description: 'Response to batch undelete operation on alerts.' })

export type BatchUndeleteAlertsResponse = Schema.Schema.Type<
  typeof BatchUndeleteAlertsResponseSchema
>

export const CloudPubsubTopicSchema = Schema.Struct({
  payloadFormat: Schema.optionalKey(
    Schema.Literals(['PAYLOAD_FORMAT_UNSPECIFIED', 'JSON']).annotate({
      description:
        'Optional. The format of the payload that would be sent. If not specified the format will be JSON.',
    }),
  ),
  topicName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `name` field of a Cloud Pubsub [Topic] (https://cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#Topic).',
    }),
  ),
}).annotate({
  description:
    'A reference to a Cloud Pubsub topic. To register for notifications, the owner of the topic must grant `alerts-api-push-notifications@system.gserviceaccount.com` the `projects.topics.publish` permission.',
})

export type CloudPubsubTopic = Schema.Schema.Type<typeof CloudPubsubTopicSchema>

export const DeviceCompromisedSecurityDetailSchema = Schema.Struct({
  deviceCompromisedState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The device compromised state. Possible values are "`Compromised`" or "`Not Compromised`".',
    }),
  ),
  deviceId: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The device ID.' })),
  deviceModel: Schema.optionalKey(
    Schema.String.annotate({ description: 'The model of the device.' }),
  ),
  deviceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the device.' }),
  ),
  iosVendorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required for iOS, empty for others.' }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The device resource ID.' }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The serial number of the device.' }),
  ),
}).annotate({ description: 'Detailed information of a single MDM device compromised event.' })

export type DeviceCompromisedSecurityDetail = Schema.Schema.Type<
  typeof DeviceCompromisedSecurityDetailSchema
>

export const DeviceCompromisedSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email of the user this alert was created for.' }),
  ),
  events: Schema.optionalKey(
    Schema.Array(DeviceCompromisedSecurityDetailSchema).annotate({
      description: 'Required. The list of security events.',
    }),
  ),
}).annotate({ description: 'A mobile device compromised alert. Derived from audit logs.' })

export type DeviceCompromised = Schema.Schema.Type<typeof DeviceCompromisedSchema>

export const PredefinedDetectorInfoSchema = Schema.Struct({
  detectorName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name that uniquely identifies the detector.' }),
  ),
}).annotate({ description: 'Detector provided by Google.' })

export type PredefinedDetectorInfo = Schema.Schema.Type<typeof PredefinedDetectorInfoSchema>

export const UserDefinedDetectorInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the detector.' }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource name that uniquely identifies the detector.' }),
  ),
}).annotate({ description: 'Detector defined by administrators.' })

export type UserDefinedDetectorInfo = Schema.Schema.Type<typeof UserDefinedDetectorInfoSchema>

export const MatchInfoSchema = Schema.Struct({
  predefinedDetector: Schema.optionalKey(
    PredefinedDetectorInfoSchema.annotate({
      description: 'For matched detector predefined by Google.',
    }),
  ),
  userDefinedDetector: Schema.optionalKey(
    UserDefinedDetectorInfoSchema.annotate({
      description: 'For matched detector defined by administrators.',
    }),
  ),
}).annotate({
  description: 'Proto that contains match information from the condition part of the rule.',
})

export type MatchInfo = Schema.Schema.Type<typeof MatchInfoSchema>

export const ResourceInfoSchema = Schema.Struct({
  documentId: Schema.optionalKey(Schema.String.annotate({ description: 'Drive file ID.' })),
  resourceTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title of the resource, for example email subject, or document title.',
    }),
  ),
}).annotate({ description: 'Proto that contains resource information.' })

export type ResourceInfo = Schema.Schema.Type<typeof ResourceInfoSchema>

export const RuleInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'User provided name of the rule.' }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource name that uniquely identifies the rule.' }),
  ),
}).annotate({ description: 'Proto that contains rule information.' })

export type RuleInfo = Schema.Schema.Type<typeof RuleInfoSchema>

export const RuleViolationInfoSchema = Schema.Struct({
  dataSource: Schema.optionalKey(
    Schema.Literals(['DATA_SOURCE_UNSPECIFIED', 'DRIVE']).annotate({
      description: 'Source of the data.',
    }),
  ),
  matchInfo: Schema.optionalKey(
    Schema.Array(MatchInfoSchema).annotate({
      description: 'List of matches that were found in the resource content.',
    }),
  ),
  recipients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Resource recipients. For Drive, they are grantees that the Drive file was shared with at the time of rule triggering. Valid values include user emails, group emails, domains, or 'anyone' if the file was publicly accessible. If the file was private the recipients list will be empty. For Gmail, they are emails of the users or groups that the Gmail message was sent to.",
    }),
  ),
  resourceInfo: Schema.optionalKey(
    ResourceInfoSchema.annotate({
      description: 'Details of the resource which violated the rule.',
    }),
  ),
  ruleInfo: Schema.optionalKey(
    RuleInfoSchema.annotate({ description: 'Details of the violated rule.' }),
  ),
  suppressedActionTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'ACTION_TYPE_UNSPECIFIED',
        'DRIVE_BLOCK_EXTERNAL_SHARING',
        'DRIVE_WARN_ON_EXTERNAL_SHARING',
        'DELETE_WEBPROTECT_EVIDENCE',
        'ALERT',
        'RULE_ACTIVATE',
        'RULE_DEACTIVATE',
      ]),
    ).annotate({ description: 'Actions suppressed due to other actions with higher priority.' }),
  ),
  trigger: Schema.optionalKey(
    Schema.Literals(['TRIGGER_UNSPECIFIED', 'DRIVE_SHARE']).annotate({
      description: 'Trigger of the rule.',
    }),
  ),
  triggeredActionInfo: Schema.optionalKey(
    Schema.Array(ActionInfoSchema).annotate({
      description: 'Metadata related to the triggered actions.',
    }),
  ),
  triggeredActionTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'ACTION_TYPE_UNSPECIFIED',
        'DRIVE_BLOCK_EXTERNAL_SHARING',
        'DRIVE_WARN_ON_EXTERNAL_SHARING',
        'DELETE_WEBPROTECT_EVIDENCE',
        'ALERT',
        'RULE_ACTIVATE',
        'RULE_DEACTIVATE',
      ]),
    ).annotate({ description: 'Actions applied as a consequence of the rule being triggered.' }),
  ),
  triggeringUserEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email of the user who caused the violation. Value could be empty if not applicable, for example, a violation found by drive continuous scan.',
    }),
  ),
}).annotate({
  description:
    'Common alert information about violated rules that are configured by Google Workspace administrators.',
})

export type RuleViolationInfo = Schema.Schema.Type<typeof RuleViolationInfoSchema>

export const DlpRuleViolationSchema = Schema.Struct({
  ruleViolationInfo: Schema.optionalKey(
    RuleViolationInfoSchema.annotate({
      description:
        'Details about the violated DLP rule. Admins can use the predefined detectors provided by Google Cloud DLP https://cloud.google.com/dlp/ when setting up a DLP rule. Matched Cloud DLP detectors in this violation if any will be captured in the MatchInfo.predefined_detector.',
    }),
  ),
}).annotate({
  description: 'Alerts that get triggered on violations of Data Loss Prevention (DLP) rules.',
})

export type DlpRuleViolation = Schema.Schema.Type<typeof DlpRuleViolationSchema>

export const DomainWideTakeoutInitiatedSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email of the admin who initiated the takeout.' }),
  ),
  takeoutRequestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The takeout request ID.' }),
  ),
}).annotate({
  description:
    'A takeout operation for the entire domain was initiated by an admin. Derived from audit logs.',
})

export type DomainWideTakeoutInitiated = Schema.Schema.Type<typeof DomainWideTakeoutInitiatedSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GoogleOperationsSchema = Schema.Struct({
  affectedUserEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of emails which correspond to the users directly affected by the incident.',
    }),
  ),
  attachmentData: Schema.optionalKey(
    AttachmentSchema.annotate({
      description:
        'Optional. Application-specific data for an incident, provided when the Google Workspace application which reported the incident cannot be completely restored to a valid state.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed, freeform incident description.' }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Customer domain for email template personalization.' }),
  ),
  header: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A header to display above the incident message. Typically used to attach a localized notice on the timeline for followup comms translations.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A one-line incident description.' }),
  ),
}).annotate({
  description: 'An incident reported by Google Operations for a Google Workspace application.',
})

export type GoogleOperations = Schema.Schema.Type<typeof GoogleOperationsSchema>

export const ListAlertFeedbackResponseSchema = Schema.Struct({
  feedback: Schema.optionalKey(
    Schema.Array(AlertFeedbackSchema).annotate({
      description:
        'The list of alert feedback. Feedback entries for each alert are ordered by creation time descending.',
    }),
  ),
}).annotate({ description: 'Response message for an alert feedback listing request.' })

export type ListAlertFeedbackResponse = Schema.Schema.Type<typeof ListAlertFeedbackResponseSchema>

export const ListAlertsResponseSchema = Schema.Struct({
  alerts: Schema.optionalKey(
    Schema.Array(AlertSchema).annotate({ description: 'The list of alerts.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token for the next page. If not empty, indicates that there may be more alerts that match the listing request; this value can be used in a subsequent ListAlertsRequest to get alerts continuing from last result of the current list call.',
    }),
  ),
}).annotate({ description: 'Response message for an alert listing request.' })

export type ListAlertsResponse = Schema.Schema.Type<typeof ListAlertsResponseSchema>

export const MailPhishingSchema = Schema.Struct({
  domainId: Schema.optionalKey(DomainIdSchema.annotate({ description: 'The domain ID.' })),
  isInternal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If `true`, the email originated from within the organization.',
    }),
  ),
  maliciousEntity: Schema.optionalKey(
    MaliciousEntitySchema.annotate({
      description: 'The entity whose actions triggered a Gmail phishing alert.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(GmailMessageInfoSchema).annotate({
      description: 'The list of messages contained by this alert.',
    }),
  ),
  systemActionType: Schema.optionalKey(
    Schema.Literals([
      'SYSTEM_ACTION_TYPE_UNSPECIFIED',
      'NO_OPERATION',
      'REMOVED_FROM_INBOX',
    ]).annotate({ description: 'System actions on the messages.' }),
  ),
}).annotate({
  description:
    'Proto for all phishing alerts with common payload. Supported types are any of the following: * User reported phishing * User reported spam spike * Suspicious message reported * Phishing reclassification * Malware reclassification * Gmail potential employee spoofing',
})

export type MailPhishing = Schema.Schema.Type<typeof MailPhishingSchema>

export const MandatoryServiceAnnouncementSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed, freeform text describing the announcement' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'One line summary of the announcement' }),
  ),
}).annotate({
  description:
    'Alert Created by the MSA team for communications necessary for continued use of Google Workspace Products.',
})

export type MandatoryServiceAnnouncement = Schema.Schema.Type<
  typeof MandatoryServiceAnnouncementSchema
>

export const NotificationSchema = Schema.Struct({
  cloudPubsubTopic: Schema.optionalKey(
    CloudPubsubTopicSchema.annotate({ description: 'A Google Cloud Pub/sub topic destination.' }),
  ),
}).annotate({
  description:
    'Settings for callback notifications. For more details see [Google Workspace Alert Notification](https://developers.google.com/admin-sdk/alertcenter/guides/notifications).',
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const PhishingSpikeSchema = Schema.Struct({
  domainId: Schema.optionalKey(DomainIdSchema.annotate({ description: 'The domain ID.' })),
  isInternal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If `true`, the email originated from within the organization.',
    }),
  ),
  maliciousEntity: Schema.optionalKey(
    MaliciousEntitySchema.annotate({
      description: 'The entity whose actions triggered a Gmail phishing alert.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(GmailMessageInfoSchema).annotate({
      description: 'The list of messages contained by this alert.',
    }),
  ),
}).annotate({
  description:
    'Alert for a spike in user reported phishing. *Warning*: This type has been deprecated. Use [MailPhishing](/admin-sdk/alertcenter/reference/rest/v1beta1/MailPhishing) instead.',
})

export type PhishingSpike = Schema.Schema.Type<typeof PhishingSpikeSchema>

export const PrimaryAdminChangedEventSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'domain in which actioned occurred' }),
  ),
  previousAdminEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email of person who was the primary admin before the action',
    }),
  ),
  updatedAdminEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email of person who is the primary admin after the action',
    }),
  ),
}).annotate({
  description:
    "Event occurred when primary admin changed in customer's account. The event are being received from insight forwarder",
})

export type PrimaryAdminChangedEvent = Schema.Schema.Type<typeof PrimaryAdminChangedEventSchema>

export const ReportingRuleSchema = Schema.Struct({
  alertDetails: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Any other associated alert details, for example, AlertConfiguration.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule name' })),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Alert Rule query Sample Query query { condition { filter { expected_application_id: 777491262838 expected_event_name: "indexable_content_change" filter_op: IN } } conjunction_operator: OR }',
    }),
  ),
}).annotate({ description: 'Alerts from Reporting Rules configured by Admin.' })

export type ReportingRule = Schema.Schema.Type<typeof ReportingRuleSchema>

export const SSOProfileCreatedEventSchema = Schema.Struct({
  inboundSsoProfileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'sso profile name which got created' }),
  ),
}).annotate({
  description:
    "Event occurred when SSO Profile created in customer's account. The event are being received from insight forwarder",
})

export type SSOProfileCreatedEvent = Schema.Schema.Type<typeof SSOProfileCreatedEventSchema>

export const SSOProfileDeletedEventSchema = Schema.Struct({
  inboundSsoProfileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'sso profile name which got deleted' }),
  ),
}).annotate({
  description:
    "Event occurred when SSO Profile deleted in customer's account. The event are being received from insight forwarder",
})

export type SSOProfileDeletedEvent = Schema.Schema.Type<typeof SSOProfileDeletedEventSchema>

export const SSOProfileUpdatedEventSchema = Schema.Struct({
  inboundSsoProfileChanges: Schema.optionalKey(
    Schema.String.annotate({ description: 'changes made to sso profile' }),
  ),
  inboundSsoProfileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'sso profile name which got updated' }),
  ),
}).annotate({
  description:
    "Event occurred when SSO Profile updated in customer's account. The event are being received from insight forwarder",
})

export type SSOProfileUpdatedEvent = Schema.Schema.Type<typeof SSOProfileUpdatedEventSchema>

export const SuperAdminPasswordResetEventSchema = Schema.Struct({
  userEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'email of person whose password was reset' }),
  ),
}).annotate({
  description:
    "Event occurred when password was reset for super admin in customer's account. The event are being received from insight forwarder",
})

export type SuperAdminPasswordResetEvent = Schema.Schema.Type<
  typeof SuperAdminPasswordResetEventSchema
>

export const SensitiveAdminActionSchema = Schema.Struct({
  actorEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email of person who performed the action' }),
  ),
  eventTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which event occurred' }),
  ),
  primaryAdminChangedEvent: Schema.optionalKey(
    PrimaryAdminChangedEventSchema.annotate({
      description: "Event occurred when primary admin changed in customer's account",
    }),
  ),
  ssoProfileCreatedEvent: Schema.optionalKey(
    SSOProfileCreatedEventSchema.annotate({
      description: "Event occurred when SSO Profile created in customer's account",
    }),
  ),
  ssoProfileDeletedEvent: Schema.optionalKey(
    SSOProfileDeletedEventSchema.annotate({
      description: "Event occurred when SSO Profile deleted in customer's account",
    }),
  ),
  ssoProfileUpdatedEvent: Schema.optionalKey(
    SSOProfileUpdatedEventSchema.annotate({
      description: "Event occurred when SSO Profile updated in customer's account",
    }),
  ),
  superAdminPasswordResetEvent: Schema.optionalKey(
    SuperAdminPasswordResetEventSchema.annotate({
      description: "Event occurred when password was reset for super admin in customer's account",
    }),
  ),
}).annotate({
  description: 'Alert that is triggered when Sensitive Admin Action occur in customer account.',
})

export type SensitiveAdminAction = Schema.Schema.Type<typeof SensitiveAdminActionSchema>

export const SettingsSchema = Schema.Struct({
  notifications: Schema.optionalKey(
    Schema.Array(NotificationSchema).annotate({ description: 'The list of notifications.' }),
  ),
}).annotate({ description: 'Customer-level settings.' })

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const StateSponsoredAttackSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email of the user this incident was created for.' }),
  ),
}).annotate({ description: 'A state-sponsored attack alert. Derived from audit logs.' })

export type StateSponsoredAttack = Schema.Schema.Type<typeof StateSponsoredAttackSchema>

export const SuspiciousActivitySecurityDetailSchema = Schema.Struct({
  deviceId: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The device ID.' })),
  deviceModel: Schema.optionalKey(
    Schema.String.annotate({ description: 'The model of the device.' }),
  ),
  deviceProperty: Schema.optionalKey(
    Schema.String.annotate({ description: 'The device property which was changed.' }),
  ),
  deviceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the device.' }),
  ),
  iosVendorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required for iOS, empty for others.' }),
  ),
  newValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The new value of the device property after the change.',
    }),
  ),
  oldValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The old value of the device property before the change.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The device resource ID.' }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The serial number of the device.' }),
  ),
}).annotate({ description: 'Detailed information of a single MDM suspicious activity event.' })

export type SuspiciousActivitySecurityDetail = Schema.Schema.Type<
  typeof SuspiciousActivitySecurityDetailSchema
>

export const SuspiciousActivitySchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email of the user this alert was created for.' }),
  ),
  events: Schema.optionalKey(
    Schema.Array(SuspiciousActivitySecurityDetailSchema).annotate({
      description: 'Required. The list of security events.',
    }),
  ),
}).annotate({ description: 'A mobile suspicious activity alert. Derived from audit logs.' })

export type SuspiciousActivity = Schema.Schema.Type<typeof SuspiciousActivitySchema>

export const TransferErrorSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "User's email address. This may be unavailable if the entity was deleted.",
    }),
  ),
  entityType: Schema.optionalKey(
    Schema.Literals([
      'TRANSFER_ENTITY_TYPE_UNSPECIFIED',
      'TRANSFER_AUTO_ATTENDANT',
      'TRANSFER_RING_GROUP',
      'TRANSFER_USER',
    ]).annotate({
      description:
        'Type of entity being transferred to. For ring group members, this should always be USER.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ring group or auto attendant ID. Not set for users.' }),
  ),
  invalidReason: Schema.optionalKey(
    Schema.Literals([
      'TRANSFER_INVALID_REASON_UNSPECIFIED',
      'TRANSFER_TARGET_DELETED',
      'UNLICENSED',
      'SUSPENDED',
      'NO_PHONE_NUMBER',
    ]).annotate({ description: 'Reason for the error.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "User's full name, or the ring group / auto attendant name. This may be unavailable if the entity was deleted.",
    }),
  ),
}).annotate({ description: 'Details for an invalid transfer or forward.' })

export type TransferError = Schema.Schema.Type<typeof TransferErrorSchema>

export const TransferMisconfigurationSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(TransferErrorSchema).annotate({
      description: 'Details for each invalid transfer or forward.',
    }),
  ),
}).annotate({ description: 'Error related to transferring or forwarding a phone call.' })

export type TransferMisconfiguration = Schema.Schema.Type<typeof TransferMisconfigurationSchema>

export const UndeleteAlertRequestSchema = Schema.Struct({
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The unique identifier of the Google Workspace account of the customer the alert is associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
    }),
  ),
}).annotate({ description: 'A request to undelete a specific alert that was marked for deletion.' })

export type UndeleteAlertRequest = Schema.Schema.Type<typeof UndeleteAlertRequestSchema>

export const UserChangesSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule name' })),
}).annotate({
  description:
    'Alerts from UserChanges bucket Rules for predefined rules which contain the below rules. Suspended user made active New user Added User suspended (by admin) User granted admin privileges User admin privileges revoked User deleted Users password changed',
})

export type UserChanges = Schema.Schema.Type<typeof UserChangesSchema>

export const VoicemailRecipientErrorSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address of the invalid recipient. This may be unavailable if the recipient was deleted.',
    }),
  ),
  invalidReason: Schema.optionalKey(
    Schema.Literals([
      'EMAIL_INVALID_REASON_UNSPECIFIED',
      'OUT_OF_QUOTA',
      'RECIPIENT_DELETED',
    ]).annotate({ description: 'Reason for the error.' }),
  ),
}).annotate({ description: 'Issue(s) with a voicemail recipient.' })

export type VoicemailRecipientError = Schema.Schema.Type<typeof VoicemailRecipientErrorSchema>

export const VoicemailMisconfigurationSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(VoicemailRecipientErrorSchema).annotate({
      description: 'Issue(s) with voicemail recipients.',
    }),
  ),
}).annotate({ description: 'Issue(s) with sending to voicemail.' })

export type VoicemailMisconfiguration = Schema.Schema.Type<typeof VoicemailMisconfigurationSchema>

export const VoiceMisconfigurationSchema = Schema.Struct({
  entityName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the entity whose configuration is now invalid.',
    }),
  ),
  entityType: Schema.optionalKey(
    Schema.Literals(['ENTITY_TYPE_UNSPECIFIED', 'AUTO_ATTENDANT', 'RING_GROUP']).annotate({
      description: 'Type of the entity whose configuration is now invalid.',
    }),
  ),
  fixUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link that the admin can follow to fix the issue.' }),
  ),
  membersMisconfiguration: Schema.optionalKey(
    TransferMisconfigurationSchema.annotate({
      description: 'Issue(s) with members of a ring group.',
    }),
  ),
  transferMisconfiguration: Schema.optionalKey(
    TransferMisconfigurationSchema.annotate({
      description: 'Issue(s) with transferring or forwarding to an external entity.',
    }),
  ),
  voicemailMisconfiguration: Schema.optionalKey(
    VoicemailMisconfigurationSchema.annotate({
      description: 'Issue(s) with sending to voicemail.',
    }),
  ),
}).annotate({
  description:
    'An alert triggered when Google Voice configuration becomes invalid, generally due to an external entity being modified or deleted.',
})

export type VoiceMisconfiguration = Schema.Schema.Type<typeof VoiceMisconfigurationSchema>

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
      customerId: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAlertsResponseSchema),
})

export const getV1beta1AlertsAlertIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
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
      customerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlertSchema),
})

export const deleteV1beta1AlertsAlertIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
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
      customerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1beta1AlertsAlertIdFeedbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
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
      customerId: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAlertFeedbackResponseSchema),
})

export const postV1beta1AlertsAlertIdFeedbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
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
      customerId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AlertFeedbackSchema),
  response: Schema.toStandardSchemaV1(AlertFeedbackSchema),
})

export const getV1beta1AlertsAlertIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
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
      customerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlertMetadataSchema),
})

export const postV1beta1AlertsAlertIdUndeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(UndeleteAlertRequestSchema),
  response: Schema.toStandardSchemaV1(AlertSchema),
})

export const postV1beta1AlertsBatchDeleteHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(BatchDeleteAlertsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchDeleteAlertsResponseSchema),
})

export const postV1beta1AlertsBatchUndeleteHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(BatchUndeleteAlertsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchUndeleteAlertsResponseSchema),
})

export const getV1beta1SettingsHandler = defineHandler({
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
      customerId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SettingsSchema),
})

export const patchV1beta1SettingsHandler = defineHandler({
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
      customerId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SettingsSchema),
  response: Schema.toStandardSchemaV1(SettingsSchema),
})
