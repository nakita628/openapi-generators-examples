import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountSuspensionDetailsSchema = Type.Object(
  {
    abuseReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNT_SUSPENSION_ABUSE_REASON_UNSPECIFIED'),
          Type.Literal('TOS_VIOLATION'),
          Type.Literal('SPAM'),
          Type.Literal('PHISHING'),
          Type.Literal('TRAFFIC_PUMPING'),
          Type.Literal('FRAUD'),
          Type.Literal('NUMBER_HARVESTING'),
          Type.Literal('PAYMENTS_FRAUD'),
          Type.Literal('UNWANTED_CONTENT'),
        ],
        { description: 'The reason why this account is receiving an account suspension warning.' },
      ),
    ),
    productName: Type.Optional(
      Type.String({
        description:
          'The name of the product being abused. This is restricted to only the following values: "Gmail" "Google Workspace" "Payments" "Voice" "YouTube" "Other"',
      }),
    ),
  },
  {
    ref: 'AccountSuspensionDetails',
    description: 'Details about why an account is receiving an account suspension warning.',
  },
)

export type AccountSuspensionDetails = Static<typeof AccountSuspensionDetailsSchema>

export const AccountSuspensionWarningSchema = Type.Object(
  {
    appealWindow: Type.Optional(
      Type.String({
        description:
          'The amount of time remaining to appeal an imminent suspension. After this window has elapsed, the account will be suspended. Only populated if the account suspension is in WARNING state.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNT_SUSPENSION_WARNING_STATE_UNSPECIFIED'),
          Type.Literal('WARNING'),
          Type.Literal('SUSPENDED'),
          Type.Literal('APPEAL_APPROVED'),
          Type.Literal('APPEAL_SUBMITTED'),
        ],
        { description: 'Account suspension warning state.' },
      ),
    ),
    suspensionDetails: Type.Optional(
      Type.Array(AccountSuspensionDetailsSchema, {
        description: 'Details about why an account is being suspended.',
      }),
    ),
  },
  {
    ref: 'AccountSuspensionWarning',
    description: "LINT.IfChange A warning that the customer's account is about to be suspended.",
  },
)

export type AccountSuspensionWarning = Static<typeof AccountSuspensionWarningSchema>

export const LoginDetailsSchema = Type.Object(
  {
    ipAddress: Type.Optional(
      Type.String({
        description:
          'Optional. The human-readable IP address (for example, `11.22.33.44`) that is associated with the warning event.',
      }),
    ),
    loginTime: Type.Optional(
      Type.String({
        description:
          "Optional. The successful login time that is associated with the warning event. This isn't present for blocked login attempts.",
      }),
    ),
  },
  { ref: 'LoginDetails', description: 'The details of the login action.' },
)

export type LoginDetails = Static<typeof LoginDetailsSchema>

export const AccountWarningSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'Required. The email of the user that this event belongs to.' }),
    ),
    loginDetails: Type.Optional(LoginDetailsSchema),
  },
  { ref: 'AccountWarning', description: 'Alerts for user account warning events.' },
)

export type AccountWarning = Static<typeof AccountWarningSchema>

export const ActionInfoSchema = Type.Object(
  {},
  { ref: 'ActionInfo', description: 'Metadata related to the action.' },
)

export type ActionInfo = Static<typeof ActionInfoSchema>

export const ActivityRuleSchema = Type.Object(
  {
    actionNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of action names associated with the rule threshold.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'Rule create timestamp.' })),
    description: Type.Optional(Type.String({ description: 'Description of the rule.' })),
    displayName: Type.Optional(Type.String({ description: 'Alert display name.' })),
    name: Type.Optional(Type.String({ description: 'Rule name.' })),
    query: Type.Optional(
      Type.String({
        description: 'Query that is used to get the data from the associated source.',
      }),
    ),
    supersededAlerts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of alert IDs superseded by this alert. It is used to indicate that this alert is essentially extension of superseded alerts and we found the relationship after creating these alerts.',
      }),
    ),
    supersedingAlert: Type.Optional(
      Type.String({
        description:
          'Alert ID superseding this alert. It is used to indicate that superseding alert is essentially extension of this alert and we found the relationship after creating both alerts.',
      }),
    ),
    threshold: Type.Optional(
      Type.String({ description: 'Alert threshold is for example “COUNT > 5”.' }),
    ),
    triggerSource: Type.Optional(
      Type.String({
        description:
          'The trigger sources for this rule. * GMAIL_EVENTS * DEVICE_EVENTS * USER_EVENTS',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The timestamp of the last update to the rule.' }),
    ),
    windowSize: Type.Optional(
      Type.String({ description: 'Rule window size. Possible values are 1 hour or 24 hours.' }),
    ),
  },
  {
    ref: 'ActivityRule',
    description:
      'Alerts from Google Workspace Security Center rules service configured by an admin.',
  },
)

export type ActivityRule = Static<typeof ActivityRuleSchema>

export const AlertMetadataSchema = Type.Object(
  {
    alertId: Type.Optional(Type.String({ description: 'Output only. The alert identifier.' })),
    assignee: Type.Optional(
      Type.String({ description: 'The email address of the user assigned to the alert.' }),
    ),
    customerId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique identifier of the Google Workspace account of the customer.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of an alert metadata from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform metadata updates in order to avoid race conditions: An `etag` is returned in the response which contains alert metadata, and systems are expected to put that etag in the request to update alert metadata to ensure that their change will be applied to the same version of the alert metadata. If no `etag` is provided in the call to update alert metadata, then the existing alert metadata is overwritten blindly.',
      }),
    ),
    severity: Type.Optional(
      Type.String({
        description:
          "The severity value of the alert. Alert Center will set this field at alert creation time, default's to an empty string when it could not be determined. The supported values for update actions on this field are the following: * HIGH * MEDIUM * LOW",
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The current status of the alert. The supported values are the following: * NOT_STARTED * IN_PROGRESS * CLOSED',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The time this metadata was last updated.' }),
    ),
  },
  { ref: 'AlertMetadata', description: 'An alert metadata.' },
)

export type AlertMetadata = Static<typeof AlertMetadataSchema>

export const AlertSchema = Type.Object(
  {
    alertId: Type.Optional(
      Type.String({ description: 'Output only. The unique identifier for the alert.' }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time this alert was created.' }),
    ),
    customerId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique identifier of the Google Workspace account of the customer.',
      }),
    ),
    data: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Optional. The data associated with this alert, for example google.apps.alertcenter.type.DeviceCompromised.',
        },
      ),
    ),
    deleted: Type.Optional(
      Type.Boolean({ description: 'Output only. `True` if this alert is marked for deletion.' }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Optional. The time the event that caused this alert ceased being active. If provided, the end time must not be earlier than the start time. If not provided, it indicates an ongoing alert.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of an alert from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform alert updates in order to avoid race conditions: An `etag` is returned in the response which contains alerts, and systems are expected to put that etag in the request to update alert to ensure that their change will be applied to the same version of the alert. If no `etag` is provided in the call to update alert, then the existing alert is overwritten blindly.',
      }),
    ),
    metadata: Type.Optional(AlertMetadataSchema),
    securityInvestigationToolLink: Type.Optional(
      Type.String({
        description:
          'Output only. An optional [Security Investigation Tool](https://support.google.com/a/answer/7575955) query for this alert.',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'Required. A unique identifier for the system that reported the alert. This is output only after alert is created. Supported sources are any of the following: * Google Operations * Mobile device management * Gmail phishing * Data Loss Prevention * Domain wide takeout * State sponsored attack * Google identity * Apps outage',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Required. The time the event that caused this alert was started or detected.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Required. The type of the alert. This is output only after alert is created. For a list of available alert types see [Google Workspace Alert types](https://developers.google.com/admin-sdk/alertcenter/reference/alert-types).',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The time this alert was last updated.' }),
    ),
  },
  { ref: 'Alert', description: 'An alert affecting a customer.' },
)

export type Alert = Static<typeof AlertSchema>

export const AlertFeedbackSchema = Type.Object(
  {
    alertId: Type.Optional(Type.String({ description: 'Output only. The alert identifier.' })),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time this feedback was created.' }),
    ),
    customerId: Type.Optional(
      Type.String({
        description:
          'Output only. The unique identifier of the Google Workspace account of the customer.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'Output only. The email of the user that provided the feedback.',
      }),
    ),
    feedbackId: Type.Optional(
      Type.String({ description: 'Output only. The unique identifier for the feedback.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALERT_FEEDBACK_TYPE_UNSPECIFIED'),
          Type.Literal('NOT_USEFUL'),
          Type.Literal('SOMEWHAT_USEFUL'),
          Type.Literal('VERY_USEFUL'),
        ],
        { description: 'Required. The type of the feedback.' },
      ),
    ),
  },
  { ref: 'AlertFeedback', description: 'A customer feedback about an alert.' },
)

export type AlertFeedback = Static<typeof AlertFeedbackSchema>

export const ApnsCertificateExpirationInfoSchema = Type.Object(
  {
    appleId: Type.Optional(
      Type.String({
        description:
          "The Apple ID used to create the certificate. It may be blank if admins didn't enter it.",
      }),
    ),
    expirationTime: Type.Optional(
      Type.String({ description: 'The expiration date of the APNS certificate.' }),
    ),
    uid: Type.Optional(Type.String({ description: 'The UID of the certificate.' })),
  },
  {
    ref: 'ApnsCertificateExpirationInfo',
    description:
      'The explanation message associated with "APNS certificate is expiring soon" and "APNS certificate has expired" alerts.',
  },
)

export type ApnsCertificateExpirationInfo = Static<typeof ApnsCertificateExpirationInfoSchema>

export const RequestInfoSchema = Type.Object(
  {
    appDeveloperEmail: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of app developers who triggered notifications for above application.',
      }),
    ),
    appKey: Type.Optional(
      Type.String({ description: 'Required. The application that requires the SQL setup.' }),
    ),
    numberOfRequests: Type.Optional(
      Type.String({
        description:
          'Required. Number of requests sent for this application to set up default SQL instance.',
      }),
    ),
  },
  { ref: 'RequestInfo', description: 'Requests for one application that needs default SQL setup.' },
)

export type RequestInfo = Static<typeof RequestInfoSchema>

export const AppMakerSqlSetupNotificationSchema = Type.Object(
  {
    requestInfo: Type.Optional(
      Type.Array(RequestInfoSchema, {
        description: 'List of applications with requests for default SQL set up.',
      }),
    ),
  },
  {
    ref: 'AppMakerSqlSetupNotification',
    description: 'Alerts from App Maker to notify admins to set up default SQL instance.',
  },
)

export type AppMakerSqlSetupNotification = Static<typeof AppMakerSqlSetupNotificationSchema>

export const AppSettingsChangedSchema = Type.Object(
  {
    alertDetails: Type.Optional(
      Type.String({
        description: 'Any other associated alert details, for example, AlertConfiguration.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Rule name' })),
  },
  {
    ref: 'AppSettingsChanged',
    description:
      'Alerts from AppSettingsChanged bucket Rules configured by Admin which contain the below rules. Calendar settings changed Drive settings changed Email settings changed Mobile settings changed',
  },
)

export type AppSettingsChanged = Static<typeof AppSettingsChangedSchema>

export const MergeInfoSchema = Type.Object(
  {
    newAlertId: Type.Optional(
      Type.String({
        description:
          'Optional. New alert ID. Reference the [google.apps.alertcenter.Alert] with this ID for the current state.',
      }),
    ),
    newIncidentTrackingId: Type.Optional(
      Type.String({ description: 'The new tracking ID from the parent incident.' }),
    ),
  },
  { ref: 'MergeInfo', description: 'New alert tracking numbers.' },
)

export type MergeInfo = Static<typeof MergeInfoSchema>

export const AppsOutageSchema = Type.Object(
  {
    dashboardUri: Type.Optional(
      Type.String({ description: 'Link to the outage event in Google Workspace Status Dashboard' }),
    ),
    incidentTrackingId: Type.Optional(Type.String({ description: 'Incident tracking ID.' })),
    mergeInfo: Type.Optional(MergeInfoSchema),
    nextUpdateTime: Type.Optional(
      Type.String({ description: 'Timestamp by which the next update is expected to arrive.' }),
    ),
    products: Type.Optional(
      Type.Array(Type.String(), { description: 'List of products impacted by the outage.' }),
    ),
    resolutionTime: Type.Optional(
      Type.String({
        description:
          'Timestamp when the outage is expected to be resolved, or has confirmed resolution. Provided only when known.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('NEW'),
          Type.Literal('ONGOING'),
          Type.Literal('RESOLVED'),
          Type.Literal('FALSE_POSITIVE'),
          Type.Literal('PARTIALLY_RESOLVED'),
          Type.Literal('MERGED'),
          Type.Literal('DOWNGRADED'),
        ],
        { description: 'Current outage status.' },
      ),
    ),
  },
  { ref: 'AppsOutage', description: 'An outage incident reported for a Google Workspace service.' },
)

export type AppsOutage = Static<typeof AppsOutageSchema>

export const CsvRowSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The data entries in a CSV file row, as a string array rather than a single comma-separated string.',
      }),
    ),
  },
  { ref: 'CsvRow', description: 'A representation of a single data row in a CSV file.' },
)

export type CsvRow = Static<typeof CsvRowSchema>

export const CsvSchema = Type.Object(
  {
    dataRows: Type.Optional(
      Type.Array(CsvRowSchema, {
        description:
          'The list of data rows in a CSV file, as string arrays rather than as a single comma-separated string.',
      }),
    ),
    headers: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of headers for data columns in a CSV file.',
      }),
    ),
  },
  {
    ref: 'Csv',
    description:
      'A representation of a CSV file attachment, as a list of column headers and a list of data rows.',
  },
)

export type Csv = Static<typeof CsvSchema>

export const AttachmentSchema = Type.Object(
  { csv: Type.Optional(CsvSchema) },
  {
    ref: 'Attachment',
    description: 'Attachment with application-specific information about an alert.',
  },
)

export type Attachment = Static<typeof AttachmentSchema>

export const DomainIdSchema = Type.Object(
  {
    customerPrimaryDomain: Type.Optional(
      Type.String({ description: 'The primary domain for the customer.' }),
    ),
  },
  { ref: 'DomainId', description: 'Domain ID of Gmail phishing alerts.' },
)

export type DomainId = Static<typeof DomainIdSchema>

export const UserSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Display name of the user.' })),
    emailAddress: Type.Optional(Type.String({ description: 'Email address of the user.' })),
  },
  { ref: 'User', description: 'A user.' },
)

export type User = Static<typeof UserSchema>

export const MaliciousEntitySchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The header from display name.' })),
    entity: Type.Optional(UserSchema),
    fromHeader: Type.Optional(Type.String({ description: 'The sender email address.' })),
  },
  { ref: 'MaliciousEntity', description: 'Entity whose actions triggered a Gmail phishing alert.' },
)

export type MaliciousEntity = Static<typeof MaliciousEntitySchema>

export const GmailMessageInfoSchema = Type.Object(
  {
    attachmentsSha256Hash: Type.Optional(
      Type.Array(Type.String(), {
        description: "The `SHA256` hash of email's attachment and all MIME parts.",
      }),
    ),
    date: Type.Optional(
      Type.String({ description: 'The date of the event related to this email.' }),
    ),
    md5HashMessageBody: Type.Optional(
      Type.String({ description: 'The hash of the message body text.' }),
    ),
    md5HashSubject: Type.Optional(
      Type.String({
        description: "The MD5 Hash of email's subject (only available for reported emails).",
      }),
    ),
    messageBodySnippet: Type.Optional(
      Type.String({
        description: 'The snippet of the message body text (only available for reported emails).',
      }),
    ),
    messageId: Type.Optional(Type.String({ description: 'The message ID.' })),
    recipient: Type.Optional(Type.String({ description: 'The recipient of this email.' })),
    sentTime: Type.Optional(Type.String({ description: 'The sent time of the email.' })),
    subjectText: Type.Optional(
      Type.String({ description: 'The email subject text (only available for reported emails).' }),
    ),
  },
  { ref: 'GmailMessageInfo', description: 'Details of a message in phishing spike alert.' },
)

export type GmailMessageInfo = Static<typeof GmailMessageInfoSchema>

export const BadWhitelistSchema = Type.Object(
  {
    domainId: Type.Optional(DomainIdSchema),
    maliciousEntity: Type.Optional(MaliciousEntitySchema),
    messages: Type.Optional(
      Type.Array(GmailMessageInfoSchema, {
        description: 'The list of messages contained by this alert.',
      }),
    ),
    sourceIp: Type.Optional(
      Type.String({
        description: 'The source IP address of the malicious email, for example, `127.0.0.1`.',
      }),
    ),
  },
  {
    ref: 'BadWhitelist',
    description:
      'Alert for setting the domain or IP that malicious email comes from as whitelisted domain or IP in Gmail advanced settings.',
  },
)

export type BadWhitelist = Static<typeof BadWhitelistSchema>

export const BatchDeleteAlertsRequestSchema = Type.Object(
  {
    alertId: Type.Optional(
      Type.Array(Type.String(), { description: 'Required. The list of alert IDs to delete.' }),
    ),
    customerId: Type.Optional(
      Type.String({
        description:
          'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
      }),
    ),
  },
  { ref: 'BatchDeleteAlertsRequest', description: 'A request to perform batch delete on alerts.' },
)

export type BatchDeleteAlertsRequest = Static<typeof BatchDeleteAlertsRequestSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const BatchDeleteAlertsResponseSchema = Type.Object(
  {
    failedAlertStatus: Type.Optional(
      Type.Record(Type.String(), StatusSchema, {
        description: 'The status details for each failed `alert_id`.',
      }),
    ),
    successAlertIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The successful list of alert IDs.' }),
    ),
  },
  {
    ref: 'BatchDeleteAlertsResponse',
    description: 'Response to batch delete operation on alerts.',
  },
)

export type BatchDeleteAlertsResponse = Static<typeof BatchDeleteAlertsResponseSchema>

export const BatchUndeleteAlertsRequestSchema = Type.Object(
  {
    alertId: Type.Optional(
      Type.Array(Type.String(), { description: 'Required. The list of alert IDs to undelete.' }),
    ),
    customerId: Type.Optional(
      Type.String({
        description:
          'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
      }),
    ),
  },
  {
    ref: 'BatchUndeleteAlertsRequest',
    description: 'A request to perform batch undelete on alerts.',
  },
)

export type BatchUndeleteAlertsRequest = Static<typeof BatchUndeleteAlertsRequestSchema>

export const BatchUndeleteAlertsResponseSchema = Type.Object(
  {
    failedAlertStatus: Type.Optional(
      Type.Record(Type.String(), StatusSchema, {
        description: 'The status details for each failed `alert_id`.',
      }),
    ),
    successAlertIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The successful list of alert IDs.' }),
    ),
  },
  {
    ref: 'BatchUndeleteAlertsResponse',
    description: 'Response to batch undelete operation on alerts.',
  },
)

export type BatchUndeleteAlertsResponse = Static<typeof BatchUndeleteAlertsResponseSchema>

export const CloudPubsubTopicSchema = Type.Object(
  {
    payloadFormat: Type.Optional(
      Type.Union([Type.Literal('PAYLOAD_FORMAT_UNSPECIFIED'), Type.Literal('JSON')], {
        description:
          'Optional. The format of the payload that would be sent. If not specified the format will be JSON.',
      }),
    ),
    topicName: Type.Optional(
      Type.String({
        description:
          'The `name` field of a Cloud Pubsub [Topic] (https://cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#Topic).',
      }),
    ),
  },
  {
    ref: 'CloudPubsubTopic',
    description:
      'A reference to a Cloud Pubsub topic. To register for notifications, the owner of the topic must grant `alerts-api-push-notifications@system.gserviceaccount.com` the `projects.topics.publish` permission.',
  },
)

export type CloudPubsubTopic = Static<typeof CloudPubsubTopicSchema>

export const DeviceCompromisedSecurityDetailSchema = Type.Object(
  {
    deviceCompromisedState: Type.Optional(
      Type.String({
        description:
          'The device compromised state. Possible values are "`Compromised`" or "`Not Compromised`".',
      }),
    ),
    deviceId: Type.Optional(Type.String({ description: 'Required. The device ID.' })),
    deviceModel: Type.Optional(Type.String({ description: 'The model of the device.' })),
    deviceType: Type.Optional(Type.String({ description: 'The type of the device.' })),
    iosVendorId: Type.Optional(Type.String({ description: 'Required for iOS, empty for others.' })),
    resourceId: Type.Optional(Type.String({ description: 'The device resource ID.' })),
    serialNumber: Type.Optional(Type.String({ description: 'The serial number of the device.' })),
  },
  {
    ref: 'DeviceCompromisedSecurityDetail',
    description: 'Detailed information of a single MDM device compromised event.',
  },
)

export type DeviceCompromisedSecurityDetail = Static<typeof DeviceCompromisedSecurityDetailSchema>

export const DeviceCompromisedSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'The email of the user this alert was created for.' }),
    ),
    events: Type.Optional(
      Type.Array(DeviceCompromisedSecurityDetailSchema, {
        description: 'Required. The list of security events.',
      }),
    ),
  },
  {
    ref: 'DeviceCompromised',
    description: 'A mobile device compromised alert. Derived from audit logs.',
  },
)

export type DeviceCompromised = Static<typeof DeviceCompromisedSchema>

export const PredefinedDetectorInfoSchema = Type.Object(
  {
    detectorName: Type.Optional(
      Type.String({ description: 'Name that uniquely identifies the detector.' }),
    ),
  },
  { ref: 'PredefinedDetectorInfo', description: 'Detector provided by Google.' },
)

export type PredefinedDetectorInfo = Static<typeof PredefinedDetectorInfoSchema>

export const UserDefinedDetectorInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Display name of the detector.' })),
    resourceName: Type.Optional(
      Type.String({ description: 'Resource name that uniquely identifies the detector.' }),
    ),
  },
  { ref: 'UserDefinedDetectorInfo', description: 'Detector defined by administrators.' },
)

export type UserDefinedDetectorInfo = Static<typeof UserDefinedDetectorInfoSchema>

export const MatchInfoSchema = Type.Object(
  {
    predefinedDetector: Type.Optional(PredefinedDetectorInfoSchema),
    userDefinedDetector: Type.Optional(UserDefinedDetectorInfoSchema),
  },
  {
    ref: 'MatchInfo',
    description: 'Proto that contains match information from the condition part of the rule.',
  },
)

export type MatchInfo = Static<typeof MatchInfoSchema>

export const ResourceInfoSchema = Type.Object(
  {
    documentId: Type.Optional(Type.String({ description: 'Drive file ID.' })),
    resourceTitle: Type.Optional(
      Type.String({
        description: 'Title of the resource, for example email subject, or document title.',
      }),
    ),
  },
  { ref: 'ResourceInfo', description: 'Proto that contains resource information.' },
)

export type ResourceInfo = Static<typeof ResourceInfoSchema>

export const RuleInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'User provided name of the rule.' })),
    resourceName: Type.Optional(
      Type.String({ description: 'Resource name that uniquely identifies the rule.' }),
    ),
  },
  { ref: 'RuleInfo', description: 'Proto that contains rule information.' },
)

export type RuleInfo = Static<typeof RuleInfoSchema>

export const RuleViolationInfoSchema = Type.Object(
  {
    dataSource: Type.Optional(
      Type.Union([Type.Literal('DATA_SOURCE_UNSPECIFIED'), Type.Literal('DRIVE')], {
        description: 'Source of the data.',
      }),
    ),
    matchInfo: Type.Optional(
      Type.Array(MatchInfoSchema, {
        description: 'List of matches that were found in the resource content.',
      }),
    ),
    recipients: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Resource recipients. For Drive, they are grantees that the Drive file was shared with at the time of rule triggering. Valid values include user emails, group emails, domains, or 'anyone' if the file was publicly accessible. If the file was private the recipients list will be empty. For Gmail, they are emails of the users or groups that the Gmail message was sent to.",
      }),
    ),
    resourceInfo: Type.Optional(ResourceInfoSchema),
    ruleInfo: Type.Optional(RuleInfoSchema),
    suppressedActionTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ACTION_TYPE_UNSPECIFIED'),
          Type.Literal('DRIVE_BLOCK_EXTERNAL_SHARING'),
          Type.Literal('DRIVE_WARN_ON_EXTERNAL_SHARING'),
          Type.Literal('DELETE_WEBPROTECT_EVIDENCE'),
          Type.Literal('ALERT'),
          Type.Literal('RULE_ACTIVATE'),
          Type.Literal('RULE_DEACTIVATE'),
        ]),
        { description: 'Actions suppressed due to other actions with higher priority.' },
      ),
    ),
    trigger: Type.Optional(
      Type.Union([Type.Literal('TRIGGER_UNSPECIFIED'), Type.Literal('DRIVE_SHARE')], {
        description: 'Trigger of the rule.',
      }),
    ),
    triggeredActionInfo: Type.Optional(
      Type.Array(ActionInfoSchema, { description: 'Metadata related to the triggered actions.' }),
    ),
    triggeredActionTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ACTION_TYPE_UNSPECIFIED'),
          Type.Literal('DRIVE_BLOCK_EXTERNAL_SHARING'),
          Type.Literal('DRIVE_WARN_ON_EXTERNAL_SHARING'),
          Type.Literal('DELETE_WEBPROTECT_EVIDENCE'),
          Type.Literal('ALERT'),
          Type.Literal('RULE_ACTIVATE'),
          Type.Literal('RULE_DEACTIVATE'),
        ]),
        { description: 'Actions applied as a consequence of the rule being triggered.' },
      ),
    ),
    triggeringUserEmail: Type.Optional(
      Type.String({
        description:
          'Email of the user who caused the violation. Value could be empty if not applicable, for example, a violation found by drive continuous scan.',
      }),
    ),
  },
  {
    ref: 'RuleViolationInfo',
    description:
      'Common alert information about violated rules that are configured by Google Workspace administrators.',
  },
)

export type RuleViolationInfo = Static<typeof RuleViolationInfoSchema>

export const DlpRuleViolationSchema = Type.Object(
  { ruleViolationInfo: Type.Optional(RuleViolationInfoSchema) },
  {
    ref: 'DlpRuleViolation',
    description: 'Alerts that get triggered on violations of Data Loss Prevention (DLP) rules.',
  },
)

export type DlpRuleViolation = Static<typeof DlpRuleViolationSchema>

export const DomainWideTakeoutInitiatedSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'The email of the admin who initiated the takeout.' }),
    ),
    takeoutRequestId: Type.Optional(Type.String({ description: 'The takeout request ID.' })),
  },
  {
    ref: 'DomainWideTakeoutInitiated',
    description:
      'A takeout operation for the entire domain was initiated by an admin. Derived from audit logs.',
  },
)

export type DomainWideTakeoutInitiated = Static<typeof DomainWideTakeoutInitiatedSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GoogleOperationsSchema = Type.Object(
  {
    affectedUserEmails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of emails which correspond to the users directly affected by the incident.',
      }),
    ),
    attachmentData: Type.Optional(AttachmentSchema),
    description: Type.Optional(
      Type.String({ description: 'A detailed, freeform incident description.' }),
    ),
    domain: Type.Optional(
      Type.String({ description: 'Customer domain for email template personalization.' }),
    ),
    header: Type.Optional(
      Type.String({
        description:
          'A header to display above the incident message. Typically used to attach a localized notice on the timeline for followup comms translations.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'A one-line incident description.' })),
  },
  {
    ref: 'GoogleOperations',
    description: 'An incident reported by Google Operations for a Google Workspace application.',
  },
)

export type GoogleOperations = Static<typeof GoogleOperationsSchema>

export const ListAlertFeedbackResponseSchema = Type.Object(
  {
    feedback: Type.Optional(
      Type.Array(AlertFeedbackSchema, {
        description:
          'The list of alert feedback. Feedback entries for each alert are ordered by creation time descending.',
      }),
    ),
  },
  {
    ref: 'ListAlertFeedbackResponse',
    description: 'Response message for an alert feedback listing request.',
  },
)

export type ListAlertFeedbackResponse = Static<typeof ListAlertFeedbackResponseSchema>

export const ListAlertsResponseSchema = Type.Object(
  {
    alerts: Type.Optional(Type.Array(AlertSchema, { description: 'The list of alerts.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token for the next page. If not empty, indicates that there may be more alerts that match the listing request; this value can be used in a subsequent ListAlertsRequest to get alerts continuing from last result of the current list call.',
      }),
    ),
  },
  { ref: 'ListAlertsResponse', description: 'Response message for an alert listing request.' },
)

export type ListAlertsResponse = Static<typeof ListAlertsResponseSchema>

export const MailPhishingSchema = Type.Object(
  {
    domainId: Type.Optional(DomainIdSchema),
    isInternal: Type.Optional(
      Type.Boolean({
        description: 'If `true`, the email originated from within the organization.',
      }),
    ),
    maliciousEntity: Type.Optional(MaliciousEntitySchema),
    messages: Type.Optional(
      Type.Array(GmailMessageInfoSchema, {
        description: 'The list of messages contained by this alert.',
      }),
    ),
    systemActionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SYSTEM_ACTION_TYPE_UNSPECIFIED'),
          Type.Literal('NO_OPERATION'),
          Type.Literal('REMOVED_FROM_INBOX'),
        ],
        { description: 'System actions on the messages.' },
      ),
    ),
  },
  {
    ref: 'MailPhishing',
    description:
      'Proto for all phishing alerts with common payload. Supported types are any of the following: * User reported phishing * User reported spam spike * Suspicious message reported * Phishing reclassification * Malware reclassification * Gmail potential employee spoofing',
  },
)

export type MailPhishing = Static<typeof MailPhishingSchema>

export const MandatoryServiceAnnouncementSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Detailed, freeform text describing the announcement' }),
    ),
    title: Type.Optional(Type.String({ description: 'One line summary of the announcement' })),
  },
  {
    ref: 'MandatoryServiceAnnouncement',
    description:
      'Alert Created by the MSA team for communications necessary for continued use of Google Workspace Products.',
  },
)

export type MandatoryServiceAnnouncement = Static<typeof MandatoryServiceAnnouncementSchema>

export const NotificationSchema = Type.Object(
  { cloudPubsubTopic: Type.Optional(CloudPubsubTopicSchema) },
  {
    ref: 'Notification',
    description:
      'Settings for callback notifications. For more details see [Google Workspace Alert Notification](https://developers.google.com/admin-sdk/alertcenter/guides/notifications).',
  },
)

export type Notification = Static<typeof NotificationSchema>

export const PhishingSpikeSchema = Type.Object(
  {
    domainId: Type.Optional(DomainIdSchema),
    isInternal: Type.Optional(
      Type.Boolean({
        description: 'If `true`, the email originated from within the organization.',
      }),
    ),
    maliciousEntity: Type.Optional(MaliciousEntitySchema),
    messages: Type.Optional(
      Type.Array(GmailMessageInfoSchema, {
        description: 'The list of messages contained by this alert.',
      }),
    ),
  },
  {
    ref: 'PhishingSpike',
    description:
      'Alert for a spike in user reported phishing. *Warning*: This type has been deprecated. Use [MailPhishing](/admin-sdk/alertcenter/reference/rest/v1beta1/MailPhishing) instead.',
  },
)

export type PhishingSpike = Static<typeof PhishingSpikeSchema>

export const PrimaryAdminChangedEventSchema = Type.Object(
  {
    domain: Type.Optional(Type.String({ description: 'domain in which actioned occurred' })),
    previousAdminEmail: Type.Optional(
      Type.String({ description: 'Email of person who was the primary admin before the action' }),
    ),
    updatedAdminEmail: Type.Optional(
      Type.String({ description: 'Email of person who is the primary admin after the action' }),
    ),
  },
  {
    ref: 'PrimaryAdminChangedEvent',
    description:
      "Event occurred when primary admin changed in customer's account. The event are being received from insight forwarder",
  },
)

export type PrimaryAdminChangedEvent = Static<typeof PrimaryAdminChangedEventSchema>

export const ReportingRuleSchema = Type.Object(
  {
    alertDetails: Type.Optional(
      Type.String({
        description: 'Any other associated alert details, for example, AlertConfiguration.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Rule name' })),
    query: Type.Optional(
      Type.String({
        description:
          'Alert Rule query Sample Query query { condition { filter { expected_application_id: 777491262838 expected_event_name: "indexable_content_change" filter_op: IN } } conjunction_operator: OR }',
      }),
    ),
  },
  { ref: 'ReportingRule', description: 'Alerts from Reporting Rules configured by Admin.' },
)

export type ReportingRule = Static<typeof ReportingRuleSchema>

export const SSOProfileCreatedEventSchema = Type.Object(
  {
    inboundSsoProfileName: Type.Optional(
      Type.String({ description: 'sso profile name which got created' }),
    ),
  },
  {
    ref: 'SSOProfileCreatedEvent',
    description:
      "Event occurred when SSO Profile created in customer's account. The event are being received from insight forwarder",
  },
)

export type SSOProfileCreatedEvent = Static<typeof SSOProfileCreatedEventSchema>

export const SSOProfileDeletedEventSchema = Type.Object(
  {
    inboundSsoProfileName: Type.Optional(
      Type.String({ description: 'sso profile name which got deleted' }),
    ),
  },
  {
    ref: 'SSOProfileDeletedEvent',
    description:
      "Event occurred when SSO Profile deleted in customer's account. The event are being received from insight forwarder",
  },
)

export type SSOProfileDeletedEvent = Static<typeof SSOProfileDeletedEventSchema>

export const SSOProfileUpdatedEventSchema = Type.Object(
  {
    inboundSsoProfileChanges: Type.Optional(
      Type.String({ description: 'changes made to sso profile' }),
    ),
    inboundSsoProfileName: Type.Optional(
      Type.String({ description: 'sso profile name which got updated' }),
    ),
  },
  {
    ref: 'SSOProfileUpdatedEvent',
    description:
      "Event occurred when SSO Profile updated in customer's account. The event are being received from insight forwarder",
  },
)

export type SSOProfileUpdatedEvent = Static<typeof SSOProfileUpdatedEventSchema>

export const SuperAdminPasswordResetEventSchema = Type.Object(
  {
    userEmail: Type.Optional(
      Type.String({ description: 'email of person whose password was reset' }),
    ),
  },
  {
    ref: 'SuperAdminPasswordResetEvent',
    description:
      "Event occurred when password was reset for super admin in customer's account. The event are being received from insight forwarder",
  },
)

export type SuperAdminPasswordResetEvent = Static<typeof SuperAdminPasswordResetEventSchema>

export const SensitiveAdminActionSchema = Type.Object(
  {
    actorEmail: Type.Optional(
      Type.String({ description: 'Email of person who performed the action' }),
    ),
    eventTime: Type.Optional(Type.String({ description: 'The time at which event occurred' })),
    primaryAdminChangedEvent: Type.Optional(PrimaryAdminChangedEventSchema),
    ssoProfileCreatedEvent: Type.Optional(SSOProfileCreatedEventSchema),
    ssoProfileDeletedEvent: Type.Optional(SSOProfileDeletedEventSchema),
    ssoProfileUpdatedEvent: Type.Optional(SSOProfileUpdatedEventSchema),
    superAdminPasswordResetEvent: Type.Optional(SuperAdminPasswordResetEventSchema),
  },
  {
    ref: 'SensitiveAdminAction',
    description: 'Alert that is triggered when Sensitive Admin Action occur in customer account.',
  },
)

export type SensitiveAdminAction = Static<typeof SensitiveAdminActionSchema>

export const SettingsSchema = Type.Object(
  {
    notifications: Type.Optional(
      Type.Array(NotificationSchema, { description: 'The list of notifications.' }),
    ),
  },
  { ref: 'Settings', description: 'Customer-level settings.' },
)

export type Settings = Static<typeof SettingsSchema>

export const StateSponsoredAttackSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'The email of the user this incident was created for.' }),
    ),
  },
  {
    ref: 'StateSponsoredAttack',
    description: 'A state-sponsored attack alert. Derived from audit logs.',
  },
)

export type StateSponsoredAttack = Static<typeof StateSponsoredAttackSchema>

export const SuspiciousActivitySecurityDetailSchema = Type.Object(
  {
    deviceId: Type.Optional(Type.String({ description: 'Required. The device ID.' })),
    deviceModel: Type.Optional(Type.String({ description: 'The model of the device.' })),
    deviceProperty: Type.Optional(
      Type.String({ description: 'The device property which was changed.' }),
    ),
    deviceType: Type.Optional(Type.String({ description: 'The type of the device.' })),
    iosVendorId: Type.Optional(Type.String({ description: 'Required for iOS, empty for others.' })),
    newValue: Type.Optional(
      Type.String({ description: 'The new value of the device property after the change.' }),
    ),
    oldValue: Type.Optional(
      Type.String({ description: 'The old value of the device property before the change.' }),
    ),
    resourceId: Type.Optional(Type.String({ description: 'The device resource ID.' })),
    serialNumber: Type.Optional(Type.String({ description: 'The serial number of the device.' })),
  },
  {
    ref: 'SuspiciousActivitySecurityDetail',
    description: 'Detailed information of a single MDM suspicious activity event.',
  },
)

export type SuspiciousActivitySecurityDetail = Static<typeof SuspiciousActivitySecurityDetailSchema>

export const SuspiciousActivitySchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'The email of the user this alert was created for.' }),
    ),
    events: Type.Optional(
      Type.Array(SuspiciousActivitySecurityDetailSchema, {
        description: 'Required. The list of security events.',
      }),
    ),
  },
  {
    ref: 'SuspiciousActivity',
    description: 'A mobile suspicious activity alert. Derived from audit logs.',
  },
)

export type SuspiciousActivity = Static<typeof SuspiciousActivitySchema>

export const TransferErrorSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: "User's email address. This may be unavailable if the entity was deleted.",
      }),
    ),
    entityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER_ENTITY_TYPE_UNSPECIFIED'),
          Type.Literal('TRANSFER_AUTO_ATTENDANT'),
          Type.Literal('TRANSFER_RING_GROUP'),
          Type.Literal('TRANSFER_USER'),
        ],
        {
          description:
            'Type of entity being transferred to. For ring group members, this should always be USER.',
        },
      ),
    ),
    id: Type.Optional(
      Type.String({ description: 'Ring group or auto attendant ID. Not set for users.' }),
    ),
    invalidReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER_INVALID_REASON_UNSPECIFIED'),
          Type.Literal('TRANSFER_TARGET_DELETED'),
          Type.Literal('UNLICENSED'),
          Type.Literal('SUSPENDED'),
          Type.Literal('NO_PHONE_NUMBER'),
        ],
        { description: 'Reason for the error.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "User's full name, or the ring group / auto attendant name. This may be unavailable if the entity was deleted.",
      }),
    ),
  },
  { ref: 'TransferError', description: 'Details for an invalid transfer or forward.' },
)

export type TransferError = Static<typeof TransferErrorSchema>

export const TransferMisconfigurationSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(TransferErrorSchema, {
        description: 'Details for each invalid transfer or forward.',
      }),
    ),
  },
  {
    ref: 'TransferMisconfiguration',
    description: 'Error related to transferring or forwarding a phone call.',
  },
)

export type TransferMisconfiguration = Static<typeof TransferMisconfigurationSchema>

export const UndeleteAlertRequestSchema = Type.Object(
  {
    customerId: Type.Optional(
      Type.String({
        description:
          'Optional. The unique identifier of the Google Workspace account of the customer the alert is associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
      }),
    ),
  },
  {
    ref: 'UndeleteAlertRequest',
    description: 'A request to undelete a specific alert that was marked for deletion.',
  },
)

export type UndeleteAlertRequest = Static<typeof UndeleteAlertRequestSchema>

export const UserChangesSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Rule name' })) },
  {
    ref: 'UserChanges',
    description:
      'Alerts from UserChanges bucket Rules for predefined rules which contain the below rules. Suspended user made active New user Added User suspended (by admin) User granted admin privileges User admin privileges revoked User deleted Users password changed',
  },
)

export type UserChanges = Static<typeof UserChangesSchema>

export const VoicemailRecipientErrorSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'Email address of the invalid recipient. This may be unavailable if the recipient was deleted.',
      }),
    ),
    invalidReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('EMAIL_INVALID_REASON_UNSPECIFIED'),
          Type.Literal('OUT_OF_QUOTA'),
          Type.Literal('RECIPIENT_DELETED'),
        ],
        { description: 'Reason for the error.' },
      ),
    ),
  },
  { ref: 'VoicemailRecipientError', description: 'Issue(s) with a voicemail recipient.' },
)

export type VoicemailRecipientError = Static<typeof VoicemailRecipientErrorSchema>

export const VoicemailMisconfigurationSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(VoicemailRecipientErrorSchema, {
        description: 'Issue(s) with voicemail recipients.',
      }),
    ),
  },
  { ref: 'VoicemailMisconfiguration', description: 'Issue(s) with sending to voicemail.' },
)

export type VoicemailMisconfiguration = Static<typeof VoicemailMisconfigurationSchema>

export const VoiceMisconfigurationSchema = Type.Object(
  {
    entityName: Type.Optional(
      Type.String({ description: 'Name of the entity whose configuration is now invalid.' }),
    ),
    entityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_TYPE_UNSPECIFIED'),
          Type.Literal('AUTO_ATTENDANT'),
          Type.Literal('RING_GROUP'),
        ],
        { description: 'Type of the entity whose configuration is now invalid.' },
      ),
    ),
    fixUri: Type.Optional(
      Type.String({ description: 'Link that the admin can follow to fix the issue.' }),
    ),
    membersMisconfiguration: Type.Optional(TransferMisconfigurationSchema),
    transferMisconfiguration: Type.Optional(TransferMisconfigurationSchema),
    voicemailMisconfiguration: Type.Optional(VoicemailMisconfigurationSchema),
  },
  {
    ref: 'VoiceMisconfiguration',
    description:
      'An alert triggered when Google Voice configuration becomes invalid, generally due to an external entity being modified or deleted.',
  },
)

export type VoiceMisconfiguration = Static<typeof VoiceMisconfigurationSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
