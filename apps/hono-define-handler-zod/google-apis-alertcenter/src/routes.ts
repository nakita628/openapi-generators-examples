import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountSuspensionDetailsSchema = z
  .object({
    abuseReason: z
      .enum([
        'ACCOUNT_SUSPENSION_ABUSE_REASON_UNSPECIFIED',
        'TOS_VIOLATION',
        'SPAM',
        'PHISHING',
        'TRAFFIC_PUMPING',
        'FRAUD',
        'NUMBER_HARVESTING',
        'PAYMENTS_FRAUD',
        'UNWANTED_CONTENT',
      ])
      .meta({
        description: 'The reason why this account is receiving an account suspension warning.',
      })
      .exactOptional(),
    productName: z
      .string()
      .meta({
        description:
          'The name of the product being abused. This is restricted to only the following values: "Gmail" "Google Workspace" "Payments" "Voice" "YouTube" "Other"',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about why an account is receiving an account suspension warning.' })

export type AccountSuspensionDetails = z.infer<typeof AccountSuspensionDetailsSchema>

export const AccountSuspensionWarningSchema = z
  .object({
    appealWindow: z
      .string()
      .meta({
        description:
          'The amount of time remaining to appeal an imminent suspension. After this window has elapsed, the account will be suspended. Only populated if the account suspension is in WARNING state.',
      })
      .exactOptional(),
    state: z
      .enum([
        'ACCOUNT_SUSPENSION_WARNING_STATE_UNSPECIFIED',
        'WARNING',
        'SUSPENDED',
        'APPEAL_APPROVED',
        'APPEAL_SUBMITTED',
      ])
      .meta({ description: 'Account suspension warning state.' })
      .exactOptional(),
    suspensionDetails: z
      .array(AccountSuspensionDetailsSchema)
      .meta({ description: 'Details about why an account is being suspended.' })
      .exactOptional(),
  })
  .meta({
    description: "LINT.IfChange A warning that the customer's account is about to be suspended.",
  })

export type AccountSuspensionWarning = z.infer<typeof AccountSuspensionWarningSchema>

export const LoginDetailsSchema = z
  .object({
    ipAddress: z
      .string()
      .meta({
        description:
          'Optional. The human-readable IP address (for example, `11.22.33.44`) that is associated with the warning event.',
      })
      .exactOptional(),
    loginTime: z
      .string()
      .meta({
        description:
          "Optional. The successful login time that is associated with the warning event. This isn't present for blocked login attempts.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the login action.' })

export type LoginDetails = z.infer<typeof LoginDetailsSchema>

export const AccountWarningSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'Required. The email of the user that this event belongs to.' })
      .exactOptional(),
    loginDetails: LoginDetailsSchema.meta({
      description:
        'Optional. Details of the login action associated with the warning event. This is only available for: * Suspicious login * Suspicious login (less secure app) * Suspicious programmatic login * User suspended (suspicious activity)',
    }).exactOptional(),
  })
  .meta({ description: 'Alerts for user account warning events.' })

export type AccountWarning = z.infer<typeof AccountWarningSchema>

export const ActionInfoSchema = z
  .object({})
  .meta({ description: 'Metadata related to the action.' })

export type ActionInfo = z.infer<typeof ActionInfoSchema>

export const ActivityRuleSchema = z
  .object({
    actionNames: z
      .array(z.string())
      .meta({ description: 'List of action names associated with the rule threshold.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Rule create timestamp.' }).exactOptional(),
    description: z.string().meta({ description: 'Description of the rule.' }).exactOptional(),
    displayName: z.string().meta({ description: 'Alert display name.' }).exactOptional(),
    name: z.string().meta({ description: 'Rule name.' }).exactOptional(),
    query: z
      .string()
      .meta({ description: 'Query that is used to get the data from the associated source.' })
      .exactOptional(),
    supersededAlerts: z
      .array(z.string())
      .meta({
        description:
          'List of alert IDs superseded by this alert. It is used to indicate that this alert is essentially extension of superseded alerts and we found the relationship after creating these alerts.',
      })
      .exactOptional(),
    supersedingAlert: z
      .string()
      .meta({
        description:
          'Alert ID superseding this alert. It is used to indicate that superseding alert is essentially extension of this alert and we found the relationship after creating both alerts.',
      })
      .exactOptional(),
    threshold: z
      .string()
      .meta({ description: 'Alert threshold is for example “COUNT > 5”.' })
      .exactOptional(),
    triggerSource: z
      .string()
      .meta({
        description:
          'The trigger sources for this rule. * GMAIL_EVENTS * DEVICE_EVENTS * USER_EVENTS',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The timestamp of the last update to the rule.' })
      .exactOptional(),
    windowSize: z
      .string()
      .meta({ description: 'Rule window size. Possible values are 1 hour or 24 hours.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Alerts from Google Workspace Security Center rules service configured by an admin.',
  })

export type ActivityRule = z.infer<typeof ActivityRuleSchema>

export const AlertMetadataSchema = z
  .object({
    alertId: z.string().meta({ description: 'Output only. The alert identifier.' }).exactOptional(),
    assignee: z
      .string()
      .meta({ description: 'The email address of the user assigned to the alert.' })
      .exactOptional(),
    customerId: z
      .string()
      .meta({
        description:
          'Output only. The unique identifier of the Google Workspace account of the customer.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of an alert metadata from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform metadata updates in order to avoid race conditions: An `etag` is returned in the response which contains alert metadata, and systems are expected to put that etag in the request to update alert metadata to ensure that their change will be applied to the same version of the alert metadata. If no `etag` is provided in the call to update alert metadata, then the existing alert metadata is overwritten blindly.',
      })
      .exactOptional(),
    severity: z
      .string()
      .meta({
        description:
          "The severity value of the alert. Alert Center will set this field at alert creation time, default's to an empty string when it could not be determined. The supported values for update actions on this field are the following: * HIGH * MEDIUM * LOW",
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The current status of the alert. The supported values are the following: * NOT_STARTED * IN_PROGRESS * CLOSED',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time this metadata was last updated.' })
      .exactOptional(),
  })
  .meta({ description: 'An alert metadata.' })

export type AlertMetadata = z.infer<typeof AlertMetadataSchema>

export const AlertSchema = z
  .object({
    alertId: z
      .string()
      .meta({ description: 'Output only. The unique identifier for the alert.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time this alert was created.' })
      .exactOptional(),
    customerId: z
      .string()
      .meta({
        description:
          'Output only. The unique identifier of the Google Workspace account of the customer.',
      })
      .exactOptional(),
    data: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Optional. The data associated with this alert, for example google.apps.alertcenter.type.DeviceCompromised.',
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'Output only. `True` if this alert is marked for deletion.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Optional. The time the event that caused this alert ceased being active. If provided, the end time must not be earlier than the start time. If not provided, it indicates an ongoing alert.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of an alert from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform alert updates in order to avoid race conditions: An `etag` is returned in the response which contains alerts, and systems are expected to put that etag in the request to update alert to ensure that their change will be applied to the same version of the alert. If no `etag` is provided in the call to update alert, then the existing alert is overwritten blindly.',
      })
      .exactOptional(),
    metadata: AlertMetadataSchema.meta({
      description: 'Output only. The metadata associated with this alert.',
    }).exactOptional(),
    securityInvestigationToolLink: z
      .string()
      .meta({
        description:
          'Output only. An optional [Security Investigation Tool](https://support.google.com/a/answer/7575955) query for this alert.',
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'Required. A unique identifier for the system that reported the alert. This is output only after alert is created. Supported sources are any of the following: * Google Operations * Mobile device management * Gmail phishing * Data Loss Prevention * Domain wide takeout * State sponsored attack * Google identity * Apps outage',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description: 'Required. The time the event that caused this alert was started or detected.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Required. The type of the alert. This is output only after alert is created. For a list of available alert types see [Google Workspace Alert types](https://developers.google.com/admin-sdk/alertcenter/reference/alert-types).',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time this alert was last updated.' })
      .exactOptional(),
  })
  .meta({ description: 'An alert affecting a customer.' })

export type Alert = z.infer<typeof AlertSchema>

export const AlertFeedbackSchema = z
  .object({
    alertId: z.string().meta({ description: 'Output only. The alert identifier.' }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time this feedback was created.' })
      .exactOptional(),
    customerId: z
      .string()
      .meta({
        description:
          'Output only. The unique identifier of the Google Workspace account of the customer.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Output only. The email of the user that provided the feedback.' })
      .exactOptional(),
    feedbackId: z
      .string()
      .meta({ description: 'Output only. The unique identifier for the feedback.' })
      .exactOptional(),
    type: z
      .enum(['ALERT_FEEDBACK_TYPE_UNSPECIFIED', 'NOT_USEFUL', 'SOMEWHAT_USEFUL', 'VERY_USEFUL'])
      .meta({ description: 'Required. The type of the feedback.' })
      .exactOptional(),
  })
  .meta({ description: 'A customer feedback about an alert.' })

export type AlertFeedback = z.infer<typeof AlertFeedbackSchema>

export const ApnsCertificateExpirationInfoSchema = z
  .object({
    appleId: z
      .string()
      .meta({
        description:
          "The Apple ID used to create the certificate. It may be blank if admins didn't enter it.",
      })
      .exactOptional(),
    expirationTime: z
      .string()
      .meta({ description: 'The expiration date of the APNS certificate.' })
      .exactOptional(),
    uid: z.string().meta({ description: 'The UID of the certificate.' }).exactOptional(),
  })
  .meta({
    description:
      'The explanation message associated with "APNS certificate is expiring soon" and "APNS certificate has expired" alerts.',
  })

export type ApnsCertificateExpirationInfo = z.infer<typeof ApnsCertificateExpirationInfoSchema>

export const RequestInfoSchema = z
  .object({
    appDeveloperEmail: z
      .array(z.string())
      .meta({
        description: 'List of app developers who triggered notifications for above application.',
      })
      .exactOptional(),
    appKey: z
      .string()
      .meta({ description: 'Required. The application that requires the SQL setup.' })
      .exactOptional(),
    numberOfRequests: z
      .string()
      .meta({
        description:
          'Required. Number of requests sent for this application to set up default SQL instance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Requests for one application that needs default SQL setup.' })

export type RequestInfo = z.infer<typeof RequestInfoSchema>

export const AppMakerSqlSetupNotificationSchema = z
  .object({
    requestInfo: z
      .array(RequestInfoSchema)
      .meta({ description: 'List of applications with requests for default SQL set up.' })
      .exactOptional(),
  })
  .meta({ description: 'Alerts from App Maker to notify admins to set up default SQL instance.' })

export type AppMakerSqlSetupNotification = z.infer<typeof AppMakerSqlSetupNotificationSchema>

export const AppSettingsChangedSchema = z
  .object({
    alertDetails: z
      .string()
      .meta({ description: 'Any other associated alert details, for example, AlertConfiguration.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Rule name' }).exactOptional(),
  })
  .meta({
    description:
      'Alerts from AppSettingsChanged bucket Rules configured by Admin which contain the below rules. Calendar settings changed Drive settings changed Email settings changed Mobile settings changed',
  })

export type AppSettingsChanged = z.infer<typeof AppSettingsChangedSchema>

export const MergeInfoSchema = z
  .object({
    newAlertId: z
      .string()
      .meta({
        description:
          'Optional. New alert ID. Reference the [google.apps.alertcenter.Alert] with this ID for the current state.',
      })
      .exactOptional(),
    newIncidentTrackingId: z
      .string()
      .meta({ description: 'The new tracking ID from the parent incident.' })
      .exactOptional(),
  })
  .meta({ description: 'New alert tracking numbers.' })

export type MergeInfo = z.infer<typeof MergeInfoSchema>

export const AppsOutageSchema = z
  .object({
    dashboardUri: z
      .string()
      .meta({ description: 'Link to the outage event in Google Workspace Status Dashboard' })
      .exactOptional(),
    incidentTrackingId: z.string().meta({ description: 'Incident tracking ID.' }).exactOptional(),
    mergeInfo: MergeInfoSchema.meta({
      description:
        'Indicates new alert details under which the outage is communicated. Only populated when Status is MERGED.',
    }).exactOptional(),
    nextUpdateTime: z
      .string()
      .meta({ description: 'Timestamp by which the next update is expected to arrive.' })
      .exactOptional(),
    products: z
      .array(z.string())
      .meta({ description: 'List of products impacted by the outage.' })
      .exactOptional(),
    resolutionTime: z
      .string()
      .meta({
        description:
          'Timestamp when the outage is expected to be resolved, or has confirmed resolution. Provided only when known.',
      })
      .exactOptional(),
    status: z
      .enum([
        'STATUS_UNSPECIFIED',
        'NEW',
        'ONGOING',
        'RESOLVED',
        'FALSE_POSITIVE',
        'PARTIALLY_RESOLVED',
        'MERGED',
        'DOWNGRADED',
      ])
      .meta({ description: 'Current outage status.' })
      .exactOptional(),
  })
  .meta({ description: 'An outage incident reported for a Google Workspace service.' })

export type AppsOutage = z.infer<typeof AppsOutageSchema>

export const CsvRowSchema = z
  .object({
    entries: z
      .array(z.string())
      .meta({
        description:
          'The data entries in a CSV file row, as a string array rather than a single comma-separated string.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A representation of a single data row in a CSV file.' })

export type CsvRow = z.infer<typeof CsvRowSchema>

export const CsvSchema = z
  .object({
    dataRows: z
      .array(CsvRowSchema)
      .meta({
        description:
          'The list of data rows in a CSV file, as string arrays rather than as a single comma-separated string.',
      })
      .exactOptional(),
    headers: z
      .array(z.string())
      .meta({ description: 'The list of headers for data columns in a CSV file.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A representation of a CSV file attachment, as a list of column headers and a list of data rows.',
  })

export type Csv = z.infer<typeof CsvSchema>

export const AttachmentSchema = z
  .object({ csv: CsvSchema.meta({ description: 'A CSV file attachment.' }).exactOptional() })
  .meta({ description: 'Attachment with application-specific information about an alert.' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const DomainIdSchema = z
  .object({
    customerPrimaryDomain: z
      .string()
      .meta({ description: 'The primary domain for the customer.' })
      .exactOptional(),
  })
  .meta({ description: 'Domain ID of Gmail phishing alerts.' })

export type DomainId = z.infer<typeof DomainIdSchema>

export const UserSchema = z
  .object({
    displayName: z.string().meta({ description: 'Display name of the user.' }).exactOptional(),
    emailAddress: z.string().meta({ description: 'Email address of the user.' }).exactOptional(),
  })
  .meta({ description: 'A user.' })

export type User = z.infer<typeof UserSchema>

export const MaliciousEntitySchema = z
  .object({
    displayName: z.string().meta({ description: 'The header from display name.' }).exactOptional(),
    entity: UserSchema.meta({
      description: 'The actor who triggered a gmail phishing alert.',
    }).exactOptional(),
    fromHeader: z.string().meta({ description: 'The sender email address.' }).exactOptional(),
  })
  .meta({ description: 'Entity whose actions triggered a Gmail phishing alert.' })

export type MaliciousEntity = z.infer<typeof MaliciousEntitySchema>

export const GmailMessageInfoSchema = z
  .object({
    attachmentsSha256Hash: z
      .array(z.string())
      .meta({ description: "The `SHA256` hash of email's attachment and all MIME parts." })
      .exactOptional(),
    date: z
      .string()
      .meta({ description: 'The date of the event related to this email.' })
      .exactOptional(),
    md5HashMessageBody: z
      .string()
      .meta({ description: 'The hash of the message body text.' })
      .exactOptional(),
    md5HashSubject: z
      .string()
      .meta({
        description: "The MD5 Hash of email's subject (only available for reported emails).",
      })
      .exactOptional(),
    messageBodySnippet: z
      .string()
      .meta({
        description: 'The snippet of the message body text (only available for reported emails).',
      })
      .exactOptional(),
    messageId: z.string().meta({ description: 'The message ID.' }).exactOptional(),
    recipient: z.string().meta({ description: 'The recipient of this email.' }).exactOptional(),
    sentTime: z.string().meta({ description: 'The sent time of the email.' }).exactOptional(),
    subjectText: z
      .string()
      .meta({ description: 'The email subject text (only available for reported emails).' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a message in phishing spike alert.' })

export type GmailMessageInfo = z.infer<typeof GmailMessageInfoSchema>

export const BadWhitelistSchema = z
  .object({
    domainId: DomainIdSchema.meta({ description: 'The domain ID.' }).exactOptional(),
    maliciousEntity: MaliciousEntitySchema.meta({
      description: 'The entity whose actions triggered a Gmail phishing alert.',
    }).exactOptional(),
    messages: z
      .array(GmailMessageInfoSchema)
      .meta({ description: 'The list of messages contained by this alert.' })
      .exactOptional(),
    sourceIp: z
      .string()
      .meta({
        description: 'The source IP address of the malicious email, for example, `127.0.0.1`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Alert for setting the domain or IP that malicious email comes from as whitelisted domain or IP in Gmail advanced settings.',
  })

export type BadWhitelist = z.infer<typeof BadWhitelistSchema>

export const BatchDeleteAlertsRequestSchema = z
  .object({
    alertId: z
      .array(z.string())
      .meta({ description: 'Required. The list of alert IDs to delete.' })
      .exactOptional(),
    customerId: z
      .string()
      .meta({
        description:
          'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to perform batch delete on alerts.' })

export type BatchDeleteAlertsRequest = z.infer<typeof BatchDeleteAlertsRequestSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const BatchDeleteAlertsResponseSchema = z
  .object({
    failedAlertStatus: z
      .record(z.string(), StatusSchema)
      .meta({ description: 'The status details for each failed `alert_id`.' })
      .exactOptional(),
    successAlertIds: z
      .array(z.string())
      .meta({ description: 'The successful list of alert IDs.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to batch delete operation on alerts.' })

export type BatchDeleteAlertsResponse = z.infer<typeof BatchDeleteAlertsResponseSchema>

export const BatchUndeleteAlertsRequestSchema = z
  .object({
    alertId: z
      .array(z.string())
      .meta({ description: 'Required. The list of alert IDs to undelete.' })
      .exactOptional(),
    customerId: z
      .string()
      .meta({
        description:
          'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to perform batch undelete on alerts.' })

export type BatchUndeleteAlertsRequest = z.infer<typeof BatchUndeleteAlertsRequestSchema>

export const BatchUndeleteAlertsResponseSchema = z
  .object({
    failedAlertStatus: z
      .record(z.string(), StatusSchema)
      .meta({ description: 'The status details for each failed `alert_id`.' })
      .exactOptional(),
    successAlertIds: z
      .array(z.string())
      .meta({ description: 'The successful list of alert IDs.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to batch undelete operation on alerts.' })

export type BatchUndeleteAlertsResponse = z.infer<typeof BatchUndeleteAlertsResponseSchema>

export const CloudPubsubTopicSchema = z
  .object({
    payloadFormat: z
      .enum(['PAYLOAD_FORMAT_UNSPECIFIED', 'JSON'])
      .meta({
        description:
          'Optional. The format of the payload that would be sent. If not specified the format will be JSON.',
      })
      .exactOptional(),
    topicName: z
      .string()
      .meta({
        description:
          'The `name` field of a Cloud Pubsub [Topic] (https://cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#Topic).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A reference to a Cloud Pubsub topic. To register for notifications, the owner of the topic must grant `alerts-api-push-notifications@system.gserviceaccount.com` the `projects.topics.publish` permission.',
  })

export type CloudPubsubTopic = z.infer<typeof CloudPubsubTopicSchema>

export const DeviceCompromisedSecurityDetailSchema = z
  .object({
    deviceCompromisedState: z
      .string()
      .meta({
        description:
          'The device compromised state. Possible values are "`Compromised`" or "`Not Compromised`".',
      })
      .exactOptional(),
    deviceId: z.string().meta({ description: 'Required. The device ID.' }).exactOptional(),
    deviceModel: z.string().meta({ description: 'The model of the device.' }).exactOptional(),
    deviceType: z.string().meta({ description: 'The type of the device.' }).exactOptional(),
    iosVendorId: z
      .string()
      .meta({ description: 'Required for iOS, empty for others.' })
      .exactOptional(),
    resourceId: z.string().meta({ description: 'The device resource ID.' }).exactOptional(),
    serialNumber: z
      .string()
      .meta({ description: 'The serial number of the device.' })
      .exactOptional(),
  })
  .meta({ description: 'Detailed information of a single MDM device compromised event.' })

export type DeviceCompromisedSecurityDetail = z.infer<typeof DeviceCompromisedSecurityDetailSchema>

export const DeviceCompromisedSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'The email of the user this alert was created for.' })
      .exactOptional(),
    events: z
      .array(DeviceCompromisedSecurityDetailSchema)
      .meta({ description: 'Required. The list of security events.' })
      .exactOptional(),
  })
  .meta({ description: 'A mobile device compromised alert. Derived from audit logs.' })

export type DeviceCompromised = z.infer<typeof DeviceCompromisedSchema>

export const PredefinedDetectorInfoSchema = z
  .object({
    detectorName: z
      .string()
      .meta({ description: 'Name that uniquely identifies the detector.' })
      .exactOptional(),
  })
  .meta({ description: 'Detector provided by Google.' })

export type PredefinedDetectorInfo = z.infer<typeof PredefinedDetectorInfoSchema>

export const UserDefinedDetectorInfoSchema = z
  .object({
    displayName: z.string().meta({ description: 'Display name of the detector.' }).exactOptional(),
    resourceName: z
      .string()
      .meta({ description: 'Resource name that uniquely identifies the detector.' })
      .exactOptional(),
  })
  .meta({ description: 'Detector defined by administrators.' })

export type UserDefinedDetectorInfo = z.infer<typeof UserDefinedDetectorInfoSchema>

export const MatchInfoSchema = z
  .object({
    predefinedDetector: PredefinedDetectorInfoSchema.meta({
      description: 'For matched detector predefined by Google.',
    }).exactOptional(),
    userDefinedDetector: UserDefinedDetectorInfoSchema.meta({
      description: 'For matched detector defined by administrators.',
    }).exactOptional(),
  })
  .meta({
    description: 'Proto that contains match information from the condition part of the rule.',
  })

export type MatchInfo = z.infer<typeof MatchInfoSchema>

export const ResourceInfoSchema = z
  .object({
    documentId: z.string().meta({ description: 'Drive file ID.' }).exactOptional(),
    resourceTitle: z
      .string()
      .meta({ description: 'Title of the resource, for example email subject, or document title.' })
      .exactOptional(),
  })
  .meta({ description: 'Proto that contains resource information.' })

export type ResourceInfo = z.infer<typeof ResourceInfoSchema>

export const RuleInfoSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'User provided name of the rule.' })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({ description: 'Resource name that uniquely identifies the rule.' })
      .exactOptional(),
  })
  .meta({ description: 'Proto that contains rule information.' })

export type RuleInfo = z.infer<typeof RuleInfoSchema>

export const RuleViolationInfoSchema = z
  .object({
    dataSource: z
      .enum(['DATA_SOURCE_UNSPECIFIED', 'DRIVE'])
      .meta({ description: 'Source of the data.' })
      .exactOptional(),
    matchInfo: z
      .array(MatchInfoSchema)
      .meta({ description: 'List of matches that were found in the resource content.' })
      .exactOptional(),
    recipients: z
      .array(z.string())
      .meta({
        description:
          "Resource recipients. For Drive, they are grantees that the Drive file was shared with at the time of rule triggering. Valid values include user emails, group emails, domains, or 'anyone' if the file was publicly accessible. If the file was private the recipients list will be empty. For Gmail, they are emails of the users or groups that the Gmail message was sent to.",
      })
      .exactOptional(),
    resourceInfo: ResourceInfoSchema.meta({
      description: 'Details of the resource which violated the rule.',
    }).exactOptional(),
    ruleInfo: RuleInfoSchema.meta({ description: 'Details of the violated rule.' }).exactOptional(),
    suppressedActionTypes: z
      .array(
        z.enum([
          'ACTION_TYPE_UNSPECIFIED',
          'DRIVE_BLOCK_EXTERNAL_SHARING',
          'DRIVE_WARN_ON_EXTERNAL_SHARING',
          'DELETE_WEBPROTECT_EVIDENCE',
          'ALERT',
          'RULE_ACTIVATE',
          'RULE_DEACTIVATE',
        ]),
      )
      .meta({ description: 'Actions suppressed due to other actions with higher priority.' })
      .exactOptional(),
    trigger: z
      .enum(['TRIGGER_UNSPECIFIED', 'DRIVE_SHARE'])
      .meta({ description: 'Trigger of the rule.' })
      .exactOptional(),
    triggeredActionInfo: z
      .array(ActionInfoSchema)
      .meta({ description: 'Metadata related to the triggered actions.' })
      .exactOptional(),
    triggeredActionTypes: z
      .array(
        z.enum([
          'ACTION_TYPE_UNSPECIFIED',
          'DRIVE_BLOCK_EXTERNAL_SHARING',
          'DRIVE_WARN_ON_EXTERNAL_SHARING',
          'DELETE_WEBPROTECT_EVIDENCE',
          'ALERT',
          'RULE_ACTIVATE',
          'RULE_DEACTIVATE',
        ]),
      )
      .meta({ description: 'Actions applied as a consequence of the rule being triggered.' })
      .exactOptional(),
    triggeringUserEmail: z
      .string()
      .meta({
        description:
          'Email of the user who caused the violation. Value could be empty if not applicable, for example, a violation found by drive continuous scan.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Common alert information about violated rules that are configured by Google Workspace administrators.',
  })

export type RuleViolationInfo = z.infer<typeof RuleViolationInfoSchema>

export const DlpRuleViolationSchema = z
  .object({
    ruleViolationInfo: RuleViolationInfoSchema.meta({
      description:
        'Details about the violated DLP rule. Admins can use the predefined detectors provided by Google Cloud DLP https://cloud.google.com/dlp/ when setting up a DLP rule. Matched Cloud DLP detectors in this violation if any will be captured in the MatchInfo.predefined_detector.',
    }).exactOptional(),
  })
  .meta({
    description: 'Alerts that get triggered on violations of Data Loss Prevention (DLP) rules.',
  })

export type DlpRuleViolation = z.infer<typeof DlpRuleViolationSchema>

export const DomainWideTakeoutInitiatedSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'The email of the admin who initiated the takeout.' })
      .exactOptional(),
    takeoutRequestId: z.string().meta({ description: 'The takeout request ID.' }).exactOptional(),
  })
  .meta({
    description:
      'A takeout operation for the entire domain was initiated by an admin. Derived from audit logs.',
  })

export type DomainWideTakeoutInitiated = z.infer<typeof DomainWideTakeoutInitiatedSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GoogleOperationsSchema = z
  .object({
    affectedUserEmails: z
      .array(z.string())
      .meta({
        description:
          'The list of emails which correspond to the users directly affected by the incident.',
      })
      .exactOptional(),
    attachmentData: AttachmentSchema.meta({
      description:
        'Optional. Application-specific data for an incident, provided when the Google Workspace application which reported the incident cannot be completely restored to a valid state.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'A detailed, freeform incident description.' })
      .exactOptional(),
    domain: z
      .string()
      .meta({ description: 'Customer domain for email template personalization.' })
      .exactOptional(),
    header: z
      .string()
      .meta({
        description:
          'A header to display above the incident message. Typically used to attach a localized notice on the timeline for followup comms translations.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'A one-line incident description.' }).exactOptional(),
  })
  .meta({
    description: 'An incident reported by Google Operations for a Google Workspace application.',
  })

export type GoogleOperations = z.infer<typeof GoogleOperationsSchema>

export const ListAlertFeedbackResponseSchema = z
  .object({
    feedback: z
      .array(AlertFeedbackSchema)
      .meta({
        description:
          'The list of alert feedback. Feedback entries for each alert are ordered by creation time descending.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for an alert feedback listing request.' })

export type ListAlertFeedbackResponse = z.infer<typeof ListAlertFeedbackResponseSchema>

export const ListAlertsResponseSchema = z
  .object({
    alerts: z.array(AlertSchema).meta({ description: 'The list of alerts.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token for the next page. If not empty, indicates that there may be more alerts that match the listing request; this value can be used in a subsequent ListAlertsRequest to get alerts continuing from last result of the current list call.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for an alert listing request.' })

export type ListAlertsResponse = z.infer<typeof ListAlertsResponseSchema>

export const MailPhishingSchema = z
  .object({
    domainId: DomainIdSchema.meta({ description: 'The domain ID.' }).exactOptional(),
    isInternal: z
      .boolean()
      .meta({ description: 'If `true`, the email originated from within the organization.' })
      .exactOptional(),
    maliciousEntity: MaliciousEntitySchema.meta({
      description: 'The entity whose actions triggered a Gmail phishing alert.',
    }).exactOptional(),
    messages: z
      .array(GmailMessageInfoSchema)
      .meta({ description: 'The list of messages contained by this alert.' })
      .exactOptional(),
    systemActionType: z
      .enum(['SYSTEM_ACTION_TYPE_UNSPECIFIED', 'NO_OPERATION', 'REMOVED_FROM_INBOX'])
      .meta({ description: 'System actions on the messages.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Proto for all phishing alerts with common payload. Supported types are any of the following: * User reported phishing * User reported spam spike * Suspicious message reported * Phishing reclassification * Malware reclassification * Gmail potential employee spoofing',
  })

export type MailPhishing = z.infer<typeof MailPhishingSchema>

export const MandatoryServiceAnnouncementSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Detailed, freeform text describing the announcement' })
      .exactOptional(),
    title: z.string().meta({ description: 'One line summary of the announcement' }).exactOptional(),
  })
  .meta({
    description:
      'Alert Created by the MSA team for communications necessary for continued use of Google Workspace Products.',
  })

export type MandatoryServiceAnnouncement = z.infer<typeof MandatoryServiceAnnouncementSchema>

export const NotificationSchema = z
  .object({
    cloudPubsubTopic: CloudPubsubTopicSchema.meta({
      description: 'A Google Cloud Pub/sub topic destination.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Settings for callback notifications. For more details see [Google Workspace Alert Notification](https://developers.google.com/admin-sdk/alertcenter/guides/notifications).',
  })

export type Notification = z.infer<typeof NotificationSchema>

export const PhishingSpikeSchema = z
  .object({
    domainId: DomainIdSchema.meta({ description: 'The domain ID.' }).exactOptional(),
    isInternal: z
      .boolean()
      .meta({ description: 'If `true`, the email originated from within the organization.' })
      .exactOptional(),
    maliciousEntity: MaliciousEntitySchema.meta({
      description: 'The entity whose actions triggered a Gmail phishing alert.',
    }).exactOptional(),
    messages: z
      .array(GmailMessageInfoSchema)
      .meta({ description: 'The list of messages contained by this alert.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Alert for a spike in user reported phishing. *Warning*: This type has been deprecated. Use [MailPhishing](/admin-sdk/alertcenter/reference/rest/v1beta1/MailPhishing) instead.',
  })

export type PhishingSpike = z.infer<typeof PhishingSpikeSchema>

export const PrimaryAdminChangedEventSchema = z
  .object({
    domain: z.string().meta({ description: 'domain in which actioned occurred' }).exactOptional(),
    previousAdminEmail: z
      .string()
      .meta({ description: 'Email of person who was the primary admin before the action' })
      .exactOptional(),
    updatedAdminEmail: z
      .string()
      .meta({ description: 'Email of person who is the primary admin after the action' })
      .exactOptional(),
  })
  .meta({
    description:
      "Event occurred when primary admin changed in customer's account. The event are being received from insight forwarder",
  })

export type PrimaryAdminChangedEvent = z.infer<typeof PrimaryAdminChangedEventSchema>

export const ReportingRuleSchema = z
  .object({
    alertDetails: z
      .string()
      .meta({ description: 'Any other associated alert details, for example, AlertConfiguration.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Rule name' }).exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'Alert Rule query Sample Query query { condition { filter { expected_application_id: 777491262838 expected_event_name: "indexable_content_change" filter_op: IN } } conjunction_operator: OR }',
      })
      .exactOptional(),
  })
  .meta({ description: 'Alerts from Reporting Rules configured by Admin.' })

export type ReportingRule = z.infer<typeof ReportingRuleSchema>

export const SSOProfileCreatedEventSchema = z
  .object({
    inboundSsoProfileName: z
      .string()
      .meta({ description: 'sso profile name which got created' })
      .exactOptional(),
  })
  .meta({
    description:
      "Event occurred when SSO Profile created in customer's account. The event are being received from insight forwarder",
  })

export type SSOProfileCreatedEvent = z.infer<typeof SSOProfileCreatedEventSchema>

export const SSOProfileDeletedEventSchema = z
  .object({
    inboundSsoProfileName: z
      .string()
      .meta({ description: 'sso profile name which got deleted' })
      .exactOptional(),
  })
  .meta({
    description:
      "Event occurred when SSO Profile deleted in customer's account. The event are being received from insight forwarder",
  })

export type SSOProfileDeletedEvent = z.infer<typeof SSOProfileDeletedEventSchema>

export const SSOProfileUpdatedEventSchema = z
  .object({
    inboundSsoProfileChanges: z
      .string()
      .meta({ description: 'changes made to sso profile' })
      .exactOptional(),
    inboundSsoProfileName: z
      .string()
      .meta({ description: 'sso profile name which got updated' })
      .exactOptional(),
  })
  .meta({
    description:
      "Event occurred when SSO Profile updated in customer's account. The event are being received from insight forwarder",
  })

export type SSOProfileUpdatedEvent = z.infer<typeof SSOProfileUpdatedEventSchema>

export const SuperAdminPasswordResetEventSchema = z
  .object({
    userEmail: z
      .string()
      .meta({ description: 'email of person whose password was reset' })
      .exactOptional(),
  })
  .meta({
    description:
      "Event occurred when password was reset for super admin in customer's account. The event are being received from insight forwarder",
  })

export type SuperAdminPasswordResetEvent = z.infer<typeof SuperAdminPasswordResetEventSchema>

export const SensitiveAdminActionSchema = z
  .object({
    actorEmail: z
      .string()
      .meta({ description: 'Email of person who performed the action' })
      .exactOptional(),
    eventTime: z.string().meta({ description: 'The time at which event occurred' }).exactOptional(),
    primaryAdminChangedEvent: PrimaryAdminChangedEventSchema.meta({
      description: "Event occurred when primary admin changed in customer's account",
    }).exactOptional(),
    ssoProfileCreatedEvent: SSOProfileCreatedEventSchema.meta({
      description: "Event occurred when SSO Profile created in customer's account",
    }).exactOptional(),
    ssoProfileDeletedEvent: SSOProfileDeletedEventSchema.meta({
      description: "Event occurred when SSO Profile deleted in customer's account",
    }).exactOptional(),
    ssoProfileUpdatedEvent: SSOProfileUpdatedEventSchema.meta({
      description: "Event occurred when SSO Profile updated in customer's account",
    }).exactOptional(),
    superAdminPasswordResetEvent: SuperAdminPasswordResetEventSchema.meta({
      description: "Event occurred when password was reset for super admin in customer's account",
    }).exactOptional(),
  })
  .meta({
    description: 'Alert that is triggered when Sensitive Admin Action occur in customer account.',
  })

export type SensitiveAdminAction = z.infer<typeof SensitiveAdminActionSchema>

export const SettingsSchema = z
  .object({
    notifications: z
      .array(NotificationSchema)
      .meta({ description: 'The list of notifications.' })
      .exactOptional(),
  })
  .meta({ description: 'Customer-level settings.' })

export type Settings = z.infer<typeof SettingsSchema>

export const StateSponsoredAttackSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'The email of the user this incident was created for.' })
      .exactOptional(),
  })
  .meta({ description: 'A state-sponsored attack alert. Derived from audit logs.' })

export type StateSponsoredAttack = z.infer<typeof StateSponsoredAttackSchema>

export const SuspiciousActivitySecurityDetailSchema = z
  .object({
    deviceId: z.string().meta({ description: 'Required. The device ID.' }).exactOptional(),
    deviceModel: z.string().meta({ description: 'The model of the device.' }).exactOptional(),
    deviceProperty: z
      .string()
      .meta({ description: 'The device property which was changed.' })
      .exactOptional(),
    deviceType: z.string().meta({ description: 'The type of the device.' }).exactOptional(),
    iosVendorId: z
      .string()
      .meta({ description: 'Required for iOS, empty for others.' })
      .exactOptional(),
    newValue: z
      .string()
      .meta({ description: 'The new value of the device property after the change.' })
      .exactOptional(),
    oldValue: z
      .string()
      .meta({ description: 'The old value of the device property before the change.' })
      .exactOptional(),
    resourceId: z.string().meta({ description: 'The device resource ID.' }).exactOptional(),
    serialNumber: z
      .string()
      .meta({ description: 'The serial number of the device.' })
      .exactOptional(),
  })
  .meta({ description: 'Detailed information of a single MDM suspicious activity event.' })

export type SuspiciousActivitySecurityDetail = z.infer<
  typeof SuspiciousActivitySecurityDetailSchema
>

export const SuspiciousActivitySchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'The email of the user this alert was created for.' })
      .exactOptional(),
    events: z
      .array(SuspiciousActivitySecurityDetailSchema)
      .meta({ description: 'Required. The list of security events.' })
      .exactOptional(),
  })
  .meta({ description: 'A mobile suspicious activity alert. Derived from audit logs.' })

export type SuspiciousActivity = z.infer<typeof SuspiciousActivitySchema>

export const TransferErrorSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: "User's email address. This may be unavailable if the entity was deleted.",
      })
      .exactOptional(),
    entityType: z
      .enum([
        'TRANSFER_ENTITY_TYPE_UNSPECIFIED',
        'TRANSFER_AUTO_ATTENDANT',
        'TRANSFER_RING_GROUP',
        'TRANSFER_USER',
      ])
      .meta({
        description:
          'Type of entity being transferred to. For ring group members, this should always be USER.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Ring group or auto attendant ID. Not set for users.' })
      .exactOptional(),
    invalidReason: z
      .enum([
        'TRANSFER_INVALID_REASON_UNSPECIFIED',
        'TRANSFER_TARGET_DELETED',
        'UNLICENSED',
        'SUSPENDED',
        'NO_PHONE_NUMBER',
      ])
      .meta({ description: 'Reason for the error.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "User's full name, or the ring group / auto attendant name. This may be unavailable if the entity was deleted.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Details for an invalid transfer or forward.' })

export type TransferError = z.infer<typeof TransferErrorSchema>

export const TransferMisconfigurationSchema = z
  .object({
    errors: z
      .array(TransferErrorSchema)
      .meta({ description: 'Details for each invalid transfer or forward.' })
      .exactOptional(),
  })
  .meta({ description: 'Error related to transferring or forwarding a phone call.' })

export type TransferMisconfiguration = z.infer<typeof TransferMisconfigurationSchema>

export const UndeleteAlertRequestSchema = z
  .object({
    customerId: z
      .string()
      .meta({
        description:
          'Optional. The unique identifier of the Google Workspace account of the customer the alert is associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to undelete a specific alert that was marked for deletion.' })

export type UndeleteAlertRequest = z.infer<typeof UndeleteAlertRequestSchema>

export const UserChangesSchema = z
  .object({ name: z.string().meta({ description: 'Rule name' }).exactOptional() })
  .meta({
    description:
      'Alerts from UserChanges bucket Rules for predefined rules which contain the below rules. Suspended user made active New user Added User suspended (by admin) User granted admin privileges User admin privileges revoked User deleted Users password changed',
  })

export type UserChanges = z.infer<typeof UserChangesSchema>

export const VoicemailRecipientErrorSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'Email address of the invalid recipient. This may be unavailable if the recipient was deleted.',
      })
      .exactOptional(),
    invalidReason: z
      .enum(['EMAIL_INVALID_REASON_UNSPECIFIED', 'OUT_OF_QUOTA', 'RECIPIENT_DELETED'])
      .meta({ description: 'Reason for the error.' })
      .exactOptional(),
  })
  .meta({ description: 'Issue(s) with a voicemail recipient.' })

export type VoicemailRecipientError = z.infer<typeof VoicemailRecipientErrorSchema>

export const VoicemailMisconfigurationSchema = z
  .object({
    errors: z
      .array(VoicemailRecipientErrorSchema)
      .meta({ description: 'Issue(s) with voicemail recipients.' })
      .exactOptional(),
  })
  .meta({ description: 'Issue(s) with sending to voicemail.' })

export type VoicemailMisconfiguration = z.infer<typeof VoicemailMisconfigurationSchema>

export const VoiceMisconfigurationSchema = z
  .object({
    entityName: z
      .string()
      .meta({ description: 'Name of the entity whose configuration is now invalid.' })
      .exactOptional(),
    entityType: z
      .enum(['ENTITY_TYPE_UNSPECIFIED', 'AUTO_ATTENDANT', 'RING_GROUP'])
      .meta({ description: 'Type of the entity whose configuration is now invalid.' })
      .exactOptional(),
    fixUri: z
      .string()
      .meta({ description: 'Link that the admin can follow to fix the issue.' })
      .exactOptional(),
    membersMisconfiguration: TransferMisconfigurationSchema.meta({
      description: 'Issue(s) with members of a ring group.',
    }).exactOptional(),
    transferMisconfiguration: TransferMisconfigurationSchema.meta({
      description: 'Issue(s) with transferring or forwarding to an external entity.',
    }).exactOptional(),
    voicemailMisconfiguration: VoicemailMisconfigurationSchema.meta({
      description: 'Issue(s) with sending to voicemail.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An alert triggered when Google Voice configuration becomes invalid, generally due to an external entity being modified or deleted.',
  })

export type VoiceMisconfiguration = z.infer<typeof VoiceMisconfigurationSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    customerId: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAlertsResponseSchema,
})

export const getV1beta1AlertsAlertIdHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    customerId: z.string().exactOptional(),
  }),
  response: AlertSchema,
})

export const deleteV1beta1AlertsAlertIdHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    customerId: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1beta1AlertsAlertIdFeedbackHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    customerId: z.string().exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: ListAlertFeedbackResponseSchema,
})

export const postV1beta1AlertsAlertIdFeedbackHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    customerId: z.string().exactOptional(),
  }),
  json: AlertFeedbackSchema,
  response: AlertFeedbackSchema,
})

export const getV1beta1AlertsAlertIdMetadataHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    customerId: z.string().exactOptional(),
  }),
  response: AlertMetadataSchema,
})

export const postV1beta1AlertsAlertIdUndeleteHandler = defineHandler({
  param: z.object({ alertId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UndeleteAlertRequestSchema,
  response: AlertSchema,
})

export const postV1beta1AlertsBatchDeleteHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchDeleteAlertsRequestSchema,
  response: BatchDeleteAlertsResponseSchema,
})

export const postV1beta1AlertsBatchUndeleteHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchUndeleteAlertsRequestSchema,
  response: BatchUndeleteAlertsResponseSchema,
})

export const getV1beta1SettingsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    customerId: z.string().exactOptional(),
  }),
  response: SettingsSchema,
})

export const patchV1beta1SettingsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    customerId: z.string().exactOptional(),
  }),
  json: SettingsSchema,
  response: SettingsSchema,
})
