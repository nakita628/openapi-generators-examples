import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApplyParametersRequestSchema = z
  .object({
    applyAll: z
      .boolean()
      .meta({
        description:
          'Whether to apply instance-level parameter group to all nodes. If set to true, users are restricted from specifying individual nodes, and `ApplyParameters` updates all nodes within the instance.',
      })
      .exactOptional(),
    nodeIds: z
      .array(z.string())
      .meta({ description: 'Nodes to which the instance-level parameter group is applied.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for ApplyParameters.' })

export type ApplyParametersRequest = z.infer<typeof ApplyParametersRequestSchema>

export const ApplySoftwareUpdateRequestSchema = z
  .object({
    applyAll: z
      .boolean()
      .meta({
        description:
          'Whether to apply the update to all nodes. If set to true, will explicitly restrict users from specifying any nodes, and apply software update to all nodes (where applicable) within the instance.',
      })
      .exactOptional(),
    nodeIds: z
      .array(z.string())
      .meta({
        description:
          'Nodes to which we should apply the update to. Note all the selected nodes are updated in parallel.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for ApplySoftwareUpdate.' })

export type ApplySoftwareUpdateRequest = z.infer<typeof ApplySoftwareUpdateRequestSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const TimeOfDaySchema = z
  .object({
    hours: z
      .int32()
      .meta({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({ description: 'Minutes of hour of day. Must be from 0 to 59.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({ description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.' })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  })

export type TimeOfDay = z.infer<typeof TimeOfDaySchema>

export const DailyCycleSchema = z
  .object({
    duration: z
      .string()
      .meta({ description: 'Output only. Duration of the time window, set by service producer.' })
      .exactOptional(),
    startTime: TimeOfDaySchema.meta({
      description: 'Time within the day to start the operations.',
    }).exactOptional(),
  })
  .meta({ description: 'Time window specified for daily operations.' })

export type DailyCycle = z.infer<typeof DailyCycleSchema>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const DenyMaintenancePeriodSchema = z
  .object({
    endDate: DateSchema.meta({
      description:
        'Deny period end date. This can be: * A full date, with non-zero year, month and day values. * A month and day value, with a zero year. Allows recurring deny periods each year. Date matching this period will have to be before the end.',
    }).exactOptional(),
    startDate: DateSchema.meta({
      description:
        'Deny period start date. This can be: * A full date, with non-zero year, month and day values. * A month and day value, with a zero year. Allows recurring deny periods each year. Date matching this period will have to be the same or after the start.',
    }).exactOptional(),
    time: TimeOfDaySchema.meta({
      description:
        'Time in UTC when the Blackout period starts on start_date and ends on end_date. This can be: * Full time. * All zeros for 00:00:00 UTC',
    }).exactOptional(),
  })
  .meta({
    description:
      'DenyMaintenancePeriod definition. Maintenance is forbidden within the deny period. The start_date must be less than the end_date.',
  })

export type DenyMaintenancePeriod = z.infer<typeof DenyMaintenancePeriodSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GoogleCloudMemcacheV1beta2ZoneMetadataSchema = z.object({})

export type GoogleCloudMemcacheV1beta2ZoneMetadata = z.infer<
  typeof GoogleCloudMemcacheV1beta2ZoneMetadataSchema
>

export const GoogleCloudMemcacheV1beta2LocationMetadataSchema = z
  .object({
    availableZones: z
      .record(z.string(), GoogleCloudMemcacheV1beta2ZoneMetadataSchema)
      .meta({
        description:
          'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in the `zones` field when creating a Memcached instance.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for the given google.cloud.location.Location.' })

export type GoogleCloudMemcacheV1beta2LocationMetadata = z.infer<
  typeof GoogleCloudMemcacheV1beta2LocationMetadataSchema
>

export const WeeklyMaintenanceWindowSchema = z
  .object({
    day: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({
        description: 'Required. Allows to define schedule that runs specified day of the week.',
      })
      .exactOptional(),
    duration: z
      .string()
      .meta({ description: 'Required. Duration of the time window.' })
      .exactOptional(),
    startTime: TimeOfDaySchema.meta({
      description: 'Required. Start time of the window in UTC.',
    }).exactOptional(),
  })
  .meta({ description: 'Time window specified for weekly operations.' })

export type WeeklyMaintenanceWindow = z.infer<typeof WeeklyMaintenanceWindowSchema>

export const GoogleCloudMemcacheV1beta2MaintenancePolicySchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the policy was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time when the policy was updated.', readOnly: true })
      .exactOptional(),
    weeklyMaintenanceWindow: z
      .array(WeeklyMaintenanceWindowSchema)
      .meta({
        description:
          'Required. Maintenance window that is applied to resources covered by this policy. Minimum 1. For the current version, the maximum number of weekly_maintenance_windows is expected to be one.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Maintenance policy per instance.' })

export type GoogleCloudMemcacheV1beta2MaintenancePolicy = z.infer<
  typeof GoogleCloudMemcacheV1beta2MaintenancePolicySchema
>

export const GoogleCloudMemcacheV1beta2OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time when the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. Time when the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of a long-running operation.' })

export type GoogleCloudMemcacheV1beta2OperationMetadata = z.infer<
  typeof GoogleCloudMemcacheV1beta2OperationMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema = z
  .object({
    canReschedule: z
      .boolean()
      .meta({
        description:
          'This field is deprecated, and will be always set to true since reschedule can happen multiple times now. This field should not be removed until all service producers remove this for their customers.',
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The scheduled end time for the maintenance.' })
      .exactOptional(),
    rolloutManagementPolicy: z
      .string()
      .meta({
        description:
          'The rollout management policy this maintenance schedule is associated with. When doing reschedule update request, the reschedule should be against this given policy.',
      })
      .exactOptional(),
    scheduleDeadlineTime: z
      .string()
      .meta({
        description:
          "schedule_deadline_time is the time deadline any schedule start time cannot go beyond, including reschedule. It's normally the initial schedule start time plus maintenance window length (1 day or 1 week). Maintenance cannot be scheduled to start beyond this deadline.",
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The scheduled start time for the maintenance.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Maintenance schedule which is exposed to customer and potentially end user, indicating published upcoming future maintenance schedule',
  })

export type GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSchedule = z.infer<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema
>

export const ScheduleSchema = z
  .object({
    day: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({ description: 'Allows to define schedule that runs specified day of the week.' })
      .exactOptional(),
    duration: z
      .string()
      .meta({ description: 'Output only. Duration of the time window, set by service producer.' })
      .exactOptional(),
    startTime: TimeOfDaySchema.meta({
      description: 'Time within the window to start the operations.',
    }).exactOptional(),
  })
  .meta({ description: 'Configure the schedule.' })

export type Schedule = z.infer<typeof ScheduleSchema>

export const WeeklyCycleSchema = z
  .object({
    schedule: z
      .array(ScheduleSchema)
      .meta({ description: 'User can specify multiple windows in a week. Minimum of 1 window.' })
      .exactOptional(),
  })
  .meta({ description: 'Time window specified for weekly operations.' })

export type WeeklyCycle = z.infer<typeof WeeklyCycleSchema>

export const MaintenanceWindowSchema = z
  .object({
    dailyCycle: DailyCycleSchema.meta({ description: 'Daily cycle.' }).exactOptional(),
    weeklyCycle: WeeklyCycleSchema.meta({ description: 'Weekly cycle.' }).exactOptional(),
  })
  .meta({ description: 'MaintenanceWindow definition.' })

export type MaintenanceWindow = z.infer<typeof MaintenanceWindowSchema>

export const UpdatePolicySchema = z
  .object({
    channel: z
      .enum(['UPDATE_CHANNEL_UNSPECIFIED', 'EARLIER', 'LATER', 'WEEK1', 'WEEK2', 'WEEK5'])
      .meta({ description: 'Optional. Relative scheduling channel applied to resource.' })
      .exactOptional(),
    denyMaintenancePeriods: z
      .array(DenyMaintenancePeriodSchema)
      .meta({
        description:
          'Deny Maintenance Period that is applied to resource to indicate when maintenance is forbidden. User can specify zero or more non-overlapping deny periods. Maximum number of deny_maintenance_periods expected is one.',
      })
      .exactOptional(),
    window: MaintenanceWindowSchema.meta({
      description:
        'Optional. Maintenance window that is applied to resources covered by this policy.',
    }).exactOptional(),
  })
  .meta({ description: 'Maintenance policy applicable to instance updates.' })

export type UpdatePolicy = z.infer<typeof UpdatePolicySchema>

export const MaintenancePolicySchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the resource was created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Resource labels to represent user provided metadata. Each label is a key-value pair, where both the key and the value are arbitrary strings provided by the user.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. MaintenancePolicy name using the form: `projects/{project_id}/locations/{location_id}/maintenancePolicies/{maintenance_policy_id}` where {project_id} refers to a GCP consumer project ID, {location_id} refers to a GCP region/zone, {maintenance_policy_id} must be 1-63 characters long and match the regular expression `[a-z0-9]([-a-z0-9]*[a-z0-9])?`.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'READY', 'DELETING'])
      .meta({ description: 'Optional. The state of the policy.' })
      .exactOptional(),
    updatePolicy: UpdatePolicySchema.meta({
      description: 'Maintenance policy applicable to instance update.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time when the resource was updated.' })
      .exactOptional(),
  })
  .meta({ description: 'LINT.IfChange Defines policies to service maintenance events.' })

export type MaintenancePolicy = z.infer<typeof MaintenancePolicySchema>

export const GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema = z
  .object({
    exclude: z
      .boolean()
      .meta({
        description:
          'Optional. Exclude instance from maintenance. When true, rollout service will not attempt maintenance on the instance. Rollout service will include the instance in reported rollout progress as not attempted.',
      })
      .exactOptional(),
    isRollback: z
      .boolean()
      .meta({
        description:
          'Optional. If the update call is triggered from rollback, set the value as true.',
      })
      .exactOptional(),
    maintenancePolicies: z
      .record(z.string(), MaintenancePolicySchema)
      .meta({
        description:
          'Optional. The MaintenancePolicies that have been attached to the instance. The key must be of the type name of the oneof policy name defined in MaintenancePolicy, and the embedded policy must define the same policy type. For details, please refer to go/cloud-saas-mw-ug. Should not be set if maintenance_policy_names is set. If only the name is needed, then only populate MaintenancePolicy.name.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Maintenance settings associated with instance. Allows service producers and end users to assign settings that controls maintenance on this instance.',
  })

export type GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettings = z.infer<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema = z
  .object({
    values: z
      .array(z.string())
      .meta({
        description: "Optional. Array of string values. e.g. instance's replica information.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains notification related data.' })

export type GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameter = z.infer<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema = z
  .object({
    resourceType: z
      .string()
      .meta({
        description:
          "Type of the resource. This can be either a GCP resource or a custom one (e.g. another cloud provider's VM). For GCP compute resources use singular form of the names listed in GCP compute API documentation (https://cloud.google.com/compute/docs/reference/rest/v1/), prefixed with 'compute-', for example: 'compute-instance', 'compute-disk', 'compute-autoscaler'.",
      })
      .exactOptional(),
    resourceUrl: z
      .string()
      .meta({
        description:
          'URL identifying the resource, e.g. "https://www.googleapis.com/compute/v1/projects/...)".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes provisioned dataplane resources.' })

export type GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResource = z.infer<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema = z
  .object({
    eligible: z
      .boolean()
      .meta({ description: 'Whether an instance is eligible or ineligible.' })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'User-defined reason for the current value of instance eligibility. Usually, this can be directly mapped to the internal state. An empty reason is allowed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'SloEligibility is a tuple containing eligibility value: true if an instance is eligible for SLO calculation or false if it should be excluded from all SLO-related calculations along with a user-defined reason.',
  })

export type GoogleCloudSaasacceleratorManagementProvidersV1SloEligibility = z.infer<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema = z
  .object({
    eligibilities: z
      .record(z.string(), GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema)
      .meta({
        description:
          'An entry in the eligibilities map specifies an eligibility for a particular SLI for the given instance. The SLI key in the name must be a valid SLI name specified in the Eligibility Exporter binary flags otherwise an error will be emitted by Eligibility Exporter and the oncaller will be alerted. If an SLI has been defined in the binary flags but the eligibilities map does not contain it, the corresponding SLI time series will not be emitted by the Eligibility Exporter. This ensures a smooth rollout and compatibility between the data produced by different versions of the Eligibility Exporters. If eligibilities map contains a key for an SLI which has not been declared in the binary flags, there will be an error message emitted in the Eligibility Exporter log and the metric for the SLI in question will not be emitted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'PerSliSloEligibility is a mapping from an SLI name to eligibility.' })

export type GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibility = z.infer<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema = z
  .object({
    location: z
      .string()
      .meta({ description: 'The location of the node, if different from instance location.' })
      .exactOptional(),
    nodeId: z
      .string()
      .meta({
        description: 'The id of the node. This should be equal to SaasInstanceNode.node_id.',
      })
      .exactOptional(),
    perSliEligibility:
      GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema.meta({
        description:
          'If present, this will override eligibility for the node coming from instance or exclusions for specified SLIs.',
      }).exactOptional(),
  })
  .meta({
    description:
      'Node information for custom per-node SLO implementations. SSA does not support per-node SLO, but producers can populate per-node information in SloMetadata for custom precomputations. SSA Eligibility Exporter will emit per-node metric based on this information.',
  })

export type GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadata = z.infer<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema = z
  .object({
    nodes: z
      .array(GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema)
      .meta({
        description:
          'Optional. List of nodes. Some producers need to use per-node metadata to calculate SLO. This field allows such producers to publish per-node SLO meta data, which will be consumed by SSA Eligibility Exporter and published in the form of per node metric to Monarch.',
      })
      .exactOptional(),
    perSliEligibility:
      GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema.meta({
        description:
          'Optional. Multiple per-instance SLI eligibilities which apply for individual SLIs.',
      }).exactOptional(),
    tier: z
      .string()
      .meta({
        description:
          'Name of the SLO tier the Instance belongs to. This name will be expected to match the tiers specified in the service SLO configuration. Field is mandatory and must not be empty.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'SloMetadata contains resources required for proper SLO classification of the instance.',
  })

export type GoogleCloudSaasacceleratorManagementProvidersV1SloMetadata = z.infer<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1InstanceSchema = z
  .object({
    consumerDefinedName: z
      .string()
      .meta({
        description:
          'consumer_defined_name is the name of the instance set by the service consumers. Generally this is different from the `name` field which reperesents the system-assigned id of the instance which the service consumers do not recognize. This is a required field for tenants onboarding to Maintenance Window notifications (go/slm-rollout-maintenance-policies#prerequisites).',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp when the resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    instanceType: z
      .string()
      .meta({
        description:
          "Optional. The instance_type of this instance of format: projects/{project_number}/locations/{location_id}/instanceTypes/{instance_type_id}. Instance Type represents a high-level tier or SKU of the service that this instance belong to. When enabled(eg: Maintenance Rollout), Rollout uses 'instance_type' along with 'software_versions' to determine whether instance needs an update or not.",
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Resource labels to represent user provided metadata. Each label is a key-value pair, where both the key and the value are arbitrary strings provided by the user.',
      })
      .exactOptional(),
    maintenancePolicyNames: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The MaintenancePolicies that have been attached to the instance. The key must be of the type name of the oneof policy name defined in MaintenancePolicy, and the referenced policy must define the same policy type. For details, please refer to go/cloud-saas-mw-ug. Should not be set if maintenance_settings.maintenance_policies is set.',
      })
      .exactOptional(),
    maintenanceSchedules: z
      .record(z.string(), GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema)
      .meta({
        description:
          'The MaintenanceSchedule contains the scheduling information of published maintenance schedule with same key as software_versions.',
      })
      .exactOptional(),
    maintenanceSettings:
      GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema.meta({
        description: 'Optional. The MaintenanceSettings associated with instance.',
      }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Unique name of the resource. It uses the form: `projects/{project_number}/locations/{location_id}/instances/{instance_id}` Note: This name is passed, stored and logged across the rollout system. So use of consumer project_id or any other consumer PII in the name is strongly discouraged for wipeout (go/wipeout) compliance. See go/elysium/project_ids#storage-guidance for more details.',
      })
      .exactOptional(),
    notificationParameters: z
      .record(
        z.string(),
        GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema,
      )
      .meta({
        description:
          'Optional. notification_parameter are information that service producers may like to include that is not relevant to Rollout. This parameter will only be passed to Gamma and Cloud Logging for notification/logging purpose.',
      })
      .exactOptional(),
    producerMetadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Output only. Custom string attributes used primarily to expose producer-specific information in monitoring dashboards. See go/get-instance-metadata.',
        readOnly: true,
      })
      .exactOptional(),
    provisionedResources: z
      .array(GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema)
      .meta({
        description:
          'Output only. The list of data plane resources provisioned for this instance, e.g. compute VMs. See go/get-instance-metadata.',
        readOnly: true,
      })
      .exactOptional(),
    slmInstanceTemplate: z
      .string()
      .meta({
        description:
          "Link to the SLM instance template. Only populated when updating SLM instances via SSA's Actuation service adaptor. Service producers with custom control plane (e.g. Cloud SQL) doesn't need to populate this field. Instead they should use software_versions.",
      })
      .exactOptional(),
    sloMetadata: GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema.meta({
      description:
        'Output only. SLO metadata for instance classification in the Standardized dataplane SLO platform. See go/cloud-ssa-standard-slo for feature description.',
      readOnly: true,
    }).exactOptional(),
    softwareVersions: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Software versions that are used to deploy this instance. This can be mutated by rollout services.',
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'CREATING',
        'READY',
        'UPDATING',
        'REPAIRING',
        'DELETING',
        'ERROR',
      ])
      .meta({
        description:
          "Output only. Current lifecycle state of the resource (e.g. if it's being created or ready to use).",
        readOnly: true,
      })
      .exactOptional(),
    tenantProjectId: z
      .string()
      .meta({
        description:
          'Output only. ID of the associated GCP tenant project. See go/get-instance-metadata.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp when the resource was last modified.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Instance represents the interface for SLM services to actuate the state of control plane resources. Example Instance in JSON, where consumer-project-number=123456, producer-project-id=cloud-sql: ```json Instance: { "name": "projects/123456/locations/us-east1/instances/prod-instance", "create_time": { "seconds": 1526406431, }, "labels": { "env": "prod", "foo": "bar" }, "state": READY, "software_versions": { "software_update": "cloud-sql-09-28-2018", }, "maintenance_policy_names": { "UpdatePolicy": "projects/123456/locations/us-east1/maintenancePolicies/prod-update-policy", } "tenant_project_id": "cloud-sql-test-tenant", "producer_metadata": { "cloud-sql-tier": "basic", "cloud-sql-instance-size": "1G", }, "provisioned_resources": [ { "resource-type": "compute-instance", "resource-url": "https://www.googleapis.com/compute/v1/projects/cloud-sql/zones/us-east1-b/instances/vm-1", } ], "maintenance_schedules": { "csa_rollout": { "start_time": { "seconds": 1526406431, }, "end_time": { "seconds": 1535406431, }, }, "ncsa_rollout": { "start_time": { "seconds": 1526406431, }, "end_time": { "seconds": 1535406431, }, } }, "consumer_defined_name": "my-sql-instance1", } ``` LINT.IfChange',
  })

export type GoogleCloudSaasacceleratorManagementProvidersV1Instance = z.infer<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1InstanceSchema
>

export const InstanceMessageSchema = z.object({
  code: z
    .enum(['CODE_UNSPECIFIED', 'ZONE_DISTRIBUTION_UNBALANCED'])
    .meta({ description: 'A code that correspond to one type of user-facing message.' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Message on memcached instance which will be exposed to users.' })
    .exactOptional(),
})

export type InstanceMessage = z.infer<typeof InstanceMessageSchema>

export const MaintenanceScheduleSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'Output only. The end time of any upcoming scheduled maintenance for this instance.',
        readOnly: true,
      })
      .exactOptional(),
    scheduleDeadlineTime: z
      .string()
      .meta({
        description:
          'Output only. The deadline that the maintenance schedule start time can not go beyond, including reschedule.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Output only. The start time of any upcoming scheduled maintenance for this instance.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Upcoming maintenance schedule.' })

export type MaintenanceSchedule = z.infer<typeof MaintenanceScheduleSchema>

export const MemcacheParametersSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'Output only. The unique ID associated with this set of parameters. Users can use this id to determine if the parameters associated with the instance differ from the parameters associated with the nodes. A discrepancy between parameter ids can inform users that they may need to take action to apply parameters on nodes.',
      readOnly: true,
    })
    .exactOptional(),
  params: z
    .record(z.string(), z.string())
    .meta({ description: 'User defined set of parameters to use in the memcached process.' })
    .exactOptional(),
})

export type MemcacheParameters = z.infer<typeof MemcacheParametersSchema>

export const NodeSchema = z.object({
  host: z
    .string()
    .meta({
      description:
        'Output only. Hostname or IP address of the Memcached node used by the clients to connect to the Memcached server on this node.',
      readOnly: true,
    })
    .exactOptional(),
  nodeId: z
    .string()
    .meta({
      description:
        'Output only. Identifier of the Memcached node. The node id does not include project or location like the Memcached instance name.',
      readOnly: true,
    })
    .exactOptional(),
  parameters: MemcacheParametersSchema.meta({
    description: 'User defined parameters currently applied to the node.',
  }).exactOptional(),
  port: z
    .int32()
    .meta({
      description: 'Output only. The port number of the Memcached server on this node.',
      readOnly: true,
    })
    .exactOptional(),
  state: z
    .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING', 'UPDATING'])
    .meta({ description: 'Output only. Current state of the Memcached node.', readOnly: true })
    .exactOptional(),
  updateAvailable: z
    .boolean()
    .meta({
      description: 'Output only. Returns true if there is an update waiting to be applied',
      readOnly: true,
    })
    .exactOptional(),
  zone: z
    .string()
    .meta({
      description: 'Output only. Location (GCP Zone) for the Memcached node.',
      readOnly: true,
    })
    .exactOptional(),
})

export type Node = z.infer<typeof NodeSchema>

export const NodeConfigSchema = z
  .object({
    cpuCount: z
      .int32()
      .meta({ description: 'Required. Number of cpus per Memcached node.' })
      .exactOptional(),
    memorySizeMb: z
      .int32()
      .meta({ description: 'Required. Memory size in MiB for each Memcached node.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for a Memcached Node.' })

export type NodeConfig = z.infer<typeof NodeConfigSchema>

export const InstanceSchema = z
  .object({
    authorizedNetwork: z
      .string()
      .meta({
        description:
          'The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the instance was created.', readOnly: true })
      .exactOptional(),
    discoveryEndpoint: z
      .string()
      .meta({ description: 'Output only. Endpoint for the Discovery API.', readOnly: true })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'User provided name for the instance, which is only used for display purposes. Cannot be more than 80 characters.',
      })
      .exactOptional(),
    instanceMessages: z
      .array(InstanceMessageSchema)
      .meta({
        description: 'List of messages that describe the current state of the Memcached instance.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
      })
      .exactOptional(),
    maintenancePolicy: GoogleCloudMemcacheV1beta2MaintenancePolicySchema.meta({
      description:
        'The maintenance policy for the instance. If not provided, the maintenance event will be performed based on Memorystore internal rollout schedule.',
    }).exactOptional(),
    maintenanceSchedule: MaintenanceScheduleSchema.meta({
      description: 'Output only. Published maintenance schedule.',
      readOnly: true,
    }).exactOptional(),
    memcacheFullVersion: z
      .string()
      .meta({
        description:
          'Output only. The full version of memcached server running on this instance. System automatically determines the full memcached version for an instance based on the input MemcacheVersion. The full version format will be "memcached-1.5.16".',
        readOnly: true,
      })
      .exactOptional(),
    memcacheNodes: z
      .array(NodeSchema)
      .meta({
        description:
          'Output only. List of Memcached nodes. Refer to Node message for more details.',
        readOnly: true,
      })
      .exactOptional(),
    memcacheVersion: z
      .enum(['MEMCACHE_VERSION_UNSPECIFIED', 'MEMCACHE_1_5'])
      .meta({
        description:
          'The major version of Memcached software. If not provided, latest supported version will be used. Currently the latest supported major version is `MEMCACHE_1_5`. The minor version will be automatically determined by our system based on the latest supported minor version.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Memcached instances are managed and addressed at the regional level so `location_id` here refers to a Google Cloud region; however, users may choose which zones Memcached nodes should be provisioned in within an instance. Refer to zones field for more details.',
      })
      .exactOptional(),
    nodeConfig: NodeConfigSchema.meta({
      description: 'Required. Configuration for Memcached nodes.',
    }).exactOptional(),
    nodeCount: z
      .int32()
      .meta({ description: 'Required. Number of nodes in the Memcached instance.' })
      .exactOptional(),
    parameters: MemcacheParametersSchema.meta({
      description: 'User defined parameters to apply to the memcached process on each node.',
    }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'CREATING',
        'READY',
        'UPDATING',
        'DELETING',
        'PERFORMING_MAINTENANCE',
      ])
      .meta({ description: 'Output only. The state of this Memcached instance.', readOnly: true })
      .exactOptional(),
    updateAvailable: z
      .boolean()
      .meta({
        description: 'Output only. Returns true if there is an update waiting to be applied',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time the instance was updated.', readOnly: true })
      .exactOptional(),
    zones: z
      .array(z.string())
      .meta({
        description:
          'Zones in which Memcached nodes should be provisioned. Memcached nodes will be equally distributed across these zones. If not provided, the service will by default create nodes in all zones in the region for the instance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Memorystore for Memcached instance' })

export type Instance = z.infer<typeof InstanceSchema>

export const ListInstancesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    resources: z
      .array(InstanceSchema)
      .meta({
        description:
          'A list of Memcached instances in the project in the specified location, or across all locations. If the `location_id` in the parent field of the request is "-", all regions available to the project are queried, and the results aggregated.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListInstances.' })

export type ListInstancesResponse = z.infer<typeof ListInstancesResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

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

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const ZoneMetadataSchema = z.object({})

export type ZoneMetadata = z.infer<typeof ZoneMetadataSchema>

export const LocationMetadataSchema = z
  .object({
    availableZones: z
      .record(z.string(), ZoneMetadataSchema)
      .meta({
        description:
          'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in the `zones` field when creating a Memcached instance.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for the given google.cloud.location.Location.' })

export type LocationMetadata = z.infer<typeof LocationMetadataSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time when the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. Time when the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of a long-running operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const RescheduleMaintenanceRequestSchema = z
  .object({
    rescheduleType: z
      .enum(['RESCHEDULE_TYPE_UNSPECIFIED', 'IMMEDIATE', 'NEXT_AVAILABLE_WINDOW', 'SPECIFIC_TIME'])
      .meta({
        description:
          'Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.',
      })
      .exactOptional(),
    scheduleTime: z
      .string()
      .meta({
        description:
          'Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for RescheduleMaintenance.' })

export type RescheduleMaintenanceRequest = z.infer<typeof RescheduleMaintenanceRequestSchema>

export const UpdateParametersRequestSchema = z
  .object({
    parameters: MemcacheParametersSchema.meta({
      description: 'The parameters to apply to the instance.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({ description: 'Required. Mask of fields to update.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for UpdateParameters.' })

export type UpdateParametersRequest = z.infer<typeof UpdateParametersRequestSchema>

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
  param: z.object({ instance: z.string() }),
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
  json: ApplySoftwareUpdateRequestSchema,
  response: OperationSchema,
})

export const postV1beta2InstanceRescheduleMaintenanceHandler = defineHandler({
  param: z.object({ instance: z.string() }),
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
  json: RescheduleMaintenanceRequestSchema,
  response: OperationSchema,
})

export const getV1beta2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: OperationSchema,
})

export const deleteV1beta2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: EmptySchema,
})

export const patchV1beta2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: InstanceSchema,
  response: OperationSchema,
})

export const getV1beta2NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const getV1beta2NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const postV1beta2NameApplyParametersHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: ApplyParametersRequestSchema,
  response: OperationSchema,
})

export const postV1beta2NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const patchV1beta2NameUpdateParametersHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: UpdateParametersRequestSchema,
  response: OperationSchema,
})

export const getV1beta2ParentInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  response: ListInstancesResponseSchema,
})

export const postV1beta2ParentInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    instanceId: z.string().exactOptional(),
  }),
  json: InstanceSchema,
  response: OperationSchema,
})
