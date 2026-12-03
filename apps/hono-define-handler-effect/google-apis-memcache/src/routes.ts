import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ApplyParametersRequestSchema = Schema.Struct({
  applyAll: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to apply instance-level parameter group to all nodes. If set to true, users are restricted from specifying individual nodes, and `ApplyParameters` updates all nodes within the instance.',
    }),
  ),
  nodeIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Nodes to which the instance-level parameter group is applied.',
    }),
  ),
}).annotate({ description: 'Request for ApplyParameters.' })

export type ApplyParametersRequest = Schema.Schema.Type<typeof ApplyParametersRequestSchema>

export const ApplySoftwareUpdateRequestSchema = Schema.Struct({
  applyAll: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to apply the update to all nodes. If set to true, will explicitly restrict users from specifying any nodes, and apply software update to all nodes (where applicable) within the instance.',
    }),
  ),
  nodeIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Nodes to which we should apply the update to. Note all the selected nodes are updated in parallel.',
    }),
  ),
}).annotate({ description: 'Request for ApplySoftwareUpdate.' })

export type ApplySoftwareUpdateRequest = Schema.Schema.Type<typeof ApplySoftwareUpdateRequestSchema>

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

export const GoogleCloudMemcacheV1beta2ZoneMetadataSchema = Schema.Struct({})

export type GoogleCloudMemcacheV1beta2ZoneMetadata = Schema.Schema.Type<
  typeof GoogleCloudMemcacheV1beta2ZoneMetadataSchema
>

export const GoogleCloudMemcacheV1beta2LocationMetadataSchema = Schema.Struct({
  availableZones: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudMemcacheV1beta2ZoneMetadataSchema).annotate({
      description:
        'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in the `zones` field when creating a Memcached instance.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Metadata for the given google.cloud.location.Location.' })

export type GoogleCloudMemcacheV1beta2LocationMetadata = Schema.Schema.Type<
  typeof GoogleCloudMemcacheV1beta2LocationMetadataSchema
>

export const WeeklyMaintenanceWindowSchema = Schema.Struct({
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
    ]).annotate({
      description: 'Required. Allows to define schedule that runs specified day of the week.',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Duration of the time window.' }),
  ),
  startTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({ description: 'Required. Start time of the window in UTC.' }),
  ),
}).annotate({ description: 'Time window specified for weekly operations.' })

export type WeeklyMaintenanceWindow = Schema.Schema.Type<typeof WeeklyMaintenanceWindowSchema>

export const GoogleCloudMemcacheV1beta2MaintenancePolicySchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the policy was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the policy was updated.',
      readOnly: true,
    }),
  ),
  weeklyMaintenanceWindow: Schema.optionalKey(
    Schema.Array(WeeklyMaintenanceWindowSchema).annotate({
      description:
        'Required. Maintenance window that is applied to resources covered by this policy. Minimum 1. For the current version, the maximum number of weekly_maintenance_windows is expected to be one.',
    }),
  ),
}).annotate({ description: 'Maintenance policy per instance.' })

export type GoogleCloudMemcacheV1beta2MaintenancePolicy = Schema.Schema.Type<
  typeof GoogleCloudMemcacheV1beta2MaintenancePolicySchema
>

export const GoogleCloudMemcacheV1beta2OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  cancelRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the operation finished running.',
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
}).annotate({ description: 'Represents the metadata of a long-running operation.' })

export type GoogleCloudMemcacheV1beta2OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudMemcacheV1beta2OperationMetadataSchema
>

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

export const InstanceMessageSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals(['CODE_UNSPECIFIED', 'ZONE_DISTRIBUTION_UNBALANCED']).annotate({
      description: 'A code that correspond to one type of user-facing message.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message on memcached instance which will be exposed to users.',
    }),
  ),
})

export type InstanceMessage = Schema.Schema.Type<typeof InstanceMessageSchema>

export const MaintenanceScheduleSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The end time of any upcoming scheduled maintenance for this instance.',
      readOnly: true,
    }),
  ),
  scheduleDeadlineTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The deadline that the maintenance schedule start time can not go beyond, including reschedule.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The start time of any upcoming scheduled maintenance for this instance.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Upcoming maintenance schedule.' })

export type MaintenanceSchedule = Schema.Schema.Type<typeof MaintenanceScheduleSchema>

export const MemcacheParametersSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique ID associated with this set of parameters. Users can use this id to determine if the parameters associated with the instance differ from the parameters associated with the nodes. A discrepancy between parameter ids can inform users that they may need to take action to apply parameters on nodes.',
      readOnly: true,
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'User defined set of parameters to use in the memcached process.',
    }),
  ),
})

export type MemcacheParameters = Schema.Schema.Type<typeof MemcacheParametersSchema>

export const NodeSchema = Schema.Struct({
  host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Hostname or IP address of the Memcached node used by the clients to connect to the Memcached server on this node.',
      readOnly: true,
    }),
  ),
  nodeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Identifier of the Memcached node. The node id does not include project or location like the Memcached instance name.',
      readOnly: true,
    }),
  ),
  parameters: Schema.optionalKey(
    MemcacheParametersSchema.annotate({
      description: 'User defined parameters currently applied to the node.',
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The port number of the Memcached server on this node.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING', 'UPDATING']).annotate({
      description: 'Output only. Current state of the Memcached node.',
      readOnly: true,
    }),
  ),
  updateAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Returns true if there is an update waiting to be applied',
      readOnly: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Location (GCP Zone) for the Memcached node.',
      readOnly: true,
    }),
  ),
})

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const NodeConfigSchema = Schema.Struct({
  cpuCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. Number of cpus per Memcached node.',
    }),
  ),
  memorySizeMb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. Memory size in MiB for each Memcached node.',
    }),
  ),
}).annotate({ description: 'Configuration for a Memcached Node.' })

export type NodeConfig = Schema.Schema.Type<typeof NodeConfigSchema>

export const InstanceSchema = Schema.Struct({
  authorizedNetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the instance was created.',
      readOnly: true,
    }),
  ),
  discoveryEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Endpoint for the Discovery API.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User provided name for the instance, which is only used for display purposes. Cannot be more than 80 characters.',
    }),
  ),
  instanceMessages: Schema.optionalKey(
    Schema.Array(InstanceMessageSchema).annotate({
      description: 'List of messages that describe the current state of the Memcached instance.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources',
    }),
  ),
  maintenancePolicy: Schema.optionalKey(
    GoogleCloudMemcacheV1beta2MaintenancePolicySchema.annotate({
      description:
        'The maintenance policy for the instance. If not provided, the maintenance event will be performed based on Memorystore internal rollout schedule.',
    }),
  ),
  maintenanceSchedule: Schema.optionalKey(
    MaintenanceScheduleSchema.annotate({
      description: 'Output only. Published maintenance schedule.',
      readOnly: true,
    }),
  ),
  memcacheFullVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The full version of memcached server running on this instance. System automatically determines the full memcached version for an instance based on the input MemcacheVersion. The full version format will be "memcached-1.5.16".',
      readOnly: true,
    }),
  ),
  memcacheNodes: Schema.optionalKey(
    Schema.Array(NodeSchema).annotate({
      description: 'Output only. List of Memcached nodes. Refer to Node message for more details.',
      readOnly: true,
    }),
  ),
  memcacheVersion: Schema.optionalKey(
    Schema.Literals(['MEMCACHE_VERSION_UNSPECIFIED', 'MEMCACHE_1_5']).annotate({
      description:
        'The major version of Memcached software. If not provided, latest supported version will be used. Currently the latest supported major version is `MEMCACHE_1_5`. The minor version will be automatically determined by our system based on the latest supported minor version.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Memcached instances are managed and addressed at the regional level so `location_id` here refers to a Google Cloud region; however, users may choose which zones Memcached nodes should be provisioned in within an instance. Refer to zones field for more details.',
    }),
  ),
  nodeConfig: Schema.optionalKey(
    NodeConfigSchema.annotate({ description: 'Required. Configuration for Memcached nodes.' }),
  ),
  nodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. Number of nodes in the Memcached instance.',
    }),
  ),
  parameters: Schema.optionalKey(
    MemcacheParametersSchema.annotate({
      description: 'User defined parameters to apply to the memcached process on each node.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'CREATING',
      'READY',
      'UPDATING',
      'DELETING',
      'PERFORMING_MAINTENANCE',
    ]).annotate({
      description: 'Output only. The state of this Memcached instance.',
      readOnly: true,
    }),
  ),
  updateAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Returns true if there is an update waiting to be applied',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the instance was updated.',
      readOnly: true,
    }),
  ),
  zones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Zones in which Memcached nodes should be provisioned. Memcached nodes will be equally distributed across these zones. If not provided, the service will by default create nodes in all zones in the region for the instance.',
    }),
  ),
}).annotate({ description: 'A Memorystore for Memcached instance' })

export type Instance = Schema.Schema.Type<typeof InstanceSchema>

export const ListInstancesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(InstanceSchema).annotate({
      description:
        'A list of Memcached instances in the project in the specified location, or across all locations. If the `location_id` in the parent field of the request is "-", all regions available to the project are queried, and the results aggregated.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response for ListInstances.' })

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

export const ZoneMetadataSchema = Schema.Struct({})

export type ZoneMetadata = Schema.Schema.Type<typeof ZoneMetadataSchema>

export const LocationMetadataSchema = Schema.Struct({
  availableZones: Schema.optionalKey(
    Schema.Record(Schema.String, ZoneMetadataSchema).annotate({
      description:
        'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in the `zones` field when creating a Memcached instance.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Metadata for the given google.cloud.location.Location.' })

export type LocationMetadata = Schema.Schema.Type<typeof LocationMetadataSchema>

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
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the operation finished running.',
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
}).annotate({ description: 'Represents the metadata of a long-running operation.' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const RescheduleMaintenanceRequestSchema = Schema.Struct({
  rescheduleType: Schema.optionalKey(
    Schema.Literals([
      'RESCHEDULE_TYPE_UNSPECIFIED',
      'IMMEDIATE',
      'NEXT_AVAILABLE_WINDOW',
      'SPECIFIC_TIME',
    ]).annotate({
      description:
        'Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.',
    }),
  ),
  scheduleTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
}).annotate({ description: 'Request for RescheduleMaintenance.' })

export type RescheduleMaintenanceRequest = Schema.Schema.Type<
  typeof RescheduleMaintenanceRequestSchema
>

export const UpdateParametersRequestSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    MemcacheParametersSchema.annotate({ description: 'The parameters to apply to the instance.' }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Mask of fields to update.' }),
  ),
}).annotate({ description: 'Request for UpdateParameters.' })

export type UpdateParametersRequest = Schema.Schema.Type<typeof UpdateParametersRequestSchema>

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

export const postV1beta2InstanceApplySoftwareUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instance: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ApplySoftwareUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta2InstanceRescheduleMaintenanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instance: Schema.String })),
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
  json: Schema.toStandardSchemaV1(RescheduleMaintenanceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta2NameHandler = defineHandler({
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

export const deleteV1beta2NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1beta2NameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(InstanceSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta2NameLocationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV1beta2NameOperationsHandler = defineHandler({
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

export const postV1beta2NameApplyParametersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ApplyParametersRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta2NameCancelHandler = defineHandler({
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

export const patchV1beta2NameUpdateParametersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(UpdateParametersRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta2ParentInstancesHandler = defineHandler({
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

export const postV1beta2ParentInstancesHandler = defineHandler({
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
