import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const TrustSchema = type({
  'createTime?': type('string').describe('Output only. The time the instance was created.'),
  'lastKnownTrustConnectedHeartbeatTime?': type('string').describe(
    'Output only. The last heartbeat time when the trust was known to be connected.',
  ),
  'selectiveAuthentication?': type('boolean').describe(
    'The trust authentication type which decides whether the trusted side has forest/domain wide access or selective access to approved set of resources.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'UPDATING' | 'DELETING' | 'CONNECTED' | 'DISCONNECTED'",
  ).describe('Output only. The current state of this trust.'),
  'stateDescription?': type('string').describe(
    'Output only. Additional information about the current state of this trust, if available.',
  ),
  'targetDnsIpAddresses?': type('string[]').describe(
    'The target dns server ip addresses which can resolve the remote domain involved in trust.',
  ),
  'targetDomainName?': type('string').describe(
    'The fully qualified target domain name which will be in trust with current domain.',
  ),
  'trustDirection?': type(
    "'TRUST_DIRECTION_UNSPECIFIED' | 'INBOUND' | 'OUTBOUND' | 'BIDIRECTIONAL'",
  ).describe('The trust direction decides the current domain is trusted, trusting or both.'),
  'trustHandshakeSecret?': type('string').describe(
    'Input only, and will not be stored. The trust secret used for handshake with target domain.',
  ),
  'trustType?': type("'TRUST_TYPE_UNSPECIFIED' | 'FOREST' | 'EXTERNAL'").describe(
    'The type of trust represented by the trust resource.',
  ),
  'updateTime?': type('string').describe('Output only. Last update time.'),
}).describe(
  'Represents a relationship between two domains which makes it possible for users in one domain to be authenticated by a dc in another domain. Refer https://docs.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc731335(v%3dws.10) If the trust is being changed, it will be placed into the UPDATING state, which indicates that the resource is being reconciled. At this point, Get will reflect an intermediate state.',
)

export type Trust = typeof TrustSchema.infer

export const AttachTrustRequestSchema = type({
  'trust?': TrustSchema.describe('The domain trust resource.'),
})

export type AttachTrustRequest = typeof AttachTrustRequestSchema.infer

export const BackupSchema = type({
  'createTime?': type('string').describe('Output only. The time the backups was created.'),
  'description?': type('string').describe('Optional. A short description of the backup.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. Resource labels to represent user provided metadata.',
  ),
  'name?': type('string').describe(
    'Output only. The unique name of the Backup in the form of projects/{project_id}/locations/global/domains/{domain_name}/backups/{name}',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'FAILED' | 'DELETING'").describe(
    'Output only. The current state of the backup.',
  ),
  'statusMessage?': type('string').describe(
    'Output only. Additional information about the current status of this backup, if available.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'ON_DEMAND' | 'SCHEDULED' | 'SCHEMA_EXTENSION'").describe(
    'Output only. Indicates whether it’s an on-demand backup or scheduled.',
  ),
  'updateTime?': type('string').describe('Output only. Last update time.'),
}).describe('Represents a Managed Microsoft Identities backup.')

export type Backup = typeof BackupSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type Binding = typeof BindingSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const CertificateSchema = scope({
  CertificateSchema: [
    {
      'expireTime?': ['string', '@', 'The certificate expire time.'],
      'issuingCertificate?': ['CertificateSchema', '@', 'The issuer of this certificate.'],
      'subject?': ['string', '@', 'The certificate subject.'],
      'subjectAlternativeName?': ['string[]', '@', 'The additional hostnames for the domain.'],
      'thumbprint?': [
        'string',
        '@',
        'The certificate thumbprint which uniquely identifies the certificate.',
      ],
    },
    '@',
    'Certificate used to configure LDAPS.',
  ],
}).export().CertificateSchema

export type Certificate = typeof CertificateSchema.infer

export const CheckMigrationPermissionRequestSchema = type({}).describe(
  'CheckMigrationPermissionRequest is the request message for CheckMigrationPermission method.',
)

export type CheckMigrationPermissionRequest = typeof CheckMigrationPermissionRequestSchema.infer

export const OnPremDomainSIDDetailsSchema = type({
  'name?': type('string').describe('FQDN of the on-prem domain being migrated.'),
  'sidFilteringState?': type("'SID_FILTERING_STATE_UNSPECIFIED' | 'ENABLED' | 'DISABLED'").describe(
    'Current SID filtering state.',
  ),
}).describe(
  'OnPremDomainDetails is the message which contains details of on-prem domain which is trusted and needs to be migrated.',
)

export type OnPremDomainSIDDetails = typeof OnPremDomainSIDDetailsSchema.infer

export const CheckMigrationPermissionResponseSchema = type({
  'onpremDomains?': type(OnPremDomainSIDDetailsSchema)
    .array()
    .describe('The state of SID filtering of all the domains which has trust established.'),
  'state?': type("'STATE_UNSPECIFIED' | 'DISABLED' | 'ENABLED' | 'NEEDS_MAINTENANCE'").describe(
    'The state of DomainMigration.',
  ),
}).describe(
  'CheckMigrationPermissionResponse is the response message for CheckMigrationPermission method.',
)

export type CheckMigrationPermissionResponse = typeof CheckMigrationPermissionResponseSchema.infer

export const TimeOfDaySchema = type({
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minutes of hour of day. Must be from 0 to 59.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
  ),
}).describe(
  'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
)

export type TimeOfDay = typeof TimeOfDaySchema.infer

export const DailyCycleSchema = type({
  'duration?': type('string').describe(
    'Output only. Duration of the time window, set by service producer.',
  ),
  'startTime?': TimeOfDaySchema.describe('Time within the day to start the operations.'),
}).describe('Time window specified for daily operations.')

export type DailyCycle = typeof DailyCycleSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const DenyMaintenancePeriodSchema = type({
  'endDate?': DateSchema.describe(
    'Deny period end date. This can be: * A full date, with non-zero year, month and day values. * A month and day value, with a zero year. Allows recurring deny periods each year. Date matching this period will have to be before the end.',
  ),
  'startDate?': DateSchema.describe(
    'Deny period start date. This can be: * A full date, with non-zero year, month and day values. * A month and day value, with a zero year. Allows recurring deny periods each year. Date matching this period will have to be the same or after the start.',
  ),
  'time?': TimeOfDaySchema.describe(
    'Time in UTC when the Blackout period starts on start_date and ends on end_date. This can be: * Full time. * All zeros for 00:00:00 UTC',
  ),
}).describe(
  'DenyMaintenancePeriod definition. Maintenance is forbidden within the deny period. The start_date must be less than the end_date.',
)

export type DenyMaintenancePeriod = typeof DenyMaintenancePeriodSchema.infer

export const DetachTrustRequestSchema = type({
  'trust?': TrustSchema.describe('The domain trust resource to removed.'),
})

export type DetachTrustRequest = typeof DetachTrustRequestSchema.infer

export const DisableMigrationRequestSchema = type({}).describe(
  'DisableMigrationRequest is the request message for DisableMigration method.',
)

export type DisableMigrationRequest = typeof DisableMigrationRequestSchema.infer

export const DomainSchema = type({
  'auditLogsEnabled?': type('boolean').describe(
    'Optional. Configuration for audit logs. True if audit logs are enabled, else false. Default is audit logs disabled.',
  ),
  'authorizedNetworks?': type('string[]').describe(
    'Optional. The full names of the Google Compute Engine [networks](/compute/docs/networks-and-firewalls#networks) to which the instance is connected. Network can be added using UpdateDomain later. Domain is only available on network part of authorized_networks. Caller needs to make sure that CIDR subnets do not overlap between networks, else domain creation will fail.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time the instance was created. Synthetic field is populated automatically by CCFE. go/ccfe-synthetic-field-user-guide',
  ),
  'fqdn?': type('string').describe(
    'Output only. Fully-qualified domain name of the exposed domain used by clients to connect to the service. Similar to what would be chosen for an Active Directory that is set up on an internal network.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. Resource labels to represent user provided metadata',
  ),
  'locations?': type('string[]').describe(
    'Required. Locations where domain needs to be provisioned. regions e.g. us-west1 or us-east4 Service supports up to 4 locations at once. Each location will use a /26 block.',
  ),
  'managedIdentitiesAdminName?': type('string').describe(
    'Optional. Name of customer-visible admin used to perform Active Directory operations. If not specified `setupadmin` would be used.',
  ),
  'name?': type('string').describe(
    'Output only. Unique name of the domain in this scope including projects and location using the form: `projects/{project_id}/locations/global/domains/{domain_name}`.',
  ),
  'reservedIpRange?': type('string').describe(
    'Required. The CIDR range of internal addresses that are reserved for this domain. Reserved networks must be /24 or larger. Ranges must be unique and non-overlapping with existing subnets in [Domain].[authorized_networks].',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'UPDATING' | 'DELETING' | 'REPAIRING' | 'PERFORMING_MAINTENANCE' | 'DOWN'",
  ).describe('Output only. The current state of this domain.'),
  'statusMessage?': type('string').describe(
    'Output only. Additional information about the current status of this domain, if available.',
  ),
  'trusts?': type(TrustSchema)
    .array()
    .describe('Output only. The current trusts associated with the domain.'),
  'updateTime?': type('string').describe(
    'Output only. Last update time. Synthetic field is populated automatically by CCFE.',
  ),
}).describe(
  'If the domain is being changed, it will be placed into the UPDATING state, which indicates that the resource is being reconciled. At this point, Get will reflect an intermediate state.',
)

export type Domain = typeof DomainSchema.infer

export const DomainJoinMachineRequestSchema = type({
  'force?': type('boolean').describe(
    'Optional. force if True, forces domain join even if the computer account already exists.',
  ),
  'ouName?': type('string').describe('Optional. OU name where the VM needs to be domain joined'),
  'vmIdToken?': type('string').describe(
    'Required. Full instance id token of compute engine VM to verify instance identity. More about this: https://cloud.google.com/compute/docs/instances/verifying-instance-identity#request_signature',
  ),
}).describe('DomainJoinMachineRequest is the request message for DomainJoinMachine method')

export type DomainJoinMachineRequest = typeof DomainJoinMachineRequestSchema.infer

export const DomainJoinMachineResponseSchema = type({
  'domainJoinBlob?': type('string').describe('Offline domain join blob as the response'),
}).describe('DomainJoinMachineResponse is the response message for DomainJoinMachine method')

export type DomainJoinMachineResponse = typeof DomainJoinMachineResponseSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const OnPremDomainDetailsSchema = type({
  'disableSidFiltering?': type('boolean').describe('Optional. Option to disable SID filtering.'),
  'domainName?': type('string').describe('Required. FQDN of the on-prem domain being migrated.'),
}).describe(
  'OnPremDomainDetails is the message which contains details of on-prem domain which is trusted and needs to be migrated.',
)

export type OnPremDomainDetails = typeof OnPremDomainDetailsSchema.infer

export const EnableMigrationRequestSchema = type({
  'migratingDomains?': type(OnPremDomainDetailsSchema)
    .array()
    .describe('Required. List of the on-prem domains to be migrated.'),
}).describe('EnableMigrationRequest is the request message for EnableMigration method.')

export type EnableMigrationRequest = typeof EnableMigrationRequestSchema.infer

export const ExtendSchemaRequestSchema = type({
  'description?': type('string').describe('Required. Description for Schema Change.'),
  'fileContents?': type('string').describe('File uploaded as a byte stream input.'),
  'gcsPath?': type('string').describe(
    'File stored in Cloud Storage bucket and represented in the form projects/{project_id}/buckets/{bucket_name}/objects/{object_name} File should be in the same project as the domain.',
  ),
}).describe('ExtendSchemaRequest is the request message for ExtendSchema method.')

export type ExtendSchemaRequest = typeof ExtendSchemaRequestSchema.infer

export const GoogleCloudManagedidentitiesV1OpMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type GoogleCloudManagedidentitiesV1OpMetadata =
  typeof GoogleCloudManagedidentitiesV1OpMetadataSchema.infer

export const GoogleCloudManagedidentitiesV1alpha1OpMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type GoogleCloudManagedidentitiesV1alpha1OpMetadata =
  typeof GoogleCloudManagedidentitiesV1alpha1OpMetadataSchema.infer

export const GoogleCloudManagedidentitiesV1beta1OpMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type GoogleCloudManagedidentitiesV1beta1OpMetadata =
  typeof GoogleCloudManagedidentitiesV1beta1OpMetadataSchema.infer

export const GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema = type({
  'canReschedule?': type('boolean').describe(
    'This field is deprecated, and will be always set to true since reschedule can happen multiple times now. This field should not be removed until all service producers remove this for their customers.',
  ),
  'endTime?': type('string').describe('The scheduled end time for the maintenance.'),
  'rolloutManagementPolicy?': type('string').describe(
    'The rollout management policy this maintenance schedule is associated with. When doing reschedule update request, the reschedule should be against this given policy.',
  ),
  'scheduleDeadlineTime?': type('string').describe(
    "schedule_deadline_time is the time deadline any schedule start time cannot go beyond, including reschedule. It's normally the initial schedule start time plus maintenance window length (1 day or 1 week). Maintenance cannot be scheduled to start beyond this deadline.",
  ),
  'startTime?': type('string').describe('The scheduled start time for the maintenance.'),
}).describe(
  'Maintenance schedule which is exposed to customer and potentially end user, indicating published upcoming future maintenance schedule',
)

export type GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSchedule =
  typeof GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema.infer

export const ScheduleSchema = type({
  'day?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('Allows to define schedule that runs specified day of the week.'),
  'duration?': type('string').describe(
    'Output only. Duration of the time window, set by service producer.',
  ),
  'startTime?': TimeOfDaySchema.describe('Time within the window to start the operations.'),
}).describe('Configure the schedule.')

export type Schedule = typeof ScheduleSchema.infer

export const WeeklyCycleSchema = type({
  'schedule?': type(ScheduleSchema)
    .array()
    .describe('User can specify multiple windows in a week. Minimum of 1 window.'),
}).describe('Time window specified for weekly operations.')

export type WeeklyCycle = typeof WeeklyCycleSchema.infer

export const MaintenanceWindowSchema = type({
  'dailyCycle?': DailyCycleSchema.describe('Daily cycle.'),
  'weeklyCycle?': WeeklyCycleSchema.describe('Weekly cycle.'),
}).describe('MaintenanceWindow definition.')

export type MaintenanceWindow = typeof MaintenanceWindowSchema.infer

export const UpdatePolicySchema = type({
  'channel?': type(
    "'UPDATE_CHANNEL_UNSPECIFIED' | 'EARLIER' | 'LATER' | 'WEEK1' | 'WEEK2' | 'WEEK5'",
  ).describe('Optional. Relative scheduling channel applied to resource.'),
  'denyMaintenancePeriods?': type(DenyMaintenancePeriodSchema)
    .array()
    .describe(
      'Deny Maintenance Period that is applied to resource to indicate when maintenance is forbidden. User can specify zero or more non-overlapping deny periods. Maximum number of deny_maintenance_periods expected is one.',
    ),
  'window?': MaintenanceWindowSchema.describe(
    'Optional. Maintenance window that is applied to resources covered by this policy.',
  ),
}).describe('Maintenance policy applicable to instance updates.')

export type UpdatePolicy = typeof UpdatePolicySchema.infer

export const MaintenancePolicySchema = type({
  'createTime?': type('string').describe('Output only. The time when the resource was created.'),
  'description?': type('string').describe(
    'Optional. Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. Resource labels to represent user provided metadata. Each label is a key-value pair, where both the key and the value are arbitrary strings provided by the user.',
  ),
  'name?': type('string').describe(
    'Required. MaintenancePolicy name using the form: `projects/{project_id}/locations/{location_id}/maintenancePolicies/{maintenance_policy_id}` where {project_id} refers to a GCP consumer project ID, {location_id} refers to a GCP region/zone, {maintenance_policy_id} must be 1-63 characters long and match the regular expression `[a-z0-9]([-a-z0-9]*[a-z0-9])?`.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'READY' | 'DELETING'").describe(
    'Optional. The state of the policy.',
  ),
  'updatePolicy?': UpdatePolicySchema.describe('Maintenance policy applicable to instance update.'),
  'updateTime?': type('string').describe('Output only. The time when the resource was updated.'),
}).describe('LINT.IfChange Defines policies to service maintenance events.')

export type MaintenancePolicy = typeof MaintenancePolicySchema.infer

export const GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema = type({
  'exclude?': type('boolean').describe(
    'Optional. Exclude instance from maintenance. When true, rollout service will not attempt maintenance on the instance. Rollout service will include the instance in reported rollout progress as not attempted.',
  ),
  'isRollback?': type('boolean').describe(
    'Optional. If the update call is triggered from rollback, set the value as true.',
  ),
  'maintenancePolicies?': type({ '[string]': MaintenancePolicySchema }).describe(
    'Optional. The MaintenancePolicies that have been attached to the instance. The key must be of the type name of the oneof policy name defined in MaintenancePolicy, and the embedded policy must define the same policy type. For details, please refer to go/cloud-saas-mw-ug. Should not be set if maintenance_policy_names is set. If only the name is needed, then only populate MaintenancePolicy.name.',
  ),
}).describe(
  'Maintenance settings associated with instance. Allows service producers and end users to assign settings that controls maintenance on this instance.',
)

export type GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettings =
  typeof GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema.infer

export const GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema = type({
  'values?': type('string[]').describe(
    "Optional. Array of string values. e.g. instance's replica information.",
  ),
}).describe('Contains notification related data.')

export type GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameter =
  typeof GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema.infer

export const GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema = type({
  'resourceType?': type('string').describe(
    "Type of the resource. This can be either a GCP resource or a custom one (e.g. another cloud provider's VM). For GCP compute resources use singular form of the names listed in GCP compute API documentation (https://cloud.google.com/compute/docs/reference/rest/v1/), prefixed with 'compute-', for example: 'compute-instance', 'compute-disk', 'compute-autoscaler'.",
  ),
  'resourceUrl?': type('string').describe(
    'URL identifying the resource, e.g. "https://www.googleapis.com/compute/v1/projects/...)".',
  ),
}).describe('Describes provisioned dataplane resources.')

export type GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResource =
  typeof GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema.infer

export const GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema = type({
  'eligible?': type('boolean').describe('Whether an instance is eligible or ineligible.'),
  'reason?': type('string').describe(
    'User-defined reason for the current value of instance eligibility. Usually, this can be directly mapped to the internal state. An empty reason is allowed.',
  ),
}).describe(
  'SloEligibility is a tuple containing eligibility value: true if an instance is eligible for SLO calculation or false if it should be excluded from all SLO-related calculations along with a user-defined reason.',
)

export type GoogleCloudSaasacceleratorManagementProvidersV1SloEligibility =
  typeof GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema.infer

export const GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema = type({
  'eligibilities?': type({
    '[string]': GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema,
  }).describe(
    'An entry in the eligibilities map specifies an eligibility for a particular SLI for the given instance. The SLI key in the name must be a valid SLI name specified in the Eligibility Exporter binary flags otherwise an error will be emitted by Eligibility Exporter and the oncaller will be alerted. If an SLI has been defined in the binary flags but the eligibilities map does not contain it, the corresponding SLI time series will not be emitted by the Eligibility Exporter. This ensures a smooth rollout and compatibility between the data produced by different versions of the Eligibility Exporters. If eligibilities map contains a key for an SLI which has not been declared in the binary flags, there will be an error message emitted in the Eligibility Exporter log and the metric for the SLI in question will not be emitted.',
  ),
}).describe('PerSliSloEligibility is a mapping from an SLI name to eligibility.')

export type GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibility =
  typeof GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema.infer

export const GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema = type({
  'location?': type('string').describe(
    'The location of the node, if different from instance location.',
  ),
  'nodeId?': type('string').describe(
    'The id of the node. This should be equal to SaasInstanceNode.node_id.',
  ),
  'perSliEligibility?':
    GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema.describe(
      'If present, this will override eligibility for the node coming from instance or exclusions for specified SLIs.',
    ),
}).describe(
  'Node information for custom per-node SLO implementations. SSA does not support per-node SLO, but producers can populate per-node information in SloMetadata for custom precomputations. SSA Eligibility Exporter will emit per-node metric based on this information.',
)

export type GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadata =
  typeof GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema.infer

export const GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema = type({
  'nodes?': type(GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema)
    .array()
    .describe(
      'Optional. List of nodes. Some producers need to use per-node metadata to calculate SLO. This field allows such producers to publish per-node SLO meta data, which will be consumed by SSA Eligibility Exporter and published in the form of per node metric to Monarch.',
    ),
  'perSliEligibility?':
    GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema.describe(
      'Optional. Multiple per-instance SLI eligibilities which apply for individual SLIs.',
    ),
  'tier?': type('string').describe(
    'Name of the SLO tier the Instance belongs to. This name will be expected to match the tiers specified in the service SLO configuration. Field is mandatory and must not be empty.',
  ),
}).describe(
  'SloMetadata contains resources required for proper SLO classification of the instance.',
)

export type GoogleCloudSaasacceleratorManagementProvidersV1SloMetadata =
  typeof GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema.infer

export const GoogleCloudSaasacceleratorManagementProvidersV1InstanceSchema = type({
  'consumerDefinedName?': type('string').describe(
    'consumer_defined_name is the name of the instance set by the service consumers. Generally this is different from the `name` field which reperesents the system-assigned id of the instance which the service consumers do not recognize. This is a required field for tenants onboarding to Maintenance Window notifications (go/slm-rollout-maintenance-policies#prerequisites).',
  ),
  'createTime?': type('string').describe('Output only. Timestamp when the resource was created.'),
  'instanceType?': type('string').describe(
    "Optional. The instance_type of this instance of format: projects/{project_number}/locations/{location_id}/instanceTypes/{instance_type_id}. Instance Type represents a high-level tier or SKU of the service that this instance belong to. When enabled(eg: Maintenance Rollout), Rollout uses 'instance_type' along with 'software_versions' to determine whether instance needs an update or not.",
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. Resource labels to represent user provided metadata. Each label is a key-value pair, where both the key and the value are arbitrary strings provided by the user.',
  ),
  'maintenancePolicyNames?': type({ '[string]': 'string' }).describe(
    'Optional. The MaintenancePolicies that have been attached to the instance. The key must be of the type name of the oneof policy name defined in MaintenancePolicy, and the referenced policy must define the same policy type. For details, please refer to go/cloud-saas-mw-ug. Should not be set if maintenance_settings.maintenance_policies is set.',
  ),
  'maintenanceSchedules?': type({
    '[string]': GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema,
  }).describe(
    'The MaintenanceSchedule contains the scheduling information of published maintenance schedule with same key as software_versions.',
  ),
  'maintenanceSettings?':
    GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema.describe(
      'Optional. The MaintenanceSettings associated with instance.',
    ),
  'name?': type('string').describe(
    'Unique name of the resource. It uses the form: `projects/{project_number}/locations/{location_id}/instances/{instance_id}` Note: This name is passed, stored and logged across the rollout system. So use of consumer project_id or any other consumer PII in the name is strongly discouraged for wipeout (go/wipeout) compliance. See go/elysium/project_ids#storage-guidance for more details.',
  ),
  'notificationParameters?': type({
    '[string]': GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema,
  }).describe(
    'Optional. notification_parameter are information that service producers may like to include that is not relevant to Rollout. This parameter will only be passed to Gamma and Cloud Logging for notification/logging purpose.',
  ),
  'producerMetadata?': type({ '[string]': 'string' }).describe(
    'Output only. Custom string attributes used primarily to expose producer-specific information in monitoring dashboards. See go/get-instance-metadata.',
  ),
  'provisionedResources?': type(
    GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema,
  )
    .array()
    .describe(
      'Output only. The list of data plane resources provisioned for this instance, e.g. compute VMs. See go/get-instance-metadata.',
    ),
  'slmInstanceTemplate?': type('string').describe(
    "Link to the SLM instance template. Only populated when updating SLM instances via SSA's Actuation service adaptor. Service producers with custom control plane (e.g. Cloud SQL) doesn't need to populate this field. Instead they should use software_versions.",
  ),
  'sloMetadata?': GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema.describe(
    'Output only. SLO metadata for instance classification in the Standardized dataplane SLO platform. See go/cloud-ssa-standard-slo for feature description.',
  ),
  'softwareVersions?': type({ '[string]': 'string' }).describe(
    'Software versions that are used to deploy this instance. This can be mutated by rollout services.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'UPDATING' | 'REPAIRING' | 'DELETING' | 'ERROR'",
  ).describe(
    "Output only. Current lifecycle state of the resource (e.g. if it's being created or ready to use).",
  ),
  'tenantProjectId?': type('string').describe(
    'Output only. ID of the associated GCP tenant project. See go/get-instance-metadata.',
  ),
  'updateTime?': type('string').describe(
    'Output only. Timestamp when the resource was last modified.',
  ),
}).describe(
  'Instance represents the interface for SLM services to actuate the state of control plane resources. Example Instance in JSON, where consumer-project-number=123456, producer-project-id=cloud-sql: ```json Instance: { "name": "projects/123456/locations/us-east1/instances/prod-instance", "create_time": { "seconds": 1526406431, }, "labels": { "env": "prod", "foo": "bar" }, "state": READY, "software_versions": { "software_update": "cloud-sql-09-28-2018", }, "maintenance_policy_names": { "UpdatePolicy": "projects/123456/locations/us-east1/maintenancePolicies/prod-update-policy", } "tenant_project_id": "cloud-sql-test-tenant", "producer_metadata": { "cloud-sql-tier": "basic", "cloud-sql-instance-size": "1G", }, "provisioned_resources": [ { "resource-type": "compute-instance", "resource-url": "https://www.googleapis.com/compute/v1/projects/cloud-sql/zones/us-east1-b/instances/vm-1", } ], "maintenance_schedules": { "csa_rollout": { "start_time": { "seconds": 1526406431, }, "end_time": { "seconds": 1535406431, }, }, "ncsa_rollout": { "start_time": { "seconds": 1526406431, }, "end_time": { "seconds": 1535406431, }, } }, "consumer_defined_name": "my-sql-instance1", } ``` LINT.IfChange',
)

export type GoogleCloudSaasacceleratorManagementProvidersV1Instance =
  typeof GoogleCloudSaasacceleratorManagementProvidersV1InstanceSchema.infer

export const LDAPSSettingsSchema = type({
  'certificate?': CertificateSchema.describe(
    'Output only. The certificate used to configure LDAPS. Certificates can be chained with a maximum length of 15.',
  ),
  'certificatePassword?': type('string').describe(
    'Input only. The password used to encrypt the uploaded pfx certificate.',
  ),
  'certificatePfx?': type('string').describe(
    'Input only. The uploaded PKCS12-formatted certificate to configure LDAPS with. It will enable the domain controllers in this domain to accept LDAPS connections (either LDAP over SSL/TLS or the StartTLS operation). A valid certificate chain must form a valid x.509 certificate chain (or be comprised of a single self-signed certificate. It must be encrypted with either: 1) PBES2 + PBKDF2 + AES256 encryption and SHA256 PRF; or 2) pbeWithSHA1And3-KeyTripleDES-CBC Private key must be included for the leaf / single self-signed certificate. Note: For a fqdn your-example-domain.com, the wildcard fqdn is *.your-example-domain.com. Specifically the leaf certificate must have: - Either a blank subject or a subject with CN matching the wildcard fqdn. - Exactly two SANs - the fqdn and wildcard fqdn. - Encipherment and digital key signature key usages. - Server authentication extended key usage (OID=1.3.6.1.5.5.7.3.1) - Private key must be in one of the following formats: RSA, ECDSA, ED25519. - Private key must have appropriate key length: 2048 for RSA, 256 for ECDSA - Signature algorithm of the leaf certificate cannot be MD2, MD5 or SHA1.',
  ),
  'name?': type('string').describe(
    'The resource name of the LDAPS settings. Uses the form: `projects/{project}/locations/{location}/domains/{domain}`.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'UPDATING' | 'ACTIVE' | 'FAILED'").describe(
    'Output only. The current state of this LDAPS settings.',
  ),
  'updateTime?': type('string').describe('Output only. Last update time.'),
}).describe(
  'LDAPSSettings represents the ldaps settings for domain resource. LDAP is the Lightweight Directory Access Protocol, defined in https://tools.ietf.org/html/rfc4511. The settings object configures LDAP over SSL/TLS, whether it is over port 636 or the StartTLS operation. If LDAPSSettings is being changed, it will be placed into the UPDATING state, which indicates that the resource is being reconciled. At this point, Get will reflect an intermediate state.',
)

export type LDAPSSettings = typeof LDAPSSettingsSchema.infer

export const ListBackupsResponseSchema = type({
  'backups?': type(BackupSchema).array().describe('A list of Cloud AD backups in the domain.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('ListBackupsResponse is the response message for ListBackups method.')

export type ListBackupsResponse = typeof ListBackupsResponseSchema.infer

export const ListDomainsResponseSchema = type({
  'domains?': type(DomainSchema)
    .array()
    .describe('A list of Managed Identities Service domains in the project.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
})

export type ListDomainsResponse = typeof ListDomainsResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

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

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const PeeringSchema = type({
  'authorizedNetwork?': type('string').describe(
    'Required. The full names of the Google Compute Engine [networks](/compute/docs/networks-and-firewalls#networks) to which the instance is connected. Caller needs to make sure that CIDR subnets do not overlap between networks, else peering creation will fail.',
  ),
  'createTime?': type('string').describe('Output only. The time the instance was created.'),
  'domainResource?': type('string').describe(
    'Required. Full domain resource path for the Managed AD Domain involved in peering. The resource path should be in the form: `projects/{project_id}/locations/global/domains/{domain_name}`',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. Resource labels to represent user provided metadata.',
  ),
  'name?': type('string').describe(
    'Output only. Unique name of the peering in this scope including projects and location using the form: `projects/{project_id}/locations/global/peerings/{peering_id}`.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'CONNECTED' | 'DISCONNECTED' | 'DELETING'",
  ).describe('Output only. The current state of this Peering.'),
  'statusMessage?': type('string').describe(
    'Output only. Additional information about the current status of this peering, if available.',
  ),
  'updateTime?': type('string').describe('Output only. Last update time.'),
}).describe('Represents a Managed Microsoft Identities Peering.')

export type Peering = typeof PeeringSchema.infer

export const ListPeeringsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'peerings?': type(PeeringSchema)
    .array()
    .describe('A list of Managed Identities Service Peerings in the project.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('ListPeeringsResponse is the response message for ListPeerings method.')

export type ListPeeringsResponse = typeof ListPeeringsResponseSchema.infer

export const SQLIntegrationSchema = type({
  'createTime?': type('string').describe('Output only. The time the instance was created.'),
  'name?': type('string').describe(
    'The unique name of the sql integration in the form of `projects/{project_id}/locations/global/domains/{domain_name}/sqlIntegrations/{sql_integration}`',
  ),
  'sqlInstance?': type('string').describe('The full resource name of an integrated sql instance'),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'DELETING' | 'READY'").describe(
    'Output only. The current state of the managed OU.',
  ),
  'updateTime?': type('string').describe('Output only. Last update time for this SQL instance.'),
}).describe('Represents the SQL instance integrated with AD.')

export type SQLIntegration = typeof SQLIntegrationSchema.infer

export const ListSQLIntegrationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'sqlIntegrations?': type(SQLIntegrationSchema)
    .array()
    .describe('A list of SQLIntegrations of a domain.'),
  'unreachable?': type('string[]').describe('A list of locations that could not be reached.'),
}).describe('ListSQLIntegrationsResponse is the response message for ListSQLIntegrations method.')

export type ListSQLIntegrationsResponse = typeof ListSQLIntegrationsResponseSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'cancelRequested?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'statusDetail?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const PolicySchema = type({
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const ReconfigureTrustRequestSchema = type({
  'trust?': TrustSchema.describe(
    'The domain trust resource with updated dns conditional forwarder.',
  ),
})

export type ReconfigureTrustRequest = typeof ReconfigureTrustRequestSchema.infer

export const ResetAdminPasswordRequestSchema = type({})

export type ResetAdminPasswordRequest = typeof ResetAdminPasswordRequestSchema.infer

export const ResetAdminPasswordResponseSchema = type({
  'password?': type('string').describe('A random password. See admin for more information.'),
})

export type ResetAdminPasswordResponse = typeof ResetAdminPasswordResponseSchema.infer

export const RestoreDomainRequestSchema = type({
  'backupId?': type('string').describe('Required. ID of the backup to be restored'),
}).describe('RestoreDomainRequest is the request received by RestoreDomain rpc')

export type RestoreDomainRequest = typeof RestoreDomainRequestSchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

export const ValidateTrustRequestSchema = type({
  'trust?': TrustSchema.describe('The domain trust to validate trust state for.'),
})

export type ValidateTrustRequest = typeof ValidateTrustRequestSchema.infer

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

export const postV1alpha1DomainCheckMigrationPermissionHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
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
  json: { '~standard': CheckMigrationPermissionRequestSchema['~standard'] },
  response: { '~standard': CheckMigrationPermissionResponseSchema['~standard'] },
})

export const postV1alpha1DomainDisableMigrationHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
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
  json: { '~standard': DisableMigrationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1DomainDomainJoinMachineHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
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
  json: { '~standard': DomainJoinMachineRequestSchema['~standard'] },
  response: { '~standard': DomainJoinMachineResponseSchema['~standard'] },
})

export const postV1alpha1DomainEnableMigrationHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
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
  json: { '~standard': EnableMigrationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1DomainExtendSchemaHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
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
  json: { '~standard': ExtendSchemaRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1NameHandler = defineHandler({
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
    })['~standard'],
  },
  response: { '~standard': PeeringSchema['~standard'] },
})

export const deleteV1alpha1NameHandler = defineHandler({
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
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchV1alpha1NameHandler = defineHandler({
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': PeeringSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1NameLdapssettingsHandler = defineHandler({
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
    })['~standard'],
  },
  response: { '~standard': LDAPSSettingsSchema['~standard'] },
})

export const patchV1alpha1NameLdapssettingsHandler = defineHandler({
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': LDAPSSettingsSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1NameLocationsHandler = defineHandler({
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV1alpha1NameOperationsHandler = defineHandler({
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1alpha1NameAttachTrustHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': AttachTrustRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1NameCancelHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1alpha1NameDetachTrustHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': DetachTrustRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1NameReconfigureTrustHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': ReconfigureTrustRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1NameResetAdminPasswordHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': ResetAdminPasswordRequestSchema['~standard'] },
  response: { '~standard': ResetAdminPasswordResponseSchema['~standard'] },
})

export const postV1alpha1NameRestoreHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': RestoreDomainRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1NameValidateTrustHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': ValidateTrustRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentBackupsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBackupsResponseSchema['~standard'] },
})

export const postV1alpha1ParentBackupsHandler = defineHandler({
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
      'backupId?': 'string',
    })['~standard'],
  },
  json: { '~standard': BackupSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentDomainsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDomainsResponseSchema['~standard'] },
})

export const postV1alpha1ParentDomainsHandler = defineHandler({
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
      'domainName?': 'string',
    })['~standard'],
  },
  json: { '~standard': DomainSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentPeeringsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPeeringsResponseSchema['~standard'] },
})

export const postV1alpha1ParentPeeringsHandler = defineHandler({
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
      'peeringId?': 'string',
    })['~standard'],
  },
  json: { '~standard': PeeringSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentSqlIntegrationsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSQLIntegrationsResponseSchema['~standard'] },
})

export const getV1alpha1ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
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
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1alpha1ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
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
  json: { '~standard': SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1alpha1ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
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
  json: { '~standard': TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})
