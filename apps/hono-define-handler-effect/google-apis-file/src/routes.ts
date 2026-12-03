import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BackupSchema = Schema.Struct({
  capacityGb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Capacity of the source file share when the backup was created.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the backup was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of the backup with 2048 characters or less. Requests with longer descriptions will be rejected.',
    }),
  ),
  downloadBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Amount of bytes that will be downloaded if the backup is restored. This may be different than storage bytes, since sequential backups of the same disk will share storage.',
      readOnly: true,
    }),
  ),
  kmsKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Immutable. KMS key name used for data encryption.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Resource labels to represent user provided metadata.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
      readOnly: true,
    }),
  ),
  satisfiesPzs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Reserved for future use.',
      readOnly: true,
    }),
  ),
  sourceFileShare: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the file share in the source Filestore instance that the backup is created from.',
    }),
  ),
  sourceInstance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the source Filestore instance, in the format `projects/{project_number}/locations/{location_id}/instances/{instance_id}`, used to create this backup.',
    }),
  ),
  sourceInstanceTier: Schema.optionalKey(
    Schema.Literals([
      'TIER_UNSPECIFIED',
      'STANDARD',
      'PREMIUM',
      'BASIC_HDD',
      'BASIC_SSD',
      'HIGH_SCALE_SSD',
      'ENTERPRISE',
    ]).annotate({
      description:
        'Output only. The service tier of the source Filestore instance that this backup is created from.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'CREATING',
      'FINALIZING',
      'READY',
      'DELETING',
      'INVALID',
    ]).annotate({ description: 'Output only. The backup state.', readOnly: true }),
  ),
  storageBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The size of the storage used by the backup. As backups share storage, this number is expected to change with backup creation/deletion.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A Filestore backup.' })

export type Backup = Schema.Schema.Type<typeof BackupSchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const TimeOfDaySchema = Schema.Struct({
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minutes of hour of day. Must be from 0 to 59.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
}).annotate({
  description:
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
})

export type TimeOfDay = Schema.Schema.Type<typeof TimeOfDaySchema>

export const DailyCycleSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Duration of the time window, set by service producer.',
    }),
  ),
  startTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({ description: 'Time within the day to start the operations.' }),
  ),
}).annotate({ description: 'Time window specified for daily operations.' })

export type DailyCycle = Schema.Schema.Type<typeof DailyCycleSchema>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const DenyMaintenancePeriodSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'Deny period end date. This can be: * A full date, with non-zero year, month and day values. * A month and day value, with a zero year. Allows recurring deny periods each year. Date matching this period will have to be before the end.',
    }),
  ),
  startDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'Deny period start date. This can be: * A full date, with non-zero year, month and day values. * A month and day value, with a zero year. Allows recurring deny periods each year. Date matching this period will have to be the same or after the start.',
    }),
  ),
  time: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'Time in UTC when the Blackout period starts on start_date and ends on end_date. This can be: * Full time. * All zeros for 00:00:00 UTC',
    }),
  ),
}).annotate({
  description:
    'DenyMaintenancePeriod definition. Maintenance is forbidden within the deny period. The start_date must be less than the end_date.',
})

export type DenyMaintenancePeriod = Schema.Schema.Type<typeof DenyMaintenancePeriodSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const NfsExportOptionsSchema = Schema.Struct({
  accessMode: Schema.optionalKey(
    Schema.Literals(['ACCESS_MODE_UNSPECIFIED', 'READ_ONLY', 'READ_WRITE']).annotate({
      description:
        'Either READ_ONLY, for allowing only read requests on the exported directory, or READ_WRITE, for allowing both read and write requests. The default is READ_WRITE.',
    }),
  ),
  anonGid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An integer representing the anonymous group id with a default value of 65534. Anon_gid may only be set with squash_mode of ROOT_SQUASH. An error will be returned if this field is specified for other squash_mode settings.',
    }),
  ),
  anonUid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An integer representing the anonymous user id with a default value of 65534. Anon_uid may only be set with squash_mode of ROOT_SQUASH. An error will be returned if this field is specified for other squash_mode settings.',
    }),
  ),
  ipRanges: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of either an IPv4 addresses in the format `{octet1}.{octet2}.{octet3}.{octet4}` or CIDR ranges in the format `{octet1}.{octet2}.{octet3}.{octet4}/{mask size}` which may mount the file share. Overlapping IP ranges are not allowed, both within and across NfsExportOptions. An error will be returned. The limit is 64 IP ranges/addresses for each FileShareConfig among all NfsExportOptions.',
    }),
  ),
  squashMode: Schema.optionalKey(
    Schema.Literals(['SQUASH_MODE_UNSPECIFIED', 'NO_ROOT_SQUASH', 'ROOT_SQUASH']).annotate({
      description:
        'Either NO_ROOT_SQUASH, for allowing root access on the exported directory, or ROOT_SQUASH, for not allowing root access. The default is NO_ROOT_SQUASH.',
    }),
  ),
}).annotate({ description: 'NFS export options specifications.' })

export type NfsExportOptions = Schema.Schema.Type<typeof NfsExportOptionsSchema>

export const FileShareConfigSchema = Schema.Struct({
  capacityGb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'File share capacity in gigabytes (GB). Filestore defines 1 GB as 1024^3 bytes.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the file share (must be 16 characters or less).',
    }),
  ),
  nfsExportOptions: Schema.optionalKey(
    Schema.Array(NfsExportOptionsSchema).annotate({
      description: 'Nfs Export Options. There is a limit of 10 export options per file share.',
    }),
  ),
  sourceBackup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`, that this file share has been restored from.',
    }),
  ),
}).annotate({ description: 'File share configuration for the instance.' })

export type FileShareConfig = Schema.Schema.Type<typeof FileShareConfigSchema>

export const GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema =
  Schema.Struct({
    canReschedule: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field is deprecated, and will be always set to true since reschedule can happen multiple times now. This field should not be removed until all service producers remove this for their customers.',
      }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The scheduled end time for the maintenance.' }),
    ),
    rolloutManagementPolicy: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The rollout management policy this maintenance schedule is associated with. When doing reschedule update request, the reschedule should be against this given policy.',
      }),
    ),
    scheduleDeadlineTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "schedule_deadline_time is the time deadline any schedule start time cannot go beyond, including reschedule. It's normally the initial schedule start time plus maintenance window length (1 day or 1 week). Maintenance cannot be scheduled to start beyond this deadline.",
      }),
    ),
    startTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The scheduled start time for the maintenance.' }),
    ),
  }).annotate({
    description:
      'Maintenance schedule which is exposed to customer and potentially end user, indicating published upcoming future maintenance schedule',
  })

export type GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSchedule = Schema.Schema.Type<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema
>

export const ScheduleSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'Allows to define schedule that runs specified day of the week.' }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Duration of the time window, set by service producer.',
    }),
  ),
  startTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({ description: 'Time within the window to start the operations.' }),
  ),
}).annotate({ description: 'Configure the schedule.' })

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const WeeklyCycleSchema = Schema.Struct({
  schedule: Schema.optionalKey(
    Schema.Array(ScheduleSchema).annotate({
      description: 'User can specify multiple windows in a week. Minimum of 1 window.',
    }),
  ),
}).annotate({ description: 'Time window specified for weekly operations.' })

export type WeeklyCycle = Schema.Schema.Type<typeof WeeklyCycleSchema>

export const MaintenanceWindowSchema = Schema.Struct({
  dailyCycle: Schema.optionalKey(DailyCycleSchema.annotate({ description: 'Daily cycle.' })),
  weeklyCycle: Schema.optionalKey(WeeklyCycleSchema.annotate({ description: 'Weekly cycle.' })),
}).annotate({ description: 'MaintenanceWindow definition.' })

export type MaintenanceWindow = Schema.Schema.Type<typeof MaintenanceWindowSchema>

export const UpdatePolicySchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Literals([
      'UPDATE_CHANNEL_UNSPECIFIED',
      'EARLIER',
      'LATER',
      'WEEK1',
      'WEEK2',
      'WEEK5',
    ]).annotate({ description: 'Optional. Relative scheduling channel applied to resource.' }),
  ),
  denyMaintenancePeriods: Schema.optionalKey(
    Schema.Array(DenyMaintenancePeriodSchema).annotate({
      description:
        'Deny Maintenance Period that is applied to resource to indicate when maintenance is forbidden. User can specify zero or more non-overlapping deny periods. Maximum number of deny_maintenance_periods expected is one.',
    }),
  ),
  window: Schema.optionalKey(
    MaintenanceWindowSchema.annotate({
      description:
        'Optional. Maintenance window that is applied to resources covered by this policy.',
    }),
  ),
}).annotate({ description: 'Maintenance policy applicable to instance updates.' })

export type UpdatePolicy = Schema.Schema.Type<typeof UpdatePolicySchema>

export const MaintenancePolicySchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time when the resource was created.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Resource labels to represent user provided metadata. Each label is a key-value pair, where both the key and the value are arbitrary strings provided by the user.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. MaintenancePolicy name using the form: `projects/{project_id}/locations/{location_id}/maintenancePolicies/{maintenance_policy_id}` where {project_id} refers to a GCP consumer project ID, {location_id} refers to a GCP region/zone, {maintenance_policy_id} must be 1-63 characters long and match the regular expression `[a-z0-9]([-a-z0-9]*[a-z0-9])?`.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'READY', 'DELETING']).annotate({
      description: 'Optional. The state of the policy.',
    }),
  ),
  updatePolicy: Schema.optionalKey(
    UpdatePolicySchema.annotate({
      description: 'Maintenance policy applicable to instance update.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time when the resource was updated.' }),
  ),
}).annotate({ description: 'LINT.IfChange Defines policies to service maintenance events.' })

export type MaintenancePolicy = Schema.Schema.Type<typeof MaintenancePolicySchema>

export const GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema =
  Schema.Struct({
    exclude: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Optional. Exclude instance from maintenance. When true, rollout service will not attempt maintenance on the instance. Rollout service will include the instance in reported rollout progress as not attempted.',
      }),
    ),
    isRollback: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Optional. If the update call is triggered from rollback, set the value as true.',
      }),
    ),
    maintenancePolicies: Schema.optionalKey(
      Schema.Record(Schema.String, MaintenancePolicySchema).annotate({
        description:
          'Optional. The MaintenancePolicies that have been attached to the instance. The key must be of the type name of the oneof policy name defined in MaintenancePolicy, and the embedded policy must define the same policy type. For details, please refer to go/cloud-saas-mw-ug. Should not be set if maintenance_policy_names is set. If only the name is needed, then only populate MaintenancePolicy.name.',
      }),
    ),
  }).annotate({
    description:
      'Maintenance settings associated with instance. Allows service producers and end users to assign settings that controls maintenance on this instance.',
  })

export type GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettings = Schema.Schema.Type<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema =
  Schema.Struct({
    values: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: "Optional. Array of string values. e.g. instance's replica information.",
      }),
    ),
  }).annotate({ description: 'Contains notification related data.' })

export type GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameter =
  Schema.Schema.Type<
    typeof GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema
  >

export const GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema =
  Schema.Struct({
    resourceType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Type of the resource. This can be either a GCP resource or a custom one (e.g. another cloud provider's VM). For GCP compute resources use singular form of the names listed in GCP compute API documentation (https://cloud.google.com/compute/docs/reference/rest/v1/), prefixed with 'compute-', for example: 'compute-instance', 'compute-disk', 'compute-autoscaler'.",
      }),
    ),
    resourceUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL identifying the resource, e.g. "https://www.googleapis.com/compute/v1/projects/...)".',
      }),
    ),
  }).annotate({ description: 'Describes provisioned dataplane resources.' })

export type GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResource = Schema.Schema.Type<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema = Schema.Struct({
  eligible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether an instance is eligible or ineligible.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-defined reason for the current value of instance eligibility. Usually, this can be directly mapped to the internal state. An empty reason is allowed.',
    }),
  ),
}).annotate({
  description:
    'SloEligibility is a tuple containing eligibility value: true if an instance is eligible for SLO calculation or false if it should be excluded from all SLO-related calculations along with a user-defined reason.',
})

export type GoogleCloudSaasacceleratorManagementProvidersV1SloEligibility = Schema.Schema.Type<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema =
  Schema.Struct({
    eligibilities: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema,
      ).annotate({
        description:
          'An entry in the eligibilities map specifies an eligibility for a particular SLI for the given instance. The SLI key in the name must be a valid SLI name specified in the Eligibility Exporter binary flags otherwise an error will be emitted by Eligibility Exporter and the oncaller will be alerted. If an SLI has been defined in the binary flags but the eligibilities map does not contain it, the corresponding SLI time series will not be emitted by the Eligibility Exporter. This ensures a smooth rollout and compatibility between the data produced by different versions of the Eligibility Exporters. If eligibilities map contains a key for an SLI which has not been declared in the binary flags, there will be an error message emitted in the Eligibility Exporter log and the metric for the SLI in question will not be emitted.',
      }),
    ),
  }).annotate({ description: 'PerSliSloEligibility is a mapping from an SLI name to eligibility.' })

export type GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibility =
  Schema.Schema.Type<
    typeof GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema
  >

export const GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The location of the node, if different from instance location.',
    }),
  ),
  nodeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the node. This should be equal to SaasInstanceNode.node_id.',
    }),
  ),
  perSliEligibility: Schema.optionalKey(
    GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema.annotate({
      description:
        'If present, this will override eligibility for the node coming from instance or exclusions for specified SLIs.',
    }),
  ),
}).annotate({
  description:
    'Node information for custom per-node SLO implementations. SSA does not support per-node SLO, but producers can populate per-node information in SloMetadata for custom precomputations. SSA Eligibility Exporter will emit per-node metric based on this information.',
})

export type GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadata = Schema.Schema.Type<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema = Schema.Struct({
  nodes: Schema.optionalKey(
    Schema.Array(GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema).annotate({
      description:
        'Optional. List of nodes. Some producers need to use per-node metadata to calculate SLO. This field allows such producers to publish per-node SLO meta data, which will be consumed by SSA Eligibility Exporter and published in the form of per node metric to Monarch.',
    }),
  ),
  perSliEligibility: Schema.optionalKey(
    GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema.annotate({
      description:
        'Optional. Multiple per-instance SLI eligibilities which apply for individual SLIs.',
    }),
  ),
  tier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the SLO tier the Instance belongs to. This name will be expected to match the tiers specified in the service SLO configuration. Field is mandatory and must not be empty.',
    }),
  ),
}).annotate({
  description:
    'SloMetadata contains resources required for proper SLO classification of the instance.',
})

export type GoogleCloudSaasacceleratorManagementProvidersV1SloMetadata = Schema.Schema.Type<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1InstanceSchema = Schema.Struct({
  consumerDefinedName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'consumer_defined_name is the name of the instance set by the service consumers. Generally this is different from the `name` field which reperesents the system-assigned id of the instance which the service consumers do not recognize. This is a required field for tenants onboarding to Maintenance Window notifications (go/slm-rollout-maintenance-policies#prerequisites).',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when the resource was created.',
      readOnly: true,
    }),
  ),
  instanceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The instance_type of this instance of format: projects/{project_number}/locations/{location_id}/instanceTypes/{instance_type_id}. Instance Type represents a high-level tier or SKU of the service that this instance belong to. When enabled(eg: Maintenance Rollout), Rollout uses 'instance_type' along with 'software_versions' to determine whether instance needs an update or not.",
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Resource labels to represent user provided metadata. Each label is a key-value pair, where both the key and the value are arbitrary strings provided by the user.',
    }),
  ),
  maintenancePolicyNames: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The MaintenancePolicies that have been attached to the instance. The key must be of the type name of the oneof policy name defined in MaintenancePolicy, and the referenced policy must define the same policy type. For details, please refer to go/cloud-saas-mw-ug. Should not be set if maintenance_settings.maintenance_policies is set.',
    }),
  ),
  maintenanceSchedules: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema,
    ).annotate({
      description:
        'The MaintenanceSchedule contains the scheduling information of published maintenance schedule with same key as software_versions.',
    }),
  ),
  maintenanceSettings: Schema.optionalKey(
    GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema.annotate({
      description: 'Optional. The MaintenanceSettings associated with instance.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique name of the resource. It uses the form: `projects/{project_number}/locations/{location_id}/instances/{instance_id}` Note: This name is passed, stored and logged across the rollout system. So use of consumer project_id or any other consumer PII in the name is strongly discouraged for wipeout (go/wipeout) compliance. See go/elysium/project_ids#storage-guidance for more details.',
    }),
  ),
  notificationParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema,
    ).annotate({
      description:
        'Optional. notification_parameter are information that service producers may like to include that is not relevant to Rollout. This parameter will only be passed to Gamma and Cloud Logging for notification/logging purpose.',
    }),
  ),
  producerMetadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Output only. Custom string attributes used primarily to expose producer-specific information in monitoring dashboards. See go/get-instance-metadata.',
      readOnly: true,
    }),
  ),
  provisionedResources: Schema.optionalKey(
    Schema.Array(GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema).annotate(
      {
        description:
          'Output only. The list of data plane resources provisioned for this instance, e.g. compute VMs. See go/get-instance-metadata.',
        readOnly: true,
      },
    ),
  ),
  slmInstanceTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Link to the SLM instance template. Only populated when updating SLM instances via SSA's Actuation service adaptor. Service producers with custom control plane (e.g. Cloud SQL) doesn't need to populate this field. Instead they should use software_versions.",
    }),
  ),
  sloMetadata: Schema.optionalKey(
    GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema.annotate({
      description:
        'Output only. SLO metadata for instance classification in the Standardized dataplane SLO platform. See go/cloud-ssa-standard-slo for feature description.',
      readOnly: true,
    }),
  ),
  softwareVersions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Software versions that are used to deploy this instance. This can be mutated by rollout services.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'CREATING',
      'READY',
      'UPDATING',
      'REPAIRING',
      'DELETING',
      'ERROR',
    ]).annotate({
      description:
        "Output only. Current lifecycle state of the resource (e.g. if it's being created or ready to use).",
      readOnly: true,
    }),
  ),
  tenantProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. ID of the associated GCP tenant project. See go/get-instance-metadata.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when the resource was last modified.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Instance represents the interface for SLM services to actuate the state of control plane resources. Example Instance in JSON, where consumer-project-number=123456, producer-project-id=cloud-sql: ```json Instance: { "name": "projects/123456/locations/us-east1/instances/prod-instance", "create_time": { "seconds": 1526406431, }, "labels": { "env": "prod", "foo": "bar" }, "state": READY, "software_versions": { "software_update": "cloud-sql-09-28-2018", }, "maintenance_policy_names": { "UpdatePolicy": "projects/123456/locations/us-east1/maintenancePolicies/prod-update-policy", } "tenant_project_id": "cloud-sql-test-tenant", "producer_metadata": { "cloud-sql-tier": "basic", "cloud-sql-instance-size": "1G", }, "provisioned_resources": [ { "resource-type": "compute-instance", "resource-url": "https://www.googleapis.com/compute/v1/projects/cloud-sql/zones/us-east1-b/instances/vm-1", } ], "maintenance_schedules": { "csa_rollout": { "start_time": { "seconds": 1526406431, }, "end_time": { "seconds": 1535406431, }, }, "ncsa_rollout": { "start_time": { "seconds": 1526406431, }, "end_time": { "seconds": 1535406431, }, } }, "consumer_defined_name": "my-sql-instance1", } ``` LINT.IfChange',
})

export type GoogleCloudSaasacceleratorManagementProvidersV1Instance = Schema.Schema.Type<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1InstanceSchema
>

export const NetworkConfigSchema = Schema.Struct({
  connectMode: Schema.optionalKey(
    Schema.Literals([
      'CONNECT_MODE_UNSPECIFIED',
      'DIRECT_PEERING',
      'PRIVATE_SERVICE_ACCESS',
    ]).annotate({
      description:
        'The network connect mode of the Filestore instance. If not provided, the connect mode defaults to DIRECT_PEERING.',
    }),
  ),
  ipAddresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. IPv4 addresses in the format `{octet1}.{octet2}.{octet3}.{octet4}` or IPv6 addresses in the format `{block1}:{block2}:{block3}:{block4}:{block5}:{block6}:{block7}:{block8}`.',
      readOnly: true,
    }),
  ),
  modes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['ADDRESS_MODE_UNSPECIFIED', 'MODE_IPV4'])).annotate({
      description:
        'Internet protocol versions for which the instance has IP addresses assigned. For this version, only MODE_IPV4 is supported.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Google Compute Engine [VPC network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected.',
    }),
  ),
  reservedIpRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional, reserved_ip_range can have one of the following two types of values. * CIDR range value when using DIRECT_PEERING connect mode. * [Allocated IP address range](https://cloud.google.com/compute/docs/ip-addresses/reserve-static-internal-ip-address) when using PRIVATE_SERVICE_ACCESS connect mode. When the name of an allocated IP address range is specified, it must be one of the ranges associated with the private service access connection. When specified as a direct CIDR value, it must be a /29 CIDR block for Basic tier, a /24 CIDR block for High Scale tier, or a /26 CIDR block for Enterprise tier in one of the [internal IP address ranges](https://www.arin.net/reference/research/statistics/address_filters/) that identifies the range of IP addresses reserved for this instance. For example, 10.0.0.0/29, 192.168.0.0/24 or 192.168.0.0/26, respectively. The range you specify can't overlap with either existing subnets or assigned IP address ranges for other Filestore instances in the selected VPC network.",
    }),
  ),
}).annotate({ description: 'Network configuration for the instance.' })

export type NetworkConfig = Schema.Schema.Type<typeof NetworkConfigSchema>

export const InstanceSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the instance was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the instance (2048 characters or less).',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Server-specified ETag for the instance resource to prevent simultaneous updates from overwriting each other.',
    }),
  ),
  fileShares: Schema.optionalKey(
    Schema.Array(FileShareConfigSchema).annotate({
      description:
        'File system shares on the instance. For this version, only a single file share is supported.',
    }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'KMS key name used for data encryption.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Resource labels to represent user provided metadata.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the instance, in the format `projects/{project}/locations/{location}/instances/{instance}`.',
      readOnly: true,
    }),
  ),
  networks: Schema.optionalKey(
    Schema.Array(NetworkConfigSchema).annotate({
      description:
        'VPC networks to which the instance is connected. For this version, only a single network is supported.',
    }),
  ),
  satisfiesPzs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Reserved for future use.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Output only. The instance state.', readOnly: true }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Additional information about the instance state, if available.',
      readOnly: true,
    }),
  ),
  suspensionReasons: Schema.optionalKey(
    Schema.Array(Schema.Literals(['SUSPENSION_REASON_UNSPECIFIED', 'KMS_KEY_ISSUE'])).annotate({
      description:
        'Output only. Field indicates all the reasons the instance is in "SUSPENDED" state.',
      readOnly: true,
    }),
  ),
  tier: Schema.optionalKey(
    Schema.Literals([
      'TIER_UNSPECIFIED',
      'STANDARD',
      'PREMIUM',
      'BASIC_HDD',
      'BASIC_SSD',
      'HIGH_SCALE_SSD',
      'ENTERPRISE',
    ]).annotate({ description: 'The service tier of the instance.' }),
  ),
}).annotate({ description: 'A Filestore instance.' })

export type Instance = Schema.Schema.Type<typeof InstanceSchema>

export const ListBackupsResponseSchema = Schema.Struct({
  backups: Schema.optionalKey(
    Schema.Array(BackupSchema).annotate({
      description:
        'A list of backups in the project for the specified location. If the `{location}` value in the request is "-", the response contains a list of backups from all locations. If any location is unreachable, the response will only return backups in reachable locations and the "unreachable" field will be populated with a list of unreachable locations.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token you can use to retrieve the next page of results. Not returned if there are no more results in the list.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'ListBackupsResponse is the result of ListBackupsRequest.' })

export type ListBackupsResponse = Schema.Schema.Type<typeof ListBackupsResponseSchema>

export const ListInstancesResponseSchema = Schema.Struct({
  instances: Schema.optionalKey(
    Schema.Array(InstanceSchema).annotate({
      description:
        'A list of instances in the project for the specified location. If the `{location}` value in the request is "-", the response contains a list of instances from all locations. If any location is unreachable, the response will only return instances in reachable locations and the "unreachable" field will be populated with a list of unreachable locations.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token you can use to retrieve the next page of results. Not returned if there are no more results in the list.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'ListInstancesResponse is the result of ListInstancesRequest.' })

export type ListInstancesResponse = Schema.Schema.Type<typeof ListInstancesResponseSchema>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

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

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const SnapshotSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the snapshot was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of the snapshot with 2048 characters or less. Requests with longer descriptions will be rejected.',
    }),
  ),
  filesystemUsedBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The amount of bytes needed to allocate a full copy of the snapshot content',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Resource labels to represent user provided metadata.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the snapshot, in the format `projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}`.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING']).annotate({
      description: 'Output only. The snapshot state.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A Filestore snapshot.' })

export type Snapshot = Schema.Schema.Type<typeof SnapshotSchema>

export const ListSnapshotsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token you can use to retrieve the next page of results. Not returned if there are no more results in the list.',
    }),
  ),
  snapshots: Schema.optionalKey(
    Schema.Array(SnapshotSchema).annotate({
      description: 'A list of snapshots in the project for the specified instance.',
    }),
  ),
}).annotate({ description: 'ListSnapshotsResponse is the result of ListSnapshotsRequest.' })

export type ListSnapshotsResponse = Schema.Schema.Type<typeof ListSnapshotsResponseSchema>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  cancelRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  statusDetail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Human-readable status of the operation, if any.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const RestoreInstanceRequestSchema = Schema.Struct({
  fileShare: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the file share in the Filestore instance that the backup is being restored to.',
    }),
  ),
  sourceBackup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
    }),
  ),
}).annotate({
  description: "RestoreInstanceRequest restores an existing instance's file share from a backup.",
})

export type RestoreInstanceRequest = Schema.Schema.Type<typeof RestoreInstanceRequestSchema>

export const RevertInstanceRequestSchema = Schema.Struct({
  targetSnapshotId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The snapshot resource ID, in the format 'my-snapshot', where the specified ID is the {snapshot_id} of the fully qualified name like projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}",
    }),
  ),
}).annotate({
  description:
    "RevertInstanceRequest reverts the given instance's file share to the specified snapshot.",
})

export type RevertInstanceRequest = Schema.Schema.Type<typeof RevertInstanceRequestSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      force: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SnapshotSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      includeUnrevealedLocations: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1NameRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(RestoreInstanceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1NameRevertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(RevertInstanceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentBackupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListBackupsResponseSchema),
})

export const postV1ParentBackupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      backupId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BackupSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListInstancesResponseSchema),
})

export const postV1ParentInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      instanceId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstanceSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListSnapshotsResponseSchema),
})

export const postV1ParentSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      snapshotId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SnapshotSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})
