import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BackupSchema = type({
  'capacityGb?': type('string').describe(
    'Output only. Capacity of the source file share when the backup was created.',
  ),
  'createTime?': type('string').describe('Output only. The time when the backup was created.'),
  'description?': type('string').describe(
    'A description of the backup with 2048 characters or less. Requests with longer descriptions will be rejected.',
  ),
  'downloadBytes?': type('string').describe(
    'Output only. Amount of bytes that will be downloaded if the backup is restored. This may be different than storage bytes, since sequential backups of the same disk will share storage.',
  ),
  'kmsKey?': type('string').describe('Immutable. KMS key name used for data encryption.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Resource labels to represent user provided metadata.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
  ),
  'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
  'sourceFileShare?': type('string').describe(
    'Name of the file share in the source Filestore instance that the backup is created from.',
  ),
  'sourceInstance?': type('string').describe(
    'The resource name of the source Filestore instance, in the format `projects/{project_number}/locations/{location_id}/instances/{instance_id}`, used to create this backup.',
  ),
  'sourceInstanceTier?': type(
    "'TIER_UNSPECIFIED' | 'STANDARD' | 'PREMIUM' | 'BASIC_HDD' | 'BASIC_SSD' | 'HIGH_SCALE_SSD' | 'ENTERPRISE'",
  ).describe(
    'Output only. The service tier of the source Filestore instance that this backup is created from.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'FINALIZING' | 'READY' | 'DELETING' | 'INVALID'",
  ).describe('Output only. The backup state.'),
  'storageBytes?': type('string').describe(
    'Output only. The size of the storage used by the backup. As backups share storage, this number is expected to change with backup creation/deletion.',
  ),
}).describe('A Filestore backup.')

export type Backup = typeof BackupSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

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

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const NfsExportOptionsSchema = type({
  'accessMode?': type("'ACCESS_MODE_UNSPECIFIED' | 'READ_ONLY' | 'READ_WRITE'").describe(
    'Either READ_ONLY, for allowing only read requests on the exported directory, or READ_WRITE, for allowing both read and write requests. The default is READ_WRITE.',
  ),
  'anonGid?': type('string').describe(
    'An integer representing the anonymous group id with a default value of 65534. Anon_gid may only be set with squash_mode of ROOT_SQUASH. An error will be returned if this field is specified for other squash_mode settings.',
  ),
  'anonUid?': type('string').describe(
    'An integer representing the anonymous user id with a default value of 65534. Anon_uid may only be set with squash_mode of ROOT_SQUASH. An error will be returned if this field is specified for other squash_mode settings.',
  ),
  'ipRanges?': type('string[]').describe(
    'List of either an IPv4 addresses in the format `{octet1}.{octet2}.{octet3}.{octet4}` or CIDR ranges in the format `{octet1}.{octet2}.{octet3}.{octet4}/{mask size}` which may mount the file share. Overlapping IP ranges are not allowed, both within and across NfsExportOptions. An error will be returned. The limit is 64 IP ranges/addresses for each FileShareConfig among all NfsExportOptions.',
  ),
  'squashMode?': type("'SQUASH_MODE_UNSPECIFIED' | 'NO_ROOT_SQUASH' | 'ROOT_SQUASH'").describe(
    'Either NO_ROOT_SQUASH, for allowing root access on the exported directory, or ROOT_SQUASH, for not allowing root access. The default is NO_ROOT_SQUASH.',
  ),
}).describe('NFS export options specifications.')

export type NfsExportOptions = typeof NfsExportOptionsSchema.infer

export const FileShareConfigSchema = type({
  'capacityGb?': type('string').describe(
    'File share capacity in gigabytes (GB). Filestore defines 1 GB as 1024^3 bytes.',
  ),
  'name?': type('string').describe('The name of the file share (must be 16 characters or less).'),
  'nfsExportOptions?': type(NfsExportOptionsSchema)
    .array()
    .describe('Nfs Export Options. There is a limit of 10 export options per file share.'),
  'sourceBackup?': type('string').describe(
    'The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`, that this file share has been restored from.',
  ),
}).describe('File share configuration for the instance.')

export type FileShareConfig = typeof FileShareConfigSchema.infer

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

export const NetworkConfigSchema = type({
  'connectMode?': type(
    "'CONNECT_MODE_UNSPECIFIED' | 'DIRECT_PEERING' | 'PRIVATE_SERVICE_ACCESS'",
  ).describe(
    'The network connect mode of the Filestore instance. If not provided, the connect mode defaults to DIRECT_PEERING.',
  ),
  'ipAddresses?': type('string[]').describe(
    'Output only. IPv4 addresses in the format `{octet1}.{octet2}.{octet3}.{octet4}` or IPv6 addresses in the format `{block1}:{block2}:{block3}:{block4}:{block5}:{block6}:{block7}:{block8}`.',
  ),
  'modes?': type("'ADDRESS_MODE_UNSPECIFIED' | 'MODE_IPV4'")
    .array()
    .describe(
      'Internet protocol versions for which the instance has IP addresses assigned. For this version, only MODE_IPV4 is supported.',
    ),
  'network?': type('string').describe(
    'The name of the Google Compute Engine [VPC network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected.',
  ),
  'reservedIpRange?': type('string').describe(
    "Optional, reserved_ip_range can have one of the following two types of values. * CIDR range value when using DIRECT_PEERING connect mode. * [Allocated IP address range](https://cloud.google.com/compute/docs/ip-addresses/reserve-static-internal-ip-address) when using PRIVATE_SERVICE_ACCESS connect mode. When the name of an allocated IP address range is specified, it must be one of the ranges associated with the private service access connection. When specified as a direct CIDR value, it must be a /29 CIDR block for Basic tier, a /24 CIDR block for High Scale tier, or a /26 CIDR block for Enterprise tier in one of the [internal IP address ranges](https://www.arin.net/reference/research/statistics/address_filters/) that identifies the range of IP addresses reserved for this instance. For example, 10.0.0.0/29, 192.168.0.0/24 or 192.168.0.0/26, respectively. The range you specify can't overlap with either existing subnets or assigned IP address ranges for other Filestore instances in the selected VPC network.",
  ),
}).describe('Network configuration for the instance.')

export type NetworkConfig = typeof NetworkConfigSchema.infer

export const InstanceSchema = type({
  'createTime?': type('string').describe('Output only. The time when the instance was created.'),
  'description?': type('string').describe(
    'The description of the instance (2048 characters or less).',
  ),
  'etag?': type('string').describe(
    'Server-specified ETag for the instance resource to prevent simultaneous updates from overwriting each other.',
  ),
  'fileShares?': type(FileShareConfigSchema)
    .array()
    .describe(
      'File system shares on the instance. For this version, only a single file share is supported.',
    ),
  'kmsKeyName?': type('string').describe('KMS key name used for data encryption.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Resource labels to represent user provided metadata.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the instance, in the format `projects/{project}/locations/{location}/instances/{instance}`.',
  ),
  'networks?': type(NetworkConfigSchema)
    .array()
    .describe(
      'VPC networks to which the instance is connected. For this version, only a single network is supported.',
    ),
  'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'REPAIRING' | 'DELETING' | 'ERROR' | 'RESTORING' | 'SUSPENDED' | 'SUSPENDING' | 'RESUMING' | 'REVERTING'",
  ).describe('Output only. The instance state.'),
  'statusMessage?': type('string').describe(
    'Output only. Additional information about the instance state, if available.',
  ),
  'suspensionReasons?': type("'SUSPENSION_REASON_UNSPECIFIED' | 'KMS_KEY_ISSUE'")
    .array()
    .describe('Output only. Field indicates all the reasons the instance is in "SUSPENDED" state.'),
  'tier?': type(
    "'TIER_UNSPECIFIED' | 'STANDARD' | 'PREMIUM' | 'BASIC_HDD' | 'BASIC_SSD' | 'HIGH_SCALE_SSD' | 'ENTERPRISE'",
  ).describe('The service tier of the instance.'),
}).describe('A Filestore instance.')

export type Instance = typeof InstanceSchema.infer

export const ListBackupsResponseSchema = type({
  'backups?': type(BackupSchema)
    .array()
    .describe(
      'A list of backups in the project for the specified location. If the `{location}` value in the request is "-", the response contains a list of backups from all locations. If any location is unreachable, the response will only return backups in reachable locations and the "unreachable" field will be populated with a list of unreachable locations.',
    ),
  'nextPageToken?': type('string').describe(
    'The token you can use to retrieve the next page of results. Not returned if there are no more results in the list.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('ListBackupsResponse is the result of ListBackupsRequest.')

export type ListBackupsResponse = typeof ListBackupsResponseSchema.infer

export const ListInstancesResponseSchema = type({
  'instances?': type(InstanceSchema)
    .array()
    .describe(
      'A list of instances in the project for the specified location. If the `{location}` value in the request is "-", the response contains a list of instances from all locations. If any location is unreachable, the response will only return instances in reachable locations and the "unreachable" field will be populated with a list of unreachable locations.',
    ),
  'nextPageToken?': type('string').describe(
    'The token you can use to retrieve the next page of results. Not returned if there are no more results in the list.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('ListInstancesResponse is the result of ListInstancesRequest.')

export type ListInstancesResponse = typeof ListInstancesResponseSchema.infer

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

export const SnapshotSchema = type({
  'createTime?': type('string').describe('Output only. The time when the snapshot was created.'),
  'description?': type('string').describe(
    'A description of the snapshot with 2048 characters or less. Requests with longer descriptions will be rejected.',
  ),
  'filesystemUsedBytes?': type('string').describe(
    'Output only. The amount of bytes needed to allocate a full copy of the snapshot content',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Resource labels to represent user provided metadata.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the snapshot, in the format `projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}`.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'DELETING'").describe(
    'Output only. The snapshot state.',
  ),
}).describe('A Filestore snapshot.')

export type Snapshot = typeof SnapshotSchema.infer

export const ListSnapshotsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The token you can use to retrieve the next page of results. Not returned if there are no more results in the list.',
  ),
  'snapshots?': type(SnapshotSchema)
    .array()
    .describe('A list of snapshots in the project for the specified instance.'),
}).describe('ListSnapshotsResponse is the result of ListSnapshotsRequest.')

export type ListSnapshotsResponse = typeof ListSnapshotsResponseSchema.infer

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

export const RestoreInstanceRequestSchema = type({
  'fileShare?': type('string').describe(
    'Required. Name of the file share in the Filestore instance that the backup is being restored to.',
  ),
  'sourceBackup?': type('string').describe(
    'The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
  ),
}).describe("RestoreInstanceRequest restores an existing instance's file share from a backup.")

export type RestoreInstanceRequest = typeof RestoreInstanceRequestSchema.infer

export const RevertInstanceRequestSchema = type({
  'targetSnapshotId?': type('string').describe(
    "Required. The snapshot resource ID, in the format 'my-snapshot', where the specified ID is the {snapshot_id} of the fully qualified name like projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}",
  ),
}).describe(
  "RevertInstanceRequest reverts the given instance's file share to the specified snapshot.",
)

export type RevertInstanceRequest = typeof RevertInstanceRequestSchema.infer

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

export const getV1NameHandler = defineHandler({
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

export const deleteV1NameHandler = defineHandler({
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
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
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
  json: { '~standard': SnapshotSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1NameLocationsHandler = defineHandler({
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
      'includeUnrevealedLocations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV1NameOperationsHandler = defineHandler({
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

export const postV1NameCancelHandler = defineHandler({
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

export const postV1NameRestoreHandler = defineHandler({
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
  json: { '~standard': RestoreInstanceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1NameRevertHandler = defineHandler({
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
  json: { '~standard': RevertInstanceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentBackupsHandler = defineHandler({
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

export const postV1ParentBackupsHandler = defineHandler({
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

export const getV1ParentInstancesHandler = defineHandler({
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
  response: { '~standard': ListInstancesResponseSchema['~standard'] },
})

export const postV1ParentInstancesHandler = defineHandler({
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
      'instanceId?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstanceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentSnapshotsHandler = defineHandler({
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
  response: { '~standard': ListSnapshotsResponseSchema['~standard'] },
})

export const postV1ParentSnapshotsHandler = defineHandler({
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
      'snapshotId?': 'string',
    })['~standard'],
  },
  json: { '~standard': SnapshotSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
