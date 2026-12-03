import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BackupSchema = z
  .object({
    capacityGb: z
      .string()
      .meta({
        description: 'Output only. Capacity of the source file share when the backup was created.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the backup was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description of the backup with 2048 characters or less. Requests with longer descriptions will be rejected.',
      })
      .exactOptional(),
    downloadBytes: z
      .string()
      .meta({
        description:
          'Output only. Amount of bytes that will be downloaded if the backup is restored. This may be different than storage bytes, since sequential backups of the same disk will share storage.',
        readOnly: true,
      })
      .exactOptional(),
    kmsKey: z
      .string()
      .meta({ description: 'Immutable. KMS key name used for data encryption.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Resource labels to represent user provided metadata.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
        readOnly: true,
      })
      .exactOptional(),
    satisfiesPzs: z
      .boolean()
      .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
      .exactOptional(),
    sourceFileShare: z
      .string()
      .meta({
        description:
          'Name of the file share in the source Filestore instance that the backup is created from.',
      })
      .exactOptional(),
    sourceInstance: z
      .string()
      .meta({
        description:
          'The resource name of the source Filestore instance, in the format `projects/{project_number}/locations/{location_id}/instances/{instance_id}`, used to create this backup.',
      })
      .exactOptional(),
    sourceInstanceTier: z
      .enum([
        'TIER_UNSPECIFIED',
        'STANDARD',
        'PREMIUM',
        'BASIC_HDD',
        'BASIC_SSD',
        'HIGH_SCALE_SSD',
        'ENTERPRISE',
      ])
      .meta({
        description:
          'Output only. The service tier of the source Filestore instance that this backup is created from.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'FINALIZING', 'READY', 'DELETING', 'INVALID'])
      .meta({ description: 'Output only. The backup state.', readOnly: true })
      .exactOptional(),
    storageBytes: z
      .string()
      .meta({
        description:
          'Output only. The size of the storage used by the backup. As backups share storage, this number is expected to change with backup creation/deletion.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Filestore backup.' })

export type Backup = z.infer<typeof BackupSchema>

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

export const NfsExportOptionsSchema = z
  .object({
    accessMode: z
      .enum(['ACCESS_MODE_UNSPECIFIED', 'READ_ONLY', 'READ_WRITE'])
      .meta({
        description:
          'Either READ_ONLY, for allowing only read requests on the exported directory, or READ_WRITE, for allowing both read and write requests. The default is READ_WRITE.',
      })
      .exactOptional(),
    anonGid: z
      .string()
      .meta({
        description:
          'An integer representing the anonymous group id with a default value of 65534. Anon_gid may only be set with squash_mode of ROOT_SQUASH. An error will be returned if this field is specified for other squash_mode settings.',
      })
      .exactOptional(),
    anonUid: z
      .string()
      .meta({
        description:
          'An integer representing the anonymous user id with a default value of 65534. Anon_uid may only be set with squash_mode of ROOT_SQUASH. An error will be returned if this field is specified for other squash_mode settings.',
      })
      .exactOptional(),
    ipRanges: z
      .array(z.string())
      .meta({
        description:
          'List of either an IPv4 addresses in the format `{octet1}.{octet2}.{octet3}.{octet4}` or CIDR ranges in the format `{octet1}.{octet2}.{octet3}.{octet4}/{mask size}` which may mount the file share. Overlapping IP ranges are not allowed, both within and across NfsExportOptions. An error will be returned. The limit is 64 IP ranges/addresses for each FileShareConfig among all NfsExportOptions.',
      })
      .exactOptional(),
    squashMode: z
      .enum(['SQUASH_MODE_UNSPECIFIED', 'NO_ROOT_SQUASH', 'ROOT_SQUASH'])
      .meta({
        description:
          'Either NO_ROOT_SQUASH, for allowing root access on the exported directory, or ROOT_SQUASH, for not allowing root access. The default is NO_ROOT_SQUASH.',
      })
      .exactOptional(),
  })
  .meta({ description: 'NFS export options specifications.' })

export type NfsExportOptions = z.infer<typeof NfsExportOptionsSchema>

export const FileShareConfigSchema = z
  .object({
    capacityGb: z
      .string()
      .meta({
        description:
          'File share capacity in gigabytes (GB). Filestore defines 1 GB as 1024^3 bytes.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the file share (must be 16 characters or less).' })
      .exactOptional(),
    nfsExportOptions: z
      .array(NfsExportOptionsSchema)
      .meta({
        description: 'Nfs Export Options. There is a limit of 10 export options per file share.',
      })
      .exactOptional(),
    sourceBackup: z
      .string()
      .meta({
        description:
          'The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`, that this file share has been restored from.',
      })
      .exactOptional(),
  })
  .meta({ description: 'File share configuration for the instance.' })

export type FileShareConfig = z.infer<typeof FileShareConfigSchema>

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

export const NetworkConfigSchema = z
  .object({
    connectMode: z
      .enum(['CONNECT_MODE_UNSPECIFIED', 'DIRECT_PEERING', 'PRIVATE_SERVICE_ACCESS'])
      .meta({
        description:
          'The network connect mode of the Filestore instance. If not provided, the connect mode defaults to DIRECT_PEERING.',
      })
      .exactOptional(),
    ipAddresses: z
      .array(z.string())
      .meta({
        description:
          'Output only. IPv4 addresses in the format `{octet1}.{octet2}.{octet3}.{octet4}` or IPv6 addresses in the format `{block1}:{block2}:{block3}:{block4}:{block5}:{block6}:{block7}:{block8}`.',
        readOnly: true,
      })
      .exactOptional(),
    modes: z
      .array(z.enum(['ADDRESS_MODE_UNSPECIFIED', 'MODE_IPV4']))
      .meta({
        description:
          'Internet protocol versions for which the instance has IP addresses assigned. For this version, only MODE_IPV4 is supported.',
      })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'The name of the Google Compute Engine [VPC network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected.',
      })
      .exactOptional(),
    reservedIpRange: z
      .string()
      .meta({
        description:
          "Optional, reserved_ip_range can have one of the following two types of values. * CIDR range value when using DIRECT_PEERING connect mode. * [Allocated IP address range](https://cloud.google.com/compute/docs/ip-addresses/reserve-static-internal-ip-address) when using PRIVATE_SERVICE_ACCESS connect mode. When the name of an allocated IP address range is specified, it must be one of the ranges associated with the private service access connection. When specified as a direct CIDR value, it must be a /29 CIDR block for Basic tier, a /24 CIDR block for High Scale tier, or a /26 CIDR block for Enterprise tier in one of the [internal IP address ranges](https://www.arin.net/reference/research/statistics/address_filters/) that identifies the range of IP addresses reserved for this instance. For example, 10.0.0.0/29, 192.168.0.0/24 or 192.168.0.0/26, respectively. The range you specify can't overlap with either existing subnets or assigned IP address ranges for other Filestore instances in the selected VPC network.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Network configuration for the instance.' })

export type NetworkConfig = z.infer<typeof NetworkConfigSchema>

export const InstanceSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the instance was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the instance (2048 characters or less).' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Server-specified ETag for the instance resource to prevent simultaneous updates from overwriting each other.',
      })
      .exactOptional(),
    fileShares: z
      .array(FileShareConfigSchema)
      .meta({
        description:
          'File system shares on the instance. For this version, only a single file share is supported.',
      })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({ description: 'KMS key name used for data encryption.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Resource labels to represent user provided metadata.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the instance, in the format `projects/{project}/locations/{location}/instances/{instance}`.',
        readOnly: true,
      })
      .exactOptional(),
    networks: z
      .array(NetworkConfigSchema)
      .meta({
        description:
          'VPC networks to which the instance is connected. For this version, only a single network is supported.',
      })
      .exactOptional(),
    satisfiesPzs: z
      .boolean()
      .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'CREATING',
        'READY',
        'REPAIRING',
        'DELETING',
        'ERROR',
        'RESTORING',
        'SUSPENDED',
        'SUSPENDING',
        'RESUMING',
        'REVERTING',
      ])
      .meta({ description: 'Output only. The instance state.', readOnly: true })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description: 'Output only. Additional information about the instance state, if available.',
        readOnly: true,
      })
      .exactOptional(),
    suspensionReasons: z
      .array(z.enum(['SUSPENSION_REASON_UNSPECIFIED', 'KMS_KEY_ISSUE']))
      .meta({
        description:
          'Output only. Field indicates all the reasons the instance is in "SUSPENDED" state.',
        readOnly: true,
      })
      .exactOptional(),
    tier: z
      .enum([
        'TIER_UNSPECIFIED',
        'STANDARD',
        'PREMIUM',
        'BASIC_HDD',
        'BASIC_SSD',
        'HIGH_SCALE_SSD',
        'ENTERPRISE',
      ])
      .meta({ description: 'The service tier of the instance.' })
      .exactOptional(),
  })
  .meta({ description: 'A Filestore instance.' })

export type Instance = z.infer<typeof InstanceSchema>

export const ListBackupsResponseSchema = z
  .object({
    backups: z
      .array(BackupSchema)
      .meta({
        description:
          'A list of backups in the project for the specified location. If the `{location}` value in the request is "-", the response contains a list of backups from all locations. If any location is unreachable, the response will only return backups in reachable locations and the "unreachable" field will be populated with a list of unreachable locations.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token you can use to retrieve the next page of results. Not returned if there are no more results in the list.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'ListBackupsResponse is the result of ListBackupsRequest.' })

export type ListBackupsResponse = z.infer<typeof ListBackupsResponseSchema>

export const ListInstancesResponseSchema = z
  .object({
    instances: z
      .array(InstanceSchema)
      .meta({
        description:
          'A list of instances in the project for the specified location. If the `{location}` value in the request is "-", the response contains a list of instances from all locations. If any location is unreachable, the response will only return instances in reachable locations and the "unreachable" field will be populated with a list of unreachable locations.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token you can use to retrieve the next page of results. Not returned if there are no more results in the list.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'ListInstancesResponse is the result of ListInstancesRequest.' })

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

export const SnapshotSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the snapshot was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description of the snapshot with 2048 characters or less. Requests with longer descriptions will be rejected.',
      })
      .exactOptional(),
    filesystemUsedBytes: z
      .string()
      .meta({
        description:
          'Output only. The amount of bytes needed to allocate a full copy of the snapshot content',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Resource labels to represent user provided metadata.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the snapshot, in the format `projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}`.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING'])
      .meta({ description: 'Output only. The snapshot state.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A Filestore snapshot.' })

export type Snapshot = z.infer<typeof SnapshotSchema>

export const ListSnapshotsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token you can use to retrieve the next page of results. Not returned if there are no more results in the list.',
      })
      .exactOptional(),
    snapshots: z
      .array(SnapshotSchema)
      .meta({ description: 'A list of snapshots in the project for the specified instance.' })
      .exactOptional(),
  })
  .meta({ description: 'ListSnapshotsResponse is the result of ListSnapshotsRequest.' })

export type ListSnapshotsResponse = z.infer<typeof ListSnapshotsResponseSchema>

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
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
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
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const RestoreInstanceRequestSchema = z
  .object({
    fileShare: z
      .string()
      .meta({
        description:
          'Required. Name of the file share in the Filestore instance that the backup is being restored to.',
      })
      .exactOptional(),
    sourceBackup: z
      .string()
      .meta({
        description:
          'The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
      })
      .exactOptional(),
  })
  .meta({
    description: "RestoreInstanceRequest restores an existing instance's file share from a backup.",
  })

export type RestoreInstanceRequest = z.infer<typeof RestoreInstanceRequestSchema>

export const RevertInstanceRequestSchema = z
  .object({
    targetSnapshotId: z
      .string()
      .meta({
        description:
          "Required. The snapshot resource ID, in the format 'my-snapshot', where the specified ID is the {snapshot_id} of the fully qualified name like projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "RevertInstanceRequest reverts the given instance's file share to the specified snapshot.",
  })

export type RevertInstanceRequest = z.infer<typeof RevertInstanceRequestSchema>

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

export const getV1NameHandler = defineHandler({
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

export const deleteV1NameHandler = defineHandler({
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
    force: z.stringbool().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
  json: SnapshotSchema,
  response: OperationSchema,
})

export const getV1NameLocationsHandler = defineHandler({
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
    includeUnrevealedLocations: z.stringbool().exactOptional(),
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

export const getV1NameOperationsHandler = defineHandler({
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

export const postV1NameCancelHandler = defineHandler({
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

export const postV1NameRestoreHandler = defineHandler({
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
  json: RestoreInstanceRequestSchema,
  response: OperationSchema,
})

export const postV1NameRevertHandler = defineHandler({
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
  json: RevertInstanceRequestSchema,
  response: OperationSchema,
})

export const getV1ParentBackupsHandler = defineHandler({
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
  response: ListBackupsResponseSchema,
})

export const postV1ParentBackupsHandler = defineHandler({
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
    backupId: z.string().exactOptional(),
  }),
  json: BackupSchema,
  response: OperationSchema,
})

export const getV1ParentInstancesHandler = defineHandler({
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

export const postV1ParentInstancesHandler = defineHandler({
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

export const getV1ParentSnapshotsHandler = defineHandler({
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
  response: ListSnapshotsResponseSchema,
})

export const postV1ParentSnapshotsHandler = defineHandler({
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
    snapshotId: z.string().exactOptional(),
  }),
  json: SnapshotSchema,
  response: OperationSchema,
})
