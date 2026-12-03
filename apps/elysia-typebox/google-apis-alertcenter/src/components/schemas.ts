import { t } from 'elysia'

export const AccountSuspensionDetailsSchema = t.Object(
  {
    abuseReason: t.Optional(
      t.UnionEnum(
        [
          'ACCOUNT_SUSPENSION_ABUSE_REASON_UNSPECIFIED',
          'TOS_VIOLATION',
          'SPAM',
          'PHISHING',
          'TRAFFIC_PUMPING',
          'FRAUD',
          'NUMBER_HARVESTING',
          'PAYMENTS_FRAUD',
          'UNWANTED_CONTENT',
        ],
        {
          description: 'The reason why this account is receiving an account suspension warning.',
          default: undefined,
        },
      ),
    ),
    productName: t.Optional(
      t.String({
        description:
          'The name of the product being abused. This is restricted to only the following values: "Gmail" "Google Workspace" "Payments" "Voice" "YouTube" "Other"',
      }),
    ),
  },
  { description: 'Details about why an account is receiving an account suspension warning.' },
)

export const AccountSuspensionWarningSchema = t.Object(
  {
    appealWindow: t.Optional(
      t.String({
        description:
          'The amount of time remaining to appeal an imminent suspension. After this window has elapsed, the account will be suspended. Only populated if the account suspension is in WARNING state.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'ACCOUNT_SUSPENSION_WARNING_STATE_UNSPECIFIED',
          'WARNING',
          'SUSPENDED',
          'APPEAL_APPROVED',
          'APPEAL_SUBMITTED',
        ],
        { description: 'Account suspension warning state.', default: undefined },
      ),
    ),
    suspensionDetails: t.Optional(
      t.Array(AccountSuspensionDetailsSchema, {
        description: 'Details about why an account is being suspended.',
      }),
    ),
  },
  { description: "LINT.IfChange A warning that the customer's account is about to be suspended." },
)

export const LoginDetailsSchema = t.Object(
  {
    ipAddress: t.Optional(
      t.String({
        description:
          'Optional. The human-readable IP address (for example, `11.22.33.44`) that is associated with the warning event.',
      }),
    ),
    loginTime: t.Optional(
      t.String({
        description:
          "Optional. The successful login time that is associated with the warning event. This isn't present for blocked login attempts.",
      }),
    ),
  },
  { description: 'The details of the login action.' },
)

export const AccountWarningSchema = t.Object(
  {
    email: t.Optional(
      t.String({ description: 'Required. The email of the user that this event belongs to.' }),
    ),
    loginDetails: t.Optional(LoginDetailsSchema),
  },
  { description: 'Alerts for user account warning events.' },
)

export const ActionInfoSchema = t.Object({}, { description: 'Metadata related to the action.' })

export const ActivityRuleSchema = t.Object(
  {
    actionNames: t.Optional(
      t.Array(t.String(), {
        description: 'List of action names associated with the rule threshold.',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'Rule create timestamp.' })),
    description: t.Optional(t.String({ description: 'Description of the rule.' })),
    displayName: t.Optional(t.String({ description: 'Alert display name.' })),
    name: t.Optional(t.String({ description: 'Rule name.' })),
    query: t.Optional(
      t.String({ description: 'Query that is used to get the data from the associated source.' }),
    ),
    supersededAlerts: t.Optional(
      t.Array(t.String(), {
        description:
          'List of alert IDs superseded by this alert. It is used to indicate that this alert is essentially extension of superseded alerts and we found the relationship after creating these alerts.',
      }),
    ),
    supersedingAlert: t.Optional(
      t.String({
        description:
          'Alert ID superseding this alert. It is used to indicate that superseding alert is essentially extension of this alert and we found the relationship after creating both alerts.',
      }),
    ),
    threshold: t.Optional(t.String({ description: 'Alert threshold is for example “COUNT > 5”.' })),
    triggerSource: t.Optional(
      t.String({
        description:
          'The trigger sources for this rule. * GMAIL_EVENTS * DEVICE_EVENTS * USER_EVENTS',
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'The timestamp of the last update to the rule.' }),
    ),
    windowSize: t.Optional(
      t.String({ description: 'Rule window size. Possible values are 1 hour or 24 hours.' }),
    ),
  },
  {
    description:
      'Alerts from Google Workspace Security Center rules service configured by an admin.',
  },
)

export const AlertMetadataSchema = t.Object(
  {
    alertId: t.Optional(t.String({ description: 'Output only. The alert identifier.' })),
    assignee: t.Optional(
      t.String({ description: 'The email address of the user assigned to the alert.' }),
    ),
    customerId: t.Optional(
      t.String({
        description:
          'Output only. The unique identifier of the Google Workspace account of the customer.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of an alert metadata from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform metadata updates in order to avoid race conditions: An `etag` is returned in the response which contains alert metadata, and systems are expected to put that etag in the request to update alert metadata to ensure that their change will be applied to the same version of the alert metadata. If no `etag` is provided in the call to update alert metadata, then the existing alert metadata is overwritten blindly.',
      }),
    ),
    severity: t.Optional(
      t.String({
        description:
          "The severity value of the alert. Alert Center will set this field at alert creation time, default's to an empty string when it could not be determined. The supported values for update actions on this field are the following: * HIGH * MEDIUM * LOW",
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'The current status of the alert. The supported values are the following: * NOT_STARTED * IN_PROGRESS * CLOSED',
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Output only. The time this metadata was last updated.' }),
    ),
  },
  { description: 'An alert metadata.' },
)

export const AlertSchema = t.Object(
  {
    alertId: t.Optional(
      t.String({ description: 'Output only. The unique identifier for the alert.' }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. The time this alert was created.' }),
    ),
    customerId: t.Optional(
      t.String({
        description:
          'Output only. The unique identifier of the Google Workspace account of the customer.',
      }),
    ),
    data: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Optional. The data associated with this alert, for example google.apps.alertcenter.type.DeviceCompromised.',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({ description: 'Output only. `True` if this alert is marked for deletion.' }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'Optional. The time the event that caused this alert ceased being active. If provided, the end time must not be earlier than the start time. If not provided, it indicates an ongoing alert.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of an alert from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform alert updates in order to avoid race conditions: An `etag` is returned in the response which contains alerts, and systems are expected to put that etag in the request to update alert to ensure that their change will be applied to the same version of the alert. If no `etag` is provided in the call to update alert, then the existing alert is overwritten blindly.',
      }),
    ),
    metadata: t.Optional(AlertMetadataSchema),
    securityInvestigationToolLink: t.Optional(
      t.String({
        description:
          'Output only. An optional [Security Investigation Tool](https://support.google.com/a/answer/7575955) query for this alert.',
      }),
    ),
    source: t.Optional(
      t.String({
        description:
          'Required. A unique identifier for the system that reported the alert. This is output only after alert is created. Supported sources are any of the following: * Google Operations * Mobile device management * Gmail phishing * Data Loss Prevention * Domain wide takeout * State sponsored attack * Google identity * Apps outage',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description: 'Required. The time the event that caused this alert was started or detected.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Required. The type of the alert. This is output only after alert is created. For a list of available alert types see [Google Workspace Alert types](https://developers.google.com/admin-sdk/alertcenter/reference/alert-types).',
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Output only. The time this alert was last updated.' }),
    ),
  },
  { description: 'An alert affecting a customer.' },
)

export const AlertFeedbackSchema = t.Object(
  {
    alertId: t.Optional(t.String({ description: 'Output only. The alert identifier.' })),
    createTime: t.Optional(
      t.String({ description: 'Output only. The time this feedback was created.' }),
    ),
    customerId: t.Optional(
      t.String({
        description:
          'Output only. The unique identifier of the Google Workspace account of the customer.',
      }),
    ),
    email: t.Optional(
      t.String({ description: 'Output only. The email of the user that provided the feedback.' }),
    ),
    feedbackId: t.Optional(
      t.String({ description: 'Output only. The unique identifier for the feedback.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['ALERT_FEEDBACK_TYPE_UNSPECIFIED', 'NOT_USEFUL', 'SOMEWHAT_USEFUL', 'VERY_USEFUL'],
        { description: 'Required. The type of the feedback.', default: undefined },
      ),
    ),
  },
  { description: 'A customer feedback about an alert.' },
)

export const ApnsCertificateExpirationInfoSchema = t.Object(
  {
    appleId: t.Optional(
      t.String({
        description:
          "The Apple ID used to create the certificate. It may be blank if admins didn't enter it.",
      }),
    ),
    expirationTime: t.Optional(
      t.String({ description: 'The expiration date of the APNS certificate.' }),
    ),
    uid: t.Optional(t.String({ description: 'The UID of the certificate.' })),
  },
  {
    description:
      'The explanation message associated with "APNS certificate is expiring soon" and "APNS certificate has expired" alerts.',
  },
)

export const RequestInfoSchema = t.Object(
  {
    appDeveloperEmail: t.Optional(
      t.Array(t.String(), {
        description: 'List of app developers who triggered notifications for above application.',
      }),
    ),
    appKey: t.Optional(
      t.String({ description: 'Required. The application that requires the SQL setup.' }),
    ),
    numberOfRequests: t.Optional(
      t.String({
        description:
          'Required. Number of requests sent for this application to set up default SQL instance.',
      }),
    ),
  },
  { description: 'Requests for one application that needs default SQL setup.' },
)

export const AppMakerSqlSetupNotificationSchema = t.Object(
  {
    requestInfo: t.Optional(
      t.Array(RequestInfoSchema, {
        description: 'List of applications with requests for default SQL set up.',
      }),
    ),
  },
  { description: 'Alerts from App Maker to notify admins to set up default SQL instance.' },
)

export const AppSettingsChangedSchema = t.Object(
  {
    alertDetails: t.Optional(
      t.String({
        format: 'byte',
        description: 'Any other associated alert details, for example, AlertConfiguration.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Rule name' })),
  },
  {
    description:
      'Alerts from AppSettingsChanged bucket Rules configured by Admin which contain the below rules. Calendar settings changed Drive settings changed Email settings changed Mobile settings changed',
  },
)

export const MergeInfoSchema = t.Object(
  {
    newAlertId: t.Optional(
      t.String({
        description:
          'Optional. New alert ID. Reference the [google.apps.alertcenter.Alert] with this ID for the current state.',
      }),
    ),
    newIncidentTrackingId: t.Optional(
      t.String({ description: 'The new tracking ID from the parent incident.' }),
    ),
  },
  { description: 'New alert tracking numbers.' },
)

export const AppsOutageSchema = t.Object(
  {
    dashboardUri: t.Optional(
      t.String({ description: 'Link to the outage event in Google Workspace Status Dashboard' }),
    ),
    incidentTrackingId: t.Optional(t.String({ description: 'Incident tracking ID.' })),
    mergeInfo: t.Optional(MergeInfoSchema),
    nextUpdateTime: t.Optional(
      t.String({ description: 'Timestamp by which the next update is expected to arrive.' }),
    ),
    products: t.Optional(
      t.Array(t.String(), { description: 'List of products impacted by the outage.' }),
    ),
    resolutionTime: t.Optional(
      t.String({
        description:
          'Timestamp when the outage is expected to be resolved, or has confirmed resolution. Provided only when known.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'STATUS_UNSPECIFIED',
          'NEW',
          'ONGOING',
          'RESOLVED',
          'FALSE_POSITIVE',
          'PARTIALLY_RESOLVED',
          'MERGED',
          'DOWNGRADED',
        ],
        { description: 'Current outage status.', default: undefined },
      ),
    ),
  },
  { description: 'An outage incident reported for a Google Workspace service.' },
)

export const CsvRowSchema = t.Object(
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

export const CsvSchema = t.Object(
  {
    dataRows: t.Optional(
      t.Array(CsvRowSchema, {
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

export const AttachmentSchema = t.Object(
  { csv: t.Optional(CsvSchema) },
  { description: 'Attachment with application-specific information about an alert.' },
)

export const DomainIdSchema = t.Object(
  {
    customerPrimaryDomain: t.Optional(
      t.String({ description: 'The primary domain for the customer.' }),
    ),
  },
  { description: 'Domain ID of Gmail phishing alerts.' },
)

export const UserSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Display name of the user.' })),
    emailAddress: t.Optional(t.String({ description: 'Email address of the user.' })),
  },
  { description: 'A user.' },
)

export const MaliciousEntitySchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The header from display name.' })),
    entity: t.Optional(UserSchema),
    fromHeader: t.Optional(t.String({ description: 'The sender email address.' })),
  },
  { description: 'Entity whose actions triggered a Gmail phishing alert.' },
)

export const GmailMessageInfoSchema = t.Object(
  {
    attachmentsSha256Hash: t.Optional(
      t.Array(t.String(), {
        description: "The `SHA256` hash of email's attachment and all MIME parts.",
      }),
    ),
    date: t.Optional(t.String({ description: 'The date of the event related to this email.' })),
    md5HashMessageBody: t.Optional(t.String({ description: 'The hash of the message body text.' })),
    md5HashSubject: t.Optional(
      t.String({
        description: "The MD5 Hash of email's subject (only available for reported emails).",
      }),
    ),
    messageBodySnippet: t.Optional(
      t.String({
        description: 'The snippet of the message body text (only available for reported emails).',
      }),
    ),
    messageId: t.Optional(t.String({ description: 'The message ID.' })),
    recipient: t.Optional(t.String({ description: 'The recipient of this email.' })),
    sentTime: t.Optional(t.String({ description: 'The sent time of the email.' })),
    subjectText: t.Optional(
      t.String({ description: 'The email subject text (only available for reported emails).' }),
    ),
  },
  { description: 'Details of a message in phishing spike alert.' },
)

export const BadWhitelistSchema = t.Object(
  {
    domainId: t.Optional(DomainIdSchema),
    maliciousEntity: t.Optional(MaliciousEntitySchema),
    messages: t.Optional(
      t.Array(GmailMessageInfoSchema, {
        description: 'The list of messages contained by this alert.',
      }),
    ),
    sourceIp: t.Optional(
      t.String({
        description: 'The source IP address of the malicious email, for example, `127.0.0.1`.',
      }),
    ),
  },
  {
    description:
      'Alert for setting the domain or IP that malicious email comes from as whitelisted domain or IP in Gmail advanced settings.',
  },
)

export const BatchDeleteAlertsRequestSchema = t.Object(
  {
    alertId: t.Optional(
      t.Array(t.String(), { description: 'Required. The list of alert IDs to delete.' }),
    ),
    customerId: t.Optional(
      t.String({
        description:
          'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
      }),
    ),
  },
  { description: 'A request to perform batch delete on alerts.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const BatchDeleteAlertsResponseSchema = t.Object(
  {
    failedAlertStatus: t.Optional(
      t.Record(t.String(), StatusSchema, {
        description: 'The status details for each failed `alert_id`.',
      }),
    ),
    successAlertIds: t.Optional(
      t.Array(t.String(), { description: 'The successful list of alert IDs.' }),
    ),
  },
  { description: 'Response to batch delete operation on alerts.' },
)

export const BatchUndeleteAlertsRequestSchema = t.Object(
  {
    alertId: t.Optional(
      t.Array(t.String(), { description: 'Required. The list of alert IDs to undelete.' }),
    ),
    customerId: t.Optional(
      t.String({
        description:
          'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
      }),
    ),
  },
  { description: 'A request to perform batch undelete on alerts.' },
)

export const BatchUndeleteAlertsResponseSchema = t.Object(
  {
    failedAlertStatus: t.Optional(
      t.Record(t.String(), StatusSchema, {
        description: 'The status details for each failed `alert_id`.',
      }),
    ),
    successAlertIds: t.Optional(
      t.Array(t.String(), { description: 'The successful list of alert IDs.' }),
    ),
  },
  { description: 'Response to batch undelete operation on alerts.' },
)

export const CloudPubsubTopicSchema = t.Object(
  {
    payloadFormat: t.Optional(
      t.UnionEnum(['PAYLOAD_FORMAT_UNSPECIFIED', 'JSON'], {
        description:
          'Optional. The format of the payload that would be sent. If not specified the format will be JSON.',
        default: undefined,
      }),
    ),
    topicName: t.Optional(
      t.String({
        description:
          'The `name` field of a Cloud Pubsub [Topic] (https://cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#Topic).',
      }),
    ),
  },
  {
    description:
      'A reference to a Cloud Pubsub topic. To register for notifications, the owner of the topic must grant `alerts-api-push-notifications@system.gserviceaccount.com` the `projects.topics.publish` permission.',
  },
)

export const DeviceCompromisedSecurityDetailSchema = t.Object(
  {
    deviceCompromisedState: t.Optional(
      t.String({
        description:
          'The device compromised state. Possible values are "`Compromised`" or "`Not Compromised`".',
      }),
    ),
    deviceId: t.Optional(t.String({ description: 'Required. The device ID.' })),
    deviceModel: t.Optional(t.String({ description: 'The model of the device.' })),
    deviceType: t.Optional(t.String({ description: 'The type of the device.' })),
    iosVendorId: t.Optional(t.String({ description: 'Required for iOS, empty for others.' })),
    resourceId: t.Optional(t.String({ description: 'The device resource ID.' })),
    serialNumber: t.Optional(t.String({ description: 'The serial number of the device.' })),
  },
  { description: 'Detailed information of a single MDM device compromised event.' },
)

export const DeviceCompromisedSchema = t.Object(
  {
    email: t.Optional(
      t.String({ description: 'The email of the user this alert was created for.' }),
    ),
    events: t.Optional(
      t.Array(DeviceCompromisedSecurityDetailSchema, {
        description: 'Required. The list of security events.',
      }),
    ),
  },
  { description: 'A mobile device compromised alert. Derived from audit logs.' },
)

export const PredefinedDetectorInfoSchema = t.Object(
  {
    detectorName: t.Optional(
      t.String({ description: 'Name that uniquely identifies the detector.' }),
    ),
  },
  { description: 'Detector provided by Google.' },
)

export const UserDefinedDetectorInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Display name of the detector.' })),
    resourceName: t.Optional(
      t.String({ description: 'Resource name that uniquely identifies the detector.' }),
    ),
  },
  { description: 'Detector defined by administrators.' },
)

export const MatchInfoSchema = t.Object(
  {
    predefinedDetector: t.Optional(PredefinedDetectorInfoSchema),
    userDefinedDetector: t.Optional(UserDefinedDetectorInfoSchema),
  },
  { description: 'Proto that contains match information from the condition part of the rule.' },
)

export const ResourceInfoSchema = t.Object(
  {
    documentId: t.Optional(t.String({ description: 'Drive file ID.' })),
    resourceTitle: t.Optional(
      t.String({
        description: 'Title of the resource, for example email subject, or document title.',
      }),
    ),
  },
  { description: 'Proto that contains resource information.' },
)

export const RuleInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'User provided name of the rule.' })),
    resourceName: t.Optional(
      t.String({ description: 'Resource name that uniquely identifies the rule.' }),
    ),
  },
  { description: 'Proto that contains rule information.' },
)

export const RuleViolationInfoSchema = t.Object(
  {
    dataSource: t.Optional(
      t.UnionEnum(['DATA_SOURCE_UNSPECIFIED', 'DRIVE'], {
        description: 'Source of the data.',
        default: undefined,
      }),
    ),
    matchInfo: t.Optional(
      t.Array(MatchInfoSchema, {
        description: 'List of matches that were found in the resource content.',
      }),
    ),
    recipients: t.Optional(
      t.Array(t.String(), {
        description:
          "Resource recipients. For Drive, they are grantees that the Drive file was shared with at the time of rule triggering. Valid values include user emails, group emails, domains, or 'anyone' if the file was publicly accessible. If the file was private the recipients list will be empty. For Gmail, they are emails of the users or groups that the Gmail message was sent to.",
      }),
    ),
    resourceInfo: t.Optional(ResourceInfoSchema),
    ruleInfo: t.Optional(RuleInfoSchema),
    suppressedActionTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ACTION_TYPE_UNSPECIFIED',
            'DRIVE_BLOCK_EXTERNAL_SHARING',
            'DRIVE_WARN_ON_EXTERNAL_SHARING',
            'DELETE_WEBPROTECT_EVIDENCE',
            'ALERT',
            'RULE_ACTIVATE',
            'RULE_DEACTIVATE',
          ],
          { default: undefined },
        ),
        { description: 'Actions suppressed due to other actions with higher priority.' },
      ),
    ),
    trigger: t.Optional(
      t.UnionEnum(['TRIGGER_UNSPECIFIED', 'DRIVE_SHARE'], {
        description: 'Trigger of the rule.',
        default: undefined,
      }),
    ),
    triggeredActionInfo: t.Optional(
      t.Array(ActionInfoSchema, { description: 'Metadata related to the triggered actions.' }),
    ),
    triggeredActionTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ACTION_TYPE_UNSPECIFIED',
            'DRIVE_BLOCK_EXTERNAL_SHARING',
            'DRIVE_WARN_ON_EXTERNAL_SHARING',
            'DELETE_WEBPROTECT_EVIDENCE',
            'ALERT',
            'RULE_ACTIVATE',
            'RULE_DEACTIVATE',
          ],
          { default: undefined },
        ),
        { description: 'Actions applied as a consequence of the rule being triggered.' },
      ),
    ),
    triggeringUserEmail: t.Optional(
      t.String({
        description:
          'Email of the user who caused the violation. Value could be empty if not applicable, for example, a violation found by drive continuous scan.',
      }),
    ),
  },
  {
    description:
      'Common alert information about violated rules that are configured by Google Workspace administrators.',
  },
)

export const DlpRuleViolationSchema = t.Object(
  { ruleViolationInfo: t.Optional(RuleViolationInfoSchema) },
  { description: 'Alerts that get triggered on violations of Data Loss Prevention (DLP) rules.' },
)

export const DomainWideTakeoutInitiatedSchema = t.Object(
  {
    email: t.Optional(
      t.String({ description: 'The email of the admin who initiated the takeout.' }),
    ),
    takeoutRequestId: t.Optional(t.String({ description: 'The takeout request ID.' })),
  },
  {
    description:
      'A takeout operation for the entire domain was initiated by an admin. Derived from audit logs.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GoogleOperationsSchema = t.Object(
  {
    affectedUserEmails: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of emails which correspond to the users directly affected by the incident.',
      }),
    ),
    attachmentData: t.Optional(AttachmentSchema),
    description: t.Optional(
      t.String({ description: 'A detailed, freeform incident description.' }),
    ),
    domain: t.Optional(
      t.String({ description: 'Customer domain for email template personalization.' }),
    ),
    header: t.Optional(
      t.String({
        description:
          'A header to display above the incident message. Typically used to attach a localized notice on the timeline for followup comms translations.',
      }),
    ),
    title: t.Optional(t.String({ description: 'A one-line incident description.' })),
  },
  { description: 'An incident reported by Google Operations for a Google Workspace application.' },
)

export const ListAlertFeedbackResponseSchema = t.Object(
  {
    feedback: t.Optional(
      t.Array(AlertFeedbackSchema, {
        description:
          'The list of alert feedback. Feedback entries for each alert are ordered by creation time descending.',
      }),
    ),
  },
  { description: 'Response message for an alert feedback listing request.' },
)

export const ListAlertsResponseSchema = t.Object(
  {
    alerts: t.Optional(t.Array(AlertSchema, { description: 'The list of alerts.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token for the next page. If not empty, indicates that there may be more alerts that match the listing request; this value can be used in a subsequent ListAlertsRequest to get alerts continuing from last result of the current list call.',
      }),
    ),
  },
  { description: 'Response message for an alert listing request.' },
)

export const MailPhishingSchema = t.Object(
  {
    domainId: t.Optional(DomainIdSchema),
    isInternal: t.Optional(
      t.Boolean({ description: 'If `true`, the email originated from within the organization.' }),
    ),
    maliciousEntity: t.Optional(MaliciousEntitySchema),
    messages: t.Optional(
      t.Array(GmailMessageInfoSchema, {
        description: 'The list of messages contained by this alert.',
      }),
    ),
    systemActionType: t.Optional(
      t.UnionEnum(['SYSTEM_ACTION_TYPE_UNSPECIFIED', 'NO_OPERATION', 'REMOVED_FROM_INBOX'], {
        description: 'System actions on the messages.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Proto for all phishing alerts with common payload. Supported types are any of the following: * User reported phishing * User reported spam spike * Suspicious message reported * Phishing reclassification * Malware reclassification * Gmail potential employee spoofing',
  },
)

export const MandatoryServiceAnnouncementSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Detailed, freeform text describing the announcement' }),
    ),
    title: t.Optional(t.String({ description: 'One line summary of the announcement' })),
  },
  {
    description:
      'Alert Created by the MSA team for communications necessary for continued use of Google Workspace Products.',
  },
)

export const NotificationSchema = t.Object(
  { cloudPubsubTopic: t.Optional(CloudPubsubTopicSchema) },
  {
    description:
      'Settings for callback notifications. For more details see [Google Workspace Alert Notification](https://developers.google.com/admin-sdk/alertcenter/guides/notifications).',
  },
)

export const PhishingSpikeSchema = t.Object(
  {
    domainId: t.Optional(DomainIdSchema),
    isInternal: t.Optional(
      t.Boolean({ description: 'If `true`, the email originated from within the organization.' }),
    ),
    maliciousEntity: t.Optional(MaliciousEntitySchema),
    messages: t.Optional(
      t.Array(GmailMessageInfoSchema, {
        description: 'The list of messages contained by this alert.',
      }),
    ),
  },
  {
    description:
      'Alert for a spike in user reported phishing. *Warning*: This type has been deprecated. Use [MailPhishing](/admin-sdk/alertcenter/reference/rest/v1beta1/MailPhishing) instead.',
  },
)

export const PrimaryAdminChangedEventSchema = t.Object(
  {
    domain: t.Optional(t.String({ description: 'domain in which actioned occurred' })),
    previousAdminEmail: t.Optional(
      t.String({ description: 'Email of person who was the primary admin before the action' }),
    ),
    updatedAdminEmail: t.Optional(
      t.String({ description: 'Email of person who is the primary admin after the action' }),
    ),
  },
  {
    description:
      "Event occurred when primary admin changed in customer's account. The event are being received from insight forwarder",
  },
)

export const ReportingRuleSchema = t.Object(
  {
    alertDetails: t.Optional(
      t.String({
        format: 'byte',
        description: 'Any other associated alert details, for example, AlertConfiguration.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Rule name' })),
    query: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Alert Rule query Sample Query query { condition { filter { expected_application_id: 777491262838 expected_event_name: "indexable_content_change" filter_op: IN } } conjunction_operator: OR }',
      }),
    ),
  },
  { description: 'Alerts from Reporting Rules configured by Admin.' },
)

export const SSOProfileCreatedEventSchema = t.Object(
  {
    inboundSsoProfileName: t.Optional(
      t.String({ description: 'sso profile name which got created' }),
    ),
  },
  {
    description:
      "Event occurred when SSO Profile created in customer's account. The event are being received from insight forwarder",
  },
)

export const SSOProfileDeletedEventSchema = t.Object(
  {
    inboundSsoProfileName: t.Optional(
      t.String({ description: 'sso profile name which got deleted' }),
    ),
  },
  {
    description:
      "Event occurred when SSO Profile deleted in customer's account. The event are being received from insight forwarder",
  },
)

export const SSOProfileUpdatedEventSchema = t.Object(
  {
    inboundSsoProfileChanges: t.Optional(t.String({ description: 'changes made to sso profile' })),
    inboundSsoProfileName: t.Optional(
      t.String({ description: 'sso profile name which got updated' }),
    ),
  },
  {
    description:
      "Event occurred when SSO Profile updated in customer's account. The event are being received from insight forwarder",
  },
)

export const SuperAdminPasswordResetEventSchema = t.Object(
  { userEmail: t.Optional(t.String({ description: 'email of person whose password was reset' })) },
  {
    description:
      "Event occurred when password was reset for super admin in customer's account. The event are being received from insight forwarder",
  },
)

export const SensitiveAdminActionSchema = t.Object(
  {
    actorEmail: t.Optional(t.String({ description: 'Email of person who performed the action' })),
    eventTime: t.Optional(t.String({ description: 'The time at which event occurred' })),
    primaryAdminChangedEvent: t.Optional(PrimaryAdminChangedEventSchema),
    ssoProfileCreatedEvent: t.Optional(SSOProfileCreatedEventSchema),
    ssoProfileDeletedEvent: t.Optional(SSOProfileDeletedEventSchema),
    ssoProfileUpdatedEvent: t.Optional(SSOProfileUpdatedEventSchema),
    superAdminPasswordResetEvent: t.Optional(SuperAdminPasswordResetEventSchema),
  },
  { description: 'Alert that is triggered when Sensitive Admin Action occur in customer account.' },
)

export const SettingsSchema = t.Object(
  {
    notifications: t.Optional(
      t.Array(NotificationSchema, { description: 'The list of notifications.' }),
    ),
  },
  { description: 'Customer-level settings.' },
)

export const StateSponsoredAttackSchema = t.Object(
  {
    email: t.Optional(
      t.String({ description: 'The email of the user this incident was created for.' }),
    ),
  },
  { description: 'A state-sponsored attack alert. Derived from audit logs.' },
)

export const SuspiciousActivitySecurityDetailSchema = t.Object(
  {
    deviceId: t.Optional(t.String({ description: 'Required. The device ID.' })),
    deviceModel: t.Optional(t.String({ description: 'The model of the device.' })),
    deviceProperty: t.Optional(t.String({ description: 'The device property which was changed.' })),
    deviceType: t.Optional(t.String({ description: 'The type of the device.' })),
    iosVendorId: t.Optional(t.String({ description: 'Required for iOS, empty for others.' })),
    newValue: t.Optional(
      t.String({ description: 'The new value of the device property after the change.' }),
    ),
    oldValue: t.Optional(
      t.String({ description: 'The old value of the device property before the change.' }),
    ),
    resourceId: t.Optional(t.String({ description: 'The device resource ID.' })),
    serialNumber: t.Optional(t.String({ description: 'The serial number of the device.' })),
  },
  { description: 'Detailed information of a single MDM suspicious activity event.' },
)

export const SuspiciousActivitySchema = t.Object(
  {
    email: t.Optional(
      t.String({ description: 'The email of the user this alert was created for.' }),
    ),
    events: t.Optional(
      t.Array(SuspiciousActivitySecurityDetailSchema, {
        description: 'Required. The list of security events.',
      }),
    ),
  },
  { description: 'A mobile suspicious activity alert. Derived from audit logs.' },
)

export const TransferErrorSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description: "User's email address. This may be unavailable if the entity was deleted.",
      }),
    ),
    entityType: t.Optional(
      t.UnionEnum(
        [
          'TRANSFER_ENTITY_TYPE_UNSPECIFIED',
          'TRANSFER_AUTO_ATTENDANT',
          'TRANSFER_RING_GROUP',
          'TRANSFER_USER',
        ],
        {
          description:
            'Type of entity being transferred to. For ring group members, this should always be USER.',
          default: undefined,
        },
      ),
    ),
    id: t.Optional(
      t.String({ description: 'Ring group or auto attendant ID. Not set for users.' }),
    ),
    invalidReason: t.Optional(
      t.UnionEnum(
        [
          'TRANSFER_INVALID_REASON_UNSPECIFIED',
          'TRANSFER_TARGET_DELETED',
          'UNLICENSED',
          'SUSPENDED',
          'NO_PHONE_NUMBER',
        ],
        { description: 'Reason for the error.', default: undefined },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          "User's full name, or the ring group / auto attendant name. This may be unavailable if the entity was deleted.",
      }),
    ),
  },
  { description: 'Details for an invalid transfer or forward.' },
)

export const TransferMisconfigurationSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(TransferErrorSchema, {
        description: 'Details for each invalid transfer or forward.',
      }),
    ),
  },
  { description: 'Error related to transferring or forwarding a phone call.' },
)

export const UndeleteAlertRequestSchema = t.Object(
  {
    customerId: t.Optional(
      t.String({
        description:
          'Optional. The unique identifier of the Google Workspace account of the customer the alert is associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
      }),
    ),
  },
  { description: 'A request to undelete a specific alert that was marked for deletion.' },
)

export const UserChangesSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Rule name' })) },
  {
    description:
      'Alerts from UserChanges bucket Rules for predefined rules which contain the below rules. Suspended user made active New user Added User suspended (by admin) User granted admin privileges User admin privileges revoked User deleted Users password changed',
  },
)

export const VoicemailRecipientErrorSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description:
          'Email address of the invalid recipient. This may be unavailable if the recipient was deleted.',
      }),
    ),
    invalidReason: t.Optional(
      t.UnionEnum(['EMAIL_INVALID_REASON_UNSPECIFIED', 'OUT_OF_QUOTA', 'RECIPIENT_DELETED'], {
        description: 'Reason for the error.',
        default: undefined,
      }),
    ),
  },
  { description: 'Issue(s) with a voicemail recipient.' },
)

export const VoicemailMisconfigurationSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(VoicemailRecipientErrorSchema, {
        description: 'Issue(s) with voicemail recipients.',
      }),
    ),
  },
  { description: 'Issue(s) with sending to voicemail.' },
)

export const VoiceMisconfigurationSchema = t.Object(
  {
    entityName: t.Optional(
      t.String({ description: 'Name of the entity whose configuration is now invalid.' }),
    ),
    entityType: t.Optional(
      t.UnionEnum(['ENTITY_TYPE_UNSPECIFIED', 'AUTO_ATTENDANT', 'RING_GROUP'], {
        description: 'Type of the entity whose configuration is now invalid.',
        default: undefined,
      }),
    ),
    fixUri: t.Optional(
      t.String({ description: 'Link that the admin can follow to fix the issue.' }),
    ),
    membersMisconfiguration: t.Optional(TransferMisconfigurationSchema),
    transferMisconfiguration: t.Optional(TransferMisconfigurationSchema),
    voicemailMisconfiguration: t.Optional(VoicemailMisconfigurationSchema),
  },
  {
    description:
      'An alert triggered when Google Voice configuration becomes invalid, generally due to an external entity being modified or deleted.',
  },
)
