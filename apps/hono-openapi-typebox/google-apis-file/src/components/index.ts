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

export const BackupSchema = Type.Object(
  {
    capacityGb: Type.Optional(
      Type.String({
        description: 'Output only. Capacity of the source file share when the backup was created.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the backup was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A description of the backup with 2048 characters or less. Requests with longer descriptions will be rejected.',
      }),
    ),
    downloadBytes: Type.Optional(
      Type.String({
        description:
          'Output only. Amount of bytes that will be downloaded if the backup is restored. This may be different than storage bytes, since sequential backups of the same disk will share storage.',
        readOnly: true,
      }),
    ),
    kmsKey: Type.Optional(
      Type.String({ description: 'Immutable. KMS key name used for data encryption.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Resource labels to represent user provided metadata.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
        readOnly: true,
      }),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    sourceFileShare: Type.Optional(
      Type.String({
        description:
          'Name of the file share in the source Filestore instance that the backup is created from.',
      }),
    ),
    sourceInstance: Type.Optional(
      Type.String({
        description:
          'The resource name of the source Filestore instance, in the format `projects/{project_number}/locations/{location_id}/instances/{instance_id}`, used to create this backup.',
      }),
    ),
    sourceInstanceTier: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIER_UNSPECIFIED'),
          Type.Literal('STANDARD'),
          Type.Literal('PREMIUM'),
          Type.Literal('BASIC_HDD'),
          Type.Literal('BASIC_SSD'),
          Type.Literal('HIGH_SCALE_SSD'),
          Type.Literal('ENTERPRISE'),
        ],
        {
          description:
            'Output only. The service tier of the source Filestore instance that this backup is created from.',
          readOnly: true,
        },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('FINALIZING'),
          Type.Literal('READY'),
          Type.Literal('DELETING'),
          Type.Literal('INVALID'),
        ],
        { description: 'Output only. The backup state.', readOnly: true },
      ),
    ),
    storageBytes: Type.Optional(
      Type.String({
        description:
          'Output only. The size of the storage used by the backup. As backups share storage, this number is expected to change with backup creation/deletion.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Backup', description: 'A Filestore backup.' },
)

export type Backup = Static<typeof BackupSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const TimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'TimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const DailyCycleSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.String({
        description: 'Output only. Duration of the time window, set by service producer.',
      }),
    ),
    startTime: Type.Optional(TimeOfDaySchema),
  },
  { ref: 'DailyCycle', description: 'Time window specified for daily operations.' },
)

export type DailyCycle = Static<typeof DailyCycleSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const DenyMaintenancePeriodSchema = Type.Object(
  {
    endDate: Type.Optional(DateSchema),
    startDate: Type.Optional(DateSchema),
    time: Type.Optional(TimeOfDaySchema),
  },
  {
    ref: 'DenyMaintenancePeriod',
    description:
      'DenyMaintenancePeriod definition. Maintenance is forbidden within the deny period. The start_date must be less than the end_date.',
  },
)

export type DenyMaintenancePeriod = Static<typeof DenyMaintenancePeriodSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const NfsExportOptionsSchema = Type.Object(
  {
    accessMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCESS_MODE_UNSPECIFIED'),
          Type.Literal('READ_ONLY'),
          Type.Literal('READ_WRITE'),
        ],
        {
          description:
            'Either READ_ONLY, for allowing only read requests on the exported directory, or READ_WRITE, for allowing both read and write requests. The default is READ_WRITE.',
        },
      ),
    ),
    anonGid: Type.Optional(
      Type.String({
        description:
          'An integer representing the anonymous group id with a default value of 65534. Anon_gid may only be set with squash_mode of ROOT_SQUASH. An error will be returned if this field is specified for other squash_mode settings.',
      }),
    ),
    anonUid: Type.Optional(
      Type.String({
        description:
          'An integer representing the anonymous user id with a default value of 65534. Anon_uid may only be set with squash_mode of ROOT_SQUASH. An error will be returned if this field is specified for other squash_mode settings.',
      }),
    ),
    ipRanges: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of either an IPv4 addresses in the format `{octet1}.{octet2}.{octet3}.{octet4}` or CIDR ranges in the format `{octet1}.{octet2}.{octet3}.{octet4}/{mask size}` which may mount the file share. Overlapping IP ranges are not allowed, both within and across NfsExportOptions. An error will be returned. The limit is 64 IP ranges/addresses for each FileShareConfig among all NfsExportOptions.',
      }),
    ),
    squashMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQUASH_MODE_UNSPECIFIED'),
          Type.Literal('NO_ROOT_SQUASH'),
          Type.Literal('ROOT_SQUASH'),
        ],
        {
          description:
            'Either NO_ROOT_SQUASH, for allowing root access on the exported directory, or ROOT_SQUASH, for not allowing root access. The default is NO_ROOT_SQUASH.',
        },
      ),
    ),
  },
  { ref: 'NfsExportOptions', description: 'NFS export options specifications.' },
)

export type NfsExportOptions = Static<typeof NfsExportOptionsSchema>

export const FileShareConfigSchema = Type.Object(
  {
    capacityGb: Type.Optional(
      Type.String({
        description:
          'File share capacity in gigabytes (GB). Filestore defines 1 GB as 1024^3 bytes.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the file share (must be 16 characters or less).' }),
    ),
    nfsExportOptions: Type.Optional(
      Type.Array(NfsExportOptionsSchema, {
        description: 'Nfs Export Options. There is a limit of 10 export options per file share.',
      }),
    ),
    sourceBackup: Type.Optional(
      Type.String({
        description:
          'The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`, that this file share has been restored from.',
      }),
    ),
  },
  { ref: 'FileShareConfig', description: 'File share configuration for the instance.' },
)

export type FileShareConfig = Static<typeof FileShareConfigSchema>

export const GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema = Type.Object(
  {
    canReschedule: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated, and will be always set to true since reschedule can happen multiple times now. This field should not be removed until all service producers remove this for their customers.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({ description: 'The scheduled end time for the maintenance.' }),
    ),
    rolloutManagementPolicy: Type.Optional(
      Type.String({
        description:
          'The rollout management policy this maintenance schedule is associated with. When doing reschedule update request, the reschedule should be against this given policy.',
      }),
    ),
    scheduleDeadlineTime: Type.Optional(
      Type.String({
        description:
          "schedule_deadline_time is the time deadline any schedule start time cannot go beyond, including reschedule. It's normally the initial schedule start time plus maintenance window length (1 day or 1 week). Maintenance cannot be scheduled to start beyond this deadline.",
      }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The scheduled start time for the maintenance.' }),
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSchedule',
    description:
      'Maintenance schedule which is exposed to customer and potentially end user, indicating published upcoming future maintenance schedule',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSchedule = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema
>

export const ScheduleSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Allows to define schedule that runs specified day of the week.' },
      ),
    ),
    duration: Type.Optional(
      Type.String({
        description: 'Output only. Duration of the time window, set by service producer.',
      }),
    ),
    startTime: Type.Optional(TimeOfDaySchema),
  },
  { ref: 'Schedule', description: 'Configure the schedule.' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const WeeklyCycleSchema = Type.Object(
  {
    schedule: Type.Optional(
      Type.Array(ScheduleSchema, {
        description: 'User can specify multiple windows in a week. Minimum of 1 window.',
      }),
    ),
  },
  { ref: 'WeeklyCycle', description: 'Time window specified for weekly operations.' },
)

export type WeeklyCycle = Static<typeof WeeklyCycleSchema>

export const MaintenanceWindowSchema = Type.Object(
  { dailyCycle: Type.Optional(DailyCycleSchema), weeklyCycle: Type.Optional(WeeklyCycleSchema) },
  { ref: 'MaintenanceWindow', description: 'MaintenanceWindow definition.' },
)

export type MaintenanceWindow = Static<typeof MaintenanceWindowSchema>

export const UpdatePolicySchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPDATE_CHANNEL_UNSPECIFIED'),
          Type.Literal('EARLIER'),
          Type.Literal('LATER'),
          Type.Literal('WEEK1'),
          Type.Literal('WEEK2'),
          Type.Literal('WEEK5'),
        ],
        { description: 'Optional. Relative scheduling channel applied to resource.' },
      ),
    ),
    denyMaintenancePeriods: Type.Optional(
      Type.Array(DenyMaintenancePeriodSchema, {
        description:
          'Deny Maintenance Period that is applied to resource to indicate when maintenance is forbidden. User can specify zero or more non-overlapping deny periods. Maximum number of deny_maintenance_periods expected is one.',
      }),
    ),
    window: Type.Optional(MaintenanceWindowSchema),
  },
  { ref: 'UpdatePolicy', description: 'Maintenance policy applicable to instance updates.' },
)

export type UpdatePolicy = Static<typeof UpdatePolicySchema>

export const MaintenancePolicySchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the resource was created.' }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Resource labels to represent user provided metadata. Each label is a key-value pair, where both the key and the value are arbitrary strings provided by the user.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. MaintenancePolicy name using the form: `projects/{project_id}/locations/{location_id}/maintenancePolicies/{maintenance_policy_id}` where {project_id} refers to a GCP consumer project ID, {location_id} refers to a GCP region/zone, {maintenance_policy_id} must be 1-63 characters long and match the regular expression `[a-z0-9]([-a-z0-9]*[a-z0-9])?`.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('READY'), Type.Literal('DELETING')],
        { description: 'Optional. The state of the policy.' },
      ),
    ),
    updatePolicy: Type.Optional(UpdatePolicySchema),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the resource was updated.' }),
    ),
  },
  {
    ref: 'MaintenancePolicy',
    description: 'LINT.IfChange Defines policies to service maintenance events.',
  },
)

export type MaintenancePolicy = Static<typeof MaintenancePolicySchema>

export const GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema = Type.Object(
  {
    exclude: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Exclude instance from maintenance. When true, rollout service will not attempt maintenance on the instance. Rollout service will include the instance in reported rollout progress as not attempted.',
      }),
    ),
    isRollback: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If the update call is triggered from rollback, set the value as true.',
      }),
    ),
    maintenancePolicies: Type.Optional(
      Type.Record(Type.String(), MaintenancePolicySchema, {
        description:
          'Optional. The MaintenancePolicies that have been attached to the instance. The key must be of the type name of the oneof policy name defined in MaintenancePolicy, and the embedded policy must define the same policy type. For details, please refer to go/cloud-saas-mw-ug. Should not be set if maintenance_policy_names is set. If only the name is needed, then only populate MaintenancePolicy.name.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettings',
    description:
      'Maintenance settings associated with instance. Allows service producers and end users to assign settings that controls maintenance on this instance.',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettings = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema =
  Type.Object(
    {
      values: Type.Optional(
        Type.Array(Type.String(), {
          description: "Optional. Array of string values. e.g. instance's replica information.",
        }),
      ),
    },
    {
      ref: 'GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameter',
      description: 'Contains notification related data.',
    },
  )

export type GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameter = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.String({
        description:
          "Type of the resource. This can be either a GCP resource or a custom one (e.g. another cloud provider's VM). For GCP compute resources use singular form of the names listed in GCP compute API documentation (https://cloud.google.com/compute/docs/reference/rest/v1/), prefixed with 'compute-', for example: 'compute-instance', 'compute-disk', 'compute-autoscaler'.",
      }),
    ),
    resourceUrl: Type.Optional(
      Type.String({
        description:
          'URL identifying the resource, e.g. "https://www.googleapis.com/compute/v1/projects/...)".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResource',
    description: 'Describes provisioned dataplane resources.',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResource = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema = Type.Object(
  {
    eligible: Type.Optional(
      Type.Boolean({ description: 'Whether an instance is eligible or ineligible.' }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'User-defined reason for the current value of instance eligibility. Usually, this can be directly mapped to the internal state. An empty reason is allowed.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1SloEligibility',
    description:
      'SloEligibility is a tuple containing eligibility value: true if an instance is eligible for SLO calculation or false if it should be excluded from all SLO-related calculations along with a user-defined reason.',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1SloEligibility = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema =
  Type.Object(
    {
      eligibilities: Type.Optional(
        Type.Record(
          Type.String(),
          GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema,
          {
            description:
              'An entry in the eligibilities map specifies an eligibility for a particular SLI for the given instance. The SLI key in the name must be a valid SLI name specified in the Eligibility Exporter binary flags otherwise an error will be emitted by Eligibility Exporter and the oncaller will be alerted. If an SLI has been defined in the binary flags but the eligibilities map does not contain it, the corresponding SLI time series will not be emitted by the Eligibility Exporter. This ensures a smooth rollout and compatibility between the data produced by different versions of the Eligibility Exporters. If eligibilities map contains a key for an SLI which has not been declared in the binary flags, there will be an error message emitted in the Eligibility Exporter log and the metric for the SLI in question will not be emitted.',
          },
        ),
      ),
    },
    {
      ref: 'GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibility',
      description: 'PerSliSloEligibility is a mapping from an SLI name to eligibility.',
    },
  )

export type GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibility = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({
        description: 'The location of the node, if different from instance location.',
      }),
    ),
    nodeId: Type.Optional(
      Type.String({
        description: 'The id of the node. This should be equal to SaasInstanceNode.node_id.',
      }),
    ),
    perSliEligibility: Type.Optional(
      GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema,
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadata',
    description:
      'Node information for custom per-node SLO implementations. SSA does not support per-node SLO, but producers can populate per-node information in SloMetadata for custom precomputations. SSA Eligibility Exporter will emit per-node metric based on this information.',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadata = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema = Type.Object(
  {
    nodes: Type.Optional(
      Type.Array(GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema, {
        description:
          'Optional. List of nodes. Some producers need to use per-node metadata to calculate SLO. This field allows such producers to publish per-node SLO meta data, which will be consumed by SSA Eligibility Exporter and published in the form of per node metric to Monarch.',
      }),
    ),
    perSliEligibility: Type.Optional(
      GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema,
    ),
    tier: Type.Optional(
      Type.String({
        description:
          'Name of the SLO tier the Instance belongs to. This name will be expected to match the tiers specified in the service SLO configuration. Field is mandatory and must not be empty.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1SloMetadata',
    description:
      'SloMetadata contains resources required for proper SLO classification of the instance.',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1SloMetadata = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1InstanceSchema = Type.Object(
  {
    consumerDefinedName: Type.Optional(
      Type.String({
        description:
          'consumer_defined_name is the name of the instance set by the service consumers. Generally this is different from the `name` field which reperesents the system-assigned id of the instance which the service consumers do not recognize. This is a required field for tenants onboarding to Maintenance Window notifications (go/slm-rollout-maintenance-policies#prerequisites).',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    instanceType: Type.Optional(
      Type.String({
        description:
          "Optional. The instance_type of this instance of format: projects/{project_number}/locations/{location_id}/instanceTypes/{instance_type_id}. Instance Type represents a high-level tier or SKU of the service that this instance belong to. When enabled(eg: Maintenance Rollout), Rollout uses 'instance_type' along with 'software_versions' to determine whether instance needs an update or not.",
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Resource labels to represent user provided metadata. Each label is a key-value pair, where both the key and the value are arbitrary strings provided by the user.',
      }),
    ),
    maintenancePolicyNames: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The MaintenancePolicies that have been attached to the instance. The key must be of the type name of the oneof policy name defined in MaintenancePolicy, and the referenced policy must define the same policy type. For details, please refer to go/cloud-saas-mw-ug. Should not be set if maintenance_settings.maintenance_policies is set.',
      }),
    ),
    maintenanceSchedules: Type.Optional(
      Type.Record(
        Type.String(),
        GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema,
        {
          description:
            'The MaintenanceSchedule contains the scheduling information of published maintenance schedule with same key as software_versions.',
        },
      ),
    ),
    maintenanceSettings: Type.Optional(
      GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema,
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Unique name of the resource. It uses the form: `projects/{project_number}/locations/{location_id}/instances/{instance_id}` Note: This name is passed, stored and logged across the rollout system. So use of consumer project_id or any other consumer PII in the name is strongly discouraged for wipeout (go/wipeout) compliance. See go/elysium/project_ids#storage-guidance for more details.',
      }),
    ),
    notificationParameters: Type.Optional(
      Type.Record(
        Type.String(),
        GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema,
        {
          description:
            'Optional. notification_parameter are information that service producers may like to include that is not relevant to Rollout. This parameter will only be passed to Gamma and Cloud Logging for notification/logging purpose.',
        },
      ),
    ),
    producerMetadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Output only. Custom string attributes used primarily to expose producer-specific information in monitoring dashboards. See go/get-instance-metadata.',
        readOnly: true,
      }),
    ),
    provisionedResources: Type.Optional(
      Type.Array(GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema, {
        description:
          'Output only. The list of data plane resources provisioned for this instance, e.g. compute VMs. See go/get-instance-metadata.',
        readOnly: true,
      }),
    ),
    slmInstanceTemplate: Type.Optional(
      Type.String({
        description:
          "Link to the SLM instance template. Only populated when updating SLM instances via SSA's Actuation service adaptor. Service producers with custom control plane (e.g. Cloud SQL) doesn't need to populate this field. Instead they should use software_versions.",
      }),
    ),
    sloMetadata: Type.Optional(GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema),
    softwareVersions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Software versions that are used to deploy this instance. This can be mutated by rollout services.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('READY'),
          Type.Literal('UPDATING'),
          Type.Literal('REPAIRING'),
          Type.Literal('DELETING'),
          Type.Literal('ERROR'),
        ],
        {
          description:
            "Output only. Current lifecycle state of the resource (e.g. if it's being created or ready to use).",
          readOnly: true,
        },
      ),
    ),
    tenantProjectId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the associated GCP tenant project. See go/get-instance-metadata.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when the resource was last modified.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1Instance',
    description:
      'Instance represents the interface for SLM services to actuate the state of control plane resources. Example Instance in JSON, where consumer-project-number=123456, producer-project-id=cloud-sql: ```json Instance: { "name": "projects/123456/locations/us-east1/instances/prod-instance", "create_time": { "seconds": 1526406431, }, "labels": { "env": "prod", "foo": "bar" }, "state": READY, "software_versions": { "software_update": "cloud-sql-09-28-2018", }, "maintenance_policy_names": { "UpdatePolicy": "projects/123456/locations/us-east1/maintenancePolicies/prod-update-policy", } "tenant_project_id": "cloud-sql-test-tenant", "producer_metadata": { "cloud-sql-tier": "basic", "cloud-sql-instance-size": "1G", }, "provisioned_resources": [ { "resource-type": "compute-instance", "resource-url": "https://www.googleapis.com/compute/v1/projects/cloud-sql/zones/us-east1-b/instances/vm-1", } ], "maintenance_schedules": { "csa_rollout": { "start_time": { "seconds": 1526406431, }, "end_time": { "seconds": 1535406431, }, }, "ncsa_rollout": { "start_time": { "seconds": 1526406431, }, "end_time": { "seconds": 1535406431, }, } }, "consumer_defined_name": "my-sql-instance1", } ``` LINT.IfChange',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1Instance = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1InstanceSchema
>

export const NetworkConfigSchema = Type.Object(
  {
    connectMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONNECT_MODE_UNSPECIFIED'),
          Type.Literal('DIRECT_PEERING'),
          Type.Literal('PRIVATE_SERVICE_ACCESS'),
        ],
        {
          description:
            'The network connect mode of the Filestore instance. If not provided, the connect mode defaults to DIRECT_PEERING.',
        },
      ),
    ),
    ipAddresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. IPv4 addresses in the format `{octet1}.{octet2}.{octet3}.{octet4}` or IPv6 addresses in the format `{block1}:{block2}:{block3}:{block4}:{block5}:{block6}:{block7}:{block8}`.',
        readOnly: true,
      }),
    ),
    modes: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('ADDRESS_MODE_UNSPECIFIED'), Type.Literal('MODE_IPV4')]),
        {
          description:
            'Internet protocol versions for which the instance has IP addresses assigned. For this version, only MODE_IPV4 is supported.',
        },
      ),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'The name of the Google Compute Engine [VPC network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected.',
      }),
    ),
    reservedIpRange: Type.Optional(
      Type.String({
        description:
          "Optional, reserved_ip_range can have one of the following two types of values. * CIDR range value when using DIRECT_PEERING connect mode. * [Allocated IP address range](https://cloud.google.com/compute/docs/ip-addresses/reserve-static-internal-ip-address) when using PRIVATE_SERVICE_ACCESS connect mode. When the name of an allocated IP address range is specified, it must be one of the ranges associated with the private service access connection. When specified as a direct CIDR value, it must be a /29 CIDR block for Basic tier, a /24 CIDR block for High Scale tier, or a /26 CIDR block for Enterprise tier in one of the [internal IP address ranges](https://www.arin.net/reference/research/statistics/address_filters/) that identifies the range of IP addresses reserved for this instance. For example, 10.0.0.0/29, 192.168.0.0/24 or 192.168.0.0/26, respectively. The range you specify can't overlap with either existing subnets or assigned IP address ranges for other Filestore instances in the selected VPC network.",
      }),
    ),
  },
  { ref: 'NetworkConfig', description: 'Network configuration for the instance.' },
)

export type NetworkConfig = Static<typeof NetworkConfigSchema>

export const InstanceSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the instance was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the instance (2048 characters or less).' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Server-specified ETag for the instance resource to prevent simultaneous updates from overwriting each other.',
      }),
    ),
    fileShares: Type.Optional(
      Type.Array(FileShareConfigSchema, {
        description:
          'File system shares on the instance. For this version, only a single file share is supported.',
      }),
    ),
    kmsKeyName: Type.Optional(
      Type.String({ description: 'KMS key name used for data encryption.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Resource labels to represent user provided metadata.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the instance, in the format `projects/{project}/locations/{location}/instances/{instance}`.',
        readOnly: true,
      }),
    ),
    networks: Type.Optional(
      Type.Array(NetworkConfigSchema, {
        description:
          'VPC networks to which the instance is connected. For this version, only a single network is supported.',
      }),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('READY'),
          Type.Literal('REPAIRING'),
          Type.Literal('DELETING'),
          Type.Literal('ERROR'),
          Type.Literal('RESTORING'),
          Type.Literal('SUSPENDED'),
          Type.Literal('SUSPENDING'),
          Type.Literal('RESUMING'),
          Type.Literal('REVERTING'),
        ],
        { description: 'Output only. The instance state.', readOnly: true },
      ),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description: 'Output only. Additional information about the instance state, if available.',
        readOnly: true,
      }),
    ),
    suspensionReasons: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('SUSPENSION_REASON_UNSPECIFIED'), Type.Literal('KMS_KEY_ISSUE')]),
        {
          description:
            'Output only. Field indicates all the reasons the instance is in "SUSPENDED" state.',
          readOnly: true,
        },
      ),
    ),
    tier: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIER_UNSPECIFIED'),
          Type.Literal('STANDARD'),
          Type.Literal('PREMIUM'),
          Type.Literal('BASIC_HDD'),
          Type.Literal('BASIC_SSD'),
          Type.Literal('HIGH_SCALE_SSD'),
          Type.Literal('ENTERPRISE'),
        ],
        { description: 'The service tier of the instance.' },
      ),
    ),
  },
  { ref: 'Instance', description: 'A Filestore instance.' },
)

export type Instance = Static<typeof InstanceSchema>

export const ListBackupsResponseSchema = Type.Object(
  {
    backups: Type.Optional(
      Type.Array(BackupSchema, {
        description:
          'A list of backups in the project for the specified location. If the `{location}` value in the request is "-", the response contains a list of backups from all locations. If any location is unreachable, the response will only return backups in reachable locations and the "unreachable" field will be populated with a list of unreachable locations.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token you can use to retrieve the next page of results. Not returned if there are no more results in the list.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListBackupsResponse',
    description: 'ListBackupsResponse is the result of ListBackupsRequest.',
  },
)

export type ListBackupsResponse = Static<typeof ListBackupsResponseSchema>

export const ListInstancesResponseSchema = Type.Object(
  {
    instances: Type.Optional(
      Type.Array(InstanceSchema, {
        description:
          'A list of instances in the project for the specified location. If the `{location}` value in the request is "-", the response contains a list of instances from all locations. If any location is unreachable, the response will only return instances in reachable locations and the "unreachable" field will be populated with a list of unreachable locations.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token you can use to retrieve the next page of results. Not returned if there are no more results in the list.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListInstancesResponse',
    description: 'ListInstancesResponse is the result of ListInstancesRequest.',
  },
)

export type ListInstancesResponse = Static<typeof ListInstancesResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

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

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const SnapshotSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the snapshot was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A description of the snapshot with 2048 characters or less. Requests with longer descriptions will be rejected.',
      }),
    ),
    filesystemUsedBytes: Type.Optional(
      Type.String({
        description:
          'Output only. The amount of bytes needed to allocate a full copy of the snapshot content',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Resource labels to represent user provided metadata.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the snapshot, in the format `projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}`.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('READY'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. The snapshot state.', readOnly: true },
      ),
    ),
  },
  { ref: 'Snapshot', description: 'A Filestore snapshot.' },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const ListSnapshotsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token you can use to retrieve the next page of results. Not returned if there are no more results in the list.',
      }),
    ),
    snapshots: Type.Optional(
      Type.Array(SnapshotSchema, {
        description: 'A list of snapshots in the project for the specified instance.',
      }),
    ),
  },
  {
    ref: 'ListSnapshotsResponse',
    description: 'ListSnapshotsResponse is the result of ListSnapshotsRequest.',
  },
)

export type ListSnapshotsResponse = Static<typeof ListSnapshotsResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    cancelRequested: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    statusDetail: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const RestoreInstanceRequestSchema = Type.Object(
  {
    fileShare: Type.Optional(
      Type.String({
        description:
          'Required. Name of the file share in the Filestore instance that the backup is being restored to.',
      }),
    ),
    sourceBackup: Type.Optional(
      Type.String({
        description:
          'The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
      }),
    ),
  },
  {
    ref: 'RestoreInstanceRequest',
    description: "RestoreInstanceRequest restores an existing instance's file share from a backup.",
  },
)

export type RestoreInstanceRequest = Static<typeof RestoreInstanceRequestSchema>

export const RevertInstanceRequestSchema = Type.Object(
  {
    targetSnapshotId: Type.Optional(
      Type.String({
        description:
          "Required. The snapshot resource ID, in the format 'my-snapshot', where the specified ID is the {snapshot_id} of the fully qualified name like projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}",
      }),
    ),
  },
  {
    ref: 'RevertInstanceRequest',
    description:
      "RevertInstanceRequest reverts the given instance's file share to the specified snapshot.",
  },
)

export type RevertInstanceRequest = Static<typeof RevertInstanceRequestSchema>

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
