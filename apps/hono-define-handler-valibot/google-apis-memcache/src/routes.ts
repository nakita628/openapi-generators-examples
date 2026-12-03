import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApplyParametersRequestSchema = v.pipe(
  v.partial(
    v.object({
      applyAll: v.pipe(
        v.boolean(),
        v.description(
          'Whether to apply instance-level parameter group to all nodes. If set to true, users are restricted from specifying individual nodes, and `ApplyParameters` updates all nodes within the instance.',
        ),
      ),
      nodeIds: v.pipe(
        v.array(v.string()),
        v.description('Nodes to which the instance-level parameter group is applied.'),
      ),
    }),
  ),
  v.description('Request for ApplyParameters.'),
)

export type ApplyParametersRequest = v.InferOutput<typeof ApplyParametersRequestSchema>

export const ApplySoftwareUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      applyAll: v.pipe(
        v.boolean(),
        v.description(
          'Whether to apply the update to all nodes. If set to true, will explicitly restrict users from specifying any nodes, and apply software update to all nodes (where applicable) within the instance.',
        ),
      ),
      nodeIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Nodes to which we should apply the update to. Note all the selected nodes are updated in parallel.',
        ),
      ),
    }),
  ),
  v.description('Request for ApplySoftwareUpdate.'),
)

export type ApplySoftwareUpdateRequest = v.InferOutput<typeof ApplySoftwareUpdateRequestSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const TimeOfDaySchema = v.pipe(
  v.partial(
    v.object({
      hours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
        ),
      ),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minutes of hour of day. Must be from 0 to 59.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
      ),
      seconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  ),
)

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const DailyCycleSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Output only. Duration of the time window, set by service producer.'),
      ),
      startTime: v.pipe(
        TimeOfDaySchema,
        v.description('Time within the day to start the operations.'),
      ),
    }),
  ),
  v.description('Time window specified for daily operations.'),
)

export type DailyCycle = v.InferOutput<typeof DailyCycleSchema>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const DenyMaintenancePeriodSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(
        DateSchema,
        v.description(
          'Deny period end date. This can be: * A full date, with non-zero year, month and day values. * A month and day value, with a zero year. Allows recurring deny periods each year. Date matching this period will have to be before the end.',
        ),
      ),
      startDate: v.pipe(
        DateSchema,
        v.description(
          'Deny period start date. This can be: * A full date, with non-zero year, month and day values. * A month and day value, with a zero year. Allows recurring deny periods each year. Date matching this period will have to be the same or after the start.',
        ),
      ),
      time: v.pipe(
        TimeOfDaySchema,
        v.description(
          'Time in UTC when the Blackout period starts on start_date and ends on end_date. This can be: * Full time. * All zeros for 00:00:00 UTC',
        ),
      ),
    }),
  ),
  v.description(
    'DenyMaintenancePeriod definition. Maintenance is forbidden within the deny period. The start_date must be less than the end_date.',
  ),
)

export type DenyMaintenancePeriod = v.InferOutput<typeof DenyMaintenancePeriodSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GoogleCloudMemcacheV1beta2ZoneMetadataSchema = v.partial(v.object({}))

export type GoogleCloudMemcacheV1beta2ZoneMetadata = v.InferOutput<
  typeof GoogleCloudMemcacheV1beta2ZoneMetadataSchema
>

export const GoogleCloudMemcacheV1beta2LocationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      availableZones: v.pipe(
        v.record(v.string(), GoogleCloudMemcacheV1beta2ZoneMetadataSchema),
        v.description(
          'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in the `zones` field when creating a Memcached instance.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Metadata for the given google.cloud.location.Location.'),
)

export type GoogleCloudMemcacheV1beta2LocationMetadata = v.InferOutput<
  typeof GoogleCloudMemcacheV1beta2LocationMetadataSchema
>

export const WeeklyMaintenanceWindowSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description('Required. Allows to define schedule that runs specified day of the week.'),
      ),
      duration: v.pipe(v.string(), v.description('Required. Duration of the time window.')),
      startTime: v.pipe(
        TimeOfDaySchema,
        v.description('Required. Start time of the window in UTC.'),
      ),
    }),
  ),
  v.description('Time window specified for weekly operations.'),
)

export type WeeklyMaintenanceWindow = v.InferOutput<typeof WeeklyMaintenanceWindowSchema>

export const GoogleCloudMemcacheV1beta2MaintenancePolicySchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the policy was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the policy was updated.'),
        v.metadata({ readOnly: true }),
      ),
      weeklyMaintenanceWindow: v.pipe(
        v.array(WeeklyMaintenanceWindowSchema),
        v.description(
          'Required. Maintenance window that is applied to resources covered by this policy. Minimum 1. For the current version, the maximum number of weekly_maintenance_windows is expected to be one.',
        ),
      ),
    }),
  ),
  v.description('Maintenance policy per instance.'),
)

export type GoogleCloudMemcacheV1beta2MaintenancePolicy = v.InferOutput<
  typeof GoogleCloudMemcacheV1beta2MaintenancePolicySchema
>

export const GoogleCloudMemcacheV1beta2OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      cancelRequested: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      statusDetail: v.pipe(
        v.string(),
        v.description('Output only. Human-readable status of the operation, if any.'),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        v.string(),
        v.description('Output only. Server-defined resource path for the target of the operation.'),
        v.metadata({ readOnly: true }),
      ),
      verb: v.pipe(
        v.string(),
        v.description('Output only. Name of the verb executed by the operation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents the metadata of a long-running operation.'),
)

export type GoogleCloudMemcacheV1beta2OperationMetadata = v.InferOutput<
  typeof GoogleCloudMemcacheV1beta2OperationMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema = v.pipe(
  v.partial(
    v.object({
      canReschedule: v.pipe(
        v.boolean(),
        v.description(
          'This field is deprecated, and will be always set to true since reschedule can happen multiple times now. This field should not be removed until all service producers remove this for their customers.',
        ),
      ),
      endTime: v.pipe(v.string(), v.description('The scheduled end time for the maintenance.')),
      rolloutManagementPolicy: v.pipe(
        v.string(),
        v.description(
          'The rollout management policy this maintenance schedule is associated with. When doing reschedule update request, the reschedule should be against this given policy.',
        ),
      ),
      scheduleDeadlineTime: v.pipe(
        v.string(),
        v.description(
          "schedule_deadline_time is the time deadline any schedule start time cannot go beyond, including reschedule. It's normally the initial schedule start time plus maintenance window length (1 day or 1 week). Maintenance cannot be scheduled to start beyond this deadline.",
        ),
      ),
      startTime: v.pipe(v.string(), v.description('The scheduled start time for the maintenance.')),
    }),
  ),
  v.description(
    'Maintenance schedule which is exposed to customer and potentially end user, indicating published upcoming future maintenance schedule',
  ),
)

export type GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSchedule = v.InferOutput<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema
>

export const ScheduleSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description('Allows to define schedule that runs specified day of the week.'),
      ),
      duration: v.pipe(
        v.string(),
        v.description('Output only. Duration of the time window, set by service producer.'),
      ),
      startTime: v.pipe(
        TimeOfDaySchema,
        v.description('Time within the window to start the operations.'),
      ),
    }),
  ),
  v.description('Configure the schedule.'),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const WeeklyCycleSchema = v.pipe(
  v.partial(
    v.object({
      schedule: v.pipe(
        v.array(ScheduleSchema),
        v.description('User can specify multiple windows in a week. Minimum of 1 window.'),
      ),
    }),
  ),
  v.description('Time window specified for weekly operations.'),
)

export type WeeklyCycle = v.InferOutput<typeof WeeklyCycleSchema>

export const MaintenanceWindowSchema = v.pipe(
  v.partial(
    v.object({
      dailyCycle: v.pipe(DailyCycleSchema, v.description('Daily cycle.')),
      weeklyCycle: v.pipe(WeeklyCycleSchema, v.description('Weekly cycle.')),
    }),
  ),
  v.description('MaintenanceWindow definition.'),
)

export type MaintenanceWindow = v.InferOutput<typeof MaintenanceWindowSchema>

export const UpdatePolicySchema = v.pipe(
  v.partial(
    v.object({
      channel: v.pipe(
        v.picklist(['UPDATE_CHANNEL_UNSPECIFIED', 'EARLIER', 'LATER', 'WEEK1', 'WEEK2', 'WEEK5']),
        v.description('Optional. Relative scheduling channel applied to resource.'),
      ),
      denyMaintenancePeriods: v.pipe(
        v.array(DenyMaintenancePeriodSchema),
        v.description(
          'Deny Maintenance Period that is applied to resource to indicate when maintenance is forbidden. User can specify zero or more non-overlapping deny periods. Maximum number of deny_maintenance_periods expected is one.',
        ),
      ),
      window: v.pipe(
        MaintenanceWindowSchema,
        v.description(
          'Optional. Maintenance window that is applied to resources covered by this policy.',
        ),
      ),
    }),
  ),
  v.description('Maintenance policy applicable to instance updates.'),
)

export type UpdatePolicy = v.InferOutput<typeof UpdatePolicySchema>

export const MaintenancePolicySchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the resource was created.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Resource labels to represent user provided metadata. Each label is a key-value pair, where both the key and the value are arbitrary strings provided by the user.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. MaintenancePolicy name using the form: `projects/{project_id}/locations/{location_id}/maintenancePolicies/{maintenance_policy_id}` where {project_id} refers to a GCP consumer project ID, {location_id} refers to a GCP region/zone, {maintenance_policy_id} must be 1-63 characters long and match the regular expression `[a-z0-9]([-a-z0-9]*[a-z0-9])?`.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'READY', 'DELETING']),
        v.description('Optional. The state of the policy.'),
      ),
      updatePolicy: v.pipe(
        UpdatePolicySchema,
        v.description('Maintenance policy applicable to instance update.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the resource was updated.'),
      ),
    }),
  ),
  v.description('LINT.IfChange Defines policies to service maintenance events.'),
)

export type MaintenancePolicy = v.InferOutput<typeof MaintenancePolicySchema>

export const GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      exclude: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Exclude instance from maintenance. When true, rollout service will not attempt maintenance on the instance. Rollout service will include the instance in reported rollout progress as not attempted.',
        ),
      ),
      isRollback: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If the update call is triggered from rollback, set the value as true.',
        ),
      ),
      maintenancePolicies: v.pipe(
        v.record(v.string(), MaintenancePolicySchema),
        v.description(
          'Optional. The MaintenancePolicies that have been attached to the instance. The key must be of the type name of the oneof policy name defined in MaintenancePolicy, and the embedded policy must define the same policy type. For details, please refer to go/cloud-saas-mw-ug. Should not be set if maintenance_policy_names is set. If only the name is needed, then only populate MaintenancePolicy.name.',
        ),
      ),
    }),
  ),
  v.description(
    'Maintenance settings associated with instance. Allows service producers and end users to assign settings that controls maintenance on this instance.',
  ),
)

export type GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettings = v.InferOutput<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema = v.pipe(
  v.partial(
    v.object({
      values: v.pipe(
        v.array(v.string()),
        v.description("Optional. Array of string values. e.g. instance's replica information."),
      ),
    }),
  ),
  v.description('Contains notification related data.'),
)

export type GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameter = v.InferOutput<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.pipe(
        v.string(),
        v.description(
          "Type of the resource. This can be either a GCP resource or a custom one (e.g. another cloud provider's VM). For GCP compute resources use singular form of the names listed in GCP compute API documentation (https://cloud.google.com/compute/docs/reference/rest/v1/), prefixed with 'compute-', for example: 'compute-instance', 'compute-disk', 'compute-autoscaler'.",
        ),
      ),
      resourceUrl: v.pipe(
        v.string(),
        v.description(
          'URL identifying the resource, e.g. "https://www.googleapis.com/compute/v1/projects/...)".',
        ),
      ),
    }),
  ),
  v.description('Describes provisioned dataplane resources.'),
)

export type GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResource = v.InferOutput<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema = v.pipe(
  v.partial(
    v.object({
      eligible: v.pipe(
        v.boolean(),
        v.description('Whether an instance is eligible or ineligible.'),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'User-defined reason for the current value of instance eligibility. Usually, this can be directly mapped to the internal state. An empty reason is allowed.',
        ),
      ),
    }),
  ),
  v.description(
    'SloEligibility is a tuple containing eligibility value: true if an instance is eligible for SLO calculation or false if it should be excluded from all SLO-related calculations along with a user-defined reason.',
  ),
)

export type GoogleCloudSaasacceleratorManagementProvidersV1SloEligibility = v.InferOutput<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema = v.pipe(
  v.partial(
    v.object({
      eligibilities: v.pipe(
        v.record(v.string(), GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema),
        v.description(
          'An entry in the eligibilities map specifies an eligibility for a particular SLI for the given instance. The SLI key in the name must be a valid SLI name specified in the Eligibility Exporter binary flags otherwise an error will be emitted by Eligibility Exporter and the oncaller will be alerted. If an SLI has been defined in the binary flags but the eligibilities map does not contain it, the corresponding SLI time series will not be emitted by the Eligibility Exporter. This ensures a smooth rollout and compatibility between the data produced by different versions of the Eligibility Exporters. If eligibilities map contains a key for an SLI which has not been declared in the binary flags, there will be an error message emitted in the Eligibility Exporter log and the metric for the SLI in question will not be emitted.',
        ),
      ),
    }),
  ),
  v.description('PerSliSloEligibility is a mapping from an SLI name to eligibility.'),
)

export type GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibility = v.InferOutput<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        v.string(),
        v.description('The location of the node, if different from instance location.'),
      ),
      nodeId: v.pipe(
        v.string(),
        v.description('The id of the node. This should be equal to SaasInstanceNode.node_id.'),
      ),
      perSliEligibility: v.pipe(
        GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema,
        v.description(
          'If present, this will override eligibility for the node coming from instance or exclusions for specified SLIs.',
        ),
      ),
    }),
  ),
  v.description(
    'Node information for custom per-node SLO implementations. SSA does not support per-node SLO, but producers can populate per-node information in SloMetadata for custom precomputations. SSA Eligibility Exporter will emit per-node metric based on this information.',
  ),
)

export type GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadata = v.InferOutput<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema = v.pipe(
  v.partial(
    v.object({
      nodes: v.pipe(
        v.array(GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema),
        v.description(
          'Optional. List of nodes. Some producers need to use per-node metadata to calculate SLO. This field allows such producers to publish per-node SLO meta data, which will be consumed by SSA Eligibility Exporter and published in the form of per node metric to Monarch.',
        ),
      ),
      perSliEligibility: v.pipe(
        GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema,
        v.description(
          'Optional. Multiple per-instance SLI eligibilities which apply for individual SLIs.',
        ),
      ),
      tier: v.pipe(
        v.string(),
        v.description(
          'Name of the SLO tier the Instance belongs to. This name will be expected to match the tiers specified in the service SLO configuration. Field is mandatory and must not be empty.',
        ),
      ),
    }),
  ),
  v.description(
    'SloMetadata contains resources required for proper SLO classification of the instance.',
  ),
)

export type GoogleCloudSaasacceleratorManagementProvidersV1SloMetadata = v.InferOutput<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1InstanceSchema = v.pipe(
  v.partial(
    v.object({
      consumerDefinedName: v.pipe(
        v.string(),
        v.description(
          'consumer_defined_name is the name of the instance set by the service consumers. Generally this is different from the `name` field which reperesents the system-assigned id of the instance which the service consumers do not recognize. This is a required field for tenants onboarding to Maintenance Window notifications (go/slm-rollout-maintenance-policies#prerequisites).',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      instanceType: v.pipe(
        v.string(),
        v.description(
          "Optional. The instance_type of this instance of format: projects/{project_number}/locations/{location_id}/instanceTypes/{instance_type_id}. Instance Type represents a high-level tier or SKU of the service that this instance belong to. When enabled(eg: Maintenance Rollout), Rollout uses 'instance_type' along with 'software_versions' to determine whether instance needs an update or not.",
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Resource labels to represent user provided metadata. Each label is a key-value pair, where both the key and the value are arbitrary strings provided by the user.',
        ),
      ),
      maintenancePolicyNames: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. The MaintenancePolicies that have been attached to the instance. The key must be of the type name of the oneof policy name defined in MaintenancePolicy, and the referenced policy must define the same policy type. For details, please refer to go/cloud-saas-mw-ug. Should not be set if maintenance_settings.maintenance_policies is set.',
        ),
      ),
      maintenanceSchedules: v.pipe(
        v.record(
          v.string(),
          GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema,
        ),
        v.description(
          'The MaintenanceSchedule contains the scheduling information of published maintenance schedule with same key as software_versions.',
        ),
      ),
      maintenanceSettings: v.pipe(
        GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema,
        v.description('Optional. The MaintenanceSettings associated with instance.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Unique name of the resource. It uses the form: `projects/{project_number}/locations/{location_id}/instances/{instance_id}` Note: This name is passed, stored and logged across the rollout system. So use of consumer project_id or any other consumer PII in the name is strongly discouraged for wipeout (go/wipeout) compliance. See go/elysium/project_ids#storage-guidance for more details.',
        ),
      ),
      notificationParameters: v.pipe(
        v.record(
          v.string(),
          GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema,
        ),
        v.description(
          'Optional. notification_parameter are information that service producers may like to include that is not relevant to Rollout. This parameter will only be passed to Gamma and Cloud Logging for notification/logging purpose.',
        ),
      ),
      producerMetadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Output only. Custom string attributes used primarily to expose producer-specific information in monitoring dashboards. See go/get-instance-metadata.',
        ),
        v.metadata({ readOnly: true }),
      ),
      provisionedResources: v.pipe(
        v.array(GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema),
        v.description(
          'Output only. The list of data plane resources provisioned for this instance, e.g. compute VMs. See go/get-instance-metadata.',
        ),
        v.metadata({ readOnly: true }),
      ),
      slmInstanceTemplate: v.pipe(
        v.string(),
        v.description(
          "Link to the SLM instance template. Only populated when updating SLM instances via SSA's Actuation service adaptor. Service producers with custom control plane (e.g. Cloud SQL) doesn't need to populate this field. Instead they should use software_versions.",
        ),
      ),
      sloMetadata: v.pipe(
        GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema,
        v.description(
          'Output only. SLO metadata for instance classification in the Standardized dataplane SLO platform. See go/cloud-ssa-standard-slo for feature description.',
        ),
        v.metadata({ readOnly: true }),
      ),
      softwareVersions: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Software versions that are used to deploy this instance. This can be mutated by rollout services.',
        ),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'CREATING',
          'READY',
          'UPDATING',
          'REPAIRING',
          'DELETING',
          'ERROR',
        ]),
        v.description(
          "Output only. Current lifecycle state of the resource (e.g. if it's being created or ready to use).",
        ),
        v.metadata({ readOnly: true }),
      ),
      tenantProjectId: v.pipe(
        v.string(),
        v.description(
          'Output only. ID of the associated GCP tenant project. See go/get-instance-metadata.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when the resource was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Instance represents the interface for SLM services to actuate the state of control plane resources. Example Instance in JSON, where consumer-project-number=123456, producer-project-id=cloud-sql: ```json Instance: { "name": "projects/123456/locations/us-east1/instances/prod-instance", "create_time": { "seconds": 1526406431, }, "labels": { "env": "prod", "foo": "bar" }, "state": READY, "software_versions": { "software_update": "cloud-sql-09-28-2018", }, "maintenance_policy_names": { "UpdatePolicy": "projects/123456/locations/us-east1/maintenancePolicies/prod-update-policy", } "tenant_project_id": "cloud-sql-test-tenant", "producer_metadata": { "cloud-sql-tier": "basic", "cloud-sql-instance-size": "1G", }, "provisioned_resources": [ { "resource-type": "compute-instance", "resource-url": "https://www.googleapis.com/compute/v1/projects/cloud-sql/zones/us-east1-b/instances/vm-1", } ], "maintenance_schedules": { "csa_rollout": { "start_time": { "seconds": 1526406431, }, "end_time": { "seconds": 1535406431, }, }, "ncsa_rollout": { "start_time": { "seconds": 1526406431, }, "end_time": { "seconds": 1535406431, }, } }, "consumer_defined_name": "my-sql-instance1", } ``` LINT.IfChange',
  ),
)

export type GoogleCloudSaasacceleratorManagementProvidersV1Instance = v.InferOutput<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1InstanceSchema
>

export const InstanceMessageSchema = v.partial(
  v.object({
    code: v.pipe(
      v.picklist(['CODE_UNSPECIFIED', 'ZONE_DISTRIBUTION_UNBALANCED']),
      v.description('A code that correspond to one type of user-facing message.'),
    ),
    message: v.pipe(
      v.string(),
      v.description('Message on memcached instance which will be exposed to users.'),
    ),
  }),
)

export type InstanceMessage = v.InferOutput<typeof InstanceMessageSchema>

export const MaintenanceScheduleSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The end time of any upcoming scheduled maintenance for this instance.',
        ),
        v.metadata({ readOnly: true }),
      ),
      scheduleDeadlineTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The deadline that the maintenance schedule start time can not go beyond, including reschedule.',
        ),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The start time of any upcoming scheduled maintenance for this instance.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Upcoming maintenance schedule.'),
)

export type MaintenanceSchedule = v.InferOutput<typeof MaintenanceScheduleSchema>

export const MemcacheParametersSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Output only. The unique ID associated with this set of parameters. Users can use this id to determine if the parameters associated with the instance differ from the parameters associated with the nodes. A discrepancy between parameter ids can inform users that they may need to take action to apply parameters on nodes.',
      ),
      v.metadata({ readOnly: true }),
    ),
    params: v.pipe(
      v.record(v.string(), v.string()),
      v.description('User defined set of parameters to use in the memcached process.'),
    ),
  }),
)

export type MemcacheParameters = v.InferOutput<typeof MemcacheParametersSchema>

export const NodeSchema = v.partial(
  v.object({
    host: v.pipe(
      v.string(),
      v.description(
        'Output only. Hostname or IP address of the Memcached node used by the clients to connect to the Memcached server on this node.',
      ),
      v.metadata({ readOnly: true }),
    ),
    nodeId: v.pipe(
      v.string(),
      v.description(
        'Output only. Identifier of the Memcached node. The node id does not include project or location like the Memcached instance name.',
      ),
      v.metadata({ readOnly: true }),
    ),
    parameters: v.pipe(
      MemcacheParametersSchema,
      v.description('User defined parameters currently applied to the node.'),
    ),
    port: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Output only. The port number of the Memcached server on this node.'),
      v.metadata({ readOnly: true }),
    ),
    state: v.pipe(
      v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING', 'UPDATING']),
      v.description('Output only. Current state of the Memcached node.'),
      v.metadata({ readOnly: true }),
    ),
    updateAvailable: v.pipe(
      v.boolean(),
      v.description('Output only. Returns true if there is an update waiting to be applied'),
      v.metadata({ readOnly: true }),
    ),
    zone: v.pipe(
      v.string(),
      v.description('Output only. Location (GCP Zone) for the Memcached node.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeConfigSchema = v.pipe(
  v.partial(
    v.object({
      cpuCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. Number of cpus per Memcached node.'),
      ),
      memorySizeMb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. Memory size in MiB for each Memcached node.'),
      ),
    }),
  ),
  v.description('Configuration for a Memcached Node.'),
)

export type NodeConfig = v.InferOutput<typeof NodeConfigSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      authorizedNetwork: v.pipe(
        v.string(),
        v.description(
          'The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the instance was created.'),
        v.metadata({ readOnly: true }),
      ),
      discoveryEndpoint: v.pipe(
        v.string(),
        v.description('Output only. Endpoint for the Discovery API.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'User provided name for the instance, which is only used for display purposes. Cannot be more than 80 characters.',
        ),
      ),
      instanceMessages: v.pipe(
        v.array(InstanceMessageSchema),
        v.description(
          'List of messages that describe the current state of the Memcached instance.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
        ),
      ),
      maintenancePolicy: v.pipe(
        GoogleCloudMemcacheV1beta2MaintenancePolicySchema,
        v.description(
          'The maintenance policy for the instance. If not provided, the maintenance event will be performed based on Memorystore internal rollout schedule.',
        ),
      ),
      maintenanceSchedule: v.pipe(
        MaintenanceScheduleSchema,
        v.description('Output only. Published maintenance schedule.'),
        v.metadata({ readOnly: true }),
      ),
      memcacheFullVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. The full version of memcached server running on this instance. System automatically determines the full memcached version for an instance based on the input MemcacheVersion. The full version format will be "memcached-1.5.16".',
        ),
        v.metadata({ readOnly: true }),
      ),
      memcacheNodes: v.pipe(
        v.array(NodeSchema),
        v.description(
          'Output only. List of Memcached nodes. Refer to Node message for more details.',
        ),
        v.metadata({ readOnly: true }),
      ),
      memcacheVersion: v.pipe(
        v.picklist(['MEMCACHE_VERSION_UNSPECIFIED', 'MEMCACHE_1_5']),
        v.description(
          'The major version of Memcached software. If not provided, latest supported version will be used. Currently the latest supported major version is `MEMCACHE_1_5`. The minor version will be automatically determined by our system based on the latest supported minor version.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Memcached instances are managed and addressed at the regional level so `location_id` here refers to a Google Cloud region; however, users may choose which zones Memcached nodes should be provisioned in within an instance. Refer to zones field for more details.',
        ),
      ),
      nodeConfig: v.pipe(
        NodeConfigSchema,
        v.description('Required. Configuration for Memcached nodes.'),
      ),
      nodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. Number of nodes in the Memcached instance.'),
      ),
      parameters: v.pipe(
        MemcacheParametersSchema,
        v.description('User defined parameters to apply to the memcached process on each node.'),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'CREATING',
          'READY',
          'UPDATING',
          'DELETING',
          'PERFORMING_MAINTENANCE',
        ]),
        v.description('Output only. The state of this Memcached instance.'),
        v.metadata({ readOnly: true }),
      ),
      updateAvailable: v.pipe(
        v.boolean(),
        v.description('Output only. Returns true if there is an update waiting to be applied'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time the instance was updated.'),
        v.metadata({ readOnly: true }),
      ),
      zones: v.pipe(
        v.array(v.string()),
        v.description(
          'Zones in which Memcached nodes should be provisioned. Memcached nodes will be equally distributed across these zones. If not provided, the service will by default create nodes in all zones in the region for the instance.',
        ),
      ),
    }),
  ),
  v.description('A Memorystore for Memcached instance'),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const ListInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      resources: v.pipe(
        v.array(InstanceSchema),
        v.description(
          'A list of Memcached instances in the project in the specified location, or across all locations. If the `location_id` in the parent field of the request is "-", all regions available to the project are queried, and the results aggregated.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response for ListInstances.'),
)

export type ListInstancesResponse = v.InferOutput<typeof ListInstancesResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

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

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const ZoneMetadataSchema = v.partial(v.object({}))

export type ZoneMetadata = v.InferOutput<typeof ZoneMetadataSchema>

export const LocationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      availableZones: v.pipe(
        v.record(v.string(), ZoneMetadataSchema),
        v.description(
          'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in the `zones` field when creating a Memcached instance.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Metadata for the given google.cloud.location.Location.'),
)

export type LocationMetadata = v.InferOutput<typeof LocationMetadataSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      cancelRequested: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      statusDetail: v.pipe(
        v.string(),
        v.description('Output only. Human-readable status of the operation, if any.'),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        v.string(),
        v.description('Output only. Server-defined resource path for the target of the operation.'),
        v.metadata({ readOnly: true }),
      ),
      verb: v.pipe(
        v.string(),
        v.description('Output only. Name of the verb executed by the operation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents the metadata of a long-running operation.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const RescheduleMaintenanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      rescheduleType: v.pipe(
        v.picklist([
          'RESCHEDULE_TYPE_UNSPECIFIED',
          'IMMEDIATE',
          'NEXT_AVAILABLE_WINDOW',
          'SPECIFIC_TIME',
        ]),
        v.description(
          'Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.',
        ),
      ),
      scheduleTime: v.pipe(
        v.string(),
        v.description(
          'Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      ),
    }),
  ),
  v.description('Request for RescheduleMaintenance.'),
)

export type RescheduleMaintenanceRequest = v.InferOutput<typeof RescheduleMaintenanceRequestSchema>

export const UpdateParametersRequestSchema = v.pipe(
  v.partial(
    v.object({
      parameters: v.pipe(
        MemcacheParametersSchema,
        v.description('The parameters to apply to the instance.'),
      ),
      updateMask: v.pipe(v.string(), v.description('Required. Mask of fields to update.')),
    }),
  ),
  v.description('Request for UpdateParameters.'),
)

export type UpdateParametersRequest = v.InferOutput<typeof UpdateParametersRequestSchema>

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

export const postV1beta2InstanceApplySoftwareUpdateHandler = defineHandler({
  param: v.object({ instance: v.string() }),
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
  json: ApplySoftwareUpdateRequestSchema,
  response: OperationSchema,
})

export const postV1beta2InstanceRescheduleMaintenanceHandler = defineHandler({
  param: v.object({ instance: v.string() }),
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
  json: RescheduleMaintenanceRequestSchema,
  response: OperationSchema,
})

export const getV1beta2NameHandler = defineHandler({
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
    }),
  ),
  response: OperationSchema,
})

export const deleteV1beta2NameHandler = defineHandler({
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
    }),
  ),
  response: EmptySchema,
})

export const patchV1beta2NameHandler = defineHandler({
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
      updateMask: v.string(),
    }),
  ),
  json: InstanceSchema,
  response: OperationSchema,
})

export const getV1beta2NameLocationsHandler = defineHandler({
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
      filter: v.string(),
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
  response: ListLocationsResponseSchema,
})

export const getV1beta2NameOperationsHandler = defineHandler({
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
      filter: v.string(),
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
  response: ListOperationsResponseSchema,
})

export const postV1beta2NameApplyParametersHandler = defineHandler({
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
    }),
  ),
  json: ApplyParametersRequestSchema,
  response: OperationSchema,
})

export const postV1beta2NameCancelHandler = defineHandler({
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
    }),
  ),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const patchV1beta2NameUpdateParametersHandler = defineHandler({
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
    }),
  ),
  json: UpdateParametersRequestSchema,
  response: OperationSchema,
})

export const getV1beta2ParentInstancesHandler = defineHandler({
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
  response: ListInstancesResponseSchema,
})

export const postV1beta2ParentInstancesHandler = defineHandler({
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
      instanceId: v.string(),
    }),
  ),
  json: InstanceSchema,
  response: OperationSchema,
})
