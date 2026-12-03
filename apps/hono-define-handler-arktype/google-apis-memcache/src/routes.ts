import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApplyParametersRequestSchema = type({
  'applyAll?': type('boolean').describe(
    'Whether to apply instance-level parameter group to all nodes. If set to true, users are restricted from specifying individual nodes, and `ApplyParameters` updates all nodes within the instance.',
  ),
  'nodeIds?': type('string[]').describe(
    'Nodes to which the instance-level parameter group is applied.',
  ),
}).describe('Request for ApplyParameters.')

export type ApplyParametersRequest = typeof ApplyParametersRequestSchema.infer

export const ApplySoftwareUpdateRequestSchema = type({
  'applyAll?': type('boolean').describe(
    'Whether to apply the update to all nodes. If set to true, will explicitly restrict users from specifying any nodes, and apply software update to all nodes (where applicable) within the instance.',
  ),
  'nodeIds?': type('string[]').describe(
    'Nodes to which we should apply the update to. Note all the selected nodes are updated in parallel.',
  ),
}).describe('Request for ApplySoftwareUpdate.')

export type ApplySoftwareUpdateRequest = typeof ApplySoftwareUpdateRequestSchema.infer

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

export const GoogleCloudMemcacheV1beta2ZoneMetadataSchema = type({})

export type GoogleCloudMemcacheV1beta2ZoneMetadata =
  typeof GoogleCloudMemcacheV1beta2ZoneMetadataSchema.infer

export const GoogleCloudMemcacheV1beta2LocationMetadataSchema = type({
  'availableZones?': type({ '[string]': GoogleCloudMemcacheV1beta2ZoneMetadataSchema }).describe(
    'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in the `zones` field when creating a Memcached instance.',
  ),
}).describe('Metadata for the given google.cloud.location.Location.')

export type GoogleCloudMemcacheV1beta2LocationMetadata =
  typeof GoogleCloudMemcacheV1beta2LocationMetadataSchema.infer

export const WeeklyMaintenanceWindowSchema = type({
  'day?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('Required. Allows to define schedule that runs specified day of the week.'),
  'duration?': type('string').describe('Required. Duration of the time window.'),
  'startTime?': TimeOfDaySchema.describe('Required. Start time of the window in UTC.'),
}).describe('Time window specified for weekly operations.')

export type WeeklyMaintenanceWindow = typeof WeeklyMaintenanceWindowSchema.infer

export const GoogleCloudMemcacheV1beta2MaintenancePolicySchema = type({
  'createTime?': type('string').describe('Output only. The time when the policy was created.'),
  'description?': type('string').describe(
    'Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
  ),
  'updateTime?': type('string').describe('Output only. The time when the policy was updated.'),
  'weeklyMaintenanceWindow?': type(WeeklyMaintenanceWindowSchema)
    .array()
    .describe(
      'Required. Maintenance window that is applied to resources covered by this policy. Minimum 1. For the current version, the maximum number of weekly_maintenance_windows is expected to be one.',
    ),
}).describe('Maintenance policy per instance.')

export type GoogleCloudMemcacheV1beta2MaintenancePolicy =
  typeof GoogleCloudMemcacheV1beta2MaintenancePolicySchema.infer

export const GoogleCloudMemcacheV1beta2OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'cancelRequested?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'createTime?': type('string').describe('Output only. Time when the operation was created.'),
  'endTime?': type('string').describe('Output only. Time when the operation finished running.'),
  'statusDetail?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of a long-running operation.')

export type GoogleCloudMemcacheV1beta2OperationMetadata =
  typeof GoogleCloudMemcacheV1beta2OperationMetadataSchema.infer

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

export const InstanceMessageSchema = type({
  'code?': type("'CODE_UNSPECIFIED' | 'ZONE_DISTRIBUTION_UNBALANCED'").describe(
    'A code that correspond to one type of user-facing message.',
  ),
  'message?': type('string').describe(
    'Message on memcached instance which will be exposed to users.',
  ),
})

export type InstanceMessage = typeof InstanceMessageSchema.infer

export const MaintenanceScheduleSchema = type({
  'endTime?': type('string').describe(
    'Output only. The end time of any upcoming scheduled maintenance for this instance.',
  ),
  'scheduleDeadlineTime?': type('string').describe(
    'Output only. The deadline that the maintenance schedule start time can not go beyond, including reschedule.',
  ),
  'startTime?': type('string').describe(
    'Output only. The start time of any upcoming scheduled maintenance for this instance.',
  ),
}).describe('Upcoming maintenance schedule.')

export type MaintenanceSchedule = typeof MaintenanceScheduleSchema.infer

export const MemcacheParametersSchema = type({
  'id?': type('string').describe(
    'Output only. The unique ID associated with this set of parameters. Users can use this id to determine if the parameters associated with the instance differ from the parameters associated with the nodes. A discrepancy between parameter ids can inform users that they may need to take action to apply parameters on nodes.',
  ),
  'params?': type({ '[string]': 'string' }).describe(
    'User defined set of parameters to use in the memcached process.',
  ),
})

export type MemcacheParameters = typeof MemcacheParametersSchema.infer

export const NodeSchema = type({
  'host?': type('string').describe(
    'Output only. Hostname or IP address of the Memcached node used by the clients to connect to the Memcached server on this node.',
  ),
  'nodeId?': type('string').describe(
    'Output only. Identifier of the Memcached node. The node id does not include project or location like the Memcached instance name.',
  ),
  'parameters?': MemcacheParametersSchema.describe(
    'User defined parameters currently applied to the node.',
  ),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The port number of the Memcached server on this node.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'DELETING' | 'UPDATING'").describe(
    'Output only. Current state of the Memcached node.',
  ),
  'updateAvailable?': type('boolean').describe(
    'Output only. Returns true if there is an update waiting to be applied',
  ),
  'zone?': type('string').describe('Output only. Location (GCP Zone) for the Memcached node.'),
})

export type Node = typeof NodeSchema.infer

export const NodeConfigSchema = type({
  'cpuCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Number of cpus per Memcached node.',
  ),
  'memorySizeMb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Memory size in MiB for each Memcached node.',
  ),
}).describe('Configuration for a Memcached Node.')

export type NodeConfig = typeof NodeConfigSchema.infer

export const InstanceSchema = type({
  'authorizedNetwork?': type('string').describe(
    'The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
  ),
  'createTime?': type('string').describe('Output only. The time the instance was created.'),
  'discoveryEndpoint?': type('string').describe('Output only. Endpoint for the Discovery API.'),
  'displayName?': type('string').describe(
    'User provided name for the instance, which is only used for display purposes. Cannot be more than 80 characters.',
  ),
  'instanceMessages?': type(InstanceMessageSchema)
    .array()
    .describe('List of messages that describe the current state of the Memcached instance.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
  ),
  'maintenancePolicy?': GoogleCloudMemcacheV1beta2MaintenancePolicySchema.describe(
    'The maintenance policy for the instance. If not provided, the maintenance event will be performed based on Memorystore internal rollout schedule.',
  ),
  'maintenanceSchedule?': MaintenanceScheduleSchema.describe(
    'Output only. Published maintenance schedule.',
  ),
  'memcacheFullVersion?': type('string').describe(
    'Output only. The full version of memcached server running on this instance. System automatically determines the full memcached version for an instance based on the input MemcacheVersion. The full version format will be "memcached-1.5.16".',
  ),
  'memcacheNodes?': type(NodeSchema)
    .array()
    .describe('Output only. List of Memcached nodes. Refer to Node message for more details.'),
  'memcacheVersion?': type("'MEMCACHE_VERSION_UNSPECIFIED' | 'MEMCACHE_1_5'").describe(
    'The major version of Memcached software. If not provided, latest supported version will be used. Currently the latest supported major version is `MEMCACHE_1_5`. The minor version will be automatically determined by our system based on the latest supported minor version.',
  ),
  'name?': type('string').describe(
    'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Memcached instances are managed and addressed at the regional level so `location_id` here refers to a Google Cloud region; however, users may choose which zones Memcached nodes should be provisioned in within an instance. Refer to zones field for more details.',
  ),
  'nodeConfig?': NodeConfigSchema.describe('Required. Configuration for Memcached nodes.'),
  'nodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Number of nodes in the Memcached instance.',
  ),
  'parameters?': MemcacheParametersSchema.describe(
    'User defined parameters to apply to the memcached process on each node.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'UPDATING' | 'DELETING' | 'PERFORMING_MAINTENANCE'",
  ).describe('Output only. The state of this Memcached instance.'),
  'updateAvailable?': type('boolean').describe(
    'Output only. Returns true if there is an update waiting to be applied',
  ),
  'updateTime?': type('string').describe('Output only. The time the instance was updated.'),
  'zones?': type('string[]').describe(
    'Zones in which Memcached nodes should be provisioned. Memcached nodes will be equally distributed across these zones. If not provided, the service will by default create nodes in all zones in the region for the instance.',
  ),
}).describe('A Memorystore for Memcached instance')

export type Instance = typeof InstanceSchema.infer

export const ListInstancesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'resources?': type(InstanceSchema)
    .array()
    .describe(
      'A list of Memcached instances in the project in the specified location, or across all locations. If the `location_id` in the parent field of the request is "-", all regions available to the project are queried, and the results aggregated.',
    ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response for ListInstances.')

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

export const ZoneMetadataSchema = type({})

export type ZoneMetadata = typeof ZoneMetadataSchema.infer

export const LocationMetadataSchema = type({
  'availableZones?': type({ '[string]': ZoneMetadataSchema }).describe(
    'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in the `zones` field when creating a Memcached instance.',
  ),
}).describe('Metadata for the given google.cloud.location.Location.')

export type LocationMetadata = typeof LocationMetadataSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'cancelRequested?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'createTime?': type('string').describe('Output only. Time when the operation was created.'),
  'endTime?': type('string').describe('Output only. Time when the operation finished running.'),
  'statusDetail?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of a long-running operation.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const RescheduleMaintenanceRequestSchema = type({
  'rescheduleType?': type(
    "'RESCHEDULE_TYPE_UNSPECIFIED' | 'IMMEDIATE' | 'NEXT_AVAILABLE_WINDOW' | 'SPECIFIC_TIME'",
  ).describe('Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.'),
  'scheduleTime?': type('string').describe(
    'Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
  ),
}).describe('Request for RescheduleMaintenance.')

export type RescheduleMaintenanceRequest = typeof RescheduleMaintenanceRequestSchema.infer

export const UpdateParametersRequestSchema = type({
  'parameters?': MemcacheParametersSchema.describe('The parameters to apply to the instance.'),
  'updateMask?': type('string').describe('Required. Mask of fields to update.'),
}).describe('Request for UpdateParameters.')

export type UpdateParametersRequest = typeof UpdateParametersRequestSchema.infer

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

export const postV1beta2InstanceApplySoftwareUpdateHandler = defineHandler({
  param: { '~standard': type({ instance: 'string' })['~standard'] },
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
  json: { '~standard': ApplySoftwareUpdateRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta2InstanceRescheduleMaintenanceHandler = defineHandler({
  param: { '~standard': type({ instance: 'string' })['~standard'] },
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
  json: { '~standard': RescheduleMaintenanceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta2NameHandler = defineHandler({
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

export const deleteV1beta2NameHandler = defineHandler({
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
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1beta2NameHandler = defineHandler({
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
  json: { '~standard': InstanceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta2NameLocationsHandler = defineHandler({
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

export const getV1beta2NameOperationsHandler = defineHandler({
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

export const postV1beta2NameApplyParametersHandler = defineHandler({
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
  json: { '~standard': ApplyParametersRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta2NameCancelHandler = defineHandler({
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

export const patchV1beta2NameUpdateParametersHandler = defineHandler({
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
  json: { '~standard': UpdateParametersRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta2ParentInstancesHandler = defineHandler({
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

export const postV1beta2ParentInstancesHandler = defineHandler({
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
