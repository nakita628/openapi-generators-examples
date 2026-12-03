import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ResourceTagsV1Schema = type({
  key: type('string')
    .and(/^[a-zA-Z0-9._-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Tag key. Must be alphanumeric with dashes, underscores and dots.'),
  'value?': type('string')
    .and(/^[a-zA-Z0-9._-]+$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Tag value. Must be alphanumeric with dashes, underscores and dots.'),
})

export type ResourceTagsV1 = typeof ResourceTagsV1Schema.infer

export const ScalingScheduleEntrySchema = type({
  id: type('string.uuid').describe('Unique identifier for this schedule entry.'),
  name: type('string').describe('Human-readable label for this schedule entry.'),
  weekdays: type('number.integer[]')
    .and(type('unknown[] >= 1'))
    .describe('Days of the week this entry applies to. 0 = Sunday, 1 = Monday, …, 6 = Saturday.'),
  startHourUtc: type('number.integer >= 0 & number.integer <= 23').describe(
    'UTC hour (0–23) when this entry becomes active (inclusive).',
  ),
  endHourUtc: type('number.integer >= 1 & number.integer <= 24').describe(
    'UTC hour (1–24) when this entry deactivates (exclusive). Must differ from startHourUtc. Set to 24 to end at midnight. Values less than startHourUtc create an overnight window spanning midnight.',
  ),
  autoscalingMode: type("'vertical' | 'horizontal'").describe(
    'Autoscaling mode for this entry. "vertical" runs a fixed replica count while memory scales; "horizontal" scales the replica count at a fixed per-replica memory. Defaults to "vertical" for entries persisted before the mode was exposed.',
  ),
  'minReplicaMemoryGb?': type('number').describe(
    'Minimum memory per replica (Gb) during this window. A range in vertical; in horizontal it equals maxReplicaMemoryGb (memory is fixed while the replica count scales).',
  ),
  'maxReplicaMemoryGb?': type('number').describe(
    'Maximum memory per replica (Gb) during this window. A range in vertical; in horizontal it equals minReplicaMemoryGb (memory is fixed while the replica count scales).',
  ),
  'minReplicas?': type('number.integer').describe(
    'Minimum number of replicas during this window. For a horizontal entry the replica count scales between minReplicas and maxReplicas; for a vertical entry minReplicas and maxReplicas are equal and report the fixed replica count (both omitted when the entry stored no count).',
  ),
  'maxReplicas?': type('number.integer').describe(
    'Maximum number of replicas during this window. For a horizontal entry the replica count scales between minReplicas and maxReplicas; for a vertical entry minReplicas and maxReplicas are equal and report the fixed replica count (both omitted when the entry stored no count).',
  ),
  'idleScaling?': type('boolean').describe(
    'Whether idle scaling is enabled during this window. Never true on a Gen 2 (v2-default) service.',
  ),
  'idleTimeoutMinutes?': type('number.integer').describe(
    'Idle timeout in minutes during this window.',
  ),
  isActiveNow: type('boolean').describe(
    'Whether this entry is currently active. Scheduled times are indicative — actions are applied on a best-effort basis and may be delayed by a few minutes.',
  ),
})

export type ScalingScheduleEntry = typeof ScalingScheduleEntrySchema.infer

export const ScalingScheduleBaseConfigSchema = type({
  'autoscalingMode?': type("'vertical' | 'horizontal'").describe(
    'Autoscaling mode applied when no schedule entry is active. "vertical" runs a fixed replica count while memory scales; "horizontal" scales the replica count at a fixed per-replica memory.',
  ),
  'minReplicaMemoryGb?': type('number').describe(
    'Minimum memory per replica (Gb) when no schedule entry is active. Absent for services that do not autoscale memory.',
  ),
  'maxReplicaMemoryGb?': type('number').describe(
    'Maximum memory per replica (Gb) when no schedule entry is active. Absent for services that do not autoscale memory.',
  ),
  'minReplicas?': type('number.integer').describe(
    'Minimum number of replicas when no schedule entry is active.',
  ),
  'maxReplicas?': type('number.integer').describe(
    'Maximum number of replicas when no schedule entry is active.',
  ),
  'idleScaling?': type('boolean').describe(
    'Whether idle scaling is enabled when no schedule entry is active.',
  ),
  'idleTimeoutMinutes?': type('number.integer').describe(
    'Idle timeout in minutes when no schedule entry is active.',
  ),
})

export type ScalingScheduleBaseConfig = typeof ScalingScheduleBaseConfigSchema.infer

export const ScalingScheduleSchema = type({
  entries: type(ScalingScheduleEntrySchema).array().describe('List of schedule entries.'),
  baseConfig: ScalingScheduleBaseConfigSchema,
  'activeEntryId?': type('string.uuid').describe(
    'ID of the currently-active schedule entry. Absent when no entry is active and the base config is in effect.',
  ),
})

export type ScalingSchedule = typeof ScalingScheduleSchema.infer

export const ScalingScheduleEntryRequestSchema = type({
  name: type('string').describe('Human-readable label for this schedule entry.'),
  weekdays: type('number.integer[]')
    .and(type('unknown[] >= 1'))
    .describe('Days of the week this entry applies to. 0 = Sunday, 1 = Monday, …, 6 = Saturday.'),
  startHourUtc: type('number.integer >= 0 & number.integer <= 23').describe(
    'UTC hour (0–23) when this entry becomes active (inclusive).',
  ),
  endHourUtc: type('number.integer >= 1 & number.integer <= 24').describe(
    'UTC hour (1–24) when this entry deactivates (exclusive). Must differ from startHourUtc. Set to 24 to end at midnight. Values less than startHourUtc create an overnight window spanning midnight.',
  ),
  'autoscalingMode?': type("'vertical' | 'horizontal'").describe(
    'Autoscaling mode for this entry. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
  ),
  'minReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
    'Minimum memory per replica (Gb). Optional for vertical entries — provide both bounds for a memory range, or omit both to inherit memory from the base scaling config. Required for horizontal (both bounds, equal to maxReplicaMemoryGb — memory is fixed while the replica count scales). The upper bound is tier-dependent (lower for non-paid organizations) and enforced when the entry is applied.',
  ),
  'maxReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
    'Maximum memory per replica (Gb). Optional for vertical entries — provide both bounds for a memory range, or omit both to inherit memory from the base scaling config. Required for horizontal (both bounds, equal to minReplicaMemoryGb — memory is fixed while the replica count scales). The upper bound is tier-dependent (lower for non-paid organizations) and enforced when the entry is applied.',
  ),
  'numReplicas?': type('number.integer >= 1').describe(
    'Fixed replica count for a vertical entry (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
  ),
  'minReplicas?': type('number.integer >= 1').describe(
    'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in a horizontal entry (autoscalingMode "horizontal"); when autoscalingMode is omitted or "vertical", an equal band (minReplicas === maxReplicas) is instead an accepted vertical fixed count and needs no horizontal entitlement. Must be provided together with maxReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
  ),
  'maxReplicas?': type('number.integer >= 1').describe(
    'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in a horizontal entry (autoscalingMode "horizontal"); when autoscalingMode is omitted or "vertical", an equal band (minReplicas === maxReplicas) is instead an accepted vertical fixed count and needs no horizontal entitlement. Must be provided together with minReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
  ),
  'idleScaling?': type('boolean').describe(
    'Whether idle scaling is enabled during this window. Cannot be true on a Gen 2 (v2-default) service.',
  ),
  'idleTimeoutMinutes?': type('number.integer').describe(
    'Idle timeout in minutes during this window.',
  ),
})

export type ScalingScheduleEntryRequest = typeof ScalingScheduleEntryRequestSchema.infer

export const ScalingSchedulePostRequestSchema = type({
  entries: type(ScalingScheduleEntryRequestSchema)
    .array()
    .describe('List of schedule entries. Pass an empty array to clear the schedule.'),
})

export type ScalingSchedulePostRequest = typeof ScalingSchedulePostRequestSchema.infer

export const CurrentScalingSchema = type({
  'effectiveAutoscalingMode?': type("'vertical' | 'horizontal'").describe(
    'Autoscaling mode currently in effect on the running service. May diverge from the configured baseline mode while a schedule entry is active.',
  ),
  'effectiveMinReplicaMemoryGb?': type('number').describe(
    'Minimum memory per replica (Gb) currently applied to the running service. May diverge from the top-level `minReplicaMemoryGb` baseline while a schedule entry is active.',
  ),
  'effectiveMaxReplicaMemoryGb?': type('number').describe(
    'Maximum memory per replica (Gb) currently applied to the running service. May diverge from the top-level `maxReplicaMemoryGb` baseline while a schedule entry is active. Reflects the stored value: normally equal to `effectiveMinReplicaMemoryGb` in horizontal mode, but a legacy service stored with an unequal memory range reports the stored bounds as-is.',
  ),
  'effectiveMinReplicas?': type('number.integer').describe(
    'Minimum number of replicas currently applied to the running service. May diverge from the baseline while a schedule entry is active. Reflects the stored value: normally equal to `effectiveMaxReplicas` in vertical mode (a fixed replica count), but a legacy service stored with an unequal replica range reports the stored bounds as-is.',
  ),
  'effectiveMaxReplicas?': type('number.integer').describe(
    'Maximum number of replicas currently applied to the running service. May diverge from the baseline while a schedule entry is active.',
  ),
  'effectiveIdleScaling?': type('boolean').describe(
    'Whether idle scaling is currently in effect on the service. May diverge from the top-level `idleScaling` baseline while a schedule entry is active.',
  ),
  'effectiveIdleTimeoutMinutes?': type('number.integer').describe(
    'Idle timeout in minutes currently in effect on the service. May diverge from the top-level `idleTimeoutMinutes` baseline while a schedule entry is active.',
  ),
  'activeEntryId?': type('string.uuid').describe(
    'ID of the schedule entry whose values are currently applied to the service. Absent when no entry is active.',
  ),
})

export type CurrentScaling = typeof CurrentScalingSchema.infer

export const ServiceEndpointSchema = type({
  'protocol?': type("'https' | 'nativesecure' | 'mysql'").describe(
    "Endpoint protocol: 'https', 'nativesecure', 'mysql'.",
  ),
  'host?': type('string').describe('Service host name'),
  'port?': type('number').describe('Numeric port'),
  'username?': type('string | null').describe('Optional username for the endpoint'),
})

export type ServiceEndpoint = typeof ServiceEndpointSchema.infer

export const IpAccessListEntrySchema = type({
  'source?': type('string').describe('IP or CIDR'),
  'description?': type('string').describe(
    'Optional description of IPv4 address or IPv4 CIDR to allow access from',
  ),
})

export type IpAccessListEntry = typeof IpAccessListEntrySchema.infer

export const ServiceSchema = type({
  'id?': type('string.uuid').describe('Unique service ID.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the service. Alphanumerical string with whitespaces up to 50 characters.'),
  'provider?': type("'aws' | 'gcp' | 'azure'").describe('Cloud provider'),
  'region?': type
    .enumerated(
      'ap-northeast-1',
      'ap-northeast-2',
      'ap-south-1',
      'ap-southeast-1',
      'ap-southeast-2',
      'ca-central-1',
      'eu-central-1',
      'eu-west-1',
      'eu-west-2',
      'il-central-1',
      'us-east-1',
      'us-east-2',
      'us-west-2',
      'us-east1',
      'us-central1',
      'europe-west2',
      'europe-west4',
      'asia-southeast1',
      'asia-northeast1',
      'eastus',
      'eastus2',
      'westus3',
      'germanywestcentral',
      'centralus',
    )
    .describe('Service region.'),
  'state?': type(
    "'starting' | 'stopping' | 'terminating' | 'softdeleting' | 'awaking' | 'partially_running' | 'provisioning' | 'running' | 'stopped' | 'terminated' | 'softdeleted' | 'degraded' | 'failed' | 'idle'",
  ).describe('Current state of the service.'),
  'clickhouseVersion?': type('string').describe('ClickHouse version of the service.'),
  'endpoints?': type(ServiceEndpointSchema).array().describe('List of all service endpoints.'),
  'tier?': type(
    "'development' | 'production' | 'dedicated_high_mem' | 'dedicated_high_cpu' | 'dedicated_standard' | 'dedicated_standard_n2d_standard_4' | 'dedicated_standard_n2d_standard_8' | 'dedicated_standard_n2d_standard_32' | 'dedicated_standard_n2d_standard_128' | 'dedicated_standard_n2d_standard_32_16SSD' | 'dedicated_standard_n2d_standard_64_24SSD'",
  ).describe(
    "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production', 'dedicated_high_mem', 'dedicated_high_cpu', 'dedicated_standard', 'dedicated_standard_n2d_standard_4', 'dedicated_standard_n2d_standard_8', 'dedicated_standard_n2d_standard_32', 'dedicated_standard_n2d_standard_128', 'dedicated_standard_n2d_standard_32_16SSD', 'dedicated_standard_n2d_standard_64_24SSD'. Production services scale, Development are fixed size. Azure services don't support Development tier",
  ),
  'minTotalMemoryGb?': type('number >= 24 & number <= 1068 & number % 12').describe(
    "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
  ),
  'maxTotalMemoryGb?': type('number >= 24 & number <= 1068 & number % 12').describe(
    "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
  ),
  'minReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
    'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
  ),
  'maxReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
    'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
  ),
  'numReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers. Present only when the service uses vertical autoscaling. For horizontal autoscaling, use minReplicas and maxReplicas instead.",
  ),
  'minReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Minimum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
  ),
  'maxReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Maximum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
  ),
  autoscalingMode: type("'vertical' | 'horizontal'").describe(
    'Configured autoscaling mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory. This is the baseline configuration; the mode currently applied (which may differ while a schedule entry is active) is currentScaling.effectiveAutoscalingMode.',
  ),
  'replicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
    'Fixed memory per replica in Gb for horizontal autoscaling. Present only when the service uses horizontal autoscaling. Must be a multiple of 4, at least 8 Gb, and at most 120 Gb for non paid services or 356 Gb for paid services.',
  ),
  'idleScaling?': type('boolean').describe(
    'When set to true the service is allowed to scale down to zero when idle. True by default.',
  ),
  'idleTimeoutMinutes?': type('number').describe(
    'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
  ),
  'ipAccessList?': type(IpAccessListEntrySchema)
    .array()
    .describe('List of IP addresses allowed to access the service'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service creation timestamp. ISO-8601.'),
  'encryptionKey?': type('string').describe('Optional customer provided disk encryption key'),
  'encryptionAssumedRoleIdentifier?': type('string').describe(
    'Optional role to use for disk encryption',
  ),
  'iamRole?': type('string').describe('IAM role used for accessing objects in s3'),
  'privateEndpointIds?': type('string[]').describe('List of private endpoints'),
  'availablePrivateEndpointIds?': type('string[]').describe(
    'List of available private endpoints ids that can be attached to the service',
  ),
  'dataWarehouseId?': type('string').describe('Data warehouse containing this service'),
  'isPrimary?': type('boolean').describe(
    'True if this service is the primary service in the data warehouse',
  ),
  'isReadonly?': type('boolean').describe(
    'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
  ),
  'releaseChannel?': type("'slow' | 'default' | 'fast'").describe(
    "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
  ),
  'byocId?': type('string').describe(
    "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
  ),
  'hasTransparentDataEncryption?': type('boolean').describe(
    'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
  ),
  'profile?': type('string').describe(
    "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization.",
  ),
  'transparentDataEncryptionKeyId?': type('string').describe(
    'The ID of the Transparent Data Encryption key used for the service. This is only available if hasTransparentDataEncryption is true.',
  ),
  'encryptionRoleId?': type('string').describe(
    'The ID of the IAM role used for encryption. This is only available if hasTransparentDataEncryption is true.',
  ),
  'complianceType?': type("'hipaa' | 'pci'").describe('Type of regulatory compliance for service.'),
  'tags?': type(type(ResourceTagsV1Schema).array())
    .and(type('unknown[] <= 50'))
    .describe('Tags associated with the service.'),
  'enableCoreDumps?': type('boolean').describe(
    "True if the service's underline infra is enabled for collecting core dumps. This is an experimental feature",
  ),
  'deletionProtection?': type('boolean').describe(
    'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off.',
  ),
  'scalingSchedule?': ScalingScheduleSchema,
  currentScaling: CurrentScalingSchema,
})

export type Service = typeof ServiceSchema.infer

export const PrivateEndpointConfigSchema = type({
  'endpointServiceId?': type('string').describe(
    'Unique identifier of the interface endpoint you created in your VPC with the AWS(Service Name), GCP(Target Service) or AZURE (Private Link Service) resource',
  ),
  'privateDnsHostname?': type('string').describe('Private DNS Hostname of the VPC you created'),
})

export type PrivateEndpointConfig = typeof PrivateEndpointConfigSchema.infer

export const ServiceQueryAPIEndpointSchema = type({
  'id?': type('string').describe('The id of the service query endpoint'),
  'openApiKeys?': type('string[]').describe(
    'List of OpenAPI keys that can access the service query endpoint',
  ),
  'roles?': type("'sql_console_read_only' | 'sql_console_admin'")
    .array()
    .describe('List of roles that can access the service query endpoint'),
  'allowedOrigins?': type('string').describe(
    'The allowed origins as comma separated list of domains',
  ),
})

export type ServiceQueryAPIEndpoint = typeof ServiceQueryAPIEndpointSchema.infer

export const ServiceEndpointChangeSchema = type({
  'protocol?': type("'mysql'").describe('Endpoint protocol'),
  'enabled?': type('boolean').describe('Enable or disable the endpoint'),
})

export type ServiceEndpointChange = typeof ServiceEndpointChangeSchema.infer

export const BackupEncryptionConfigSchema = type('unknown').describe(
  'The `encryption_config.json` stored alongside this backup in your bucket, passed through unchanged. Supply the file contents verbatim rather than constructing this object — its shape is versioned and depends on your cloud provider. See [Export backups to your own cloud account](https://clickhouse.com/docs/cloud/manage/backups/export-backups-to-own-cloud-account) for what it contains.\n\nAccepted only for organizations enrolled in the private preview, and only when the backup is of a service that has transparent data encryption enabled. Such a restore always produces a service with transparent data encryption enabled, inherited from the source service.',
)

export type BackupEncryptionConfig = typeof BackupEncryptionConfigSchema.infer

export const IpAccessListPatchSchema = type({
  'add?': type(IpAccessListEntrySchema)
    .array()
    .describe('Elements to add. Executed after "remove" part is processed.'),
  'remove?': type(IpAccessListEntrySchema)
    .array()
    .describe('Elements to remove. Executed before "add" part is processed.'),
})

export type IpAccessListPatch = typeof IpAccessListPatchSchema.infer

export const InstanceTagsPatchSchema = type({
  'add?': type(type(ResourceTagsV1Schema).array())
    .and(type('unknown[] <= 50'))
    .describe('Elements to add. Executed after "remove" part is processed.'),
  'remove?': type(type(ResourceTagsV1Schema).array())
    .and(type('unknown[] <= 50'))
    .describe('Elements to remove. Executed before "add" part is processed.'),
})

export type InstanceTagsPatch = typeof InstanceTagsPatchSchema.infer

export const InstancePrivateEndpointsPatchSchema = type({
  'add?': type('string[]').describe('Elements to add. Executed after "remove" part is processed.'),
  'remove?': type('string[]').describe(
    'Elements to remove. Executed before "add" part is processed.',
  ),
})

export type InstancePrivateEndpointsPatch = typeof InstancePrivateEndpointsPatchSchema.infer

export const InstancePrivateEndpointSchema = type({
  'id?': type('string').describe('Private endpoint identifier'),
  'description?': type('string').describe('Description of private endpoint'),
  'cloudProvider?': type("'gcp' | 'aws' | 'azure'").describe(
    'Cloud provider in which the private endpoint is lcoated',
  ),
  'region?': type
    .enumerated(
      'ap-northeast-1',
      'ap-northeast-2',
      'ap-south-1',
      'ap-southeast-1',
      'ap-southeast-2',
      'ca-central-1',
      'eu-central-1',
      'eu-west-1',
      'eu-west-2',
      'il-central-1',
      'us-east-1',
      'us-east-2',
      'us-west-2',
      'us-east1',
      'us-central1',
      'europe-west2',
      'europe-west4',
      'asia-southeast1',
      'asia-northeast1',
      'eastus',
      'eastus2',
      'westus3',
      'germanywestcentral',
      'centralus',
    )
    .describe('Region in which the private endpoint is located'),
})

export type InstancePrivateEndpoint = typeof InstancePrivateEndpointSchema.infer

export const OrganizationPrivateEndpointSchema = type({
  'id?': type('string').describe('Private endpoint identifier'),
  'description?': type('string').describe('Description of private endpoint'),
  'cloudProvider?': type("'gcp' | 'aws' | 'azure'").describe(
    'Cloud provider in which the private endpoint is lcoated',
  ),
  'region?': type
    .enumerated(
      'ap-northeast-1',
      'ap-northeast-2',
      'ap-south-1',
      'ap-southeast-1',
      'ap-southeast-2',
      'ca-central-1',
      'eu-central-1',
      'eu-west-1',
      'eu-west-2',
      'il-central-1',
      'us-east-1',
      'us-east-2',
      'us-west-2',
      'us-east1',
      'us-central1',
      'europe-west2',
      'europe-west4',
      'asia-southeast1',
      'asia-northeast1',
      'eastus',
      'eastus2',
      'westus3',
      'germanywestcentral',
      'centralus',
    )
    .describe('Region in which the private endpoint is located'),
})

export type OrganizationPrivateEndpoint = typeof OrganizationPrivateEndpointSchema.infer

export const ByocConfigSchema = type({
  'id?': type('string').describe('Unique identifier of the BYOC configuration'),
  'state?': type('string').describe(
    "State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready",
  ),
  'accountId?': type('string').describe(
    'Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID',
  ),
  'accountName?': type('string').describe(
    'DEPRECATED. Use `accountId` instead. Cloud account ID the BYOC infrastructure is bound to',
  ),
  'regionId?': type
    .enumerated(
      'ap-northeast-1',
      'ap-northeast-2',
      'ap-south-1',
      'ap-southeast-1',
      'ap-southeast-2',
      'ca-central-1',
      'eu-central-1',
      'eu-west-1',
      'eu-west-2',
      'il-central-1',
      'us-east-1',
      'us-east-2',
      'us-west-2',
      'us-east1',
      'us-central1',
      'europe-west2',
      'europe-west4',
      'asia-southeast1',
      'asia-northeast1',
      'eastus',
      'eastus2',
      'westus3',
      'germanywestcentral',
      'centralus',
    )
    .describe(
      'Region for which the BYOC has been configured and where it is possible to create services',
    ),
  'cloudProvider?': type("'gcp' | 'aws' | 'azure'").describe('Cloud provider of the region'),
  'displayName?': type('string').describe('Human readable name for infrastructure'),
  'accessModel?': type('string').describe(
    'How ClickHouse reaches the infrastructure: `standard` through a management role in your account, or `restricted` through a connector you install in a cluster you own',
  ),
})

export type ByocConfig = typeof ByocConfigSchema.infer

export const ByocRestrictedFactsSchema = type({
  clusterName: type('string').describe('Name of the EKS cluster the connector runs in'),
  'platformNodeGroup?': type('string').describe(
    'Node group the platform components run on. Omitted: `system`',
  ),
  'availabilityZones?': type('string[]').describe(
    'At least three distinct availability zones of the region. Omitted: the region default',
  ),
  'namespacePrefix?': type('string').describe(
    'Prefix of the namespace each service runs in. Must match the executor configuration. Omitted: `ns-`',
  ),
  'executorRoleArn?': type('string').describe(
    'Direct image mode only (required there): IAM role of the connector executor, in `accountId`',
  ),
  'nodeRoleArns?': type('string[]').describe(
    'Direct image mode only (required there): IAM roles of the cluster nodes, in `accountId`',
  ),
  imageMode: type('string').describe(
    'How the connector pulls platform images: `direct` from the ClickHouse registry, or `bundle` from `imageRegistry`',
  ),
  'imageRegistry?': type('string').describe(
    'Bundle image mode only (required there): OCI repository root holding the platform images',
  ),
  dataBucket: type('string').describe('S3 bucket services store data in'),
  backupBucket: type('string').describe('S3 bucket services store backups in'),
  storageRoleArn: type('string').describe(
    'IAM role services assume to reach the buckets, in `accountId`',
  ),
  'scraperEndpoint?': type('string').describe(
    'Remote-write URL of the connector scraper. Required unless `enableMonitoring` is false',
  ),
  'enableMonitoring?': type('boolean').describe('Install the monitoring components. Default true'),
  'enableSnapshotController?': type('boolean').describe(
    'Install the volume snapshot controller. Default true',
  ),
  'enableAutoscaler?': type('boolean').describe('Install the ClickHouse autoscaler. Default false'),
})

export type ByocRestrictedFacts = typeof ByocRestrictedFactsSchema.infer

export const ByocConnectorComponentSchema = type({
  'name?': type('string').describe('Connector component, e.g. scraper, executor or troubleshooter'),
  'state?': type('string').describe('State the component last reported'),
  'version?': type('string').describe('Version the component last reported'),
  'lastHeartbeatAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last heartbeat of the component. ISO-8601'),
})

export type ByocConnectorComponent = typeof ByocConnectorComponentSchema.infer

export const ByocConnectorSchema = type({
  'lastHeartbeatAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last heartbeat of the connector. ISO-8601. Absent until the connector first reports'),
  'components?': type(ByocConnectorComponentSchema)
    .array()
    .describe('Components the connector reports on'),
  'platformState?': type('string').describe('State of the platform layer the connector installs'),
  'platformDetail?': type('string').describe(
    'What you need to do when the platform layer waits on you',
  ),
})

export type ByocConnector = typeof ByocConnectorSchema.infer

export const ByocInfrastructureEnrollmentTokenSchema = type({
  token: type('string').describe(
    'One-time token the connector enrolls with. It cannot be read again after this response',
  ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the token expires. ISO-8601'),
})

export type ByocInfrastructureEnrollmentToken = typeof ByocInfrastructureEnrollmentTokenSchema.infer

export const OrganizationCapabilitiesSchema = type({
  'snapshots?': type('boolean').describe(
    'Whether the organization is eligible to enable snapshots on its primary services.',
  ),
})

export type OrganizationCapabilities = typeof OrganizationCapabilitiesSchema.infer

export const OrganizationSchema = type({
  'id?': type('string.uuid').describe('Unique organization ID.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp the organization was created. ISO-8601.'),
  'name?': type('string').describe('Name of the organization.'),
  'privateEndpoints?': type(OrganizationPrivateEndpointSchema)
    .array()
    .describe('List of private endpoints for organization'),
  'byocConfig?': type(ByocConfigSchema).array().describe('BYOC configuration for the organization'),
  'enableCoreDumps?': type('boolean').describe(
    'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
  ),
  'capabilities?': OrganizationCapabilitiesSchema,
  'knowledgeBasedAiSupportEnabled?': type('boolean').describe(
    "Whether knowledge-based AI support, which answers support questions with an AI model trained on public documentation, is turned on in the organization's settings. Read-only.",
  ),
  'aiDataUseForProductImprovementEnabled?': type('boolean').describe(
    "Whether the organization's settings allow AI inputs, outputs and related metadata to be used for product improvement and support. Read-only.",
  ),
})

export type Organization = typeof OrganizationSchema.infer

export const OrganizationCloudRegionPrivateEndpointConfigSchema = type({
  'endpointServiceId?': type('string').describe(
    'Unique identifier of the interface endpoint you created in your VPC with the AWS(Service Name) or GCP(Target Service) resource',
  ),
})

export type OrganizationCloudRegionPrivateEndpointConfig =
  typeof OrganizationCloudRegionPrivateEndpointConfigSchema.infer

export const PrometheusDiscoveryLabelsSchema = type({
  '__scheme__?': type('string').describe('URL scheme Prometheus must scrape the target with.'),
  '__metrics_path__?': type('string').describe(
    'Path of the per-service Prometheus metrics endpoint.',
  ),
  '__param_filtered_metrics?': type('string').describe(
    'Value passed as the filtered_metrics query parameter on each scrape.',
  ),
  'clickhouse_org_id?': type('string.uuid').describe('Organization ID the service belongs to.'),
  'clickhouse_service_id?': type('string.uuid').describe('Service ID.'),
  'clickhouse_discovery_service_name?': type('string').describe('Service name.'),
  '__meta_clickhouse_region?': type('string').describe('Service region, for example `us-east-1`.'),
  '__meta_clickhouse_provider?': type('string').describe('Cloud provider, for example `aws`.'),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      [
        '__scheme__',
        '__metrics_path__',
        '__param_filtered_metrics',
        'clickhouse_org_id',
        'clickhouse_service_id',
        'clickhouse_discovery_service_name',
        '__meta_clickhouse_region',
        '__meta_clickhouse_provider',
      ].includes(key) || type('string').allows(value),
  ),
)

export type PrometheusDiscoveryLabels = typeof PrometheusDiscoveryLabelsSchema.infer

export const PrometheusDiscoveryTargetGroupSchema = type({
  'targets?': type('string[]').describe('Host (and port) of the ClickHouse Cloud API.'),
  'labels?': PrometheusDiscoveryLabelsSchema,
})

export type PrometheusDiscoveryTargetGroup = typeof PrometheusDiscoveryTargetGroupSchema.infer

export const OrganizationPatchPrivateEndpointSchema = type({
  'id?': type('string').describe('Private endpoint identifier'),
  'description?': type('string').describe('Optional description of private endpoint'),
  'cloudProvider?': type("'gcp' | 'aws' | 'azure'").describe(
    'Cloud provider in which the private endpoint is lcoated',
  ),
  'region?': type
    .enumerated(
      'ap-northeast-1',
      'ap-northeast-2',
      'ap-south-1',
      'ap-southeast-1',
      'ap-southeast-2',
      'ca-central-1',
      'eu-central-1',
      'eu-west-1',
      'eu-west-2',
      'il-central-1',
      'us-east-1',
      'us-east-2',
      'us-west-2',
      'us-east1',
      'us-central1',
      'europe-west2',
      'europe-west4',
      'asia-southeast1',
      'asia-northeast1',
      'eastus',
      'eastus2',
      'westus3',
      'germanywestcentral',
      'centralus',
    )
    .describe('Region in which the private endpoint is located'),
})

export type OrganizationPatchPrivateEndpoint = typeof OrganizationPatchPrivateEndpointSchema.infer

export const OrganizationPrivateEndpointsPatchSchema = type({
  'add?': type(OrganizationPatchPrivateEndpointSchema)
    .array()
    .describe(
      'DEPRECATED. Elements to add. Executed after "remove" part is processed. Please use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field instead to modify the private endpoints.',
    ),
  'remove?': type(OrganizationPatchPrivateEndpointSchema)
    .array()
    .describe('Elements to remove. Executed before "add" part is processed.'),
})

export type OrganizationPrivateEndpointsPatch = typeof OrganizationPrivateEndpointsPatchSchema.infer

export const ByocInfrastructureTagsSchema = type({ '[string]': 'string' })

export type ByocInfrastructureTags = typeof ByocInfrastructureTagsSchema.infer

export const ByocInfrastructureValidationCheckSchema = type({
  'name?': type('string').describe('Human readable name of the check'),
  'action?': type('string').describe('Cloud permission or action the check simulated'),
  'allowed?': type('boolean').describe('Whether the account allowed the simulated action'),
  'reason?': type('string').describe(
    'Cloud-provider detail for a denied check, e.g. an IAM decision reason',
  ),
  'group?': type('string').describe(
    'Free-form grouping of related checks, e.g. base or vpc-write. Groupings may change as validations evolve',
  ),
})

export type ByocInfrastructureValidationCheck = typeof ByocInfrastructureValidationCheckSchema.infer

export const ByocInfrastructureValidationSchema = type({
  'cloudProvider?': type("'gcp' | 'aws' | 'azure'").describe(
    'Cloud provider of the requested region',
  ),
  'allPassed?': type('boolean').describe('True when every check passed'),
  'anyPassed?': type('boolean').describe('True when at least one check passed'),
  'supported?': type('boolean').describe(
    'Whether preflight validation is implemented for the requested cloud and configuration. When false, an empty check list means nothing was verified rather than everything passed',
  ),
  'checks?': type(ByocInfrastructureValidationCheckSchema)
    .array()
    .describe('Individual permission checks with their outcomes'),
})

export type ByocInfrastructureValidation = typeof ByocInfrastructureValidationSchema.infer

export const ByocInfrastructureTagsResponseSchema = type({ tags: ByocInfrastructureTagsSchema })

export type ByocInfrastructureTagsResponse = typeof ByocInfrastructureTagsResponseSchema.infer

export const ByocInfrastructurePrivateEndpointConfigSchema = type({
  endpointName: type('string').describe(
    'Cloud-provider identifier of the private link endpoint service of the infrastructure: VPC endpoint service name on AWS, Private Service Connect service attachment on GCP, or Private Link service on Azure',
  ),
  privateDnsHostname: type('string').describe(
    'Private DNS hostname under which services of the infrastructure are reachable over private link',
  ),
})

export type ByocInfrastructurePrivateEndpointConfig =
  typeof ByocInfrastructurePrivateEndpointConfigSchema.infer

export const ByocInfrastructureDetailsSchema = type({
  'id?': type('string').describe('Unique identifier of the BYOC infrastructure'),
  'state?': type('string').describe(
    "State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready",
  ),
  'accountId?': type('string').describe(
    'Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID',
  ),
  'regionId?': type
    .enumerated(
      'ap-northeast-1',
      'ap-northeast-2',
      'ap-south-1',
      'ap-southeast-1',
      'ap-southeast-2',
      'ca-central-1',
      'eu-central-1',
      'eu-west-1',
      'eu-west-2',
      'il-central-1',
      'us-east-1',
      'us-east-2',
      'us-west-2',
      'us-east1',
      'us-central1',
      'europe-west2',
      'europe-west4',
      'asia-southeast1',
      'asia-northeast1',
      'eastus',
      'eastus2',
      'westus3',
      'germanywestcentral',
      'centralus',
    )
    .describe('Region the BYOC infrastructure is located in'),
  'cloudProvider?': type("'gcp' | 'aws' | 'azure'").describe('Cloud provider of the region'),
  'displayName?': type('string').describe('Human readable name for infrastructure'),
  'enablePrivateLink?': type('boolean').describe(
    'Whether private link connectivity is enabled on the infrastructure',
  ),
  'enablePrivateLoadBalancer?': type('boolean').describe(
    'Whether the private load balancer is enabled on the infrastructure',
  ),
  'enablePublicLoadBalancer?': type('boolean').describe(
    'Whether the public load balancer is enabled on the infrastructure',
  ),
  'vpcCidrRange?': type('string').describe(
    'CIDR range of the ClickHouse-managed VPC. Absent for BYO-VPC infrastructures',
  ),
  'vpcAvailabilityZoneList?': type('string[]').describe(
    'Availability zones the infrastructure spans',
  ),
  'isByoVpc?': type('boolean').describe(
    'True when the infrastructure runs in a customer-provided VPC (BYO-VPC) instead of a ClickHouse-managed one',
  ),
  'byoVpcId?': type('string').describe('Customer VPC ID or network name (BYO-VPC only)'),
  'byoVpcPrivateSubnetIds?': type('string[]').describe(
    'Customer private subnet IDs or names (BYO-VPC only; exactly one entry on GCP)',
  ),
  'byoVpcPodCidrRangeNames?': type('string[]').describe(
    'Secondary IP range names pinned for pod IPs (GCP BYO-VPC only). Absent when all secondary ranges are used',
  ),
  'byoVpcSharedVpcHostProjectId?': type('string').describe(
    'Shared VPC host project owning the VPC and subnet (GCP BYO-VPC only). Absent when the VPC lives in the service project',
  ),
  'gcpPscSubnetId?': type('string').describe(
    'Customer-provided Private Service Connect NAT subnet name configured for private link (GCP BYO-VPC only)',
  ),
  'accessModel?': type('string').describe(
    'Access model of the infrastructure: `standard` or `restricted`. With `restricted`, private link, load balancer and VPC fields are false or absent',
  ),
  'restrictedFacts?': ByocRestrictedFactsSchema,
  'connector?': ByocConnectorSchema,
})

export type ByocInfrastructureDetails = typeof ByocInfrastructureDetailsSchema.infer

export const ByocInfrastructureProgressStageSchema = scope({
  ByocInfrastructureProgressStageSchema: {
    'name?': ['string', '@', 'Name of the provisioning stage or resource'],
    'status?': [
      "'not_started' | 'pending' | 'waiting' | 'in_progress' | 'ready' | 'failed'",
      '@',
      'Status of this stage',
    ],
    'updatedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Timestamp the stage status last changed. ISO-8601'),
    'message?': [
      'string',
      '@',
      'Human readable detail for the current status, e.g. an error message',
    ],
    'subStages?': [
      'ByocInfrastructureProgressStageSchema[]',
      '@',
      'Nested stages; leaf entries are individual cloud resources',
    ],
  },
}).export().ByocInfrastructureProgressStageSchema

export type ByocInfrastructureProgressStage = typeof ByocInfrastructureProgressStageSchema.infer

export const ByocInfrastructureProgressSchema = type({
  'id?': type('string').describe('Unique identifier of the BYOC infrastructure'),
  'status?': type(
    "'not_started' | 'pending' | 'waiting' | 'in_progress' | 'ready' | 'failed'",
  ).describe('Overall provisioning status of the infrastructure'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp the overall status last changed. ISO-8601'),
  'stages?': type(ByocInfrastructureProgressStageSchema)
    .array()
    .describe('Top-level provisioning stages with their nested resources'),
})

export type ByocInfrastructureProgress = typeof ByocInfrastructureProgressSchema.infer

export const RBACPolicyTagsSchema = type({
  'grants?': type('string[]').describe('Optional list of database grants (e.g., database names)'),
  'roleV2?': type("'sql-console-readonly' | 'sql-console-admin'").describe(
    'Optional SQL console role type',
  ),
})

export type RBACPolicyTags = typeof RBACPolicyTagsSchema.infer

export const RBACPolicySchema = type({
  'id?': type('string').describe('Unique policy identifier'),
  'roleId?': type('string').describe('ID of the role this policy belongs to'),
  'tenantId?': type('string').describe('Tenant resource ID (e.g., organization/uuid)'),
  'allowDeny?': type("'ALLOW' | 'DENY'").describe('Whether this policy allows or denies access'),
  'permissions?': type('string[]').describe('List of permissions granted or denied by this policy'),
  'resources?': type('string[]').describe(
    'List of resource IDs this policy applies to (e.g., instance/uuid, instance/*)',
  ),
  'tags?': RBACPolicyTagsSchema,
})

export type RBACPolicy = typeof RBACPolicySchema.infer

export const RBACRoleSchema = type({
  'id?': type('string').describe('Unique role identifier'),
  'tenantId?': type('string').describe('Tenant resource ID (e.g., organization/uuid)'),
  'ownerId?': type('string').describe('Owner resource ID (e.g., organization/uuid)'),
  'name?': type('string').describe('Name of the role'),
  'type?': type("'system' | 'custom'").describe('Whether this is a system role or a custom role'),
  'actors?': type('string[]').describe(
    'List of actor resource IDs assigned to this role (e.g., user/uuid, apiKey/uuid)',
  ),
  'policies?': type(RBACPolicySchema)
    .array()
    .describe('List of policies associated with this role'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the role was created. ISO-8601.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the role was last updated. ISO-8601.'),
})

export type RBACRole = typeof RBACRoleSchema.infer

export const RBACPolicyCreateRequestSchema = type({
  allowDeny: type("'ALLOW' | 'DENY'").describe('Whether this policy allows or denies access'),
  permissions: type('string[]').describe(
    'List of permissions to grant or deny (e.g., ["control-plane:organization:view"])',
  ),
  resources: type('string[]').describe(
    'List of resource IDs this policy applies to (e.g., ["instance/uuid", "instance/*"])',
  ),
  'tags?': RBACPolicyTagsSchema,
})

export type RBACPolicyCreateRequest = typeof RBACPolicyCreateRequestSchema.infer

export const RoleCreateRequestSchema = type({
  name: type('string').describe('Name of the role'),
  actors: type('string[]').describe(
    'List of actor resource IDs to assign to this role (e.g., ["user/uuid", "apiKey/uuid"])',
  ),
  policies: type(RBACPolicyCreateRequestSchema)
    .array()
    .describe('List of policies to create for this role'),
})

export type RoleCreateRequest = typeof RoleCreateRequestSchema.infer

export const RoleUpdateRequestSchema = type({
  'name?': type('string').describe('New name for the role'),
  'actors?': type('string[]').describe('New list of actor resource IDs (replaces existing actors)'),
  'policies?': type(RBACPolicyCreateRequestSchema)
    .array()
    .describe('New list of policies (replaces existing policies)'),
})

export type RoleUpdateRequest = typeof RoleUpdateRequestSchema.infer

export const UsageCostMetricsSchema = type({
  'storageCHC?': type('number').describe(
    'Cost of storage in ClickHouse Credits (CHCs). Applies to dataWarehouse entities.',
  ),
  'backupCHC?': type('number').describe(
    'Cost of backup in ClickHouse Credits (CHCs). Applies to dataWarehouse entities.',
  ),
  'computeCHC?': type('number').describe(
    'Cost of compute in ClickHouse Credits (CHCs). Applies to service and clickpipe entities.',
  ),
  'dataTransferCHC?': type('number').describe(
    'Cost of data transfer in ClickHouse Credits (CHCs). Applies to clickpipe entities.',
  ),
  'initialLoadCHC?': type('number').describe(
    'Cost of initial load and resyncs in ClickHouse Credits (CHCs). Applies to clickpipe entities.',
  ),
  'publicDataTransferCHC?': type('number').describe(
    'Cost of data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
  ),
  'interRegionTier1DataTransferCHC?': type('number').describe(
    'Cost of tier1 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
  ),
  'interRegionTier2DataTransferCHC?': type('number').describe(
    'Cost of tier2 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
  ),
  'interRegionTier3DataTransferCHC?': type('number').describe(
    'Cost of tier3 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
  ),
  'interRegionTier4DataTransferCHC?': type('number').describe(
    'Cost of tier4 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
  ),
})

export type UsageCostMetrics = typeof UsageCostMetricsSchema.infer

export const UsageCostRecordSchema = type({
  'dataWarehouseId?': type('string.uuid').describe(
    'ID of the dataWarehouse this entity belongs to (or is).',
  ),
  'serviceId?': type('string.uuid | null').describe(
    'ID of the service this entity belongs to (or is). Set to null for dataWarehouse entities.',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of the usage. ISO-8601 date, based on the UTC timezone.'),
  'entityType?': type("'datawarehouse' | 'service' | 'clickpipe'").describe('Type of the entity.'),
  'entityId?': type('string.uuid').describe('Unique ID of the entity.'),
  'entityName?': type('string').describe('Name of the entity.'),
  'metrics?': UsageCostMetricsSchema,
  'totalCHC?': type('number').describe(
    'Total cost of usage in ClickHouse Credits (CHCs) for this entity.',
  ),
  'locked?': type('boolean').describe(
    'When true, the record is immutable. Unlocked records are subject to change until locked.',
  ),
})

export type UsageCostRecord = typeof UsageCostRecordSchema.infer

export const UsageCostSchema = type({
  'grandTotalCHC?': type('number').describe(
    'Grand total cost of usage in ClickHouse Credits (CHCs).',
  ),
  'costs?': type(UsageCostRecordSchema)
    .array()
    .describe('List of daily, per-entity usage cost records.'),
})

export type UsageCost = typeof UsageCostSchema.infer

export const CustomPrivateDnsMappingSchema = type({
  'privateDnsName?': type('string').describe(
    'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
  ),
  'targetId?': type('string').describe(
    'Optional DNS target ID. For VPC_RESOURCE, it is the CHILD resource configuration ID (rcfg-…), or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, it is an AWS availability zone ID (for example use1-az1, not the zone name us-east-1a) that the endpoint service offers and ClickPipes supports in the region; if the endpoint is not in that zone yet, ClickPipes adds the zone to the endpoint. Cross-region VPC endpoint services reject targetId. Not supported for other endpoint types. Set it at create time to route a custom DNS name to that target. If the target is not reported in dnsTargets yet, the mapping is not served until it appears; it does not fall back to the default target. If omitted, the default target is used. For VPC_RESOURCE, once dnsTargets is non-empty, adding or changing a targetId requires an ID in that list; unchanged target IDs are not re-checked.',
  ),
})

export type CustomPrivateDnsMapping = typeof CustomPrivateDnsMappingSchema.infer

export const ReversePrivateEndpointPrivateDnsMappingSchema = type({
  'privateDnsName?': type('string').describe(
    'Provider private DNS name reported by the Reverse Private Endpoint.',
  ),
  'internalDnsName?': type('string').describe(
    'Internal DNS target for the provider private DNS name.',
  ),
})

export type ReversePrivateEndpointPrivateDnsMapping =
  typeof ReversePrivateEndpointPrivateDnsMappingSchema.infer

export const ReversePrivateEndpointDnsTargetSchema = type({
  'id?': type('string').describe(
    'DNS target ID. For VPC_RESOURCE, the associated CHILD resource configuration ID, or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, the AWS availability zone ID of the zonal endpoint DNS name.',
  ),
  'kind?': type('string').describe(
    "DNS target kind. Current values: 'RESOURCE_CONFIGURATION', 'AVAILABILITY_ZONE'. RESOURCE_CONFIGURATION is used for VPC_RESOURCE targets and AVAILABILITY_ZONE for VPC_ENDPOINT_SERVICE zonal targets. New kinds may be added, so clients must accept unknown values.",
  ),
  'internalDnsName?': type('string').describe(
    'Internal DNS name currently reported for this target. To select a target for a custom private DNS mapping, use its id as targetId.',
  ),
})

export type ReversePrivateEndpointDnsTarget = typeof ReversePrivateEndpointDnsTargetSchema.infer

export const CreateReversePrivateEndpointSchema = type({
  description: type('string').describe(
    'Reverse private endpoint description. Maximum length is 255 characters.',
  ),
  type: type(
    "'VPC_ENDPOINT_SERVICE' | 'VPC_RESOURCE' | 'MSK_MULTI_VPC' | 'GCP_PSC_SERVICE_ATTACHMENT'",
  ).describe('Reverse private endpoint type.'),
  'vpcEndpointServiceName?': type('string').describe('VPC endpoint service name.'),
  'vpcResourceConfigurationId?': type('string').describe(
    'VPC resource configuration ID. Required for VPC_RESOURCE type.',
  ),
  'vpcResourceShareArn?': type('string').describe(
    'VPC resource share ARN. Required for VPC_RESOURCE type.',
  ),
  'mskClusterArn?': type('string').describe('MSK cluster ARN. Required for MSK_MULTI_VPC type.'),
  'mskAuthentication?': type("'SASL_IAM' | 'SASL_SCRAM'").describe(
    'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
  ),
  'gcpServiceAttachment?': type('string').describe(
    'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
  ),
  'customPrivateDnsMappings?': type(CustomPrivateDnsMappingSchema)
    .array()
    .describe(
      'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
    ),
})

export type CreateReversePrivateEndpoint = typeof CreateReversePrivateEndpointSchema.infer

export const UpdateReversePrivateEndpointSchema = type({
  'customPrivateDnsMappings?': type(CustomPrivateDnsMappingSchema)
    .array()
    .describe(
      'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
    ),
})

export type UpdateReversePrivateEndpoint = typeof UpdateReversePrivateEndpointSchema.infer

export const ReversePrivateEndpointSchema = type({
  'description?': type('string').describe(
    'Reverse private endpoint description. Maximum length is 255 characters.',
  ),
  'type?': type(
    "'VPC_ENDPOINT_SERVICE' | 'VPC_RESOURCE' | 'MSK_MULTI_VPC' | 'GCP_PSC_SERVICE_ATTACHMENT'",
  ).describe('Reverse private endpoint type.'),
  'vpcEndpointServiceName?': type('string | null').describe('VPC endpoint service name.'),
  'vpcResourceConfigurationId?': type('string | null').describe(
    'VPC resource configuration ID. Required for VPC_RESOURCE type.',
  ),
  'vpcResourceShareArn?': type('string | null').describe(
    'VPC resource share ARN. Required for VPC_RESOURCE type.',
  ),
  'mskClusterArn?': type('string | null').describe(
    'MSK cluster ARN. Required for MSK_MULTI_VPC type.',
  ),
  'mskAuthentication?': type("'SASL_IAM' | 'SASL_SCRAM' | null").describe(
    'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
  ),
  'gcpServiceAttachment?': type('string | null').describe(
    'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
  ),
  'customPrivateDnsMappings?': type(CustomPrivateDnsMappingSchema)
    .array()
    .describe(
      'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
    ),
  'id?': type('string.uuid').describe('Reverse private endpoint ID.'),
  'serviceId?': type('string.uuid').describe(
    'ClickHouse service ID reverse private endpoint is associated with.',
  ),
  'endpointId?': type('string').describe('Reverse private endpoint endpoint ID.'),
  'dnsNames?': type('string[]').describe('Reverse private endpoint internal DNS names.'),
  'privateDnsNames?': type('string[]').describe('Reverse private endpoint private DNS names.'),
  'privateDnsMappings?': type(ReversePrivateEndpointPrivateDnsMappingSchema)
    .array()
    .describe(
      'Read-only provider private DNS names and their internal DNS targets reported by the Reverse Private Endpoint. For VPC_RESOURCE, this list can be empty when CHILD resources have no provider private DNS.',
    ),
  'dnsTargets?': type(ReversePrivateEndpointDnsTargetSchema)
    .array()
    .describe(
      'Read-only DNS targets the Reverse Private Endpoint currently reports. For VPC_RESOURCE, there is one RESOURCE_CONFIGURATION target per resource configuration association, identified by its CHILD resource configuration ID, or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, there is one AVAILABILITY_ZONE target per zonal endpoint DNS name, identified by its AWS availability zone ID; the regional DNS name is the default target and is not listed. Cross-region VPC endpoint services report no AVAILABILITY_ZONE targets. Other endpoint types report an empty list. Targets can appear over time; a custom mapping with a targetId that is not reported yet is not served until it appears.',
    ),
  'status?': type(
    "'Unknown' | 'Provisioning' | 'Deleting' | 'Ready' | 'Failed' | 'PendingAcceptance' | 'Rejected' | 'Expired'",
  ).describe('Reverse private endpoint status.'),
})

export type ReversePrivateEndpoint = typeof ReversePrivateEndpointSchema.infer

export const PLAINSchema = type({
  'username?': type('string').describe('Database username.'),
  'password?': type('string').describe('Database password.'),
})

export type PLAIN = typeof PLAINSchema.infer

export const MskIamUserSchema = type({
  'accessKeyId?': type('string').describe('IAM access key ID.'),
  'secretKey?': type('string').describe('IAM secret key.'),
})

export type MskIamUser = typeof MskIamUserSchema.infer

export const ServiceAccountSchema = type({
  serviceAccountFile: type('string').describe(
    'Google Cloud service account JSON key file content, base64 encoded.',
  ),
})

export type ServiceAccount = typeof ServiceAccountSchema.infer

export const ClickPipeKafkaOffsetSchema = type({
  'strategy?': type("'from_beginning' | 'from_latest' | 'from_timestamp'").describe(
    'Offset strategy.',
  ),
  'timestamp?': type('string | null').describe(
    'A minute precision UTC timestamp to start from. Required for "from_timestamp" strategy.',
  ),
})

export type ClickPipeKafkaOffset = typeof ClickPipeKafkaOffsetSchema.infer

export const ClickPipeKafkaConfluentSchemaRegistrySchema = type({
  'type?': type("'confluent'").describe(
    "Type of the schema registry. Defaults to 'confluent' (a Confluent-compatible REST registry).",
  ),
  url: type('string').describe('Schema URL. HTTPS required.'),
  'authentication?': type('string').describe(
    "Authentication type of the schema registry. One of 'PLAIN', 'CLIENT_CREDENTIALS'. PLAIN uses a username and password. CLIENT_CREDENTIALS uses the OAuth2 client credentials flow.",
  ),
  'caCertificate?': type('string | null').describe(
    "PEM encoded CA certificates to validate the schema registry's certificate.",
  ),
  'tokenUrl?': type('string | null').describe(
    'OAuth2 token endpoint. HTTPS required. Required when authentication is CLIENT_CREDENTIALS.',
  ),
  'scope?': type('string | null').describe(
    'Space-separated OAuth2 scopes to request. Only used when authentication is CLIENT_CREDENTIALS.',
  ),
  'audience?': type('string | null').describe(
    'OAuth2 audience to request. Only used when authentication is CLIENT_CREDENTIALS.',
  ),
})

export type ClickPipeKafkaConfluentSchemaRegistry =
  typeof ClickPipeKafkaConfluentSchemaRegistrySchema.infer

export const ClickPipeKafkaGlueSchemaRegistrySchema = type({
  type: type("'glue'").describe(
    "Type of the schema registry. Use 'glue' for the AWS Glue Schema Registry, which authenticates with IAM instead of credentials.",
  ),
  glueRegion: type('string').describe('AWS region of the Glue Schema Registry.'),
  glueRegistryName: type('string').describe('Name of the Glue Schema Registry.'),
  'glueRoleArn?': type('string').describe(
    'IAM role to assume for Glue Schema Registry access. Defaults to the iamRole of the Kafka source, so it is required when the source does not authenticate with IAM. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
  ),
})

export type ClickPipeKafkaGlueSchemaRegistry = typeof ClickPipeKafkaGlueSchemaRegistrySchema.infer

export const ClickPipeKafkaSchemaRegistrySchema = type(
  ClickPipeKafkaConfluentSchemaRegistrySchema,
).or(ClickPipeKafkaGlueSchemaRegistrySchema)

export type ClickPipeKafkaSchemaRegistry = typeof ClickPipeKafkaSchemaRegistrySchema.infer

export const ClickPipeKafkaSchemaRegistryCredentialsSchema = type({
  username: type('string').describe('Username for the schema registry.'),
  password: type('string').describe('Password for the schema registry.'),
})

export type ClickPipeKafkaSchemaRegistryCredentials =
  typeof ClickPipeKafkaSchemaRegistryCredentialsSchema.infer

export const ClickPipeKafkaSchemaRegistryClientCredentialsSchema = type({
  clientId: type('string').describe('OAuth2 client ID for the schema registry.'),
  clientSecret: type('string').describe('OAuth2 client secret for the schema registry.'),
})

export type ClickPipeKafkaSchemaRegistryClientCredentials =
  typeof ClickPipeKafkaSchemaRegistryClientCredentialsSchema.infer

export const ClickPipeMutateKafkaConfluentSchemaRegistrySchema = type({
  'type?': type("'confluent'").describe(
    "Type of the schema registry. Defaults to 'confluent' (a Confluent-compatible REST registry).",
  ),
  url: type('string').describe('Schema URL. HTTPS required.'),
  authentication: type('string').describe(
    "Authentication type of the schema registry. One of 'PLAIN', 'CLIENT_CREDENTIALS'. PLAIN uses a username and password. CLIENT_CREDENTIALS uses the OAuth2 client credentials flow.",
  ),
  'caCertificate?': type('string | null').describe(
    "PEM encoded CA certificates to validate the schema registry's certificate.",
  ),
  'tokenUrl?': type('string | null').describe(
    'OAuth2 token endpoint. HTTPS required. Required when authentication is CLIENT_CREDENTIALS.',
  ),
  'scope?': type('string | null').describe(
    'Space-separated OAuth2 scopes to request. Only used when authentication is CLIENT_CREDENTIALS.',
  ),
  'audience?': type('string | null').describe(
    'OAuth2 audience to request. Only used when authentication is CLIENT_CREDENTIALS.',
  ),
  credentials: type(ClickPipeKafkaSchemaRegistryCredentialsSchema)
    .or(ClickPipeKafkaSchemaRegistryClientCredentialsSchema)
    .describe(
      'Credentials for the schema registry. Use a username and password for PLAIN, or a client ID and secret for CLIENT_CREDENTIALS.',
    ),
})

export type ClickPipeMutateKafkaConfluentSchemaRegistry =
  typeof ClickPipeMutateKafkaConfluentSchemaRegistrySchema.infer

export const ClickPipeMutateKafkaSchemaRegistrySchema = type(
  ClickPipeMutateKafkaConfluentSchemaRegistrySchema,
).or(ClickPipeKafkaGlueSchemaRegistrySchema)

export type ClickPipeMutateKafkaSchemaRegistry =
  typeof ClickPipeMutateKafkaSchemaRegistrySchema.infer

export const AzureEventHubSchema = type({
  'connectionString?': type('string').describe('Connection string for Azure EventHub source.'),
})

export type AzureEventHub = typeof AzureEventHubSchema.infer

export const MutualTLSSchema = type({
  'certificate?': type('string').describe(
    'PEM encoded client certificate for mTLS authentication.',
  ),
  'privateKey?': type('string').describe('PEM encoded client private key for mTLS authentication.'),
})

export type MutualTLS = typeof MutualTLSSchema.infer

export const ClickPipeKafkaSourceSchema = type({
  'type?': type(
    "'kafka' | 'redpanda' | 'msk' | 'gcmk' | 'confluent' | 'warpstream' | 'azureeventhub' | 'dokafka'",
  ).describe('Type of the Kafka source.'),
  'format?': type("'JSONEachRow' | 'Avro' | 'AvroConfluent' | 'Protobuf'").describe(
    'Format of the Kafka source.',
  ),
  'brokers?': type('string').describe('Brokers of the Kafka source.'),
  'topics?': type('string').describe(
    'One or more Kafka topics as a comma-separated string. All topics must have the same schema and are ingested into the same destination table by a single ClickPipe.',
  ),
  'consumerGroup?': type('string | null').describe(
    'Consumer group of the Kafka source. If not provided "clickpipes-<<ID>>" will be used.',
  ),
  'authentication?': type(
    "'PLAIN' | 'SCRAM-SHA-256' | 'SCRAM-SHA-512' | 'IAM_ROLE' | 'IAM_USER' | 'MUTUAL_TLS' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'",
  ).describe(
    'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
  ),
  'iamRole?': type('string | null').describe(
    'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
  ),
  'offset?': type(ClickPipeKafkaOffsetSchema).or('null'),
  'schemaRegistry?': type(ClickPipeKafkaSchemaRegistrySchema).or('null'),
  'caCertificate?': type('string | null').describe(
    "PEM encoded CA certificates to validate the broker's certificate.",
  ),
  'reversePrivateEndpointIds?': type('string[]').describe(
    'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
  ),
  'exactlyOnce?': type('boolean | null').describe(
    'Enable exactly-once delivery. Guarantees every Kafka record is inserted exactly once across restarts and rebalances. Can only be set at pipe creation.',
  ),
  'tombstoneMode?': type("'delete' | 'soft_delete' | null").describe(
    'How Kafka tombstone records are handled. Set to "delete" to delete the matching destination row; this requires exactly-once delivery. Set to "soft_delete" to write a row with the _is_deleted virtual column set to true; exactly-once delivery is not required. Can only be set at pipe creation.',
  ),
})

export type ClickPipeKafkaSource = typeof ClickPipeKafkaSourceSchema.infer

export const ClickPipePostKafkaSourceSchema = type({
  type: type(
    "'kafka' | 'redpanda' | 'msk' | 'gcmk' | 'confluent' | 'warpstream' | 'azureeventhub' | 'dokafka'",
  ).describe('Type of the Kafka source.'),
  format: type("'JSONEachRow' | 'Avro' | 'AvroConfluent' | 'Protobuf'").describe(
    'Format of the Kafka source.',
  ),
  brokers: type('string').describe('Brokers of the Kafka source.'),
  topics: type('string').describe(
    'One or more Kafka topics as a comma-separated string. All topics must have the same schema and are ingested into the same destination table by a single ClickPipe.',
  ),
  'consumerGroup?': type('string | null').describe(
    'Consumer group of the Kafka source. If not provided "clickpipes-<<ID>>" will be used.',
  ),
  authentication: type(
    "'PLAIN' | 'SCRAM-SHA-256' | 'SCRAM-SHA-512' | 'IAM_ROLE' | 'IAM_USER' | 'MUTUAL_TLS' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'",
  ).describe(
    'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
  ),
  'iamRole?': type('string | null').describe(
    'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
  ),
  'offset?': type(ClickPipeKafkaOffsetSchema).or('null'),
  'schemaRegistry?': type(ClickPipeMutateKafkaSchemaRegistrySchema).or('null'),
  'caCertificate?': type('string | null').describe(
    "PEM encoded CA certificates to validate the broker's certificate.",
  ),
  'reversePrivateEndpointIds?': type('string[]').describe(
    'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
  ),
  'exactlyOnce?': type('boolean | null').describe(
    'Enable exactly-once delivery. Guarantees every Kafka record is inserted exactly once across restarts and rebalances. Can only be set at pipe creation.',
  ),
  'tombstoneMode?': type("'delete' | 'soft_delete' | null").describe(
    'How Kafka tombstone records are handled. Set to "delete" to delete the matching destination row; this requires exactly-once delivery. Set to "soft_delete" to write a row with the _is_deleted virtual column set to true; exactly-once delivery is not required. Can only be set at pipe creation.',
  ),
  'credentials?': type(type(type(PLAINSchema).or(MskIamUserSchema)).or(AzureEventHubSchema))
    .or(MutualTLSSchema)
    .describe(
      'Credentials for Kafka source. Choose one that is supported by the authentication method.',
    ),
  'protobufSchema?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'))
    .describe(
      'Base64-encoded .proto source or serialized FileDescriptorSet. Supported only with Protobuf format and cannot be combined with schemaRegistry.',
    ),
})

export type ClickPipePostKafkaSource = typeof ClickPipePostKafkaSourceSchema.infer

export const ClickPipePatchKafkaSourceSchema = type({
  'authentication?': type(
    "'PLAIN' | 'SCRAM-SHA-256' | 'SCRAM-SHA-512' | 'IAM_ROLE' | 'IAM_USER' | 'MUTUAL_TLS' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY' | null",
  ).describe(
    'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
  ),
  'iamRole?': type('string | null').describe(
    'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
  ),
  'caCertificate?': type('string | null').describe(
    "PEM encoded CA certificates to validate the broker's certificate.",
  ),
  'reversePrivateEndpointIds?': type('string[]').describe(
    'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
  ),
  'credentials?': type(type(type(PLAINSchema).or(MskIamUserSchema)).or(AzureEventHubSchema))
    .or(MutualTLSSchema)
    .describe(
      'Credentials for Kafka source. Choose one that is supported by the authentication method.',
    ),
})

export type ClickPipePatchKafkaSource = typeof ClickPipePatchKafkaSourceSchema.infer

export const ClickPipeKinesisSchemaRegistrySchema = type({
  type: type("'glue'").describe(
    'Type of the schema registry. Kinesis ClickPipes support the AWS Glue Schema Registry, which authenticates with IAM instead of credentials.',
  ),
  glueRegion: type('string').describe('AWS region of the Glue Schema Registry.'),
  glueRegistryName: type('string').describe('Name of the Glue Schema Registry.'),
  'glueRoleArn?': type('string | null').describe(
    'IAM role to assume for Glue Schema Registry access. Defaults to the IAM identity of the Kinesis source.',
  ),
})

export type ClickPipeKinesisSchemaRegistry = typeof ClickPipeKinesisSchemaRegistrySchema.infer

export const ClickPipeKinesisSourceSchema = type({
  'format?': type("'JSONEachRow' | 'Avro' | 'AvroConfluent' | 'Protobuf'").describe(
    'Format of the Kinesis stream.',
  ),
  'streamName?': type('string').describe('Name of the Kinesis stream.'),
  'region?': type('string').describe('AWS region of the Kinesis stream.'),
  'useEnhancedFanOut?': type('boolean | null').describe(
    'Use enhanced fan-out for the Kinesis stream.',
  ),
  'iteratorType?': type("'TRIM_HORIZON' | 'LATEST' | 'AT_TIMESTAMP'").describe(
    'Type of iterator to use when reading from the Kinesis stream. If AT_TIMESTAMP is used, the timestamp field must be provided.',
  ),
  'timestamp?': type('number.integer | null').describe(
    'UNIX timestamp to start reading from the Kinesis stream. Required if iteratorType is AT_TIMESTAMP.',
  ),
  'authentication?': type("'IAM_ROLE' | 'IAM_USER'").describe(
    'Authentication method to use with the Kinesis stream.',
  ),
  'iamRole?': type('string | null').describe(
    'IAM role to use for authentication. Required if IAM_ROLE is used.',
  ),
  'schemaRegistry?': type(ClickPipeKinesisSchemaRegistrySchema).or('null'),
})

export type ClickPipeKinesisSource = typeof ClickPipeKinesisSourceSchema.infer

export const ClickPipePostKinesisSourceSchema = type({
  'format?': type("'JSONEachRow' | 'Avro' | 'AvroConfluent' | 'Protobuf'").describe(
    'Format of the Kinesis stream.',
  ),
  'streamName?': type('string').describe('Name of the Kinesis stream.'),
  'region?': type('string').describe('AWS region of the Kinesis stream.'),
  'useEnhancedFanOut?': type('boolean | null').describe(
    'Use enhanced fan-out for the Kinesis stream.',
  ),
  'iteratorType?': type("'TRIM_HORIZON' | 'LATEST' | 'AT_TIMESTAMP'").describe(
    'Type of iterator to use when reading from the Kinesis stream. If AT_TIMESTAMP is used, the timestamp field must be provided.',
  ),
  'timestamp?': type('number.integer | null').describe(
    'UNIX timestamp to start reading from the Kinesis stream. Required if iteratorType is AT_TIMESTAMP.',
  ),
  'authentication?': type("'IAM_ROLE' | 'IAM_USER'").describe(
    'Authentication method to use with the Kinesis stream.',
  ),
  'iamRole?': type('string | null').describe(
    'IAM role to use for authentication. Required if IAM_ROLE is used.',
  ),
  'schemaRegistry?': type(ClickPipeKinesisSchemaRegistrySchema).or('null'),
  'accessKey?': type(MskIamUserSchema).or('null'),
  'protobufSchema?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'))
    .describe(
      'Base64-encoded .proto source or serialized FileDescriptorSet. Required with Protobuf format unless a schema registry is configured, and not supported with other formats.',
    ),
})

export type ClickPipePostKinesisSource = typeof ClickPipePostKinesisSourceSchema.infer

export const ClickPipePatchKinesisSourceSchema = type({
  'authentication?': type("'IAM_ROLE' | 'IAM_USER' | null").describe(
    'Authentication method to use with the Kinesis stream.',
  ),
  'iamRole?': type('string | null').describe(
    'IAM role to use for authentication. Required if IAM_ROLE is used.',
  ),
  'accessKey?': type(MskIamUserSchema).or('null'),
})

export type ClickPipePatchKinesisSource = typeof ClickPipePatchKinesisSourceSchema.infer

export const ClickPipeObjectStorageSourceSchema = type({
  'type?': type(
    "'s3' | 'gcs' | 'dospaces' | 'azureblobstorage' | 'cloudflarer2' | 'ovhobjectstorage'",
  ).describe('Type of the ObjectStorage source.'),
  'format?': type(
    "'JSONEachRow' | 'JSONAsObject' | 'CSV' | 'CSVWithNames' | 'TabSeparated' | 'TabSeparatedWithNames' | 'Parquet' | 'Avro'",
  ).describe('Format of the files.'),
  'url?': type('string').describe(
    'Provide a path to the file(s) you want to ingest. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
  ),
  'delimiter?': type('string | null').describe('Delimiter used in the files.'),
  'skipFirstLines?': type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of lines to skip at the start of each file. Only for TabSeparated and TabSeparatedWithNames formats. Can only be set at pipe creation.',
  ),
  'compression?': type(
    "'none' | 'gzip' | 'gz' | 'brotli' | 'br' | 'xz' | 'LZMA' | 'zstd' | 'auto' | null",
  ).describe('Compression algorithm used for the files.'),
  'isContinuous?': type('boolean | null').describe(
    'If set to true, the pipe will continuously read new files from the source. If set to false, the pipe will read the files only once. New files have to be uploaded lexically order.',
  ),
  'queueUrl?': type('string | null').describe(
    'Queue URL for event-based continuous ingestion. For S3, provide an SQS queue URL. For GCS, provide a Pub/Sub subscription (e.g. projects/{project}/subscriptions/{name}). When provided, files are ingested based on event notifications rather than lexicographical order. Only applicable when isContinuous is true and authentication is not public.',
  ),
  'skipInitialLoad?': type('boolean | null').describe(
    'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
  ),
  'startAfter?': type('string | null').describe(
    'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
  ),
  'authentication?': type(
    "'IAM_ROLE' | 'IAM_USER' | 'CONNECTION_STRING' | 'SERVICE_ACCOUNT' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY' | null",
  ).describe(
    'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
  ),
  'iamRole?': type('string | null').describe(
    'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
  ),
  'connectionString?': type('string | null').describe(
    'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
  ),
  'path?': type('string | null').describe(
    'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
  ),
  'azureContainerName?': type('string | null').describe(
    'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
  ),
})

export type ClickPipeObjectStorageSource = typeof ClickPipeObjectStorageSourceSchema.infer

export const ClickPipePostObjectStorageSourceSchema = type({
  'type?': type(
    "'s3' | 'gcs' | 'dospaces' | 'azureblobstorage' | 'cloudflarer2' | 'ovhobjectstorage'",
  ).describe('Type of the ObjectStorage source.'),
  'format?': type(
    "'JSONEachRow' | 'JSONAsObject' | 'CSV' | 'CSVWithNames' | 'TabSeparated' | 'TabSeparatedWithNames' | 'Parquet' | 'Avro'",
  ).describe('Format of the files.'),
  'url?': type('string').describe(
    'Provide a path to the file(s) you want to ingest. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
  ),
  'delimiter?': type('string | null').describe('Delimiter used in the files.'),
  'skipFirstLines?': type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of lines to skip at the start of each file. Only for TabSeparated and TabSeparatedWithNames formats. Can only be set at pipe creation.',
  ),
  'compression?': type(
    "'none' | 'gzip' | 'gz' | 'brotli' | 'br' | 'xz' | 'LZMA' | 'zstd' | 'auto' | null",
  ).describe('Compression algorithm used for the files.'),
  'isContinuous?': type('boolean | null').describe(
    'If set to true, the pipe will continuously read new files from the source. If set to false, the pipe will read the files only once. New files have to be uploaded lexically order.',
  ),
  'queueUrl?': type('string | null').describe(
    'Queue URL for event-based continuous ingestion. For S3, provide an SQS queue URL. For GCS, provide a Pub/Sub subscription (e.g. projects/{project}/subscriptions/{name}). When provided, files are ingested based on event notifications rather than lexicographical order. Only applicable when isContinuous is true and authentication is not public.',
  ),
  'skipInitialLoad?': type('boolean | null').describe(
    'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
  ),
  'startAfter?': type('string | null').describe(
    'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
  ),
  'authentication?': type(
    "'IAM_ROLE' | 'IAM_USER' | 'CONNECTION_STRING' | 'SERVICE_ACCOUNT' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY' | null",
  ).describe(
    'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
  ),
  'iamRole?': type('string | null').describe(
    'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
  ),
  'connectionString?': type('string | null').describe(
    'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
  ),
  'path?': type('string | null').describe(
    'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
  ),
  'azureContainerName?': type('string | null').describe(
    'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
  ),
  'accessKey?': type(MskIamUserSchema).or('null'),
  'serviceAccountKey?': type('string | null').describe(
    'Base64-encoded GCP service account JSON key. Required when authentication is SERVICE_ACCOUNT.',
  ),
})

export type ClickPipePostObjectStorageSource = typeof ClickPipePostObjectStorageSourceSchema.infer

export const ClickPipePatchObjectStorageSourceSchema = type({
  'skipInitialLoad?': type('boolean | null').describe(
    'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
  ),
  'startAfter?': type('string | null').describe(
    'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
  ),
  'authentication?': type(
    "'IAM_ROLE' | 'IAM_USER' | 'CONNECTION_STRING' | 'SERVICE_ACCOUNT' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY' | null",
  ).describe(
    'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
  ),
  'iamRole?': type('string | null').describe(
    'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
  ),
  'connectionString?': type('string | null').describe(
    'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
  ),
  'path?': type('string | null').describe(
    'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
  ),
  'azureContainerName?': type('string | null').describe(
    'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
  ),
  'accessKey?': type(MskIamUserSchema).or('null'),
  'serviceAccountKey?': type('string | null').describe(
    'Base64-encoded GCP service account JSON key. Required when authentication is SERVICE_ACCOUNT.',
  ),
})

export type ClickPipePatchObjectStorageSource = typeof ClickPipePatchObjectStorageSourceSchema.infer

export const ClickPipePostgresPipeSettingsSchema = type({
  'syncIntervalSeconds?': type('number.integer >= 1').describe(
    'Interval in seconds to sync data from Postgres during CDC replication.',
  ),
  'pullBatchSize?': type('number.integer >= 1').describe(
    'Number of rows to pull in each batch during CDC replication.',
  ),
  'publicationName?': type('string').describe(
    'PostgreSQL publication name to use for CDC replication. If not provided, ClickPipes will create one automatically.',
  ),
  'replicationMode?': type("'cdc' | 'snapshot' | 'cdc_only'").describe(
    'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
  ),
  'replicationSlotName?': type('string').describe(
    'PostgreSQL replication slot name. Only valid for "cdc_only" mode. For "cdc" mode, ClickPipes creates the slot automatically.',
  ),
  'allowNullableColumns?': type('boolean').describe(
    'Preserve nullability from Postgres in the destination ClickHouse table. When true, columns without NOT NULL constraints are created as Nullable(...). When false, all columns are non-nullable and NULL values are replaced with the default value for the type. Note: Nullable types have performance overhead in ClickHouse.',
  ),
  'initialLoadParallelism?': type('number.integer >= 1 & number.integer <= 64').describe(
    'Number of parallel workers to use per table in the initial snapshot phase.',
  ),
  'snapshotNumRowsPerPartition?': type('number.integer >= 1000').describe(
    'Number of rows per partition during the snapshot phase.',
  ),
  'snapshotNumberOfParallelTables?': type('number.integer >= 1 & number.integer <= 64').describe(
    'Number of tables to snapshot in parallel during the initial load phase.',
  ),
  'enableFailoverSlots?': type('boolean').describe(
    'Enable failover support for the replication slot on PG17 and newer. Only applicable when ClickPipes creates the replication slot (i.e., replicationSlotName is NOT provided).',
  ),
  'deleteOnMerge?': type('boolean').describe(
    'Enable hard delete behavior in ReplacingMergeTree for PostgreSQL DELETE operations.',
  ),
  'useJsonNativeFormat?': type('boolean').describe(
    'Store json and jsonb columns in native ClickHouse JSON format (requires ClickHouse 25.3+). Non-object values are wrapped as {"_value": ...}, and json[]/jsonb[] become Array(JSON). When disabled, JSON data is stored as String. Can only be set at creation. Must be enabled for your organization.',
  ),
})

export type ClickPipePostgresPipeSettings = typeof ClickPipePostgresPipeSettingsSchema.infer

export const ClickPipePatchPostgresPipeSettingsSchema = type({
  'syncIntervalSeconds?': type('number.integer >= 1 | null').describe(
    'Interval in seconds to sync data from Postgres during CDC replication.',
  ),
  'pullBatchSize?': type('number.integer >= 1 | null').describe(
    'Number of rows to pull in each batch during CDC replication.',
  ),
})

export type ClickPipePatchPostgresPipeSettings =
  typeof ClickPipePatchPostgresPipeSettingsSchema.infer

export const ClickPipePostgresPipeTableMappingSchema = type({
  'sourceSchemaName?': type('string').describe('PostgreSQL source schema name.'),
  'sourceTable?': type('string').describe('PostgreSQL source table name.'),
  'targetTable?': type('string').describe(
    'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_schema_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
  ),
  'excludedColumns?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'List of column names to exclude from replication. Column names must be unique within this list.',
    ),
  'useCustomSortingKey?': type('boolean').describe(
    'Whether to use a custom sorting key. If true, sortingKeys must be provided. If false or omitted, the default sorting key is the PostgreSQL primary key.',
  ),
  'sortingKeys?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. Only used when useCustomSortingKey is true. Column names must be unique within this list.',
    ),
  'tableEngine?': type("'MergeTree' | 'ReplacingMergeTree' | 'Null'").describe(
    'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
  ),
  'partitionKey?': type('string').describe(
    'Custom partitioning column used for parallel snapshotting. Only beneficial for PostgreSQL 13 (no benefit for PG14+, which supports indexed ctid scans). Must be an indexed column of type: `smallint`, `integer`, `bigint`, `timestamp without time zone`, or `timestamp with time zone`. Unrelated to ClickHouse partitioning.',
  ),
  'partitionByExpr?': type('string').describe(
    'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
  ),
})

export type ClickPipePostgresPipeTableMapping = typeof ClickPipePostgresPipeTableMappingSchema.infer

export const ClickPipePatchPostgresPipeRemoveTableMappingSchema = type({
  'sourceSchemaName?': type('string | null').describe('PostgreSQL source schema name.'),
  'sourceTable?': type('string | null').describe('PostgreSQL source table name.'),
  'targetTable?': type('string | null').describe(
    'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_schema_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
  ),
  'tableEngine?': type("'MergeTree' | 'ReplacingMergeTree' | 'Null' | null").describe(
    'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
  ),
  'partitionKey?': type('string | null').describe(
    'Custom partitioning column used for parallel snapshotting. Only beneficial for PostgreSQL 13 (no benefit for PG14+, which supports indexed ctid scans). Must be an indexed column of type: `smallint`, `integer`, `bigint`, `timestamp without time zone`, or `timestamp with time zone`. Unrelated to ClickHouse partitioning.',
  ),
  'partitionByExpr?': type('string | null').describe(
    'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
  ),
})

export type ClickPipePatchPostgresPipeRemoveTableMapping =
  typeof ClickPipePatchPostgresPipeRemoveTableMappingSchema.infer

export const ClickPipePostgresSourceSchema = type({
  'type?': type(
    "'postgres' | 'supabase' | 'neon' | 'alloydb' | 'planetscale' | 'rdspostgres' | 'aurorapostgres' | 'cloudsqlpostgres' | 'azurepostgres' | 'crunchybridge' | 'tigerdata' | null",
  ).describe('Type of the Postgres source. Defaults to "postgres" if not specified.'),
  'host?': type('string').describe(
    'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
  ),
  'port?': type('number.integer >= 1 & number.integer <= 65535').describe(
    'PostgreSQL server port.',
  ),
  'database?': type('string').describe('PostgreSQL database name to replicate from.'),
  'authentication?': type("'basic' | 'IAM_ROLE' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'").describe(
    'Authentication method for Postgres connection. IAM_ROLE is only available for services on AWS.',
  ),
  'iamRole?': type('string').describe(
    'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
  ),
  'tlsHost?': type('string').describe('TLS/SSL host for secure connections.'),
  'caCertificate?': type('string').describe(
    'PEM encoded CA certificate to validate the Postgres server certificate.',
  ),
  'disableTls?': type('boolean').describe(
    'Disable TLS for the Postgres connection. Use with caution in production environments.',
  ),
  'skipCertVerification?': type('boolean').describe(
    'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
  ),
  'settings?': ClickPipePostgresPipeSettingsSchema,
  'tableMappings?': type(ClickPipePostgresPipeTableMappingSchema)
    .array()
    .describe(
      'List of table mappings defining which PostgreSQL tables to replicate and how they map to ClickHouse tables.',
    ),
})

export type ClickPipePostgresSource = typeof ClickPipePostgresSourceSchema.infer

export const ClickPipeMutatePostgresSourceSchema = type({
  'type?': type(
    "'postgres' | 'supabase' | 'neon' | 'alloydb' | 'planetscale' | 'rdspostgres' | 'aurorapostgres' | 'cloudsqlpostgres' | 'azurepostgres' | 'crunchybridge' | 'tigerdata' | null",
  ).describe('Type of the Postgres source. Defaults to "postgres" if not specified.'),
  'credentials?': PLAINSchema,
  'host?': type('string').describe(
    'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
  ),
  'port?': type('number.integer >= 1 & number.integer <= 65535').describe(
    'PostgreSQL server port.',
  ),
  'database?': type('string').describe('PostgreSQL database name to replicate from.'),
  'settings?': ClickPipePostgresPipeSettingsSchema,
  'authentication?': type("'basic' | 'IAM_ROLE' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'").describe(
    'Authentication method for Postgres connection. IAM_ROLE is only available for services on AWS.',
  ),
  'iamRole?': type('string').describe(
    'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
  ),
  'tlsHost?': type('string').describe('TLS/SSL host for secure connections.'),
  'caCertificate?': type('string').describe(
    'PEM encoded CA certificate to validate the Postgres server certificate.',
  ),
  'disableTls?': type('boolean').describe(
    'Disable TLS for the Postgres connection. Use with caution in production environments. Defaults to false when omitted.',
  ),
  'skipCertVerification?': type('boolean').describe(
    'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
  ),
  'tableMappings?': type(ClickPipePostgresPipeTableMappingSchema)
    .array()
    .describe(
      'List of table mappings defining which PostgreSQL tables to replicate and how they map to ClickHouse tables.',
    ),
})

export type ClickPipeMutatePostgresSource = typeof ClickPipeMutatePostgresSourceSchema.infer

export const ClickPipePatchPostgresSourceSchema = type({
  'credentials?': PLAINSchema,
  'host?': type('string | null').describe(
    'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
  ),
  'port?': type('number.integer >= 1 & number.integer <= 65535 | null').describe(
    'PostgreSQL server port.',
  ),
  'database?': type('string | null').describe('PostgreSQL database name to replicate from.'),
  'tlsHost?': type('string | null').describe('TLS/SSL host for secure connections.'),
  'caCertificate?': type('string | null').describe(
    'PEM encoded CA certificate to validate the Postgres server certificate.',
  ),
  'disableTls?': type('boolean | null').describe(
    'Disable TLS for the Postgres connection. Use with caution in production environments.',
  ),
  'skipCertVerification?': type('boolean | null').describe(
    'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
  ),
  'settings?': ClickPipePatchPostgresPipeSettingsSchema,
  'tableMappingsToAdd?': type(type(ClickPipePostgresPipeTableMappingSchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Table mappings to add to the pipe. Can be an empty array if no tables are being added.',
    ),
  'tableMappingsToRemove?': type(type(ClickPipePatchPostgresPipeRemoveTableMappingSchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Table mappings to remove from the pipe. Only sourceSchemaName, sourceTable, and targetTable are required for removal.',
    ),
})

export type ClickPipePatchPostgresSource = typeof ClickPipePatchPostgresSourceSchema.infer

export const ClickPipeMySQLPipeSettingsSchema = type({
  'syncIntervalSeconds?': type('number.integer >= 1').describe(
    'Interval in seconds to sync data from MySQL during CDC replication.',
  ),
  'pullBatchSize?': type('number.integer >= 1').describe(
    'Number of rows to pull in each batch during CDC replication.',
  ),
  replicationMode: type("'cdc' | 'snapshot' | 'cdc_only'").describe(
    'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
  ),
  'replicationMechanism?': type("'GTID' | 'FILE_POS'").describe(
    'MySQL replication mechanism: "GTID" (Global Transaction Identifier) or "FILE_POS" (binary log file and position). Defaults to "GTID" if not specified. MariaDB supports "GTID" only. For "FILE_POS" on MySQL, contact support.',
  ),
  'useCompression?': type('boolean').describe('Enable compression for the MySQL connection.'),
  'allowNullableColumns?': type('boolean').describe(
    'Preserve nullability from MySQL in the destination ClickHouse table. When true, columns without NOT NULL constraints are created as Nullable(...). When false, all columns are non-nullable and NULL values are replaced with the default value for the type. Note: Nullable types have performance overhead in ClickHouse.',
  ),
  'initialLoadParallelism?': type('number.integer >= 1 & number.integer <= 64').describe(
    'Number of parallel workers to use per table in the initial snapshot phase.',
  ),
  'snapshotNumRowsPerPartition?': type('number.integer >= 1000').describe(
    'Number of rows per partition during the snapshot phase.',
  ),
  'snapshotNumberOfParallelTables?': type('number.integer >= 1 & number.integer <= 64').describe(
    'Number of tables to snapshot in parallel during the initial load phase.',
  ),
  'deleteOnMerge?': type('boolean').describe(
    'Enable hard delete behavior in ReplacingMergeTree for MySQL DELETE operations.',
  ),
  'useJsonNativeFormat?': type('boolean').describe(
    'Store JSON columns in native ClickHouse JSON format (requires ClickHouse 25.3+). Non-object values are wrapped as {"_value": ...}. When disabled, JSON data is stored as String. Can only be set at creation. Must be enabled for your organization.',
  ),
})

export type ClickPipeMySQLPipeSettings = typeof ClickPipeMySQLPipeSettingsSchema.infer

export const ClickPipePatchMySQLPipeSettingsSchema = type({
  'syncIntervalSeconds?': type('number.integer >= 1 | null').describe(
    'Interval in seconds to sync data from MySQL during CDC replication.',
  ),
  'pullBatchSize?': type('number.integer >= 1 | null').describe(
    'Number of rows to pull in each batch during CDC replication.',
  ),
  'useCompression?': type('boolean | null').describe(
    'Enable compression for the MySQL connection.',
  ),
})

export type ClickPipePatchMySQLPipeSettings = typeof ClickPipePatchMySQLPipeSettingsSchema.infer

export const ClickPipeMySQLPipeTableMappingSchema = type({
  sourceSchemaName: type('string').describe('MySQL source database name.'),
  sourceTable: type('string').describe('MySQL source table name.'),
  targetTable: type('string').describe(
    'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_database_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
  ),
  'excludedColumns?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'List of column names to exclude from replication. Column names must be unique within this list.',
    ),
  'useCustomSortingKey?': type('boolean').describe(
    'Whether to use a custom sorting key. If true, sortingKeys must be provided. If false or omitted, the default sorting key is the MySQL primary key.',
  ),
  'sortingKeys?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. Only used when useCustomSortingKey is true. Column names must be unique within this list.',
    ),
  'tableEngine?': type("'MergeTree' | 'ReplacingMergeTree' | 'Null'").describe(
    'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
  ),
  'partitionKey?': type('string').describe(
    'Custom partitioning column used for parallel snapshotting. Must be an indexed column of an integer, date, datetime or timestamp type. Unrelated to ClickHouse partitioning.',
  ),
  'partitionByExpr?': type('string').describe(
    'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
  ),
})

export type ClickPipeMySQLPipeTableMapping = typeof ClickPipeMySQLPipeTableMappingSchema.infer

export const ClickPipePatchMySQLPipeRemoveTableMappingSchema = type({
  sourceSchemaName: type('string | null').describe('MySQL source database name.'),
  sourceTable: type('string | null').describe('MySQL source table name.'),
  targetTable: type('string | null').describe(
    'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_database_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
  ),
  'tableEngine?': type("'MergeTree' | 'ReplacingMergeTree' | 'Null' | null").describe(
    'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
  ),
  'partitionKey?': type('string | null').describe(
    'Custom partitioning column used for parallel snapshotting. Must be an indexed column of an integer, date, datetime or timestamp type. Unrelated to ClickHouse partitioning.',
  ),
  'partitionByExpr?': type('string | null').describe(
    'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
  ),
})

export type ClickPipePatchMySQLPipeRemoveTableMapping =
  typeof ClickPipePatchMySQLPipeRemoveTableMappingSchema.infer

export const ClickPipeMySQLSourceSchema = type({
  'type?': type(
    "'mysql' | 'rdsmysql' | 'auroramysql' | 'cloudsqlmysql' | 'mariadb' | 'rdsmariadb' | null",
  ).describe('Type of the MySQL source. Defaults to "mysql" if not specified.'),
  host: type('string').describe(
    'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
  ),
  port: type('number.integer >= 1 & number.integer <= 65535').describe('MySQL server port.'),
  'authentication?': type("'basic' | 'IAM_ROLE' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'").describe(
    'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
  ),
  'iamRole?': type('string').describe(
    'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
  ),
  'tlsHost?': type('string').describe('TLS/SSL host for secure connections.'),
  'caCertificate?': type('string').describe(
    'PEM encoded CA certificate to validate the MySQL server certificate.',
  ),
  'disableTls?': type('boolean').describe(
    'Disable TLS for the MySQL connection. Use with caution in production environments.',
  ),
  'skipCertVerification?': type('boolean').describe(
    'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
  ),
  'serverId?': type('number.integer >= 1 & number.integer <= 4294967295').describe(
    'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
  ),
  settings: ClickPipeMySQLPipeSettingsSchema,
  tableMappings: type(ClickPipeMySQLPipeTableMappingSchema)
    .array()
    .describe(
      'List of table mappings defining which MySQL tables to replicate and how they map to ClickHouse tables.',
    ),
})

export type ClickPipeMySQLSource = typeof ClickPipeMySQLSourceSchema.infer

export const ClickPipeMutateMySQLSourceSchema = type({
  'type?': type(
    "'mysql' | 'rdsmysql' | 'auroramysql' | 'cloudsqlmysql' | 'mariadb' | 'rdsmariadb' | null",
  ).describe('Type of the MySQL source. Defaults to "mysql" if not specified.'),
  'credentials?': PLAINSchema,
  host: type('string').describe(
    'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
  ),
  port: type('number.integer >= 1 & number.integer <= 65535').describe('MySQL server port.'),
  settings: ClickPipeMySQLPipeSettingsSchema,
  'authentication?': type("'basic' | 'IAM_ROLE' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'").describe(
    'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
  ),
  'iamRole?': type('string').describe(
    'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
  ),
  'tlsHost?': type('string').describe('TLS/SSL host for secure connections.'),
  'caCertificate?': type('string').describe(
    'PEM encoded CA certificate to validate the MySQL server certificate.',
  ),
  'disableTls?': type('boolean').describe(
    'Disable TLS for the MySQL connection. Use with caution in production environments. Defaults to false when omitted.',
  ),
  'skipCertVerification?': type('boolean').describe(
    'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
  ),
  'serverId?': type('number.integer >= 1 & number.integer <= 4294967295').describe(
    'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
  ),
  tableMappings: type(ClickPipeMySQLPipeTableMappingSchema)
    .array()
    .describe(
      'List of table mappings defining which MySQL tables to replicate and how they map to ClickHouse tables.',
    ),
})

export type ClickPipeMutateMySQLSource = typeof ClickPipeMutateMySQLSourceSchema.infer

export const ClickPipePatchMySQLSourceSchema = type({
  'credentials?': PLAINSchema,
  host: type('string | null').describe(
    'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
  ),
  port: type('number.integer >= 1 & number.integer <= 65535 | null').describe('MySQL server port.'),
  'authentication?': type(
    "'basic' | 'IAM_ROLE' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY' | null",
  ).describe(
    'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
  ),
  'iamRole?': type('string | null').describe(
    'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
  ),
  'tlsHost?': type('string | null').describe('TLS/SSL host for secure connections.'),
  'caCertificate?': type('string | null').describe(
    'PEM encoded CA certificate to validate the MySQL server certificate.',
  ),
  'disableTls?': type('boolean | null').describe(
    'Disable TLS for the MySQL connection. Use with caution in production environments.',
  ),
  'skipCertVerification?': type('boolean | null').describe(
    'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
  ),
  'serverId?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
    'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
  ),
  'settings?': ClickPipePatchMySQLPipeSettingsSchema,
  'tableMappingsToAdd?': type(type(ClickPipeMySQLPipeTableMappingSchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Table mappings to add to the pipe. Can be an empty array if no tables are being added.',
    ),
  'tableMappingsToRemove?': type(type(ClickPipePatchMySQLPipeRemoveTableMappingSchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Table mappings to remove from the pipe. Only sourceSchemaName, sourceTable, and targetTable are required for removal.',
    ),
})

export type ClickPipePatchMySQLSource = typeof ClickPipePatchMySQLSourceSchema.infer

export const ClickPipeBigQueryPipeSettingsSchema = type({
  replicationMode: type('string').describe(
    'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
  ),
  'replicationMethod?': type('string').describe(
    'How changes are captured from BigQuery. "query_based" polls each table using a watermark timestamp column, "events_based" reads the BigQuery change history using the APPENDS or CHANGES table function. Required for "cdc" and "cdc_only" replication modes and not allowed for "snapshot".',
  ),
  'syncIntervalSeconds?': type('number.integer >= 1').describe(
    'Interval in seconds between CDC syncs. Not allowed for "snapshot" replication mode.',
  ),
  'queryCdcPullSyncParallelism?': type('number.integer >= 1').describe(
    'Number of tables pulled in parallel during a CDC sync. Not allowed for "snapshot" replication mode.',
  ),
  'syncDelaySeconds?': type('number.integer >= 0').describe(
    'Each CDC sync reads data only up to now minus this delay, giving recently written rows time to become visible in BigQuery. Increase it if your tables are loaded via batch jobs or Google Cloud Dataflow; if set too low, late-visible rows may be skipped. Not allowed for "snapshot" replication mode.',
  ),
  'pullWindowSizeSeconds?': type('number.integer >= 1').describe(
    'Maximum amount of time one pull (query) can cover. Applies when the pipe has fallen behind, e.g. on the first CDC sync or when resuming after a pause: with a 6 hour limit, a pipe that is 3 days behind catches up in 12 smaller pulls instead of one large query. If a pull fails, only that pull is retried. Not allowed for "snapshot" replication mode.',
  ),
  'syncCron?': type('string').describe(
    'Standard 5-field cron expression (or a descriptor such as "@hourly") that schedules CDC syncs, e.g. "0 * * * *" to sync every hour sharp. Evaluated in UTC unless prefixed with "CRON_TZ=<zone>". Must not fire more than once a minute. Syncs run on this schedule instead of every syncIntervalSeconds, so the two cannot both be set. Not allowed for "snapshot" replication mode.',
  ),
  'allowNullableColumns?': type('boolean').describe(
    'Allow nullable columns in the destination table.',
  ),
  'initialLoadParallelism?': type('number.integer >= 1 & number.integer <= 64').describe(
    'Number of parallel workers during initial load.',
  ),
  'snapshotNumRowsPerPartition?': type('number').describe(
    'Number of rows to snapshot per partition.',
  ),
  'snapshotNumberOfParallelTables?': type('number.integer >= 1 & number.integer <= 64').describe(
    'Number of parallel tables to snapshot.',
  ),
})

export type ClickPipeBigQueryPipeSettings = typeof ClickPipeBigQueryPipeSettingsSchema.infer

export const ClickPipeBigQueryPipeTableMappingSchema = type({
  sourceDatasetName: type('string').describe('Source BigQuery dataset name.'),
  sourceTable: type('string').describe('Source table name.'),
  targetTable: type('string').describe('Target ClickHouse table name.'),
  'excludedColumns?': type('string[]').describe('Columns to exclude from the target table.'),
  'useCustomSortingKey?': type('boolean').describe(
    'Whether to use a custom sorting key for the target table.',
  ),
  'sortingKeys?': type('string[]').describe(
    'Ordered list of columns to use as sorting key for the target table.',
  ),
  'tableEngine?': type("'MergeTree' | 'ReplacingMergeTree' | 'Null'").describe(
    'Table engine to use for the target table.',
  ),
  'queryCdcWatermarkColumn?': type('string').describe(
    'Source column of type TIMESTAMP used as the CDC watermark. Required for every table when replicationMethod is "query_based"; not allowed otherwise.',
  ),
  'eventsFunction?': type('string').describe(
    'BigQuery table function used to read changes: "appends" (newly appended rows) or "changes" (all row changes). Required for every table when replicationMethod is "events_based"; not allowed otherwise.',
  ),
})

export type ClickPipeBigQueryPipeTableMapping = typeof ClickPipeBigQueryPipeTableMappingSchema.infer

export const ClickPipeBigQueryServiceAccountSourceSchema = type({
  snapshotStagingPath: type('string').describe(
    'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
  ),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: type(ClickPipeBigQueryPipeTableMappingSchema)
    .array()
    .describe('Table mappings for BigQuery pipe.'),
  authentication: type("'SERVICE_ACCOUNT'").describe(
    'Authenticated with a Google Cloud service account JSON key.',
  ),
  'projectId?': type('string').describe('GCP project ID that owns the BigQuery resources.'),
})

export type ClickPipeBigQueryServiceAccountSource =
  typeof ClickPipeBigQueryServiceAccountSourceSchema.infer

export const ClickPipeBigQueryWorkloadIdentitySourceSchema = type({
  snapshotStagingPath: type('string').describe(
    'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
  ),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: type(ClickPipeBigQueryPipeTableMappingSchema)
    .array()
    .describe('Table mappings for BigQuery pipe.'),
  authentication: type("'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'").describe(
    'Authenticated with the ClickPipes service tenant identity. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
  ),
  'projectId?': type('string').describe(
    'GCP project ID that owns the BigQuery resources. Older pipes created outside OpenAPI may omit this field.',
  ),
})

export type ClickPipeBigQueryWorkloadIdentitySource =
  typeof ClickPipeBigQueryWorkloadIdentitySourceSchema.infer

export const ClickPipeBigQuerySourceSchema = type(ClickPipeBigQueryServiceAccountSourceSchema).or(
  ClickPipeBigQueryWorkloadIdentitySourceSchema,
)

export type ClickPipeBigQuerySource = typeof ClickPipeBigQuerySourceSchema.infer

export const ClickPipePostBigQueryServiceAccountSourceSchema = type({
  snapshotStagingPath: type('string').describe(
    'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
  ),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: type(ClickPipeBigQueryPipeTableMappingSchema)
    .array()
    .describe('Table mappings for BigQuery pipe.'),
  'authentication?': type("'SERVICE_ACCOUNT'").describe(
    'Authenticate with a Google Cloud service account JSON key. Defaults to SERVICE_ACCOUNT when omitted.',
  ),
  'projectId?': type('string').describe('GCP project ID that owns the BigQuery resources.'),
  credentials: ServiceAccountSchema,
  '+': 'reject',
})

export type ClickPipePostBigQueryServiceAccountSource =
  typeof ClickPipePostBigQueryServiceAccountSourceSchema.infer

export const ClickPipePostBigQueryWorkloadIdentitySourceSchema = type({
  snapshotStagingPath: type('string').describe(
    'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
  ),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: type(ClickPipeBigQueryPipeTableMappingSchema)
    .array()
    .describe('Table mappings for BigQuery pipe.'),
  authentication: type("'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'").describe(
    'Authenticate with the ClickPipes service tenant identity. Customer credentials must not be provided. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
  ),
  projectId: type('string').describe('GCP project ID that owns the BigQuery resources.'),
  '+': 'reject',
})

export type ClickPipePostBigQueryWorkloadIdentitySource =
  typeof ClickPipePostBigQueryWorkloadIdentitySourceSchema.infer

export const ClickPipeMutateBigQuerySourceSchema = type(
  ClickPipePostBigQueryServiceAccountSourceSchema,
).or(ClickPipePostBigQueryWorkloadIdentitySourceSchema)

export type ClickPipeMutateBigQuerySource = typeof ClickPipeMutateBigQuerySourceSchema.infer

export const ClickPipeMongoDBPipeSettingsSchema = type({
  'syncIntervalSeconds?': type('number.integer >= 1').describe(
    'Interval in seconds to sync data from MongoDB during CDC replication.',
  ),
  'pullBatchSize?': type('number.integer >= 1').describe(
    'Number of rows to pull in each batch during CDC replication.',
  ),
  replicationMode: type("'cdc' | 'snapshot' | 'cdc_only'").describe(
    'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
  ),
  'initialLoadParallelism?': type('number.integer >= 1 & number.integer <= 64').describe(
    'Number of parallel workers to use per collection in the initial snapshot phase.',
  ),
  'snapshotNumRowsPerPartition?': type('number.integer >= 1000').describe(
    'Number of rows per partition during the snapshot phase.',
  ),
  'snapshotNumberOfParallelTables?': type('number.integer >= 1 & number.integer <= 64').describe(
    'Number of collections to snapshot in parallel during the initial load phase.',
  ),
  'deleteOnMerge?': type('boolean').describe(
    'Enable hard delete behavior in ReplacingMergeTree for MongoDB DELETE operations.',
  ),
  'useJsonNativeFormat?': type('boolean').describe(
    'Store JSON values in native ClickHouse JSON format. When disabled, JSON data is stored as String.',
  ),
})

export type ClickPipeMongoDBPipeSettings = typeof ClickPipeMongoDBPipeSettingsSchema.infer

export const ClickPipePatchMongoDBPipeSettingsSchema = type({
  'syncIntervalSeconds?': type('number.integer >= 1 | null').describe(
    'Interval in seconds to sync data from MongoDB during CDC replication.',
  ),
  'pullBatchSize?': type('number.integer >= 1 | null').describe(
    'Number of rows to pull in each batch during CDC replication.',
  ),
})

export type ClickPipePatchMongoDBPipeSettings = typeof ClickPipePatchMongoDBPipeSettingsSchema.infer

export const ClickPipeMongoDBPipeColumnSchema = type({
  name: type('string').describe('Top-level document field name.'),
  type: type('string').describe(
    'ClickHouse type the field is replicated as. Must be a valid ClickHouse column type supported by structured ingestion.',
  ),
})

export type ClickPipeMongoDBPipeColumn = typeof ClickPipeMongoDBPipeColumnSchema.infer

export const ClickPipeMongoDBStructuredIngestionSchema = type({
  enabled: type('boolean').describe(
    'Replicate the collection into typed ClickHouse columns instead of a single JSON document column.',
  ),
  'dropUnexpectedValues?': type('boolean').describe(
    "When true, values that don't fit their column are reported with only the field name and reason, without the value.",
  ),
  'columns?': type(ClickPipeMongoDBPipeColumnSchema)
    .array()
    .describe(
      'Typed columns of the collection, taken as provided. When omitted, the columns are inferred from a sample of the collection documents. The _id document is always replicated and uses String type.',
    ),
  'excludedColumns?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Names of columns, provided or inferred, to leave out of replication. Names that match no column are ignored. Column names must be unique within this list.',
    ),
  'sortingKeys?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. When omitted, the sorting key is the _id document key.',
    ),
  'partitionByExpr?': type('string').describe(
    'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
  ),
})

export type ClickPipeMongoDBStructuredIngestion =
  typeof ClickPipeMongoDBStructuredIngestionSchema.infer

export const ClickPipeMongoDBTableConfigSchema = type({
  'persistDeletedDocuments?': type('boolean').describe(
    'Persist the full document as it was right before it was deleted, instead of only its _id. Requires changeStreamPreAndPostImages to be enabled on the source collection.',
  ),
})

export type ClickPipeMongoDBTableConfig = typeof ClickPipeMongoDBTableConfigSchema.infer

export const ClickPipeMongoDBPipeTableMappingSchema = type({
  sourceDatabaseName: type('string').describe('MongoDB source database name.'),
  sourceCollection: type('string').describe('MongoDB source collection name.'),
  targetTable: type('string').describe(
    'ClickHouse target table name. The table will be created automatically if it does not exist.',
  ),
  'tableEngine?': type("'MergeTree' | 'ReplacingMergeTree' | 'Null'").describe(
    'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
  ),
  'structuredIngestion?': ClickPipeMongoDBStructuredIngestionSchema,
  'mongoConfig?': ClickPipeMongoDBTableConfigSchema,
})

export type ClickPipeMongoDBPipeTableMapping = typeof ClickPipeMongoDBPipeTableMappingSchema.infer

export const ClickPipePatchMongoDBPipeRemoveTableMappingSchema = type({
  sourceDatabaseName: type('string | null').describe('MongoDB source database name.'),
  sourceCollection: type('string | null').describe('MongoDB source collection name.'),
  targetTable: type('string | null').describe(
    'ClickHouse target table name. The table will be created automatically if it does not exist.',
  ),
  'tableEngine?': type("'MergeTree' | 'ReplacingMergeTree' | 'Null' | null").describe(
    'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
  ),
})

export type ClickPipePatchMongoDBPipeRemoveTableMapping =
  typeof ClickPipePatchMongoDBPipeRemoveTableMappingSchema.infer

export const ClickPipeMongoDBSourceSchema = type({
  uri: type('string').describe(
    'MongoDB connection URI. Supports both standard URIs (mongodb://...) and SRV URIs (mongodb+srv://...). Embedded credentials are redacted from API responses, so the returned value can differ from what was submitted.',
  ),
  readPreference: type(
    "'primary' | 'primaryPreferred' | 'secondary' | 'secondaryPreferred' | 'nearest'",
  ).describe('MongoDB read preference for replica set reads.'),
  'tlsHost?': type('string').describe('TLS/SSL host for secure connections.'),
  'disableTls?': type('boolean').describe(
    'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
  ),
  'skipCertVerification?': type('boolean').describe(
    'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
  ),
  'caCertificate?': type('string').describe(
    'PEM encoded CA certificate to validate the MongoDB server certificate.',
  ),
  'settings?': ClickPipeMongoDBPipeSettingsSchema,
  'tableMappings?': type(ClickPipeMongoDBPipeTableMappingSchema)
    .array()
    .describe(
      'List of collection mappings defining which MongoDB collections to replicate and how they map to ClickHouse tables.',
    ),
})

export type ClickPipeMongoDBSource = typeof ClickPipeMongoDBSourceSchema.infer

export const ClickPipeMutateMongoDBSourceSchema = type({
  'credentials?': PLAINSchema,
  uri: type('string').describe(
    'MongoDB connection URI. Supports both standard URIs (mongodb://...) and SRV URIs (mongodb+srv://...). Embedded credentials are redacted from API responses, so the returned value can differ from what was submitted.',
  ),
  readPreference: type(
    "'primary' | 'primaryPreferred' | 'secondary' | 'secondaryPreferred' | 'nearest'",
  ).describe('MongoDB read preference for replica set reads.'),
  'tlsHost?': type('string').describe('TLS/SSL host for secure connections.'),
  'disableTls?': type('boolean').describe(
    'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
  ),
  'skipCertVerification?': type('boolean').describe(
    'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
  ),
  'caCertificate?': type('string').describe(
    'PEM encoded CA certificate to validate the MongoDB server certificate.',
  ),
  settings: ClickPipeMongoDBPipeSettingsSchema,
  tableMappings: type(ClickPipeMongoDBPipeTableMappingSchema)
    .array()
    .describe(
      'List of collection mappings defining which MongoDB collections to replicate and how they map to ClickHouse tables.',
    ),
})

export type ClickPipeMutateMongoDBSource = typeof ClickPipeMutateMongoDBSourceSchema.infer

export const ClickPipePatchMongoDBSourceSchema = type({
  'credentials?': PLAINSchema,
  uri: type('string | null').describe(
    'MongoDB connection URI (mongodb:// or mongodb+srv://). Credentials are redacted in responses; a masked value is never saved as a credential, so a real credential equal to [REDACTED] cannot be set. To change the connection, send the full URI with real credentials; omit this field or resend the redacted value to leave it unchanged.',
  ),
  readPreference: type(
    "'primary' | 'primaryPreferred' | 'secondary' | 'secondaryPreferred' | 'nearest' | null",
  ).describe('MongoDB read preference for replica set reads.'),
  'tlsHost?': type('string | null').describe('TLS/SSL host for secure connections.'),
  'disableTls?': type('boolean | null').describe(
    'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
  ),
  'skipCertVerification?': type('boolean | null').describe(
    'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
  ),
  'caCertificate?': type('string | null').describe(
    'PEM encoded CA certificate to validate the MongoDB server certificate.',
  ),
  'settings?': ClickPipePatchMongoDBPipeSettingsSchema,
  'tableMappingsToAdd?': type(type(ClickPipeMongoDBPipeTableMappingSchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Collection mappings to add to the pipe. Can be an empty array if no collections are being added.',
    ),
  'tableMappingsToRemove?': type(type(ClickPipePatchMongoDBPipeRemoveTableMappingSchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Collection mappings to remove from the pipe. Only sourceDatabaseName, sourceCollection, and targetTable are required for removal.',
    ),
})

export type ClickPipePatchMongoDBSource = typeof ClickPipePatchMongoDBSourceSchema.infer

export const ClickPipePubSubSourceSchema = type({
  format: type("'JSONEachRow' | 'Avro' | 'Protobuf'").describe(
    'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
  ),
  projectId: type('string').describe('GCP project ID that owns the Pub/Sub topic.'),
  topic: type('string').describe('Pub/Sub topic name (not the fully-qualified path).'),
  authentication: type("'SERVICE_ACCOUNT' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'").describe(
    'Authentication method to use with GCP Pub/Sub. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
  ),
  seekType: type("'latest' | 'earliest' | 'timestamp'").describe(
    'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
  ),
  'seekTimestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
    ),
  'filter?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  )
    .or('null')
    .describe('Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.'),
  'enableOrdering?': type('boolean | null').describe(
    'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
  ),
  'ackDeadline?': type('number.integer >= 10 & number.integer <= 600 | null').describe(
    'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
  ),
})

export type ClickPipePubSubSource = typeof ClickPipePubSubSourceSchema.infer

export const ClickPipePostPubSubServiceAccountSourceSchema = type({
  format: type("'JSONEachRow' | 'Avro' | 'Protobuf'").describe(
    'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
  ),
  projectId: type('string').describe('GCP project ID that owns the Pub/Sub topic.'),
  topic: type('string').describe('Pub/Sub topic name (not the fully-qualified path).'),
  authentication: type("'SERVICE_ACCOUNT'").describe(
    'Authenticate with a GCP service account JSON key.',
  ),
  seekType: type("'latest' | 'earliest' | 'timestamp'").describe(
    'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
  ),
  'seekTimestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
    ),
  'filter?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  )
    .or('null')
    .describe('Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.'),
  'enableOrdering?': type('boolean | null').describe(
    'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
  ),
  'ackDeadline?': type('number.integer >= 10 & number.integer <= 600 | null').describe(
    'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
  ),
  serviceAccountKey: ServiceAccountSchema,
  '+': 'reject',
})

export type ClickPipePostPubSubServiceAccountSource =
  typeof ClickPipePostPubSubServiceAccountSourceSchema.infer

export const ClickPipePostPubSubWorkloadIdentitySourceSchema = type({
  format: type("'JSONEachRow' | 'Avro' | 'Protobuf'").describe(
    'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
  ),
  projectId: type('string').describe('GCP project ID that owns the Pub/Sub topic.'),
  topic: type('string').describe('Pub/Sub topic name (not the fully-qualified path).'),
  authentication: type("'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'").describe(
    'SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
  ),
  seekType: type("'latest' | 'earliest' | 'timestamp'").describe(
    'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
  ),
  'seekTimestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
    ),
  'filter?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  )
    .or('null')
    .describe('Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.'),
  'enableOrdering?': type('boolean | null').describe(
    'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
  ),
  'ackDeadline?': type('number.integer >= 10 & number.integer <= 600 | null').describe(
    'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
  ),
  '+': 'reject',
})

export type ClickPipePostPubSubWorkloadIdentitySource =
  typeof ClickPipePostPubSubWorkloadIdentitySourceSchema.infer

export const ClickPipePostPubSubSourceSchema = type(
  ClickPipePostPubSubServiceAccountSourceSchema,
).or(ClickPipePostPubSubWorkloadIdentitySourceSchema)

export type ClickPipePostPubSubSource = typeof ClickPipePostPubSubSourceSchema.infer

export const ClickPipePatchPubSubSourceSchema = type({
  authentication: type("'SERVICE_ACCOUNT' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY' | null").describe(
    'Authentication method to use with GCP Pub/Sub. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
  ),
  'ackDeadline?': type('number.integer >= 10 & number.integer <= 600 | null').describe(
    'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
  ),
  'serviceAccountKey?': type(ServiceAccountSchema).or('null'),
})

export type ClickPipePatchPubSubSource = typeof ClickPipePatchPubSubSourceSchema.infer

export const ClickPipesGcpWorkloadIdentityContextSchema = type({
  'supported?': type('boolean').describe(
    'Whether the ClickPipes deployment supports GCP workload identity, which is in Beta. The principal field identifies the GCP service account used for source access.',
  ),
  'ready?': type('boolean | null').describe(
    'Whether the service tenant identity is ready for workload identity authentication.',
  ),
  'principal?': type('string | null').describe(
    'GCP service account used by ClickPipes for workload identity authentication. Grant this service account access to customer source resources.',
  ),
})

export type ClickPipesGcpWorkloadIdentityContext =
  typeof ClickPipesGcpWorkloadIdentityContextSchema.infer

export const ClickPipesServiceContextSchema = type({
  'gcpWorkloadIdentity?': ClickPipesGcpWorkloadIdentityContextSchema,
})

export type ClickPipesServiceContext = typeof ClickPipesServiceContextSchema.infer

export const ClickPipeScalingSchema = type({
  'replicas?': type('number.integer >= 1 & number.integer <= 40').describe(
    'Desired number of replicas. Only for scalable pipes.',
  ),
  'concurrency?': type('number.integer').describe(
    'Desired number of concurrency. Only for S3 pipes. If set to 0, concurrency is auto-scaled based on the cluster memory.',
  ),
  'replicaCpuMillicores?': type('number.integer >= 125 & number.integer <= 2000').describe(
    'CPU in millicores for each replica. Only for streaming pipes.',
  ),
  'replicaMemoryGb?': type('number >= 0.5 & number <= 8').describe(
    'Memory in GB for each replica. Only for streaming pipes.',
  ),
})

export type ClickPipeScaling = typeof ClickPipeScalingSchema.infer

export const ClickPipeSourceSchema = type({
  'kafka?': type(ClickPipeKafkaSourceSchema).or('null'),
  'objectStorage?': type(ClickPipeObjectStorageSourceSchema).or('null'),
  'kinesis?': type(ClickPipeKinesisSourceSchema).or('null'),
  'pubsub?': type(ClickPipePubSubSourceSchema).or('null'),
  'postgres?': type(ClickPipePostgresSourceSchema).or('null'),
  'mysql?': type(ClickPipeMySQLSourceSchema).or('null'),
  'bigquery?': type(ClickPipeBigQuerySourceSchema).or('null'),
  'mongodb?': type(ClickPipeMongoDBSourceSchema).or('null'),
})

export type ClickPipeSource = typeof ClickPipeSourceSchema.infer

export const ClickPipeDestinationColumnSchema = type({
  'name?': type('string').describe('Name of the column.'),
  'type?': type('string').describe('Type of the column.'),
})

export type ClickPipeDestinationColumn = typeof ClickPipeDestinationColumnSchema.infer

export const ClickPipeDestinationTableEngineSchema = type({
  'type?': type("'MergeTree' | 'ReplacingMergeTree' | 'SummingMergeTree' | 'Null'").describe(
    'Engine type of the destination table.',
  ),
  'versionColumnId?': type('string | null').describe(
    'Column name to use as version for ReplacingMergeTree engine.',
  ),
  'columnIds?': type('string[]').describe('Column names to sum for SummingMergeTree engine.'),
})

export type ClickPipeDestinationTableEngine = typeof ClickPipeDestinationTableEngineSchema.infer

export const ClickPipeDestinationTableDefinitionSchema = type({
  'engine?': ClickPipeDestinationTableEngineSchema,
  'sortingKey?': type('string[]').describe(
    'Sorting key of the destination table. An entry that matches the name of a column declared in `columns` is used as that column. Any other entry is used as a SQL expression, for example a JSON sub-path such as `payload.workspace_id`. Entries must not contain commas, and every component must be non-Nullable.',
  ),
  'partitionBy?': type('string').describe('Partition key SQL expression.'),
  'primaryKey?': type('string').describe('Primary key of SQL expression.'),
  'ttl?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('TTL SQL expression of the destination table.'),
})

export type ClickPipeDestinationTableDefinition =
  typeof ClickPipeDestinationTableDefinitionSchema.infer

export const ClickPipeDestinationSchema = type({
  'database?': type('string').describe('Destination database.'),
  'table?': type('string').describe(
    'Destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
  ),
  'managedTable?': type('boolean').describe(
    'Is the table managed by ClickPipes? Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
  ),
  'tableDefinition?': ClickPipeDestinationTableDefinitionSchema,
  'columns?': type(ClickPipeDestinationColumnSchema)
    .array()
    .describe(
      'Columns of the destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    ),
})

export type ClickPipeDestination = typeof ClickPipeDestinationSchema.infer

export const ClickPipeFieldMappingSchema = type({
  'sourceField?': type('string').describe('Source field name.'),
  'destinationField?': type('string').describe('Destination field name.'),
})

export type ClickPipeFieldMapping = typeof ClickPipeFieldMappingSchema.infer

export const ClickPipeSettingsSchema = type({
  'streaming_max_insert_wait_ms?': type(
    'number.integer >= 500 & number.integer <= 60000 | null',
  ).describe(
    'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
  ),
  'object_storage_concurrency?': type('number.integer >= 1 & number.integer <= 35 | null').describe(
    'Object storage concurrency. Number of concurrent file processing threads',
  ),
  'object_storage_polling_interval_ms?': type(
    'number.integer >= 100 & number.integer <= 3600000 | null',
  ).describe(
    'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
  ),
  'object_storage_max_insert_bytes?': type(
    'number.integer >= 524288000 & number.integer <= 10737418240 | null',
  ).describe('Max insert bytes. Number of bytes to process in a single insert batch'),
  'object_storage_max_file_count?': type(
    'number.integer >= 1 & number.integer <= 10000 | null',
  ).describe('Max file count. Maximum number of files to process in a single insert batch'),
  'object_storage_max_file_size?': type(
    'number.integer >= 1048576 & number.integer <= 536870912000',
  ).describe(
    'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
  ),
  'clickhouse_max_threads?': type('number.integer >= 0 & number.integer <= 64 | null').describe(
    'Max threads. Maximum number of concurrent threads for file processing',
  ),
  'clickhouse_max_insert_threads?': type(
    'number.integer >= 0 & number.integer <= 16 | null',
  ).describe('Max insert threads. Maximum number of concurrent insert threads'),
  'clickhouse_min_insert_block_size_bytes?': type(
    'number.integer >= 0 & number.integer <= 10737418240 | null',
  ).describe('Min insert block size bytes. Minimum size of data block for insert (in bytes)'),
  'clickhouse_max_download_threads?': type(
    'number.integer >= 0 & number.integer <= 32 | null',
  ).describe('Max download threads. Maximum number of concurrent download threads'),
  'clickhouse_parallel_distributed_insert_select?': type(
    'number.integer >= 0 & number.integer <= 2 | null',
  ).describe(
    'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
  ),
  'kafka_read_committed?': type('boolean').describe(
    'Kafka Read Committed. Whether Kafka consumers read only committed messages',
  ),
  'object_storage_use_cluster_function?': type('boolean | null').describe(
    'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
  ),
  'clickhouse_parallel_view_processing?': type('boolean | null').describe(
    'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
  ),
})

export type ClickPipeSettings = typeof ClickPipeSettingsSchema.infer

export const ClickPipeSchema = type({
  'id?': type('string.uuid').describe('Unique ClickPipe ID.'),
  'serviceId?': type('string.uuid').describe('ID of the service this ClickPipe belongs to.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Name of the ClickPipe.'),
  'state?': type(
    "'Unknown' | 'Provisioning' | 'Running' | 'Degraded' | 'Stopping' | 'Stopped' | 'Failed' | 'Completed' | 'InternalError' | 'Setup' | 'Snapshot' | 'Paused' | 'Pausing' | 'Modifying' | 'Resync'",
  ).describe(
    'Current lifecycle state of the ClickPipe. For database pipes: "Provisioning" (initial setup), "Setup" (configuring replication), "Snapshot" (initial data load), "Running" (actively replicating), "Pausing" (transitioning to paused state), "Paused" (temporarily paused), "Modifying" (applying configuration updates), "Resync" (swapping resync tables with original tables), "Failed" (error occurred), "Unknown". For streaming/object storage pipes (Kafka, Kinesis, S3): "Unknown" (initial state), "Provisioning" (setting up resources), "Running" (actively ingesting data), "Stopping" (transitioning to stopped state), "Stopped" (manually stopped, can be restarted), "Completed" (batch ingestion finished for object storage), "Failed" (error occurred, pipe stopped), "InternalError" (internal system error).',
  ),
  'scaling?': ClickPipeScalingSchema,
  'source?': ClickPipeSourceSchema,
  'destination?': ClickPipeDestinationSchema,
  'fieldMappings?': type(ClickPipeFieldMappingSchema)
    .array()
    .describe(
      'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
    ),
  'settings?': ClickPipeSettingsSchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp of the ClickPipe in ISO 8601 format.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp of the ClickPipe in ISO 8601 format.'),
})

export type ClickPipe = typeof ClickPipeSchema.infer

export const ClickPipePostSourceSchema = type({
  'kafka?': ClickPipePostKafkaSourceSchema,
  'objectStorage?': ClickPipePostObjectStorageSourceSchema,
  'kinesis?': ClickPipePostKinesisSourceSchema,
  'pubsub?': ClickPipePostPubSubSourceSchema,
  'postgres?': ClickPipeMutatePostgresSourceSchema,
  'mysql?': ClickPipeMutateMySQLSourceSchema,
  'bigquery?': ClickPipeMutateBigQuerySourceSchema,
  'mongodb?': ClickPipeMutateMongoDBSourceSchema,
  'validateSamples?': type('boolean').describe(
    'Validate data samples received from data source. It will validate the connection and data availability and correctness. If not enabled, only connection will be validated. This has no effect on Postgres or MySQL pipes, they always only validate the connection and table definitions. This is experimental and can be removed in the future.',
  ),
})

export type ClickPipePostSource = typeof ClickPipePostSourceSchema.infer

export const ClickPipePatchSourceSchema = type({
  'kafka?': ClickPipePatchKafkaSourceSchema,
  'objectStorage?': ClickPipePatchObjectStorageSourceSchema,
  'kinesis?': ClickPipePatchKinesisSourceSchema,
  'pubsub?': ClickPipePatchPubSubSourceSchema,
  'postgres?': ClickPipePatchPostgresSourceSchema,
  'mysql?': ClickPipePatchMySQLSourceSchema,
  'mongodb?': ClickPipePatchMongoDBSourceSchema,
  'validateSamples?': type('boolean').describe(
    'Validate data samples received from data source. It will validate the connection and data availability and correctness. If not enabled, only connection will be validated. This has no effect on Postgres or MySQL pipes, they always only validate the connection and table definitions. This is experimental and can be removed in the future.',
  ),
})

export type ClickPipePatchSource = typeof ClickPipePatchSourceSchema.infer

export const ClickPipeMutateDestinationSchema = type({
  database: type('string').describe('Destination database.'),
  'table?': type('string').describe(
    'Destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
  ),
  'managedTable?': type('boolean').describe(
    'Is the table managed by ClickPipes? Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
  ),
  'tableDefinition?': ClickPipeDestinationTableDefinitionSchema,
  'columns?': type(ClickPipeDestinationColumnSchema)
    .array()
    .describe(
      'Columns of the destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    ),
  'roles?': type('string[]').describe(
    'Optional. Roles to grant to the ClickHouse user that ClickPipe creates. If omitted, the user is granted the default role (`default_role`). Add your custom roles here if required. The role names `clickpipes` and `clickpipes_system` are reserved for internal use and cannot be assigned.',
  ),
})

export type ClickPipeMutateDestination = typeof ClickPipeMutateDestinationSchema.infer

export const ClickPipeSettingsPutRequestSchema = type({
  'streaming_max_insert_wait_ms?': type('number.integer >= 500 & number.integer <= 60000').describe(
    'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
  ),
  'object_storage_concurrency?': type('number.integer >= 1 & number.integer <= 35').describe(
    'Object storage concurrency. Number of concurrent file processing threads',
  ),
  'object_storage_polling_interval_ms?': type(
    'number.integer >= 100 & number.integer <= 3600000',
  ).describe(
    'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
  ),
  'object_storage_max_insert_bytes?': type(
    'number.integer >= 524288000 & number.integer <= 10737418240',
  ).describe('Max insert bytes. Number of bytes to process in a single insert batch'),
  'object_storage_max_file_count?': type('number.integer >= 1 & number.integer <= 10000').describe(
    'Max file count. Maximum number of files to process in a single insert batch',
  ),
  'object_storage_max_file_size?': type(
    'number.integer >= 1048576 & number.integer <= 536870912000',
  ).describe(
    'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
  ),
  'clickhouse_max_threads?': type('number.integer >= 0 & number.integer <= 64').describe(
    'Max threads. Maximum number of concurrent threads for file processing',
  ),
  'clickhouse_max_insert_threads?': type('number.integer >= 0 & number.integer <= 16').describe(
    'Max insert threads. Maximum number of concurrent insert threads',
  ),
  'clickhouse_min_insert_block_size_bytes?': type(
    'number.integer >= 0 & number.integer <= 10737418240',
  ).describe('Min insert block size bytes. Minimum size of data block for insert (in bytes)'),
  'clickhouse_max_download_threads?': type('number.integer >= 0 & number.integer <= 32').describe(
    'Max download threads. Maximum number of concurrent download threads',
  ),
  'clickhouse_parallel_distributed_insert_select?': type(
    'number.integer >= 0 & number.integer <= 2',
  ).describe(
    'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
  ),
  'kafka_read_committed?': type('boolean').describe(
    'Kafka Read Committed. Whether Kafka consumers read only committed messages',
  ),
  'object_storage_use_cluster_function?': type('boolean').describe(
    'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
  ),
  'clickhouse_parallel_view_processing?': type('boolean').describe(
    'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
  ),
})

export type ClickPipeSettingsPutRequest = typeof ClickPipeSettingsPutRequestSchema.infer

export const ClickPipePatchDestinationSchema = type({
  'columns?': type(ClickPipeDestinationColumnSchema)
    .array()
    .describe(
      'Columns of the destination table. This will not update the table schema, only the ClickPipe configuration.',
    ),
})

export type ClickPipePatchDestination = typeof ClickPipePatchDestinationSchema.infer

export const ClickPipesCdcScalingSchema = type({
  'replicaCpuMillicores?': type(
    'number.integer >= 1000 & number.integer <= 32000 & number.integer % 1000',
  ).describe('CPU in millicores for DB ClickPipes.'),
  'replicaMemoryGb?': type('number >= 4 & number <= 128 & number % 4').describe(
    'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
  ),
})

export type ClickPipesCdcScaling = typeof ClickPipesCdcScalingSchema.infer

export const ClickPipeSchemaDiscoverySourceSchema = type({
  'kafka?': ClickPipePostKafkaSourceSchema,
  'kinesis?': ClickPipePostKinesisSourceSchema,
  'pubsub?': ClickPipePostPubSubSourceSchema,
  'objectStorage?': ClickPipePostObjectStorageSourceSchema,
})

export type ClickPipeSchemaDiscoverySource = typeof ClickPipeSchemaDiscoverySourceSchema.infer

export const ClickPipeSchemaDiscoveryFieldSchema = type({
  'name?': type('string').describe('Name of the inferred field.'),
  'type?': type('string').describe('Inferred ClickHouse data type of the field.'),
  'optional?': type('boolean | null').describe(
    'Whether the field is optional (nullable) in the source.',
  ),
  'isVirtual?': type('boolean | null').describe(
    'Whether the field is metadata added by ClickPipes (for example `_topic` or `_path`) rather than part of the source data.',
  ),
  'isVirtualDisabledDefault?': type('boolean | null').describe(
    'Whether this metadata field is left unselected by default when building destination columns.',
  ),
})

export type ClickPipeSchemaDiscoveryField = typeof ClickPipeSchemaDiscoveryFieldSchema.infer

export const ClickPipeSchemaDiscoveryMetaSchema = type({ '[string]': 'string' }).describe(
  'Source-specific schema discovery metadata.',
)

export type ClickPipeSchemaDiscoveryMeta = typeof ClickPipeSchemaDiscoveryMetaSchema.infer

export const ClickPipeSchemaDiscoveryResponseSchema = type({
  'fields?': type(ClickPipeSchemaDiscoveryFieldSchema)
    .array()
    .describe('Inferred schema fields with their ClickHouse data types.'),
  'meta?': type(ClickPipeSchemaDiscoveryMetaSchema).or('null'),
})

export type ClickPipeSchemaDiscoveryResponse = typeof ClickPipeSchemaDiscoveryResponseSchema.infer

export const ActivitySchema = type({
  'id?': type('string').describe('Unique activity ID.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the activity. ISO-8601.'),
  'type?': type('string').describe(
    "Type of the activity. One of 'create_organization', 'delete_organization', 'organization_update_name', 'transfer_service_in', 'transfer_service_out', 'save_payment_method', 'marketplace_subscription', 'migrate_marketplace_billing_details_in', 'migrate_marketplace_billing_details_out', 'organization_update_tier', 'organization_invite_create', 'organization_invite_delete', 'organization_member_join', 'organization_member_add', 'organization_member_leave', 'organization_member_delete', 'organization_member_update_role', 'organization_member_update_roles', 'organization_member_update_mfa_method', 'organization_saml_connection_create', 'organization_saml_connection_update', 'user_login', 'user_login_failed', 'user_logout', 'key_create', 'key_delete', 'openapi_key_update', 'service_create', 'service_start', 'service_stop', 'service_awaken', 'service_idle', 'service_running', 'service_partially_running', 'service_delete', 'service_update_name', 'service_update_ip_access_list', 'service_update_autoscaling_memory', 'service_update_autoscaling_idling', 'service_update_password', 'service_update_autoscaling_replicas', 'service_update_max_allowable_replicas', 'service_update_backup_configuration', 'service_restore_backup', 'service_update_release_channel', 'service_update_gpt_usage_consent', 'service_update_private_endpoints', 'service_import_to_organization', 'service_export_from_organization', 'service_maintenance_start', 'service_maintenance_end', 'service_update_core_dump', 'service_update_deletion_protection', 'service_update_autoscaling_schedule', 'service_update_query_endpoints', 'service_update_direct_connection', 'service_update_sql_console_jwt_auth', 'service_update_snapshot_configuration', 'service_update_collector_ip_access_list', 'service_update_mysql_interface', 'service_update_upgrade_window', 'service_delete_upgrade_window', 'service_trigger_failover', 'service_trigger_recovery', 'service_mcp_enabled', 'service_mcp_disabled', 'service_upgrade', 'service_scaled_down_for_tier_change', 'service_encryption_key_check_failed', 'service_encryption_key_rotation_failed', 'service_encryption_key_rotated', 'service_stop_encryption_key_inaccessible', 'service_restart_encryption_key_rotation', 'backup_delete', 'backup_bucket_create', 'backup_bucket_update', 'backup_bucket_delete', 'backup_bucket_archive', 'warehouse_update_name', 'warehouse_update_release_channel', 'role_create', 'role_update', 'role_delete', 'role_resources_delete', 'organization_member_remove_roles', 'scim_user_profile_update', 'scim_group_create', 'scim_group_update', 'scim_group_delete', 'organization_saml_connection_delete', 'organization_update_saml_query_ownership_migration', 'organization_approved_domain_verify', 'organization_approved_domain_update', 'organization_approved_domain_delete', 'organization_approved_domain_auto_join', 'organization_approved_domain_auto_invite', 'datadog_integration_create', 'datadog_integration_delete', 'organization_update_spend_alert', 'organization_update_core_dumps', 'organization_update_ai_support', 'organization_update_ai_data_sharing', 'organization_update_private_endpoints', 'organization_update_pci_compliance', 'organization_update_hipaa_status', 'organization_security_contact_add', 'organization_security_contact_remove', 'organization_security_contact_replace', 'organization_update_public_preview', 'byoc_infrastructure_update_customer_authorized_access', 'transfer_credits_in', 'transfer_credits_out', 'promo_code_claim', 'schema_advisor_seed', 'schema_advisor_generate_plan', 'schema_advisor_approve_plan', 'schema_advisor_start_deployment', 'schema_advisor_start_benchmark', 'schema_advisor_run_benchmark', 'schema_advisor_start_promotion', 'schema_advisor_exchange_tables', 'schema_advisor_drop_sandbox', 'udf_create', 'udf_update', 'udf_delete', 'udf_version_create', 'udf_version_delete', 'udf_attach', 'udf_detach', 'udf_update_services', 'udf_redeploy', 'udf_rebuild', 'postgres_action'. New values may be added; treat unknown values as valid.",
  ),
  'actorType?': type("'user' | 'support' | 'system' | 'api'").describe(
    "Type of the actor: 'user', 'support', 'system', 'api'.",
  ),
  'actorId?': type('string').describe('Unique actor ID.'),
  'actorDetails?': type('string').describe('Additional information about the actor.'),
  'actorIpAddress?': type('string').describe(
    "IP address of the actor. Defined for 'user' and 'api' actor types.",
  ),
  'organizationId?': type('string').describe(
    'Scope of the activity: organization ID this activity is related to.',
  ),
  'serviceId?': type('string').describe(
    'Scope of the activity: service ID this activity is related to.',
  ),
  'userAgent?': type('string').describe('User agent of the actor'),
  'targetKeyId?': type('string').describe(
    "For 'openapi_key_update' activities: the ID of the API key that was updated.",
  ),
  'keyUpdateType?': type(
    "'created' | 'deleted' | 'name-changed' | 'role-changed' | 'state-changed' | 'date-changed' | 'ip-access-list-changed' | 'org-role-changed' | 'default-service-role-changed' | 'service-role-changed' | 'roles-v2-changed'",
  ).describe("For 'openapi_key_update' activities: the type of update that was performed."),
  'targetRoleIds?': type('string[]').describe(
    'For role and actor-role activities: IDs of the affected roles.',
  ),
  'targetRoleNames?': type('string[]').describe(
    'For role and actor-role activities: names of the affected roles, when recorded.',
  ),
  'targetActorIds?': type('string[]').describe(
    "For 'organization_member_update_roles' and 'organization_member_remove_roles' activities: IDs of the affected actors (e.g. 'user/<id>').",
  ),
  'targetResourceIds?': type('string[]').describe(
    "For 'role_resources_delete' activities: IDs of the deleted resources the roles referenced.",
  ),
  'deletionProtectionBypassed?': type('boolean').describe(
    "For 'service_delete' activities: true when a deletion protection override was recorded for the delete. Omitted when none was recorded.",
  ),
})

export type Activity = typeof ActivitySchema.infer

export const AwsBackupBucketSchema = type({
  'id?': type('string.uuid').describe('Unique backup bucket ID'),
  'bucketProvider?': type("'AWS'").describe('Bucket provider'),
  'bucketPath?': type('string').describe('Bucket path'),
  'iamRoleArn?': type('string').describe('AWS Role ARN'),
  'iamRoleSessionName?': type('string').describe('AWS  Role session name'),
  'iamRoleExternalId?': type('string').describe(
    'External ID the IAM role trust policy requires when the data plane assumes the role',
  ),
})

export type AwsBackupBucket = typeof AwsBackupBucketSchema.infer

export const GcpBackupBucketSchema = type({
  'id?': type('string.uuid').describe('Unique backup bucket ID'),
  'bucketProvider?': type("'GCP'").describe('Bucket provider'),
  'bucketPath?': type('string').describe('Bucket path'),
  'accessKeyId?': type('string').describe('Access Key ID (HMAC key)'),
})

export type GcpBackupBucket = typeof GcpBackupBucketSchema.infer

export const AzureBackupBucketSchema = type({
  'id?': type('string.uuid').describe('Unique backup bucket ID.'),
  'bucketProvider?': type("'AZURE'").describe('Bucket provider'),
  'containerName?': type('string').describe('Container Name'),
})

export type AzureBackupBucket = typeof AzureBackupBucketSchema.infer

export const BackupBucketSchema = type(type(AwsBackupBucketSchema).or(GcpBackupBucketSchema)).or(
  AzureBackupBucketSchema,
)

export type BackupBucket = typeof BackupBucketSchema.infer

export const AwsBackupBucketPropertiesSchema = type({
  'bucketProvider?': type("'AWS'").describe('Bucket provider'),
  'bucketPath?': type('string').describe('Bucket path'),
  'iamRoleArn?': type('string').describe('AWS IAM Role'),
  'iamRoleSessionName?': type('string').describe('AWS IAM Role'),
  'iamRoleExternalId?': type('string').describe(
    'External ID the IAM role trust policy requires when the data plane assumes the role',
  ),
})

export type AwsBackupBucketProperties = typeof AwsBackupBucketPropertiesSchema.infer

export const GcpBackupBucketPropertiesSchema = type({
  'bucketProvider?': type("'GCP'").describe('Bucket provider'),
  'bucketPath?': type('string').describe('Bucket path'),
  'accessKeyId?': type('string').describe('Access Key ID (HMAC key)'),
})

export type GcpBackupBucketProperties = typeof GcpBackupBucketPropertiesSchema.infer

export const AzureBackupBucketPropertiesSchema = type({
  'bucketProvider?': type("'AZURE'").describe('Bucket provider'),
  'containerName?': type('string').describe('Container Name'),
})

export type AzureBackupBucketProperties = typeof AzureBackupBucketPropertiesSchema.infer

export const BackupBucketPropertiesSchema = type(
  type(AwsBackupBucketPropertiesSchema).or(GcpBackupBucketPropertiesSchema),
).or(AzureBackupBucketPropertiesSchema)

export type BackupBucketProperties = typeof BackupBucketPropertiesSchema.infer

export const AwsBackupBucketPostRequestV1Schema = type({
  'bucketProvider?': type("'AWS'").describe('Bucket provider'),
  'bucketPath?': type('string').describe('Bucket path'),
  'iamRoleArn?': type('string').describe('AWS Role ARN'),
  'iamRoleSessionName?': type('string').describe('AWS Role session name'),
  'iamRoleExternalId?': type('string').describe(
    'External ID the IAM role trust policy requires when the data plane assumes the role',
  ),
})

export type AwsBackupBucketPostRequestV1 = typeof AwsBackupBucketPostRequestV1Schema.infer

export const GcpBackupBucketPostRequestV1Schema = type({
  'bucketProvider?': type("'GCP'").describe('Bucket provider'),
  'bucketPath?': type('string').describe('Bucket path'),
  'accessKeyId?': type('string').describe('Access Key ID (HMAC key)'),
  'secretAccessKey?': type('string').describe('Secret Access Key (HMAC secret key)'),
})

export type GcpBackupBucketPostRequestV1 = typeof GcpBackupBucketPostRequestV1Schema.infer

export const AzureBackupBucketPostRequestV1Schema = type({
  'bucketProvider?': type("'AZURE'").describe('Bucket provider'),
  'containerName?': type('string').describe('Container Name'),
  'connectionString?': type('string').describe('Connection String'),
})

export type AzureBackupBucketPostRequestV1 = typeof AzureBackupBucketPostRequestV1Schema.infer

export const BackupBucketPostRequestSchema = type(
  type(AwsBackupBucketPostRequestV1Schema).or(GcpBackupBucketPostRequestV1Schema),
).or(AzureBackupBucketPostRequestV1Schema)

export type BackupBucketPostRequest = typeof BackupBucketPostRequestSchema.infer

export const AwsBackupBucketPatchRequestV1Schema = type({
  'bucketProvider?': type("'AWS'").describe('Bucket provider'),
  'bucketPath?': type('string').describe('Bucket path'),
  'iamRoleArn?': type('string').describe('AWS Role ARN'),
  'iamRoleSessionName?': type('string | null').describe('AWS IAM Role session name'),
  'iamRoleExternalId?': type('string | null').describe(
    'External ID the IAM role trust policy requires when the data plane assumes the role. Set to `null` to clear it.',
  ),
})

export type AwsBackupBucketPatchRequestV1 = typeof AwsBackupBucketPatchRequestV1Schema.infer

export const GcpBackupBucketPatchRequestV1Schema = type({
  'bucketProvider?': type("'GCP'").describe('Bucket provider'),
  'bucketPath?': type('string').describe('Bucket path'),
  'accessKeyId?': type('string').describe('Access Key ID (HMAC key)'),
  'secretAccessKey?': type('string').describe('Secret Access Key (HMAC secret key)'),
})

export type GcpBackupBucketPatchRequestV1 = typeof GcpBackupBucketPatchRequestV1Schema.infer

export const AzureBackupBucketPatchRequestV1Schema = type({
  'bucketProvider?': type("'AZURE'").describe('Bucket provider'),
  'containerName?': type('string').describe('Container Name'),
  'connectionString?': type('string').describe('Connection String'),
})

export type AzureBackupBucketPatchRequestV1 = typeof AzureBackupBucketPatchRequestV1Schema.infer

export const BackupBucketPatchRequestSchema = type(
  type(AwsBackupBucketPatchRequestV1Schema).or(GcpBackupBucketPatchRequestV1Schema),
).or(AzureBackupBucketPatchRequestV1Schema)

export type BackupBucketPatchRequest = typeof BackupBucketPatchRequestSchema.infer

export const BackupConfigurationSchema = type({
  'backupPeriodInHours?': type('number').describe('The interval in hours between each backup.'),
  'backupRetentionPeriodInHours?': type('number').describe(
    'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
  ),
  'backupStartTime?': type('string').describe(
    'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
  ),
})

export type BackupConfiguration = typeof BackupConfigurationSchema.infer

export const BackupSchema = type({
  'id?': type('string.uuid').describe('Unique backup ID.'),
  'status?': type("'done' | 'error' | 'in_progress'").describe(
    "Status of the backup: 'done', 'error', 'in_progress'.",
  ),
  'serviceId?': type('string').describe('Name '),
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Backup start timestamp. ISO-8601.'),
  'finishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Backup finish timestamp. ISO-8601. Available only for finished backups'),
  'sizeInBytes?': type('number').describe('Size of the backup in bytes.'),
  'durationInSeconds?': type('number').describe(
    'Time in seconds it took to perform the backup. If the status still in_progress, this is the time in seconds since the backup started until now.',
  ),
  'type?': type("'full' | 'incremental'").describe('Backup type ("full" or "incremental").'),
  'backupName?': type('string').describe('Backup name on the external backup bucket.'),
  'bucket?': type(type(AwsBackupBucketPropertiesSchema).or(GcpBackupBucketPropertiesSchema))
    .or(AzureBackupBucketPropertiesSchema)
    .describe('Backup bucket where the backup is stored.'),
})

export type Backup = typeof BackupSchema.infer

export const SnapshotSchema = type({
  'id?': type('string.uuid').describe('Unique snapshot ID.'),
  'status?': type("'done' | 'error' | 'in_progress' | 'throttled'").describe(
    "Status of the snapshot: 'done', 'error', 'in_progress', 'throttled'. 'throttled' means snapshot creation was rate-limited and will be retried.",
  ),
  'serviceId?': type('string').describe('ID of the service the snapshot was created from.'),
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Snapshot start timestamp. ISO-8601.'),
  'finishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Snapshot finish timestamp. ISO-8601. Available only for finished snapshots'),
  'sizeInBytes?': type('number').describe('Size of the snapshot in bytes.'),
  'durationInSeconds?': type('number').describe(
    'Time in seconds it took to perform the snapshot. If the status is in_progress or throttled, this is the time in seconds since the snapshot started until now.',
  ),
  'type?': type("'full'").describe(
    'Snapshot type. Always "full" — snapshots never chain off a parent.',
  ),
  'backupName?': type('string').describe('Snapshot name on the external backup bucket.'),
  'bucket?': type(type(AwsBackupBucketPropertiesSchema).or(GcpBackupBucketPropertiesSchema))
    .or(AzureBackupBucketPropertiesSchema)
    .describe('Backup bucket where the snapshot is stored.'),
})

export type Snapshot = typeof SnapshotSchema.infer

export const NotificationSchema = type({
  id: type('string.uuid').describe('Unique notification ID.'),
  type: type('string').describe(
    'Notification type. New types are added over time, so treat this as an open set.',
  ),
  severity: type('string').describe(
    "Severity of the notification. One of 'info', 'warning', 'critical'.",
  ),
  resourceType: type('string').describe(
    "Kind of resource the notification is about. One of 'service', 'organization', 'clickpipe', 'postgres'.",
  ),
  resourceId: type('string').describe('ID of the resource the notification is about.'),
  'resourceName?': type('string').describe(
    'Name the resource had when the notification was created. Absent for most notification types; use `resourceId` to identify the resource.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the notification was created. ISO-8601.'),
  title: type('string').describe('Short human-readable summary.'),
  description: type('string').describe(
    'Human-readable body as plain text, with any links written as "label (url)".',
  ),
})

export type Notification = typeof NotificationSchema.infer

export const SnapshotConfigurationSchema = type({
  'enabled?': type('boolean').describe('Whether scheduled snapshots are enabled for the service.'),
  'gap?': type('number').describe(
    'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
  ),
  'timeFrame?': type('number').describe(
    'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
  ),
})

export type SnapshotConfiguration = typeof SnapshotConfigurationSchema.infer

export const ReplicaAwareRoutingSchema = type({
  httpEnabled: type('boolean').describe(
    'Whether replica aware routing is enabled for HTTP connections. When enabled, clients must send the X-ClickHouse-Replica-Tag header. Enabling this changes HTTP connection behavior for the service.',
  ),
  nativeEnabled: type('boolean').describe(
    'Whether replica aware routing is enabled for native protocol connections.',
  ),
})

export type ReplicaAwareRouting = typeof ReplicaAwareRoutingSchema.infer

export const ReplicaAwareRoutingPatchRequestSchema = type({
  'httpEnabled?': type('boolean').describe(
    'Whether replica aware routing is enabled for HTTP connections. Omit to leave unchanged.',
  ),
  'nativeEnabled?': type('boolean').describe(
    'Whether replica aware routing is enabled for native protocol connections. Omit to leave unchanged.',
  ),
})

export type ReplicaAwareRoutingPatchRequest = typeof ReplicaAwareRoutingPatchRequestSchema.infer

export const ClickStackAlertChartConfigOverlaySchema = type({
  'name?': type('string').describe(
    'Display name for the alert query. Used in notification titles and as an alert-name fallback when the alert itself has no name.',
  ),
  'where?': type('string').describe(
    'Chart-level filter applied on top of every select item\'s own "where" (combined via AND). Builder variants only; rejected on Raw SQL variants (filter inside the sqlTemplate instead).',
  ),
  'whereLanguage?': type("'sql' | 'lucene'").describe(
    'Language of the chart-level "where" filter.',
  ),
})

export type ClickStackAlertChartConfigOverlay = typeof ClickStackAlertChartConfigOverlaySchema.infer

export const ClickStackNumberFormatSchema = type({
  'output?': type(
    "'currency' | 'percent' | 'byte' | 'time' | 'number' | 'data_rate' | 'throughput' | 'duration'",
  ).describe('Output format applied to the number.'),
  'mantissa?': type('number.integer').describe('Number of decimal places.'),
  'thousandSeparated?': type('boolean').describe('Whether to use thousand separators.'),
  'average?': type('boolean').describe('Whether to show as average.'),
  'decimalBytes?': type('boolean').describe('Use decimal bytes (1000) vs binary bytes (1024).'),
  'factor?': type('number').describe('Multiplication factor.'),
  'currencySymbol?': type('string').describe('Currency symbol for currency format.'),
  'numericUnit?': type
    .enumerated(
      'bytes_iec',
      'bytes_si',
      'bits_iec',
      'bits_si',
      'kibibytes',
      'kilobytes',
      'mebibytes',
      'megabytes',
      'gibibytes',
      'gigabytes',
      'tebibytes',
      'terabytes',
      'pebibytes',
      'petabytes',
      'packets_sec',
      'bytes_sec_iec',
      'bytes_sec_si',
      'bits_sec_iec',
      'bits_sec_si',
      'kibibytes_sec',
      'kibibits_sec',
      'kilobytes_sec',
      'kilobits_sec',
      'mebibytes_sec',
      'mebibits_sec',
      'megabytes_sec',
      'megabits_sec',
      'gibibytes_sec',
      'gibibits_sec',
      'gigabytes_sec',
      'gigabits_sec',
      'tebibytes_sec',
      'tebibits_sec',
      'terabytes_sec',
      'terabits_sec',
      'pebibytes_sec',
      'pebibits_sec',
      'petabytes_sec',
      'petabits_sec',
      'cps',
      'ops',
      'rps',
      'reads_sec',
      'wps',
      'iops',
      'cpm',
      'opm',
      'rpm_reads',
      'wpm',
    )
    .describe('Numeric unit for data, data rate, or throughput formats.'),
  'unit?': type('string').describe('Custom unit label.'),
})

export type ClickStackNumberFormat = typeof ClickStackNumberFormatSchema.infer

export const ClickStackSelectItemSchema = type({
  aggFn: type(
    "'avg' | 'count' | 'count_distinct' | 'last_value' | 'max' | 'min' | 'quantile' | 'sum' | 'any' | 'none'",
  ).describe(
    'Aggregation function to apply. "count" does not require a valueExpression; "quantile" requires a level field indicating the desired percentile (e.g., 0.95).',
  ),
  'valueExpression?': type('string').describe(
    'Expression for the column or value to aggregate. Must be omitted when aggFn is "count"; required for all other aggFn values.',
  ),
  'alias?': type('string').describe('Display alias for this select item in chart legends.'),
  'level?': type('number').describe(
    'Percentile level; only valid when aggFn is "quantile". Allowed values: 0.5, 0.9, 0.95, 0.99.',
  ),
  'where?': type('string').describe('SQL or Lucene filter condition applied before aggregation.'),
  'whereLanguage?': type("'sql' | 'lucene'").describe('Query language for the where clause.'),
  'metricName?': type('string').describe(
    'Name of the metric to aggregate; only applicable when the source is a metrics source.',
  ),
  'metricType?': type(
    "'sum' | 'gauge' | 'histogram' | 'summary' | 'exponential histogram'",
  ).describe('Metric type; only applicable when the source is a metrics source.'),
  'periodAggFn?': type("'delta'").describe(
    'Optional period aggregation function for Gauge metrics (e.g., compute the delta over the period).',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
})

export type ClickStackSelectItem = typeof ClickStackSelectItemSchema.infer

export const ClickStackFormulaSchema = type({
  expression: type('string').describe(
    'Arithmetic expression over the select items by position, e.g. "A / (A + B) * 100" for a success-rate percentage.',
  ),
  'alias?': type('string').describe(
    'Display label for the formula series in chart legends and column headers. Falls back to the raw expression text when unset.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
})

export type ClickStackFormula = typeof ClickStackFormulaSchema.infer

export const ClickStackLineBuilderChartConfigSchema = type({
  displayType: type("'line'").describe(
    'Display type discriminator. Must be "line" for line charts.',
  ),
  sourceId: type('string').describe(
    'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  ),
  select: type(ClickStackSelectItemSchema)
    .array()
    .describe(
      'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
    ),
  'groupBy?': type('string').describe(
    'Field expression to group results by (creates separate lines per group value).',
  ),
  'asRatio?': type('boolean').describe(
    'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
  ),
  'alignDateRangeToGranularity?': type('boolean').describe(
    'Expand date range boundaries to the query granularity interval.',
  ),
  'fillNulls?': type('boolean').describe(
    'Fill missing time buckets with zero instead of leaving gaps.',
  ),
  'fitYAxisToData?': type('boolean').describe(
    'Set the y-axis lower bound to the minimum of the displayed data instead of zero, making small fluctuations between series easier to see.',
  ),
  'lineInterpolation?': type("'smooth' | 'linear' | 'step'").describe(
    'How points are connected. Defaults to "smooth" when omitted.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  'compareToPreviousPeriod?': type('boolean').describe(
    'Overlay the equivalent previous time period for comparison.',
  ),
  'seriesLimit?': type('number.integer').describe(
    'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
  ),
  'formulas?': type(ClickStackFormulaSchema)
    .array()
    .describe(
      'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    ),
  'showOperandSeries?': type('boolean').describe(
    'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
  ),
})

export type ClickStackLineBuilderChartConfig = typeof ClickStackLineBuilderChartConfigSchema.infer

export const ClickStackLineRawSqlChartConfigSchema = type({
  configType: type("'sql'").describe('Must be "sql" to use the Raw SQL chart config variant.'),
  connectionId: type('string').describe(
    'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  ),
  sqlTemplate: type('string').describe(
    'SQL query template to execute. Supports HyperDX template variables.',
  ),
  'sourceId?': type('string').describe(
    'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  displayType: type("'line'").describe('Display as a line time-series chart.'),
  'compareToPreviousPeriod?': type('boolean').describe(
    'Overlay the equivalent previous time period for comparison.',
  ),
  'fillNulls?': type('boolean').describe(
    'Fill missing time buckets with zero instead of leaving gaps.',
  ),
  'alignDateRangeToGranularity?': type('boolean').describe(
    'Expand date range boundaries to the query granularity interval.',
  ),
  'fitYAxisToData?': type('boolean').describe(
    'Set the y-axis lower bound to the minimum of the displayed data instead of zero, making small fluctuations between series easier to see.',
  ),
  'lineInterpolation?': type("'smooth' | 'linear' | 'step'").describe(
    'How points are connected. Defaults to "smooth" when omitted.',
  ),
})

export type ClickStackLineRawSqlChartConfig = typeof ClickStackLineRawSqlChartConfigSchema.infer

export const ClickStackPromqlRangeExpressionSchema = type({
  expression: type('string').describe(
    'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
  ),
  'alias?': type('string').describe('Prefixed to every series name this expression produces.'),
})

export type ClickStackPromqlRangeExpression = typeof ClickStackPromqlRangeExpressionSchema.infer

export const ClickStackLinePromqlChartConfigSchema = type({
  configType: type("'promql'").describe('Must be "promql" to use the PromQL chart config variant.'),
  sourceId: type('string').describe(
    'ID of the PromQL source to query. Must be a source of kind "promql".',
  ),
  'granularity?': type('string').describe(
    'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  expressions: type(ClickStackPromqlRangeExpressionSchema)
    .array()
    .describe('PromQL expressions to plot.'),
  'legendTemplate?': type('string').describe(
    "Template for series names, using the series' Prometheus labels in double braces.",
  ),
  'fillNulls?': type('boolean').describe(
    'Fill missing time buckets with zero instead of leaving gaps.',
  ),
  'alignDateRangeToGranularity?': type('boolean').describe(
    'Expand date range boundaries to the query granularity interval.',
  ),
  'seriesLimit?': type('number.integer').describe(
    'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
  ),
  displayType: type("'line'").describe('Display as a line time-series chart.'),
  'compareToPreviousPeriod?': type('boolean').describe(
    'Overlay the equivalent previous time period for comparison.',
  ),
  'lineInterpolation?': type("'smooth' | 'linear' | 'step'").describe(
    'How points are connected. Defaults to "smooth" when omitted.',
  ),
})

export type ClickStackLinePromqlChartConfig = typeof ClickStackLinePromqlChartConfigSchema.infer

export const ClickStackLineChartConfigSchema = type(
  type(ClickStackLineBuilderChartConfigSchema).or(ClickStackLineRawSqlChartConfigSchema),
).or(ClickStackLinePromqlChartConfigSchema)

export type ClickStackLineChartConfig = typeof ClickStackLineChartConfigSchema.infer

export const ClickStackAlertLineBuilderChartConfigSchema = type(
  ClickStackLineBuilderChartConfigSchema,
).and(ClickStackAlertChartConfigOverlaySchema)

export type ClickStackAlertLineBuilderChartConfig =
  typeof ClickStackAlertLineBuilderChartConfigSchema.infer

export const ClickStackAlertLineRawSqlChartConfigSchema = type(
  ClickStackLineRawSqlChartConfigSchema,
).and(ClickStackAlertChartConfigOverlaySchema)

export type ClickStackAlertLineRawSqlChartConfig =
  typeof ClickStackAlertLineRawSqlChartConfigSchema.infer

export const ClickStackAlertLinePromqlChartConfigSchema = type(
  ClickStackLinePromqlChartConfigSchema,
).and(ClickStackAlertChartConfigOverlaySchema)

export type ClickStackAlertLinePromqlChartConfig =
  typeof ClickStackAlertLinePromqlChartConfigSchema.infer

export const ClickStackAlertLineChartConfigSchema = type(
  type(ClickStackAlertLineBuilderChartConfigSchema).or(ClickStackAlertLineRawSqlChartConfigSchema),
).or(ClickStackAlertLinePromqlChartConfigSchema)

export type ClickStackAlertLineChartConfig = typeof ClickStackAlertLineChartConfigSchema.infer

export const ClickStackBarBuilderChartConfigSchema = type({
  displayType: type("'stacked_bar'").describe(
    'Display type discriminator. Must be "stacked_bar" for stacked-bar charts.',
  ),
  sourceId: type('string').describe(
    'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  ),
  select: type(ClickStackSelectItemSchema)
    .array()
    .describe(
      'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
    ),
  'groupBy?': type('string').describe(
    'Field expression to group results by (creates separate bars segments per group value).',
  ),
  'asRatio?': type('boolean').describe(
    'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
  ),
  'alignDateRangeToGranularity?': type('boolean').describe(
    'Align the date range boundaries to the query granularity interval.',
  ),
  'fillNulls?': type('boolean').describe(
    'Fill missing time buckets with zero instead of leaving gaps.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  'seriesLimit?': type('number.integer').describe(
    'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
  ),
  'formulas?': type(ClickStackFormulaSchema)
    .array()
    .describe(
      'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    ),
  'showOperandSeries?': type('boolean').describe(
    'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
  ),
})

export type ClickStackBarBuilderChartConfig = typeof ClickStackBarBuilderChartConfigSchema.infer

export const ClickStackBarRawSqlChartConfigSchema = type({
  configType: type("'sql'").describe('Must be "sql" to use the Raw SQL chart config variant.'),
  connectionId: type('string').describe(
    'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  ),
  sqlTemplate: type('string').describe(
    'SQL query template to execute. Supports HyperDX template variables.',
  ),
  'sourceId?': type('string').describe(
    'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  displayType: type("'stacked_bar'").describe('Display as a stacked-bar time-series chart.'),
  'fillNulls?': type('boolean').describe(
    'Fill missing time buckets with zero instead of leaving gaps.',
  ),
  'alignDateRangeToGranularity?': type('boolean').describe(
    'Expand date range boundaries to the query granularity interval.',
  ),
})

export type ClickStackBarRawSqlChartConfig = typeof ClickStackBarRawSqlChartConfigSchema.infer

export const ClickStackBarPromqlChartConfigSchema = type({
  configType: type("'promql'").describe('Must be "promql" to use the PromQL chart config variant.'),
  sourceId: type('string').describe(
    'ID of the PromQL source to query. Must be a source of kind "promql".',
  ),
  'granularity?': type('string').describe(
    'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  expressions: type(ClickStackPromqlRangeExpressionSchema)
    .array()
    .describe('PromQL expressions to plot.'),
  'legendTemplate?': type('string').describe(
    "Template for series names, using the series' Prometheus labels in double braces.",
  ),
  'fillNulls?': type('boolean').describe(
    'Fill missing time buckets with zero instead of leaving gaps.',
  ),
  'alignDateRangeToGranularity?': type('boolean').describe(
    'Expand date range boundaries to the query granularity interval.',
  ),
  'seriesLimit?': type('number.integer').describe(
    'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
  ),
  displayType: type("'stacked_bar'").describe('Display as a stacked-bar time-series chart.'),
})

export type ClickStackBarPromqlChartConfig = typeof ClickStackBarPromqlChartConfigSchema.infer

export const ClickStackBarChartConfigSchema = type(
  type(ClickStackBarBuilderChartConfigSchema).or(ClickStackBarRawSqlChartConfigSchema),
).or(ClickStackBarPromqlChartConfigSchema)

export type ClickStackBarChartConfig = typeof ClickStackBarChartConfigSchema.infer

export const ClickStackAlertBarBuilderChartConfigSchema = type(
  ClickStackBarBuilderChartConfigSchema,
).and(ClickStackAlertChartConfigOverlaySchema)

export type ClickStackAlertBarBuilderChartConfig =
  typeof ClickStackAlertBarBuilderChartConfigSchema.infer

export const ClickStackAlertBarRawSqlChartConfigSchema = type(
  ClickStackBarRawSqlChartConfigSchema,
).and(ClickStackAlertChartConfigOverlaySchema)

export type ClickStackAlertBarRawSqlChartConfig =
  typeof ClickStackAlertBarRawSqlChartConfigSchema.infer

export const ClickStackAlertBarPromqlChartConfigSchema = type(
  ClickStackBarPromqlChartConfigSchema,
).and(ClickStackAlertChartConfigOverlaySchema)

export type ClickStackAlertBarPromqlChartConfig =
  typeof ClickStackAlertBarPromqlChartConfigSchema.infer

export const ClickStackAlertBarChartConfigSchema = type(
  type(ClickStackAlertBarBuilderChartConfigSchema).or(ClickStackAlertBarRawSqlChartConfigSchema),
).or(ClickStackAlertBarPromqlChartConfigSchema)

export type ClickStackAlertBarChartConfig = typeof ClickStackAlertBarChartConfigSchema.infer

export const ClickStackStackedLineBuilderChartConfigSchema = type({
  displayType: type("'stacked_line'").describe(
    'Display type discriminator. Must be "stacked_line" for stacked-line charts.',
  ),
  sourceId: type('string').describe(
    'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  ),
  select: type(ClickStackSelectItemSchema)
    .array()
    .describe(
      'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
    ),
  'groupBy?': type('string').describe(
    'Field expression to group results by (creates separate stacked bands per group value).',
  ),
  'asRatio?': type('boolean').describe(
    'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
  ),
  'alignDateRangeToGranularity?': type('boolean').describe(
    'Align the date range boundaries to the query granularity interval.',
  ),
  'fillNulls?': type('boolean').describe(
    'Fill missing time buckets with zero instead of leaving gaps.',
  ),
  'lineInterpolation?': type("'smooth' | 'linear' | 'step'").describe(
    'How points are connected. Defaults to "linear" when omitted.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  'seriesLimit?': type('number.integer').describe(
    'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
  ),
  'formulas?': type(ClickStackFormulaSchema)
    .array()
    .describe(
      'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    ),
  'showOperandSeries?': type('boolean').describe(
    'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
  ),
})

export type ClickStackStackedLineBuilderChartConfig =
  typeof ClickStackStackedLineBuilderChartConfigSchema.infer

export const ClickStackStackedLineRawSqlChartConfigSchema = type({
  configType: type("'sql'").describe('Must be "sql" to use the Raw SQL chart config variant.'),
  connectionId: type('string').describe(
    'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  ),
  sqlTemplate: type('string').describe(
    'SQL query template to execute. Supports HyperDX template variables.',
  ),
  'sourceId?': type('string').describe(
    'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  displayType: type("'stacked_line'").describe('Display as a stacked-line time-series chart.'),
  'fillNulls?': type('boolean').describe(
    'Fill missing time buckets with zero instead of leaving gaps.',
  ),
  'alignDateRangeToGranularity?': type('boolean').describe(
    'Expand date range boundaries to the query granularity interval.',
  ),
  'lineInterpolation?': type("'smooth' | 'linear' | 'step'").describe(
    'How points are connected. Defaults to "linear" when omitted.',
  ),
})

export type ClickStackStackedLineRawSqlChartConfig =
  typeof ClickStackStackedLineRawSqlChartConfigSchema.infer

export const ClickStackStackedLinePromqlChartConfigSchema = type({
  configType: type("'promql'").describe('Must be "promql" to use the PromQL chart config variant.'),
  sourceId: type('string').describe(
    'ID of the PromQL source to query. Must be a source of kind "promql".',
  ),
  'granularity?': type('string').describe(
    'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  expressions: type(ClickStackPromqlRangeExpressionSchema)
    .array()
    .describe('PromQL expressions to plot.'),
  'legendTemplate?': type('string').describe(
    "Template for series names, using the series' Prometheus labels in double braces.",
  ),
  'fillNulls?': type('boolean').describe(
    'Fill missing time buckets with zero instead of leaving gaps.',
  ),
  'alignDateRangeToGranularity?': type('boolean').describe(
    'Expand date range boundaries to the query granularity interval.',
  ),
  'seriesLimit?': type('number.integer').describe(
    'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
  ),
  displayType: type("'stacked_line'").describe('Display as a stacked-line time-series chart.'),
  'lineInterpolation?': type("'smooth' | 'linear' | 'step'").describe(
    'How points are connected. Defaults to "linear" when omitted.',
  ),
})

export type ClickStackStackedLinePromqlChartConfig =
  typeof ClickStackStackedLinePromqlChartConfigSchema.infer

export const ClickStackStackedLineChartConfigSchema = type(
  type(ClickStackStackedLineBuilderChartConfigSchema).or(
    ClickStackStackedLineRawSqlChartConfigSchema,
  ),
).or(ClickStackStackedLinePromqlChartConfigSchema)

export type ClickStackStackedLineChartConfig = typeof ClickStackStackedLineChartConfigSchema.infer

export const ClickStackAlertStackedLineBuilderChartConfigSchema = type(
  ClickStackStackedLineBuilderChartConfigSchema,
).and(ClickStackAlertChartConfigOverlaySchema)

export type ClickStackAlertStackedLineBuilderChartConfig =
  typeof ClickStackAlertStackedLineBuilderChartConfigSchema.infer

export const ClickStackAlertStackedLineRawSqlChartConfigSchema = type(
  ClickStackStackedLineRawSqlChartConfigSchema,
).and(ClickStackAlertChartConfigOverlaySchema)

export type ClickStackAlertStackedLineRawSqlChartConfig =
  typeof ClickStackAlertStackedLineRawSqlChartConfigSchema.infer

export const ClickStackAlertStackedLinePromqlChartConfigSchema = type(
  ClickStackStackedLinePromqlChartConfigSchema,
).and(ClickStackAlertChartConfigOverlaySchema)

export type ClickStackAlertStackedLinePromqlChartConfig =
  typeof ClickStackAlertStackedLinePromqlChartConfigSchema.infer

export const ClickStackAlertStackedLineChartConfigSchema = type(
  type(ClickStackAlertStackedLineBuilderChartConfigSchema).or(
    ClickStackAlertStackedLineRawSqlChartConfigSchema,
  ),
).or(ClickStackAlertStackedLinePromqlChartConfigSchema)

export type ClickStackAlertStackedLineChartConfig =
  typeof ClickStackAlertStackedLineChartConfigSchema.infer

export const ClickStackNumericColorConditionSchema = type({
  operator: type("'gt' | 'gte' | 'lt' | 'lte'").describe('Numeric comparison operator.'),
  value: type('number').describe(
    'Numeric bound the displayed value is compared against. Only finite numbers are accepted (Infinity and NaN are rejected).',
  ),
  color: type(
    "'chart-blue' | 'chart-orange' | 'chart-red' | 'chart-cyan' | 'chart-green' | 'chart-pink' | 'chart-purple' | 'chart-light-blue' | 'chart-brown' | 'chart-gray' | 'chart-success' | 'chart-warning' | 'chart-error'",
  ).describe('Color applied when the rule matches.'),
  'label?': type('string').describe('Optional label describing the rule.'),
})

export type ClickStackNumericColorCondition = typeof ClickStackNumericColorConditionSchema.infer

export const ClickStackBetweenColorConditionSchema = type({
  operator: type("'between'").describe('Range comparison operator.'),
  value: type('number[]').describe(
    'Inclusive [min, max] range. Both bounds must be finite numbers.',
  ),
  color: type(
    "'chart-blue' | 'chart-orange' | 'chart-red' | 'chart-cyan' | 'chart-green' | 'chart-pink' | 'chart-purple' | 'chart-light-blue' | 'chart-brown' | 'chart-gray' | 'chart-success' | 'chart-warning' | 'chart-error'",
  ).describe('Color applied when the rule matches.'),
  'label?': type('string').describe('Optional label describing the rule.'),
})

export type ClickStackBetweenColorCondition = typeof ClickStackBetweenColorConditionSchema.infer

export const ClickStackEqualityColorConditionSchema = type({
  operator: type("'eq' | 'neq'").describe('Equality comparison operator.'),
  value: type('number | string').describe(
    'A finite number, or a string up to 200 characters, to compare for equality.',
  ),
  color: type(
    "'chart-blue' | 'chart-orange' | 'chart-red' | 'chart-cyan' | 'chart-green' | 'chart-pink' | 'chart-purple' | 'chart-light-blue' | 'chart-brown' | 'chart-gray' | 'chart-success' | 'chart-warning' | 'chart-error'",
  ).describe('Color applied when the rule matches.'),
  'label?': type('string').describe('Optional label describing the rule.'),
})

export type ClickStackEqualityColorCondition = typeof ClickStackEqualityColorConditionSchema.infer

export const ClickStackNumberTileColorConditionSchema = type(
  type(ClickStackNumericColorConditionSchema).or(ClickStackBetweenColorConditionSchema),
).or(ClickStackEqualityColorConditionSchema)

export type ClickStackNumberTileColorCondition =
  typeof ClickStackNumberTileColorConditionSchema.infer

export const ClickStackBackgroundChartSchema = type({
  type: type("'line' | 'area'").describe('Sparkline shape.'),
  'color?': type(
    "'chart-blue' | 'chart-orange' | 'chart-red' | 'chart-cyan' | 'chart-green' | 'chart-pink' | 'chart-purple' | 'chart-light-blue' | 'chart-brown' | 'chart-gray' | 'chart-success' | 'chart-warning' | 'chart-error'",
  ).describe(
    "Optional palette-token override for the sparkline. When unset the sparkline inherits the tile's static color.",
  ),
})

export type ClickStackBackgroundChart = typeof ClickStackBackgroundChartSchema.infer

export const ClickStackNumberBuilderChartConfigSchema = type({
  displayType: type("'number'").describe(
    'Display type discriminator. Must be "number" for single big-number charts.',
  ),
  sourceId: type('string').describe(
    'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  ),
  select: type(ClickStackSelectItemSchema)
    .array()
    .describe(
      'Exactly one aggregated value to display as a single number — unless "formulas" is set, in which case the select items are the formula\'s operands and the (single) formula value is displayed instead.',
    ),
  'formulas?': type(ClickStackFormulaSchema)
    .array()
    .describe(
      'A single derived value computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Number tiles display the formula value and always hide the operand series.',
    ),
  'numberFormat?': ClickStackNumberFormatSchema,
  'color?': type(
    "'chart-blue' | 'chart-orange' | 'chart-red' | 'chart-cyan' | 'chart-green' | 'chart-pink' | 'chart-purple' | 'chart-light-blue' | 'chart-brown' | 'chart-gray' | 'chart-success' | 'chart-warning' | 'chart-error'",
  ).describe('Optional static color applied to the displayed number.'),
  'colorRules?': type(ClickStackNumberTileColorConditionSchema)
    .array()
    .describe(
      'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
    ),
  'backgroundChart?': ClickStackBackgroundChartSchema,
})

export type ClickStackNumberBuilderChartConfig =
  typeof ClickStackNumberBuilderChartConfigSchema.infer

export const ClickStackNumberRawSqlChartConfigSchema = type({
  configType: type("'sql'").describe('Must be "sql" to use the Raw SQL chart config variant.'),
  connectionId: type('string').describe(
    'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  ),
  sqlTemplate: type('string').describe(
    'SQL query template to execute. Supports HyperDX template variables.',
  ),
  'sourceId?': type('string').describe(
    'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  displayType: type("'number'").describe('Display as a single big-number chart.'),
  'color?': type(
    "'chart-blue' | 'chart-orange' | 'chart-red' | 'chart-cyan' | 'chart-green' | 'chart-pink' | 'chart-purple' | 'chart-light-blue' | 'chart-brown' | 'chart-gray' | 'chart-success' | 'chart-warning' | 'chart-error'",
  ).describe('Optional static color applied to the displayed number.'),
  'colorRules?': type(ClickStackNumberTileColorConditionSchema)
    .array()
    .describe(
      'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
    ),
})

export type ClickStackNumberRawSqlChartConfig = typeof ClickStackNumberRawSqlChartConfigSchema.infer

export const ClickStackPromqlInstantExpressionSchema = type({
  expression: type('string').describe(
    'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
  ),
  'alias?': type('string').describe('Prefixed to every series name this expression produces.'),
  'queryType?': type("'range' | 'instant'").describe(
    'Whether to evaluate over the time range or at its end. Defaults to "range" when omitted.',
  ),
})

export type ClickStackPromqlInstantExpression = typeof ClickStackPromqlInstantExpressionSchema.infer

export const ClickStackPromqlReducibleExpressionSchema = type({
  expression: type('string').describe(
    'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
  ),
  'alias?': type('string').describe('Prefixed to every series name this expression produces.'),
  'queryType?': type("'range' | 'instant'").describe(
    'Whether to evaluate over the time range or at its end. Defaults to "range" when omitted.',
  ),
  'reducer?': type("'lastNotNull' | 'min' | 'max' | 'mean' | 'sum' | 'count'").describe(
    'How each series\' samples are reduced to one value. Defaults to "lastNotNull" when omitted. It also applies to instant queries, where each series has a single sample, so e.g. "count" turns every value into 1.',
  ),
})

export type ClickStackPromqlReducibleExpression =
  typeof ClickStackPromqlReducibleExpressionSchema.infer

export const ClickStackNumberPromqlChartConfigSchema = type({
  configType: type("'promql'").describe('Must be "promql" to use the PromQL chart config variant.'),
  sourceId: type('string').describe(
    'ID of the PromQL source to query. Must be a source of kind "promql".',
  ),
  'granularity?': type('string').describe(
    'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  displayType: type("'number'").describe('Display as a single big-number chart.'),
  expressions: type(ClickStackPromqlReducibleExpressionSchema)
    .array()
    .describe(
      'PromQL expressions. Only the first is queried; the rest are kept but ignored. The tile displays the first value.',
    ),
  'color?': type(
    "'chart-blue' | 'chart-orange' | 'chart-red' | 'chart-cyan' | 'chart-green' | 'chart-pink' | 'chart-purple' | 'chart-light-blue' | 'chart-brown' | 'chart-gray' | 'chart-success' | 'chart-warning' | 'chart-error'",
  ).describe('Optional static color applied to the displayed number.'),
  'colorRules?': type(ClickStackNumberTileColorConditionSchema)
    .array()
    .describe(
      'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
    ),
  'backgroundChart?': ClickStackBackgroundChartSchema,
})

export type ClickStackNumberPromqlChartConfig = typeof ClickStackNumberPromqlChartConfigSchema.infer

export const ClickStackNumberChartConfigSchema = type(
  type(ClickStackNumberBuilderChartConfigSchema).or(ClickStackNumberRawSqlChartConfigSchema),
).or(ClickStackNumberPromqlChartConfigSchema)

export type ClickStackNumberChartConfig = typeof ClickStackNumberChartConfigSchema.infer

export const ClickStackAlertNumberBuilderChartConfigSchema = type(
  ClickStackNumberBuilderChartConfigSchema,
).and(ClickStackAlertChartConfigOverlaySchema)

export type ClickStackAlertNumberBuilderChartConfig =
  typeof ClickStackAlertNumberBuilderChartConfigSchema.infer

export const ClickStackAlertNumberRawSqlChartConfigSchema = type(
  ClickStackNumberRawSqlChartConfigSchema,
).and(ClickStackAlertChartConfigOverlaySchema)

export type ClickStackAlertNumberRawSqlChartConfig =
  typeof ClickStackAlertNumberRawSqlChartConfigSchema.infer

export const ClickStackAlertNumberPromqlChartConfigSchema = type(
  ClickStackNumberPromqlChartConfigSchema,
).and(ClickStackAlertChartConfigOverlaySchema)

export type ClickStackAlertNumberPromqlChartConfig =
  typeof ClickStackAlertNumberPromqlChartConfigSchema.infer

export const ClickStackAlertNumberChartConfigSchema = type(
  type(ClickStackAlertNumberBuilderChartConfigSchema).or(
    ClickStackAlertNumberRawSqlChartConfigSchema,
  ),
).or(ClickStackAlertNumberPromqlChartConfigSchema)

export type ClickStackAlertNumberChartConfig = typeof ClickStackAlertNumberChartConfigSchema.infer

export const ClickStackAlertChartConfigSchema = type(
  type(type(ClickStackAlertLineChartConfigSchema).or(ClickStackAlertBarChartConfigSchema)).or(
    ClickStackAlertStackedLineChartConfigSchema,
  ),
).or(ClickStackAlertNumberChartConfigSchema)

export type ClickStackAlertChartConfig = typeof ClickStackAlertChartConfigSchema.infer

export const ClickStackAlertExecutionErrorSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the error occurred.'),
  type: type(
    "'QUERY_ERROR' | 'QUERY_TIMEOUT' | 'WEBHOOK_ERROR' | 'INVALID_ALERT' | 'UNKNOWN'",
  ).describe('Category of the error.'),
  message: type('string').describe('Human-readable error message.'),
})

export type ClickStackAlertExecutionError = typeof ClickStackAlertExecutionErrorSchema.infer

export const ClickStackAlertSilencedSchema = type({
  'by?': type('string | null').describe('User ID who silenced the alert.'),
  'at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Silence start timestamp.'),
  'until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Silence end timestamp.'),
})

export type ClickStackAlertSilenced = typeof ClickStackAlertSilencedSchema.infer

export const ClickStackAlertChannelEmailSchema = type({
  type: type("'webhook' | 'email'").describe('Channel type. Must be "email" for email alerts.'),
  emailRecipients: type('string[]').describe('Email recipients for email alerts.'),
})

export type ClickStackAlertChannelEmail = typeof ClickStackAlertChannelEmailSchema.infer

export const ClickStackAlertChannelWebhookSchema = type({
  type: type("'webhook' | 'email'").describe('Channel type. Must be "webhook" for webhook alerts.'),
  webhookId: type('string').describe('Webhook destination ID.'),
  'webhookService?': type('string | null').describe('Webhook service type (e.g., slack_api).'),
  'slackChannelId?': type('string | null').describe('Slack channel ID for Slack webhooks.'),
  'severity?': type("'critical' | 'error' | 'warning' | 'info' | null").describe(
    'Severity label used by PagerDuty API webhooks.',
  ),
})

export type ClickStackAlertChannelWebhook = typeof ClickStackAlertChannelWebhookSchema.infer

export const ClickStackAlertChannelSchema = type(ClickStackAlertChannelEmailSchema).or(
  ClickStackAlertChannelWebhookSchema,
)

export type ClickStackAlertChannel = typeof ClickStackAlertChannelSchema.infer

export const ClickStackAlertChannelsSchema = type(type(ClickStackAlertChannelSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe(
    'Notification channels to trigger when the alert fires or resolves. Between 1 and 10 channels; duplicates are rejected.',
  )

export type ClickStackAlertChannels = typeof ClickStackAlertChannelsSchema.infer

export const ClickStackAlertResponseSchema = type({
  'dashboardId?': type('string | null').describe('Dashboard ID for tile-based alerts.'),
  'tileId?': type('string | null').describe(
    'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
  ),
  'savedSearchId?': type('string | null').describe('Saved search ID for saved_search alerts.'),
  'groupBy?': type('string | null').describe('Group-by key for saved search alerts.'),
  'chartConfig?': ClickStackAlertChartConfigSchema,
  'threshold?': type('number').describe(
    'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
  ),
  'thresholdMax?': type('number | null').describe(
    'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
  ),
  'interval?': type("'30s' | '1m' | '5m' | '15m' | '30m' | '1h' | '6h' | '12h' | '1d'").describe(
    'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
  ),
  'scheduleOffsetMinutes?': type('number.integer | null').describe(
    'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
  ),
  'scheduleStartAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
    ),
  'source?': type("'saved_search' | 'tile' | 'inline'").describe(
    'Alert source type (tile-based or saved search).',
  ),
  'thresholdType?': type(
    "'above' | 'below' | 'above_exclusive' | 'below_or_equal' | 'equal' | 'not_equal' | 'between' | 'not_between'",
  ).describe('Threshold comparison direction.'),
  'channel?': ClickStackAlertChannelSchema,
  'channels?': ClickStackAlertChannelsSchema,
  'name?': type('string | null').describe(
    'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
  ),
  'message?': type('string | null').describe('Alert message template.'),
  'note?': type('string | null').describe(
    'Freeform note for the alert. Supports markdown formatting.',
  ),
  'numConsecutiveWindows?': type('number.integer | null').describe(
    'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
  ),
  displayName: type('string').describe(
    'The display name for the alert in the UI. Derived from the saved search name, dashboard tile name, or inline chartConfig name when not explicitly set.',
  ),
  tags: type('string[]').describe(
    'The tags for the alert. Derived from the tags of the referenced saved search or dashboard when not explicitly set; inline alerts default to an empty list.',
  ),
  'id?': type('string').describe('Unique alert identifier.'),
  'state?': type("'ALERT' | 'OK' | 'INSUFFICIENT_DATA' | 'DISABLED' | 'PENDING'").describe(
    'Current alert state.',
  ),
  'teamId?': type('string').describe('Team identifier.'),
  'silenced?': type(ClickStackAlertSilencedSchema).or('null'),
  'executionErrors?': type(ClickStackAlertExecutionErrorSchema)
    .array()
    .describe('Errors recorded during the most recent alert execution, if any.'),
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Creation timestamp.'),
  'updatedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last update timestamp.'),
})

export type ClickStackAlertResponse = typeof ClickStackAlertResponseSchema.infer

export const ClickStackCreateAlertRequestSchema = type({
  'dashboardId?': type('string | null').describe('Dashboard ID for tile-based alerts.'),
  'tileId?': type('string | null').describe(
    'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
  ),
  'savedSearchId?': type('string | null').describe('Saved search ID for saved_search alerts.'),
  'groupBy?': type('string | null').describe('Group-by key for saved search alerts.'),
  'chartConfig?': ClickStackAlertChartConfigSchema,
  threshold: type('number').describe(
    'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
  ),
  'thresholdMax?': type('number | null').describe(
    'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
  ),
  interval: type("'30s' | '1m' | '5m' | '15m' | '30m' | '1h' | '6h' | '12h' | '1d'").describe(
    'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
  ),
  'scheduleOffsetMinutes?': type('number.integer | null').describe(
    'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
  ),
  'scheduleStartAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
    ),
  'source?': type("'saved_search' | 'tile' | 'inline'").describe(
    'Alert source type (tile-based or saved search).',
  ),
  thresholdType: type(
    "'above' | 'below' | 'above_exclusive' | 'below_or_equal' | 'equal' | 'not_equal' | 'between' | 'not_between'",
  ).describe('Threshold comparison direction.'),
  'channel?': ClickStackAlertChannelSchema,
  'channels?': ClickStackAlertChannelsSchema,
  'name?': type('string | null').describe(
    'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
  ),
  'displayName?': type('string | null').describe(
    'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
  ),
  'tags?': type('string[]').describe(
    'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
  ),
  'message?': type('string | null').describe('Alert message template.'),
  'note?': type('string | null').describe(
    'Freeform note for the alert. Supports markdown formatting.',
  ),
  'numConsecutiveWindows?': type('number.integer | null').describe(
    'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
  ),
})

export type ClickStackCreateAlertRequest = typeof ClickStackCreateAlertRequestSchema.infer

export const ClickStackUpdateAlertRequestSchema = type({
  'dashboardId?': type('string | null').describe('Dashboard ID for tile-based alerts.'),
  'tileId?': type('string | null').describe(
    'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
  ),
  'savedSearchId?': type('string | null').describe('Saved search ID for saved_search alerts.'),
  'groupBy?': type('string | null').describe('Group-by key for saved search alerts.'),
  'chartConfig?': ClickStackAlertChartConfigSchema,
  threshold: type('number').describe(
    'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
  ),
  'thresholdMax?': type('number | null').describe(
    'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
  ),
  interval: type("'30s' | '1m' | '5m' | '15m' | '30m' | '1h' | '6h' | '12h' | '1d'").describe(
    'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
  ),
  'scheduleOffsetMinutes?': type('number.integer | null').describe(
    'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
  ),
  'scheduleStartAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
    ),
  'source?': type("'saved_search' | 'tile' | 'inline'").describe(
    'Alert source type (tile-based or saved search).',
  ),
  thresholdType: type(
    "'above' | 'below' | 'above_exclusive' | 'below_or_equal' | 'equal' | 'not_equal' | 'between' | 'not_between'",
  ).describe('Threshold comparison direction.'),
  'channel?': ClickStackAlertChannelSchema,
  'channels?': ClickStackAlertChannelsSchema,
  'name?': type('string | null').describe(
    'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
  ),
  'displayName?': type('string | null').describe(
    'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
  ),
  'tags?': type('string[]').describe(
    'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
  ),
  'message?': type('string | null').describe('Alert message template.'),
  'note?': type('string | null').describe(
    'Freeform note for the alert. Supports markdown formatting.',
  ),
  'numConsecutiveWindows?': type('number.integer | null').describe(
    'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
  ),
})

export type ClickStackUpdateAlertRequest = typeof ClickStackUpdateAlertRequestSchema.infer

export const ClickStackSqlSavedFilterValueSchema = type({
  'type?': type("'sql'").describe('Filter type.'),
  condition: type('string').describe(
    'SQL filter condition. For example use expressions in the form "column IN (\'value\')".',
  ),
})

export type ClickStackSqlSavedFilterValue = typeof ClickStackSqlSavedFilterValueSchema.infer

export const ClickStackVariableSavedFilterValueSchema = type({
  type: type("'variable'").describe('Filter type.'),
  name: type('string').describe(
    'The variableName of the dashboard variable this selection belongs to. Only allowed for variable-enabled filters.',
  ),
  values: type('string[]').describe('Selected values. Ignored when "all" is true.'),
  'all?': type('boolean').describe(
    'Set to true to select every available value rather than a fixed list, which only SOURCE_FILTER filters offer (and only for columns their source declares with allowAll). Send an empty "values" alongside it. Allowed values: true.',
  ),
})

export type ClickStackVariableSavedFilterValue =
  typeof ClickStackVariableSavedFilterValueSchema.infer

export const ClickStackAdhocFilterConditionSchema = type({
  key: type('string').describe(
    'A SQL expression (column or map access) for sql filters, or a label name for promql filters.',
  ),
  operator: type('string').describe(
    "Comparison operator. =~ and !~ match a regular expression. IN takes one value per condition. LIKE and NOT LIKE apply to sql filters only; a condition its filter's sourceType can't express is not applied. Allowed values: '=', '!=', '=~', '!~', 'LIKE', 'NOT LIKE', 'IN'.",
  ),
  value: type('string').describe('Value, pattern, or regular expression to compare against.'),
})

export type ClickStackAdhocFilterCondition = typeof ClickStackAdhocFilterConditionSchema.infer

export const ClickStackAdhocSavedFilterValueSchema = type({
  type: type("'adhoc'").describe('Filter type.'),
  name: type('string').describe('The variableName of the ADHOC filter these conditions belong to.'),
  conditions: type(ClickStackAdhocFilterConditionSchema)
    .array()
    .describe("The filter's conditions."),
})

export type ClickStackAdhocSavedFilterValue = typeof ClickStackAdhocSavedFilterValueSchema.infer

export const ClickStackSavedFilterValueSchema = type(
  type(ClickStackSqlSavedFilterValueSchema).or(ClickStackVariableSavedFilterValueSchema),
).or(ClickStackAdhocSavedFilterValueSchema)

export type ClickStackSavedFilterValue = typeof ClickStackSavedFilterValueSchema.infer

export const ClickStackTimeChartSeriesSchema = type({
  type: type("'time'").describe(
    'Series type discriminator. Must be "time" for time-series charts.',
  ),
  sourceId: type('string').describe('ID of the data source to query'),
  aggFn: type(
    "'avg' | 'count' | 'count_distinct' | 'last_value' | 'max' | 'min' | 'quantile' | 'sum' | 'any' | 'none'",
  ).describe('Aggregation function to apply to the field or metric value'),
  'level?': type('number').describe(
    'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
  ),
  'field?': type('string').describe(
    'Column or expression to aggregate (required for most aggregation functions except count)',
  ),
  'alias?': type('string').describe('Display name for the series in the chart'),
  where: type('string').describe('Filter query for the data (syntax depends on whereLanguage)'),
  whereLanguage: type("'sql' | 'lucene'").describe('Query language for the where clause'),
  groupBy: type('string[]').describe(
    'Fields to group results by (creates separate series for each group)',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  'metricDataType?': type(
    "'sum' | 'gauge' | 'histogram' | 'summary' | 'exponential histogram'",
  ).describe('Metric data type, only for metrics data sources.'),
  'metricName?': type('string').describe('Metric name for metrics data sources'),
  'displayType?': type("'stacked_bar' | 'stacked_line' | 'line'").describe(
    'Visual representation type for the time series',
  ),
})

export type ClickStackTimeChartSeries = typeof ClickStackTimeChartSeriesSchema.infer

export const ClickStackTableChartSeriesSchema = type({
  type: type("'table'").describe('Series type discriminator. Must be "table" for table charts.'),
  sourceId: type('string').describe('ID of the data source to query'),
  aggFn: type(
    "'avg' | 'count' | 'count_distinct' | 'last_value' | 'max' | 'min' | 'quantile' | 'sum' | 'any' | 'none'",
  ).describe('Aggregation function to apply to the field or metric value'),
  'level?': type('number').describe(
    'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
  ),
  'field?': type('string').describe(
    'Column or expression to aggregate (required for most aggregation functions except count)',
  ),
  'alias?': type('string').describe('Display name for the series'),
  where: type('string').describe('Filter query for the data (syntax depends on whereLanguage)'),
  whereLanguage: type("'sql' | 'lucene'").describe('Query language for the where clause'),
  groupBy: type('string[]').describe(
    'Fields to group results by (creates separate rows for each group)',
  ),
  'sortOrder?': type("'desc' | 'asc'").describe('Sort order for table rows'),
  'numberFormat?': ClickStackNumberFormatSchema,
  'metricDataType?': type(
    "'sum' | 'gauge' | 'histogram' | 'summary' | 'exponential histogram'",
  ).describe('Metric data type, only for metrics data sources.'),
  'metricName?': type('string').describe('Metric name for metrics data sources'),
})

export type ClickStackTableChartSeries = typeof ClickStackTableChartSeriesSchema.infer

export const ClickStackNumberChartSeriesSchema = type({
  type: type("'number'").describe(
    'Series type discriminator. Must be "number" for single-value number charts.',
  ),
  sourceId: type('string').describe('ID of the data source to query'),
  aggFn: type(
    "'avg' | 'count' | 'count_distinct' | 'last_value' | 'max' | 'min' | 'quantile' | 'sum' | 'any' | 'none'",
  ).describe('Aggregation function to apply to the field or metric value'),
  'level?': type('number').describe(
    'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
  ),
  'field?': type('string').describe(
    'Column or expression to aggregate (required for most aggregation functions except count)',
  ),
  'alias?': type('string').describe('Display name for the series in the chart'),
  where: type('string').describe('Filter query for the data (syntax depends on whereLanguage)'),
  whereLanguage: type("'sql' | 'lucene'").describe('Query language for the where clause'),
  'numberFormat?': ClickStackNumberFormatSchema,
  'metricDataType?': type(
    "'sum' | 'gauge' | 'histogram' | 'summary' | 'exponential histogram'",
  ).describe('Metric data type, only for metrics data sources.'),
  'metricName?': type('string').describe('Metric name for metrics data sources.'),
})

export type ClickStackNumberChartSeries = typeof ClickStackNumberChartSeriesSchema.infer

export const ClickStackSearchChartSeriesSchema = type({
  type: type("'search'").describe(
    'Series type discriminator. Must be "search" for search/log viewer charts.',
  ),
  sourceId: type('string').describe('ID of the data source to query'),
  fields: type('string[]').describe('List of field names to display in the search results table'),
  where: type('string').describe('Filter query for the data (syntax depends on whereLanguage)'),
  whereLanguage: type("'sql' | 'lucene'").describe('Query language for the where clause'),
})

export type ClickStackSearchChartSeries = typeof ClickStackSearchChartSeriesSchema.infer

export const ClickStackMarkdownChartSeriesSchema = type({
  type: type("'markdown'").describe(
    'Series type discriminator. Must be "markdown" for markdown text widgets.',
  ),
  content: type('string').describe('Markdown content to render inside the widget.'),
})

export type ClickStackMarkdownChartSeries = typeof ClickStackMarkdownChartSeriesSchema.infer

export const ClickStackDashboardChartSeriesSchema = type(
  type(
    type(type(ClickStackTimeChartSeriesSchema).or(ClickStackTableChartSeriesSchema)).or(
      ClickStackNumberChartSeriesSchema,
    ),
  ).or(ClickStackSearchChartSeriesSchema),
).or(ClickStackMarkdownChartSeriesSchema)

export type ClickStackDashboardChartSeries = typeof ClickStackDashboardChartSeriesSchema.infer

export const ClickStackOnClickTargetIdVariantSchema = type({
  mode: type("'id'").describe('Target is a single dashboard or log/trace source'),
  id: type('string').describe('ID of the target source (for search) or dashboard (for dashboard).'),
})

export type ClickStackOnClickTargetIdVariant = typeof ClickStackOnClickTargetIdVariantSchema.infer

export const ClickStackOnClickTargetTemplateVariantSchema = type({
  mode: type("'template'").describe('Target is matched by name against the template.'),
  template: type('string').describe(
    'Name template rendered against the clicked row; supports `{{column}}` variables.',
  ),
})

export type ClickStackOnClickTargetTemplateVariant =
  typeof ClickStackOnClickTargetTemplateVariantSchema.infer

export const ClickStackOnClickTargetSchema = type(ClickStackOnClickTargetIdVariantSchema).or(
  ClickStackOnClickTargetTemplateVariantSchema,
)

export type ClickStackOnClickTarget = typeof ClickStackOnClickTargetSchema.infer

export const ClickStackOnClickFilterTemplateSchema = type({
  kind: type("'expressionTemplate'").describe(
    'Filter template kind. Currently only "expressionTemplate" is supported.',
  ),
  expression: type('string').describe(
    'The column/expression to filter the destination by (e.g. "ServiceName").',
  ),
  template: type('string').describe(
    'Value template rendered against the clicked row; supports row column variables in `{{column}}` form (e.g. `{{ServiceName}}`).',
  ),
})

export type ClickStackOnClickFilterTemplate = typeof ClickStackOnClickFilterTemplateSchema.infer

export const ClickStackOnClickSearchSchema = type({
  type: type("'search'").describe(
    'OnClick variant discriminator. Must be "search" for search link-outs.',
  ),
  target: ClickStackOnClickTargetSchema,
  'whereTemplate?': type('string').describe(
    'Optional WHERE clause template applied to the destination search.',
  ),
  'whereLanguage?': type("'sql' | 'lucene'").describe('Language of the rendered whereTemplate.'),
  'filters?': type(ClickStackOnClickFilterTemplateSchema)
    .array()
    .describe('Optional dashboard filter templates rendered against the clicked row.'),
})

export type ClickStackOnClickSearch = typeof ClickStackOnClickSearchSchema.infer

export const ClickStackOnClickDashboardSchema = type({
  type: type("'dashboard'").describe(
    'OnClick variant discriminator. Must be "dashboard" for dashboard link-outs.',
  ),
  target: ClickStackOnClickTargetSchema,
  'whereTemplate?': type('string').describe(
    'Optional WHERE clause template applied to the destination dashboard.',
  ),
  'whereLanguage?': type("'sql' | 'lucene'").describe('Language of the rendered whereTemplate.'),
  'filters?': type(ClickStackOnClickFilterTemplateSchema)
    .array()
    .describe('Optional dashboard filter templates rendered against the clicked row.'),
})

export type ClickStackOnClickDashboard = typeof ClickStackOnClickDashboardSchema.infer

export const ClickStackOnClickExternalSchema = type({
  type: type("'external'").describe(
    'OnClick variant discriminator. Must be "external" for external link-outs.',
  ),
  urlTemplate: type('string').describe(
    'Handlebars template rendered against the clicked row; supports `{{column}}` variables. The rendered value must be an absolute http(s) URL.',
  ),
})

export type ClickStackOnClickExternal = typeof ClickStackOnClickExternalSchema.infer

export const ClickStackOnClickSchema = type(
  type(ClickStackOnClickSearchSchema).or(ClickStackOnClickDashboardSchema),
).or(ClickStackOnClickExternalSchema)

export type ClickStackOnClick = typeof ClickStackOnClickSchema.infer

export const ClickStackTableBuilderChartConfigSchema = type({
  displayType: type("'table'").describe(
    'Display type discriminator. Must be "table" for table charts.',
  ),
  sourceId: type('string').describe(
    'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  ),
  select: type(ClickStackSelectItemSchema)
    .array()
    .describe(
      'One or more aggregated values to display as table columns. When asRatio is true, exactly two select items are required.',
    ),
  'groupBy?': type('string').describe(
    'Field expression to group results by (one row per group value).',
  ),
  'having?': type('string').describe('Post-aggregation SQL HAVING condition.'),
  'orderBy?': type('string').describe('SQL ORDER BY expression for sorting table rows.'),
  'asRatio?': type('boolean').describe(
    'Display select[0] / select[1] as a ratio. Requires exactly two select items.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  'groupByColumnsOnLeft?': type('boolean').describe(
    'When true, render Group By columns to the left of series columns in the table. Defaults to false (Group By columns on the right).',
  ),
  'onClick?': ClickStackOnClickSchema,
  'formulas?': type(ClickStackFormulaSchema)
    .array()
    .describe(
      'Derived columns computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    ),
  'showOperandSeries?': type('boolean').describe(
    'Only meaningful with formulas. When false, only the formula columns are returned; the raw operand columns are hidden.',
  ),
})

export type ClickStackTableBuilderChartConfig = typeof ClickStackTableBuilderChartConfigSchema.infer

export const ClickStackPieBuilderChartConfigSchema = type({
  displayType: type("'pie'").describe('Display type discriminator. Must be "pie" for pie charts.'),
  sourceId: type('string').describe(
    'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  ),
  select: type(ClickStackSelectItemSchema)
    .array()
    .describe('Exactly one aggregated value used to size each pie slice.'),
  'groupBy?': type('string').describe(
    'Field expression to group results by (one slice per group value).',
  ),
  'orderBy?': type('string').describe(
    'Optional custom SQL ORDER BY expression (raw SQL). Overrides the default value-descending ordering and, when combined with "limit", controls which slices are kept.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  'limit?': type('number.integer').describe(
    'Maximum number of slices (SQL LIMIT). Without a custom "orderBy" the query keeps the groups with the largest aggregated values; with an "orderBy" it keeps the first slices in that order. Omit or set 0 to fetch all groups.',
  ),
})

export type ClickStackPieBuilderChartConfig = typeof ClickStackPieBuilderChartConfigSchema.infer

export const ClickStackCategoricalBarBuilderChartConfigSchema = type({
  displayType: type("'bar'").describe(
    'Display type discriminator. Must be "bar" for categorical bar charts.',
  ),
  sourceId: type('string').describe(
    'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  ),
  select: type(ClickStackSelectItemSchema)
    .array()
    .describe('Exactly one aggregated value used to size each bar.'),
  'groupBy?': type('string').describe(
    'Field expression to group results by (one bar per group value).',
  ),
  'orderBy?': type('string').describe(
    'Optional custom SQL ORDER BY expression (raw SQL). Overrides the default value-descending ordering and, when combined with "limit", controls which bars are kept.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  'limit?': type('number.integer').describe(
    'Maximum number of bars (SQL LIMIT). Without a custom "orderBy" the query keeps the groups with the largest aggregated values; with an "orderBy" it keeps the first bars in that order. Omit or set 0 to fetch all groups.',
  ),
})

export type ClickStackCategoricalBarBuilderChartConfig =
  typeof ClickStackCategoricalBarBuilderChartConfigSchema.infer

export const ClickStackHeatmapSelectItemSchema = type({
  valueExpression: type('string').describe(
    'SQL expression for the value being bucketed on the y-axis. Must be non-empty.',
  ),
  'countExpression?': type('string').describe(
    'SQL expression for the count contributing to each bucket. Defaults to "count()" in the editor when omitted.',
  ),
  'heatmapScaleType?': type("'log' | 'linear'").describe(
    'Scale type used to bucket values on the y-axis.',
  ),
})

export type ClickStackHeatmapSelectItem = typeof ClickStackHeatmapSelectItemSchema.infer

export const ClickStackHeatmapDistributionChartConfigSchema = type({
  displayType: type("'heatmap'").describe(
    'Display type discriminator. Must be "heatmap" for heatmap tiles.',
  ),
  'heatmapMode?': type("'distribution'").describe(
    'Heatmap mode. "distribution" is the default when omitted.',
  ),
  sourceId: type('string').describe(
    'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  ),
  select: type(ClickStackHeatmapSelectItemSchema)
    .array()
    .describe('Exactly one heatmap select item.'),
  'where?': type('string').describe('Row-level filter (syntax depends on whereLanguage).'),
  'whereLanguage?': type("'sql' | 'lucene'").describe('Query language for the where clause.'),
  'numberFormat?': ClickStackNumberFormatSchema,
})

export type ClickStackHeatmapDistributionChartConfig =
  typeof ClickStackHeatmapDistributionChartConfigSchema.infer

export const ClickStackHeatmapSeriesChartConfigSchema = type({
  displayType: type("'heatmap'").describe(
    'Display type discriminator. Must be "heatmap" for heatmap tiles.',
  ),
  heatmapMode: type("'series'").describe('Heatmap mode. Must be "series" for series heatmaps.'),
  sourceId: type('string').describe(
    'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  ),
  select: type(ClickStackSelectItemSchema)
    .array()
    .describe('Exactly one aggregated value used to color each cell.'),
  'groupBy?': type('string').describe(
    'Field expression to group results by (one row per group value).',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
})

export type ClickStackHeatmapSeriesChartConfig =
  typeof ClickStackHeatmapSeriesChartConfigSchema.infer

export const ClickStackHeatmapPromqlChartConfigSchema = type({
  configType: type("'promql'").describe('Must be "promql" to use the PromQL chart config variant.'),
  sourceId: type('string').describe(
    'ID of the PromQL source to query. Must be a source of kind "promql".',
  ),
  'granularity?': type('string').describe(
    'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  displayType: type("'heatmap'").describe('Display as a heatmap.'),
  expressions: type(ClickStackPromqlRangeExpressionSchema)
    .array()
    .describe('PromQL expressions. Only the first is queried; the rest are kept but ignored.'),
  'heatmapMode?': type("'distribution' | 'series' | 'histogram'").describe(
    '"distribution" buckets the values of all series over time, "series" draws one row per series, and "histogram" draws one row per Prometheus histogram bucket (series need an "le" label). Defaults to "distribution" when omitted.',
  ),
  'heatmapScaleType?': type("'log' | 'linear'").describe('Y-axis scale of a distribution heatmap.'),
  'legendTemplate?': type('string').describe(
    "Template for row names of a series heatmap, using the series' Prometheus labels in double braces.",
  ),
})

export type ClickStackHeatmapPromqlChartConfig =
  typeof ClickStackHeatmapPromqlChartConfigSchema.infer

export const ClickStackHeatmapChartConfigSchema = type(
  type(ClickStackHeatmapDistributionChartConfigSchema).or(ClickStackHeatmapSeriesChartConfigSchema),
).or(ClickStackHeatmapPromqlChartConfigSchema)

export type ClickStackHeatmapChartConfig = typeof ClickStackHeatmapChartConfigSchema.infer

export const ClickStackSearchChartConfigSchema = type({
  displayType: type("'search'").describe(
    'Display type discriminator. Must be "search" for search/log viewer tiles.',
  ),
  sourceId: type('string').describe(
    'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  ),
  select: type('string').describe('Comma-separated list of expressions to display.'),
  'where?': type('string').describe(
    'Filter condition for the search (syntax depends on whereLanguage).',
  ),
  whereLanguage: type("'sql' | 'lucene'").describe('Query language for the where clause.'),
})

export type ClickStackSearchChartConfig = typeof ClickStackSearchChartConfigSchema.infer

export const ClickStackEventPatternsChartConfigSchema = type({
  displayType: type("'event_patterns'").describe(
    'Display type discriminator. Must be "event_patterns" for pattern mining tiles.',
  ),
  sourceId: type('string').describe(
    'ID of the data source to mine patterns from, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  ),
  'select?': type('string').describe(
    'Column or expression to mine patterns from. Leave empty to use the source default (Body for logs, SpanName for traces).',
  ),
  'where?': type('string').describe(
    'Filter condition for the pattern mining query (syntax depends on whereLanguage).',
  ),
  'whereLanguage?': type("'sql' | 'lucene'").describe('Query language for the where clause.'),
})

export type ClickStackEventPatternsChartConfig =
  typeof ClickStackEventPatternsChartConfigSchema.infer

export const ClickStackMarkdownChartConfigSchema = type({
  displayType: type("'markdown'").describe(
    'Display type discriminator. Must be "markdown" for markdown text tiles.',
  ),
  'markdown?': type('string').describe('Markdown content to render inside the tile.'),
})

export type ClickStackMarkdownChartConfig = typeof ClickStackMarkdownChartConfigSchema.infer

export const ClickStackTableRawSqlChartConfigSchema = type({
  configType: type("'sql'").describe('Must be "sql" to use the Raw SQL chart config variant.'),
  connectionId: type('string').describe(
    'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  ),
  sqlTemplate: type('string').describe(
    'SQL query template to execute. Supports HyperDX template variables.',
  ),
  'sourceId?': type('string').describe(
    'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  displayType: type("'table'").describe('Display as a table chart.'),
  'onClick?': ClickStackOnClickSchema,
})

export type ClickStackTableRawSqlChartConfig = typeof ClickStackTableRawSqlChartConfigSchema.infer

export const ClickStackPieRawSqlChartConfigSchema = type({
  configType: type("'sql'").describe('Must be "sql" to use the Raw SQL chart config variant.'),
  connectionId: type('string').describe(
    'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  ),
  sqlTemplate: type('string').describe(
    'SQL query template to execute. Supports HyperDX template variables.',
  ),
  'sourceId?': type('string').describe(
    'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  displayType: type("'pie'").describe('Display as a pie chart.'),
})

export type ClickStackPieRawSqlChartConfig = typeof ClickStackPieRawSqlChartConfigSchema.infer

export const ClickStackCategoricalBarRawSqlChartConfigSchema = type({
  configType: type("'sql'").describe('Must be "sql" to use the Raw SQL chart config variant.'),
  connectionId: type('string').describe(
    'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  ),
  sqlTemplate: type('string').describe(
    'SQL query template to execute. Supports HyperDX template variables.',
  ),
  'sourceId?': type('string').describe(
    'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  displayType: type("'bar'").describe('Display as a categorical bar chart.'),
})

export type ClickStackCategoricalBarRawSqlChartConfig =
  typeof ClickStackCategoricalBarRawSqlChartConfigSchema.infer

export const ClickStackTablePromqlChartConfigSchema = type({
  configType: type("'promql'").describe('Must be "promql" to use the PromQL chart config variant.'),
  sourceId: type('string').describe(
    'ID of the PromQL source to query. Must be a source of kind "promql".',
  ),
  'granularity?': type('string').describe(
    'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  displayType: type("'table'").describe('Display as a table chart.'),
  expressions: type(ClickStackPromqlInstantExpressionSchema)
    .array()
    .describe('PromQL expressions. Only the first is queried; the rest are kept but ignored.'),
})

export type ClickStackTablePromqlChartConfig = typeof ClickStackTablePromqlChartConfigSchema.infer

export const ClickStackPiePromqlChartConfigSchema = type({
  configType: type("'promql'").describe('Must be "promql" to use the PromQL chart config variant.'),
  sourceId: type('string').describe(
    'ID of the PromQL source to query. Must be a source of kind "promql".',
  ),
  'granularity?': type('string').describe(
    'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  displayType: type("'pie'").describe('Display as a pie chart.'),
  expressions: type(ClickStackPromqlReducibleExpressionSchema)
    .array()
    .describe('PromQL expressions. Only the first is queried; the rest are kept but ignored.'),
  'legendTemplate?': type('string').describe(
    "Template for slice names, using the series' Prometheus labels in double braces.",
  ),
  'limit?': type('number.integer').describe(
    'Maximum number of slices (top-N by value), at most 500. Omit or set 0 to show up to 500.',
  ),
})

export type ClickStackPiePromqlChartConfig = typeof ClickStackPiePromqlChartConfigSchema.infer

export const ClickStackCategoricalBarPromqlChartConfigSchema = type({
  configType: type("'promql'").describe('Must be "promql" to use the PromQL chart config variant.'),
  sourceId: type('string').describe(
    'ID of the PromQL source to query. Must be a source of kind "promql".',
  ),
  'granularity?': type('string').describe(
    'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
  ),
  'numberFormat?': ClickStackNumberFormatSchema,
  displayType: type("'bar'").describe('Display as a categorical bar chart.'),
  expressions: type(ClickStackPromqlReducibleExpressionSchema)
    .array()
    .describe('PromQL expressions. Only the first is queried; the rest are kept but ignored.'),
  'legendTemplate?': type('string').describe(
    "Template for bar names, using the series' Prometheus labels in double braces.",
  ),
  'limit?': type('number.integer').describe(
    'Maximum number of bars (top-N by value), at most 500. Omit or set 0 to show up to 500.',
  ),
})

export type ClickStackCategoricalBarPromqlChartConfig =
  typeof ClickStackCategoricalBarPromqlChartConfigSchema.infer

export const ClickStackTableChartConfigSchema = type(
  type(ClickStackTableBuilderChartConfigSchema).or(ClickStackTableRawSqlChartConfigSchema),
).or(ClickStackTablePromqlChartConfigSchema)

export type ClickStackTableChartConfig = typeof ClickStackTableChartConfigSchema.infer

export const ClickStackPieChartConfigSchema = type(
  type(ClickStackPieBuilderChartConfigSchema).or(ClickStackPieRawSqlChartConfigSchema),
).or(ClickStackPiePromqlChartConfigSchema)

export type ClickStackPieChartConfig = typeof ClickStackPieChartConfigSchema.infer

export const ClickStackCategoricalBarChartConfigSchema = type(
  type(ClickStackCategoricalBarBuilderChartConfigSchema).or(
    ClickStackCategoricalBarRawSqlChartConfigSchema,
  ),
).or(ClickStackCategoricalBarPromqlChartConfigSchema)

export type ClickStackCategoricalBarChartConfig =
  typeof ClickStackCategoricalBarChartConfigSchema.infer

export const ClickStackTileConfigSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(type(ClickStackLineChartConfigSchema).or(ClickStackBarChartConfigSchema)).or(
                  ClickStackStackedLineChartConfigSchema,
                ),
              ).or(ClickStackTableChartConfigSchema),
            ).or(ClickStackNumberChartConfigSchema),
          ).or(ClickStackPieChartConfigSchema),
        ).or(ClickStackCategoricalBarChartConfigSchema),
      ).or(ClickStackHeatmapChartConfigSchema),
    ).or(ClickStackSearchChartConfigSchema),
  ).or(ClickStackEventPatternsChartConfigSchema),
).or(ClickStackMarkdownChartConfigSchema)

export type ClickStackTileConfig = typeof ClickStackTileConfigSchema.infer

export const ClickStackDashboardContainerTabSchema = type({
  id: type('string').describe('Unique identifier for the tab within its container.'),
  title: type('string').describe('Display title for the tab.'),
})

export type ClickStackDashboardContainerTab = typeof ClickStackDashboardContainerTabSchema.infer

export const ClickStackDashboardContainerSchema = type({
  id: type('string').describe('Unique identifier for the container within the dashboard.'),
  title: type('string').describe('Display title for the container.'),
  collapsed: type('boolean').describe(
    'Persisted default collapse state. Per-viewer state lives in the URL.',
  ),
  'collapsible?': type('boolean').describe('Whether the user can collapse the group.'),
  'bordered?': type('boolean').describe('Whether to show a visual border around the group.'),
  'tabs?': type(ClickStackDashboardContainerTabSchema)
    .array()
    .describe(
      'Optional tabs. 2+ entries renders a tab bar; 0-1 entries renders a plain group header. Tiles join a tab via tabId.',
    ),
})

export type ClickStackDashboardContainer = typeof ClickStackDashboardContainerSchema.infer

export const ClickStackTileOutputSchema = type({
  name: type('string').describe('Display name for the tile'),
  x: type('number.integer').describe('Horizontal position in the grid (0-based)'),
  y: type('number.integer').describe('Vertical position in the grid (0-based)'),
  w: type('number.integer').describe('Width in grid units'),
  h: type('number.integer').describe('Height in grid units'),
  'config?': ClickStackTileConfigSchema,
  'containerId?': type('string').describe(
    'References a DashboardContainer by id. Tiles without containerId render in the default ungrouped area.',
  ),
  'tabId?': type('string').describe(
    "References a tab inside the tile's container by id. Requires containerId to be set, and the container to declare a matching tab.",
  ),
  'description?': type('string').describe(
    'Short explanation of the tile, shown as a tooltip next to its name.',
  ),
  id: type('string').describe('Unique tile ID assigned by the server.'),
})

export type ClickStackTileOutput = typeof ClickStackTileOutputSchema.infer

export const ClickStackTileInputSchema = type({
  name: type('string').describe('Display name for the tile'),
  x: type('number.integer').describe('Horizontal position in the grid (0-based)'),
  y: type('number.integer').describe('Vertical position in the grid (0-based)'),
  w: type('number.integer').describe('Width in grid units'),
  h: type('number.integer').describe('Height in grid units'),
  'config?': ClickStackTileConfigSchema,
  'containerId?': type('string').describe(
    'References a DashboardContainer by id. Tiles without containerId render in the default ungrouped area.',
  ),
  'tabId?': type('string').describe(
    "References a tab inside the tile's container by id. Requires containerId to be set, and the container to declare a matching tab.",
  ),
  'description?': type('string').describe(
    'Short explanation of the tile, shown as a tooltip next to its name.',
  ),
  'id?': type('string').describe('Optional tile ID. Omit to generate a new ID.'),
  'asRatio?': type('boolean').describe(
    'Display two series as a ratio (series[0] / series[1]). Only applicable when providing "series". Deprecated in favor of "config.asRatio".',
  ),
  'series?': type(ClickStackDashboardChartSeriesSchema)
    .array()
    .describe(
      'Data series to display in this tile (all must be the same type). Deprecated; use "config" instead.',
    ),
})

export type ClickStackTileInput = typeof ClickStackTileInputSchema.infer

export const ClickStackQueryExpressionFilterInputSchema = type({
  type: type("'QUERY_EXPRESSION'").describe(
    'Filter type discriminator. Must be "QUERY_EXPRESSION".',
  ),
  name: type('string').describe('Display name for the dashboard filter key'),
  expression: type('string').describe(
    'SQL expression used when querying values for this filter, and when applying this dashboard filter to tiles.',
  ),
  sourceId: type('string').describe(
    'Source ID this dashboard filter key applies to, or `$name` of a DATA_SOURCE filter on the dashboard',
  ),
  'sourceMetricType?': type(
    "'sum' | 'gauge' | 'histogram' | 'summary' | 'exponential histogram'",
  ).describe('Metric type when source is metrics'),
  'where?': type('string').describe(
    'Optional WHERE condition to scope which rows this filter key reads values from',
  ),
  'whereLanguage?': type("'sql' | 'lucene'").describe('Language of the where condition'),
  'appliesToSourceIds?': type('string[]').describe(
    'Optional list of source IDs this filter applies to. Omit or provide an empty array to apply the filter to ALL tiles regardless of source. A non-empty array restricts the filter to only tiles whose source ID is in the list; tiles using other sources are not affected by the selected filter value(s). Scopes the broadcast condition only, so a non-empty array is rejected when isBroadcastEnabled is false, and is omitted from responses for such a filter.',
  ),
  'isBroadcastEnabled?': type('boolean').describe(
    'Whether the selected value is applied as a filter condition on every builder tile this filter applies to (see appliesToSourceIds), and every raw sql tile using the $__filters macro. Omitting the field means enabled.',
  ),
  'isVariableEnabled?': type('boolean').describe(
    'Whether the selected value is exposed to tile queries as a dashboard variable named by variableName. Tiles may reference it as `$variableName` or using the (preferred) `$__filter($<variableName>)` and `$__conditionalAll(<condition>, $<variableName>)` macros.',
  ),
  'variableName?': type('string').describe(
    "Token tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed, so a variable-enabled filter whose name derives nothing usable must send this field explicitly. Variable names must be unique across a dashboard's variable-enabled filters. Names the variable only, so the field is rejected when isVariableEnabled is not true, and is omitted from responses for such a filter.",
  ),
  'minSelections?': type('0 | 1').describe(
    'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
  ),
  'isGlobalRequirement?': type('boolean').describe(
    "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
  ),
  'maxSelections?': type('1').describe(
    'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
  ),
})

export type ClickStackQueryExpressionFilterInput =
  typeof ClickStackQueryExpressionFilterInputSchema.infer

export const ClickStackStaticListFilterInputSchema = type({
  type: type("'STATIC_LIST'").describe('Discriminator. Must be "STATIC_LIST".'),
  name: type('string').describe('Display name for the dashboard filter key'),
  options: type('string[]').describe(
    "The values this filter's dropdown offers. Must be non-empty and free of duplicates.",
  ),
  'isBroadcastEnabled?': type('boolean').describe(
    'Must be false — there is no expression to broadcast. Omit it and it is false. Allowed values: false.',
  ),
  'isVariableEnabled?': type('boolean').describe(
    "Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`, or with the `$__filter(<expression>, $<variableName>)` and `$__conditionalAll(<condition>, $<variableName>)` macros. The one-argument `$__filter($<variableName>)` form renders the filter's own expression, which this kind of filter does not have, so it reports that the expression must be passed explicitly. Allowed values: true.",
  ),
  'variableName?': type('string').describe(
    "Token tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed, so a variable-enabled filter whose name derives nothing usable must send this field explicitly. Variable names must be unique across a dashboard's variable-enabled filters. Names the variable only, so the field is rejected when isVariableEnabled is not true, and is omitted from responses for such a filter.",
  ),
  'minSelections?': type('0 | 1').describe(
    'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
  ),
  'isGlobalRequirement?': type('boolean').describe(
    "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
  ),
  'maxSelections?': type('1').describe(
    'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
  ),
})

export type ClickStackStaticListFilterInput = typeof ClickStackStaticListFilterInputSchema.infer

export const ClickStackPrometheusLabelFilterInputSchema = type({
  type: type("'PROMETHEUS_LABEL'").describe('Discriminator. Must be "PROMETHEUS_LABEL".'),
  name: type('string').describe('Display name for the dashboard filter'),
  sourceId: type('string').describe('Id of the PromQL source the label values are read from.'),
  label: type('string').describe(
    'Label whose values populate the dropdown. Use "__name__" to list metric names.',
  ),
  'match?': type('string').describe(
    'Optional Prometheus series selector narrowing which series the label values are read from.',
  ),
  'isBroadcastEnabled?': type('boolean').describe(
    'Must be false or omitted. Allowed values: false.',
  ),
  'isVariableEnabled?': type('boolean').describe(
    'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
  ),
  'variableName?': type('string').describe(
    "Token that tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Variable names must be unique across a dashboard's variable-enabled filters.",
  ),
  'minSelections?': type('0 | 1').describe(
    'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
  ),
  'isGlobalRequirement?': type('boolean').describe(
    "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
  ),
  'maxSelections?': type('1').describe(
    'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
  ),
})

export type ClickStackPrometheusLabelFilterInput =
  typeof ClickStackPrometheusLabelFilterInputSchema.infer

export const ClickStackSourceFilterInputSchema = type({
  type: type("'SOURCE_FILTER'").describe('Discriminator. Must be "SOURCE_FILTER".'),
  name: type('string').describe('Display name for the dashboard filter'),
  sourceId: type('string').describe(
    'Id of the source whose filterSettings declares this column. Read filterSettings from GET /api/v2/sources to see which columns a source declares.',
  ),
  expression: type('string').describe(
    "Column this filter selects values for. Must match one of the source's filterSettings.columns[].name values, and is the expression the selection is broadcast on.",
  ),
  'appliesToSourceIds?': type('string[]').describe(
    'Optional list of source IDs this filter broadcasts to. Omit or provide an empty array to apply the selection to ALL tiles regardless of source; a non-empty array restricts it to tiles whose source ID is in the list.',
  ),
  'isBroadcastEnabled?': type('boolean').describe(
    'Must be true if provided, and is true when omitted — a source filter should always broadcast to at least its own source. Allowed values: true.',
  ),
  'isVariableEnabled?': type('boolean').describe(
    'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
  ),
  variableName: type('string').describe(
    "Token that tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Variable names must be unique across a dashboard's variable-enabled filters.",
  ),
  'minSelections?': type('0 | 1').describe(
    'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
  ),
  'isGlobalRequirement?': type('boolean').describe(
    "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
  ),
  'maxSelections?': type('1').describe(
    'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
  ),
})

export type ClickStackSourceFilterInput = typeof ClickStackSourceFilterInputSchema.infer

export const ClickStackDataSourceFilterInputSchema = type({
  type: type("'DATA_SOURCE'").describe('Filter type discriminator. Must be "DATA_SOURCE".'),
  name: type('string').describe("Display name of the variable's dropdown"),
  'variableName?': type('string').describe(
    'Token tiles and filters reference the selected source by, as `$variableName`.',
  ),
  'isGlobalRequirement?': type('boolean').describe(
    'Blocks every tile on the dashboard until a value is selected. False (the default) blocks only the tiles that reference the variable.',
  ),
  'minSelections?': type('1').describe(
    'Must be 1 if provided. The variable always requires a selection.',
  ),
  'maxSelections?': type('1').describe(
    'Must be 1 if provided. The variable is always single-select.',
  ),
  'isBroadcastEnabled?': type('boolean').describe(
    'Must be false or omitted. Allowed values: false.',
  ),
  'isVariableEnabled?': type('boolean').describe(
    'Must be true if provided, and is true when omitted. Allowed values: true.',
  ),
  allowedSourceKinds: type('string[]').describe(
    'Kinds of sources offered. A field can reference the variable if it accepts at least one listed kind. A tile whose selected source is a kind it cannot use shows an error instead of running.',
  ),
  'connectionId?': type('string').describe(
    'Optional connection the offered sources are limited to: a connection ID, or `$name` of a CONNECTION filter on the dashboard.',
  ),
})

export type ClickStackDataSourceFilterInput = typeof ClickStackDataSourceFilterInputSchema.infer

export const ClickStackConnectionFilterInputSchema = type({
  type: type("'CONNECTION'").describe('Filter type discriminator. Must be "CONNECTION".'),
  name: type('string').describe("Display name of the variable's dropdown"),
  'variableName?': type('string').describe(
    'Token raw SQL tiles reference the selected connection by, as `$variableName`.',
  ),
  'isGlobalRequirement?': type('boolean').describe(
    'Blocks every tile on the dashboard until a value is selected. False (the default) blocks only the tiles that reference the variable.',
  ),
  'minSelections?': type('1').describe(
    'Must be 1 if provided. The variable always requires a selection.',
  ),
  'maxSelections?': type('1').describe(
    'Must be 1 if provided. The variable is always single-select.',
  ),
  'isBroadcastEnabled?': type('boolean').describe(
    'Must be false or omitted. Allowed values: false.',
  ),
  'isVariableEnabled?': type('boolean').describe(
    'Must be true if provided, and is true when omitted. Allowed values: true.',
  ),
})

export type ClickStackConnectionFilterInput = typeof ClickStackConnectionFilterInputSchema.infer

export const ClickStackSqlQueryFilterInputSchema = type({
  type: type("'SQL_QUERY'").describe('Discriminator. Must be "SQL_QUERY".'),
  name: type('string').describe('Display name for the dashboard filter'),
  connectionId: type('string').describe(
    'ClickHouse connection the query runs on: a connection ID, or `$name` of a CONNECTION filter on the dashboard.',
  ),
  'sourceId?': type('string').describe(
    'Optional Log, Trace, Session, or Metric source on the same connection, or `$name` of a DATA_SOURCE filter on this dashboard. Lets `sqlTemplate` use `$__sourceTable` and `$__filters`.',
  ),
  sqlTemplate: type('string').describe(
    "Query whose first column populates the dropdown. May use the time macros and other filters' variables. `$__sourceTable` and `$__filters` need a `sourceId`; `$__filters` expands to the dashboard's broadcast filter selections for that source.",
  ),
  'isBroadcastEnabled?': type('boolean').describe(
    'Must be false or omitted. Allowed values: false.',
  ),
  'isVariableEnabled?': type('boolean').describe(
    'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
  ),
  'variableName?': type('string').describe(
    "Token that tiles reference this filter's selected value by, as `$variableName`. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Must be unique across a dashboard's variable-enabled filters.",
  ),
  'minSelections?': type('0 | 1').describe('Set to 1 to make the filter required.'),
  'isGlobalRequirement?': type('boolean').describe(
    "Widens a required filter's block to every tile on the dashboard. Ignored unless minSelections is 1.",
  ),
  'maxSelections?': type('1').describe('Set to 1 to make the filter single-select.'),
})

export type ClickStackSqlQueryFilterInput = typeof ClickStackSqlQueryFilterInputSchema.infer

export const ClickStackAdhocFilterInputSchema = type({
  type: type("'ADHOC'").describe('Discriminator. Must be "ADHOC".'),
  name: type('string').describe('Display name for the dashboard filter'),
  sourceType: type('string').describe(
    "The kind of sources the filter reads keys from and applies to: Log, Trace, or Session sources for sql, PromQL sources for promql. Allowed values: 'sql', 'promql'.",
  ),
  sources: type('string[]').describe(
    'IDs of the sources whose keys and values the filter suggests, all of sourceType, or `$name` of data source variables.',
  ),
  'where?': type('string').describe(
    "Optional condition narrowing the rows keys and values are suggested from. Never applied to tiles. May reference the dashboard's variables. sql filters only: rejected when sourceType is promql.",
  ),
  'whereLanguage?': type('string').describe(
    "Language of the where condition. Rejected when sourceType is promql. Allowed values: 'sql', 'lucene'.",
  ),
  'appliesToSourceIds?': type('string[]').describe(
    "IDs of the sources whose tiles the conditions apply to, all of sourceType, or `$name` of data source variables. Omit or send an empty array to apply to the tiles of the filter's sources.",
  ),
  'isBroadcastEnabled?': type('boolean').describe('Must be true or omitted. Allowed values: true.'),
  'isVariableEnabled?': type('boolean').describe('Must be true or omitted. Allowed values: true.'),
  'variableName?': type('string').describe(
    "Unique name the filter's conditions are saved under, in savedFilterValues and the dashboard URL. Tiles can't reference it as a variable. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Must be unique across a dashboard's variable-enabled filters.",
  ),
})

export type ClickStackAdhocFilterInput = typeof ClickStackAdhocFilterInputSchema.infer

export const ClickStackFilterInputSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(ClickStackQueryExpressionFilterInputSchema).or(
              ClickStackStaticListFilterInputSchema,
            ),
          ).or(ClickStackPrometheusLabelFilterInputSchema),
        ).or(ClickStackSourceFilterInputSchema),
      ).or(ClickStackDataSourceFilterInputSchema),
    ).or(ClickStackConnectionFilterInputSchema),
  ).or(ClickStackSqlQueryFilterInputSchema),
).or(ClickStackAdhocFilterInputSchema)

export type ClickStackFilterInput = typeof ClickStackFilterInputSchema.infer

export const ClickStackQueryExpressionFilterSchema = type(
  ClickStackQueryExpressionFilterInputSchema,
).and(type({ id: type('string').describe('Unique dashboard filter key ID') }))

export type ClickStackQueryExpressionFilter = typeof ClickStackQueryExpressionFilterSchema.infer

export const ClickStackStaticListFilterSchema = type(ClickStackStaticListFilterInputSchema).and(
  type({ id: type('string').describe('Unique dashboard filter key ID') }),
)

export type ClickStackStaticListFilter = typeof ClickStackStaticListFilterSchema.infer

export const ClickStackPrometheusLabelFilterSchema = type(
  ClickStackPrometheusLabelFilterInputSchema,
).and(type({ id: type('string').describe('Unique dashboard filter key ID') }))

export type ClickStackPrometheusLabelFilter = typeof ClickStackPrometheusLabelFilterSchema.infer

export const ClickStackSourceFilterSchema = type(ClickStackSourceFilterInputSchema).and(
  type({ id: type('string').describe('Unique dashboard filter key ID') }),
)

export type ClickStackSourceFilter = typeof ClickStackSourceFilterSchema.infer

export const ClickStackDataSourceFilterSchema = type(ClickStackDataSourceFilterInputSchema).and(
  type({ id: type('string').describe('Unique dashboard filter key ID') }),
)

export type ClickStackDataSourceFilter = typeof ClickStackDataSourceFilterSchema.infer

export const ClickStackConnectionFilterSchema = type(ClickStackConnectionFilterInputSchema).and(
  type({ id: type('string').describe('Unique dashboard filter key ID') }),
)

export type ClickStackConnectionFilter = typeof ClickStackConnectionFilterSchema.infer

export const ClickStackSqlQueryFilterSchema = type(ClickStackSqlQueryFilterInputSchema).and(
  type({ id: type('string').describe('Unique dashboard filter key ID') }),
)

export type ClickStackSqlQueryFilter = typeof ClickStackSqlQueryFilterSchema.infer

export const ClickStackAdhocFilterSchema = type(ClickStackAdhocFilterInputSchema).and(
  type({ id: type('string').describe('Unique dashboard filter key ID') }),
)

export type ClickStackAdhocFilter = typeof ClickStackAdhocFilterSchema.infer

export const ClickStackFilterSchema = type(
  type(
    type(
      type(
        type(
          type(type(ClickStackQueryExpressionFilterSchema).or(ClickStackStaticListFilterSchema)).or(
            ClickStackPrometheusLabelFilterSchema,
          ),
        ).or(ClickStackSourceFilterSchema),
      ).or(ClickStackDataSourceFilterSchema),
    ).or(ClickStackConnectionFilterSchema),
  ).or(ClickStackSqlQueryFilterSchema),
).or(ClickStackAdhocFilterSchema)

export type ClickStackFilter = typeof ClickStackFilterSchema.infer

export const ClickStackCreateDashboardRequestSchema = type({
  name: type('string').describe('Dashboard name.'),
  tiles: type(ClickStackTileInputSchema)
    .array()
    .describe('List of tiles/charts to include in the dashboard.'),
  'tags?': type('string[]').describe('Tags for organizing and filtering dashboards.'),
  'filters?': type(ClickStackFilterInputSchema)
    .array()
    .describe(
      'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
    ),
  'savedQuery?': type('string | null').describe(
    'Optional default dashboard query to persist on the dashboard.',
  ),
  'savedQueryLanguage?': type("'sql' | 'lucene' | null").describe(
    'Query language used by savedQuery.',
  ),
  'savedFilterValues?': type(ClickStackSavedFilterValueSchema)
    .array()
    .describe('Optional default dashboard filter values to persist on the dashboard.'),
  'containers?': type(ClickStackDashboardContainerSchema)
    .array()
    .describe(
      'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
    ),
})

export type ClickStackCreateDashboardRequest = typeof ClickStackCreateDashboardRequestSchema.infer

export const ClickStackValidateDashboardErrorSchema = type({
  path: type('string').describe('Dot-separated field path, or empty string for top-level errors.'),
  message: type('string').describe('Human-readable error description.'),
})

export type ClickStackValidateDashboardError = typeof ClickStackValidateDashboardErrorSchema.infer

export const ClickStackValidateDashboardResponseNormalizedSchema = type({})

export type ClickStackValidateDashboardResponseNormalized =
  typeof ClickStackValidateDashboardResponseNormalizedSchema.infer

export const ClickStackValidateDashboardResponseSchema = type({
  valid: type('boolean').describe('True when the body passes all validation rules.'),
  errors: type(ClickStackValidateDashboardErrorSchema)
    .array()
    .describe('Validation errors. Empty when valid is true.'),
  normalized: type(ClickStackValidateDashboardResponseNormalizedSchema).or('null'),
})

export type ClickStackValidateDashboardResponse =
  typeof ClickStackValidateDashboardResponseSchema.infer

export const ClickStackUpdateDashboardRequestSchema = type({
  name: type('string').describe('Dashboard name.'),
  tiles: type(ClickStackTileInputSchema)
    .array()
    .describe(
      'Full list of tiles for the dashboard. Existing tiles are matched by ID; tiles with an ID that does not match an existing tile will be assigned a new generated ID.',
    ),
  'tags?': type('string[]').describe('Tags for organizing and filtering dashboards.'),
  'filters?': type(ClickStackFilterSchema)
    .array()
    .describe(
      'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
    ),
  'savedQuery?': type('string | null').describe(
    'Optional default dashboard query to persist on the dashboard.',
  ),
  'savedQueryLanguage?': type("'sql' | 'lucene' | null").describe(
    'Query language used by savedQuery.',
  ),
  'savedFilterValues?': type(ClickStackSavedFilterValueSchema)
    .array()
    .describe('Optional default dashboard filter values to persist on the dashboard.'),
  'containers?': type(ClickStackDashboardContainerSchema)
    .array()
    .describe(
      'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
    ),
})

export type ClickStackUpdateDashboardRequest = typeof ClickStackUpdateDashboardRequestSchema.infer

export const ClickStackDashboardResponseSchema = type({
  'id?': type('string').describe('Dashboard ID'),
  'name?': type('string').describe('Dashboard name'),
  'tiles?': type(ClickStackTileOutputSchema)
    .array()
    .describe('List of tiles/charts in the dashboard'),
  'tags?': type('string[]').describe('Tags for organizing and filtering dashboards'),
  'filters?': type(ClickStackFilterSchema)
    .array()
    .describe(
      'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
    ),
  'savedQuery?': type('string | null').describe(
    'Optional default dashboard query restored when loading the dashboard.',
  ),
  'savedQueryLanguage?': type("'sql' | 'lucene' | null").describe(
    'Query language used by savedQuery.',
  ),
  'savedFilterValues?': type(ClickStackSavedFilterValueSchema)
    .array()
    .describe('Optional default dashboard filter values restored when loading the dashboard.'),
  'containers?': type(ClickStackDashboardContainerSchema)
    .array()
    .describe(
      'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
    ),
})

export type ClickStackDashboardResponse = typeof ClickStackDashboardResponseSchema.infer

export const ClickStackMongoDBCASLPermissionConditionsSchema = type({}).narrow((data) =>
  Object.values(data).every((value) =>
    type('string')
      .or(type({ $regex: 'string', '$options?': 'string' }))
      .allows(value),
  ),
)

export type ClickStackMongoDBCASLPermissionConditions =
  typeof ClickStackMongoDBCASLPermissionConditionsSchema.infer

export const ClickStackMongoDBCASLPermissionSchema = type({
  action: type("'create' | 'read' | 'update' | 'delete' | 'manage'").describe(
    'The action this permission grants or denies.',
  ),
  subject: type(
    "'Alert' | 'Connection' | 'Dashboard' | 'SavedSearch' | 'Source' | 'Team' | 'User' | 'Webhook' | 'Role' | 'Notebook' | 'SchemaMigration' | 'App' | 'all'",
  ).describe('The resource the action applies to.'),
  'fields?': type('string[]').describe(
    'Optional CASL field restriction limiting the rule to specific fields.',
  ),
  'inverted?': type('boolean').describe(
    'When true, the rule denies rather than grants the action.',
  ),
  integration: type("'mongodb'").describe(
    'Scopes the permission to the application (MongoDB) data plane.',
  ),
  'conditions?': ClickStackMongoDBCASLPermissionConditionsSchema,
})

export type ClickStackMongoDBCASLPermission = typeof ClickStackMongoDBCASLPermissionSchema.infer

export const ClickStackClickHouseCASLPermissionConditionsFromSchema = type({
  databaseName: type('string').describe(''),
  tableName: type('string').describe(''),
})

export type ClickStackClickHouseCASLPermissionConditionsFrom =
  typeof ClickStackClickHouseCASLPermissionConditionsFromSchema.infer

export const ClickStackClickHouseCASLPermissionConditionsSchema = type({
  connection: type('string').describe('ID of the connection the row policy applies to.'),
  from: ClickStackClickHouseCASLPermissionConditionsFromSchema,
  where: type('string').describe('The row-policy predicate, expressed in `whereLanguage`.'),
  whereLanguage: type("'sql' | 'lucene'").describe(''),
})

export type ClickStackClickHouseCASLPermissionConditions =
  typeof ClickStackClickHouseCASLPermissionConditionsSchema.infer

export const ClickStackClickHouseCASLPermissionSchema = type({
  action: type("'create' | 'read' | 'update' | 'delete' | 'manage'").describe(
    'The action this permission grants or denies.',
  ),
  subject: type(
    "'Alert' | 'Connection' | 'Dashboard' | 'SavedSearch' | 'Source' | 'Team' | 'User' | 'Webhook' | 'Role' | 'Notebook' | 'SchemaMigration' | 'App' | 'all'",
  ).describe('The resource the action applies to.'),
  'fields?': type('string[]').describe(
    'Optional CASL field restriction limiting the rule to specific fields.',
  ),
  'inverted?': type('boolean').describe(
    'When true, the rule denies rather than grants the action.',
  ),
  integration: type("'clickhouse'").describe(
    'Scopes the permission to the ClickHouse data plane (row-level access).',
  ),
  'conditions?': ClickStackClickHouseCASLPermissionConditionsSchema,
})

export type ClickStackClickHouseCASLPermission =
  typeof ClickStackClickHouseCASLPermissionSchema.infer

export const ClickStackCASLPermissionSchema = type(ClickStackMongoDBCASLPermissionSchema).or(
  ClickStackClickHouseCASLPermissionSchema,
)

export type ClickStackCASLPermission = typeof ClickStackCASLPermissionSchema.infer

export const ClickStackRoleSchema = type({
  id: type('string').describe('Role ID.'),
  name: type('string').describe('Role name.'),
  'description?': type('string').describe('Human-readable role description.'),
  permissions: type(ClickStackCASLPermissionSchema)
    .array()
    .describe('The CASL permissions granted by this role.'),
  isPredefined: type('boolean').describe('Whether this is an immutable predefined/system role.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp.'),
})

export type ClickStackRole = typeof ClickStackRoleSchema.infer

export const ClickStackCreateRoleRequestSchema = type({
  name: type('string').describe(
    'Role name. Must be unique within the team and not collide with a predefined role.',
  ),
  'description?': type('string').describe('Human-readable role description.'),
  permissions: type(ClickStackCASLPermissionSchema)
    .array()
    .describe('The CASL permissions to grant to the role.'),
})

export type ClickStackCreateRoleRequest = typeof ClickStackCreateRoleRequestSchema.infer

export const ClickStackUpdateRoleRequestSchema = type({
  'name?': type('string').describe('New role name. Omit to leave the name unchanged.'),
  'description?': type('string').describe('New role description.'),
  permissions: type(ClickStackCASLPermissionSchema)
    .array()
    .describe('The replacement set of CASL permissions for the role.'),
})

export type ClickStackUpdateRoleRequest = typeof ClickStackUpdateRoleRequestSchema.infer

export const ClickStackSavedSearchFilterSchema = type({
  'type?': type("'sql'").describe(
    'Always `sql`. Only SQL predicate filters render in the sidebar.',
  ),
  condition: type('string').describe(
    'SQL predicate applied to the search, in `<column> IN (...)` form.',
  ),
})

export type ClickStackSavedSearchFilter = typeof ClickStackSavedSearchFilterSchema.infer

export const ClickStackSavedSearchSchema = type({
  id: type('string').describe('Unique saved search ID. Server-generated.'),
  name: type('string').describe('Display name for the saved search.'),
  sourceId: type('string').describe('ID of the source this saved search queries.'),
  'select?': type('string').describe(
    'Comma-separated list of column expressions to display. Empty uses the source default.',
  ),
  'where?': type('string').describe(
    'Row filter expression. The language is controlled by whereLanguage.',
  ),
  'whereLanguage?': type("'lucene' | 'sql'").describe('Language used for the where filter.'),
  'orderBy?': type('string').describe('ORDER BY expression. Empty uses the source default.'),
  'tags?': type('string[]').describe('Tags used to organize saved searches.'),
  'filters?': type(ClickStackSavedSearchFilterSchema)
    .array()
    .describe('Structured pinned filters applied to the search.'),
  'teamId?': type('string').describe('ID of the team that owns the saved search.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp.'),
})

export type ClickStackSavedSearch = typeof ClickStackSavedSearchSchema.infer

export const ClickStackSavedSearchInputSchema = type({
  name: type('string').describe('Display name for the saved search.'),
  sourceId: type('string').describe('ID of the source to query. Must belong to the team.'),
  'select?': type('string').describe(
    'Comma-separated list of column expressions to display. Empty uses the source default.',
  ),
  'where?': type('string').describe(
    'Row filter expression. The language is controlled by whereLanguage.',
  ),
  'whereLanguage?': type("'lucene' | 'sql'").describe('Language used for the where filter.'),
  'orderBy?': type('string').describe('ORDER BY expression. Empty uses the source default.'),
  'tags?': type('string[]').describe('Tags used to organize saved searches.'),
  'filters?': type(ClickStackSavedSearchFilterSchema)
    .array()
    .describe('Structured pinned filters applied to the search.'),
})

export type ClickStackSavedSearchInput = typeof ClickStackSavedSearchInputSchema.infer

export const ClickStackQuerySettingSchema = type({
  setting: type('string').describe('ClickHouse setting name'),
  value: type('string').describe('Setting value'),
})

export type ClickStackQuerySetting = typeof ClickStackQuerySettingSchema.infer

export const ClickStackFilterSettingsColumnSchema = type({
  name: type('string').describe(
    "Column of the source's table that selected filter values are matched against. Also the key the selection is persisted under in links, saved searches, and dashboards.",
  ),
  label: type('string').describe('Display label for the column'),
  'valueExpression?': type('string | null').describe(
    'Optional SQL expression, evaluated against the filter-values table, that produces the available filter options. Use it when the options live in a differently-named column, or must be transformed to match the values stored in the source table. Defaults to reading `name` as a plain column when omitted.',
  ),
  'allowAll?': type('boolean').describe(
    'Whether to offer an "All" option that expands to every available value at query time. Best suited to low-cardinality columns. Defaults to false.',
  ),
})

export type ClickStackFilterSettingsColumn = typeof ClickStackFilterSettingsColumnSchema.infer

export const ClickStackSourceFilterSettingsSchema = type({
  databaseName: type('string').describe('ClickHouse database name'),
  tableName: type('string').describe('ClickHouse table name'),
  columns: type(ClickStackFilterSettingsColumnSchema)
    .array()
    .describe('Columns to expose as filters (max 10)'),
})

export type ClickStackSourceFilterSettings = typeof ClickStackSourceFilterSettingsSchema.infer

export const ClickStackSourceFromSchema = type({
  databaseName: type('string').describe('ClickHouse database name'),
  tableName: type('string').describe('ClickHouse table name'),
})

export type ClickStackSourceFrom = typeof ClickStackSourceFromSchema.infer

export const ClickStackMetricSourceFromSchema = type({
  databaseName: type('string').describe('ClickHouse database name'),
  'tableName?': type('string | null').describe('ClickHouse table name'),
})

export type ClickStackMetricSourceFrom = typeof ClickStackMetricSourceFromSchema.infer

export const ClickStackMetricTablesSchema = type({
  'gauge?': type('string').describe('Table containing gauge metrics data'),
  'histogram?': type('string').describe('Table containing histogram metrics data'),
  'sum?': type('string').describe('Table containing sum metrics data'),
  'summary?': type('string').describe(
    'Table containing summary metrics data. Note - not yet fully supported by HyperDX',
  ),
  'exponential histogram?': type('string').describe(
    'Table containing exponential histogram metrics data. Note - not yet fully supported by HyperDX',
  ),
})

export type ClickStackMetricTables = typeof ClickStackMetricTablesSchema.infer

export const ClickStackHighlightedAttributeExpressionSchema = type({
  sqlExpression: type('string').describe('SQL expression for the attribute'),
  'luceneExpression?': type('string | null').describe(
    'An optional, Lucene version of the sqlExpression expression. If provided, it is used when searching for this attribute value.',
  ),
  'alias?': type('string | null').describe('Optional alias for the attribute'),
})

export type ClickStackHighlightedAttributeExpression =
  typeof ClickStackHighlightedAttributeExpressionSchema.infer

export const ClickStackAggregatedColumnSchema = type({
  'sourceColumn?': type('string | null').describe('Source column name'),
  aggFn: type('string').describe('Aggregation function (e.g., count, sum, avg)'),
  mvColumn: type('string').describe('Materialized view column name'),
})

export type ClickStackAggregatedColumn = typeof ClickStackAggregatedColumnSchema.infer

export const ClickStackMaterializedViewSchema = type({
  databaseName: type('string').describe('Database name for the materialized view'),
  tableName: type('string').describe('Table name for the materialized view'),
  dimensionColumns: type('string').describe(
    'Columns which are not pre-aggregated in the materialized view and can be used for filtering and grouping.',
  ),
  minGranularity: type('string').describe(
    'The granularity of the timestamp column: a positive integer followed by a unit (s, m, h, d). Common values: 1s, 15s, 30s, 1m, 5m, 15m, 30m, 1h, 2h, 6h, 12h, 1d, 2d, 7d, 30d.',
  ),
  'minDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      '(Optional) The earliest date and time for which the materialized view contains data. If not provided, then HyperDX will assume that the materialized view contains data for all dates for which the source table contains data.',
    ),
  timestampColumn: type('string').describe('Timestamp column name'),
  aggregatedColumns: type(ClickStackAggregatedColumnSchema)
    .array()
    .describe('Columns which are pre-aggregated by the materialized view'),
})

export type ClickStackMaterializedView = typeof ClickStackMaterializedViewSchema.infer

export const ClickStackLogSourceMetadataMaterializedViewsSchema = type({
  'keyRollupTable?': type('string').describe(
    'ClickHouse table name for the key rollup (field discovery).',
  ),
  'kvRollupTable?': type('string').describe(
    'ClickHouse table name for the key-value rollup (value autocomplete).',
  ),
  'granularity?': type('string').describe('The time granularity of the rollup tables.'),
})

export type ClickStackLogSourceMetadataMaterializedViews =
  typeof ClickStackLogSourceMetadataMaterializedViewsSchema.infer

export const ClickStackLogSourceSchema = type({
  'id?': type('string').describe(
    'Unique source ID. Server-generated; ignored if sent in create/update requests.',
  ),
  name: type('string').describe('Display name for the source.'),
  'section?': type('string').describe(
    'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
  ),
  'disabled?': type('boolean | null').describe(
    'When true, the source is hidden from source selectors in the UI. Defaults to false.',
  ),
  kind: type("'log'").describe('Source kind discriminator. Must be "log" for log sources.'),
  connection: type('string').describe('ID of the ClickHouse connection used by this source.'),
  from: ClickStackSourceFromSchema,
  'querySettings?': type(ClickStackQuerySettingSchema)
    .array()
    .describe('Optional ClickHouse query settings applied when querying this source.'),
  'filterSettings?': type(ClickStackSourceFilterSettingsSchema).or('null'),
  defaultTableSelectExpression: type('string').describe(
    'Default columns selected in search results (this can be customized per search later)',
  ),
  timestampValueExpression: type('string').describe(
    "DateTime column or expression that is part of your table's primary key.",
  ),
  'serviceNameExpression?': type('string | null').describe(
    'Expression to extract the service name from log rows.',
  ),
  'serviceVersionExpression?': type('string | null').describe(
    "Expression identifying the running release of a service. Defaults to the OpenTelemetry service.version resource attribute when unset. Where services carry the release on different attributes, fall back across them with coalesce(nullIf(a, ''), nullIf(b, '')).",
  ),
  'severityTextExpression?': type('string | null').describe(
    'Expression to extract the severity/log level text.',
  ),
  'severityNumberExpression?': type('string | null').describe(
    'Expression for the numeric OpenTelemetry SeverityNumber (1-24).',
  ),
  'bodyExpression?': type('string | null').describe('Expression to extract the log message body.'),
  'eventNameExpression?': type('string | null').describe(
    'Expression for the OpenTelemetry log EventName.',
  ),
  'eventAttributesExpression?': type('string | null').describe(
    'Expression to extract event-level attributes.',
  ),
  'resourceAttributesExpression?': type('string | null').describe(
    'Expression to extract resource-level attributes.',
  ),
  'displayedTimestampValueExpression?': type('string | null').describe(
    'This DateTime column is used to display and order search results.',
  ),
  'orderByExpression?': type('string').describe(
    'Custom ORDER BY expression that overrides the default ordering. Leave empty to use the auto-detected default.',
  ),
  'metricSourceId?': type('string | null').describe(
    'HyperDX Source for metrics associated with logs. Optional',
  ),
  'traceSourceId?': type('string | null').describe(
    'HyperDX Source for traces associated with logs. Optional',
  ),
  'traceIdExpression?': type('string | null').describe(
    'Expression to extract the trace ID for correlating logs with traces.',
  ),
  'spanIdExpression?': type('string | null').describe(
    'Expression to extract the span ID for correlating logs with traces.',
  ),
  'implicitColumnExpression?': type('string | null').describe(
    'Column used for full text search if no property is specified in a Lucene-based search. Typically the message body of a log.',
  ),
  'knownColumnsListExpression?': type('string | null').describe(
    'For Distributed table sources whose target tables have non-matching column sets. A list of columns supported across all target tables, used instead of SELECT * when fetching full row data. Leave blank to select all columns.',
  ),
  'rowKeyExpression?': type('string | null').describe(
    'Comma-separated expressions that together identify one row, e.g. the partition key, primary key, _block_number and _block_offset. When set, row details are looked up by these columns only. Leave blank to detect keys from table metadata.',
  ),
  'useTextIndexForImplicitColumn?': type("'auto' | 'enabled' | 'disabled' | null").describe(
    'Controls whether lucene rendering uses ClickHouse text indices via hasAllTokens() against the implicit column. "auto" detects a covering index at query time, "enabled" forces text index usage, "disabled" forces a LIKE/hasToken fallback.',
  ),
  'mapKeyIndexMaxParts?': type('number.integer | null').describe(
    'How many data parts are read from text indexes to discover attribute keys and filter values, chosen by mapKeyIndexPartSelection. Raise it if keys or values are missing from filters; lower it if they load slowly. Defaults to 20.',
  ),
  'mapKeyIndexPartSelection?': type('string | null').describe(
    'Which data parts, by row count, are read from text indexes to discover attribute keys and filter values. "median" (the default) balances coverage and cost, "smallest" reads the newest unmerged parts, "largest" reads the most merged data. Allowed values: \'median\', \'smallest\', \'largest\'.',
  ),
  'highlightedTraceAttributeExpressions?': type(ClickStackHighlightedAttributeExpressionSchema)
    .array()
    .describe(
      'Expressions defining trace-level attributes which are displayed in the trace view for the selected trace.',
    ),
  'highlightedRowAttributeExpressions?': type(ClickStackHighlightedAttributeExpressionSchema)
    .array()
    .describe(
      'Expressions defining row-level attributes which are displayed in the row side panel for the selected row.',
    ),
  'materializedViews?': type(ClickStackMaterializedViewSchema)
    .array()
    .describe(
      'Configure materialized views for query optimization. These pre-aggregated views can significantly improve query performance on aggregation queries.',
    ),
  'metadataMaterializedViews?': type(ClickStackLogSourceMetadataMaterializedViewsSchema).or('null'),
})

export type ClickStackLogSource = typeof ClickStackLogSourceSchema.infer

export const ClickStackTraceSourceMetadataMaterializedViewsSchema = type({
  'keyRollupTable?': type('string').describe(
    'ClickHouse table name for the key rollup (field discovery).',
  ),
  'kvRollupTable?': type('string').describe(
    'ClickHouse table name for the key-value rollup (value autocomplete).',
  ),
  'granularity?': type('string').describe('The time granularity of the rollup tables.'),
})

export type ClickStackTraceSourceMetadataMaterializedViews =
  typeof ClickStackTraceSourceMetadataMaterializedViewsSchema.infer

export const ClickStackTraceSourceSchema = type({
  'id?': type('string').describe(
    'Unique source ID. Server-generated; ignored if sent in create/update requests.',
  ),
  name: type('string').describe('Display name for the source.'),
  'section?': type('string').describe(
    'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
  ),
  'disabled?': type('boolean | null').describe(
    'When true, the source is hidden from source selectors in the UI. Defaults to false.',
  ),
  kind: type("'trace'").describe('Source kind discriminator. Must be "trace" for trace sources.'),
  connection: type('string').describe('ID of the ClickHouse connection used by this source.'),
  from: ClickStackSourceFromSchema,
  'querySettings?': type(ClickStackQuerySettingSchema)
    .array()
    .describe('Optional ClickHouse query settings applied when querying this source.'),
  'filterSettings?': type(ClickStackSourceFilterSettingsSchema).or('null'),
  defaultTableSelectExpression: type('string').describe(
    'Default columns selected in search results (this can be customized per search later)',
  ),
  timestampValueExpression: type('string').describe(
    'DateTime column or expression defines the start of the span',
  ),
  durationExpression: type('string').describe('Expression to extract span duration.'),
  durationPrecision: type('number.integer').describe(
    'Number of decimal digits in the duration value (e.g., 3 for milliseconds, 6 for microseconds, 9 for nanoseconds).',
  ),
  traceIdExpression: type('string').describe('Expression to extract the trace ID.'),
  spanIdExpression: type('string').describe('Expression to extract the span ID.'),
  parentSpanIdExpression: type('string').describe('Expression to extract the parent span ID.'),
  spanNameExpression: type('string').describe('Expression to extract the span name.'),
  spanKindExpression: type('string').describe(
    'Expression to extract the span kind (e.g., client, server, internal).',
  ),
  'logSourceId?': type('string | null').describe(
    'HyperDX Source for logs associated with traces. Optional',
  ),
  'sessionSourceId?': type('string | null').describe(
    'HyperDX Source for sessions associated with traces. Optional',
  ),
  'metricSourceId?': type('string | null').describe(
    'HyperDX Source for metrics associated with traces. Optional',
  ),
  'statusCodeExpression?': type('string | null').describe(
    'Expression to extract the span status code.',
  ),
  'statusMessageExpression?': type('string | null').describe(
    'Expression to extract the span status message.',
  ),
  'serviceNameExpression?': type('string | null').describe(
    'Expression to extract the service name from trace rows.',
  ),
  'serviceVersionExpression?': type('string | null').describe(
    "Expression identifying the running release of a service. Defaults to the OpenTelemetry service.version resource attribute when unset. Where services carry the release on different attributes, fall back across them with coalesce(nullIf(a, ''), nullIf(b, '')).",
  ),
  'sampleRateExpression?': type('string').describe(
    'Column or expression for upstream sampling weight (1/N). When set, aggregations (count, avg, sum, quantile) are corrected for sampling. Percentiles use quantileTDigestWeighted, which is an approximation. Leave empty if spans are not sampled.',
  ),
  'resourceAttributesExpression?': type('string | null').describe(
    'Expression to extract resource-level attributes.',
  ),
  'eventAttributesExpression?': type('string | null').describe(
    'Expression to extract event-level attributes.',
  ),
  'spanEventsValueExpression?': type('string | null').describe(
    'Expression to extract span events. Used to capture events associated with spans. Expected to be Nested ( Timestamp DateTime64(9), Name LowCardinality(String), Attributes Map(LowCardinality(String), String)',
  ),
  'spanLinksValueExpression?': type('string').describe(
    'Expression to extract span links. Used to capture links from a span to spans in other traces. Expected to be Nested ( TraceId String, SpanId String, TraceState String, Attributes Map(LowCardinality(String), String) )',
  ),
  'implicitColumnExpression?': type('string | null').describe(
    'Column used for full text search if no property is specified in a Lucene-based search. Typically the message body of a log.',
  ),
  'knownColumnsListExpression?': type('string | null').describe(
    'For Distributed table sources whose target tables have non-matching column sets. A list of columns supported across all target tables, used instead of SELECT * when fetching full row data. Leave blank to select all columns.',
  ),
  'rowKeyExpression?': type('string | null').describe(
    'Comma-separated expressions that together identify one row, e.g. the partition key, primary key, _block_number and _block_offset. When set, row details are looked up by these columns only. Leave blank to detect keys from table metadata.',
  ),
  'useTextIndexForImplicitColumn?': type("'auto' | 'enabled' | 'disabled' | null").describe(
    'Controls whether lucene rendering uses ClickHouse text indices via hasAllTokens() against the implicit column. "auto" detects a covering index at query time, "enabled" forces text index usage, "disabled" forces a LIKE/hasToken fallback.',
  ),
  'mapKeyIndexMaxParts?': type('number.integer | null').describe(
    'How many data parts are read from text indexes to discover attribute keys and filter values, chosen by mapKeyIndexPartSelection. Raise it if keys or values are missing from filters; lower it if they load slowly. Defaults to 20.',
  ),
  'mapKeyIndexPartSelection?': type('string | null').describe(
    'Which data parts, by row count, are read from text indexes to discover attribute keys and filter values. "median" (the default) balances coverage and cost, "smallest" reads the newest unmerged parts, "largest" reads the most merged data. Allowed values: \'median\', \'smallest\', \'largest\'.',
  ),
  'highlightedTraceAttributeExpressions?': type(ClickStackHighlightedAttributeExpressionSchema)
    .array()
    .describe(
      'Expressions defining trace-level attributes which are displayed in the trace view for the selected trace.',
    ),
  'highlightedRowAttributeExpressions?': type(ClickStackHighlightedAttributeExpressionSchema)
    .array()
    .describe(
      'Expressions defining row-level attributes which are displayed in the row side panel for the selected row',
    ),
  'displayedTimestampValueExpression?': type('string').describe(
    'This DateTime column is used to display and order search results.',
  ),
  'orderByExpression?': type('string').describe(
    'Custom ORDER BY expression that overrides the default ordering. Leave empty to use the auto-detected default.',
  ),
  'materializedViews?': type(ClickStackMaterializedViewSchema)
    .array()
    .describe(
      'Configure materialized views for query optimization. These pre-aggregated views can significantly improve query performance on aggregation queries.',
    ),
  'metadataMaterializedViews?': type(ClickStackTraceSourceMetadataMaterializedViewsSchema).or(
    'null',
  ),
})

export type ClickStackTraceSource = typeof ClickStackTraceSourceSchema.infer

export const ClickStackMetricSourceSchema = type({
  'id?': type('string').describe(
    'Unique source ID. Server-generated; ignored if sent in create/update requests.',
  ),
  name: type('string').describe('Display name for the source.'),
  'section?': type('string').describe(
    'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
  ),
  'disabled?': type('boolean | null').describe(
    'When true, the source is hidden from source selectors in the UI. Defaults to false.',
  ),
  kind: type("'metric'").describe(
    'Source kind discriminator. Must be "metric" for metric sources.',
  ),
  connection: type('string').describe('ID of the ClickHouse connection used by this source.'),
  from: ClickStackMetricSourceFromSchema,
  'querySettings?': type(ClickStackQuerySettingSchema)
    .array()
    .describe('Optional ClickHouse query settings applied when querying this source.'),
  metricTables: ClickStackMetricTablesSchema,
  timestampValueExpression: type('string').describe(
    "DateTime column or expression that is part of your table's primary key.",
  ),
  resourceAttributesExpression: type('string').describe(
    'Column containing resource attributes for metrics',
  ),
  'logSourceId?': type('string | null').describe(
    'HyperDX Source for logs associated with metrics. Optional',
  ),
  'minAutoGranularity?': type('string').describe(
    'Floor for the auto-inferred chart granularity. Set it to the scrape/report interval of the metrics so a short time range does not produce buckets smaller than that interval (sparse, steppy series). Only constrains "Auto" granularity; an explicit granularity picked on a tile is never overridden. Omit for no minimum. Uses the SQL interval format (a positive integer followed by second, minute, hour, or day), not the short form of the materialized view granularity fields.',
  ),
})

export type ClickStackMetricSource = typeof ClickStackMetricSourceSchema.infer

export const ClickStackSessionSourceSchema = type({
  'id?': type('string').describe(
    'Unique source ID. Server-generated; ignored if sent in create/update requests.',
  ),
  name: type('string').describe('Display name for the source.'),
  'section?': type('string').describe(
    'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
  ),
  'disabled?': type('boolean | null').describe(
    'When true, the source is hidden from source selectors in the UI. Defaults to false.',
  ),
  kind: type("'session'").describe(
    'Source kind discriminator. Must be "session" for session sources.',
  ),
  connection: type('string').describe('ID of the ClickHouse connection used by this source.'),
  from: ClickStackSourceFromSchema,
  'querySettings?': type(ClickStackQuerySettingSchema)
    .array()
    .describe('Optional ClickHouse query settings applied when querying this source.'),
  'timestampValueExpression?': type('string | null').describe(
    "DateTime column or expression that is part of your table's primary key.",
  ),
  traceSourceId: type('string').describe('HyperDX Source for traces associated with sessions.'),
  'resourceAttributesExpression?': type('string').describe(
    'Expression to extract resource-level attributes.',
  ),
})

export type ClickStackSessionSource = typeof ClickStackSessionSourceSchema.infer

export const ClickStackPromqlSourceSchema = type({
  'id?': type('string').describe(
    'Unique source ID. Server-generated; ignored if sent in create/update requests.',
  ),
  name: type('string').describe('Display name for the source.'),
  'section?': type('string').describe(
    'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
  ),
  'disabled?': type('boolean | null').describe(
    'When true, the source is hidden from source selectors in the UI. Defaults to false.',
  ),
  kind: type("'promql'").describe(
    'Source kind discriminator. Must be "promql" for PromQL sources.',
  ),
  connection: type('string').describe(
    'ID of the connection used by this source. Either a ClickHouse connection holding the TimeSeries table, or a Prometheus-compatible connection.',
  ),
  from: ClickStackSourceFromSchema,
  'querySettings?': type(ClickStackQuerySettingSchema)
    .array()
    .describe('Optional ClickHouse query settings applied when querying this source.'),
  timestampValueExpression: type('string').describe(
    'Required by the API for all source kinds; not used by PromQL queries.',
  ),
  'minAutoGranularity?': type('string').describe(
    'Floor for the auto-inferred chart granularity, and the scrape interval that `$__rate_interval` is computed from. Set it to the Prometheus scrape interval so a short time range does not produce buckets smaller than that interval. Only constrains "Auto" granularity; an explicit granularity picked on a tile is never overridden. Omit for no minimum. Uses the SQL interval format (a positive integer followed by second, minute, hour, or day), not the short form of the materialized view granularity fields.',
  ),
  'promqlBackend?': type("'auto' | 'clickhouse-http' | 'table-function'").describe(
    'How PromQL is evaluated on a ClickHouse connection. "clickhouse-http" uses ClickHouse\'s Prometheus HTTP API, which needs ClickHouse 26.6+ with the prometheus_api_v1 handler configured; queries fail with an error when the server does not serve it. "table-function" uses the prometheusQuery table functions. "auto" (the default when omitted) checks the server and prefers the HTTP API. Ignored when the connection is a Prometheus-compatible endpoint.',
  ),
})

export type ClickStackPromqlSource = typeof ClickStackPromqlSourceSchema.infer

export const ClickStackSourceSchema = type(
  type(
    type(type(ClickStackLogSourceSchema).or(ClickStackTraceSourceSchema)).or(
      ClickStackMetricSourceSchema,
    ),
  ).or(ClickStackSessionSourceSchema),
).or(ClickStackPromqlSourceSchema)

export type ClickStackSource = typeof ClickStackSourceSchema.infer

export const ClickStackSlackWebhookSchema = type({
  id: type('string').describe('Webhook ID'),
  name: type('string').describe('Webhook name'),
  service: type("'slack'").describe('Webhook service type'),
  'url?': type('string').describe('Slack incoming webhook URL'),
  'description?': type('string').describe('Webhook description, shown in the UI'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
})

export type ClickStackSlackWebhook = typeof ClickStackSlackWebhookSchema.infer

export const ClickStackIncidentIOWebhookSchema = type({
  id: type('string').describe('Webhook ID'),
  name: type('string').describe('Webhook name'),
  service: type("'incidentio'").describe('Webhook service type'),
  'url?': type('string').describe('incident.io alert event HTTP source URL'),
  'description?': type('string').describe('Webhook description, shown in the UI'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
})

export type ClickStackIncidentIOWebhook = typeof ClickStackIncidentIOWebhookSchema.infer

export const ClickStackGenericWebhookSchema = type({
  id: type('string').describe('Webhook ID'),
  name: type('string').describe('Webhook name'),
  service: type("'generic'").describe('Webhook service type'),
  'url?': type('string').describe('Webhook destination URL'),
  'description?': type('string').describe('Webhook description, shown in the UI'),
  'body?': type('string').describe('Optional request body template'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
})

export type ClickStackGenericWebhook = typeof ClickStackGenericWebhookSchema.infer

export const ClickStackSlackAPIWebhookSchema = type({
  id: type('string').describe('Webhook ID'),
  name: type('string').describe('Webhook name'),
  service: type("'slack_api'").describe('Webhook service type'),
  'url?': type('string').describe('Slack API endpoint URL'),
  'description?': type('string').describe('Webhook description, shown in the UI'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
})

export type ClickStackSlackAPIWebhook = typeof ClickStackSlackAPIWebhookSchema.infer

export const ClickStackPagerDutyAPIWebhookSchema = type({
  id: type('string').describe('Webhook ID'),
  name: type('string').describe('Webhook name'),
  service: type("'pagerduty_api'").describe('Webhook service type'),
  'url?': type('string').describe('PagerDuty Events API endpoint URL'),
  'description?': type('string').describe('Webhook description, shown in the UI'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
})

export type ClickStackPagerDutyAPIWebhook = typeof ClickStackPagerDutyAPIWebhookSchema.infer

export const ClickStackWebhookSchema = type(
  type(
    type(type(ClickStackSlackWebhookSchema).or(ClickStackIncidentIOWebhookSchema)).or(
      ClickStackGenericWebhookSchema,
    ),
  ).or(ClickStackSlackAPIWebhookSchema),
).or(ClickStackPagerDutyAPIWebhookSchema)

export type ClickStackWebhook = typeof ClickStackWebhookSchema.infer

export const ClickStackWebhookInputHeadersSchema = type({}).narrow((data) =>
  Object.values(data).every((value) =>
    type('string')
      .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
      .allows(value),
  ),
)

export type ClickStackWebhookInputHeaders = typeof ClickStackWebhookInputHeadersSchema.infer

export const ClickStackWebhookInputQueryParamsSchema = type({}).narrow((data) =>
  Object.values(data).every((value) =>
    type('string')
      .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
      .allows(value),
  ),
)

export type ClickStackWebhookInputQueryParams = typeof ClickStackWebhookInputQueryParamsSchema.infer

export const ClickStackWebhookInputSchema = type({
  name: type('string').describe('Webhook name. Must be unique per service within the team.'),
  service: type("'slack' | 'incidentio' | 'generic'").describe('Webhook service type.'),
  url: type('string').describe('Webhook destination URL.'),
  'description?': type('string').describe('Webhook description, shown in the UI.'),
  'body?': type('string').describe(
    'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
  ),
  'headers?': ClickStackWebhookInputHeadersSchema,
  'queryParams?': ClickStackWebhookInputQueryParamsSchema,
})

export type ClickStackWebhookInput = typeof ClickStackWebhookInputSchema.infer

export const ClickStackSilenceAlertRequestSchema = type({
  mutedUntil: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp, in the future, until which the alert is silenced.'),
})

export type ClickStackSilenceAlertRequest = typeof ClickStackSilenceAlertRequestSchema.infer

export const ClickStackValidateWebhookResponseErrorsItemSchema = type({
  path: type('string').describe('Dot-separated field path, or empty string for top-level errors.'),
  message: type('string').describe('Human-readable error description.'),
})

export type ClickStackValidateWebhookResponseErrorsItem =
  typeof ClickStackValidateWebhookResponseErrorsItemSchema.infer

export const ClickStackValidateWebhookResponseNormalizedSchema = type({})

export type ClickStackValidateWebhookResponseNormalized =
  typeof ClickStackValidateWebhookResponseNormalizedSchema.infer

export const ClickStackValidateWebhookResponseSchema = type({
  valid: type('boolean').describe('True when the body passes all validation rules.'),
  errors: type(ClickStackValidateWebhookResponseErrorsItemSchema)
    .array()
    .describe('Validation errors. Empty when valid is true.'),
  normalized: type(ClickStackValidateWebhookResponseNormalizedSchema).or('null'),
})

export type ClickStackValidateWebhookResponse = typeof ClickStackValidateWebhookResponseSchema.infer

export const AssignedRoleSchema = type({
  'roleId?': type('string.uuid').describe('Unique identifier of the role'),
  'roleName?': type('string').describe('Human-readable name of the role'),
  'roleType?': type("'system' | 'custom'").describe(
    'Type of role: system (predefined) or custom (organization-defined)',
  ),
})

export type AssignedRole = typeof AssignedRoleSchema.infer

export const MemberSchema = type({
  'userId?': type('string').describe(
    'Unique user ID. If a user is a member in multiple organizations this ID will stay the same.',
  ),
  'name?': type('string').describe('Name of the member as set a personal user profile.'),
  'email?': type('string.email').describe('Email of the member as set in personal user profile.'),
  'role?': type("'admin' | 'developer'").describe(
    'DEPRECATED. Use `assignedRoles` instead. Role of the member in the organization. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.',
  ),
  'joinedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp the member joined the organization. ISO-8601.'),
  'assignedRoles?': type(AssignedRoleSchema)
    .array()
    .describe('Custom roles and System roles assigned to this member'),
})

export type Member = typeof MemberSchema.infer

export const InvitationSchema = type({
  'role?': type("'admin' | 'developer'").describe(
    'DEPRECATED. Use `assignedRoles` instead. Role of the invited user in the organization. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect the role assignment that will be applied.',
  ),
  'id?': type('string.uuid').describe('Unique invitation ID.'),
  'email?': type('string.email').describe(
    'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Invitation creation timestamp. ISO-8601.'),
  'expireAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp the invitation expires. ISO-8601.'),
  'assignedRoles?': type(AssignedRoleSchema)
    .array()
    .describe(
      'Custom roles and System roles that will be assigned to the user when they accept the invitation',
    ),
})

export type Invitation = typeof InvitationSchema.infer

export const LicenseSchema = type({
  'id?': type('string.uuid').describe('Unique license ID.'),
  'name?': type('string').describe('User-provided name for the license.'),
  'expiration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Expiration timestamp, inherited from the organization's licensing terms. Absent when the organization has no licensing terms configured. ISO-8601.",
  ),
  'memory?': type('string').describe('Memory reserved for license.'),
  'environmentFingerprint?': type('string').describe(
    'Environment fingerprint generated by private infrastructure.',
  ),
})

export type License = typeof LicenseSchema.infer

export const ScimEnterpriseManagerSchema = type({
  'value?': type('string').describe("The id of the SCIM resource representing the user's manager."),
  'displayName?': type('string').describe("The displayName of the user's manager."),
})

export type ScimEnterpriseManager = typeof ScimEnterpriseManagerSchema.infer

export const ScimEnterpriseUserSchema = type({
  'employeeNumber?': type('string').describe(
    'Numeric or alphanumeric identifier assigned to a person, typically based on order of hire or association with an organization.',
  ),
  'costCenter?': type('string').describe('Identifies the name of a cost center.'),
  'organization?': type('string').describe('Identifies the name of an organization.'),
  'division?': type('string').describe('Identifies the name of a division.'),
  'department?': type('string').describe('Identifies the name of a department.'),
  'manager?': ScimEnterpriseManagerSchema,
})

export type ScimEnterpriseUser = typeof ScimEnterpriseUserSchema.infer

export const ScimUserNameSchema = type({
  'formatted?': type('string').describe(
    'The full name, including all middle names, titles, and suffixes.',
  ),
  'familyName?': type('string').describe('The family name of the User.'),
  'givenName?': type('string').describe('The given name of the User.'),
  'middleName?': type('string').describe('The middle name(s) of the User.'),
  'honorificPrefix?': type('string').describe(
    'The honorific prefix(es) of the User, or title in some cultures.',
  ),
  'honorificSuffix?': type('string').describe('The honorific suffix(es) of the User.'),
})

export type ScimUserName = typeof ScimUserNameSchema.infer

export const ScimUserEmailSchema = type({
  value: type('string.email').describe('Email address value.'),
  'type?': type('string').describe('Type of email (e.g., "work", "home").'),
  'primary?': type('boolean').describe('A Boolean value indicating the primary email address.'),
})

export type ScimUserEmail = typeof ScimUserEmailSchema.infer

export const ScimUserMetaSchema = type({
  resourceType: type('string').describe('The name of the resource type of the resource.'),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The DateTime the Resource was added to the Service Provider.'),
  lastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The most recent DateTime the details of this Resource were updated.'),
  'location?': type('string').describe('The URI of the resource being returned.'),
})

export type ScimUserMeta = typeof ScimUserMetaSchema.infer

export const ScimUserGroupSchema = type({
  'value?': type('string').describe('The identifier of the group.'),
  'display?': type('string').describe('A human-readable name for the group.'),
  'type?': type('string').describe(
    'A label indicating the attribute\'s function (e.g., "direct" or "indirect").',
  ),
})

export type ScimUserGroup = typeof ScimUserGroupSchema.infer

export const ScimUserRoleSchema = type({
  'value?': type('string').describe(
    'The value of a role; a string or label representing a collection of entitlements. No canonical types.',
  ),
  'display?': type('string').describe(
    'A human-readable name, primarily used for display purposes.',
  ),
  'type?': type('string').describe("A label indicating the attribute's function."),
  'primary?': type('boolean').describe('A Boolean value indicating the primary or preferred role.'),
})

export type ScimUserRole = typeof ScimUserRoleSchema.infer

export const ScimUserEntitlementSchema = type({
  'value?': type('string').describe('The value of an entitlement.'),
  'display?': type('string').describe('A human-readable name for the entitlement.'),
  'type?': type('string').describe("A label indicating the attribute's function."),
  'primary?': type('boolean').describe('A Boolean value indicating the primary entitlement.'),
})

export type ScimUserEntitlement = typeof ScimUserEntitlementSchema.infer

export const ScimUserPhoneNumberSchema = type({
  'value?': type('string').describe('Phone number value.'),
  'type?': type('string').describe('Type of phone number (e.g., "work", "home", "mobile").'),
  'primary?': type('boolean').describe('A Boolean value indicating the preferred phone number.'),
})

export type ScimUserPhoneNumber = typeof ScimUserPhoneNumberSchema.infer

export const ScimUserImSchema = type({
  'value?': type('string').describe('Instant messaging address.'),
  'type?': type('string').describe(
    'Type of IM address (e.g., "aim", "gtalk", "icq", "xmpp", "msn", "skype", "qq").',
  ),
  'primary?': type('boolean').describe('A Boolean value indicating the preferred IM address.'),
})

export type ScimUserIm = typeof ScimUserImSchema.infer

export const ScimUserPhotoSchema = type({
  'value?': type('string').describe('URL of a photo of the User.'),
  'type?': type('string').describe('Type of photo (e.g., "photo", "thumbnail").'),
  'primary?': type('boolean').describe('A Boolean value indicating the preferred photo.'),
})

export type ScimUserPhoto = typeof ScimUserPhotoSchema.infer

export const ScimUserAddressSchema = type({
  'formatted?': type('string').describe(
    'The full mailing address, formatted for display or use with a mailing label.',
  ),
  'streetAddress?': type('string').describe('The full street address component.'),
  'locality?': type('string').describe('The city or locality component.'),
  'region?': type('string').describe('The state or region component.'),
  'postalCode?': type('string').describe('The zip code or postal code component.'),
  'country?': type('string').describe('The country name component.'),
  'type?': type('string').describe('Type of address (e.g., "work", "home", "other").'),
  'primary?': type('boolean').describe('A Boolean value indicating the preferred mailing address.'),
})

export type ScimUserAddress = typeof ScimUserAddressSchema.infer

export const ScimX509CertificateSchema = type({
  'value?': type('string').describe('The value of a X.509 certificate.'),
})

export type ScimX509Certificate = typeof ScimX509CertificateSchema.infer

export const ScimUserSchema = type({
  schemas: type('string[]').describe(
    'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
  ),
  id: type('string').describe('Unique identifier for the SCIM resource. Returned by the server.'),
  'externalId?': type('string').describe(
    'A String that is an identifier for the resource as defined by the provisioning client.',
  ),
  userName: type('string').describe(
    'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
  ),
  name: ScimUserNameSchema,
  'displayName?': type('string').describe(
    'The name of the User, suitable for display to end-users.',
  ),
  'nickName?': type('string').describe('The casual way to address the user in real life.'),
  'profileUrl?': type('string').describe(
    "A fully qualified URL pointing to a page representing the User's online profile.",
  ),
  'title?': type('string').describe('The User\'s title, such as "Vice President".'),
  'userType?': type('string').describe(
    'Identifies the relationship between the organization and the user.',
  ),
  'preferredLanguage?': type('string').describe(
    'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
  ),
  'locale?': type('string').describe(
    'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
  ),
  'timezone?': type('string').describe(
    'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
  ),
  active: type('boolean').describe("A Boolean value indicating the User's administrative status."),
  emails: type(ScimUserEmailSchema).array().describe('Email addresses for the user.'),
  'phoneNumbers?': type(ScimUserPhoneNumberSchema).array().describe('Phone numbers for the User.'),
  'ims?': type(ScimUserImSchema).array().describe('Instant messaging addresses for the User.'),
  'photos?': type(ScimUserPhotoSchema).array().describe('URLs of photos of the User.'),
  'addresses?': type(ScimUserAddressSchema)
    .array()
    .describe('Physical mailing addresses for the User.'),
  'groups?': type(ScimUserGroupSchema)
    .array()
    .describe(
      'A list of groups to which the user belongs, either through direct membership, through nested groups, or dynamically calculated.',
    ),
  'entitlements?': type(ScimUserEntitlementSchema)
    .array()
    .describe('A list of entitlements for the user that represent a thing the user has.'),
  'roles?': type(ScimUserRoleSchema)
    .array()
    .describe(
      'A list of roles for the user that collectively represent who the user is, e.g. "Student", "Faculty". No vocabulary or syntax is specified; role value is a string or label representing a collection of entitlements. RFC 7643.',
    ),
  'x509Certificates?': type(ScimX509CertificateSchema)
    .array()
    .describe('A list of certificates issued to the User.'),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User?': ScimEnterpriseUserSchema,
  meta: ScimUserMetaSchema,
})

export type ScimUser = typeof ScimUserSchema.infer

export const ScimUserPostRequestSchema = type({
  schemas: type('string[]').describe(
    'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
  ),
  'id?': type('string').describe(
    'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
  ),
  'meta?': ScimUserMetaSchema,
  userName: type('string').describe(
    'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
  ),
  'externalId?': type('string').describe(
    'A String that is an identifier for the resource as defined by the provisioning client.',
  ),
  'name?': ScimUserNameSchema,
  'displayName?': type('string').describe(
    'The name of the User, suitable for display to end-users.',
  ),
  'nickName?': type('string').describe('The casual way to address the user in real life.'),
  'profileUrl?': type('string').describe(
    "A fully qualified URL pointing to a page representing the User's online profile.",
  ),
  'title?': type('string').describe('The User\'s title, such as "Vice President".'),
  'userType?': type('string').describe(
    'Identifies the relationship between the organization and the user.',
  ),
  'preferredLanguage?': type('string').describe(
    'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
  ),
  'locale?': type('string').describe(
    'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
  ),
  'timezone?': type('string').describe(
    'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
  ),
  'active?': type('boolean').describe(
    "A Boolean value indicating the User's administrative status. Defaults to true if not specified.",
  ),
  'password?': type('string').describe(
    "The User's cleartext password. Write-only; never returned in responses.",
  ),
  emails: type(ScimUserEmailSchema).array().describe('Email addresses for the user.'),
  'phoneNumbers?': type(ScimUserPhoneNumberSchema).array().describe('Phone numbers for the User.'),
  'ims?': type(ScimUserImSchema).array().describe('Instant messaging addresses for the User.'),
  'photos?': type(ScimUserPhotoSchema).array().describe('URLs of photos of the User.'),
  'addresses?': type(ScimUserAddressSchema)
    .array()
    .describe('Physical mailing addresses for the User.'),
  'groups?': type(ScimUserGroupSchema)
    .array()
    .describe(
      'A list of groups to which the user belongs. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    ),
  'entitlements?': type(ScimUserEntitlementSchema)
    .array()
    .describe('A list of entitlements for the user that represent a thing the user has.'),
  'roles?': type(ScimUserRoleSchema)
    .array()
    .describe(
      'A list of roles for the user. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    ),
  'x509Certificates?': type(ScimX509CertificateSchema)
    .array()
    .describe('A list of certificates issued to the User.'),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User?': ScimEnterpriseUserSchema,
})

export type ScimUserPostRequest = typeof ScimUserPostRequestSchema.infer

export const ScimListResponseSchema = type({
  schemas: type('string[]').describe(
    'Must be ["urn:ietf:params:scim:api:messages:2.0:ListResponse"].',
  ),
  totalResults: type('number.integer').describe('Total number of results matching the query.'),
  startIndex: type('number.integer').describe(
    '1-based index of the first result in the current set.',
  ),
  itemsPerPage: type('number.integer').describe('Number of resources returned in this response.'),
  Resources: type(ScimUserSchema).array().describe('Array of SCIM User resources.'),
})

export type ScimListResponse = typeof ScimListResponseSchema.infer

export const ScimPatchOperationSchema = type({
  op: type("'add' | 'replace' | 'remove'").describe('The operation to perform.'),
  'path?': type('string').describe('Target attribute path (e.g. "active", "userName").'),
  'value?': type('string').describe('New value for the attribute.'),
})

export type ScimPatchOperation = typeof ScimPatchOperationSchema.infer

export const ScimGroupMetaSchema = type({
  resourceType: type('string').describe('Always "Group".'),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('DateTime the Group was created.'),
  lastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('DateTime the Group was last modified.'),
  'location?': type('string').describe('The URI of this Group resource.'),
})

export type ScimGroupMeta = typeof ScimGroupMetaSchema.infer

export const ScimPatchOpSchema = type({
  schemas: type('string[]').describe(
    'Must include "urn:ietf:params:scim:api:messages:2.0:PatchOp".',
  ),
  Operations: type(ScimPatchOperationSchema).array().describe('List of PATCH operations to apply.'),
  'id?': type('string').describe(
    'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
  ),
  'meta?': type(ScimUserMetaSchema)
    .or(ScimGroupMetaSchema)
    .describe('Server-assigned metadata echoed back by the IdP. Ignored on write.'),
})

export type ScimPatchOp = typeof ScimPatchOpSchema.infer

export const ScimUserPutRequestSchema = type({
  schemas: type('string[]').describe(
    'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
  ),
  'id?': type('string').describe(
    'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
  ),
  'meta?': ScimUserMetaSchema,
  userName: type('string').describe(
    'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
  ),
  'externalId?': type('string').describe(
    'A String that is an identifier for the resource as defined by the provisioning client.',
  ),
  'name?': ScimUserNameSchema,
  'displayName?': type('string').describe(
    'The name of the User, suitable for display to end-users.',
  ),
  'nickName?': type('string').describe('The casual way to address the user in real life.'),
  'profileUrl?': type('string').describe(
    "A fully qualified URL pointing to a page representing the User's online profile.",
  ),
  'title?': type('string').describe('The User\'s title, such as "Vice President".'),
  'userType?': type('string').describe(
    'Identifies the relationship between the organization and the user.',
  ),
  'preferredLanguage?': type('string').describe(
    'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
  ),
  'locale?': type('string').describe(
    'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
  ),
  'timezone?': type('string').describe(
    'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
  ),
  'active?': type('boolean').describe(
    "A Boolean value indicating the User's administrative status. Defaults to true if not specified.",
  ),
  'password?': type('string').describe(
    "The User's cleartext password. Write-only; never returned in responses.",
  ),
  emails: type(ScimUserEmailSchema).array().describe('Email addresses for the user.'),
  'phoneNumbers?': type(ScimUserPhoneNumberSchema).array().describe('Phone numbers for the User.'),
  'ims?': type(ScimUserImSchema).array().describe('Instant messaging addresses for the User.'),
  'photos?': type(ScimUserPhotoSchema).array().describe('URLs of photos of the User.'),
  'addresses?': type(ScimUserAddressSchema)
    .array()
    .describe('Physical mailing addresses for the User.'),
  'groups?': type(ScimUserGroupSchema)
    .array()
    .describe(
      'A list of groups to which the user belongs. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    ),
  'entitlements?': type(ScimUserEntitlementSchema)
    .array()
    .describe('A list of entitlements for the user that represent a thing the user has.'),
  'roles?': type(ScimUserRoleSchema)
    .array()
    .describe(
      'A list of roles for the user. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    ),
  'x509Certificates?': type(ScimX509CertificateSchema)
    .array()
    .describe('A list of certificates issued to the User.'),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User?': ScimEnterpriseUserSchema,
})

export type ScimUserPutRequest = typeof ScimUserPutRequestSchema.infer

export const ScimGroupMemberSchema = type({
  value: type('string').describe('The identifier of the member (user ID).'),
  'display?': type('string').describe('A human-readable name for the member.'),
  'type?': type('string').describe('Indicates the type of resource, typically "User".'),
})

export type ScimGroupMember = typeof ScimGroupMemberSchema.infer

export const ScimGroupSchema = type({
  schemas: type('string[]').describe(
    'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
  ),
  id: type('string.uuid').describe('Unique identifier for this Group (corresponds to Role ID).'),
  'externalId?': type('string').describe(
    'Identifier for the resource as defined by the provisioning client.',
  ),
  displayName: type('string').describe('Human-readable name for the Group. Maps to Role name.'),
  'members?': type(ScimGroupMemberSchema).array().describe('Members of the Group.'),
  meta: ScimGroupMetaSchema,
})

export type ScimGroup = typeof ScimGroupSchema.infer

export const ScimGroupPostRequestSchema = type({
  schemas: type('string[]').describe(
    'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
  ),
  'externalId?': type('string').describe(
    'Identifier for the resource as defined by the provisioning client.',
  ),
  displayName: type('string').describe('Human-readable name for the Group. Maps to Role name.'),
  'members?': type(ScimGroupMemberSchema).array().describe('Members of the Group.'),
  'id?': type('string').describe(
    'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
  ),
  'meta?': ScimGroupMetaSchema,
})

export type ScimGroupPostRequest = typeof ScimGroupPostRequestSchema.infer

export const ScimGroupPutRequestSchema = type({
  schemas: type('string[]').describe(
    'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
  ),
  'externalId?': type('string').describe(
    'Identifier for the resource as defined by the provisioning client.',
  ),
  displayName: type('string').describe('Human-readable name for the Group. Maps to Role name.'),
  'members?': type(ScimGroupMemberSchema).array().describe('Members of the Group.'),
  'id?': type('string').describe(
    'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
  ),
  'meta?': ScimGroupMetaSchema,
})

export type ScimGroupPutRequest = typeof ScimGroupPutRequestSchema.infer

export const ScimGroupListResponseSchema = type({
  schemas: type('string[]').describe(
    'Must be ["urn:ietf:params:scim:api:messages:2.0:ListResponse"].',
  ),
  totalResults: type('number.integer').describe('Total number of Groups matching the query.'),
  startIndex: type('number.integer').describe(
    '1-based index of the first result in the current set.',
  ),
  itemsPerPage: type('number.integer').describe('Number of resources returned in this response.'),
  Resources: type(ScimGroupSchema).array().describe('Array of SCIM Group resources.'),
})

export type ScimGroupListResponse = typeof ScimGroupListResponseSchema.infer

export const ScimBooleanFeatureSchema = type({
  supported: type('boolean').describe('Whether the feature is supported.'),
})

export type ScimBooleanFeature = typeof ScimBooleanFeatureSchema.infer

export const ScimServiceProviderConfigPatchSchema = type({
  supported: type('boolean').describe('Whether PATCH is supported.'),
})

export type ScimServiceProviderConfigPatch = typeof ScimServiceProviderConfigPatchSchema.infer

export const ScimServiceProviderConfigBulkSchema = type({
  supported: type('boolean').describe('Whether bulk operations are supported.'),
  maxOperations: type('number.integer').describe('Maximum number of bulk operations per request.'),
  maxPayloadSize: type('number.integer').describe(
    'Maximum payload size for bulk requests in bytes.',
  ),
})

export type ScimServiceProviderConfigBulk = typeof ScimServiceProviderConfigBulkSchema.infer

export const ScimServiceProviderConfigFilterSchema = type({
  supported: type('boolean').describe('Whether filter is supported.'),
  maxResults: type('number.integer').describe('Maximum number of results per filter query.'),
})

export type ScimServiceProviderConfigFilter = typeof ScimServiceProviderConfigFilterSchema.infer

export const ScimAuthenticationSchemeSchema = type({
  type: type('string').describe(
    'The authentication scheme type (e.g., "httpbasic", "oauthbearertoken").',
  ),
  name: type('string').describe('The common authentication scheme name.'),
  description: type('string').describe('A description of the authentication scheme.'),
  'specUri?': type('string').describe(
    'An HTTP-addressable URL pointing to the scheme specification.',
  ),
  'primary?': type('boolean').describe(
    'A Boolean value indicating the primary authentication scheme.',
  ),
})

export type ScimAuthenticationScheme = typeof ScimAuthenticationSchemeSchema.infer

export const ScimServiceProviderConfigMetaSchema = type({
  resourceType: type('string').describe('The resource type of this resource.'),
  location: type('string').describe('The URI of this resource.'),
})

export type ScimServiceProviderConfigMeta = typeof ScimServiceProviderConfigMetaSchema.infer

export const ScimServiceProviderConfigSchema = type({
  schemas: type('string[]').describe('SCIM schema URIs.'),
  'documentationUri?': type('string').describe('URI of the service documentation.'),
  patch: ScimServiceProviderConfigPatchSchema,
  bulk: ScimServiceProviderConfigBulkSchema,
  filter: ScimServiceProviderConfigFilterSchema,
  changePassword: ScimBooleanFeatureSchema,
  sort: ScimBooleanFeatureSchema,
  etag: ScimBooleanFeatureSchema,
  authenticationSchemes: type(ScimAuthenticationSchemeSchema)
    .array()
    .describe('Supported authentication schemes.'),
  meta: ScimServiceProviderConfigMetaSchema,
})

export type ScimServiceProviderConfig = typeof ScimServiceProviderConfigSchema.infer

export const ScimSchemaExtensionSchema = type({
  schema: type('string').describe('The URI of a schema extension.'),
  required: type('boolean').describe('Whether the schema extension is required.'),
})

export type ScimSchemaExtension = typeof ScimSchemaExtensionSchema.infer

export const ScimResourceTypeMetaSchema = type({
  resourceType: type('string').describe('The resource type.'),
  location: type('string').describe('The URI of this resource.'),
})

export type ScimResourceTypeMeta = typeof ScimResourceTypeMetaSchema.infer

export const ScimResourceTypeSchema = type({
  schemas: type('string[]').describe('SCIM schema URIs.'),
  id: type('string').describe('The resource type ID.'),
  name: type('string').describe('The resource type name.'),
  endpoint: type('string').describe('The endpoint path for this resource type.'),
  description: type('string').describe('A description of the resource type.'),
  schema: type('string').describe('The primary schema URI for this resource type.'),
  schemaExtensions: type(ScimSchemaExtensionSchema)
    .array()
    .describe('Optional schema extensions for this resource type.'),
  meta: ScimResourceTypeMetaSchema,
})

export type ScimResourceType = typeof ScimResourceTypeSchema.infer

export const ScimResourceTypeListResponseSchema = type({
  schemas: type('string[]').describe('SCIM schema URIs.'),
  totalResults: type('number.integer').describe('Total number of resource types.'),
  itemsPerPage: type('number.integer').describe('Number of resources per page.'),
  startIndex: type('number.integer').describe('1-based start index.'),
  Resources: type(ScimResourceTypeSchema).array().describe('Array of resource type definitions.'),
})

export type ScimResourceTypeListResponse = typeof ScimResourceTypeListResponseSchema.infer

export const ScimSchemaMetaSchema = type({
  resourceType: type('string').describe('The resource type.'),
  location: type('string').describe('The URI of this schema.'),
})

export type ScimSchemaMeta = typeof ScimSchemaMetaSchema.infer

export const ScimSchemaAttributeSchema = scope({
  ScimSchemaAttributeSchema: {
    name: ['string', '@', 'The attribute name.'],
    type: ['string', '@', 'The attribute type (e.g., "string", "boolean", "complex").'],
    'subAttributes?': [
      'ScimSchemaAttributeSchema[]',
      '@',
      'Sub-attributes for complex attributes.',
    ],
    multiValued: ['boolean', '@', 'Whether the attribute can have multiple values.'],
    description: ['string', '@', 'A human-readable description of the attribute.'],
    required: ['boolean', '@', 'Whether the attribute is required.'],
    'caseExact?': ['boolean', '@', 'Whether the string attribute is case sensitive.'],
    mutability: [
      'string',
      '@',
      'The circumstances under which the value of the attribute can be (re)defined.',
    ],
    returned: [
      'string',
      '@',
      'The circumstances under which an attribute and associated values are returned.',
    ],
    'uniqueness?': [
      'string',
      '@',
      'How the service provider enforces uniqueness of attribute values.',
    ],
    'referenceTypes?': ['string[]', '@', 'A multi-valued array of JSON strings.'],
    'canonicalValues?': [
      'string[]',
      '@',
      'A collection of suggested canonical values that MAY be used.',
    ],
  },
}).export().ScimSchemaAttributeSchema

export type ScimSchemaAttribute = typeof ScimSchemaAttributeSchema.infer

export const ScimSchemaSchema = type({
  schemas: type('string[]').describe('SCIM schema URIs.'),
  id: type('string').describe('The unique URI of the schema.'),
  name: type('string').describe('The schema name.'),
  description: type('string').describe('A description of the schema.'),
  attributes: type(ScimSchemaAttributeSchema)
    .array()
    .describe('Service provider attributes comprising the schema.'),
  meta: ScimSchemaMetaSchema,
})

export type ScimSchema = typeof ScimSchemaSchema.infer

export const ScimSchemaListResponseSchema = type({
  schemas: type('string[]').describe('SCIM schema URIs.'),
  totalResults: type('number.integer').describe('Total number of schemas.'),
  itemsPerPage: type('number.integer').describe('Number of schemas per page.'),
  startIndex: type('number.integer').describe('1-based start index.'),
  Resources: type(ScimSchemaSchema).array().describe('Array of schema definitions.'),
})

export type ScimSchemaListResponse = typeof ScimSchemaListResponseSchema.infer

export const ApiKeySchema = type({
  'id?': type('string.uuid').describe('Unique API key ID.'),
  'name?': type('string').describe('Name of the key'),
  'state?': type("'enabled' | 'disabled'").describe("State of the key: 'enabled', 'disabled'."),
  'roles?': type("'admin' | 'developer' | 'query_endpoints'")
    .array()
    .describe(
      'DEPRECATED. Use `assignedRoles` instead. List of roles assigned to the key. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.',
    ),
  'assignedRoles?': type(AssignedRoleSchema)
    .array()
    .describe('Custom roles and System roles assigned to this API key'),
  'keySuffix?': type('string').describe('Last 4 letters of the key.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp the key was created. ISO-8601.'),
  'expireAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
    ),
  'usedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp the key was used last time, with one-minute precision. If not present the key was never used. ISO-8601.',
  ),
  'ipAccessList?': type(IpAccessListEntrySchema)
    .array()
    .describe('List of IP addresses allowed to access the API using this key'),
})

export type ApiKey = typeof ApiKeySchema.infer

export const ApiKeyHashDataSchema = type({
  'keyIdHash?': type('string').describe('Hash of the key ID. '),
  'keyIdSuffix?': type('string').describe(
    'Last 4 digits of the key ID. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
  ),
  'keySecretHash?': type('string').describe(
    'Hash of the key secret. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
  ),
})

export type ApiKeyHashData = typeof ApiKeyHashDataSchema.infer

export const ByocCustomerAuthorizedAccessSchema = type({
  mode: type('string').describe(
    'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. When the setting has never been configured this is `always`, the data plane default',
  ),
  'startTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start of the access window. ISO-8601. Present only when `mode` is `window`'),
  'durationSeconds?': type('number.integer').describe(
    'Length of the access window in seconds, counted from `startTimestamp`. Present only when `mode` is `window`',
  ),
  allowed: type('boolean').describe(
    'Whether the data plane currently allows ClickHouse personnel access, evaluated at the time of the request',
  ),
  'windowEndTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'End of the current access window. ISO-8601. Present only while access is allowed until a deadline',
  ),
})

export type ByocCustomerAuthorizedAccess = typeof ByocCustomerAuthorizedAccessSchema.infer

export const ByocCustomerAuthorizedAccessPatchRequestSchema = type({
  mode: type('string').describe(
    'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. `always` allows access, `never` denies it, and `window` allows it during a single time window described by `startTimestamp` and `durationSeconds`',
  ),
  'startTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Start of the access window. ISO-8601. Required when `mode` is `window`, not allowed otherwise',
  ),
  'durationSeconds?': type('number.integer').describe(
    'Length of the access window in seconds, from 1 to 172800 (48 hours). Required when `mode` is `window`, not allowed otherwise',
  ),
})

export type ByocCustomerAuthorizedAccessPatchRequest =
  typeof ByocCustomerAuthorizedAccessPatchRequestSchema.infer

export const WhoamiOrganizationSchema = type({
  organizationId: type('string.uuid').describe('ID of the organization the user belongs to.'),
  organizationName: type('string').describe('Name of the organization.'),
})

export type WhoamiOrganization = typeof WhoamiOrganizationSchema.infer

export const WhoamiUserSchema = type({
  actorType: type("'user'").describe(
    'Discriminator identifying the caller as a user (JWT or clickhousectl token).',
  ),
  userId: type('string.uuid').describe('Unique ID of the user.'),
  email: type('string.email').describe('Email address of the user.'),
  name: type('string').describe('Full name of the user.'),
  organizations: type(WhoamiOrganizationSchema)
    .array()
    .describe('Organizations the user belongs to.'),
})

export type WhoamiUser = typeof WhoamiUserSchema.infer

export const WhoamiApiKeySchema = type({
  actorType: type("'apiKey'").describe(
    'Discriminator identifying the caller as an organization API key.',
  ),
  keyId: type('string').describe('Unique ID of the API key.'),
  name: type('string').describe('Name of the API key.'),
  organizationId: type('string.uuid').describe('ID of the organization that owns the API key.'),
})

export type WhoamiApiKey = typeof WhoamiApiKeySchema.infer

export const WhoamiSchema = type(WhoamiUserSchema).or(WhoamiApiKeySchema)

export type Whoami = typeof WhoamiSchema.infer

export const NotificationSettingSchema = type({
  type: type('string').describe(
    'Notification type the setting applies to, named as in [List notification types](#tag/Notifications/operation/notificationTypesGetList). New types are added over time, so treat this as an open set.',
  ),
  resourceType: type('string').describe(
    'Kind of resource `resourceId` identifies. Current values: service, organization, clickpipe, postgres. New values may be added over time. [List notification types](#tag/Notifications/operation/notificationTypesGetList) reports the same value for every notification of a given type.',
  ),
  resourceId: type('string').describe(
    'ID of the resource the setting applies to, of the kind `resourceType` gives. Settings that apply to the organization itself, such as billing notifications, carry the organization ID.',
  ),
  channelType: type('string').describe(
    "Delivery channel the setting applies to. One of 'ui', 'email'.",
  ),
  effect: type('string').describe(
    "Whether the member receives this notification on this channel for this resource. One of 'enabled', 'disabled'.",
  ),
})

export type NotificationSetting = typeof NotificationSettingSchema.infer

export const NotificationSettingRuleSchema = type({
  effect: type('string').describe(
    "What the rule does to the settings it names. One of 'enabled', 'disabled', 'inherit'. 'inherit' removes the setting, so the notification follows the platform default for the member's role again, whoever set it.",
  ),
  notifications: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'Notification types the rule applies to, named as in [List notification types](#tag/Notifications/operation/notificationTypesGetList).',
    ),
  resources: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'IDs of the resources the rule applies to, of the kind each notification type reports as its `resourceType`. Name every ID: there are no wildcards, and a rule covers no resource created afterwards. Notification types that apply to the organization itself, such as billing, take the organization ID.',
    ),
  'channels?': type('string[]').describe(
    "Delivery channels the rule applies to. One of 'ui', 'email'. Omit to apply the rule to every channel.",
  ),
})

export type NotificationSettingRule = typeof NotificationSettingRuleSchema.infer

export const MemberNotificationSettingsPatchResponseSchema = type({
  settings: type(NotificationSettingSchema)
    .array()
    .describe(
      "The member's settings for what the request addressed, after the change. A setting the request set to 'inherit' is absent, because it no longer exists.",
    ),
})

export type MemberNotificationSettingsPatchResponse =
  typeof MemberNotificationSettingsPatchResponseSchema.infer

export const NotificationTypeSchema = type({
  name: type('string').describe(
    'Stable identifier of the notification type. Never renamed or reused.',
  ),
  title: type('string').describe('Human-readable name of the notification type.'),
  'description?': type('string').describe(
    'Longer explanation of what the notification reports. Omitted for types that have none.',
  ),
  category: type('string').describe(
    'Broad grouping the notification type belongs to. Current values: billing, service, clickpipe, postgres. New values may be added over time.',
  ),
  severity: type("'info' | 'warning' | 'critical'").describe(
    'Relative importance of notifications of this type.',
  ),
  resourceType: type('string').describe(
    'Kind of resource a notification of this type is about. Current values: service, organization, clickpipe, postgres. New values may be added over time.',
  ),
  isConfigurable: type('boolean').describe(
    'Whether the per-role delivery default can be changed. When false the role default is frozen; this does not mean the notification is always delivered.',
  ),
  isAvailable: type('boolean').describe(
    'False when the caller lacks the permission this type requires. The type is still returned, just flagged.',
  ),
})

export type NotificationType = typeof NotificationTypeSchema.infer

export const PublicPreviewSchema = type({
  id: type('string').describe('Stable identifier of the preview feature.'),
  name: type('string').describe('Name of the preview feature.'),
  description: type('string').describe('What the preview feature does.'),
  docsUrl: type('string').describe('Link to the documentation of the preview feature.'),
  enabled: type('boolean').describe('Whether the preview feature is on for the organization.'),
  canToggle: type('boolean').describe(
    'Whether the caller may switch the preview feature on or off.',
  ),
})

export type PublicPreview = typeof PublicPreviewSchema.infer

export const OrganizationQuotaSchema = type({
  quotaCode: type(
    "'services-per-organization' | 'postgres-services-per-organization' | 'replicas-per-warehouse' | 'api-keys-per-organization'",
  ).describe('Stable identifier of the quota. Use it to request a single quota by code.'),
  name: type('string').describe('Human-readable name of the quota.'),
  description: type('string').describe(
    'Explanation of the resource the quota limits and how the limit is applied.',
  ),
  scope: type("'organization' | 'warehouse'").describe(
    'Granularity at which the limit is applied. For example, `replicas-per-warehouse` is an organization-wide setting that limits each warehouse individually.',
  ),
  value: type('number.integer >= 0').describe(
    'Limit currently applied to the organization, including any adjustments made for the organization. The value can change when the billing status of the organization changes.',
  ),
  'usage?': type('number.integer >= 0').describe(
    'Current consumption of the quota. Omitted for quotas that do not report usage. Usage can exceed `value` when a limit was lowered after resources were created; existing resources are not affected.',
  ),
  adjustable: type('boolean').describe(
    'Whether the limit can be raised for the organization by contacting ClickHouse support.',
  ),
})

export type OrganizationQuota = typeof OrganizationQuotaSchema.infer

export const ServiceProfileSchema = type({
  'profile?': type('string').describe(
    "Profile name to pass as `profile` when creating a service (e.g. 'v1-standard-byoc-4').",
  ),
  'cpuCores?': type('number').describe(
    "Number of vCPUs per replica. For v2-default, ignore this value: a Gen 2 service's size is set by the minReplicaMemoryGb and maxReplicaMemoryGb you send when creating or scaling it, not by the profile.",
  ),
  'memoryGi?': type('number').describe(
    "Memory per replica in GiB. A BYOC service pinned to this profile must send minReplicaMemoryGb and maxReplicaMemoryGb equal to this value. A BYOC service that scales vertically (no profile, minReplicaMemoryGb lower than maxReplicaMemoryGb) takes both bounds from the memoryGi values in this list. For v2-default, ignore this value: a Gen 2 service's size is set by the minReplicaMemoryGb and maxReplicaMemoryGb you send when creating or scaling it, not by the profile.",
  ),
})

export type ServiceProfile = typeof ServiceProfileSchema.infer

export const ActiveBalanceSchema = type({
  'id?': type('string.uuid').describe('Unique ID of the prepaid balance.'),
  'remainingPrepaidCredits?': type('number').describe(
    'Remaining credits available on this balance, in ClickHouse Credits (CHCs).',
  ),
  'totalAmount?': type('number').describe(
    'Total credits granted on this balance, in ClickHouse Credits (CHCs).',
  ),
  'amountSpent?': type('number').describe(
    'Credits spent from this balance, in ClickHouse Credits (CHCs).',
  ),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the balance became active. ISO-8601, based on the UTC timezone.'),
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the balance expires. ISO-8601, based on the UTC timezone.'),
})

export type ActiveBalance = typeof ActiveBalanceSchema.infer

export const ActiveBalancesSchema = type({
  'totalRemainingPrepaidCredits?': type('number').describe(
    'Total remaining credits across all active prepaid balances, in ClickHouse Credits (CHCs).',
  ),
  'prepaidBalances?': type(ActiveBalanceSchema)
    .array()
    .describe('List of active prepaid balances for the organization.'),
})

export type ActiveBalances = typeof ActiveBalancesSchema.infer

export const CreditBalanceSchema = type({
  'id?': type('string.uuid').describe('Unique ID of the balance.'),
  'type?': type("'prepaid' | 'trial'").describe('Type of the balance.'),
  'remainingCredits?': type('number').describe(
    'Remaining credits available on this balance, in ClickHouse Credits (CHCs).',
  ),
  'totalAmount?': type('number').describe(
    'Total credits granted on this balance, in ClickHouse Credits (CHCs).',
  ),
  'amountSpent?': type('number').describe(
    'Credits spent from this balance, in ClickHouse Credits (CHCs).',
  ),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the balance became active. ISO-8601, based on the UTC timezone.'),
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the balance expires. ISO-8601, based on the UTC timezone.'),
})

export type CreditBalance = typeof CreditBalanceSchema.infer

export const CreditBalancesSchema = type({
  'totalRemainingCredits?': type('number').describe(
    'Total remaining credits across all active balances, in ClickHouse Credits (CHCs).',
  ),
  'balances?': type(CreditBalanceSchema)
    .array()
    .describe(
      'List of active balances for the organization. Empty when the organization has none.',
    ),
})

export type CreditBalances = typeof CreditBalancesSchema.infer

export const InferenceUsageCostMetricSchema = type({
  'metric?': type('string').describe(
    'Name of the metric: `input`, `output`, `cache_read`, `cache_write_5m`, `cache_write_30m` or `cache_write_1h`. New values can appear.',
  ),
  'tokensMillions?': type('number').describe(
    'Number of tokens used, in millions. For example, 1.5 means 1,500,000 tokens.',
  ),
  'pricePerMillionTokensCHC?': type('number').describe(
    'Average price per million tokens in ClickHouse Credits (CHCs): `totalCHC` divided by `tokensMillions`. It is an average because one model can have more than one price. Zero when no tokens were used.',
  ),
  'totalCHC?': type('number').describe('Cost of the tokens used in ClickHouse Credits (CHCs).'),
})

export type InferenceUsageCostMetric = typeof InferenceUsageCostMetricSchema.infer

export const InferenceUsageCostRecordSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of the usage. ISO-8601 date, based on the UTC timezone.'),
  'provider?': type('string').describe('Provider of the model.'),
  'model?': type('string').describe(
    'ID of the model. This is the raw model ID; `modelName` has the display name.',
  ),
  'modelName?': type('string').describe(
    'Display name of the model, as the usage page and the usage statement CSV show it.',
  ),
  'metrics?': type(InferenceUsageCostMetricSchema)
    .array()
    .describe('Usage and cost for each metric that has usage. The costs add up to `totalCHC`.'),
  'totalCHC?': type('number').describe(
    'Total cost of usage in ClickHouse Credits (CHCs) for this model on this date.',
  ),
  'locked?': type('boolean').describe(
    'When true, the record is immutable. Unlocked records are subject to change until locked.',
  ),
})

export type InferenceUsageCostRecord = typeof InferenceUsageCostRecordSchema.infer

export const InferenceUsageCostSchema = type({
  'grandTotalCHC?': type('number').describe(
    'Grand total cost of AI inference usage in ClickHouse Credits (CHCs).',
  ),
  'costs?': type(InferenceUsageCostRecordSchema)
    .array()
    .describe(
      'List of AI inference usage cost records, one per day, provider and model. Empty when the organization has no usage.',
    ),
})

export type InferenceUsageCost = typeof InferenceUsageCostSchema.infer

export const ServiceClickhouseSettingValueSchema = type('string | number.integer').describe(
  'Setting value in its native JSON type. Use the settings schema endpoint for per-setting constraints.',
)

export type ServiceClickhouseSettingValue = typeof ServiceClickhouseSettingValueSchema.infer

export const ServiceClickhouseSettingsMapSchema = type({
  '[string]': ServiceClickhouseSettingValueSchema,
}).describe(
  'Nonempty object mapping configurable setting names to their values. Use DELETE to reset a setting.',
)

export type ServiceClickhouseSettingsMap = typeof ServiceClickhouseSettingsMapSchema.infer

export const ServiceClickhouseSettingSchema = type({
  'name?': type('string').describe('Name of the setting.'),
  'value?': ServiceClickhouseSettingValueSchema,
})

export type ServiceClickhouseSetting = typeof ServiceClickhouseSettingSchema.infer

export const ServiceClickhouseSettingsListSchema = type({
  'settings?': type(ServiceClickhouseSettingSchema)
    .array()
    .describe('List of ClickHouse settings with their current values.'),
})

export type ServiceClickhouseSettingsList = typeof ServiceClickhouseSettingsListSchema.infer

export const ServiceClickhouseSettingWarningSchema = type({
  'name?': type('string').describe('Name of the setting the warning applies to.'),
  'message?': type('string').describe('Warning message.'),
})

export type ServiceClickhouseSettingWarning = typeof ServiceClickhouseSettingWarningSchema.infer

export const ServiceClickhouseSettingsPatchResponseSchema = type({
  'settings?': ServiceClickhouseSettingsMapSchema,
  'warnings?': type(ServiceClickhouseSettingWarningSchema)
    .array()
    .describe('Warnings for settings that may have disruptive effects.'),
})

export type ServiceClickhouseSettingsPatchResponse =
  typeof ServiceClickhouseSettingsPatchResponseSchema.infer

export const ServiceClickhouseSettingDeleteResponseSchema = type({
  'warnings?': type(ServiceClickhouseSettingWarningSchema)
    .array()
    .describe(
      'Warnings about how the reset takes effect, such as a ClickHouse server rollout restart. Omitted when the setting was not configured.',
    ),
})

export type ServiceClickhouseSettingDeleteResponse =
  typeof ServiceClickhouseSettingDeleteResponseSchema.infer

export const ServiceClickhouseSettingSchemaEntrySchema = type({
  'name?': type('string').describe('Name of the setting.'),
  'type?': type('string').describe('Data type of the setting value.'),
  'description?': type('string').describe('Description of the setting.'),
  'enum?': type('number.integer[]').describe('List of allowed values, if the setting is an enum.'),
  'warning?': type('string').describe(
    'Warning message about potential disruptive effects of changing or resetting this setting.',
  ),
  'deprecationNotice?': type('string').describe('Deprecation notice, if applicable.'),
  'example?': type('string').describe('Example value for the setting.'),
})

export type ServiceClickhouseSettingSchemaEntry =
  typeof ServiceClickhouseSettingSchemaEntrySchema.infer

export const ServiceClickhouseSettingsSchemaSchema = type({
  'settings?': type(ServiceClickhouseSettingSchemaEntrySchema)
    .array()
    .describe(
      'List of all configurable ClickHouse settings with their types, descriptions, and constraints.',
    ),
})

export type ServiceClickhouseSettingsSchema = typeof ServiceClickhouseSettingsSchemaSchema.infer

export const PostgresIpAccessListEntrySchema = type({
  'id?': type('string').describe(
    'Rule ID returned by the service. Include it when editing an existing rule; omit it when creating a rule.',
  ),
  source: type('string').describe(
    'IPv4 address or CIDR allowed to connect. Returned as a canonical CIDR.',
  ),
  portRange: type('string').describe(
    'Port or inclusive range, from 1 to 65535. Use "5432" for Postgres, "6432" for PgBouncer, or a range such as "5432..6432".',
  ),
  'description?': type('string').describe('Optional description of the access list entry.'),
})

export type PostgresIpAccessListEntry = typeof PostgresIpAccessListEntrySchema.infer

export const PostgresIpAccessListRuleReferenceSchema = type({
  id: type('string').describe('Rule ID returned by the service.'),
})

export type PostgresIpAccessListRuleReference = typeof PostgresIpAccessListRuleReferenceSchema.infer

export const PostgresIpAccessListPatchSchema = type({
  'add?': type(PostgresIpAccessListEntrySchema)
    .array()
    .describe(
      'Rules to create or edit after removals. Omit id to create a TCP rule, or include the returned id to edit an existing rule. Updates can partially succeed; read the current list before retrying.',
    ),
  'remove?': type(PostgresIpAccessListRuleReferenceSchema)
    .array()
    .describe('Rules to remove by their returned IDs before creating or editing rules.'),
})

export type PostgresIpAccessListPatch = typeof PostgresIpAccessListPatchSchema.infer

export const PgConfigSchema = type({
  'max_connections?': type('string | number.integer >= 1').describe(
    'Sets the maximum number of concurrent connections to the database server.',
  ),
  'default_transaction_isolation?': type(
    "'read committed' | 'repeatable read' | 'serializable'",
  ).describe('Sets the default transaction isolation level for new transactions.'),
  'ssl_min_protocol_version?': type("'TLSv1' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'").describe(
    'Sets the minimum SSL/TLS protocol version allowed for client connections.',
  ),
  'default_toast_compression?': type("'pglz' | 'lz4'").describe(
    'Sets the default compression method for compressible values stored out of line (TOAST).',
  ),
  'maintenance_work_mem?': type('string | number.integer >= 64').describe(
    'Sets the maximum memory to be used for maintenance operations.',
  ),
  'work_mem?': type('string | number.integer >= 64').describe(
    'Sets the amount of memory Postgres will use for internal operations like sorting and hashing as part of executing a query.',
  ),
  'effective_cache_size?': type('string | number.integer >= 8').describe(
    "Sets the planner's assumption about the total size of data caches.",
  ),
  'random_page_cost?': type('string | number >= 0').describe(
    "Sets the planner's estimate of the cost of a non-sequentially-fetched disk page. Lower values (1.1-1.5) are better for SSDs.",
  ),
  'effective_io_concurrency?': type('string | number.integer >= 0').describe(
    'Number of concurrent disk I/O operations the planner expects. Higher values (100-200) benefit SSDs.',
  ),
  'max_worker_processes?': type('string | number.integer >= 0').describe(
    'Maximum number of background processes the system can support. Includes parallel query workers, logical replication, and more.',
  ),
  'max_parallel_workers?': type('string | number.integer >= 0').describe(
    'Maximum number of workers that can be used for parallel operations. Cannot exceed max_worker_processes.',
  ),
  'max_parallel_workers_per_gather?': type('string | number.integer >= 0').describe(
    'Maximum number of parallel workers per executor node for parallel queries. Use 0 to disable parallel queries.',
  ),
  'max_parallel_maintenance_workers?': type('string | number.integer >= 0').describe(
    'Maximum number of parallel workers for maintenance operations like CREATE INDEX and VACUUM.',
  ),
  'shared_memory_percent?': type('string | number.integer >= 25 & number.integer <= 75').describe(
    'Percent of VM memory reserved for the shared_memory, from 25% to 75%. shared_buffers sized to fit in it. Limited to 50% on VMs with memory less or equal 16GB',
  ),
  'temp_buffers?': type('string | number.integer >= 800').describe(
    'Sets the maximum memory each session uses for temporary table buffers.',
  ),
  'hash_mem_multiplier?': type('string | number.integer >= 1 & number.integer <= 1000').describe(
    'Multiple of work_mem that hash-based operations may use.',
  ),
  'enable_parallel_hash?': type("'on' | 'off'").describe(
    "Enables the planner's use of parallel hash plans.",
  ),
  'maintenance_io_concurrency?': type(
    'string | number.integer >= 0 & number.integer <= 1000',
  ).describe('Number of concurrent disk I/O operations used for maintenance work such as vacuum.'),
  'io_method?': type("'sync' | 'worker' | 'io_uring'").describe(
    'Selects the method used to perform asynchronous I/O. Postgres 18 and later.',
  ),
  'io_workers?': type('string | number.integer >= 1 & number.integer <= 32').describe(
    'Number of I/O worker processes used when io_method is worker. Postgres 18 only.',
  ),
  'io_min_workers?': type('string | number.integer >= 1 & number.integer <= 32').describe(
    'Minimum number of I/O worker processes kept running when io_method is worker. Postgres 19 and later.',
  ),
  'io_max_workers?': type('string | number.integer >= 1 & number.integer <= 32').describe(
    'Maximum number of I/O worker processes started when io_method is worker. Postgres 19 and later.',
  ),
  'bgwriter_delay?': type('string | number.integer >= 10 & number.integer <= 10000').describe(
    'Sleep time between background writer activity rounds.',
  ),
  'bgwriter_flush_after?': type('string | number.integer >= 0 & number.integer <= 2048').describe(
    'Amount of data written by the background writer after which the OS is asked to flush it to disk.',
  ),
  'bgwriter_lru_maxpages?': type(
    'string | number.integer >= 0 & number.integer <= 1073741823',
  ).describe('Maximum number of buffers the background writer writes per round.'),
  'bgwriter_lru_multiplier?': type('string | number.integer >= 0 & number.integer <= 10').describe(
    'Multiple of the average recent buffer demand that the background writer cleans per round.',
  ),
  'statement_timeout?': type('string | number.integer >= 0').describe(
    'Abort any statement that runs longer than the specified time. Use 0 to disable.',
  ),
  'lock_timeout?': type('string | number.integer >= 0').describe(
    'Abort any statement that waits longer than the specified time while attempting to acquire a lock. Use 0 to disable.',
  ),
  'idle_session_timeout?': type('string | number.integer >= 0').describe(
    'Terminate any session that has been idle for longer than the specified time. Use 0 to disable.',
  ),
  'idle_in_transaction_session_timeout?': type('string | number.integer >= 0').describe(
    'Terminate any session that has been idle within an open transaction for longer than the specified time. Use 0 to disable.',
  ),
  'transaction_timeout?': type('string | number.integer >= 0').describe(
    'Terminate any statement that takes more than the specified time, even while active. Use 0 to disable.',
  ),
  'wal_sender_timeout?': type('string | number.integer >= 0').describe(
    'Terminate replication connections that are inactive for longer than this time. Use 0 to disable.',
  ),
  'wal_keep_size?': type('string | number.integer >= 0').describe(
    'Minimum size of past WAL files kept in pg_wal for standby servers. Use 0 to disable.',
  ),
  'min_wal_size?': type('string | number.integer >= 32768').describe(
    'Minimum size to shrink the WAL to. WAL files are recycled rather than removed when below this size.',
  ),
  'max_wal_size?': type('string | number.integer >= 32768').describe(
    'Maximum size WAL can grow between checkpoints. Larger values improve write performance but increase crash recovery time.',
  ),
  'checkpoint_timeout?': type('string | number.integer >= 30 & number.integer <= 3600').describe(
    'Sets the maximum time between automatic WAL checkpoints.',
  ),
  'max_slot_wal_keep_size?': type('string | number.integer >= 0').describe(
    'Specifies the maximum size of WAL files that replication slots are allowed to retain. Use -1 for unlimited.',
  ),
  'wal_compression?': type("'off' | 'on' | 'lz4' | 'zstd'").describe(
    'Compress full-page writes in WAL. Reduces I/O at the cost of CPU. Options vary by PostgreSQL version.',
  ),
  'wal_buffers?': type('string | number.integer >= 32 & number.integer <= 262144').describe(
    'Sets the number of disk-page buffers in shared memory for WAL. A number without a unit is in 8 kB pages.',
  ),
  'max_replication_slots?': type(
    'string | number.integer >= 10 & number.integer <= 262143',
  ).describe(
    'Maximum number of replication slots. Standbys and logical replication each use slots.',
  ),
  'max_wal_senders?': type('string | number.integer >= 10 & number.integer <= 262143').describe(
    'Maximum number of simultaneously running WAL sender processes.',
  ),
  'max_logical_replication_workers?': type(
    'string | number.integer >= 0 & number.integer <= 262143',
  ).describe('Maximum number of logical replication workers for subscriptions on this server.'),
  'max_repack_replication_slots?': type(
    'string | number.integer >= 0 & number.integer <= 262143',
  ).describe(
    'Replication slots reserved for REPACK CONCURRENTLY, separate from max_replication_slots. Postgres 19 and later.',
  ),
  'max_sync_workers_per_subscription?': type(
    'string | number.integer >= 0 & number.integer <= 262143',
  ).describe('Maximum number of table synchronization workers per subscription.'),
  'logical_decoding_work_mem?': type('string | number.integer >= 64').describe(
    'Maximum memory used for logical decoding before changes spill to disk.',
  ),
  'autovacuum_max_workers?': type('string | number.integer >= 1').describe(
    'Maximum number of autovacuum worker processes that can run at the same time. Workers share a single cost-limit budget, so raising this alone may not speed up vacuuming.',
  ),
  'autovacuum_max_parallel_workers?': type(
    'string | number.integer >= 0 & number.integer <= 1024',
  ).describe(
    'Maximum number of parallel workers a single autovacuum worker can use. 0 (the default) turns parallel autovacuum off. Postgres 19 and later.',
  ),
  'autovacuum_naptime?': type('string | number.integer >= 1').describe(
    'Minimum delay between autovacuum runs. Lower values make autovacuum check for work more frequently.',
  ),
  'autovacuum_work_mem?': type('string | number.integer >= 1024').describe(
    'Maximum memory each autovacuum worker uses to track dead tuples. Higher values reduce repeated index-vacuum passes on large tables. Use -1 to fall back to maintenance_work_mem.',
  ),
  'autovacuum_vacuum_scale_factor?': type('string | number >= 0').describe(
    "Fraction of a table's rows that must change before autovacuum runs. Lower values vacuum large tables more frequently.",
  ),
  'autovacuum_analyze_scale_factor?': type('string | number >= 0').describe(
    "Fraction of a table's rows that must change before autovacuum runs ANALYZE to refresh planner statistics.",
  ),
  'autovacuum_vacuum_insert_scale_factor?': type('string | number >= 0').describe(
    "Fraction of a table's rows that must be inserted before autovacuum runs. Helps vacuum insert-heavy, rarely-updated tables.",
  ),
  'autovacuum_vacuum_threshold?': type(
    'string | number.integer >= 0 & number.integer <= 2147483647',
  ).describe('Minimum number of tuple updates or deletes prior to vacuum.'),
  'autovacuum_analyze_threshold?': type(
    'string | number.integer >= 0 & number.integer <= 2147483647',
  ).describe('Minimum number of tuple inserts, updates, or deletes prior to analyze.'),
  'autovacuum_vacuum_insert_threshold?': type(
    'string | number.integer >= -1 & number.integer <= 2147483647',
  ).describe('Minimum number of tuple inserts prior to vacuum, or -1 to disable insert vacuums.'),
  'autovacuum_freeze_max_age?': type(
    'string | number.integer >= 100000 & number.integer <= 2000000000',
  ).describe('Age at which to autovacuum a table to prevent transaction ID wraparound.'),
  'autovacuum_vacuum_cost_limit?': type('string | number.integer >= 1').describe(
    'Cost-accounting limit shared across all autovacuum workers before they pause. Use -1 to inherit vacuum_cost_limit.',
  ),
  'autovacuum_vacuum_cost_delay?': type('string | number.integer >= 0').describe(
    'Time autovacuum sleeps when the cost limit is reached. Lower values speed up vacuuming at the cost of more I/O.',
  ),
  'vacuum_cost_delay?': type('string | number.integer >= 0 & number.integer <= 100').describe(
    'Time in milliseconds a manual VACUUM sleeps when its cost limit is exceeded. 0 disables cost-based delay.',
  ),
  'log_min_duration_statement?': type(
    'string | number.integer >= -1 & number.integer <= 2147483647',
  ).describe(
    'Logs statements that run at least this many milliseconds. 0 logs all statements; -1 disables.',
  ),
  'log_temp_files?': type('string | number.integer >= -1 & number.integer <= 2147483647').describe(
    'Logs temporary files of at least this size in kilobytes. 0 logs all temporary files; -1 disables.',
  ),
  'log_lock_waits?': type("'on' | 'off'").describe(
    'Logs a message when a session waits longer than deadlock_timeout to acquire a lock.',
  ),
  'log_parameter_max_length?': type(
    'string | number.integer >= -1 & number.integer <= 1073741823',
  ).describe(
    'Maximum bytes of each bind parameter value logged with statements. 0 disables; -1 logs values in full.',
  ),
  'track_activity_query_size?': type(
    'string | number.integer >= 100 & number.integer <= 1048576',
  ).describe(
    'Bytes reserved to store the text of the currently running command of each session, shown in pg_stat_activity.',
  ),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe(
    'Postgres [runtime configuration](https://www.postgresql.org/docs/current/runtime-config.html) configuration.',
  )

export type PgConfig = typeof PgConfigSchema.infer

export const PgBouncerConfigSchema = type({
  '[string]': type('string').describe('Any PgBouncer configuration parameter.'),
}).describe(
  'PgBouncer [runtime configuration](https://www.pgbouncer.org/config.html) configuration.',
)

export type PgBouncerConfig = typeof PgBouncerConfigSchema.infer

export const PgStorageSizeSchema = type('number.integer').describe(
  'The storage size, in GiB, which must be supported by the specified `size`.',
)

export type PgStorageSize = typeof PgStorageSizeSchema.infer

export const PgSizeSchema = type
  .enumerated(
    'c6gd.large',
    'c6gd.xlarge',
    'c6gd.2xlarge',
    'c6gd.4xlarge',
    'c6gd.8xlarge',
    'c6gd.16xlarge',
    'i7i.large',
    'i7i.xlarge',
    'i7i.2xlarge',
    'i7i.4xlarge',
    'i7i.8xlarge',
    'i7i.12xlarge',
    'i7i.16xlarge',
    'i7i.24xlarge',
    'i7ie.large',
    'i7ie.xlarge',
    'i7ie.2xlarge',
    'i7ie.3xlarge',
    'i7ie.6xlarge',
    'i7ie.12xlarge',
    'i7ie.18xlarge',
    'i7ie.24xlarge',
    'i8g.large',
    'i8g.xlarge',
    'i8g.2xlarge',
    'i8g.4xlarge',
    'i8g.8xlarge',
    'i8g.16xlarge',
    'i8g.24xlarge',
    'i8ge.large',
    'i8ge.xlarge',
    'i8ge.2xlarge',
    'i8ge.3xlarge',
    'i8ge.6xlarge',
    'i8ge.12xlarge',
    'i8ge.18xlarge',
    'i8ge.24xlarge',
    'm6gd.large',
    'm6gd.xlarge',
    'm6gd.2xlarge',
    'm6gd.4xlarge',
    'm6gd.8xlarge',
    'm6gd.16xlarge',
    'm6id.large',
    'm6id.xlarge',
    'm6id.2xlarge',
    'm6id.4xlarge',
    'm6id.8xlarge',
    'm6id.16xlarge',
    'm8gd.large',
    'm8gd.xlarge',
    'm8gd.2xlarge',
    'm8gd.4xlarge',
    'm8gd.8xlarge',
    'm8gd.16xlarge',
    'r6gd.medium',
    'r6gd.large',
    'r6gd.xlarge',
    'r6gd.2xlarge',
    'r6gd.4xlarge',
    'r6gd.8xlarge',
    'r6gd.12xlarge',
    'r6gd.16xlarge',
    'r6id.large',
    'r6id.xlarge',
    'r6id.2xlarge',
    'r6id.4xlarge',
    'r6id.8xlarge',
    'r6id.12xlarge',
    'r6id.16xlarge',
    'r6id.24xlarge',
    'r6id.32xlarge',
    'r8gd.medium',
    'r8gd.large',
    'r8gd.xlarge',
    'r8gd.2xlarge',
    'r8gd.4xlarge',
    'r8gd.8xlarge',
    'r8gd.12xlarge',
    'r8gd.16xlarge',
    'r8gd.24xlarge',
    'r8gd.48xlarge',
    'c4a-highmem-lssd-4',
    'c4a-highmem-lssd-8',
    'c4a-highmem-lssd-16',
    'c4a-highmem-lssd-32',
    'c4a-highmem-lssd-48',
    'c4a-highmem-lssd-64',
    'c4a-highmem-lssd-72',
    'c4a-standard-lssd-4',
    'c4a-standard-lssd-8',
    'c4a-standard-lssd-16',
    'c4a-standard-lssd-32',
    'c4a-standard-lssd-48',
    'c4a-standard-lssd-64',
    'c4a-standard-lssd-72',
    'c4-highmem-lssd-4',
    'c4-highmem-lssd-8',
    'c4-highmem-lssd-16',
    'c4-highmem-lssd-24',
    'c4-highmem-lssd-32',
    'c4-highmem-lssd-48',
    'c4-highmem-lssd-96',
    'c4-highmem-lssd-144',
    'c4-highmem-lssd-192',
    'c4-highmem-lssd-288',
    'c4-standard-lssd-4',
    'c4-standard-lssd-8',
    'c4-standard-lssd-16',
    'c4-standard-lssd-24',
    'c4-standard-lssd-32',
    'c4-standard-lssd-48',
    'c4-standard-lssd-96',
    'c4-standard-lssd-144',
    'c4-standard-lssd-192',
    'c4-standard-lssd-288',
    'c4d-highmem-lssd-8',
    'c4d-highmem-lssd-16',
    'c4d-highmem-lssd-32',
    'c4d-highmem-lssd-48',
    'c4d-highmem-lssd-64',
    'c4d-highmem-lssd-96',
    'c4d-highmem-lssd-192',
    'c4d-highmem-lssd-384',
    'c4d-standard-lssd-8',
    'c4d-standard-lssd-16',
    'c4d-standard-lssd-32',
    'c4d-standard-lssd-48',
    'c4d-standard-lssd-64',
    'c4d-standard-lssd-96',
    'c4d-standard-lssd-192',
    'c4d-standard-lssd-384',
    'c3-standard-lssd-4',
    'c3-standard-lssd-8',
    'c3-standard-lssd-22',
    'c3-standard-lssd-44',
    'c3-standard-lssd-88',
    'c3-standard-lssd-176',
    'c3d-highmem-lssd-8',
    'c3d-highmem-lssd-16',
    'c3d-highmem-lssd-30',
    'c3d-highmem-lssd-60',
    'c3d-highmem-lssd-90',
    'c3d-highmem-lssd-180',
    'c3d-highmem-lssd-360',
    'c3d-standard-lssd-8',
    'c3d-standard-lssd-16',
    'c3d-standard-lssd-30',
    'c3d-standard-lssd-60',
    'c3d-standard-lssd-90',
    'c3d-standard-lssd-180',
    'c3d-standard-lssd-360',
    'z3-highmem-highlssd-8',
    'z3-highmem-highlssd-16',
    'z3-highmem-highlssd-22',
    'z3-highmem-highlssd-32',
    'z3-highmem-highlssd-44',
    'z3-highmem-highlssd-88',
    'z3-highmem-standardlssd-14',
    'z3-highmem-standardlssd-22',
    'z3-highmem-standardlssd-44',
    'z3-highmem-standardlssd-88',
    'z3-highmem-standardlssd-176',
    'n2-highmem-2xlssd-4',
    'n2-highmem-2xlssd-8',
    'n2-highmem-2xlssd-16',
    'n2-highmem-2xlssd-32',
    'n2-highmem-2xlssd-48',
    'n2-highmem-2xlssd-64',
    'n2-highmem-2xlssd-96',
    'n2-standard-2xlssd-4',
    'n2-standard-2xlssd-8',
    'n2-standard-2xlssd-16',
    'n2-standard-2xlssd-32',
    'n2-standard-2xlssd-48',
    'n2-standard-2xlssd-64',
    'n2-standard-2xlssd-96',
    'n2-highmem-4xlssd-2',
    'n2-highmem-4xlssd-4',
    'n2-highmem-4xlssd-8',
    'n2-highmem-4xlssd-16',
    'n2-highmem-4xlssd-32',
    'n2-highmem-4xlssd-48',
    'n2-highmem-8xlssd-2',
    'n2-highmem-8xlssd-4',
    'n2-highmem-8xlssd-8',
    'n2-highmem-8xlssd-16',
    'n2-highmem-8xlssd-32',
    'n2-highmem-16xlssd-2',
    'n2-highmem-16xlssd-4',
    'n2-highmem-16xlssd-8',
    'n2-highmem-16xlssd-16',
  )
  .describe('The VM size for a Postgres service.')

export type PgSize = typeof PgSizeSchema.infer

export const PgHaTypeSchema = type("'none' | 'async' | 'sync'").describe(
  'Type of high availability: “none” for no replication, “async” for asynchronous replication to a single standby, and “sync” for synchronous replication to the number of standbys in `standbyCount` (two by default).',
)

export type PgHaType = typeof PgHaTypeSchema.infer

export const PgStandbyCountSchema = type('0 | 1 | 2').describe(
  'Number of hot standby instances. Accepted values and defaults depend on `haType`:\n- “none”: 0 (default)\n- “async”: 1 (default)\n- “sync”: 1, or 2 (default)\n\nWhen `haType` is updated without `standbyCount`, the default for the new `haType` applies.',
)

export type PgStandbyCount = typeof PgStandbyCountSchema.infer

export const PgProviderSchema = type("'aws' | 'gcp'").describe(
  'The cloud provider for a Postgres service.',
)

export type PgProvider = typeof PgProviderSchema.infer

export const PgRegionSchema = type('string').describe('The cloud region for a Postgres service.')

export type PgRegion = typeof PgRegionSchema.infer

export const PgVersionSchema = type("'19' | '18' | '17'")

export type PgVersion = typeof PgVersionSchema.infer

export const PgTagsSchema = type(type(ResourceTagsV1Schema).array())
  .and(type('unknown[] <= 50'))
  .describe(
    'Tags associated with the Postgres service. Tag keys starting with “chc_” are reserved for internal use.',
  )

export type PgTags = typeof PgTagsSchema.infer

export const PgDeletionProtectionPropertySchema = type('boolean').describe(
  'When true, the service cannot be deleted until deletion protection is turned off. Only available for organizations with deletion protection enabled.',
)

export type PgDeletionProtectionProperty = typeof PgDeletionProtectionPropertySchema.infer

export const PgNamePropertySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    'Name of the Postgres service. Alphanumerical string with whitespaces up to 50 characters.',
  )

export type PgNameProperty = typeof PgNamePropertySchema.infer

export const PgIdPropertySchema = type('string.uuid')

export type PgIdProperty = typeof PgIdPropertySchema.infer

export const PgStatePropertySchema = type(
  "'creating' | 'restarting' | 'running' | 'replaying_wal' | 'restoring_backup' | 'finalizing_restore' | 'unavailable' | 'stopped' | 'deleting'",
).describe('Current state of the service')

export type PgStateProperty = typeof PgStatePropertySchema.infer

export const PgIsPrimaryPropertySchema = type('boolean').describe(
  'True if this service is the primary service in the data warehouse',
)

export type PgIsPrimaryProperty = typeof PgIsPrimaryPropertySchema.infer

export const PgCreatedAtPropertySchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type PgCreatedAtProperty = typeof PgCreatedAtPropertySchema.infer

export const BasePostgresServiceSchema = type({
  'name?': PgNamePropertySchema,
  'provider?': PgProviderSchema,
  'region?': PgRegionSchema,
  'postgresVersion?': PgVersionSchema,
  'size?': PgSizeSchema,
  'haType?': PgHaTypeSchema,
  'standbyCount?': PgStandbyCountSchema,
  'tags?': PgTagsSchema,
})

export type BasePostgresService = typeof BasePostgresServiceSchema.infer

export const PostgresServiceSchema = type({
  'name?': PgNamePropertySchema,
  'provider?': PgProviderSchema,
  'region?': PgRegionSchema,
  'postgresVersion?': PgVersionSchema,
  'size?': PgSizeSchema,
  'haType?': PgHaTypeSchema,
  'standbyCount?': PgStandbyCountSchema,
  'tags?': PgTagsSchema,
  'ipAccessList?': type(PostgresIpAccessListEntrySchema)
    .array()
    .describe(
      'IPv4 access rules shown in the console. IPv6 rules are not included. Returned when reading or configuring access; omitted from other service updates.',
    ),
  'id?': PgIdPropertySchema,
  'storageSize?': PgStorageSizeSchema,
  'state?': PgStatePropertySchema,
  'createdAt?': PgCreatedAtPropertySchema,
  'isPrimary?': PgIsPrimaryPropertySchema,
  'connectionString?': type('string').describe(
    'Connection string to the Postgres service. Embeds the service password, so it is only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.',
  ),
  'username?': type('string').describe('Username for the Postgres service'),
  'password?': type('string').describe(
    'Password for the Postgres service. Only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.',
  ),
  'hostname?': type('string').describe('Hostname for the Postgres service'),
  'deletionProtection?': PgDeletionProtectionPropertySchema,
  'earliestRestoreTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Earliest point in time the service can be restored to with the restore endpoint. ISO-8601. Only present for a primary service once its first backup has completed.',
  ),
})

export type PostgresService = typeof PostgresServiceSchema.infer

export const PostgresServicePostRequestSchema = type({
  name: PgNamePropertySchema,
  provider: PgProviderSchema,
  region: PgRegionSchema,
  'postgresVersion?': PgVersionSchema,
  size: PgSizeSchema,
  'haType?': PgHaTypeSchema,
  'standbyCount?': PgStandbyCountSchema,
  'tags?': PgTagsSchema,
  'ipAccessList?': type(PostgresIpAccessListEntrySchema)
    .array()
    .describe(
      'IPv4 TCP access rules to apply when creating the service. Omit to allow all IPv4 and IPv6 addresses on Postgres (5432) and PgBouncer (6432). Provide an empty list to block public access. When provided, only these rules are allowed; include separate rules for each required port.',
    ),
  'pgConfig?': PgConfigSchema,
  'pgBouncerConfig?': PgBouncerConfigSchema,
})

export type PostgresServicePostRequest = typeof PostgresServicePostRequestSchema.infer

export const PostgresServicePatchRequestSchema = type({
  'ipAccessList?': PostgresIpAccessListPatchSchema,
  'name?': PgNamePropertySchema,
  'size?': PgSizeSchema,
  'haType?': PgHaTypeSchema,
  'standbyCount?': PgStandbyCountSchema,
  'tags?': PgTagsSchema,
  'deletionProtection?': PgDeletionProtectionPropertySchema,
})

export type PostgresServicePatchRequest = typeof PostgresServicePatchRequestSchema.infer

export const PgPitrRestoreTargetPropertySchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The point in time at which to recover, as either date/time, named restore point, or a specific transaction ID.',
)

export type PgPitrRestoreTargetProperty = typeof PgPitrRestoreTargetPropertySchema.infer

export const PgPasswordSchema = type(
  type(type('unknown').narrow((data) => typeof data !== 'string' || /[a-z]/.test(data))).and(
    type('unknown').narrow((data) => typeof data !== 'string' || /[A-Z]/.test(data)),
  ),
)
  .and(type('unknown').narrow((data) => typeof data !== 'string' || /[0-9]/.test(data)))
  .describe(
    'Optional password. If not provided a new password is generated and provided in the response. Must contain:\n\n* At least one lowercase letter\n* At least one uppercase letter\n* At least one digit\n',
  )

export type PgPassword = typeof PgPasswordSchema.infer

export const PostgresServiceRestoreRequestSchema = type({
  name: PgNamePropertySchema,
  restoreTarget: PgPitrRestoreTargetPropertySchema,
  'pgConfig?': PgConfigSchema,
  'pgBouncerConfig?': PgBouncerConfigSchema,
  'tags?': PgTagsSchema,
})

export type PostgresServiceRestoreRequest = typeof PostgresServiceRestoreRequestSchema.infer

export const PostgresServiceSetPasswordSchema = type({ 'password?': PgPasswordSchema })

export type PostgresServiceSetPassword = typeof PostgresServiceSetPasswordSchema.infer

export const PostgresServicePasswordResourceSchema = type({
  'password?': type('string').describe(
    "New Postgres superuser password. Provided only if there was no 'password' in the request.",
  ),
})

export type PostgresServicePasswordResource = typeof PostgresServicePasswordResourceSchema.infer

export const PostgresServiceListItemSchema = type({
  'name?': PgNamePropertySchema,
  'provider?': PgProviderSchema,
  'region?': PgRegionSchema,
  'postgresVersion?': PgVersionSchema,
  'size?': PgSizeSchema,
  'haType?': PgHaTypeSchema,
  'standbyCount?': PgStandbyCountSchema,
  'tags?': PgTagsSchema,
  'id?': PgIdPropertySchema,
  'state?': PgStatePropertySchema,
  'createdAt?': PgCreatedAtPropertySchema,
  'isPrimary?': PgIsPrimaryPropertySchema,
  'deletionProtection?': PgDeletionProtectionPropertySchema,
})

export type PostgresServiceListItem = typeof PostgresServiceListItemSchema.infer

export const PostgresServiceSetStateSchema = type({
  'command?': type("'restart' | 'promote' | 'switchover'").describe(
    'Postgres status, which initiates a process.',
  ),
})

export type PostgresServiceSetState = typeof PostgresServiceSetStateSchema.infer

export const PostgresServiceReadReplicaRequestSchema = type({
  name: PgNamePropertySchema,
  'pgConfig?': PgConfigSchema,
  'pgBouncerConfig?': PgBouncerConfigSchema,
  'tags?': PgTagsSchema,
})

export type PostgresServiceReadReplicaRequest = typeof PostgresServiceReadReplicaRequestSchema.infer

export const PostgresInstanceConfigSchema = type({
  pgConfig: PgConfigSchema,
  pgBouncerConfig: PgBouncerConfigSchema,
})

export type PostgresInstanceConfig = typeof PostgresInstanceConfigSchema.infer

export const PostgresInstanceUpdateConfigResponseSchema = type({
  pgConfig: PgConfigSchema,
  pgBouncerConfig: PgBouncerConfigSchema,
  'message?': type('string').describe(
    'Informational message about the configuration update, such as restart requirements.',
  ),
})

export type PostgresInstanceUpdateConfigResponse =
  typeof PostgresInstanceUpdateConfigResponseSchema.infer

export const PostgresPrivateEndpointVpcEndpointSchema = type({
  vpcEndpointId: type('string')
    .and(/^vpce-[0-9a-f]{17}$/)
    .describe('ID of the AWS VPC endpoint that is allowed to connect.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Optional description of the VPC endpoint.'),
})

export type PostgresPrivateEndpointVpcEndpoint =
  typeof PostgresPrivateEndpointVpcEndpointSchema.infer

export const PostgresPrivateEndpointPortSchema = type({
  port: type('number.integer').describe('Port exposed by the endpoint service.'),
  targetPort: type('number.integer').describe('Port on the Postgres service it forwards to.'),
})

export type PostgresPrivateEndpointPort = typeof PostgresPrivateEndpointPortSchema.infer

export const PostgresPrivateEndpointSchema = type({
  state: type('string').describe(
    "State of the private endpoint service: one of 'creating', 'available', 'deleting'. More states may be added. It is `creating` for about 5 to 10 minutes after creation, then `available`.",
  ),
  'endpointServiceName?': type('string').describe(
    'Name of the AWS endpoint service. Use it as the service name when creating a VPC endpoint. Omitted until the service is created.',
  ),
  'endpointServiceId?': type('string').describe(
    'ID of the AWS endpoint service. Omitted until the service is created.',
  ),
  'privateHostname?': type('string').describe(
    'Hostname that resolves to the Postgres service from an approved VPC endpoint. Omitted until the service is available.',
  ),
  'privateDnsName?': type('string').describe(
    'Private DNS name of the endpoint service. Omitted until it is assigned.',
  ),
  'privateDnsVerificationState?': type('string').describe(
    'Verification state of the private DNS name. Omitted until it is assigned.',
  ),
  ipAddressType: type('string').describe('IP address type of the endpoint service.'),
  ports: type(PostgresPrivateEndpointPortSchema)
    .array()
    .describe('Ports the endpoint service forwards.'),
  supportedRegions: type('string[]').describe(
    'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
  ),
  allowedVpcEndpoints: type(PostgresPrivateEndpointVpcEndpointSchema)
    .array()
    .describe('VPC endpoints approved to connect.'),
})

export type PostgresPrivateEndpoint = typeof PostgresPrivateEndpointSchema.infer

export const PostgresPrivateEndpointPostRequestSchema = type({
  'supportedRegions?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
    ),
})

export type PostgresPrivateEndpointPostRequest =
  typeof PostgresPrivateEndpointPostRequestSchema.infer

export const PostgresPrivateEndpointPatchRequestSchema = type({
  'allowedVpcEndpoints?': type(type(PostgresPrivateEndpointVpcEndpointSchema).array())
    .and(type('unknown[] <= 50'))
    .describe(
      'Full replacement of the approved VPC endpoints: endpoints not listed are no longer allowed to connect. Each endpoint ID must be unique.',
    ),
  'supportedRegions?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Full replacement of the supported regions. AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
    ),
})

export type PostgresPrivateEndpointPatchRequest =
  typeof PostgresPrivateEndpointPatchRequestSchema.infer

export const PostgresBackupSchema = type({
  key: type('string').describe('Identifier of the base backup.'),
  status: type('string').describe(
    'Status of the backup. Only completed backups are listed, so this is always `ready`.',
  ),
  lastModified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Time the backup finished. ISO-8601. This is not the earliest point a service can be restored to; use `earliestRestoreTime` on the Postgres service for that.',
  ),
})

export type PostgresBackup = typeof PostgresBackupSchema.infer

export const PostgresMetricDataPointSchema = type({
  timestamp: type('number.integer').describe('Bucket start time as a Unix timestamp in seconds.'),
  value: type('number').describe('Metric value for the bucket.'),
})

export type PostgresMetricDataPoint = typeof PostgresMetricDataPointSchema.infer

export const PostgresMetricSeriesSchema = type({
  label: type('string').describe(
    'Distinguishing label for this series within the metric (for example a CPU mode, a database name, a wait event such as "Lock:relation", or "Reads").',
  ),
  dataPoints: type(PostgresMetricDataPointSchema)
    .array()
    .describe('Time-ordered data points, one per bucket.'),
})

export type PostgresMetricSeries = typeof PostgresMetricSeriesSchema.infer

export const PostgresMetricSchema = type({
  key: type('string').describe(
    'Stable metric identifier (for example cpu_usage, connection_count, cache_hit_ratio, active_sessions_by_wait).',
  ),
  name: type('string').describe('Human-readable metric name.'),
  unit: type('string').describe('Unit of the metric values (for example %, IOPS, bytes/s, count).'),
  description: type('string').describe('Human-readable description of what the metric measures.'),
  series: type(PostgresMetricSeriesSchema)
    .array()
    .describe('One series per label dimension of the metric.'),
})

export type PostgresMetric = typeof PostgresMetricSchema.infer

export const PostgresMetricsSchema = type({
  metrics: type(PostgresMetricSchema)
    .array()
    .describe('Available metrics, each with its bucketed time series.'),
})

export type PostgresMetrics = typeof PostgresMetricsSchema.infer

export const PostgresSlowQueryPatternSchema = type({
  queryId: type('string').describe('Stable identifier for the query pattern (normalized SQL).'),
  queryText: type('string').describe(
    'Normalized query text with literals replaced by placeholders.',
  ),
  dbName: type('string').describe('Database the query ran in.'),
  dbUser: type('string').describe('Database user that executed the query.'),
  dbOperation: type('string').describe(
    'Top-level SQL operation type (for example, SELECT, INSERT, UPDATE, DELETE, UTILITY).',
  ),
  app: type('string').describe(
    'Value of the Postgres `application_name` for executions matching this pattern.',
  ),
  callCount: type('number.integer').describe('Number of times the pattern executed in the window.'),
  errorCount: type('number.integer').describe(
    'Number of executions of the pattern that raised an error.',
  ),
  totalDurationUs: type('number.integer').describe(
    'Total execution time across all calls, in microseconds.',
  ),
  avgDurationUs: type('number').describe('Average execution time per call, in microseconds.'),
  maxDurationUs: type('number.integer').describe(
    'Maximum execution time of any call, in microseconds.',
  ),
  p50DurationUs: type('number').describe('50th percentile execution time, in microseconds.'),
  p95DurationUs: type('number').describe('95th percentile execution time, in microseconds.'),
  p99DurationUs: type('number').describe('99th percentile execution time, in microseconds.'),
  totalRows: type('number.integer').describe(
    'Total number of rows returned or affected across all calls.',
  ),
  totalSharedBlksRead: type('number.integer').describe(
    'Total shared buffer blocks read from disk (cache misses) across all calls.',
  ),
  totalSharedBlksHit: type('number.integer').describe(
    'Total shared buffer blocks hit (cache hits) across all calls.',
  ),
  totalCpuTimeUs: type('number.integer').describe(
    'Total CPU time across all calls, in microseconds.',
  ),
  totalWalBytes: type('number.integer').describe(
    'Total WAL (write-ahead log) bytes generated across all calls.',
  ),
})

export type PostgresSlowQueryPattern = typeof PostgresSlowQueryPatternSchema.infer

export const PostgresQueryExecutionSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Execution timestamp (RFC 3339).'),
  queryId: type('string').describe('Stable identifier for the query pattern.'),
  dbName: type('string').describe('Database the query ran in.'),
  dbUser: type('string').describe('Database user that executed the query.'),
  dbOperation: type('string').describe('Top-level SQL operation type.'),
  app: type('string').describe('Value of the Postgres `application_name` for this execution.'),
  queryText: type('string').describe('Normalized query text for this execution.'),
  pid: type('string').describe('Postgres backend process ID that executed the query.'),
  durationUs: type('number.integer').describe('Execution duration in microseconds.'),
  rows: type('number.integer').describe('Rows returned or affected.'),
  sharedBlksHit: type('number.integer').describe('Shared buffer blocks hit.'),
  sharedBlksRead: type('number.integer').describe('Shared buffer blocks read from disk.'),
  sharedBlksWritten: type('number.integer').describe('Shared buffer blocks written.'),
  sharedBlksDirtied: type('number.integer').describe('Shared buffer blocks dirtied.'),
  sharedBlkReadTimeUs: type('number.integer').describe(
    'Time spent reading shared blocks, in microseconds.',
  ),
  sharedBlkWriteTimeUs: type('number.integer').describe(
    'Time spent writing shared blocks, in microseconds.',
  ),
  localBlksHit: type('number.integer').describe('Local buffer blocks hit (temp tables).'),
  localBlksRead: type('number.integer').describe('Local buffer blocks read (temp tables).'),
  localBlksWritten: type('number.integer').describe('Local buffer blocks written (temp tables).'),
  localBlksDirtied: type('number.integer').describe('Local buffer blocks dirtied (temp tables).'),
  tempBlksRead: type('number.integer').describe('Temp blocks read (spills to disk).'),
  tempBlksWritten: type('number.integer').describe('Temp blocks written (spills to disk).'),
  tempBlkReadTimeUs: type('number.integer').describe(
    'Time spent reading temp blocks, in microseconds.',
  ),
  tempBlkWriteTimeUs: type('number.integer').describe(
    'Time spent writing temp blocks, in microseconds.',
  ),
  walRecords: type('number.integer').describe('Number of WAL records produced.'),
  walBytes: type('number.integer').describe('Number of WAL bytes produced.'),
  walFpi: type('number.integer').describe('Number of WAL full-page images produced.'),
  cpuUserTimeUs: type('number.integer').describe('CPU time spent in user mode, in microseconds.'),
  cpuSysTimeUs: type('number.integer').describe('CPU time spent in kernel mode, in microseconds.'),
  jitFunctions: type('number.integer').describe('Number of JIT-compiled functions.'),
  jitGenerationTimeUs: type('number.integer').describe('JIT generation time, in microseconds.'),
  jitInliningTimeUs: type('number.integer').describe('JIT inlining time, in microseconds.'),
  jitOptimizationTimeUs: type('number.integer').describe('JIT optimization time, in microseconds.'),
  jitEmissionTimeUs: type('number.integer').describe('JIT emission time, in microseconds.'),
  jitDeformTimeUs: type('number.integer').describe('JIT deform time, in microseconds.'),
  parallelWorkersPlanned: type('number.integer').describe(
    'Parallel workers planned for this execution.',
  ),
  parallelWorkersLaunched: type('number.integer').describe(
    'Parallel workers actually launched for this execution.',
  ),
  'errMessage?': type('string').describe('Error message if the execution raised an error.'),
  'errSqlstate?': type('string').describe(
    'Postgres SQLSTATE code if the execution raised an error.',
  ),
  'errElevel?': type('number.integer').describe(
    'Postgres error severity level if the execution raised an error.',
  ),
  serverRole: type('string').describe(
    'Role of the server that executed the query (for example, primary or standby).',
  ),
  'traceId?': type('string').describe('OpenTelemetry trace ID associated with the execution.'),
  'spanId?': type('string').describe('OpenTelemetry span ID associated with the execution.'),
})

export type PostgresQueryExecution = typeof PostgresQueryExecutionSchema.infer

export const PostgresSlowQueryPatternDetailSchema = type({
  'aggregate?': PostgresSlowQueryPatternSchema,
  recentExecutions: type(PostgresQueryExecutionSchema)
    .array()
    .describe('Recent individual executions matching the pattern.'),
})

export type PostgresSlowQueryPatternDetail = typeof PostgresSlowQueryPatternDetailSchema.infer

export const PostgresLogEntrySchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the entry was logged (RFC 3339).'),
  severity: type('string').describe(
    'PostgreSQL severity of the entry (for example, LOG, WARNING, ERROR, FATAL, PANIC).',
  ),
  body: type('string').describe(
    'Raw log entry body as emitted by PostgreSQL. Structured bodies are returned as a JSON-encoded string.',
  ),
})

export type PostgresLogEntry = typeof PostgresLogEntrySchema.infer

export const PostgresBlockingQuerySchema = type({
  database: type('string').describe('Database of the waiting sessions.'),
  blockedQueryId: type('string').describe(
    'Query ID of the waiting statement, as in slow query patterns. Empty when Postgres had none yet; the group is then a single waiting session.',
  ),
  blockedQuery: type('string').describe(
    'Normalized text of the waiting statement from Query Insights. Empty when no text is available.',
  ),
  blockedUsers: type('string[]').describe('Database users of the waiting sessions (up to 10).'),
  blockedApps: type('string[]').describe(
    'Non-empty `application_name` values of the waiting sessions (up to 10).',
  ),
  blockedPids: type('number.integer[]').describe(
    'Process IDs of the waiting sessions, most recently seen first (up to 10).',
  ),
  lockType: type('string').describe(
    'Postgres lock type waited on at the latest sample (for example, relation, tuple, transactionid, advisory).',
  ),
  blockedMode: type('string').describe(
    'Lock mode requested by the waiting session at the latest sample (for example, ShareLock).',
  ),
  blockingDatabase: type('string').describe(
    'Database of the blocking session. Empty for a prepared transaction.',
  ),
  blockingQueryId: type('string').describe(
    'Query ID of the blocking statement. Empty when the blocker had none; the group is then a single blocking session.',
  ),
  blockingQuery: type('string').describe(
    'Normalized text of the blocking statement from Query Insights. Empty when no text is available.',
  ),
  blockingUsers: type('string[]').describe('Database users of the blocking sessions (up to 10).'),
  blockingApps: type('string[]').describe(
    'Non-empty `application_name` values of the blocking sessions (up to 10).',
  ),
  blockingPids: type('number.integer[]').describe(
    'Process IDs of the blocking sessions, most recently seen first (up to 10). A prepared transaction reports 0.',
  ),
  blockingPrepared: type('boolean').describe(
    'True when the blocker is a prepared transaction, which has no session.',
  ),
  blockingInternal: type('boolean').describe(
    'True when the blocker is a session the service uses internally, for example for monitoring or replication. Its query text is not returned.',
  ),
  latestBlockingState: type('string').describe(
    'State of the blocking session at the latest sample (for example, active, idle in transaction).',
  ),
  latestBlockingXactSeconds: type('number | null').describe(
    'Age of the blocking transaction at the latest sample, in seconds. `null` when not reported, as for a prepared transaction.',
  ),
  latestBlockingBackendType: type('string').describe(
    'Postgres backend type of the blocker at the latest sample (for example, client backend, autovacuum worker).',
  ),
  blockingSeenWaiting: type('boolean').describe(
    'True when the blocker was itself waiting on a lock in at least one sample.',
  ),
  sessions: type('number.integer').describe('Number of distinct waiting sessions in the group.'),
  samples: type('number.integer').describe('Number of samples in which the group was seen.'),
  longestWaitSeconds: type('number | null').describe(
    'Longest observed wait of a waiting session, in seconds. `null` when no sample reported how long the session had waited.',
  ),
  lastSeen: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time of the latest sample (RFC 3339).'),
})

export type PostgresBlockingQuery = typeof PostgresBlockingQuerySchema.infer

export const UpgradeWindowSchema = type({
  weekday: type('number.integer >= 0 & number.integer <= 6').describe(
    'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
  ),
  startHourUtc: type('0 | 6 | 12 | 18').describe(
    'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18.',
  ),
  duration: type('6').describe(
    'Length of the upgrade window in hours. Currently only a 6-hour window is supported.',
  ),
})

export type UpgradeWindow = typeof UpgradeWindowSchema.infer

export const UpgradeWindowPutRequestSchema = type({
  weekday: type('number.integer >= 0 & number.integer <= 6').describe(
    'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
  ),
  startHourUtc: type('0 | 6 | 12 | 18').describe(
    'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18. The upgrade window currently lasts 6 hours from this start time.',
  ),
})

export type UpgradeWindowPutRequest = typeof UpgradeWindowPutRequestSchema.infer

export const JwtProviderSchema = type({
  name: type('string')
    .and(/^[a-z0-9-]{1,59}$/)
    .narrow((data, ctx) => [...data].length <= 59 || ctx.mustBe('at most 59 characters'))
    .describe(
      'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
    ),
  issuer: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    ),
  audience: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    ),
  jwksUrl: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
    ),
  'rolesClaim?': type('string').describe(
    'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Absent when no roles claim is configured.',
  ),
})

export type JwtProvider = typeof JwtProviderSchema.infer

export const JwtProviderPostRequestSchema = type({
  name: type('string')
    .and(/^[a-z0-9-]{1,59}$/)
    .narrow((data, ctx) => [...data].length <= 59 || ctx.mustBe('at most 59 characters'))
    .describe(
      'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
    ),
  issuer: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    ),
  audience: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    ),
  jwksUrl: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
    ),
  'rolesClaim?': type('string').describe(
    'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Omit to configure no roles claim.',
  ),
})

export type JwtProviderPostRequest = typeof JwtProviderPostRequestSchema.infer

export const JwtProviderPutRequestSchema = type({
  issuer: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    ),
  audience: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    ),
  jwksUrl: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
    ),
  'rolesClaim?': type('string').describe(
    'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). The request replaces the whole provider configuration, so omitting this field removes an existing roles claim.',
  ),
})

export type JwtProviderPutRequest = typeof JwtProviderPutRequestSchema.infer

export const OrganizationPatchRequestSchema = type({
  'name?': type('string').describe('Name of the organization.'),
  'privateEndpoints?': OrganizationPrivateEndpointsPatchSchema,
  'enableCoreDumps?': type('boolean').describe(
    'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
  ),
})

export type OrganizationPatchRequest = typeof OrganizationPatchRequestSchema.infer

export const PublicPreviewPatchRequestSchema = type({
  enabled: type('boolean').describe('Whether the preview feature should be on.'),
})

export type PublicPreviewPatchRequest = typeof PublicPreviewPatchRequestSchema.infer

export const InstanceServiceQueryApiEndpointsPostRequestSchema = type({
  roles: type("'sql_console_read_only' | 'sql_console_admin'").array().describe('The roles'),
  openApiKeys: type('string[]').describe('The version of the service query endpoint'),
  'allowedOrigins?': type('string').describe(
    'The allowed origins as comma separated list of domains',
  ),
})

export type InstanceServiceQueryApiEndpointsPostRequest =
  typeof InstanceServiceQueryApiEndpointsPostRequestSchema.infer

export const ServicePostResponseSchema = type({
  'service?': ServiceSchema,
  'password?': type('string').describe('Password for the newly created service.'),
})

export type ServicePostResponse = typeof ServicePostResponseSchema.infer

export const ServicePostRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the service. Alphanumerical string with whitespaces up to 50 characters.'),
  provider: type("'aws' | 'gcp' | 'azure'").describe('Cloud provider'),
  region: type
    .enumerated(
      'ap-northeast-1',
      'ap-northeast-2',
      'ap-south-1',
      'ap-southeast-1',
      'ap-southeast-2',
      'ca-central-1',
      'eu-central-1',
      'eu-west-1',
      'eu-west-2',
      'il-central-1',
      'us-east-1',
      'us-east-2',
      'us-west-2',
      'us-east1',
      'us-central1',
      'europe-west2',
      'europe-west4',
      'asia-southeast1',
      'asia-northeast1',
      'eastus',
      'eastus2',
      'westus3',
      'germanywestcentral',
      'centralus',
    )
    .describe('Service region.'),
  'tier?': type("'development' | 'production'").describe(
    "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production'. Production services scale, Development are fixed size. Azure services don't support Development tier",
  ),
  ipAccessList: type(IpAccessListEntrySchema)
    .array()
    .describe('List of IP addresses allowed to access the service'),
  'minTotalMemoryGb?': type('number >= 24 & number <= 1068 & number % 12').describe(
    "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
  ),
  'maxTotalMemoryGb?': type('number >= 24 & number <= 1068 & number % 12').describe(
    "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
  ),
  'autoscalingMode?': type("'vertical' | 'horizontal'").describe(
    'Autoscaling mode. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
  ),
  'minReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
    'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
  ),
  'maxReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
    'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
  ),
  'numReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Fixed replica count for vertical autoscaling (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas.',
  ),
  'minReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
  ),
  'maxReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
  ),
  'idleScaling?': type('boolean').describe(
    'When set to true the service is allowed to scale down to zero when idle. True by default.',
  ),
  'idleTimeoutMinutes?': type('number').describe(
    'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
  ),
  'isReadonly?': type('boolean').describe(
    'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
  ),
  'dataWarehouseId?': type('string').describe('Data warehouse containing this service'),
  'backupId?': type('string.uuid').describe(
    "Optional backup ID used as an initial state for the new service. When used the region and the tier of the new instance must be the same as the values of the original instance. If the backup is stored in your organization's own bucket, `backupEncryptionConfig` is required; it must be omitted otherwise.",
  ),
  'backupEncryptionConfig?': BackupEncryptionConfigSchema,
  'privateEndpointIds?': type('string[]').describe(
    'DEPRECATED. To associate the service with private endpoints, first create the service, then use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field to modify private endpoints.',
  ),
  'privatePreviewTermsChecked?': type('boolean').describe(
    'Accept the private preview terms and conditions. It is only needed when creating the first service in the organization in case of a private preview',
  ),
  'releaseChannel?': type("'slow' | 'default' | 'fast'").describe(
    "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
  ),
  'byocId?': type('string').describe(
    "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
  ),
  'hasTransparentDataEncryption?': type('boolean').describe(
    'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
  ),
  'endpoints?': type(ServiceEndpointChangeSchema)
    .array()
    .describe('List of service endpoints to enable or disable'),
  'profile?': type('string').describe(
    "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization. Creating a 'v2-default' service needs Gen 2 enabled for the organization and included in its plan (SCALE or ENTERPRISE) or settings, an AWS region where Gen 2 is available, and no byocId (BYOC infrastructure is not supported). Gen 2 services use a fixed size: minReplicaMemoryGb must equal maxReplicaMemoryGb and the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas). Gen 2 services cannot idle: send idleScaling as false, since it defaults to true.",
  ),
  'complianceType?': type("'hipaa' | 'pci'").describe('Type of regulatory compliance for service.'),
  'tags?': type(type(ResourceTagsV1Schema).array())
    .and(type('unknown[] <= 50'))
    .describe('Tags associated with the service.'),
  'enableCoreDumps?': type('boolean').describe(
    'Enables the underlying infra for collecting core dumps. Default is enabled.',
  ),
  'deletionProtection?': type('boolean').describe(
    'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Default is false. Setting it to true requires the `control-plane:service:delete` permission granted for all services in the organization (not service by service), in addition to `control-plane:organization:create-service`.',
  ),
})

export type ServicePostRequest = typeof ServicePostRequestSchema.infer

export const ServicePatchRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the service. Alphanumerical string with whitespaces up to 50 characters.'),
  'ipAccessList?': IpAccessListPatchSchema,
  'privateEndpointIds?': InstancePrivateEndpointsPatchSchema,
  'releaseChannel?': type("'slow' | 'default' | 'fast'").describe(
    "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel. All services in a warehouse share one release channel, so changing it on one service changes it for all of them. Changing it through a secondary service also requires the `control-plane:service:manage` permission on the warehouse's primary service.",
  ),
  'endpoints?': type(ServiceEndpointChangeSchema)
    .array()
    .describe('List of service endpoints to change'),
  'transparentDataEncryptionKeyId?': type('string').describe('The id of the key to rotate'),
  'tags?': InstanceTagsPatchSchema,
  'enableCoreDumps?': type('boolean').describe(
    'If true, the underlying infra is enabled for collecting core dumps.',
  ),
  'deletionProtection?': type('boolean').describe(
    "When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Changing it in either direction requires the `control-plane:service:delete` permission on the service, in addition to `control-plane:service:manage`; sending the current value changes nothing and needs no extra permission. ClickStack services can't be updated through the API; manage their deletion protection in the console.",
  ),
})

export type ServicePatchRequest = typeof ServicePatchRequestSchema.infer

export const ServiceStatePatchRequestSchema = type({
  command: type("'start' | 'stop' | 'awake'").describe(
    "Command to change the state: 'start', 'stop', 'awake'.",
  ),
})

export type ServiceStatePatchRequest = typeof ServiceStatePatchRequestSchema.infer

export const ServiceScalingPatchRequestSchema = type({
  'minTotalMemoryGb?': type('number >= 24 & number <= 1068 & number % 12').describe(
    "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
  ),
  'maxTotalMemoryGb?': type('number >= 24 & number <= 1068 & number % 12').describe(
    "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
  ),
  'numReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers.",
  ),
  'idleScaling?': type('boolean').describe(
    'When set to true the service is allowed to scale down to zero when idle. True by default.',
  ),
  'idleTimeoutMinutes?': type('number').describe(
    'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
  ),
})

export type ServiceScalingPatchRequest = typeof ServiceScalingPatchRequestSchema.infer

export const ServiceScalingPatchResponseSchema = type({
  'id?': type('string.uuid').describe('Unique service ID.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the service. Alphanumerical string with whitespaces up to 50 characters.'),
  'provider?': type("'aws' | 'gcp' | 'azure'").describe('Cloud provider'),
  'region?': type
    .enumerated(
      'ap-northeast-1',
      'ap-northeast-2',
      'ap-south-1',
      'ap-southeast-1',
      'ap-southeast-2',
      'ca-central-1',
      'eu-central-1',
      'eu-west-1',
      'eu-west-2',
      'il-central-1',
      'us-east-1',
      'us-east-2',
      'us-west-2',
      'us-east1',
      'us-central1',
      'europe-west2',
      'europe-west4',
      'asia-southeast1',
      'asia-northeast1',
      'eastus',
      'eastus2',
      'westus3',
      'germanywestcentral',
      'centralus',
    )
    .describe('Service region.'),
  'state?': type(
    "'starting' | 'stopping' | 'terminating' | 'softdeleting' | 'awaking' | 'partially_running' | 'provisioning' | 'running' | 'stopped' | 'terminated' | 'softdeleted' | 'degraded' | 'failed' | 'idle'",
  ).describe('Current state of the service.'),
  'clickhouseVersion?': type('string').describe('ClickHouse version of the service.'),
  'endpoints?': type(ServiceEndpointSchema).array().describe('List of all service endpoints.'),
  'tier?': type(
    "'development' | 'production' | 'dedicated_high_mem' | 'dedicated_high_cpu' | 'dedicated_standard' | 'dedicated_standard_n2d_standard_4' | 'dedicated_standard_n2d_standard_8' | 'dedicated_standard_n2d_standard_32' | 'dedicated_standard_n2d_standard_128' | 'dedicated_standard_n2d_standard_32_16SSD' | 'dedicated_standard_n2d_standard_64_24SSD'",
  ).describe(
    "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production', 'dedicated_high_mem', 'dedicated_high_cpu', 'dedicated_standard', 'dedicated_standard_n2d_standard_4', 'dedicated_standard_n2d_standard_8', 'dedicated_standard_n2d_standard_32', 'dedicated_standard_n2d_standard_128', 'dedicated_standard_n2d_standard_32_16SSD', 'dedicated_standard_n2d_standard_64_24SSD'. Production services scale, Development are fixed size. Azure services don't support Development tier",
  ),
  'minTotalMemoryGb?': type('number >= 24 & number <= 1068 & number % 12').describe(
    "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
  ),
  'maxTotalMemoryGb?': type('number >= 24 & number <= 1068 & number % 12').describe(
    "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
  ),
  'minReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
    "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales).",
  ),
  'maxReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
    "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales).",
  ),
  'numReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers. Present only when the service uses vertical autoscaling. For horizontal autoscaling, use minReplicas and maxReplicas instead.",
  ),
  'minReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Minimum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
  ),
  'maxReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Maximum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
  ),
  autoscalingMode: type("'vertical' | 'horizontal'").describe(
    'Configured autoscaling mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory. This is the baseline configuration; the mode currently applied (which may differ while a schedule entry is active) is currentScaling.effectiveAutoscalingMode.',
  ),
  'replicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
    'Fixed memory per replica in Gb for horizontal autoscaling. Present only when the service uses horizontal autoscaling. Must be a multiple of 4, at least 8 Gb, and at most 120 Gb for non paid services or 356 Gb for paid services.',
  ),
  'idleScaling?': type('boolean').describe(
    'When set to true the service is allowed to scale down to zero when idle. True by default.',
  ),
  'idleTimeoutMinutes?': type('number').describe(
    'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
  ),
  'ipAccessList?': type(IpAccessListEntrySchema)
    .array()
    .describe('List of IP addresses allowed to access the service'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service creation timestamp. ISO-8601.'),
  'encryptionKey?': type('string').describe('Optional customer provided disk encryption key'),
  'encryptionAssumedRoleIdentifier?': type('string').describe(
    'Optional role to use for disk encryption',
  ),
  'iamRole?': type('string').describe('IAM role used for accessing objects in s3'),
  'privateEndpointIds?': type('string[]').describe('List of private endpoints'),
  'availablePrivateEndpointIds?': type('string[]').describe(
    'List of available private endpoints ids that can be attached to the service',
  ),
  'dataWarehouseId?': type('string').describe('Data warehouse containing this service'),
  'isPrimary?': type('boolean').describe(
    'True if this service is the primary service in the data warehouse',
  ),
  'isReadonly?': type('boolean').describe(
    'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
  ),
  'releaseChannel?': type("'slow' | 'default' | 'fast'").describe(
    "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
  ),
  'byocId?': type('string').describe(
    "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
  ),
  'hasTransparentDataEncryption?': type('boolean').describe(
    'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
  ),
  'profile?': type('string').describe(
    "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization.",
  ),
  'transparentDataEncryptionKeyId?': type('string').describe(
    'The ID of the Transparent Data Encryption key used for the service. This is only available if hasTransparentDataEncryption is true.',
  ),
  'encryptionRoleId?': type('string').describe(
    'The ID of the IAM role used for encryption. This is only available if hasTransparentDataEncryption is true.',
  ),
  'complianceType?': type("'hipaa' | 'pci'").describe('Type of regulatory compliance for service.'),
  'tags?': type(type(ResourceTagsV1Schema).array())
    .and(type('unknown[] <= 50'))
    .describe('Tags associated with the service.'),
  'enableCoreDumps?': type('boolean').describe(
    "True if the service's underline infra is enabled for collecting core dumps. This is an experimental feature",
  ),
  'deletionProtection?': type('boolean').describe(
    'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off.',
  ),
  'scalingSchedule?': ScalingScheduleSchema,
  currentScaling: CurrentScalingSchema,
})

export type ServiceScalingPatchResponse = typeof ServiceScalingPatchResponseSchema.infer

export const ServiceReplicaScalingPatchRequestSchema = type({
  'minReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
    "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal.",
  ),
  'maxReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
    "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal.",
  ),
  'autoscalingMode?': type("'vertical' | 'horizontal'").describe(
    'Target autoscaling mode. Omit to keep the service on its current mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Switching to horizontal requires the feature to be enabled for the organization.',
  ),
  'numReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Fixed replica count for vertical autoscaling (autoscalingMode "vertical"). Mutually exclusive with minReplicas/maxReplicas. When switching to vertical (autoscalingMode "vertical") with numReplicas and no memory, the service\'s stored baseline per-replica memory is kept as the new vertical range.',
  ),
  'minReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
  ),
  'maxReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
  ),
  'idleScaling?': type('boolean').describe(
    'When set to true the service is allowed to scale down to zero when idle. True by default.',
  ),
  'idleTimeoutMinutes?': type('number').describe(
    'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
  ),
  'profile?': type('string').describe(
    "Custom instance profile. Omit to leave the current profile unchanged. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. A BYOC profile (e.g. 'v1-standard-byoc-16') is a pin: minReplicaMemoryGb and maxReplicaMemoryGb must both be sent and equal that profile's memory size, and a memory range cannot be combined with it. To move a pinned BYOC service to a memory range, send the range without a profile, or with 'v1-default'. A non-BYOC custom profile other than v2-default cannot be combined with a memory change; send the profile alone to change only the name. The profile cannot switch a service between Gen 1 and Gen 2 hardware (to or from 'v2-default'): the request is rejected with a 400 error; contact support to move it. While a schedule entry is active the new profile is stored on the schedule base config and the running service keeps the entry profile until the window ends. Use the serviceProfiles endpoint to list the profiles available to the organization.",
  ),
})

export type ServiceReplicaScalingPatchRequest = typeof ServiceReplicaScalingPatchRequestSchema.infer

export const ServicePasswordPatchResponseSchema = type({
  'password?': type('string').describe(
    "New service password. Provided only if there was no 'newPasswordHash' in the request",
  ),
})

export type ServicePasswordPatchResponse = typeof ServicePasswordPatchResponseSchema.infer

export const ServicePasswordPatchRequestSchema = type({
  'newPasswordHash?': type('string').describe(
    'Optional password hash. Used to avoid password transmission over network. If not provided a new password is generated and is provided in the response. Otherwise this hash is used. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
  ),
  'newDoubleSha1Hash?': type('string').describe(
    "Optional double SHA1 password hash for MySQL protocol. If newPasswordHash is not provided this key will be ignored and the generated password will be used. Algorithm: echo -n \"yourpassword\" | sha1sum | tr -d '-' | xxd -r -p | sha1sum | tr -d '-'",
  ),
})

export type ServicePasswordPatchRequest = typeof ServicePasswordPatchRequestSchema.infer

export const ServicPrivateEndpointePostRequestSchema = type({
  id: type('string').describe('Private endpoint identifier'),
  'description?': type('string').describe('Description of private endpoint'),
})

export type ServicPrivateEndpointePostRequest = typeof ServicPrivateEndpointePostRequestSchema.infer

export const ServiceClickhouseSettingsPatchRequestSchema = type({
  settings: ServiceClickhouseSettingsMapSchema,
})

export type ServiceClickhouseSettingsPatchRequest =
  typeof ServiceClickhouseSettingsPatchRequestSchema.infer

export const BackupConfigurationPatchRequestSchema = type({
  'backupPeriodInHours?': type('number | null').describe(
    'The interval in hours between each backup.',
  ),
  'backupRetentionPeriodInHours?': type('number | null').describe(
    'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
  ),
  'backupStartTime?': type('string | null').describe(
    'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
  ),
})

export type BackupConfigurationPatchRequest = typeof BackupConfigurationPatchRequestSchema.infer

export const SnapshotConfigurationPatchRequestSchema = type({
  'enabled?': type('boolean').describe('Whether scheduled snapshots are enabled for the service.'),
  'gap?': type('number').describe(
    'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
  ),
  'timeFrame?': type('number').describe(
    'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
  ),
})

export type SnapshotConfigurationPatchRequest = typeof SnapshotConfigurationPatchRequestSchema.infer

export const ApiKeyPostResponseSchema = type({
  'key?': ApiKeySchema,
  'keyId?': type('string').describe(
    "Generated key ID. Provided only if there was no 'hashData' in the request.",
  ),
  'keySecret?': type('string').describe(
    "Generated key secret. Provided only if there was no 'hashData' in the request.",
  ),
})

export type ApiKeyPostResponse = typeof ApiKeyPostResponseSchema.infer

export const ApiKeyPostRequestSchema = type({
  name: type('string').describe('Name of the key.'),
  'expireAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
    ),
  'state?': type("'enabled' | 'disabled'").describe(
    "Initial state of the key: 'enabled', 'disabled'. If not provided the new key will be 'enabled'.",
  ),
  'hashData?': ApiKeyHashDataSchema,
  'roles?': type("'admin' | 'developer' | 'query_endpoints'")
    .array()
    .describe(
      'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key. Contains at least 1 element.',
    ),
  'assignedRoleIds?': type('string.uuid[]').describe(
    'Array of role UUIDs to assign to the API key',
  ),
  'ipAccessList?': type(IpAccessListEntrySchema)
    .array()
    .describe('List of IP addresses allowed to access the API using this key'),
})

export type ApiKeyPostRequest = typeof ApiKeyPostRequestSchema.infer

export const ApiKeyPatchRequestSchema = type({
  'name?': type('string').describe('Name of the key'),
  'roles?': type("'admin' | 'developer' | 'query_endpoints'")
    .array()
    .describe('DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key.'),
  'assignedRoleIds?': type('string.uuid[]').describe(
    'Array of role UUIDs to assign to the API key',
  ),
  'expireAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp the key expires. If `null` or is empty the key never expires. ISO-8601.'),
  'state?': type("'enabled' | 'disabled'").describe("State of the key: 'enabled', 'disabled'."),
  'ipAccessList?': type(IpAccessListEntrySchema)
    .array()
    .describe('List of IP addresses allowed to access the API using this key'),
})

export type ApiKeyPatchRequest = typeof ApiKeyPatchRequestSchema.infer

export const MemberPatchRequestSchema = type({
  'role?': type("'admin' | 'developer'").describe(
    'DEPRECATED. Use `assignedRoleIds` instead. Role of the member in the organization.',
  ),
  'assignedRoleIds?': type('string[]').describe('List of role IDs to assign to the member'),
})

export type MemberPatchRequest = typeof MemberPatchRequestSchema.infer

export const InvitationPostRequestSchema = type({
  email: type('string.email').describe(
    'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
  ),
  'role?': type("'admin' | 'developer'").describe(
    'DEPRECATED. Use `assignedRoleIds` instead. Role to assign to the invited user in the organization.',
  ),
  'assignedRoleIds?': type('string[]').describe(
    'List of role IDs to assign to the invited user when they accept the invitation',
  ),
})

export type InvitationPostRequest = typeof InvitationPostRequestSchema.infer

export const MemberNotificationSettingsPatchRequestSchema = type({
  rules: type(type(NotificationSettingRuleSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe('Rules to apply. Every rule is applied, in the order given.'),
})

export type MemberNotificationSettingsPatchRequest =
  typeof MemberNotificationSettingsPatchRequestSchema.infer

export const ClickPipePostRequestSchema = type({
  name: type('string').describe('Name of the ClickPipe.'),
  source: ClickPipePostSourceSchema,
  destination: ClickPipeMutateDestinationSchema,
  'fieldMappings?': type(ClickPipeFieldMappingSchema)
    .array()
    .describe(
      'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
    ),
  'scaling?': ClickPipeScalingSchema,
  'settings?': ClickPipeSettingsPutRequestSchema,
  'startPaused?': type('boolean').describe(
    'Create the ClickPipe in the Stopped state instead of starting ingestion immediately. Start it later with the state endpoint. Not supported for database ClickPipes.',
  ),
})

export type ClickPipePostRequest = typeof ClickPipePostRequestSchema.infer

export const ClickPipeSchemaDiscoveryRequestSchema = type({
  source: ClickPipeSchemaDiscoverySourceSchema,
})

export type ClickPipeSchemaDiscoveryRequest = typeof ClickPipeSchemaDiscoveryRequestSchema.infer

export const ClickPipePatchRequestSchema = type({
  'name?': type('string').describe('Name of the ClickPipe.'),
  'source?': ClickPipePatchSourceSchema,
  'destination?': ClickPipePatchDestinationSchema,
  'fieldMappings?': type(ClickPipeFieldMappingSchema)
    .array()
    .describe(
      'Field mappings of the ClickPipe. This will not update the table schema, only the ClickPipe configuration.',
    ),
  'settings?': ClickPipeSettingsPutRequestSchema,
})

export type ClickPipePatchRequest = typeof ClickPipePatchRequestSchema.infer

export const ClickPipeScalingPatchRequestSchema = type({
  'replicas?': type('number.integer >= 1 & number.integer <= 40').describe(
    'Number of replicas to scale to. Use to scale Kafka pipes.',
  ),
  'concurrency?': type('number.integer >= 0 & number.integer <= 34').describe(
    'Number of concurrency to scale to. Use to scale S3 pipes.',
  ),
  'replicaCpuMillicores?': type('number.integer >= 125 & number.integer <= 2000').describe(
    'CPU in millicores for each replica. Use to scale streaming pipes.',
  ),
  'replicaMemoryGb?': type('number >= 0.5 & number <= 8').describe(
    'Memory in GB for each replica. Use to scale streaming pipes.',
  ),
})

export type ClickPipeScalingPatchRequest = typeof ClickPipeScalingPatchRequestSchema.infer

export const ClickPipeStatePatchRequestSchema = type({
  command: type("'start' | 'stop' | 'resync'").describe(
    "Command to change the state: 'start', 'stop', 'resync'.",
  ),
})

export type ClickPipeStatePatchRequest = typeof ClickPipeStatePatchRequestSchema.infer

export const ClickPipesCdcScalingPatchRequestSchema = type({
  'replicaCpuMillicores?': type(
    'number.integer >= 1000 & number.integer <= 32000 & number.integer % 1000',
  ).describe('CPU in millicores for DB ClickPipes.'),
  'replicaMemoryGb?': type('number >= 4 & number <= 128 & number % 4').describe(
    'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
  ),
})

export type ClickPipesCdcScalingPatchRequest = typeof ClickPipesCdcScalingPatchRequestSchema.infer

export const ByocInfrastructurePostRequestSchema = type({
  regionId: type
    .enumerated(
      'ap-northeast-1',
      'ap-northeast-2',
      'ap-south-1',
      'ap-southeast-1',
      'ap-southeast-2',
      'ca-central-1',
      'eu-central-1',
      'eu-west-1',
      'eu-west-2',
      'il-central-1',
      'us-east-1',
      'us-east-2',
      'us-west-2',
      'us-east1',
      'us-central1',
      'europe-west2',
      'europe-west4',
      'asia-southeast1',
      'asia-northeast1',
      'eastus',
      'eastus2',
      'westus3',
      'germanywestcentral',
      'centralus',
    )
    .describe('Region in which the BYOC infrastructure will be located'),
  accountId: type('string').describe(
    'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
  ),
  'availabilityZoneSuffixes?': type("'a' | 'b' | 'c' | 'd' | 'e' | 'f'")
    .array()
    .describe('List of availability zone suffixes'),
  'vpcCidrRange?': type('string').describe(
    'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
  ),
  'externalId?': type('string').describe(
    'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
  ),
  'tenantId?': type('string').describe(
    'Azure only (required for Azure regions): Entra tenant ID of the subscription',
  ),
  'servicePrincipalClientId?': type('string').describe(
    'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
  ),
  'vpcId?': type('string').describe(
    'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
  ),
  'privateSubnetIds?': type('string[]').describe(
    'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
  ),
  'publicSubnetIds?': type('string[]').describe(
    'AWS BYO-VPC only: public subnet IDs (at most 6 entries)',
  ),
  'gcpPodCidrRangeNames?': type('string[]').describe(
    'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
  ),
  'gcpSharedVpcHostProjectId?': type('string').describe(
    'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
  ),
  'tags?': ByocInfrastructureTagsSchema,
  'accessModel?': type('string').describe(
    'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
  ),
  'restrictedFacts?': ByocRestrictedFactsSchema,
  'displayName?': type('string').describe('Human readable name for infrastructure'),
})

export type ByocInfrastructurePostRequest = typeof ByocInfrastructurePostRequestSchema.infer

export const ByocInfrastructureValidatePostRequestSchema = type({
  regionId: type
    .enumerated(
      'ap-northeast-1',
      'ap-northeast-2',
      'ap-south-1',
      'ap-southeast-1',
      'ap-southeast-2',
      'ca-central-1',
      'eu-central-1',
      'eu-west-1',
      'eu-west-2',
      'il-central-1',
      'us-east-1',
      'us-east-2',
      'us-west-2',
      'us-east1',
      'us-central1',
      'europe-west2',
      'europe-west4',
      'asia-southeast1',
      'asia-northeast1',
      'eastus',
      'eastus2',
      'westus3',
      'germanywestcentral',
      'centralus',
    )
    .describe('Region in which the BYOC infrastructure will be located'),
  accountId: type('string').describe(
    'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
  ),
  'availabilityZoneSuffixes?': type("'a' | 'b' | 'c' | 'd' | 'e' | 'f'")
    .array()
    .describe('List of availability zone suffixes'),
  'vpcCidrRange?': type('string').describe(
    'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
  ),
  'externalId?': type('string').describe(
    'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
  ),
  'tenantId?': type('string').describe(
    'Azure only (required for Azure regions): Entra tenant ID of the subscription',
  ),
  'servicePrincipalClientId?': type('string').describe(
    'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
  ),
  'vpcId?': type('string').describe(
    'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
  ),
  'privateSubnetIds?': type('string[]').describe(
    'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
  ),
  'publicSubnetIds?': type('string[]').describe(
    'AWS BYO-VPC only: public subnet IDs (at most 6 entries)',
  ),
  'gcpPodCidrRangeNames?': type('string[]').describe(
    'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
  ),
  'gcpSharedVpcHostProjectId?': type('string').describe(
    'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
  ),
  'tags?': ByocInfrastructureTagsSchema,
  'accessModel?': type('string').describe(
    'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
  ),
  'restrictedFacts?': ByocRestrictedFactsSchema,
})

export type ByocInfrastructureValidatePostRequest =
  typeof ByocInfrastructureValidatePostRequestSchema.infer

export const ByocInfrastructureEnrollmentTokenPostRequestSchema = type({
  'ttlSeconds?': type('number.integer >= 3600 & number.integer <= 86400').describe(
    'Lifetime of the token in seconds: whole minutes between 3600 and 86400. Omitted: four hours',
  ),
})

export type ByocInfrastructureEnrollmentTokenPostRequest =
  typeof ByocInfrastructureEnrollmentTokenPostRequestSchema.infer

export const ByocInfrastructurePatchRequestSchema = type({
  'displayName?': type('string').describe('Human readable name for infrastructure object'),
  'enablePrivateLink?': type('boolean').describe(
    'Enable or disable private link connectivity on the infrastructure. Disabling is rejected while any service in the organization has active private endpoints',
  ),
  'gcpPscSubnetId?': type('string').describe(
    'GCP BYO-VPC only: customer-provided Private Service Connect NAT subnet name required to enable private link. Only accepted together with `enablePrivateLink: true`',
  ),
  'enablePrivateLoadBalancer?': type('boolean').describe(
    'Enable or disable the private (internal) load balancer of the infrastructure',
  ),
  'enablePublicLoadBalancer?': type('boolean').describe(
    'Enable or disable the public (internet-facing) load balancer of the infrastructure',
  ),
  'tags?': ByocInfrastructureTagsSchema,
})

export type ByocInfrastructurePatchRequest = typeof ByocInfrastructurePatchRequestSchema.infer

export const PublicQueryApiEndpointRequestSchema = type({
  name: type('string')
    .and(/\S/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of the Query API endpoint.'),
  sql: type('string')
    .and(/\S/)
    .narrow((data, ctx) => [...data].length <= 4194304 || ctx.mustBe('at most 4194304 characters'))
    .describe('SQL executed by the endpoint.'),
  database: type('string').and(/\S/).describe('Database used by the Query API endpoint.'),
  'parameters?': type({ '[string]': 'string' }).describe('Default query parameters.'),
  apiKeyIds: type(
    type(
      type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('API key IDs allowed to call the endpoint.'),
  roles: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('Database roles used by the endpoint.'),
  'allowedOrigins?': type('string[]').describe('Origins allowed by the endpoint CORS policy.'),
})

export type PublicQueryApiEndpointRequest = typeof PublicQueryApiEndpointRequestSchema.infer

export const PublicSavedQueryRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of the saved query.'),
  sql: type('string')
    .narrow((data, ctx) => [...data].length <= 4194304 || ctx.mustBe('at most 4194304 characters'))
    .describe('Saved SQL query.'),
  database: type('string').describe('Database used by the saved query.'),
  'parameters?': type({ '[string]': 'string' }).describe('Default query parameters.'),
})

export type PublicSavedQueryRequest = typeof PublicSavedQueryRequestSchema.infer

export const UdfArgumentSchema = type({
  name: type('string')
    .and(/^[A-Za-z][A-Za-z0-9_]*$/)
    .describe('Name of the argument. Required for Native and JSONEachRow formats.'),
  type: type('string').describe('ClickHouse data type of the argument.'),
})

export type UdfArgument = typeof UdfArgumentSchema.infer

export const UdfCreateRequestSchema = type(
  type({
    uploadId: type('string.uuid')
      .and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .describe('Identifier of the uploaded source archive.'),
    runtime: "'python3.11' | 'native'",
    arguments: type(UdfArgumentSchema).array(),
    returnType: 'string',
    'returnName?': type(type('string').and(/^[A-Za-z][A-Za-z0-9_]*$/)).or('null'),
    'commandReadTimeout?': 'number.integer > 0',
    'commandWriteTimeout?': 'number.integer > 0',
    'memoryLimitMib?': 'number.integer >= 1 & number.integer <= 1048576 | null',
    'sendChunkHeader?': 'boolean',
    'deterministic?': type('boolean').describe(
      'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
    ),
    'format?': 'string',
    'sandboxType?': "'basic' | 'netenable'",
    type: "'executable'",
    'poolSize?': type('null').describe('Always null — an executable UDF has no command pool.'),
    'maxCommandExecutionTime?': 'number.integer > 0 | null',
    functionName: type('string')
      .and(/^[A-Za-z][A-Za-z0-9_]*$/)
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  }),
).or(
  type({
    uploadId: type('string.uuid')
      .and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .describe('Identifier of the uploaded source archive.'),
    runtime: "'python3.11' | 'native'",
    arguments: type(UdfArgumentSchema).array(),
    returnType: 'string',
    'returnName?': type(type('string').and(/^[A-Za-z][A-Za-z0-9_]*$/)).or('null'),
    'commandReadTimeout?': 'number.integer > 0',
    'commandWriteTimeout?': 'number.integer > 0',
    'memoryLimitMib?': 'number.integer >= 1 & number.integer <= 1048576 | null',
    'sendChunkHeader?': 'boolean',
    'deterministic?': type('boolean').describe(
      'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
    ),
    'format?': 'string',
    'sandboxType?': "'basic' | 'netenable'",
    type: "'executable_pool'",
    'poolSize?': 'number.integer > 0',
    'maxCommandExecutionTime?': 'number.integer > 0',
    functionName: type('string')
      .and(/^[A-Za-z][A-Za-z0-9_]*$/)
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  }),
)

export type UdfCreateRequest = typeof UdfCreateRequestSchema.infer

export const UdfVersionCreateRequestSchema = type(
  type({
    uploadId: type('string.uuid')
      .and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .describe('Identifier of the uploaded source archive.'),
    runtime: "'python3.11' | 'native'",
    arguments: type(UdfArgumentSchema).array(),
    returnType: 'string',
    'returnName?': type(type('string').and(/^[A-Za-z][A-Za-z0-9_]*$/)).or('null'),
    'commandReadTimeout?': 'number.integer > 0',
    'commandWriteTimeout?': 'number.integer > 0',
    'memoryLimitMib?': 'number.integer >= 1 & number.integer <= 1048576 | null',
    'sendChunkHeader?': 'boolean',
    'deterministic?': type('boolean').describe(
      'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
    ),
    'format?': 'string',
    'sandboxType?': "'basic' | 'netenable'",
    type: "'executable'",
    'poolSize?': type('null').describe('Always null — an executable UDF has no command pool.'),
    'maxCommandExecutionTime?': 'number.integer > 0 | null',
  }),
).or(
  type({
    uploadId: type('string.uuid')
      .and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .describe('Identifier of the uploaded source archive.'),
    runtime: "'python3.11' | 'native'",
    arguments: type(UdfArgumentSchema).array(),
    returnType: 'string',
    'returnName?': type(type('string').and(/^[A-Za-z][A-Za-z0-9_]*$/)).or('null'),
    'commandReadTimeout?': 'number.integer > 0',
    'commandWriteTimeout?': 'number.integer > 0',
    'memoryLimitMib?': 'number.integer >= 1 & number.integer <= 1048576 | null',
    'sendChunkHeader?': 'boolean',
    'deterministic?': type('boolean').describe(
      'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
    ),
    'format?': 'string',
    'sandboxType?': "'basic' | 'netenable'",
    type: "'executable_pool'",
    'poolSize?': 'number.integer > 0',
    'maxCommandExecutionTime?': 'number.integer > 0',
  }),
)

export type UdfVersionCreateRequest = typeof UdfVersionCreateRequestSchema.infer

export const PublicQueryApiEndpointListItemSchema = type({
  id: type('string.uuid')
    .and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    )
    .describe('Unique ID of the Query API endpoint.'),
  name: type('string').describe('Name of the Query API endpoint.'),
  database: type('string').describe('Database used by the Query API endpoint.'),
  apiKeyIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    ),
  )
    .array()
    .describe('API key IDs allowed to call the endpoint.'),
  roles: type('string[]').describe('Database roles used by the endpoint.'),
  allowedOrigins: type('string[]').describe('Origins allowed by the endpoint CORS policy.'),
  url: type('string.url').describe('Public URL used to execute the endpoint.'),
  ownerType: type("'user' | 'queryApiEndpoint'").describe(
    'Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API.',
  ),
  '+': 'reject',
})

export type PublicQueryApiEndpointListItem = typeof PublicQueryApiEndpointListItemSchema.infer

export const PublicQueryApiEndpointSchema = type({
  id: type('string.uuid')
    .and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    )
    .describe('Unique ID of the Query API endpoint.'),
  name: type('string').describe('Name of the Query API endpoint.'),
  sql: type('string')
    .narrow((data, ctx) => [...data].length <= 4194304 || ctx.mustBe('at most 4194304 characters'))
    .describe('SQL executed by the endpoint.'),
  database: type('string').describe('Database used by the Query API endpoint.'),
  parameters: type({ '[string]': 'string' }).describe('Query parameters.'),
  apiKeyIds: type(
    type('string.uuid').and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    ),
  )
    .array()
    .describe('API key IDs allowed to call the endpoint.'),
  roles: type('string[]').describe('Database roles used by the endpoint.'),
  allowedOrigins: type('string[]').describe('Origins allowed by the endpoint CORS policy.'),
  url: type('string.url').describe('Public URL used to execute the endpoint.'),
  ownerType: type("'user' | 'queryApiEndpoint'").describe(
    'Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API.',
  ),
  '+': 'reject',
})

export type PublicQueryApiEndpoint = typeof PublicQueryApiEndpointSchema.infer

export const PublicSavedQueryListItemSchema = type({
  id: type('string.uuid')
    .and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    )
    .describe('Unique ID of the saved query.'),
  name: type('string').describe('Name of the saved query.'),
  database: type('string').describe('Database used by the saved query.'),
  '+': 'reject',
})

export type PublicSavedQueryListItem = typeof PublicSavedQueryListItemSchema.infer

export const PublicSavedQuerySchema = type({
  id: type('string.uuid')
    .and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    )
    .describe('Unique ID of the saved query.'),
  name: type('string').describe('Name of the saved query.'),
  sql: type('string')
    .narrow((data, ctx) => [...data].length <= 4194304 || ctx.mustBe('at most 4194304 characters'))
    .describe('Saved SQL query.'),
  database: type('string').describe('Database used by the saved query.'),
  parameters: type({ '[string]': 'string' }).describe('Query parameters.'),
  '+': 'reject',
})

export type PublicSavedQuery = typeof PublicSavedQuerySchema.infer

export const UdfUploadSessionSchema = type({
  uploadId: type('string.uuid')
    .and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    )
    .describe('Identifier of the uploaded source archive.'),
  uploadUrl: type('string.url').describe('Presigned URL for uploading the source archive.'),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Presigned-URL expiry timestamp.'),
  '+': 'reject',
})

export type UdfUploadSession = typeof UdfUploadSessionSchema.infer

export const UdfArgumentOutputSchema = type({
  name: type('string')
    .and(/^[A-Za-z][A-Za-z0-9_]*$/)
    .describe('Name of the argument. Required for Native and JSONEachRow formats.'),
  type: type('string').describe('ClickHouse data type of the argument.'),
  '+': 'reject',
})

export type UdfArgumentOutput = typeof UdfArgumentOutputSchema.infer

export const UdfSchema = type({
  functionName: type('string').describe('Name of the UDF. Unique within the organization.'),
  version: type('number.integer > 0').describe('Version number of the UDF.'),
  status: type("'building' | 'error' | 'ready'").describe('Build state of this UDF version.'),
  runtime: type("'python3.11' | 'native'").describe('Runtime used to execute the UDF command.'),
  type: type("'executable' | 'executable_pool'").describe('Executable UDF type.'),
  arguments: type(UdfArgumentOutputSchema).array().describe('Arguments passed to the UDF command.'),
  returnType: type('string').describe('ClickHouse data type of the returned value.'),
  returnName: type('string | null').describe('Name of the returned value, or null when unnamed.'),
  poolSize: type('number.integer > 0 | null').describe(
    'Command pool size for executable_pool UDFs.',
  ),
  commandReadTimeout: type('number.integer > 0').describe(
    'Command stdout read timeout in milliseconds.',
  ),
  commandWriteTimeout: type('number.integer > 0').describe(
    'Command stdin write timeout in milliseconds.',
  ),
  maxCommandExecutionTime: type('number.integer > 0 | null').describe(
    'Maximum command execution time in seconds for executable_pool UDFs.',
  ),
  memoryLimitMib: type('number.integer >= 1 & number.integer <= 1048576 | null').describe(
    'Maximum memory, in MiB, available to each UDF sandbox process. Null uses the sandbox default.',
  ),
  sendChunkHeader: type('boolean').describe('Whether ClickHouse sends a row-count chunk header.'),
  deterministic: type('boolean').describe(
    'Whether ClickHouse may reuse cached query results for this UDF.',
  ),
  format: type('string').describe('Input and output format used by the UDF command.'),
  sandboxType: type("'basic' | 'netenable'").describe('Sandbox isolation level.'),
  sandboxVersion: type("'v1' | 'v2' | 'v3'").describe('Sandbox runtime version.'),
  error: type('string | null').describe('Build error, or null when no build error is present.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last-update timestamp.'),
  '+': 'reject',
})

export type Udf = typeof UdfSchema.infer

export const UdfAttachmentSchema = type({
  functionName: type('string').describe('Name of the UDF.'),
  serviceId: type('string.uuid')
    .and(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    )
    .describe('ID of the attached service.'),
  status: type("'deployed' | 'deprovisioning' | 'error' | 'provisioning' | 'standby'").describe(
    'Current attachment lifecycle state.',
  ),
  version: type('number.integer > 0').describe('Attached UDF version.'),
  '+': 'reject',
})

export type UdfAttachment = typeof UdfAttachmentSchema.infer

export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    'Use key ID and key secret obtained in ClickHouse Cloud console: https://clickhouse.com/docs/cloud/manage/openapi',
  'x-permission-scopes':
    'The scope list of a `security` requirement holds ClickHouse Cloud API key permission ids (for example `control-plane:organization:view`), not OAuth scopes. OpenAPI has no field for API key permissions, so this is the closest available place. A key must hold every permission listed on an operation to call it; an operation with no scopes needs none beyond a valid key. Every operation declares at most one requirement object, always for this scheme, so the list is only ever conjunctive — alternative sets of permissions are never expressed.',
}
export const BearerJwtSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description:
    'ClickHouse Cloud user access token, sent as `Authorization: Bearer <JWT>`. API keys are rejected. The token audience must be one of the `x-jwt-audiences` listed on the operation.',
}

export const getV1WhoamiHandler = defineHandler({
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': WhoamiSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(OrganizationSchema).array(),
      'limit?': type('number.integer').describe('Maximum number of results returned in this page.'),
      'nextCursor?': type('string | null').describe(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': OrganizationSchema,
    })['~standard'],
  },
})

export const patchV1OrganizationsOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  json: { '~standard': OrganizationPatchRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': OrganizationSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdPrometheusHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'filtered_metrics?': 'string' })['~standard'] },
})

export const getV1OrganizationsOrganizationIdPrometheusDiscoveryHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'filtered_metrics?': 'string' })['~standard'] },
  response: { '~standard': type(PrometheusDiscoveryTargetGroupSchema).array()['~standard'] },
})

export const getV1OrganizationsOrganizationIdRolesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(RBACRoleSchema).array(),
      'limit?': type('number.integer').describe('Maximum number of results returned in this page.'),
      'nextCursor?': type('string | null').describe(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdRolesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  json: { '~standard': RoleCreateRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': RBACRoleSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', roleId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': RBACRoleSchema,
    })['~standard'],
  },
})

export const deleteV1OrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', roleId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
    })['~standard'],
  },
})

export const patchV1OrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', roleId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': RoleUpdateRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': RBACRoleSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdQuotasHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(OrganizationQuotaSchema).array(),
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdQuotasQuotaCodeHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid', quotaCode: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': OrganizationQuotaSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdServiceProfilesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'region_id?': 'string', 'byoc_id?': 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(ServiceProfileSchema).array(),
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdPreviewsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(PublicPreviewSchema).array(),
    })['~standard'],
  },
})

export const patchV1OrganizationsOrganizationIdPreviewsPreviewIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid', previewId: 'string' })['~standard'] },
  json: { '~standard': PublicPreviewPatchRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': PublicPreviewSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdServicesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(ServiceSchema).array(),
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdServicesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  json: { '~standard': ServicePostRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ServicePostResponseSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdServicesServiceIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ServiceSchema,
    })['~standard'],
  },
})

export const deleteV1OrganizationsOrganizationIdServicesServiceIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
    })['~standard'],
  },
})

export const patchV1OrganizationsOrganizationIdServicesServiceIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': ServicePatchRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ServiceSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PrivateEndpointConfigSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceQueryAPIEndpointSchema,
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': InstanceServiceQueryApiEndpointsPostRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceQueryAPIEndpointSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdStateHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': ServiceStatePatchRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ServiceSchema,
    })['~standard'],
  },
})

export const patchV1OrganizationsOrganizationIdServicesServiceIdScalingHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': ServiceScalingPatchRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ServiceSchema,
    })['~standard'],
  },
})

export const patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScalingHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ServiceReplicaScalingPatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceScalingPatchResponseSchema,
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdPasswordHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': ServicePasswordPatchRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ServicePasswordPatchResponseSchema,
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ServicPrivateEndpointePostRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': InstancePrivateEndpointSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdPrometheusHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  query: { '~standard': type({ 'filtered_metrics?': 'string' })['~standard'] },
})

export const getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ScalingScheduleSchema,
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ScalingSchedulePostRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ScalingScheduleSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': UpgradeWindowSchema,
    })['~standard'],
  },
})

export const putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': UpgradeWindowPutRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': UpgradeWindowSchema,
    })['~standard'],
  },
})

export const deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(JwtProviderSchema).array(),
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': JwtProviderPostRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': JwtProviderSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        jwtProviderName: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': JwtProviderSchema,
      })['~standard'],
    },
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        jwtProviderName: 'string',
      })['~standard'],
    },
    json: { '~standard': JwtProviderPutRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': JwtProviderSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        jwtProviderName: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceClickhouseSettingsListSchema,
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ServiceClickhouseSettingsPatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceClickhouseSettingsPatchResponseSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceClickhouseSettingsSchemaSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        settingName: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceClickhouseSettingSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        settingName: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceClickhouseSettingDeleteResponseSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupsHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(BackupSchema).array(),
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        backupId: 'string.uuid',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': BackupSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(SnapshotSchema).array(),
      'limit?': type('number.integer').describe('Maximum number of results returned in this page.'),
      'totalCount?': type('number.integer | null').describe(
        'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      ),
      'nextCursor?': type('string | null').describe(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        snapshotId: 'string.uuid',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': SnapshotSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': BackupConfigurationSchema,
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': BackupConfigurationPatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': BackupConfigurationSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': SnapshotConfigurationSchema,
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': SnapshotConfigurationPatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': SnapshotConfigurationSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ReplicaAwareRoutingSchema,
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ReplicaAwareRoutingPatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ReplicaAwareRoutingSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': BackupBucketSchema,
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': BackupBucketPostRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': BackupBucketSchema,
    })['~standard'],
  },
})

export const deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler = defineHandler(
  {
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': BackupBucketPatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': BackupBucketSchema,
      })['~standard'],
    },
  },
)

export const getV1OrganizationsOrganizationIdKeysHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(ApiKeySchema).array(),
      'limit?': type('number.integer').describe('Maximum number of results returned in this page.'),
      'totalCount?': type('number.integer | null').describe(
        'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      ),
      'nextCursor?': type('string | null').describe(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdKeysHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  json: { '~standard': ApiKeyPostRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ApiKeyPostResponseSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdKeysKeyIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', keyId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ApiKeySchema,
    })['~standard'],
  },
})

export const deleteV1OrganizationsOrganizationIdKeysKeyIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', keyId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
    })['~standard'],
  },
})

export const patchV1OrganizationsOrganizationIdKeysKeyIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', keyId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': ApiKeyPatchRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ApiKeySchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdMembersHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(MemberSchema).array(),
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', userId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': MemberSchema,
    })['~standard'],
  },
})

export const deleteV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', userId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
    })['~standard'],
  },
})

export const patchV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', userId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': MemberPatchRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': MemberSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(InvitationSchema).array(),
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  json: { '~standard': InvitationPostRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': InvitationSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', invitationId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': InvitationSchema,
    })['~standard'],
  },
})

export const deleteV1OrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', invitationId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdActivitiesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(ActivitySchema).array(),
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdActivitiesActivityIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', activityId: 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ActivitySchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdNotificationsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'cursor?': 'string',
      'severity?': 'string',
      'type?': 'string',
      'resource_id?': 'string',
      'resource_type?': 'string',
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(NotificationSchema).array(),
      'limit?': type('number.integer').describe('Maximum number of results returned in this page.'),
      'nextCursor?': type('string | null').describe(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdNotificationTypesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(NotificationTypeSchema).array(),
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', userId: 'string.uuid' })['~standard'],
    },
    query: {
      '~standard': type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'cursor?': 'string',
        'type?': 'string',
        'resource_id?': 'string',
        'resource_type?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(NotificationSettingSchema).array(),
        'limit?': type('number.integer').describe(
          'Maximum number of results returned in this page.',
        ),
        'nextCursor?': type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', userId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': MemberNotificationSettingsPatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': MemberNotificationSettingsPatchResponseSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdUsageCostHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      from_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': UsageCostSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdInferenceUsageCostHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      from_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': InferenceUsageCostSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdActiveBalancesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ActiveBalancesSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdCreditBalancesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': CreditBalancesSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(ClickPipeSchema).array(),
      'limit?': type('number.integer').describe('Maximum number of results returned in this page.'),
      'totalCount?': type('number.integer | null').describe(
        'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      ),
      'nextCursor?': type('string | null').describe(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': ClickPipePostRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ClickPipeSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipesServiceContextSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickPipeId: 'string.uuid',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickPipeId: 'string.uuid',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickPipeId: 'string.uuid',
      })['~standard'],
    },
    json: { '~standard': ClickPipePatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickPipeId: 'string.uuid',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSettingsSchema,
      })['~standard'],
    },
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickPipeId: 'string.uuid',
      })['~standard'],
    },
    json: { '~standard': ClickPipeSettingsPutRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSettingsSchema,
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscoveryHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ClickPipeSchemaDiscoveryRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSchemaDiscoveryResponseSchema,
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScalingHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickPipeId: 'string.uuid',
      })['~standard'],
    },
    json: { '~standard': ClickPipeScalingPatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSchema,
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdStateHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickPipeId: 'string.uuid',
      })['~standard'],
    },
    json: { '~standard': ClickPipeStatePatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipesCdcScalingSchema,
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ClickPipesCdcScalingPatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipesCdcScalingSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickStackDashboardResponseSchema).array(),
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ClickStackCreateDashboardRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackDashboardResponseSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackDashboardId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackDashboardResponseSchema,
      })['~standard'],
    },
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackDashboardId: 'string',
      })['~standard'],
    },
    json: { '~standard': ClickStackUpdateDashboardRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackDashboardResponseSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackDashboardId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidateHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ClickStackCreateDashboardRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackValidateDashboardResponseSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    query: {
      '~standard': type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'tag?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
              ),
            ).array(),
          ).and(type('unknown[] <= 50')),
        ),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
        ),
        'source?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'saved_search' | 'tile' | 'inline'").array(),
        ),
        'state?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'ALERT' | 'OK' | 'INSUFFICIENT_DATA' | 'DISABLED' | 'PENDING'").array(),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickStackAlertResponseSchema).array(),
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ClickStackCreateAlertRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackAlertResponseSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickStackSourceSchema).array(),
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ClickStackSourceSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackSourceSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSourceId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackSourceSchema,
      })['~standard'],
    },
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSourceId: 'string',
      })['~standard'],
    },
    json: { '~standard': ClickStackSourceSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackSourceSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSourceId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackAlertResponseSchema,
      })['~standard'],
    },
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
      })['~standard'],
    },
    json: { '~standard': ClickStackUpdateAlertRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackAlertResponseSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
      })['~standard'],
    },
    json: { '~standard': ClickStackSilenceAlertRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackAlertResponseSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    query: {
      '~standard': type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickStackWebhookSchema).array(),
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ClickStackWebhookInputSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackWebhookSchema,
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidateHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ClickStackWebhookInputSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackValidateWebhookResponseSchema,
      })['~standard'],
    },
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackWebhookId: 'string',
      })['~standard'],
    },
    json: { '~standard': ClickStackWebhookInputSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackWebhookSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackWebhookId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickStackRoleSchema).array(),
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ClickStackCreateRoleRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackRoleSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackRoleId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackRoleSchema,
      })['~standard'],
    },
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackRoleId: 'string',
      })['~standard'],
    },
    json: { '~standard': ClickStackUpdateRoleRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackRoleSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackRoleId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    query: {
      '~standard': type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickStackSavedSearchSchema).array(),
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': ClickStackSavedSearchInputSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackSavedSearchSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSavedSearchId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackSavedSearchSchema,
      })['~standard'],
    },
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSavedSearchId: 'string',
      })['~standard'],
    },
    json: { '~standard': ClickStackSavedSearchInputSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackSavedSearchSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSavedSearchId: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdPostgresHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(PostgresServiceListItemSchema).array(),
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdPostgresHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  json: { '~standard': PostgresServicePostRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': PostgresServiceSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdPostgresPrometheusHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': PostgresServiceSchema,
    })['~standard'],
  },
})

export const deleteV1OrganizationsOrganizationIdPostgresPostgresIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
    })['~standard'],
  },
})

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': PostgresServicePatchRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': PostgresServiceSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredServiceHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': PostgresServiceRestoreRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresServiceSchema,
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdPasswordHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': PostgresServiceSetPasswordSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': PostgresServicePasswordResourceSchema,
    })['~standard'],
  },
})

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdStateHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': PostgresServiceSetStateSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': PostgresServiceSchema,
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplicaHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': PostgresServiceReadReplicaRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': PostgresServiceSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': PostgresInstanceConfigSchema,
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': PostgresInstanceConfigSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': PostgresInstanceUpdateConfigResponseSchema,
    })['~standard'],
  },
})

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': PostgresInstanceConfigSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': PostgresInstanceUpdateConfigResponseSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
  query: {
    '~standard': type({
      from_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      to_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'bucket_size_seconds?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': PostgresMetricsSchema,
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresPrivateEndpointSchema,
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': PostgresPrivateEndpointPostRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresPrivateEndpointSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': PostgresPrivateEndpointPatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresPrivateEndpointSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(PostgresBackupSchema).array(),
      'limit?': type('number.integer').describe('Maximum number of results returned in this page.'),
      'totalCount?': type('number.integer | null').describe(
        'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      ),
      'nextCursor?': type('string | null').describe(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
    },
    query: {
      '~standard': type({
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'db_name?': 'string',
        'db_user?': 'string',
        'db_operation?': 'string',
        'app?': 'string',
        'sort_by?':
          "'total_duration' | 'avg_duration' | 'call_count' | 'total_blks_read' | 'total_cpu_time' | 'error_count' | 'max_duration' | 'p50_duration' | 'p95_duration' | 'p99_duration' | 'total_rows' | 'total_shared_blks_hit' | 'total_wal_bytes'",
        'sort_order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(PostgresSlowQueryPatternSchema).array(),
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        queryId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        db_name: 'string',
        db_user: 'string',
        db_operation: 'string',
        'app?': 'string',
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresSlowQueryPatternDetailSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
    },
    query: {
      '~standard': type({
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'db_name?': 'string',
        'db_user?': 'string',
        'app?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(PostgresBlockingQuerySchema).array(),
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdLogsHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })['~standard'],
  },
  query: {
    '~standard': type({
      from_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      to_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'body_contains?': 'string',
      'severity?': "'DEBUG' | 'LOG' | 'INFO' | 'NOTICE' | 'WARNING' | 'ERROR' | 'FATAL' | 'PANIC'",
      'sort_order?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': type(PostgresLogEntrySchema).array(),
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdPrivateEndpointConfigHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ cloud_provider: 'string', region_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': OrganizationCloudRegionPrivateEndpointConfigSchema,
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdByocInfrastructureHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  json: { '~standard': ByocInfrastructurePostRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ByocConfigSchema,
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdByocInfrastructureValidateHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  json: { '~standard': ByocInfrastructureValidatePostRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'status?': type('number').describe('HTTP status code.'),
      'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      'result?': ByocInfrastructureValidationSchema,
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentTokenHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' })[
        '~standard'
      ],
    },
    json: { '~standard': ByocInfrastructureEnrollmentTokenPostRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocInfrastructureEnrollmentTokenSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' })[
        '~standard'
      ],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocInfrastructureDetailsSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' })[
        '~standard'
      ],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' })[
        '~standard'
      ],
    },
    json: { '~standard': ByocInfrastructurePatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocConfigSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' })[
        '~standard'
      ],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocInfrastructureProgressSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' })[
        '~standard'
      ],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocInfrastructureTagsResponseSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' })[
        '~standard'
      ],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocInfrastructurePrivateEndpointConfigSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' })[
        '~standard'
      ],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocCustomerAuthorizedAccessSchema,
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' })[
        '~standard'
      ],
    },
    json: { '~standard': ByocCustomerAuthorizedAccessPatchRequestSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocCustomerAuthorizedAccessSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ReversePrivateEndpointSchema).array(),
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsHandler =
  defineHandler({
    param: {
      '~standard': type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': CreateReversePrivateEndpointSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ReversePrivateEndpointSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        reversePrivateEndpointId: 'string.uuid',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ReversePrivateEndpointSchema,
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        reversePrivateEndpointId: 'string.uuid',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      })['~standard'],
    },
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        reversePrivateEndpointId: 'string.uuid',
      })['~standard'],
    },
    json: { '~standard': UpdateReversePrivateEndpointSchema['~standard'] },
    response: {
      '~standard': type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ReversePrivateEndpointSchema,
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 100')
          .describe(
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          ),
      })['~standard'],
    },
    response: {
      '~standard': type({
        result: type(PublicQueryApiEndpointListItemSchema)
          .array()
          .describe('Active Query API endpoints for the service.'),
        limit: type('number.integer').describe('Maximum number of results returned in this page.'),
        totalCount: type('number.integer | null').describe(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
        nextCursor: type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      })['~standard'],
    },
    json: { '~standard': PublicQueryApiEndpointRequestSchema['~standard'] },
    response: {
      '~standard': type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: PublicQueryApiEndpointSchema,
        '+': 'reject',
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        endpointId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested Query API endpoint.'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: PublicQueryApiEndpointSchema,
        '+': 'reject',
      })['~standard'],
    },
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        endpointId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested Query API endpoint.'),
      })['~standard'],
    },
    json: { '~standard': PublicQueryApiEndpointRequestSchema['~standard'] },
    response: {
      '~standard': type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: PublicQueryApiEndpointSchema,
        '+': 'reject',
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        endpointId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested Query API endpoint.'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('ID of the requested organization.'),
      serviceId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('ID of the requested service.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 100')
        .describe('Maximum number of records to return per page. Defaults to 100. Maximum is 100.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      result: type(PublicSavedQueryListItemSchema)
        .array()
        .describe('Saved queries for the service.'),
      limit: type('number.integer').describe('Maximum number of results returned in this page.'),
      totalCount: type('number.integer | null').describe(
        'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      ),
      nextCursor: type('string | null').describe(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
      status: type('number.integer').describe('HTTP status code.'),
      requestId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('Unique id assigned to every request. UUIDv4'),
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('ID of the requested organization.'),
      serviceId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('ID of the requested service.'),
    })['~standard'],
  },
  json: { '~standard': PublicSavedQueryRequestSchema['~standard'] },
  response: {
    '~standard': type({
      status: type('number.integer').describe('HTTP status code.'),
      requestId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('Unique id assigned to every request. UUIDv4'),
      result: PublicSavedQuerySchema,
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        queryId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested saved query.'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: PublicSavedQuerySchema,
        '+': 'reject',
      })['~standard'],
    },
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        queryId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested saved query.'),
      })['~standard'],
    },
    json: { '~standard': PublicSavedQueryRequestSchema['~standard'] },
    response: {
      '~standard': type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: PublicSavedQuerySchema,
        '+': 'reject',
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        queryId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested saved query.'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      })['~standard'],
    },
  })

export const postV1OrganizationsOrganizationIdUdfUploadsUrlHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('ID of the requested organization.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      status: type('number.integer').describe('HTTP status code.'),
      requestId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('Unique id assigned to every request. UUIDv4'),
      result: UdfUploadSessionSchema,
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdUdfsHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('ID of the requested organization.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 100')
        .describe('Maximum number of records to return per page. Defaults to 100. Maximum is 100.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      result: type(UdfSchema).array().describe('Latest version of each UDF in the organization.'),
      limit: type('number.integer').describe('Maximum number of results returned in this page.'),
      totalCount: type('number.integer | null').describe(
        'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      ),
      nextCursor: type('string | null').describe(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
      status: type('number.integer').describe('HTTP status code.'),
      requestId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('Unique id assigned to every request. UUIDv4'),
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdUdfsHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('ID of the requested organization.'),
    })['~standard'],
  },
  json: { '~standard': UdfCreateRequestSchema['~standard'] },
  response: {
    '~standard': type({
      status: type('number.integer').describe('HTTP status code.'),
      requestId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('Unique id assigned to every request. UUIDv4'),
      result: UdfSchema,
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdUdfsFunctionNameHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('ID of the requested organization.'),
      functionName: type('string')
        .and(/^[A-Za-z][A-Za-z0-9_]*$/)
        .describe('Name of the UDF.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      status: type('number.integer').describe('HTTP status code.'),
      requestId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('Unique id assigned to every request. UUIDv4'),
      result: UdfSchema,
      '+': 'reject',
    })['~standard'],
  },
})

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('ID of the requested organization.'),
      functionName: type('string')
        .and(/^[A-Za-z][A-Za-z0-9_]*$/)
        .describe('Name of the UDF.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      status: type('number.integer').describe('HTTP status code.'),
      requestId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('Unique id assigned to every request. UUIDv4'),
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('ID of the requested organization.'),
      functionName: type('string')
        .and(/^[A-Za-z][A-Za-z0-9_]*$/)
        .describe('Name of the UDF.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 100')
        .describe('Maximum number of records to return per page. Defaults to 100. Maximum is 100.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      result: type(UdfAttachmentSchema)
        .array()
        .describe('Current service attachments for the UDF in this page.'),
      limit: type('number.integer').describe('Maximum number of results returned in this page.'),
      totalCount: type('number.integer | null').describe(
        'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      ),
      nextCursor: type('string | null').describe(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
      status: type('number.integer').describe('HTTP status code.'),
      requestId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('Unique id assigned to every request. UUIDv4'),
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: UdfAttachmentSchema,
        '+': 'reject',
      })['~standard'],
    },
  })

export const putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      })['~standard'],
    },
    json: {
      '~standard': type({
        'version?': type('number.integer > 0').describe(
          'Version to attach. When omitted, the latest ready version is attached.',
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: UdfAttachmentSchema,
        '+': 'reject',
      })['~standard'],
    },
  })

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      })['~standard'],
    },
  })

export const getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('ID of the requested organization.'),
      functionName: type('string')
        .and(/^[A-Za-z][A-Za-z0-9_]*$/)
        .describe('Name of the UDF.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 100')
        .describe('Maximum number of records to return per page. Defaults to 100. Maximum is 100.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      result: type(UdfSchema).array().describe('Versions of the UDF in this page.'),
      limit: type('number.integer').describe('Maximum number of results returned in this page.'),
      totalCount: type('number.integer | null').describe(
        'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      ),
      nextCursor: type('string | null').describe(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
      status: type('number.integer').describe('HTTP status code.'),
      requestId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('Unique id assigned to every request. UUIDv4'),
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1OrganizationsOrganizationIdUdfsFunctionNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('ID of the requested organization.'),
      functionName: type('string')
        .and(/^[A-Za-z][A-Za-z0-9_]*$/)
        .describe('Name of the UDF.'),
    })['~standard'],
  },
  json: { '~standard': UdfVersionCreateRequestSchema['~standard'] },
  response: {
    '~standard': type({
      status: type('number.integer').describe('HTTP status code.'),
      requestId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .describe('Unique id assigned to every request. UUIDv4'),
      result: UdfSchema,
      '+': 'reject',
    })['~standard'],
  },
})

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersionHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('Version number of the UDF.'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      })['~standard'],
    },
  })
