import { t } from 'elysia'

export const ResourceTagsV1Schema = t.Object(
  {
    key: t.String({
      pattern: '^[a-zA-Z0-9._-]+$',
      minLength: 1,
      maxLength: 128,
      description: 'Tag key. Must be alphanumeric with dashes, underscores and dots.',
    }),
    value: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9._-]+$',
        maxLength: 256,
        description: 'Tag value. Must be alphanumeric with dashes, underscores and dots.',
      }),
    ),
  },
  { example: { key: 'Environment', value: 'staging' } },
)

export const ScalingScheduleEntrySchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Unique identifier for this schedule entry.' }),
  name: t.String({ description: 'Human-readable label for this schedule entry.' }),
  weekdays: t.Array(t.Integer({ maximum: 9007199254740991 }), {
    minItems: 1,
    description: 'Days of the week this entry applies to. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
  }),
  startHourUtc: t.Integer({
    minimum: 0,
    maximum: 23,
    description: 'UTC hour (0–23) when this entry becomes active (inclusive).',
  }),
  endHourUtc: t.Integer({
    minimum: 1,
    maximum: 24,
    description:
      'UTC hour (1–24) when this entry deactivates (exclusive). Must differ from startHourUtc. Set to 24 to end at midnight. Values less than startHourUtc create an overnight window spanning midnight.',
  }),
  autoscalingMode: t.UnionEnum(['vertical', 'horizontal'], {
    description:
      'Autoscaling mode for this entry. "vertical" runs a fixed replica count while memory scales; "horizontal" scales the replica count at a fixed per-replica memory. Defaults to "vertical" for entries persisted before the mode was exposed.',
    default: undefined,
  }),
  minReplicaMemoryGb: t.Optional(
    t.Number({
      description:
        'Minimum memory per replica (Gb) during this window. A range in vertical; in horizontal it equals maxReplicaMemoryGb (memory is fixed while the replica count scales).',
    }),
  ),
  maxReplicaMemoryGb: t.Optional(
    t.Number({
      description:
        'Maximum memory per replica (Gb) during this window. A range in vertical; in horizontal it equals minReplicaMemoryGb (memory is fixed while the replica count scales).',
    }),
  ),
  minReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Minimum number of replicas during this window. For a horizontal entry the replica count scales between minReplicas and maxReplicas; for a vertical entry minReplicas and maxReplicas are equal and report the fixed replica count (both omitted when the entry stored no count).',
    }),
  ),
  maxReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Maximum number of replicas during this window. For a horizontal entry the replica count scales between minReplicas and maxReplicas; for a vertical entry minReplicas and maxReplicas are equal and report the fixed replica count (both omitted when the entry stored no count).',
    }),
  ),
  idleScaling: t.Optional(
    t.Boolean({
      description:
        'Whether idle scaling is enabled during this window. Never true on a Gen 2 (v2-default) service.',
    }),
  ),
  idleTimeoutMinutes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Idle timeout in minutes during this window.',
    }),
  ),
  isActiveNow: t.Boolean({
    description:
      'Whether this entry is currently active. Scheduled times are indicative — actions are applied on a best-effort basis and may be delayed by a few minutes.',
  }),
})

export const ScalingScheduleBaseConfigSchema = t.Object({
  autoscalingMode: t.Optional(
    t.UnionEnum(['vertical', 'horizontal'], {
      description:
        'Autoscaling mode applied when no schedule entry is active. "vertical" runs a fixed replica count while memory scales; "horizontal" scales the replica count at a fixed per-replica memory.',
      default: undefined,
    }),
  ),
  minReplicaMemoryGb: t.Optional(
    t.Number({
      description:
        'Minimum memory per replica (Gb) when no schedule entry is active. Absent for services that do not autoscale memory.',
    }),
  ),
  maxReplicaMemoryGb: t.Optional(
    t.Number({
      description:
        'Maximum memory per replica (Gb) when no schedule entry is active. Absent for services that do not autoscale memory.',
    }),
  ),
  minReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Minimum number of replicas when no schedule entry is active.',
    }),
  ),
  maxReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum number of replicas when no schedule entry is active.',
    }),
  ),
  idleScaling: t.Optional(
    t.Boolean({ description: 'Whether idle scaling is enabled when no schedule entry is active.' }),
  ),
  idleTimeoutMinutes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Idle timeout in minutes when no schedule entry is active.',
    }),
  ),
})

export const ScalingScheduleSchema = t.Object({
  entries: t.Array(ScalingScheduleEntrySchema, { description: 'List of schedule entries.' }),
  baseConfig: ScalingScheduleBaseConfigSchema,
  activeEntryId: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'ID of the currently-active schedule entry. Absent when no entry is active and the base config is in effect.',
    }),
  ),
})

export const ScalingScheduleEntryRequestSchema = t.Object({
  name: t.String({
    example: 'Business hours',
    description: 'Human-readable label for this schedule entry.',
  }),
  weekdays: t.Array(t.Integer({ maximum: 9007199254740991 }), {
    minItems: 1,
    example: [1, 2, 3, 4, 5],
    description: 'Days of the week this entry applies to. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
  }),
  startHourUtc: t.Integer({
    minimum: 0,
    maximum: 23,
    example: 9,
    description: 'UTC hour (0–23) when this entry becomes active (inclusive).',
  }),
  endHourUtc: t.Integer({
    minimum: 1,
    maximum: 24,
    example: 17,
    description:
      'UTC hour (1–24) when this entry deactivates (exclusive). Must differ from startHourUtc. Set to 24 to end at midnight. Values less than startHourUtc create an overnight window spanning midnight.',
  }),
  autoscalingMode: t.Optional(
    t.UnionEnum(['vertical', 'horizontal'], {
      example: 'vertical',
      description:
        'Autoscaling mode for this entry. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
      default: undefined,
    }),
  ),
  minReplicaMemoryGb: t.Optional(
    t.Number({
      minimum: 8,
      maximum: 356,
      multipleOf: 4,
      example: 16,
      description:
        'Minimum memory per replica (Gb). Optional for vertical entries — provide both bounds for a memory range, or omit both to inherit memory from the base scaling config. Required for horizontal (both bounds, equal to maxReplicaMemoryGb — memory is fixed while the replica count scales). The upper bound is tier-dependent (lower for non-paid organizations) and enforced when the entry is applied.',
    }),
  ),
  maxReplicaMemoryGb: t.Optional(
    t.Number({
      minimum: 8,
      maximum: 356,
      multipleOf: 4,
      example: 16,
      description:
        'Maximum memory per replica (Gb). Optional for vertical entries — provide both bounds for a memory range, or omit both to inherit memory from the base scaling config. Required for horizontal (both bounds, equal to minReplicaMemoryGb — memory is fixed while the replica count scales). The upper bound is tier-dependent (lower for non-paid organizations) and enforced when the entry is applied.',
    }),
  ),
  numReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 3,
      description:
        'Fixed replica count for a vertical entry (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
    }),
  ),
  minReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 2,
      description:
        'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in a horizontal entry (autoscalingMode "horizontal"); when autoscalingMode is omitted or "vertical", an equal band (minReplicas === maxReplicas) is instead an accepted vertical fixed count and needs no horizontal entitlement. Must be provided together with maxReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
    }),
  ),
  maxReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 3,
      description:
        'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in a horizontal entry (autoscalingMode "horizontal"); when autoscalingMode is omitted or "vertical", an equal band (minReplicas === maxReplicas) is instead an accepted vertical fixed count and needs no horizontal entitlement. Must be provided together with minReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
    }),
  ),
  idleScaling: t.Optional(
    t.Boolean({
      description:
        'Whether idle scaling is enabled during this window. Cannot be true on a Gen 2 (v2-default) service.',
    }),
  ),
  idleTimeoutMinutes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Idle timeout in minutes during this window.',
    }),
  ),
})

export const ScalingSchedulePostRequestSchema = t.Object({
  entries: t.Array(ScalingScheduleEntryRequestSchema, {
    description: 'List of schedule entries. Pass an empty array to clear the schedule.',
  }),
})

export const CurrentScalingSchema = t.Object({
  effectiveAutoscalingMode: t.Optional(
    t.UnionEnum(['vertical', 'horizontal'], {
      description:
        'Autoscaling mode currently in effect on the running service. May diverge from the configured baseline mode while a schedule entry is active.',
      default: undefined,
    }),
  ),
  effectiveMinReplicaMemoryGb: t.Optional(
    t.Number({
      description:
        'Minimum memory per replica (Gb) currently applied to the running service. May diverge from the top-level `minReplicaMemoryGb` baseline while a schedule entry is active.',
    }),
  ),
  effectiveMaxReplicaMemoryGb: t.Optional(
    t.Number({
      description:
        'Maximum memory per replica (Gb) currently applied to the running service. May diverge from the top-level `maxReplicaMemoryGb` baseline while a schedule entry is active. Reflects the stored value: normally equal to `effectiveMinReplicaMemoryGb` in horizontal mode, but a legacy service stored with an unequal memory range reports the stored bounds as-is.',
    }),
  ),
  effectiveMinReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Minimum number of replicas currently applied to the running service. May diverge from the baseline while a schedule entry is active. Reflects the stored value: normally equal to `effectiveMaxReplicas` in vertical mode (a fixed replica count), but a legacy service stored with an unequal replica range reports the stored bounds as-is.',
    }),
  ),
  effectiveMaxReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Maximum number of replicas currently applied to the running service. May diverge from the baseline while a schedule entry is active.',
    }),
  ),
  effectiveIdleScaling: t.Optional(
    t.Boolean({
      description:
        'Whether idle scaling is currently in effect on the service. May diverge from the top-level `idleScaling` baseline while a schedule entry is active.',
    }),
  ),
  effectiveIdleTimeoutMinutes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Idle timeout in minutes currently in effect on the service. May diverge from the top-level `idleTimeoutMinutes` baseline while a schedule entry is active.',
    }),
  ),
  activeEntryId: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'ID of the schedule entry whose values are currently applied to the service. Absent when no entry is active.',
    }),
  ),
})

export const ServiceEndpointSchema = t.Object({
  protocol: t.Optional(
    t.UnionEnum(['https', 'nativesecure', 'mysql'], {
      example: 'mysql',
      description: "Endpoint protocol: 'https', 'nativesecure', 'mysql'.",
      default: undefined,
    }),
  ),
  host: t.Optional(t.String({ description: 'Service host name' })),
  port: t.Optional(t.Number({ description: 'Numeric port' })),
  username: t.Optional(
    t.Union([t.String({ description: 'Optional username for the endpoint' }), t.Null()]),
  ),
})

export const IpAccessListEntrySchema = t.Object({
  source: t.Optional(t.String({ description: 'IP or CIDR' })),
  description: t.Optional(
    t.String({
      description: 'Optional description of IPv4 address or IPv4 CIDR to allow access from',
    }),
  ),
})

export const ServiceSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique service ID.' })),
  name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
    }),
  ),
  provider: t.Optional(
    t.UnionEnum(['aws', 'gcp', 'azure'], { description: 'Cloud provider', default: undefined }),
  ),
  region: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Service region.', default: undefined },
    ),
  ),
  state: t.Optional(
    t.UnionEnum(
      [
        'starting',
        'stopping',
        'terminating',
        'softdeleting',
        'awaking',
        'partially_running',
        'provisioning',
        'running',
        'stopped',
        'terminated',
        'softdeleted',
        'degraded',
        'failed',
        'idle',
      ],
      { description: 'Current state of the service.', default: undefined },
    ),
  ),
  clickhouseVersion: t.Optional(t.String({ description: 'ClickHouse version of the service.' })),
  endpoints: t.Optional(
    t.Array(ServiceEndpointSchema, { description: 'List of all service endpoints.' }),
  ),
  tier: t.Optional(
    t.UnionEnum(
      [
        'development',
        'production',
        'dedicated_high_mem',
        'dedicated_high_cpu',
        'dedicated_standard',
        'dedicated_standard_n2d_standard_4',
        'dedicated_standard_n2d_standard_8',
        'dedicated_standard_n2d_standard_32',
        'dedicated_standard_n2d_standard_128',
        'dedicated_standard_n2d_standard_32_16SSD',
        'dedicated_standard_n2d_standard_64_24SSD',
      ],
      {
        description:
          "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production', 'dedicated_high_mem', 'dedicated_high_cpu', 'dedicated_standard', 'dedicated_standard_n2d_standard_4', 'dedicated_standard_n2d_standard_8', 'dedicated_standard_n2d_standard_32', 'dedicated_standard_n2d_standard_128', 'dedicated_standard_n2d_standard_32_16SSD', 'dedicated_standard_n2d_standard_64_24SSD'. Production services scale, Development are fixed size. Azure services don't support Development tier",
        deprecated: true,
        default: undefined,
      },
    ),
  ),
  minTotalMemoryGb: t.Optional(
    t.Number({
      minimum: 24,
      maximum: 1068,
      multipleOf: 12,
      example: 48,
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      deprecated: true,
    }),
  ),
  maxTotalMemoryGb: t.Optional(
    t.Number({
      minimum: 24,
      maximum: 1068,
      multipleOf: 12,
      example: 360,
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      deprecated: true,
    }),
  ),
  minReplicaMemoryGb: t.Optional(
    t.Number({
      minimum: 8,
      maximum: 356,
      multipleOf: 4,
      example: 16,
      description:
        'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
    }),
  ),
  maxReplicaMemoryGb: t.Optional(
    t.Number({
      minimum: 8,
      maximum: 356,
      multipleOf: 4,
      example: 120,
      description:
        'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
    }),
  ),
  numReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 3,
      description:
        "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers. Present only when the service uses vertical autoscaling. For horizontal autoscaling, use minReplicas and maxReplicas instead.",
    }),
  ),
  minReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 1,
      description:
        'Minimum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
    }),
  ),
  maxReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 5,
      description:
        'Maximum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
    }),
  ),
  autoscalingMode: t.UnionEnum(['vertical', 'horizontal'], {
    example: 'vertical',
    description:
      'Configured autoscaling mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory. This is the baseline configuration; the mode currently applied (which may differ while a schedule entry is active) is currentScaling.effectiveAutoscalingMode.',
    default: undefined,
  }),
  replicaMemoryGb: t.Optional(
    t.Number({
      minimum: 8,
      maximum: 356,
      multipleOf: 4,
      example: 32,
      description:
        'Fixed memory per replica in Gb for horizontal autoscaling. Present only when the service uses horizontal autoscaling. Must be a multiple of 4, at least 8 Gb, and at most 120 Gb for non paid services or 356 Gb for paid services.',
    }),
  ),
  idleScaling: t.Optional(
    t.Boolean({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    }),
  ),
  idleTimeoutMinutes: t.Optional(
    t.Number({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' }),
  ),
  ipAccessList: t.Optional(
    t.Array(IpAccessListEntrySchema, {
      description: 'List of IP addresses allowed to access the service',
    }),
  ),
  createdAt: t.Optional(t.Date({ description: 'Service creation timestamp. ISO-8601.' })),
  encryptionKey: t.Optional(
    t.String({ description: 'Optional customer provided disk encryption key' }),
  ),
  encryptionAssumedRoleIdentifier: t.Optional(
    t.String({ description: 'Optional role to use for disk encryption' }),
  ),
  iamRole: t.Optional(t.String({ description: 'IAM role used for accessing objects in s3' })),
  privateEndpointIds: t.Optional(t.Array(t.String(), { description: 'List of private endpoints' })),
  availablePrivateEndpointIds: t.Optional(
    t.Array(t.String(), {
      description: 'List of available private endpoints ids that can be attached to the service',
    }),
  ),
  dataWarehouseId: t.Optional(t.String({ description: 'Data warehouse containing this service' })),
  isPrimary: t.Optional(
    t.Boolean({ description: 'True if this service is the primary service in the data warehouse' }),
  ),
  isReadonly: t.Optional(
    t.Boolean({
      description:
        'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
    }),
  ),
  releaseChannel: t.Optional(
    t.UnionEnum(['slow', 'default', 'fast'], {
      description:
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
      default: undefined,
    }),
  ),
  byocId: t.Optional(
    t.String({
      description:
        "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
    }),
  ),
  hasTransparentDataEncryption: t.Optional(
    t.Boolean({
      description:
        'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
    }),
  ),
  profile: t.Optional(
    t.String({
      description:
        "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization.",
    }),
  ),
  transparentDataEncryptionKeyId: t.Optional(
    t.String({
      description:
        'The ID of the Transparent Data Encryption key used for the service. This is only available if hasTransparentDataEncryption is true.',
    }),
  ),
  encryptionRoleId: t.Optional(
    t.String({
      description:
        'The ID of the IAM role used for encryption. This is only available if hasTransparentDataEncryption is true.',
    }),
  ),
  complianceType: t.Optional(
    t.UnionEnum(['hipaa', 'pci'], {
      description: 'Type of regulatory compliance for service.',
      default: undefined,
    }),
  ),
  tags: t.Optional(
    t.Array(ResourceTagsV1Schema, {
      maxItems: 50,
      description: 'Tags associated with the service.',
    }),
  ),
  enableCoreDumps: t.Optional(
    t.Boolean({
      description:
        "True if the service's underline infra is enabled for collecting core dumps. This is an experimental feature",
    }),
  ),
  deletionProtection: t.Optional(
    t.Boolean({
      description:
        'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off.',
    }),
  ),
  scalingSchedule: t.Optional(ScalingScheduleSchema),
  currentScaling: CurrentScalingSchema,
})

export const PrivateEndpointConfigSchema = t.Object({
  endpointServiceId: t.Optional(
    t.String({
      description:
        'Unique identifier of the interface endpoint you created in your VPC with the AWS(Service Name), GCP(Target Service) or AZURE (Private Link Service) resource',
    }),
  ),
  privateDnsHostname: t.Optional(
    t.String({ description: 'Private DNS Hostname of the VPC you created' }),
  ),
})

export const ServiceQueryAPIEndpointSchema = t.Object({
  id: t.Optional(t.String({ description: 'The id of the service query endpoint' })),
  openApiKeys: t.Optional(
    t.Array(t.String(), {
      description: 'List of OpenAPI keys that can access the service query endpoint',
    }),
  ),
  roles: t.Optional(
    t.Array(t.UnionEnum(['sql_console_read_only', 'sql_console_admin'], { default: undefined }), {
      description: 'List of roles that can access the service query endpoint',
    }),
  ),
  allowedOrigins: t.Optional(
    t.String({ description: 'The allowed origins as comma separated list of domains' }),
  ),
})

export const ServiceEndpointChangeSchema = t.Object({
  protocol: t.Optional(t.Literal('mysql', { example: 'mysql', description: 'Endpoint protocol' })),
  enabled: t.Optional(t.Boolean({ description: 'Enable or disable the endpoint' })),
})

export const BackupEncryptionConfigSchema = t.Object(
  {},
  {
    example: {
      schema_version: 1,
      restore_key_pairs: [
        {
          customer_managed_encryption_key: {
            aws_kms_key_arn:
              'arn:aws:kms:us-east-1:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab',
          },
          encrypted_dek: '<base64 wrapped data encryption key>',
        },
      ],
    },
    description:
      'The `encryption_config.json` stored alongside this backup in your bucket, passed through unchanged. Supply the file contents verbatim rather than constructing this object — its shape is versioned and depends on your cloud provider. See [Export backups to your own cloud account](https://clickhouse.com/docs/cloud/manage/backups/export-backups-to-own-cloud-account) for what it contains.\n\nAccepted only for organizations enrolled in the private preview, and only when the backup is of a service that has transparent data encryption enabled. Such a restore always produces a service with transparent data encryption enabled, inherited from the source service.',
  },
)

export const IpAccessListPatchSchema = t.Object({
  add: t.Optional(
    t.Array(IpAccessListEntrySchema, {
      description: 'Elements to add. Executed after "remove" part is processed.',
    }),
  ),
  remove: t.Optional(
    t.Array(IpAccessListEntrySchema, {
      description: 'Elements to remove. Executed before "add" part is processed.',
    }),
  ),
})

export const InstanceTagsPatchSchema = t.Object({
  add: t.Optional(
    t.Array(ResourceTagsV1Schema, {
      maxItems: 50,
      description: 'Elements to add. Executed after "remove" part is processed.',
    }),
  ),
  remove: t.Optional(
    t.Array(ResourceTagsV1Schema, {
      maxItems: 50,
      description: 'Elements to remove. Executed before "add" part is processed.',
    }),
  ),
})

export const InstancePrivateEndpointsPatchSchema = t.Object({
  add: t.Optional(
    t.Array(t.String(), {
      description: 'Elements to add. Executed after "remove" part is processed.',
    }),
  ),
  remove: t.Optional(
    t.Array(t.String(), {
      description: 'Elements to remove. Executed before "add" part is processed.',
    }),
  ),
})

export const InstancePrivateEndpointSchema = t.Object({
  id: t.Optional(t.String({ description: 'Private endpoint identifier' })),
  description: t.Optional(t.String({ description: 'Description of private endpoint' })),
  cloudProvider: t.Optional(
    t.UnionEnum(['gcp', 'aws', 'azure'], {
      description: 'Cloud provider in which the private endpoint is lcoated',
      default: undefined,
    }),
  ),
  region: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Region in which the private endpoint is located', default: undefined },
    ),
  ),
})

export const OrganizationPrivateEndpointSchema = t.Object({
  id: t.Optional(t.String({ description: 'Private endpoint identifier' })),
  description: t.Optional(t.String({ description: 'Description of private endpoint' })),
  cloudProvider: t.Optional(
    t.UnionEnum(['gcp', 'aws', 'azure'], {
      description: 'Cloud provider in which the private endpoint is lcoated',
      default: undefined,
    }),
  ),
  region: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Region in which the private endpoint is located', default: undefined },
    ),
  ),
})

export const ByocConfigSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique identifier of the BYOC configuration' })),
  state: t.Optional(
    t.String({
      example: 'infra-ready',
      description:
        "State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready",
    }),
  ),
  accountId: t.Optional(
    t.String({
      example: '123456789012',
      description:
        'Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID',
    }),
  ),
  accountName: t.Optional(
    t.String({
      description:
        'DEPRECATED. Use `accountId` instead. Cloud account ID the BYOC infrastructure is bound to',
      deprecated: true,
    }),
  ),
  regionId: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description:
          'Region for which the BYOC has been configured and where it is possible to create services',
        default: undefined,
      },
    ),
  ),
  cloudProvider: t.Optional(
    t.UnionEnum(['gcp', 'aws', 'azure'], {
      description: 'Cloud provider of the region',
      default: undefined,
    }),
  ),
  displayName: t.Optional(t.String({ description: 'Human readable name for infrastructure' })),
  accessModel: t.Optional(
    t.String({
      example: 'standard',
      description:
        'How ClickHouse reaches the infrastructure: `standard` through a management role in your account, or `restricted` through a connector you install in a cluster you own',
    }),
  ),
})

export const ByocRestrictedFactsSchema = t.Object({
  clusterName: t.String({ description: 'Name of the EKS cluster the connector runs in' }),
  platformNodeGroup: t.Optional(
    t.String({ description: 'Node group the platform components run on. Omitted: `system`' }),
  ),
  availabilityZones: t.Optional(
    t.Array(t.String(), {
      description:
        'At least three distinct availability zones of the region. Omitted: the region default',
    }),
  ),
  namespacePrefix: t.Optional(
    t.String({
      description:
        'Prefix of the namespace each service runs in. Must match the executor configuration. Omitted: `ns-`',
    }),
  ),
  executorRoleArn: t.Optional(
    t.String({
      description:
        'Direct image mode only (required there): IAM role of the connector executor, in `accountId`',
    }),
  ),
  nodeRoleArns: t.Optional(
    t.Array(t.String(), {
      description:
        'Direct image mode only (required there): IAM roles of the cluster nodes, in `accountId`',
    }),
  ),
  imageMode: t.String({
    example: 'bundle',
    description:
      'How the connector pulls platform images: `direct` from the ClickHouse registry, or `bundle` from `imageRegistry`',
  }),
  imageRegistry: t.Optional(
    t.String({
      description:
        'Bundle image mode only (required there): OCI repository root holding the platform images',
    }),
  ),
  dataBucket: t.String({ description: 'S3 bucket services store data in' }),
  backupBucket: t.String({ description: 'S3 bucket services store backups in' }),
  storageRoleArn: t.String({
    description: 'IAM role services assume to reach the buckets, in `accountId`',
  }),
  scraperEndpoint: t.Optional(
    t.String({
      example: 'http://clicklink-connector-scraper.clicklink.svc.cluster.local:9093/api/v1/write',
      description:
        'Remote-write URL of the connector scraper. Required unless `enableMonitoring` is false',
    }),
  ),
  enableMonitoring: t.Optional(
    t.Boolean({ description: 'Install the monitoring components. Default true' }),
  ),
  enableSnapshotController: t.Optional(
    t.Boolean({ description: 'Install the volume snapshot controller. Default true' }),
  ),
  enableAutoscaler: t.Optional(
    t.Boolean({ description: 'Install the ClickHouse autoscaler. Default false' }),
  ),
})

export const ByocConnectorComponentSchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'scraper',
      description: 'Connector component, e.g. scraper, executor or troubleshooter',
    }),
  ),
  state: t.Optional(t.String({ description: 'State the component last reported' })),
  version: t.Optional(t.String({ description: 'Version the component last reported' })),
  lastHeartbeatAt: t.Optional(t.Date({ description: 'Last heartbeat of the component. ISO-8601' })),
})

export const ByocConnectorSchema = t.Object({
  lastHeartbeatAt: t.Optional(
    t.Date({
      description:
        'Last heartbeat of the connector. ISO-8601. Absent until the connector first reports',
    }),
  ),
  components: t.Optional(
    t.Array(ByocConnectorComponentSchema, { description: 'Components the connector reports on' }),
  ),
  platformState: t.Optional(
    t.String({ description: 'State of the platform layer the connector installs' }),
  ),
  platformDetail: t.Optional(
    t.String({ description: 'What you need to do when the platform layer waits on you' }),
  ),
})

export const ByocInfrastructureEnrollmentTokenSchema = t.Object({
  token: t.String({
    description:
      'One-time token the connector enrolls with. It cannot be read again after this response',
  }),
  expiresAt: t.Date({ description: 'When the token expires. ISO-8601' }),
})

export const OrganizationCapabilitiesSchema = t.Object({
  snapshots: t.Optional(
    t.Boolean({
      description:
        'Whether the organization is eligible to enable snapshots on its primary services.',
    }),
  ),
})

export const OrganizationSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique organization ID.' })),
  createdAt: t.Optional(
    t.Date({ description: 'The timestamp the organization was created. ISO-8601.' }),
  ),
  name: t.Optional(t.String({ description: 'Name of the organization.' })),
  privateEndpoints: t.Optional(
    t.Array(OrganizationPrivateEndpointSchema, {
      description: 'List of private endpoints for organization',
    }),
  ),
  byocConfig: t.Optional(
    t.Array(ByocConfigSchema, { description: 'BYOC configuration for the organization' }),
  ),
  enableCoreDumps: t.Optional(
    t.Boolean({
      description:
        'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
    }),
  ),
  capabilities: t.Optional(OrganizationCapabilitiesSchema),
  knowledgeBasedAiSupportEnabled: t.ReadonlyOptional(
    t.Boolean({
      description:
        "Whether knowledge-based AI support, which answers support questions with an AI model trained on public documentation, is turned on in the organization's settings. Read-only.",
      readOnly: true,
    }),
  ),
  aiDataUseForProductImprovementEnabled: t.ReadonlyOptional(
    t.Boolean({
      description:
        "Whether the organization's settings allow AI inputs, outputs and related metadata to be used for product improvement and support. Read-only.",
      readOnly: true,
    }),
  ),
})

export const OrganizationCloudRegionPrivateEndpointConfigSchema = t.Object({
  endpointServiceId: t.Optional(
    t.String({
      description:
        'Unique identifier of the interface endpoint you created in your VPC with the AWS(Service Name) or GCP(Target Service) resource',
    }),
  ),
})

export const PrometheusDiscoveryLabelsSchema = t.Object(
  {
    __scheme__: t.Optional(
      t.String({ description: 'URL scheme Prometheus must scrape the target with.' }),
    ),
    __metrics_path__: t.Optional(
      t.String({ description: 'Path of the per-service Prometheus metrics endpoint.' }),
    ),
    __param_filtered_metrics: t.Optional(
      t.String({
        description: 'Value passed as the filtered_metrics query parameter on each scrape.',
      }),
    ),
    clickhouse_org_id: t.Optional(
      t.String({ format: 'uuid', description: 'Organization ID the service belongs to.' }),
    ),
    clickhouse_service_id: t.Optional(t.String({ format: 'uuid', description: 'Service ID.' })),
    clickhouse_discovery_service_name: t.Optional(t.String({ description: 'Service name.' })),
    __meta_clickhouse_region: t.Optional(
      t.String({ description: 'Service region, for example `us-east-1`.' }),
    ),
    __meta_clickhouse_provider: t.Optional(
      t.String({ description: 'Cloud provider, for example `aws`.' }),
    ),
  },
  { additionalProperties: t.String() },
)

export const PrometheusDiscoveryTargetGroupSchema = t.Object({
  targets: t.Optional(
    t.Array(t.String(), { description: 'Host (and port) of the ClickHouse Cloud API.' }),
  ),
  labels: t.Optional(PrometheusDiscoveryLabelsSchema),
})

export const OrganizationPatchPrivateEndpointSchema = t.Object({
  id: t.Optional(t.String({ description: 'Private endpoint identifier' })),
  description: t.Optional(t.String({ description: 'Optional description of private endpoint' })),
  cloudProvider: t.Optional(
    t.UnionEnum(['gcp', 'aws', 'azure'], {
      description: 'Cloud provider in which the private endpoint is lcoated',
      default: undefined,
    }),
  ),
  region: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Region in which the private endpoint is located', default: undefined },
    ),
  ),
})

export const OrganizationPrivateEndpointsPatchSchema = t.Object({
  add: t.Optional(
    t.Array(OrganizationPatchPrivateEndpointSchema, {
      description:
        'DEPRECATED. Elements to add. Executed after "remove" part is processed. Please use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field instead to modify the private endpoints.',
      deprecated: true,
    }),
  ),
  remove: t.Optional(
    t.Array(OrganizationPatchPrivateEndpointSchema, {
      description: 'Elements to remove. Executed before "add" part is processed.',
    }),
  ),
})

export const ByocInfrastructureTagsSchema = t.Record(t.String(), t.String(), { maxProperties: 50 })

export const ByocInfrastructureValidationCheckSchema = t.Object({
  name: t.Optional(
    t.String({ example: 'Create EKS cluster', description: 'Human readable name of the check' }),
  ),
  action: t.Optional(
    t.String({
      example: 'eks:CreateCluster',
      description: 'Cloud permission or action the check simulated',
    }),
  ),
  allowed: t.Optional(
    t.Boolean({ description: 'Whether the account allowed the simulated action' }),
  ),
  reason: t.Optional(
    t.String({
      example: 'implicitDeny',
      description: 'Cloud-provider detail for a denied check, e.g. an IAM decision reason',
    }),
  ),
  group: t.Optional(
    t.String({
      description:
        'Free-form grouping of related checks, e.g. base or vpc-write. Groupings may change as validations evolve',
    }),
  ),
})

export const ByocInfrastructureValidationSchema = t.Object({
  cloudProvider: t.Optional(
    t.UnionEnum(['gcp', 'aws', 'azure'], {
      description: 'Cloud provider of the requested region',
      default: undefined,
    }),
  ),
  allPassed: t.Optional(t.Boolean({ description: 'True when every check passed' })),
  anyPassed: t.Optional(t.Boolean({ description: 'True when at least one check passed' })),
  supported: t.Optional(
    t.Boolean({
      description:
        'Whether preflight validation is implemented for the requested cloud and configuration. When false, an empty check list means nothing was verified rather than everything passed',
    }),
  ),
  checks: t.Optional(
    t.Array(ByocInfrastructureValidationCheckSchema, {
      description: 'Individual permission checks with their outcomes',
    }),
  ),
})

export const ByocInfrastructureTagsResponseSchema = t.Object({ tags: ByocInfrastructureTagsSchema })

export const ByocInfrastructurePrivateEndpointConfigSchema = t.Object({
  endpointName: t.String({
    description:
      'Cloud-provider identifier of the private link endpoint service of the infrastructure: VPC endpoint service name on AWS, Private Service Connect service attachment on GCP, or Private Link service on Azure',
  }),
  privateDnsHostname: t.String({
    description:
      'Private DNS hostname under which services of the infrastructure are reachable over private link',
  }),
})

export const ByocInfrastructureDetailsSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique identifier of the BYOC infrastructure' })),
  state: t.Optional(
    t.String({
      example: 'infra-ready',
      description:
        "State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready",
    }),
  ),
  accountId: t.Optional(
    t.String({
      example: '123456789012',
      description:
        'Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID',
    }),
  ),
  regionId: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Region the BYOC infrastructure is located in', default: undefined },
    ),
  ),
  cloudProvider: t.Optional(
    t.UnionEnum(['gcp', 'aws', 'azure'], {
      description: 'Cloud provider of the region',
      default: undefined,
    }),
  ),
  displayName: t.Optional(t.String({ description: 'Human readable name for infrastructure' })),
  enablePrivateLink: t.Optional(
    t.Boolean({
      description: 'Whether private link connectivity is enabled on the infrastructure',
    }),
  ),
  enablePrivateLoadBalancer: t.Optional(
    t.Boolean({
      description: 'Whether the private load balancer is enabled on the infrastructure',
    }),
  ),
  enablePublicLoadBalancer: t.Optional(
    t.Boolean({ description: 'Whether the public load balancer is enabled on the infrastructure' }),
  ),
  vpcCidrRange: t.Optional(
    t.String({
      example: '10.0.0.0/16',
      description: 'CIDR range of the ClickHouse-managed VPC. Absent for BYO-VPC infrastructures',
    }),
  ),
  vpcAvailabilityZoneList: t.Optional(
    t.Array(t.String(), {
      example: ['us-east-1a', 'us-east-1b', 'us-east-1c'],
      description: 'Availability zones the infrastructure spans',
    }),
  ),
  isByoVpc: t.Optional(
    t.Boolean({
      description:
        'True when the infrastructure runs in a customer-provided VPC (BYO-VPC) instead of a ClickHouse-managed one',
    }),
  ),
  byoVpcId: t.Optional(
    t.String({
      example: 'vpc-0abc1234def567890',
      description: 'Customer VPC ID or network name (BYO-VPC only)',
    }),
  ),
  byoVpcPrivateSubnetIds: t.Optional(
    t.Array(t.String(), {
      description: 'Customer private subnet IDs or names (BYO-VPC only; exactly one entry on GCP)',
    }),
  ),
  byoVpcPodCidrRangeNames: t.Optional(
    t.Array(t.String(), {
      description:
        'Secondary IP range names pinned for pod IPs (GCP BYO-VPC only). Absent when all secondary ranges are used',
    }),
  ),
  byoVpcSharedVpcHostProjectId: t.Optional(
    t.String({
      description:
        'Shared VPC host project owning the VPC and subnet (GCP BYO-VPC only). Absent when the VPC lives in the service project',
    }),
  ),
  gcpPscSubnetId: t.Optional(
    t.String({
      description:
        'Customer-provided Private Service Connect NAT subnet name configured for private link (GCP BYO-VPC only)',
    }),
  ),
  accessModel: t.Optional(
    t.String({
      example: 'standard',
      description:
        'Access model of the infrastructure: `standard` or `restricted`. With `restricted`, private link, load balancer and VPC fields are false or absent',
    }),
  ),
  restrictedFacts: t.Optional(ByocRestrictedFactsSchema),
  connector: t.Optional(ByocConnectorSchema),
})

export const ByocInfrastructureProgressStageSchema = t.Recursive((Self) =>
  t.Object({
    name: t.Optional(
      t.String({ example: 'vpc', description: 'Name of the provisioning stage or resource' }),
    ),
    status: t.Optional(
      t.UnionEnum(['not_started', 'pending', 'waiting', 'in_progress', 'ready', 'failed'], {
        example: 'ready',
        description: 'Status of this stage',
        default: undefined,
      }),
    ),
    updatedAt: t.Optional(
      t.Date({ description: 'Timestamp the stage status last changed. ISO-8601' }),
    ),
    message: t.Optional(
      t.String({
        description: 'Human readable detail for the current status, e.g. an error message',
      }),
    ),
    subStages: t.Optional(
      t.Array(Self, { description: 'Nested stages; leaf entries are individual cloud resources' }),
    ),
  }),
)

export const ByocInfrastructureProgressSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique identifier of the BYOC infrastructure' })),
  status: t.Optional(
    t.UnionEnum(['not_started', 'pending', 'waiting', 'in_progress', 'ready', 'failed'], {
      example: 'in_progress',
      description: 'Overall provisioning status of the infrastructure',
      default: undefined,
    }),
  ),
  updatedAt: t.Optional(
    t.Date({ description: 'Timestamp the overall status last changed. ISO-8601' }),
  ),
  stages: t.Optional(
    t.Array(ByocInfrastructureProgressStageSchema, {
      description: 'Top-level provisioning stages with their nested resources',
    }),
  ),
})

export const RBACPolicyTagsSchema = t.Object({
  grants: t.Optional(
    t.Array(t.String(), { description: 'Optional list of database grants (e.g., database names)' }),
  ),
  roleV2: t.Optional(
    t.UnionEnum(['sql-console-readonly', 'sql-console-admin'], {
      description: 'Optional SQL console role type',
      default: undefined,
    }),
  ),
})

export const RBACPolicySchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique policy identifier' })),
  roleId: t.Optional(t.String({ description: 'ID of the role this policy belongs to' })),
  tenantId: t.Optional(t.String({ description: 'Tenant resource ID (e.g., organization/uuid)' })),
  allowDeny: t.Optional(
    t.UnionEnum(['ALLOW', 'DENY'], {
      description: 'Whether this policy allows or denies access',
      default: undefined,
    }),
  ),
  permissions: t.Optional(
    t.Array(t.String(), { description: 'List of permissions granted or denied by this policy' }),
  ),
  resources: t.Optional(
    t.Array(t.String(), {
      description: 'List of resource IDs this policy applies to (e.g., instance/uuid, instance/*)',
    }),
  ),
  tags: t.Optional(RBACPolicyTagsSchema),
})

export const RBACRoleSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique role identifier' })),
  tenantId: t.Optional(t.String({ description: 'Tenant resource ID (e.g., organization/uuid)' })),
  ownerId: t.Optional(t.String({ description: 'Owner resource ID (e.g., organization/uuid)' })),
  name: t.Optional(t.String({ description: 'Name of the role' })),
  type: t.Optional(
    t.UnionEnum(['system', 'custom'], {
      description: 'Whether this is a system role or a custom role',
      default: undefined,
    }),
  ),
  actors: t.Optional(
    t.Array(t.String(), {
      description:
        'List of actor resource IDs assigned to this role (e.g., user/uuid, apiKey/uuid)',
    }),
  ),
  policies: t.Optional(
    t.Array(RBACPolicySchema, { description: 'List of policies associated with this role' }),
  ),
  createdAt: t.Optional(t.Date({ description: 'Timestamp when the role was created. ISO-8601.' })),
  updatedAt: t.Optional(
    t.Date({ description: 'Timestamp when the role was last updated. ISO-8601.' }),
  ),
})

export const RBACPolicyCreateRequestSchema = t.Object({
  allowDeny: t.UnionEnum(['ALLOW', 'DENY'], {
    description: 'Whether this policy allows or denies access',
    default: undefined,
  }),
  permissions: t.Array(t.String(), {
    description: 'List of permissions to grant or deny (e.g., ["control-plane:organization:view"])',
  }),
  resources: t.Array(t.String(), {
    description:
      'List of resource IDs this policy applies to (e.g., ["instance/uuid", "instance/*"])',
  }),
  tags: t.Optional(RBACPolicyTagsSchema),
})

export const RoleCreateRequestSchema = t.Object({
  name: t.String({ description: 'Name of the role' }),
  actors: t.Array(t.String(), {
    description:
      'List of actor resource IDs to assign to this role (e.g., ["user/uuid", "apiKey/uuid"])',
  }),
  policies: t.Array(RBACPolicyCreateRequestSchema, {
    description: 'List of policies to create for this role',
  }),
})

export const RoleUpdateRequestSchema = t.Object({
  name: t.Optional(t.String({ description: 'New name for the role' })),
  actors: t.Optional(
    t.Array(t.String(), {
      description: 'New list of actor resource IDs (replaces existing actors)',
    }),
  ),
  policies: t.Optional(
    t.Array(RBACPolicyCreateRequestSchema, {
      description: 'New list of policies (replaces existing policies)',
    }),
  ),
})

export const UsageCostMetricsSchema = t.Object({
  storageCHC: t.Optional(
    t.Number({
      description:
        'Cost of storage in ClickHouse Credits (CHCs). Applies to dataWarehouse entities.',
    }),
  ),
  backupCHC: t.Optional(
    t.Number({
      description:
        'Cost of backup in ClickHouse Credits (CHCs). Applies to dataWarehouse entities.',
    }),
  ),
  computeCHC: t.Optional(
    t.Number({
      description:
        'Cost of compute in ClickHouse Credits (CHCs). Applies to service and clickpipe entities.',
    }),
  ),
  dataTransferCHC: t.Optional(
    t.Number({
      description:
        'Cost of data transfer in ClickHouse Credits (CHCs). Applies to clickpipe entities.',
    }),
  ),
  initialLoadCHC: t.Optional(
    t.Number({
      description:
        'Cost of initial load and resyncs in ClickHouse Credits (CHCs). Applies to clickpipe entities.',
    }),
  ),
  publicDataTransferCHC: t.Optional(
    t.Number({
      description:
        'Cost of data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    }),
  ),
  interRegionTier1DataTransferCHC: t.Optional(
    t.Number({
      description:
        'Cost of tier1 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    }),
  ),
  interRegionTier2DataTransferCHC: t.Optional(
    t.Number({
      description:
        'Cost of tier2 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    }),
  ),
  interRegionTier3DataTransferCHC: t.Optional(
    t.Number({
      description:
        'Cost of tier3 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    }),
  ),
  interRegionTier4DataTransferCHC: t.Optional(
    t.Number({
      description:
        'Cost of tier4 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    }),
  ),
})

export const UsageCostRecordSchema = t.Object({
  dataWarehouseId: t.Optional(
    t.String({
      format: 'uuid',
      description: 'ID of the dataWarehouse this entity belongs to (or is).',
    }),
  ),
  serviceId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description:
          'ID of the service this entity belongs to (or is). Set to null for dataWarehouse entities.',
      }),
      t.Null(),
    ]),
  ),
  date: t.Optional(
    t.Date({ description: 'Date of the usage. ISO-8601 date, based on the UTC timezone.' }),
  ),
  entityType: t.Optional(
    t.UnionEnum(['datawarehouse', 'service', 'clickpipe'], {
      description: 'Type of the entity.',
      default: undefined,
    }),
  ),
  entityId: t.Optional(t.String({ format: 'uuid', description: 'Unique ID of the entity.' })),
  entityName: t.Optional(t.String({ description: 'Name of the entity.' })),
  metrics: t.Optional(UsageCostMetricsSchema),
  totalCHC: t.Optional(
    t.Number({ description: 'Total cost of usage in ClickHouse Credits (CHCs) for this entity.' }),
  ),
  locked: t.Optional(
    t.Boolean({
      description:
        'When true, the record is immutable. Unlocked records are subject to change until locked.',
    }),
  ),
})

export const UsageCostSchema = t.Object({
  grandTotalCHC: t.Optional(
    t.Number({ description: 'Grand total cost of usage in ClickHouse Credits (CHCs).' }),
  ),
  costs: t.Optional(
    t.Array(UsageCostRecordSchema, {
      description: 'List of daily, per-entity usage cost records.',
    }),
  ),
})

export const CustomPrivateDnsMappingSchema = t.Object({
  privateDnsName: t.Optional(
    t.String({
      example: '*.my-service.example.com',
      description:
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
    }),
  ),
  targetId: t.Optional(
    t.String({
      example: 'rcfg-097648d8068504966',
      description:
        'Optional DNS target ID. For VPC_RESOURCE, it is the CHILD resource configuration ID (rcfg-…), or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, it is an AWS availability zone ID (for example use1-az1, not the zone name us-east-1a) that the endpoint service offers and ClickPipes supports in the region; if the endpoint is not in that zone yet, ClickPipes adds the zone to the endpoint. Cross-region VPC endpoint services reject targetId. Not supported for other endpoint types. Set it at create time to route a custom DNS name to that target. If the target is not reported in dnsTargets yet, the mapping is not served until it appears; it does not fall back to the default target. If omitted, the default target is used. For VPC_RESOURCE, once dnsTargets is non-empty, adding or changing a targetId requires an ID in that list; unchanged target IDs are not re-checked.',
    }),
  ),
})

export const ReversePrivateEndpointPrivateDnsMappingSchema = t.Object({
  privateDnsName: t.Optional(
    t.String({
      example: 'my-service.example.com',
      description: 'Provider private DNS name reported by the Reverse Private Endpoint.',
    }),
  ),
  internalDnsName: t.Optional(
    t.String({
      example:
        'vpce-0123456789abcdef0-abcdefg.vpce-svc-0123456789abcdef0.us-east-1.vpce.amazonaws.com',
      description: 'Internal DNS target for the provider private DNS name.',
    }),
  ),
})

export const ReversePrivateEndpointDnsTargetSchema = t.Object({
  id: t.Optional(
    t.String({
      example: 'rcfg-097648d8068504966',
      description:
        'DNS target ID. For VPC_RESOURCE, the associated CHILD resource configuration ID, or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, the AWS availability zone ID of the zonal endpoint DNS name.',
    }),
  ),
  kind: t.Optional(
    t.String({
      example: 'RESOURCE_CONFIGURATION',
      description:
        "DNS target kind. Current values: 'RESOURCE_CONFIGURATION', 'AVAILABILITY_ZONE'. RESOURCE_CONFIGURATION is used for VPC_RESOURCE targets and AVAILABILITY_ZONE for VPC_ENDPOINT_SERVICE zonal targets. New kinds may be added, so clients must accept unknown values.",
    }),
  ),
  internalDnsName: t.Optional(
    t.String({
      example:
        'vpce-052ef252671124ada.rcfg-097648d8068504966.4232ccc.vpc-lattice-rsc.us-east-1.on.aws',
      description:
        'Internal DNS name currently reported for this target. To select a target for a custom private DNS mapping, use its id as targetId.',
    }),
  ),
})

export const CreateReversePrivateEndpointSchema = t.Object({
  description: t.String({
    example: 'My reverse private endpoint',
    description: 'Reverse private endpoint description. Maximum length is 255 characters.',
  }),
  type: t.UnionEnum(
    ['VPC_ENDPOINT_SERVICE', 'VPC_RESOURCE', 'MSK_MULTI_VPC', 'GCP_PSC_SERVICE_ATTACHMENT'],
    {
      example: 'VPC_ENDPOINT_SERVICE',
      description: 'Reverse private endpoint type.',
      default: undefined,
    },
  ),
  vpcEndpointServiceName: t.Optional(
    t.String({
      example: 'com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567',
      description: 'VPC endpoint service name.',
    }),
  ),
  vpcResourceConfigurationId: t.Optional(
    t.String({
      example: 'rcfg-12345678901234567',
      description: 'VPC resource configuration ID. Required for VPC_RESOURCE type.',
    }),
  ),
  vpcResourceShareArn: t.Optional(
    t.String({
      example: 'arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567',
      description: 'VPC resource share ARN. Required for VPC_RESOURCE type.',
    }),
  ),
  mskClusterArn: t.Optional(
    t.String({
      example:
        'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
      description: 'MSK cluster ARN. Required for MSK_MULTI_VPC type.',
    }),
  ),
  mskAuthentication: t.Optional(
    t.UnionEnum(['SASL_IAM', 'SASL_SCRAM'], {
      example: 'SASL_IAM',
      description: 'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
      default: undefined,
    }),
  ),
  gcpServiceAttachment: t.Optional(
    t.String({
      example: 'projects/my-project/regions/us-central1/serviceAttachments/my-service',
      description:
        'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
    }),
  ),
  customPrivateDnsMappings: t.Optional(
    t.Array(CustomPrivateDnsMappingSchema, {
      example: [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
      description:
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
    }),
  ),
})

export const UpdateReversePrivateEndpointSchema = t.Object({
  customPrivateDnsMappings: t.Optional(
    t.Array(CustomPrivateDnsMappingSchema, {
      example: [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
      description:
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
    }),
  ),
})

export const ReversePrivateEndpointSchema = t.Object({
  description: t.Optional(
    t.String({
      example: 'My reverse private endpoint',
      description: 'Reverse private endpoint description. Maximum length is 255 characters.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(
      ['VPC_ENDPOINT_SERVICE', 'VPC_RESOURCE', 'MSK_MULTI_VPC', 'GCP_PSC_SERVICE_ATTACHMENT'],
      {
        example: 'VPC_ENDPOINT_SERVICE',
        description: 'Reverse private endpoint type.',
        default: undefined,
      },
    ),
  ),
  vpcEndpointServiceName: t.Optional(
    t.Union([
      t.String({
        example: 'com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567',
        description: 'VPC endpoint service name.',
      }),
      t.Null(),
    ]),
  ),
  vpcResourceConfigurationId: t.Optional(
    t.Union([
      t.String({
        example: 'rcfg-12345678901234567',
        description: 'VPC resource configuration ID. Required for VPC_RESOURCE type.',
      }),
      t.Null(),
    ]),
  ),
  vpcResourceShareArn: t.Optional(
    t.Union([
      t.String({
        example: 'arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567',
        description: 'VPC resource share ARN. Required for VPC_RESOURCE type.',
      }),
      t.Null(),
    ]),
  ),
  mskClusterArn: t.Optional(
    t.Union([
      t.String({
        example:
          'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
        description: 'MSK cluster ARN. Required for MSK_MULTI_VPC type.',
      }),
      t.Null(),
    ]),
  ),
  mskAuthentication: t.Optional(
    t.Union([
      t.UnionEnum(['SASL_IAM', 'SASL_SCRAM'], {
        example: 'SASL_IAM',
        description: 'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  gcpServiceAttachment: t.Optional(
    t.Union([
      t.String({
        example: 'projects/my-project/regions/us-central1/serviceAttachments/my-service',
        description:
          'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
      }),
      t.Null(),
    ]),
  ),
  customPrivateDnsMappings: t.Optional(
    t.Array(CustomPrivateDnsMappingSchema, {
      example: [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
      description:
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
    }),
  ),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '12345678-1234-1234-1234-123456789012',
      description: 'Reverse private endpoint ID.',
    }),
  ),
  serviceId: t.Optional(
    t.String({
      format: 'uuid',
      example: '12345678-1234-1234-1234-123456789012',
      description: 'ClickHouse service ID reverse private endpoint is associated with.',
    }),
  ),
  endpointId: t.Optional(
    t.String({
      example: 'vpce-12345678901234567',
      description: 'Reverse private endpoint endpoint ID.',
    }),
  ),
  dnsNames: t.Optional(
    t.Array(t.String(), {
      example: ['vpce-12345678901234567-abcdefg.execute-api.us-east-1.vpce.amazonaws.com'],
      description: 'Reverse private endpoint internal DNS names.',
    }),
  ),
  privateDnsNames: t.Optional(
    t.Array(t.String(), {
      example: ['vpce-12345678901234567-abcdefg.execute-api.us-east-1.vpce.amazonaws.com'],
      description: 'Reverse private endpoint private DNS names.',
    }),
  ),
  privateDnsMappings: t.Optional(
    t.Array(ReversePrivateEndpointPrivateDnsMappingSchema, {
      example: [
        { privateDnsName: 'my-service.example.com', internalDnsName: 'internal.example.com' },
      ],
      description:
        'Read-only provider private DNS names and their internal DNS targets reported by the Reverse Private Endpoint. For VPC_RESOURCE, this list can be empty when CHILD resources have no provider private DNS.',
    }),
  ),
  dnsTargets: t.Optional(
    t.Array(ReversePrivateEndpointDnsTargetSchema, {
      example: [
        {
          id: 'rcfg-097648d8068504966',
          kind: 'RESOURCE_CONFIGURATION',
          internalDnsName: 'internal.example.com',
        },
      ],
      description:
        'Read-only DNS targets the Reverse Private Endpoint currently reports. For VPC_RESOURCE, there is one RESOURCE_CONFIGURATION target per resource configuration association, identified by its CHILD resource configuration ID, or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, there is one AVAILABILITY_ZONE target per zonal endpoint DNS name, identified by its AWS availability zone ID; the regional DNS name is the default target and is not listed. Cross-region VPC endpoint services report no AVAILABILITY_ZONE targets. Other endpoint types report an empty list. Targets can appear over time; a custom mapping with a targetId that is not reported yet is not served until it appears.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(
      [
        'Unknown',
        'Provisioning',
        'Deleting',
        'Ready',
        'Failed',
        'PendingAcceptance',
        'Rejected',
        'Expired',
      ],
      { example: 'Ready', description: 'Reverse private endpoint status.', default: undefined },
    ),
  ),
})

export const PLAINSchema = t.Object({
  username: t.Optional(t.String({ example: 'postgres_user', description: 'Database username.' })),
  password: t.Optional(
    t.String({ example: 'your_secure_password', description: 'Database password.' }),
  ),
})

export const MskIamUserSchema = t.Object({
  accessKeyId: t.Optional(t.String({ description: 'IAM access key ID.' })),
  secretKey: t.Optional(t.String({ description: 'IAM secret key.' })),
})

export const ServiceAccountSchema = t.Object({
  serviceAccountFile: t.String({
    description: 'Google Cloud service account JSON key file content, base64 encoded.',
  }),
})

export const ClickPipeKafkaOffsetSchema = t.Object({
  strategy: t.Optional(
    t.UnionEnum(['from_beginning', 'from_latest', 'from_timestamp'], {
      description: 'Offset strategy.',
      default: undefined,
    }),
  ),
  timestamp: t.Optional(
    t.Union([
      t.String({
        example: '2021-01-01T00:00',
        description:
          'A minute precision UTC timestamp to start from. Required for "from_timestamp" strategy.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipeKafkaConfluentSchemaRegistrySchema = t.Object({
  type: t.Optional(
    t.Literal('confluent', {
      description:
        "Type of the schema registry. Defaults to 'confluent' (a Confluent-compatible REST registry).",
    }),
  ),
  url: t.String({
    example: 'https://psrc-aa00.us-east-2.aws.confluent.cloud/schemas/ids/100004',
    description: 'Schema URL. HTTPS required.',
  }),
  authentication: t.Optional(
    t.String({
      example: 'PLAIN',
      description:
        "Authentication type of the schema registry. One of 'PLAIN', 'CLIENT_CREDENTIALS'. PLAIN uses a username and password. CLIENT_CREDENTIALS uses the OAuth2 client credentials flow.",
    }),
  ),
  caCertificate: t.Optional(
    t.Union([
      t.String({
        description: "PEM encoded CA certificates to validate the schema registry's certificate.",
      }),
      t.Null(),
    ]),
  ),
  tokenUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://auth.example.com/oauth2/v1/token',
        description:
          'OAuth2 token endpoint. HTTPS required. Required when authentication is CLIENT_CREDENTIALS.',
      }),
      t.Null(),
    ]),
  ),
  scope: t.Optional(
    t.Union([
      t.String({
        example: 'schema_registry',
        description:
          'Space-separated OAuth2 scopes to request. Only used when authentication is CLIENT_CREDENTIALS.',
      }),
      t.Null(),
    ]),
  ),
  audience: t.Optional(
    t.Union([
      t.String({
        example: 'https://schema-registry.example.com',
        description:
          'OAuth2 audience to request. Only used when authentication is CLIENT_CREDENTIALS.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipeKafkaGlueSchemaRegistrySchema = t.Object({
  type: t.Literal('glue', {
    description:
      "Type of the schema registry. Use 'glue' for the AWS Glue Schema Registry, which authenticates with IAM instead of credentials.",
  }),
  glueRegion: t.String({
    example: 'us-east-1',
    description: 'AWS region of the Glue Schema Registry.',
  }),
  glueRegistryName: t.String({
    example: 'my-registry',
    description: 'Name of the Glue Schema Registry.',
  }),
  glueRoleArn: t.Optional(
    t.String({
      example: 'arn:aws:iam::123456789012:role/MyGlueRegistryRole',
      description:
        'IAM role to assume for Glue Schema Registry access. Defaults to the iamRole of the Kafka source, so it is required when the source does not authenticate with IAM. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
    }),
  ),
})

export const ClickPipeKafkaSchemaRegistrySchema = t.Union([
  ClickPipeKafkaConfluentSchemaRegistrySchema,
  ClickPipeKafkaGlueSchemaRegistrySchema,
])

export const ClickPipeKafkaSchemaRegistryCredentialsSchema = t.Object({
  username: t.String({ description: 'Username for the schema registry.' }),
  password: t.String({ description: 'Password for the schema registry.' }),
})

export const ClickPipeKafkaSchemaRegistryClientCredentialsSchema = t.Object({
  clientId: t.String({ description: 'OAuth2 client ID for the schema registry.' }),
  clientSecret: t.String({ description: 'OAuth2 client secret for the schema registry.' }),
})

export const ClickPipeMutateKafkaConfluentSchemaRegistrySchema = t.Object({
  type: t.Optional(
    t.Literal('confluent', {
      description:
        "Type of the schema registry. Defaults to 'confluent' (a Confluent-compatible REST registry).",
    }),
  ),
  url: t.String({
    example: 'https://psrc-aa00.us-east-2.aws.confluent.cloud/schemas/ids/100004',
    description: 'Schema URL. HTTPS required.',
  }),
  authentication: t.String({
    example: 'PLAIN',
    description:
      "Authentication type of the schema registry. One of 'PLAIN', 'CLIENT_CREDENTIALS'. PLAIN uses a username and password. CLIENT_CREDENTIALS uses the OAuth2 client credentials flow.",
  }),
  caCertificate: t.Optional(
    t.Union([
      t.String({
        description: "PEM encoded CA certificates to validate the schema registry's certificate.",
      }),
      t.Null(),
    ]),
  ),
  tokenUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://auth.example.com/oauth2/v1/token',
        description:
          'OAuth2 token endpoint. HTTPS required. Required when authentication is CLIENT_CREDENTIALS.',
      }),
      t.Null(),
    ]),
  ),
  scope: t.Optional(
    t.Union([
      t.String({
        example: 'schema_registry',
        description:
          'Space-separated OAuth2 scopes to request. Only used when authentication is CLIENT_CREDENTIALS.',
      }),
      t.Null(),
    ]),
  ),
  audience: t.Optional(
    t.Union([
      t.String({
        example: 'https://schema-registry.example.com',
        description:
          'OAuth2 audience to request. Only used when authentication is CLIENT_CREDENTIALS.',
      }),
      t.Null(),
    ]),
  ),
  credentials: t.Union(
    [
      ClickPipeKafkaSchemaRegistryCredentialsSchema,
      ClickPipeKafkaSchemaRegistryClientCredentialsSchema,
    ],
    {
      description:
        'Credentials for the schema registry. Use a username and password for PLAIN, or a client ID and secret for CLIENT_CREDENTIALS.',
    },
  ),
})

export const ClickPipeMutateKafkaSchemaRegistrySchema = t.Union([
  ClickPipeMutateKafkaConfluentSchemaRegistrySchema,
  ClickPipeKafkaGlueSchemaRegistrySchema,
])

export const AzureEventHubSchema = t.Object({
  connectionString: t.Optional(
    t.String({ description: 'Connection string for Azure EventHub source.' }),
  ),
})

export const MutualTLSSchema = t.Object({
  certificate: t.Optional(
    t.String({ description: 'PEM encoded client certificate for mTLS authentication.' }),
  ),
  privateKey: t.Optional(
    t.String({ description: 'PEM encoded client private key for mTLS authentication.' }),
  ),
})

export const ClickPipeKafkaSourceSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(
      ['kafka', 'redpanda', 'msk', 'gcmk', 'confluent', 'warpstream', 'azureeventhub', 'dokafka'],
      { description: 'Type of the Kafka source.', default: undefined },
    ),
  ),
  format: t.Optional(
    t.UnionEnum(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf'], {
      description: 'Format of the Kafka source.',
      default: undefined,
    }),
  ),
  brokers: t.Optional(t.String({ description: 'Brokers of the Kafka source.' })),
  topics: t.Optional(
    t.String({
      example: 'topic1,topic2',
      description:
        'One or more Kafka topics as a comma-separated string. All topics must have the same schema and are ingested into the same destination table by a single ClickPipe.',
    }),
  ),
  consumerGroup: t.Optional(
    t.Union([
      t.String({
        example: 'my-clickpipe-consumer-group',
        description:
          'Consumer group of the Kafka source. If not provided "clickpipes-<<ID>>" will be used.',
      }),
      t.Null(),
    ]),
  ),
  authentication: t.Optional(
    t.UnionEnum(
      [
        'PLAIN',
        'SCRAM-SHA-256',
        'SCRAM-SHA-512',
        'IAM_ROLE',
        'IAM_USER',
        'MUTUAL_TLS',
        'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
      ],
      {
        description:
          'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
        default: undefined,
      },
    ),
  ),
  iamRole: t.Optional(
    t.Union([
      t.String({
        example: 'arn:aws:iam::123456789012:role/MyRole',
        description:
          'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      }),
      t.Null(),
    ]),
  ),
  offset: t.Optional(t.Union([ClickPipeKafkaOffsetSchema, t.Null()])),
  schemaRegistry: t.Optional(t.Union([ClickPipeKafkaSchemaRegistrySchema, t.Null()])),
  caCertificate: t.Optional(
    t.Union([
      t.String({
        description: "PEM encoded CA certificates to validate the broker's certificate.",
      }),
      t.Null(),
    ]),
  ),
  reversePrivateEndpointIds: t.Optional(
    t.Array(t.String(), {
      description:
        'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
    }),
  ),
  exactlyOnce: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enable exactly-once delivery. Guarantees every Kafka record is inserted exactly once across restarts and rebalances. Can only be set at pipe creation.',
      }),
      t.Null(),
    ]),
  ),
  tombstoneMode: t.Optional(
    t.Union([
      t.UnionEnum(['delete', 'soft_delete'], {
        example: 'soft_delete',
        description:
          'How Kafka tombstone records are handled. Set to "delete" to delete the matching destination row; this requires exactly-once delivery. Set to "soft_delete" to write a row with the _is_deleted virtual column set to true; exactly-once delivery is not required. Can only be set at pipe creation.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipePostKafkaSourceSchema = t.Object({
  type: t.UnionEnum(
    ['kafka', 'redpanda', 'msk', 'gcmk', 'confluent', 'warpstream', 'azureeventhub', 'dokafka'],
    { description: 'Type of the Kafka source.', default: undefined },
  ),
  format: t.UnionEnum(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf'], {
    description: 'Format of the Kafka source.',
    default: undefined,
  }),
  brokers: t.String({ description: 'Brokers of the Kafka source.' }),
  topics: t.String({
    example: 'topic1,topic2',
    description:
      'One or more Kafka topics as a comma-separated string. All topics must have the same schema and are ingested into the same destination table by a single ClickPipe.',
  }),
  consumerGroup: t.Optional(
    t.Union([
      t.String({
        example: 'my-clickpipe-consumer-group',
        description:
          'Consumer group of the Kafka source. If not provided "clickpipes-<<ID>>" will be used.',
      }),
      t.Null(),
    ]),
  ),
  authentication: t.UnionEnum(
    [
      'PLAIN',
      'SCRAM-SHA-256',
      'SCRAM-SHA-512',
      'IAM_ROLE',
      'IAM_USER',
      'MUTUAL_TLS',
      'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
    ],
    {
      description:
        'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
      default: undefined,
    },
  ),
  iamRole: t.Optional(
    t.Union([
      t.String({
        example: 'arn:aws:iam::123456789012:role/MyRole',
        description:
          'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      }),
      t.Null(),
    ]),
  ),
  offset: t.Optional(t.Union([ClickPipeKafkaOffsetSchema, t.Null()])),
  schemaRegistry: t.Optional(t.Union([ClickPipeMutateKafkaSchemaRegistrySchema, t.Null()])),
  caCertificate: t.Optional(
    t.Union([
      t.String({
        description: "PEM encoded CA certificates to validate the broker's certificate.",
      }),
      t.Null(),
    ]),
  ),
  reversePrivateEndpointIds: t.Optional(
    t.Array(t.String(), {
      description:
        'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
    }),
  ),
  exactlyOnce: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enable exactly-once delivery. Guarantees every Kafka record is inserted exactly once across restarts and rebalances. Can only be set at pipe creation.',
      }),
      t.Null(),
    ]),
  ),
  tombstoneMode: t.Optional(
    t.Union([
      t.UnionEnum(['delete', 'soft_delete'], {
        example: 'soft_delete',
        description:
          'How Kafka tombstone records are handled. Set to "delete" to delete the matching destination row; this requires exactly-once delivery. Set to "soft_delete" to write a row with the _is_deleted virtual column set to true; exactly-once delivery is not required. Can only be set at pipe creation.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  credentials: t.Optional(
    t.Union([PLAINSchema, MskIamUserSchema, AzureEventHubSchema, MutualTLSSchema], {
      description:
        'Credentials for Kafka source. Choose one that is supported by the authentication method.',
    }),
  ),
  protobufSchema: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 1048576,
      example: 'c3ludGF4ID0gInByb3RvMyI7IG1lc3NhZ2UgRXZlbnQge30=',
      description:
        'Base64-encoded .proto source or serialized FileDescriptorSet. Supported only with Protobuf format and cannot be combined with schemaRegistry.',
      writeOnly: true,
    }),
  ),
})

export const ClickPipePatchKafkaSourceSchema = t.Object({
  authentication: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'PLAIN',
          'SCRAM-SHA-256',
          'SCRAM-SHA-512',
          'IAM_ROLE',
          'IAM_USER',
          'MUTUAL_TLS',
          'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
        ],
        {
          description:
            'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  iamRole: t.Optional(
    t.Union([
      t.String({
        example: 'arn:aws:iam::123456789012:role/MyRole',
        description:
          'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      }),
      t.Null(),
    ]),
  ),
  caCertificate: t.Optional(
    t.Union([
      t.String({
        description: "PEM encoded CA certificates to validate the broker's certificate.",
      }),
      t.Null(),
    ]),
  ),
  reversePrivateEndpointIds: t.Optional(
    t.Array(t.String(), {
      description:
        'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
    }),
  ),
  credentials: t.Optional(
    t.Union([PLAINSchema, MskIamUserSchema, AzureEventHubSchema, MutualTLSSchema], {
      description:
        'Credentials for Kafka source. Choose one that is supported by the authentication method.',
    }),
  ),
})

export const ClickPipeKinesisSchemaRegistrySchema = t.Object({
  type: t.Literal('glue', {
    description:
      'Type of the schema registry. Kinesis ClickPipes support the AWS Glue Schema Registry, which authenticates with IAM instead of credentials.',
  }),
  glueRegion: t.String({
    example: 'us-east-1',
    description: 'AWS region of the Glue Schema Registry.',
  }),
  glueRegistryName: t.String({
    example: 'my-registry',
    description: 'Name of the Glue Schema Registry.',
  }),
  glueRoleArn: t.Optional(
    t.Union([
      t.String({
        example: 'arn:aws:iam::123456789012:role/MyGlueRegistryRole',
        description:
          'IAM role to assume for Glue Schema Registry access. Defaults to the IAM identity of the Kinesis source.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipeKinesisSourceSchema = t.Object({
  format: t.Optional(
    t.UnionEnum(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf'], {
      description: 'Format of the Kinesis stream.',
      default: undefined,
    }),
  ),
  streamName: t.Optional(
    t.String({ example: 'my-stream', description: 'Name of the Kinesis stream.' }),
  ),
  region: t.Optional(
    t.String({ example: 'us-east-1', description: 'AWS region of the Kinesis stream.' }),
  ),
  useEnhancedFanOut: t.Optional(
    t.Union([t.Boolean({ description: 'Use enhanced fan-out for the Kinesis stream.' }), t.Null()]),
  ),
  iteratorType: t.Optional(
    t.UnionEnum(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP'], {
      description:
        'Type of iterator to use when reading from the Kinesis stream. If AT_TIMESTAMP is used, the timestamp field must be provided.',
      default: undefined,
    }),
  ),
  timestamp: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1615766400,
        description:
          'UNIX timestamp to start reading from the Kinesis stream. Required if iteratorType is AT_TIMESTAMP.',
      }),
      t.Null(),
    ]),
  ),
  authentication: t.Optional(
    t.UnionEnum(['IAM_ROLE', 'IAM_USER'], {
      description: 'Authentication method to use with the Kinesis stream.',
      default: undefined,
    }),
  ),
  iamRole: t.Optional(
    t.Union([
      t.String({
        example: 'arn:aws:iam::123456789012:role/MyRole',
        description: 'IAM role to use for authentication. Required if IAM_ROLE is used.',
      }),
      t.Null(),
    ]),
  ),
  schemaRegistry: t.Optional(t.Union([ClickPipeKinesisSchemaRegistrySchema, t.Null()])),
})

export const ClickPipePostKinesisSourceSchema = t.Object({
  format: t.Optional(
    t.UnionEnum(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf'], {
      description: 'Format of the Kinesis stream.',
      default: undefined,
    }),
  ),
  streamName: t.Optional(
    t.String({ example: 'my-stream', description: 'Name of the Kinesis stream.' }),
  ),
  region: t.Optional(
    t.String({ example: 'us-east-1', description: 'AWS region of the Kinesis stream.' }),
  ),
  useEnhancedFanOut: t.Optional(
    t.Union([t.Boolean({ description: 'Use enhanced fan-out for the Kinesis stream.' }), t.Null()]),
  ),
  iteratorType: t.Optional(
    t.UnionEnum(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP'], {
      description:
        'Type of iterator to use when reading from the Kinesis stream. If AT_TIMESTAMP is used, the timestamp field must be provided.',
      default: undefined,
    }),
  ),
  timestamp: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1615766400,
        description:
          'UNIX timestamp to start reading from the Kinesis stream. Required if iteratorType is AT_TIMESTAMP.',
      }),
      t.Null(),
    ]),
  ),
  authentication: t.Optional(
    t.UnionEnum(['IAM_ROLE', 'IAM_USER'], {
      description: 'Authentication method to use with the Kinesis stream.',
      default: undefined,
    }),
  ),
  iamRole: t.Optional(
    t.Union([
      t.String({
        example: 'arn:aws:iam::123456789012:role/MyRole',
        description: 'IAM role to use for authentication. Required if IAM_ROLE is used.',
      }),
      t.Null(),
    ]),
  ),
  schemaRegistry: t.Optional(t.Union([ClickPipeKinesisSchemaRegistrySchema, t.Null()])),
  accessKey: t.Optional(t.Union([MskIamUserSchema, t.Null()])),
  protobufSchema: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 1048576,
      example: 'c3ludGF4ID0gInByb3RvMyI7IG1lc3NhZ2UgRXZlbnQge30=',
      description:
        'Base64-encoded .proto source or serialized FileDescriptorSet. Required with Protobuf format unless a schema registry is configured, and not supported with other formats.',
      writeOnly: true,
    }),
  ),
})

export const ClickPipePatchKinesisSourceSchema = t.Object({
  authentication: t.Optional(
    t.Union([
      t.UnionEnum(['IAM_ROLE', 'IAM_USER'], {
        description: 'Authentication method to use with the Kinesis stream.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  iamRole: t.Optional(
    t.Union([
      t.String({
        example: 'arn:aws:iam::123456789012:role/MyRole',
        description: 'IAM role to use for authentication. Required if IAM_ROLE is used.',
      }),
      t.Null(),
    ]),
  ),
  accessKey: t.Optional(t.Union([MskIamUserSchema, t.Null()])),
})

export const ClickPipeObjectStorageSourceSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['s3', 'gcs', 'dospaces', 'azureblobstorage', 'cloudflarer2', 'ovhobjectstorage'], {
      description: 'Type of the ObjectStorage source.',
      default: undefined,
    }),
  ),
  format: t.Optional(
    t.UnionEnum(
      [
        'JSONEachRow',
        'JSONAsObject',
        'CSV',
        'CSVWithNames',
        'TabSeparated',
        'TabSeparatedWithNames',
        'Parquet',
        'Avro',
      ],
      { description: 'Format of the files.', default: undefined },
    ),
  ),
  url: t.Optional(
    t.String({
      example: 'https://datasets-documentation.s3.eu-west-3.amazonaws.com/http/**.ndjson.gz',
      description:
        'Provide a path to the file(s) you want to ingest. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
    }),
  ),
  delimiter: t.Optional(
    t.Union([t.String({ example: ',', description: 'Delimiter used in the files.' }), t.Null()]),
  ),
  skipFirstLines: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 100,
      example: 1,
      description:
        'Number of lines to skip at the start of each file. Only for TabSeparated and TabSeparatedWithNames formats. Can only be set at pipe creation.',
    }),
  ),
  compression: t.Optional(
    t.Union([
      t.UnionEnum(['none', 'gzip', 'gz', 'brotli', 'br', 'xz', 'LZMA', 'zstd', 'auto'], {
        example: 'auto',
        description: 'Compression algorithm used for the files.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  isContinuous: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If set to true, the pipe will continuously read new files from the source. If set to false, the pipe will read the files only once. New files have to be uploaded lexically order.',
      }),
      t.Null(),
    ]),
  ),
  queueUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://sqs.us-east-1.amazonaws.com/123456789012/MyQueue',
        description:
          'Queue URL for event-based continuous ingestion. For S3, provide an SQS queue URL. For GCS, provide a Pub/Sub subscription (e.g. projects/{project}/subscriptions/{name}). When provided, files are ingested based on event notifications rather than lexicographical order. Only applicable when isContinuous is true and authentication is not public.',
      }),
      t.Null(),
    ]),
  ),
  skipInitialLoad: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
      }),
      t.Null(),
    ]),
  ),
  startAfter: t.Optional(
    t.Union([
      t.String({
        example: 'events/2026-06-01/',
        description:
          'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
      }),
      t.Null(),
    ]),
  ),
  authentication: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'IAM_ROLE',
          'IAM_USER',
          'CONNECTION_STRING',
          'SERVICE_ACCOUNT',
          'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
        ],
        {
          description:
            'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  iamRole: t.Optional(
    t.Union([
      t.String({
        example: 'arn:aws:iam::123456789012:role/MyRole',
        description:
          'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
      }),
      t.Null(),
    ]),
  ),
  connectionString: t.Optional(
    t.Union([
      t.String({
        example:
          'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
        description:
          'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
      }),
      t.Null(),
    ]),
  ),
  path: t.Optional(
    t.Union([
      t.String({
        example: 'data/logs/*.json',
        description:
          'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      }),
      t.Null(),
    ]),
  ),
  azureContainerName: t.Optional(
    t.Union([
      t.String({
        example: 'mycontainer',
        description:
          'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipePostObjectStorageSourceSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['s3', 'gcs', 'dospaces', 'azureblobstorage', 'cloudflarer2', 'ovhobjectstorage'], {
      description: 'Type of the ObjectStorage source.',
      default: undefined,
    }),
  ),
  format: t.Optional(
    t.UnionEnum(
      [
        'JSONEachRow',
        'JSONAsObject',
        'CSV',
        'CSVWithNames',
        'TabSeparated',
        'TabSeparatedWithNames',
        'Parquet',
        'Avro',
      ],
      { description: 'Format of the files.', default: undefined },
    ),
  ),
  url: t.Optional(
    t.String({
      example: 'https://datasets-documentation.s3.eu-west-3.amazonaws.com/http/**.ndjson.gz',
      description:
        'Provide a path to the file(s) you want to ingest. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
    }),
  ),
  delimiter: t.Optional(
    t.Union([t.String({ example: ',', description: 'Delimiter used in the files.' }), t.Null()]),
  ),
  skipFirstLines: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 100,
      example: 1,
      description:
        'Number of lines to skip at the start of each file. Only for TabSeparated and TabSeparatedWithNames formats. Can only be set at pipe creation.',
    }),
  ),
  compression: t.Optional(
    t.Union([
      t.UnionEnum(['none', 'gzip', 'gz', 'brotli', 'br', 'xz', 'LZMA', 'zstd', 'auto'], {
        example: 'auto',
        description: 'Compression algorithm used for the files.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  isContinuous: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If set to true, the pipe will continuously read new files from the source. If set to false, the pipe will read the files only once. New files have to be uploaded lexically order.',
      }),
      t.Null(),
    ]),
  ),
  queueUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://sqs.us-east-1.amazonaws.com/123456789012/MyQueue',
        description:
          'Queue URL for event-based continuous ingestion. For S3, provide an SQS queue URL. For GCS, provide a Pub/Sub subscription (e.g. projects/{project}/subscriptions/{name}). When provided, files are ingested based on event notifications rather than lexicographical order. Only applicable when isContinuous is true and authentication is not public.',
      }),
      t.Null(),
    ]),
  ),
  skipInitialLoad: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
      }),
      t.Null(),
    ]),
  ),
  startAfter: t.Optional(
    t.Union([
      t.String({
        example: 'events/2026-06-01/',
        description:
          'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
      }),
      t.Null(),
    ]),
  ),
  authentication: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'IAM_ROLE',
          'IAM_USER',
          'CONNECTION_STRING',
          'SERVICE_ACCOUNT',
          'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
        ],
        {
          description:
            'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  iamRole: t.Optional(
    t.Union([
      t.String({
        example: 'arn:aws:iam::123456789012:role/MyRole',
        description:
          'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
      }),
      t.Null(),
    ]),
  ),
  connectionString: t.Optional(
    t.Union([
      t.String({
        example:
          'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
        description:
          'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
      }),
      t.Null(),
    ]),
  ),
  path: t.Optional(
    t.Union([
      t.String({
        example: 'data/logs/*.json',
        description:
          'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      }),
      t.Null(),
    ]),
  ),
  azureContainerName: t.Optional(
    t.Union([
      t.String({
        example: 'mycontainer',
        description:
          'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
      }),
      t.Null(),
    ]),
  ),
  accessKey: t.Optional(t.Union([MskIamUserSchema, t.Null()])),
  serviceAccountKey: t.Optional(
    t.Union([
      t.String({
        description:
          'Base64-encoded GCP service account JSON key. Required when authentication is SERVICE_ACCOUNT.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipePatchObjectStorageSourceSchema = t.Object({
  skipInitialLoad: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
      }),
      t.Null(),
    ]),
  ),
  startAfter: t.Optional(
    t.Union([
      t.String({
        example: 'events/2026-06-01/',
        description:
          'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
      }),
      t.Null(),
    ]),
  ),
  authentication: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'IAM_ROLE',
          'IAM_USER',
          'CONNECTION_STRING',
          'SERVICE_ACCOUNT',
          'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
        ],
        {
          description:
            'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  iamRole: t.Optional(
    t.Union([
      t.String({
        example: 'arn:aws:iam::123456789012:role/MyRole',
        description:
          'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
      }),
      t.Null(),
    ]),
  ),
  connectionString: t.Optional(
    t.Union([
      t.String({
        example:
          'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
        description:
          'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
      }),
      t.Null(),
    ]),
  ),
  path: t.Optional(
    t.Union([
      t.String({
        example: 'data/logs/*.json',
        description:
          'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      }),
      t.Null(),
    ]),
  ),
  azureContainerName: t.Optional(
    t.Union([
      t.String({
        example: 'mycontainer',
        description:
          'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
      }),
      t.Null(),
    ]),
  ),
  accessKey: t.Optional(t.Union([MskIamUserSchema, t.Null()])),
  serviceAccountKey: t.Optional(
    t.Union([
      t.String({
        description:
          'Base64-encoded GCP service account JSON key. Required when authentication is SERVICE_ACCOUNT.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipePostgresPipeSettingsSchema = t.Object({
  syncIntervalSeconds: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 60,
      description: 'Interval in seconds to sync data from Postgres during CDC replication.',
    }),
  ),
  pullBatchSize: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1000,
      description: 'Number of rows to pull in each batch during CDC replication.',
    }),
  ),
  publicationName: t.Optional(
    t.String({
      example: 'clickpipes_publication',
      description:
        'PostgreSQL publication name to use for CDC replication. If not provided, ClickPipes will create one automatically.',
    }),
  ),
  replicationMode: t.Optional(
    t.UnionEnum(['cdc', 'snapshot', 'cdc_only'], {
      example: 'cdc',
      description:
        'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
      default: undefined,
    }),
  ),
  replicationSlotName: t.Optional(
    t.String({
      example: 'clickpipes_slot',
      description:
        'PostgreSQL replication slot name. Only valid for "cdc_only" mode. For "cdc" mode, ClickPipes creates the slot automatically.',
    }),
  ),
  allowNullableColumns: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Preserve nullability from Postgres in the destination ClickHouse table. When true, columns without NOT NULL constraints are created as Nullable(...). When false, all columns are non-nullable and NULL values are replaced with the default value for the type. Note: Nullable types have performance overhead in ClickHouse.',
    }),
  ),
  initialLoadParallelism: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 64,
      example: 4,
      description: 'Number of parallel workers to use per table in the initial snapshot phase.',
    }),
  ),
  snapshotNumRowsPerPartition: t.Optional(
    t.Integer({
      minimum: 1000,
      maximum: 9007199254740991,
      example: 100000,
      description: 'Number of rows per partition during the snapshot phase.',
    }),
  ),
  snapshotNumberOfParallelTables: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 64,
      example: 1,
      description: 'Number of tables to snapshot in parallel during the initial load phase.',
    }),
  ),
  enableFailoverSlots: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Enable failover support for the replication slot on PG17 and newer. Only applicable when ClickPipes creates the replication slot (i.e., replicationSlotName is NOT provided).',
    }),
  ),
  deleteOnMerge: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Enable hard delete behavior in ReplacingMergeTree for PostgreSQL DELETE operations.',
    }),
  ),
  useJsonNativeFormat: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Store json and jsonb columns in native ClickHouse JSON format (requires ClickHouse 25.3+). Non-object values are wrapped as {"_value": ...}, and json[]/jsonb[] become Array(JSON). When disabled, JSON data is stored as String. Can only be set at creation. Must be enabled for your organization.',
    }),
  ),
})

export const ClickPipePatchPostgresPipeSettingsSchema = t.Object({
  syncIntervalSeconds: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 60,
        description: 'Interval in seconds to sync data from Postgres during CDC replication.',
      }),
      t.Null(),
    ]),
  ),
  pullBatchSize: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 1000,
        description: 'Number of rows to pull in each batch during CDC replication.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipePostgresPipeTableMappingSchema = t.Object({
  sourceSchemaName: t.Optional(
    t.String({ example: 'public', description: 'PostgreSQL source schema name.' }),
  ),
  sourceTable: t.Optional(
    t.String({ example: 'users', description: 'PostgreSQL source table name.' }),
  ),
  targetTable: t.Optional(
    t.String({
      example: 'public_users',
      description:
        'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_schema_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
    }),
  ),
  excludedColumns: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      example: ['internal_id', 'temp_data'],
      description:
        'List of column names to exclude from replication. Column names must be unique within this list.',
    }),
  ),
  useCustomSortingKey: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether to use a custom sorting key. If true, sortingKeys must be provided. If false or omitted, the default sorting key is the PostgreSQL primary key.',
    }),
  ),
  sortingKeys: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      example: ['created_at_date', 'event_id'],
      description:
        'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. Only used when useCustomSortingKey is true. Column names must be unique within this list.',
    }),
  ),
  tableEngine: t.Optional(
    t.UnionEnum(['MergeTree', 'ReplacingMergeTree', 'Null'], {
      example: 'ReplacingMergeTree',
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      default: undefined,
    }),
  ),
  partitionKey: t.Optional(
    t.String({
      example: 'id',
      description:
        'Custom partitioning column used for parallel snapshotting. Only beneficial for PostgreSQL 13 (no benefit for PG14+, which supports indexed ctid scans). Must be an indexed column of type: `smallint`, `integer`, `bigint`, `timestamp without time zone`, or `timestamp with time zone`. Unrelated to ClickHouse partitioning.',
    }),
  ),
  partitionByExpr: t.Optional(
    t.String({
      example: 'toYYYYMM(created_at)',
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
    }),
  ),
})

export const ClickPipePatchPostgresPipeRemoveTableMappingSchema = t.Object({
  sourceSchemaName: t.Optional(
    t.Union([
      t.String({ example: 'public', description: 'PostgreSQL source schema name.' }),
      t.Null(),
    ]),
  ),
  sourceTable: t.Optional(
    t.Union([
      t.String({ example: 'users', description: 'PostgreSQL source table name.' }),
      t.Null(),
    ]),
  ),
  targetTable: t.Optional(
    t.Union([
      t.String({
        example: 'public_users',
        description:
          'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_schema_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
      }),
      t.Null(),
    ]),
  ),
  tableEngine: t.Optional(
    t.Union([
      t.UnionEnum(['MergeTree', 'ReplacingMergeTree', 'Null'], {
        example: 'ReplacingMergeTree',
        description:
          'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  partitionKey: t.Optional(
    t.Union([
      t.String({
        example: 'id',
        description:
          'Custom partitioning column used for parallel snapshotting. Only beneficial for PostgreSQL 13 (no benefit for PG14+, which supports indexed ctid scans). Must be an indexed column of type: `smallint`, `integer`, `bigint`, `timestamp without time zone`, or `timestamp with time zone`. Unrelated to ClickHouse partitioning.',
      }),
      t.Null(),
    ]),
  ),
  partitionByExpr: t.Optional(
    t.Union([
      t.String({
        example: 'toYYYYMM(created_at)',
        description:
          'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipePostgresSourceSchema = t.Object({
  type: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'postgres',
          'supabase',
          'neon',
          'alloydb',
          'planetscale',
          'rdspostgres',
          'aurorapostgres',
          'cloudsqlpostgres',
          'azurepostgres',
          'crunchybridge',
          'tigerdata',
        ],
        {
          description: 'Type of the Postgres source. Defaults to "postgres" if not specified.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  host: t.Optional(
    t.String({
      example: 'my-postgres-server.example.com',
      description:
        'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
    }),
  ),
  port: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 65535,
      example: 5432,
      description: 'PostgreSQL server port.',
    }),
  ),
  database: t.Optional(
    t.String({
      example: 'production_db',
      description: 'PostgreSQL database name to replicate from.',
    }),
  ),
  authentication: t.Optional(
    t.UnionEnum(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'], {
      example: 'IAM_ROLE',
      description:
        'Authentication method for Postgres connection. IAM_ROLE is only available for services on AWS.',
      default: undefined,
    }),
  ),
  iamRole: t.Optional(
    t.String({
      example: 'arn:aws:iam::123456789012:role/MyApplicationRole',
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
    }),
  ),
  tlsHost: t.Optional(
    t.String({
      example: 'my-postgres-server.example.com',
      description: 'TLS/SSL host for secure connections.',
    }),
  ),
  caCertificate: t.Optional(
    t.String({
      example: '-----BEGIN CERTIFICATE-----\n...',
      description: 'PEM encoded CA certificate to validate the Postgres server certificate.',
    }),
  ),
  disableTls: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Disable TLS for the Postgres connection. Use with caution in production environments.',
    }),
  ),
  skipCertVerification: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
    }),
  ),
  settings: t.Optional(ClickPipePostgresPipeSettingsSchema),
  tableMappings: t.Optional(
    t.Array(ClickPipePostgresPipeTableMappingSchema, {
      description:
        'List of table mappings defining which PostgreSQL tables to replicate and how they map to ClickHouse tables.',
    }),
  ),
})

export const ClickPipeMutatePostgresSourceSchema = t.Object({
  type: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'postgres',
          'supabase',
          'neon',
          'alloydb',
          'planetscale',
          'rdspostgres',
          'aurorapostgres',
          'cloudsqlpostgres',
          'azurepostgres',
          'crunchybridge',
          'tigerdata',
        ],
        {
          description: 'Type of the Postgres source. Defaults to "postgres" if not specified.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  credentials: t.Optional(PLAINSchema),
  host: t.Optional(
    t.String({
      example: 'my-postgres-server.example.com',
      description:
        'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
    }),
  ),
  port: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 65535,
      example: 5432,
      description: 'PostgreSQL server port.',
    }),
  ),
  database: t.Optional(
    t.String({
      example: 'production_db',
      description: 'PostgreSQL database name to replicate from.',
    }),
  ),
  settings: t.Optional(ClickPipePostgresPipeSettingsSchema),
  authentication: t.Optional(
    t.UnionEnum(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'], {
      example: 'IAM_ROLE',
      description:
        'Authentication method for Postgres connection. IAM_ROLE is only available for services on AWS.',
      default: undefined,
    }),
  ),
  iamRole: t.Optional(
    t.String({
      example: 'arn:aws:iam::123456789012:role/MyApplicationRole',
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
    }),
  ),
  tlsHost: t.Optional(
    t.String({
      example: 'my-postgres-server.example.com',
      description: 'TLS/SSL host for secure connections.',
    }),
  ),
  caCertificate: t.Optional(
    t.String({
      example: '-----BEGIN CERTIFICATE-----\n...',
      description: 'PEM encoded CA certificate to validate the Postgres server certificate.',
    }),
  ),
  disableTls: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Disable TLS for the Postgres connection. Use with caution in production environments. Defaults to false when omitted.',
      default: false,
    }),
  ),
  skipCertVerification: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
    }),
  ),
  tableMappings: t.Optional(
    t.Array(ClickPipePostgresPipeTableMappingSchema, {
      description:
        'List of table mappings defining which PostgreSQL tables to replicate and how they map to ClickHouse tables.',
    }),
  ),
})

export const ClickPipePatchPostgresSourceSchema = t.Object({
  credentials: t.Optional(PLAINSchema),
  host: t.Optional(
    t.Union([
      t.String({
        example: 'my-postgres-server.example.com',
        description:
          'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      }),
      t.Null(),
    ]),
  ),
  port: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 65535,
        example: 5432,
        description: 'PostgreSQL server port.',
      }),
      t.Null(),
    ]),
  ),
  database: t.Optional(
    t.Union([
      t.String({
        example: 'production_db',
        description: 'PostgreSQL database name to replicate from.',
      }),
      t.Null(),
    ]),
  ),
  tlsHost: t.Optional(
    t.Union([
      t.String({
        example: 'my-postgres-server.example.com',
        description: 'TLS/SSL host for secure connections.',
      }),
      t.Null(),
    ]),
  ),
  caCertificate: t.Optional(
    t.Union([
      t.String({
        example: '-----BEGIN CERTIFICATE-----\n...',
        description: 'PEM encoded CA certificate to validate the Postgres server certificate.',
      }),
      t.Null(),
    ]),
  ),
  disableTls: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'Disable TLS for the Postgres connection. Use with caution in production environments.',
      }),
      t.Null(),
    ]),
  ),
  skipCertVerification: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
      }),
      t.Null(),
    ]),
  ),
  settings: t.Optional(ClickPipePatchPostgresPipeSettingsSchema),
  tableMappingsToAdd: t.Optional(
    t.Array(ClickPipePostgresPipeTableMappingSchema, {
      minItems: 0,
      description:
        'Table mappings to add to the pipe. Can be an empty array if no tables are being added.',
    }),
  ),
  tableMappingsToRemove: t.Optional(
    t.Array(ClickPipePatchPostgresPipeRemoveTableMappingSchema, {
      minItems: 0,
      description:
        'Table mappings to remove from the pipe. Only sourceSchemaName, sourceTable, and targetTable are required for removal.',
    }),
  ),
})

export const ClickPipeMySQLPipeSettingsSchema = t.Object({
  syncIntervalSeconds: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 60,
      description: 'Interval in seconds to sync data from MySQL during CDC replication.',
    }),
  ),
  pullBatchSize: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1000,
      description: 'Number of rows to pull in each batch during CDC replication.',
    }),
  ),
  replicationMode: t.UnionEnum(['cdc', 'snapshot', 'cdc_only'], {
    example: 'cdc',
    description:
      'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
    default: undefined,
  }),
  replicationMechanism: t.Optional(
    t.UnionEnum(['GTID', 'FILE_POS'], {
      example: 'GTID',
      description:
        'MySQL replication mechanism: "GTID" (Global Transaction Identifier) or "FILE_POS" (binary log file and position). Defaults to "GTID" if not specified. MariaDB supports "GTID" only. For "FILE_POS" on MySQL, contact support.',
      default: undefined,
    }),
  ),
  useCompression: t.Optional(
    t.Boolean({ example: false, description: 'Enable compression for the MySQL connection.' }),
  ),
  allowNullableColumns: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Preserve nullability from MySQL in the destination ClickHouse table. When true, columns without NOT NULL constraints are created as Nullable(...). When false, all columns are non-nullable and NULL values are replaced with the default value for the type. Note: Nullable types have performance overhead in ClickHouse.',
    }),
  ),
  initialLoadParallelism: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 64,
      example: 4,
      description: 'Number of parallel workers to use per table in the initial snapshot phase.',
    }),
  ),
  snapshotNumRowsPerPartition: t.Optional(
    t.Integer({
      minimum: 1000,
      maximum: 9007199254740991,
      example: 100000,
      description: 'Number of rows per partition during the snapshot phase.',
    }),
  ),
  snapshotNumberOfParallelTables: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 64,
      example: 1,
      description: 'Number of tables to snapshot in parallel during the initial load phase.',
    }),
  ),
  deleteOnMerge: t.Optional(
    t.Boolean({
      example: false,
      description: 'Enable hard delete behavior in ReplacingMergeTree for MySQL DELETE operations.',
    }),
  ),
  useJsonNativeFormat: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Store JSON columns in native ClickHouse JSON format (requires ClickHouse 25.3+). Non-object values are wrapped as {"_value": ...}. When disabled, JSON data is stored as String. Can only be set at creation. Must be enabled for your organization.',
    }),
  ),
})

export const ClickPipePatchMySQLPipeSettingsSchema = t.Object({
  syncIntervalSeconds: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 60,
        description: 'Interval in seconds to sync data from MySQL during CDC replication.',
      }),
      t.Null(),
    ]),
  ),
  pullBatchSize: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 1000,
        description: 'Number of rows to pull in each batch during CDC replication.',
      }),
      t.Null(),
    ]),
  ),
  useCompression: t.Optional(
    t.Union([
      t.Boolean({ example: false, description: 'Enable compression for the MySQL connection.' }),
      t.Null(),
    ]),
  ),
})

export const ClickPipeMySQLPipeTableMappingSchema = t.Object({
  sourceSchemaName: t.String({
    example: 'my_database',
    description: 'MySQL source database name.',
  }),
  sourceTable: t.String({ example: 'users', description: 'MySQL source table name.' }),
  targetTable: t.String({
    example: 'my_database_users',
    description:
      'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_database_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
  }),
  excludedColumns: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      example: ['internal_id', 'temp_data'],
      description:
        'List of column names to exclude from replication. Column names must be unique within this list.',
    }),
  ),
  useCustomSortingKey: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether to use a custom sorting key. If true, sortingKeys must be provided. If false or omitted, the default sorting key is the MySQL primary key.',
    }),
  ),
  sortingKeys: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      example: ['created_at_date', 'event_id'],
      description:
        'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. Only used when useCustomSortingKey is true. Column names must be unique within this list.',
    }),
  ),
  tableEngine: t.Optional(
    t.UnionEnum(['MergeTree', 'ReplacingMergeTree', 'Null'], {
      example: 'ReplacingMergeTree',
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      default: undefined,
    }),
  ),
  partitionKey: t.Optional(
    t.String({
      example: 'id',
      description:
        'Custom partitioning column used for parallel snapshotting. Must be an indexed column of an integer, date, datetime or timestamp type. Unrelated to ClickHouse partitioning.',
    }),
  ),
  partitionByExpr: t.Optional(
    t.String({
      example: 'toYYYYMM(created_at)',
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
    }),
  ),
})

export const ClickPipePatchMySQLPipeRemoveTableMappingSchema = t.Object({
  sourceSchemaName: t.Union([
    t.String({ example: 'my_database', description: 'MySQL source database name.' }),
    t.Null(),
  ]),
  sourceTable: t.Union([
    t.String({ example: 'users', description: 'MySQL source table name.' }),
    t.Null(),
  ]),
  targetTable: t.Union([
    t.String({
      example: 'my_database_users',
      description:
        'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_database_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
    }),
    t.Null(),
  ]),
  tableEngine: t.Optional(
    t.Union([
      t.UnionEnum(['MergeTree', 'ReplacingMergeTree', 'Null'], {
        example: 'ReplacingMergeTree',
        description:
          'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  partitionKey: t.Optional(
    t.Union([
      t.String({
        example: 'id',
        description:
          'Custom partitioning column used for parallel snapshotting. Must be an indexed column of an integer, date, datetime or timestamp type. Unrelated to ClickHouse partitioning.',
      }),
      t.Null(),
    ]),
  ),
  partitionByExpr: t.Optional(
    t.Union([
      t.String({
        example: 'toYYYYMM(created_at)',
        description:
          'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipeMySQLSourceSchema = t.Object({
  type: t.Optional(
    t.Union([
      t.UnionEnum(['mysql', 'rdsmysql', 'auroramysql', 'cloudsqlmysql', 'mariadb', 'rdsmariadb'], {
        description: 'Type of the MySQL source. Defaults to "mysql" if not specified.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  host: t.String({
    example: 'my-mysql-server.example.com',
    description:
      'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
  }),
  port: t.Integer({ minimum: 1, maximum: 65535, example: 3306, description: 'MySQL server port.' }),
  authentication: t.Optional(
    t.UnionEnum(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'], {
      example: 'basic',
      description:
        'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
      default: undefined,
    }),
  ),
  iamRole: t.Optional(
    t.String({
      example: 'arn:aws:iam::123456789012:role/MyApplicationRole',
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
    }),
  ),
  tlsHost: t.Optional(
    t.String({
      example: 'my-mysql-server.example.com',
      description: 'TLS/SSL host for secure connections.',
    }),
  ),
  caCertificate: t.Optional(
    t.String({
      example: '-----BEGIN CERTIFICATE-----\n...',
      description: 'PEM encoded CA certificate to validate the MySQL server certificate.',
    }),
  ),
  disableTls: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Disable TLS for the MySQL connection. Use with caution in production environments.',
    }),
  ),
  skipCertVerification: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
    }),
  ),
  serverId: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 4294967295,
      example: 4242,
      description:
        'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
    }),
  ),
  settings: ClickPipeMySQLPipeSettingsSchema,
  tableMappings: t.Array(ClickPipeMySQLPipeTableMappingSchema, {
    description:
      'List of table mappings defining which MySQL tables to replicate and how they map to ClickHouse tables.',
  }),
})

export const ClickPipeMutateMySQLSourceSchema = t.Object({
  type: t.Optional(
    t.Union([
      t.UnionEnum(['mysql', 'rdsmysql', 'auroramysql', 'cloudsqlmysql', 'mariadb', 'rdsmariadb'], {
        description: 'Type of the MySQL source. Defaults to "mysql" if not specified.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  credentials: t.Optional(PLAINSchema),
  host: t.String({
    example: 'my-mysql-server.example.com',
    description:
      'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
  }),
  port: t.Integer({ minimum: 1, maximum: 65535, example: 3306, description: 'MySQL server port.' }),
  settings: ClickPipeMySQLPipeSettingsSchema,
  authentication: t.Optional(
    t.UnionEnum(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'], {
      example: 'basic',
      description:
        'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
      default: undefined,
    }),
  ),
  iamRole: t.Optional(
    t.String({
      example: 'arn:aws:iam::123456789012:role/MyApplicationRole',
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
    }),
  ),
  tlsHost: t.Optional(
    t.String({
      example: 'my-mysql-server.example.com',
      description: 'TLS/SSL host for secure connections.',
    }),
  ),
  caCertificate: t.Optional(
    t.String({
      example: '-----BEGIN CERTIFICATE-----\n...',
      description: 'PEM encoded CA certificate to validate the MySQL server certificate.',
    }),
  ),
  disableTls: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Disable TLS for the MySQL connection. Use with caution in production environments. Defaults to false when omitted.',
      default: false,
    }),
  ),
  skipCertVerification: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
    }),
  ),
  serverId: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 4294967295,
      example: 4242,
      description:
        'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
    }),
  ),
  tableMappings: t.Array(ClickPipeMySQLPipeTableMappingSchema, {
    description:
      'List of table mappings defining which MySQL tables to replicate and how they map to ClickHouse tables.',
  }),
})

export const ClickPipePatchMySQLSourceSchema = t.Object({
  credentials: t.Optional(PLAINSchema),
  host: t.Union([
    t.String({
      example: 'my-mysql-server.example.com',
      description:
        'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
    }),
    t.Null(),
  ]),
  port: t.Union([
    t.Integer({ minimum: 1, maximum: 65535, example: 3306, description: 'MySQL server port.' }),
    t.Null(),
  ]),
  authentication: t.Optional(
    t.Union([
      t.UnionEnum(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'], {
        example: 'basic',
        description:
          'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  iamRole: t.Optional(
    t.Union([
      t.String({
        example: 'arn:aws:iam::123456789012:role/MyApplicationRole',
        description:
          'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      }),
      t.Null(),
    ]),
  ),
  tlsHost: t.Optional(
    t.Union([
      t.String({
        example: 'my-mysql-server.example.com',
        description: 'TLS/SSL host for secure connections.',
      }),
      t.Null(),
    ]),
  ),
  caCertificate: t.Optional(
    t.Union([
      t.String({
        example: '-----BEGIN CERTIFICATE-----\n...',
        description: 'PEM encoded CA certificate to validate the MySQL server certificate.',
      }),
      t.Null(),
    ]),
  ),
  disableTls: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'Disable TLS for the MySQL connection. Use with caution in production environments.',
      }),
      t.Null(),
    ]),
  ),
  skipCertVerification: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
      }),
      t.Null(),
    ]),
  ),
  serverId: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 4294967295,
        example: 4242,
        description:
          'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
      }),
      t.Null(),
    ]),
  ),
  settings: t.Optional(ClickPipePatchMySQLPipeSettingsSchema),
  tableMappingsToAdd: t.Optional(
    t.Array(ClickPipeMySQLPipeTableMappingSchema, {
      minItems: 0,
      description:
        'Table mappings to add to the pipe. Can be an empty array if no tables are being added.',
    }),
  ),
  tableMappingsToRemove: t.Optional(
    t.Array(ClickPipePatchMySQLPipeRemoveTableMappingSchema, {
      minItems: 0,
      description:
        'Table mappings to remove from the pipe. Only sourceSchemaName, sourceTable, and targetTable are required for removal.',
    }),
  ),
})

export const ClickPipeBigQueryPipeSettingsSchema = t.Object({
  replicationMode: t.String({
    example: 'cdc',
    description:
      'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
  }),
  replicationMethod: t.Optional(
    t.String({
      example: 'query_based',
      description:
        'How changes are captured from BigQuery. "query_based" polls each table using a watermark timestamp column, "events_based" reads the BigQuery change history using the APPENDS or CHANGES table function. Required for "cdc" and "cdc_only" replication modes and not allowed for "snapshot".',
    }),
  ),
  syncIntervalSeconds: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 60,
      description:
        'Interval in seconds between CDC syncs. Not allowed for "snapshot" replication mode.',
    }),
  ),
  queryCdcPullSyncParallelism: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 4,
      description:
        'Number of tables pulled in parallel during a CDC sync. Not allowed for "snapshot" replication mode.',
    }),
  ),
  syncDelaySeconds: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 60,
      description:
        'Each CDC sync reads data only up to now minus this delay, giving recently written rows time to become visible in BigQuery. Increase it if your tables are loaded via batch jobs or Google Cloud Dataflow; if set too low, late-visible rows may be skipped. Not allowed for "snapshot" replication mode.',
    }),
  ),
  pullWindowSizeSeconds: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 86400,
      description:
        'Maximum amount of time one pull (query) can cover. Applies when the pipe has fallen behind, e.g. on the first CDC sync or when resuming after a pause: with a 6 hour limit, a pipe that is 3 days behind catches up in 12 smaller pulls instead of one large query. If a pull fails, only that pull is retried. Not allowed for "snapshot" replication mode.',
    }),
  ),
  syncCron: t.Optional(
    t.String({
      example: '0 * * * *',
      description:
        'Standard 5-field cron expression (or a descriptor such as "@hourly") that schedules CDC syncs, e.g. "0 * * * *" to sync every hour sharp. Evaluated in UTC unless prefixed with "CRON_TZ=<zone>". Must not fire more than once a minute. Syncs run on this schedule instead of every syncIntervalSeconds, so the two cannot both be set. Not allowed for "snapshot" replication mode.',
    }),
  ),
  allowNullableColumns: t.Optional(
    t.Boolean({ description: 'Allow nullable columns in the destination table.' }),
  ),
  initialLoadParallelism: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 64,
      description: 'Number of parallel workers during initial load.',
    }),
  ),
  snapshotNumRowsPerPartition: t.Optional(
    t.Number({ description: 'Number of rows to snapshot per partition.' }),
  ),
  snapshotNumberOfParallelTables: t.Optional(
    t.Integer({ minimum: 1, maximum: 64, description: 'Number of parallel tables to snapshot.' }),
  ),
})

export const ClickPipeBigQueryPipeTableMappingSchema = t.Object({
  sourceDatasetName: t.String({ description: 'Source BigQuery dataset name.' }),
  sourceTable: t.String({ description: 'Source table name.' }),
  targetTable: t.String({ description: 'Target ClickHouse table name.' }),
  excludedColumns: t.Optional(
    t.Array(t.String(), { description: 'Columns to exclude from the target table.' }),
  ),
  useCustomSortingKey: t.Optional(
    t.Boolean({ description: 'Whether to use a custom sorting key for the target table.' }),
  ),
  sortingKeys: t.Optional(
    t.Array(t.String(), {
      description: 'Ordered list of columns to use as sorting key for the target table.',
    }),
  ),
  tableEngine: t.Optional(
    t.UnionEnum(['MergeTree', 'ReplacingMergeTree', 'Null'], {
      description: 'Table engine to use for the target table.',
      default: undefined,
    }),
  ),
  queryCdcWatermarkColumn: t.Optional(
    t.String({
      description:
        'Source column of type TIMESTAMP used as the CDC watermark. Required for every table when replicationMethod is "query_based"; not allowed otherwise.',
    }),
  ),
  eventsFunction: t.Optional(
    t.String({
      example: 'appends',
      description:
        'BigQuery table function used to read changes: "appends" (newly appended rows) or "changes" (all row changes). Required for every table when replicationMethod is "events_based"; not allowed otherwise.',
    }),
  ),
})

export const ClickPipeBigQueryServiceAccountSourceSchema = t.Object({
  snapshotStagingPath: t.String({
    description:
      'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
  }),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: t.Array(ClickPipeBigQueryPipeTableMappingSchema, {
    description: 'Table mappings for BigQuery pipe.',
  }),
  authentication: t.Literal('SERVICE_ACCOUNT', {
    description: 'Authenticated with a Google Cloud service account JSON key.',
  }),
  projectId: t.Optional(
    t.String({
      example: 'my-gcp-project',
      description: 'GCP project ID that owns the BigQuery resources.',
    }),
  ),
})

export const ClickPipeBigQueryWorkloadIdentitySourceSchema = t.Object({
  snapshotStagingPath: t.String({
    description:
      'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
  }),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: t.Array(ClickPipeBigQueryPipeTableMappingSchema, {
    description: 'Table mappings for BigQuery pipe.',
  }),
  authentication: t.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY', {
    description:
      'Authenticated with the ClickPipes service tenant identity. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
  }),
  projectId: t.Optional(
    t.String({
      example: 'my-gcp-project',
      description:
        'GCP project ID that owns the BigQuery resources. Older pipes created outside OpenAPI may omit this field.',
    }),
  ),
})

export const ClickPipeBigQuerySourceSchema = t.Union([
  ClickPipeBigQueryServiceAccountSourceSchema,
  ClickPipeBigQueryWorkloadIdentitySourceSchema,
])

export const ClickPipePostBigQueryServiceAccountSourceSchema = t.Object(
  {
    snapshotStagingPath: t.String({
      description:
        'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    }),
    settings: ClickPipeBigQueryPipeSettingsSchema,
    tableMappings: t.Array(ClickPipeBigQueryPipeTableMappingSchema, {
      description: 'Table mappings for BigQuery pipe.',
    }),
    authentication: t.Optional(
      t.Literal('SERVICE_ACCOUNT', {
        description:
          'Authenticate with a Google Cloud service account JSON key. Defaults to SERVICE_ACCOUNT when omitted.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        example: 'my-gcp-project',
        description: 'GCP project ID that owns the BigQuery resources.',
      }),
    ),
    credentials: ServiceAccountSchema,
  },
  { additionalProperties: false },
)

export const ClickPipePostBigQueryWorkloadIdentitySourceSchema = t.Object(
  {
    snapshotStagingPath: t.String({
      description:
        'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    }),
    settings: ClickPipeBigQueryPipeSettingsSchema,
    tableMappings: t.Array(ClickPipeBigQueryPipeTableMappingSchema, {
      description: 'Table mappings for BigQuery pipe.',
    }),
    authentication: t.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY', {
      example: 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
      description:
        'Authenticate with the ClickPipes service tenant identity. Customer credentials must not be provided. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
    }),
    projectId: t.String({
      example: 'my-gcp-project',
      description: 'GCP project ID that owns the BigQuery resources.',
    }),
  },
  { additionalProperties: false },
)

export const ClickPipeMutateBigQuerySourceSchema = t.Union([
  ClickPipePostBigQueryServiceAccountSourceSchema,
  ClickPipePostBigQueryWorkloadIdentitySourceSchema,
])

export const ClickPipeMongoDBPipeSettingsSchema = t.Object({
  syncIntervalSeconds: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 60,
      description: 'Interval in seconds to sync data from MongoDB during CDC replication.',
    }),
  ),
  pullBatchSize: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 100000,
      description: 'Number of rows to pull in each batch during CDC replication.',
    }),
  ),
  replicationMode: t.UnionEnum(['cdc', 'snapshot', 'cdc_only'], {
    example: 'cdc',
    description:
      'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
    default: undefined,
  }),
  initialLoadParallelism: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 64,
      example: 4,
      description:
        'Number of parallel workers to use per collection in the initial snapshot phase.',
    }),
  ),
  snapshotNumRowsPerPartition: t.Optional(
    t.Integer({
      minimum: 1000,
      maximum: 9007199254740991,
      example: 100000,
      description: 'Number of rows per partition during the snapshot phase.',
    }),
  ),
  snapshotNumberOfParallelTables: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 64,
      example: 1,
      description: 'Number of collections to snapshot in parallel during the initial load phase.',
    }),
  ),
  deleteOnMerge: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Enable hard delete behavior in ReplacingMergeTree for MongoDB DELETE operations.',
    }),
  ),
  useJsonNativeFormat: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Store JSON values in native ClickHouse JSON format. When disabled, JSON data is stored as String.',
    }),
  ),
})

export const ClickPipePatchMongoDBPipeSettingsSchema = t.Object({
  syncIntervalSeconds: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 60,
        description: 'Interval in seconds to sync data from MongoDB during CDC replication.',
      }),
      t.Null(),
    ]),
  ),
  pullBatchSize: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 100000,
        description: 'Number of rows to pull in each batch during CDC replication.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipeMongoDBPipeColumnSchema = t.Object({
  name: t.String({ example: 'amount', description: 'Top-level document field name.' }),
  type: t.String({
    example: 'Float64',
    description:
      'ClickHouse type the field is replicated as. Must be a valid ClickHouse column type supported by structured ingestion.',
  }),
})

export const ClickPipeMongoDBStructuredIngestionSchema = t.Object({
  enabled: t.Boolean({
    example: true,
    description:
      'Replicate the collection into typed ClickHouse columns instead of a single JSON document column.',
  }),
  dropUnexpectedValues: t.Optional(
    t.Boolean({
      example: false,
      description:
        "When true, values that don't fit their column are reported with only the field name and reason, without the value.",
      default: false,
    }),
  ),
  columns: t.Optional(
    t.Array(ClickPipeMongoDBPipeColumnSchema, {
      description:
        'Typed columns of the collection, taken as provided. When omitted, the columns are inferred from a sample of the collection documents. The _id document is always replicated and uses String type.',
    }),
  ),
  excludedColumns: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      example: ['internal_notes'],
      description:
        'Names of columns, provided or inferred, to leave out of replication. Names that match no column are ignored. Column names must be unique within this list.',
    }),
  ),
  sortingKeys: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      example: ['_id', 'created_at'],
      description:
        'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. When omitted, the sorting key is the _id document key.',
    }),
  ),
  partitionByExpr: t.Optional(
    t.String({
      example: 'toYYYYMM(created_at)',
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
    }),
  ),
})

export const ClickPipeMongoDBTableConfigSchema = t.Object({
  persistDeletedDocuments: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Persist the full document as it was right before it was deleted, instead of only its _id. Requires changeStreamPreAndPostImages to be enabled on the source collection.',
      default: false,
    }),
  ),
})

export const ClickPipeMongoDBPipeTableMappingSchema = t.Object({
  sourceDatabaseName: t.String({ example: 'mydb', description: 'MongoDB source database name.' }),
  sourceCollection: t.String({ example: 'users', description: 'MongoDB source collection name.' }),
  targetTable: t.String({
    example: 'mydb_users',
    description:
      'ClickHouse target table name. The table will be created automatically if it does not exist.',
  }),
  tableEngine: t.Optional(
    t.UnionEnum(['MergeTree', 'ReplacingMergeTree', 'Null'], {
      example: 'ReplacingMergeTree',
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      default: undefined,
    }),
  ),
  structuredIngestion: t.Optional(ClickPipeMongoDBStructuredIngestionSchema),
  mongoConfig: t.Optional(ClickPipeMongoDBTableConfigSchema),
})

export const ClickPipePatchMongoDBPipeRemoveTableMappingSchema = t.Object({
  sourceDatabaseName: t.Union([
    t.String({ example: 'mydb', description: 'MongoDB source database name.' }),
    t.Null(),
  ]),
  sourceCollection: t.Union([
    t.String({ example: 'users', description: 'MongoDB source collection name.' }),
    t.Null(),
  ]),
  targetTable: t.Union([
    t.String({
      example: 'mydb_users',
      description:
        'ClickHouse target table name. The table will be created automatically if it does not exist.',
    }),
    t.Null(),
  ]),
  tableEngine: t.Optional(
    t.Union([
      t.UnionEnum(['MergeTree', 'ReplacingMergeTree', 'Null'], {
        example: 'ReplacingMergeTree',
        description:
          'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipeMongoDBSourceSchema = t.Object({
  uri: t.String({
    example: 'mongodb+srv://cluster0.example.mongodb.net/mydb',
    description:
      'MongoDB connection URI. Supports both standard URIs (mongodb://...) and SRV URIs (mongodb+srv://...). Embedded credentials are redacted from API responses, so the returned value can differ from what was submitted.',
  }),
  readPreference: t.UnionEnum(
    ['primary', 'primaryPreferred', 'secondary', 'secondaryPreferred', 'nearest'],
    {
      example: 'secondaryPreferred',
      description: 'MongoDB read preference for replica set reads.',
      default: undefined,
    },
  ),
  tlsHost: t.Optional(
    t.String({
      example: 'cluster0.example.mongodb.net',
      description: 'TLS/SSL host for secure connections.',
    }),
  ),
  disableTls: t.Optional(
    t.Boolean({
      example: false,
      description: 'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
    }),
  ),
  skipCertVerification: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
    }),
  ),
  caCertificate: t.Optional(
    t.String({
      example: '-----BEGIN CERTIFICATE-----\n...',
      description: 'PEM encoded CA certificate to validate the MongoDB server certificate.',
    }),
  ),
  settings: t.Optional(ClickPipeMongoDBPipeSettingsSchema),
  tableMappings: t.Optional(
    t.Array(ClickPipeMongoDBPipeTableMappingSchema, {
      description:
        'List of collection mappings defining which MongoDB collections to replicate and how they map to ClickHouse tables.',
    }),
  ),
})

export const ClickPipeMutateMongoDBSourceSchema = t.Object({
  credentials: t.Optional(PLAINSchema),
  uri: t.String({
    example: 'mongodb+srv://cluster0.example.mongodb.net/mydb',
    description:
      'MongoDB connection URI. Supports both standard URIs (mongodb://...) and SRV URIs (mongodb+srv://...). Embedded credentials are redacted from API responses, so the returned value can differ from what was submitted.',
  }),
  readPreference: t.UnionEnum(
    ['primary', 'primaryPreferred', 'secondary', 'secondaryPreferred', 'nearest'],
    {
      example: 'secondaryPreferred',
      description: 'MongoDB read preference for replica set reads.',
      default: undefined,
    },
  ),
  tlsHost: t.Optional(
    t.String({
      example: 'cluster0.example.mongodb.net',
      description: 'TLS/SSL host for secure connections.',
    }),
  ),
  disableTls: t.Optional(
    t.Boolean({
      example: false,
      description: 'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
      default: false,
    }),
  ),
  skipCertVerification: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
    }),
  ),
  caCertificate: t.Optional(
    t.String({
      example: '-----BEGIN CERTIFICATE-----\n...',
      description: 'PEM encoded CA certificate to validate the MongoDB server certificate.',
    }),
  ),
  settings: ClickPipeMongoDBPipeSettingsSchema,
  tableMappings: t.Array(ClickPipeMongoDBPipeTableMappingSchema, {
    description:
      'List of collection mappings defining which MongoDB collections to replicate and how they map to ClickHouse tables.',
  }),
})

export const ClickPipePatchMongoDBSourceSchema = t.Object({
  credentials: t.Optional(PLAINSchema),
  uri: t.Union([
    t.String({
      example: 'mongodb+srv://cluster0.example.mongodb.net/mydb',
      description:
        'MongoDB connection URI (mongodb:// or mongodb+srv://). Credentials are redacted in responses; a masked value is never saved as a credential, so a real credential equal to [REDACTED] cannot be set. To change the connection, send the full URI with real credentials; omit this field or resend the redacted value to leave it unchanged.',
    }),
    t.Null(),
  ]),
  readPreference: t.Union([
    t.UnionEnum(['primary', 'primaryPreferred', 'secondary', 'secondaryPreferred', 'nearest'], {
      example: 'secondaryPreferred',
      description: 'MongoDB read preference for replica set reads.',
      default: undefined,
    }),
    t.Null(),
  ]),
  tlsHost: t.Optional(
    t.Union([
      t.String({
        example: 'cluster0.example.mongodb.net',
        description: 'TLS/SSL host for secure connections.',
      }),
      t.Null(),
    ]),
  ),
  disableTls: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description: 'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
      }),
      t.Null(),
    ]),
  ),
  skipCertVerification: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
      }),
      t.Null(),
    ]),
  ),
  caCertificate: t.Optional(
    t.Union([
      t.String({
        example: '-----BEGIN CERTIFICATE-----\n...',
        description: 'PEM encoded CA certificate to validate the MongoDB server certificate.',
      }),
      t.Null(),
    ]),
  ),
  settings: t.Optional(ClickPipePatchMongoDBPipeSettingsSchema),
  tableMappingsToAdd: t.Optional(
    t.Array(ClickPipeMongoDBPipeTableMappingSchema, {
      minItems: 0,
      description:
        'Collection mappings to add to the pipe. Can be an empty array if no collections are being added.',
    }),
  ),
  tableMappingsToRemove: t.Optional(
    t.Array(ClickPipePatchMongoDBPipeRemoveTableMappingSchema, {
      minItems: 0,
      description:
        'Collection mappings to remove from the pipe. Only sourceDatabaseName, sourceCollection, and targetTable are required for removal.',
    }),
  ),
})

export const ClickPipePubSubSourceSchema = t.Object({
  format: t.UnionEnum(['JSONEachRow', 'Avro', 'Protobuf'], {
    example: 'JSONEachRow',
    description:
      'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
    default: undefined,
  }),
  projectId: t.String({
    example: 'my-gcp-project',
    description: 'GCP project ID that owns the Pub/Sub topic.',
  }),
  topic: t.String({
    example: 'my-topic',
    description: 'Pub/Sub topic name (not the fully-qualified path).',
  }),
  authentication: t.UnionEnum(['SERVICE_ACCOUNT', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'], {
    example: 'SERVICE_ACCOUNT',
    description:
      'Authentication method to use with GCP Pub/Sub. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
    default: undefined,
  }),
  seekType: t.UnionEnum(['latest', 'earliest', 'timestamp'], {
    example: 'earliest',
    description:
      'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
    default: undefined,
  }),
  seekTimestamp: t.Optional(
    t.Union([
      t.Date({
        example: '2026-04-10T12:00:00Z',
        description:
          'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
      }),
      t.Null(),
    ]),
  ),
  filter: t.Optional(
    t.Union([
      t.String({
        maxLength: 256,
        description:
          'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
      }),
      t.Null(),
    ]),
  ),
  enableOrdering: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
      }),
      t.Null(),
    ]),
  ),
  ackDeadline: t.Optional(
    t.Union([
      t.Integer({
        minimum: 10,
        maximum: 600,
        description:
          'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipePostPubSubServiceAccountSourceSchema = t.Object(
  {
    format: t.UnionEnum(['JSONEachRow', 'Avro', 'Protobuf'], {
      example: 'JSONEachRow',
      description:
        'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
      default: undefined,
    }),
    projectId: t.String({
      example: 'my-gcp-project',
      description: 'GCP project ID that owns the Pub/Sub topic.',
    }),
    topic: t.String({
      example: 'my-topic',
      description: 'Pub/Sub topic name (not the fully-qualified path).',
    }),
    authentication: t.Literal('SERVICE_ACCOUNT', {
      example: 'SERVICE_ACCOUNT',
      description: 'Authenticate with a GCP service account JSON key.',
    }),
    seekType: t.UnionEnum(['latest', 'earliest', 'timestamp'], {
      example: 'earliest',
      description:
        'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
      default: undefined,
    }),
    seekTimestamp: t.Optional(
      t.Union([
        t.Date({
          example: '2026-04-10T12:00:00Z',
          description:
            'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
        }),
        t.Null(),
      ]),
    ),
    filter: t.Optional(
      t.Union([
        t.String({
          maxLength: 256,
          description:
            'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
        }),
        t.Null(),
      ]),
    ),
    enableOrdering: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
        }),
        t.Null(),
      ]),
    ),
    ackDeadline: t.Optional(
      t.Union([
        t.Integer({
          minimum: 10,
          maximum: 600,
          description:
            'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
        }),
        t.Null(),
      ]),
    ),
    serviceAccountKey: ServiceAccountSchema,
  },
  { additionalProperties: false },
)

export const ClickPipePostPubSubWorkloadIdentitySourceSchema = t.Object(
  {
    format: t.UnionEnum(['JSONEachRow', 'Avro', 'Protobuf'], {
      example: 'JSONEachRow',
      description:
        'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
      default: undefined,
    }),
    projectId: t.String({
      example: 'my-gcp-project',
      description: 'GCP project ID that owns the Pub/Sub topic.',
    }),
    topic: t.String({
      example: 'my-topic',
      description: 'Pub/Sub topic name (not the fully-qualified path).',
    }),
    authentication: t.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY', {
      example: 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
      description:
        'SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
    }),
    seekType: t.UnionEnum(['latest', 'earliest', 'timestamp'], {
      example: 'earliest',
      description:
        'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
      default: undefined,
    }),
    seekTimestamp: t.Optional(
      t.Union([
        t.Date({
          example: '2026-04-10T12:00:00Z',
          description:
            'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
        }),
        t.Null(),
      ]),
    ),
    filter: t.Optional(
      t.Union([
        t.String({
          maxLength: 256,
          description:
            'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
        }),
        t.Null(),
      ]),
    ),
    enableOrdering: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
        }),
        t.Null(),
      ]),
    ),
    ackDeadline: t.Optional(
      t.Union([
        t.Integer({
          minimum: 10,
          maximum: 600,
          description:
            'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ClickPipePostPubSubSourceSchema = t.Union([
  ClickPipePostPubSubServiceAccountSourceSchema,
  ClickPipePostPubSubWorkloadIdentitySourceSchema,
])

export const ClickPipePatchPubSubSourceSchema = t.Object({
  authentication: t.Union([
    t.UnionEnum(['SERVICE_ACCOUNT', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'], {
      example: 'SERVICE_ACCOUNT',
      description:
        'Authentication method to use with GCP Pub/Sub. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
      default: undefined,
    }),
    t.Null(),
  ]),
  ackDeadline: t.Optional(
    t.Union([
      t.Integer({
        minimum: 10,
        maximum: 600,
        description:
          'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
      }),
      t.Null(),
    ]),
  ),
  serviceAccountKey: t.Optional(t.Union([ServiceAccountSchema, t.Null()])),
})

export const ClickPipesGcpWorkloadIdentityContextSchema = t.Object({
  supported: t.Optional(
    t.Boolean({
      description:
        'Whether the ClickPipes deployment supports GCP workload identity, which is in Beta. The principal field identifies the GCP service account used for source access.',
    }),
  ),
  ready: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Whether the service tenant identity is ready for workload identity authentication.',
      }),
      t.Null(),
    ]),
  ),
  principal: t.Optional(
    t.Union([
      t.String({
        example: 'ch-deadbeef@clickpipes-development.iam.gserviceaccount.com',
        description:
          'GCP service account used by ClickPipes for workload identity authentication. Grant this service account access to customer source resources.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipesServiceContextSchema = t.Object({
  gcpWorkloadIdentity: t.Optional(ClickPipesGcpWorkloadIdentityContextSchema),
})

export const ClickPipeScalingSchema = t.Object({
  replicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 40,
      description: 'Desired number of replicas. Only for scalable pipes.',
    }),
  ),
  concurrency: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Desired number of concurrency. Only for S3 pipes. If set to 0, concurrency is auto-scaled based on the cluster memory.',
      deprecated: true,
    }),
  ),
  replicaCpuMillicores: t.Optional(
    t.Integer({
      minimum: 125,
      maximum: 2000,
      description: 'CPU in millicores for each replica. Only for streaming pipes.',
    }),
  ),
  replicaMemoryGb: t.Optional(
    t.Number({
      minimum: 0.5,
      maximum: 8,
      description: 'Memory in GB for each replica. Only for streaming pipes.',
    }),
  ),
})

export const ClickPipeSourceSchema = t.Object({
  kafka: t.Optional(t.Union([ClickPipeKafkaSourceSchema, t.Null()])),
  objectStorage: t.Optional(t.Union([ClickPipeObjectStorageSourceSchema, t.Null()])),
  kinesis: t.Optional(t.Union([ClickPipeKinesisSourceSchema, t.Null()])),
  pubsub: t.Optional(t.Union([ClickPipePubSubSourceSchema, t.Null()])),
  postgres: t.Optional(t.Union([ClickPipePostgresSourceSchema, t.Null()])),
  mysql: t.Optional(t.Union([ClickPipeMySQLSourceSchema, t.Null()])),
  bigquery: t.Optional(t.Union([ClickPipeBigQuerySourceSchema, t.Null()])),
  mongodb: t.Optional(t.Union([ClickPipeMongoDBSourceSchema, t.Null()])),
})

export const ClickPipeDestinationColumnSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the column.' })),
  type: t.Optional(t.String({ description: 'Type of the column.' })),
})

export const ClickPipeDestinationTableEngineSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['MergeTree', 'ReplacingMergeTree', 'SummingMergeTree', 'Null'], {
      description: 'Engine type of the destination table.',
      default: undefined,
    }),
  ),
  versionColumnId: t.Optional(
    t.Union([
      t.String({ description: 'Column name to use as version for ReplacingMergeTree engine.' }),
      t.Null(),
    ]),
  ),
  columnIds: t.Optional(
    t.Array(t.String(), { description: 'Column names to sum for SummingMergeTree engine.' }),
  ),
})

export const ClickPipeDestinationTableDefinitionSchema = t.Object({
  engine: t.Optional(ClickPipeDestinationTableEngineSchema),
  sortingKey: t.Optional(
    t.Array(t.String(), {
      description:
        'Sorting key of the destination table. An entry that matches the name of a column declared in `columns` is used as that column. Any other entry is used as a SQL expression, for example a JSON sub-path such as `payload.workspace_id`. Entries must not contain commas, and every component must be non-Nullable.',
    }),
  ),
  partitionBy: t.Optional(t.String({ description: 'Partition key SQL expression.' })),
  primaryKey: t.Optional(t.String({ description: 'Primary key of SQL expression.' })),
  ttl: t.Optional(
    t.String({
      minLength: 1,
      example: 'toDateTime(event_time) + INTERVAL 30 DAY',
      description: 'TTL SQL expression of the destination table.',
    }),
  ),
})

export const ClickPipeDestinationSchema = t.Object({
  database: t.Optional(t.String({ description: 'Destination database.' })),
  table: t.Optional(
    t.String({
      description:
        'Destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    }),
  ),
  managedTable: t.Optional(
    t.Boolean({
      description:
        'Is the table managed by ClickPipes? Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    }),
  ),
  tableDefinition: t.Optional(ClickPipeDestinationTableDefinitionSchema),
  columns: t.Optional(
    t.Array(ClickPipeDestinationColumnSchema, {
      description:
        'Columns of the destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    }),
  ),
})

export const ClickPipeFieldMappingSchema = t.Object({
  sourceField: t.Optional(t.String({ description: 'Source field name.' })),
  destinationField: t.Optional(t.String({ description: 'Destination field name.' })),
})

export const ClickPipeSettingsSchema = t.Object({
  streaming_max_insert_wait_ms: t.Optional(
    t.Union([
      t.Integer({
        minimum: 500,
        maximum: 60000,
        example: 5000,
        description:
          'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
      }),
      t.Null(),
    ]),
  ),
  object_storage_concurrency: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 35,
        example: 1,
        description: 'Object storage concurrency. Number of concurrent file processing threads',
      }),
      t.Null(),
    ]),
  ),
  object_storage_polling_interval_ms: t.Optional(
    t.Union([
      t.Integer({
        minimum: 100,
        maximum: 3600000,
        example: 30000,
        description:
          'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
      }),
      t.Null(),
    ]),
  ),
  object_storage_max_insert_bytes: t.Optional(
    t.Union([
      t.Integer({
        minimum: 524288000,
        maximum: 10737418240,
        example: 10737418240,
        description: 'Max insert bytes. Number of bytes to process in a single insert batch',
      }),
      t.Null(),
    ]),
  ),
  object_storage_max_file_count: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 10000,
        example: 100,
        description: 'Max file count. Maximum number of files to process in a single insert batch',
      }),
      t.Null(),
    ]),
  ),
  object_storage_max_file_size: t.Optional(
    t.Integer({
      minimum: 1048576,
      maximum: 536870912000,
      example: 10737418240,
      description:
        'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
    }),
  ),
  clickhouse_max_threads: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 64,
        example: 8,
        description: 'Max threads. Maximum number of concurrent threads for file processing',
      }),
      t.Null(),
    ]),
  ),
  clickhouse_max_insert_threads: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 16,
        example: 1,
        description: 'Max insert threads. Maximum number of concurrent insert threads',
      }),
      t.Null(),
    ]),
  ),
  clickhouse_min_insert_block_size_bytes: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 10737418240,
        example: 1073741824,
        description:
          'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
      }),
      t.Null(),
    ]),
  ),
  clickhouse_max_download_threads: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32,
        example: 4,
        description: 'Max download threads. Maximum number of concurrent download threads',
      }),
      t.Null(),
    ]),
  ),
  clickhouse_parallel_distributed_insert_select: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 2,
        example: 2,
        description:
          'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
      }),
      t.Null(),
    ]),
  ),
  kafka_read_committed: t.Optional(
    t.Boolean({
      example: false,
      description: 'Kafka Read Committed. Whether Kafka consumers read only committed messages',
    }),
  ),
  object_storage_use_cluster_function: t.Optional(
    t.Union([
      t.Boolean({
        example: true,
        description:
          'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
      }),
      t.Null(),
    ]),
  ),
  clickhouse_parallel_view_processing: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipeSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique ClickPipe ID.' })),
  serviceId: t.Optional(
    t.String({ format: 'uuid', description: 'ID of the service this ClickPipe belongs to.' }),
  ),
  name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      example: 'my_postgres_pipe',
      description: 'Name of the ClickPipe.',
    }),
  ),
  state: t.Optional(
    t.UnionEnum(
      [
        'Unknown',
        'Provisioning',
        'Running',
        'Degraded',
        'Stopping',
        'Stopped',
        'Failed',
        'Completed',
        'InternalError',
        'Setup',
        'Snapshot',
        'Paused',
        'Pausing',
        'Modifying',
        'Resync',
      ],
      {
        example: 'Running',
        description:
          'Current lifecycle state of the ClickPipe. For database pipes: "Provisioning" (initial setup), "Setup" (configuring replication), "Snapshot" (initial data load), "Running" (actively replicating), "Pausing" (transitioning to paused state), "Paused" (temporarily paused), "Modifying" (applying configuration updates), "Resync" (swapping resync tables with original tables), "Failed" (error occurred), "Unknown". For streaming/object storage pipes (Kafka, Kinesis, S3): "Unknown" (initial state), "Provisioning" (setting up resources), "Running" (actively ingesting data), "Stopping" (transitioning to stopped state), "Stopped" (manually stopped, can be restarted), "Completed" (batch ingestion finished for object storage), "Failed" (error occurred, pipe stopped), "InternalError" (internal system error).',
        default: undefined,
      },
    ),
  ),
  scaling: t.Optional(ClickPipeScalingSchema),
  source: t.Optional(ClickPipeSourceSchema),
  destination: t.Optional(ClickPipeDestinationSchema),
  fieldMappings: t.Optional(
    t.Array(ClickPipeFieldMappingSchema, {
      description:
        'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
    }),
  ),
  settings: t.Optional(ClickPipeSettingsSchema),
  createdAt: t.Optional(
    t.Date({ description: 'Creation timestamp of the ClickPipe in ISO 8601 format.' }),
  ),
  updatedAt: t.Optional(
    t.Date({ description: 'Last update timestamp of the ClickPipe in ISO 8601 format.' }),
  ),
})

export const ClickPipePostSourceSchema = t.Object({
  kafka: t.Optional(ClickPipePostKafkaSourceSchema),
  objectStorage: t.Optional(ClickPipePostObjectStorageSourceSchema),
  kinesis: t.Optional(ClickPipePostKinesisSourceSchema),
  pubsub: t.Optional(ClickPipePostPubSubSourceSchema),
  postgres: t.Optional(ClickPipeMutatePostgresSourceSchema),
  mysql: t.Optional(ClickPipeMutateMySQLSourceSchema),
  bigquery: t.Optional(ClickPipeMutateBigQuerySourceSchema),
  mongodb: t.Optional(ClickPipeMutateMongoDBSourceSchema),
  validateSamples: t.Optional(
    t.Boolean({
      description:
        'Validate data samples received from data source. It will validate the connection and data availability and correctness. If not enabled, only connection will be validated. This has no effect on Postgres or MySQL pipes, they always only validate the connection and table definitions. This is experimental and can be removed in the future.',
    }),
  ),
})

export const ClickPipePatchSourceSchema = t.Object({
  kafka: t.Optional(ClickPipePatchKafkaSourceSchema),
  objectStorage: t.Optional(ClickPipePatchObjectStorageSourceSchema),
  kinesis: t.Optional(ClickPipePatchKinesisSourceSchema),
  pubsub: t.Optional(ClickPipePatchPubSubSourceSchema),
  postgres: t.Optional(ClickPipePatchPostgresSourceSchema),
  mysql: t.Optional(ClickPipePatchMySQLSourceSchema),
  mongodb: t.Optional(ClickPipePatchMongoDBSourceSchema),
  validateSamples: t.Optional(
    t.Boolean({
      description:
        'Validate data samples received from data source. It will validate the connection and data availability and correctness. If not enabled, only connection will be validated. This has no effect on Postgres or MySQL pipes, they always only validate the connection and table definitions. This is experimental and can be removed in the future.',
    }),
  ),
})

export const ClickPipeMutateDestinationSchema = t.Object({
  database: t.String({ description: 'Destination database.' }),
  table: t.Optional(
    t.String({
      description:
        'Destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    }),
  ),
  managedTable: t.Optional(
    t.Boolean({
      description:
        'Is the table managed by ClickPipes? Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    }),
  ),
  tableDefinition: t.Optional(ClickPipeDestinationTableDefinitionSchema),
  columns: t.Optional(
    t.Array(ClickPipeDestinationColumnSchema, {
      description:
        'Columns of the destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    }),
  ),
  roles: t.Optional(
    t.Array(t.String(), {
      description:
        'Optional. Roles to grant to the ClickHouse user that ClickPipe creates. If omitted, the user is granted the default role (`default_role`). Add your custom roles here if required. The role names `clickpipes` and `clickpipes_system` are reserved for internal use and cannot be assigned.',
    }),
  ),
})

export const ClickPipeSettingsPutRequestSchema = t.Object({
  streaming_max_insert_wait_ms: t.Optional(
    t.Integer({
      minimum: 500,
      maximum: 60000,
      example: 5000,
      description:
        'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
    }),
  ),
  object_storage_concurrency: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 35,
      example: 1,
      description: 'Object storage concurrency. Number of concurrent file processing threads',
    }),
  ),
  object_storage_polling_interval_ms: t.Optional(
    t.Integer({
      minimum: 100,
      maximum: 3600000,
      example: 30000,
      description:
        'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
    }),
  ),
  object_storage_max_insert_bytes: t.Optional(
    t.Integer({
      minimum: 524288000,
      maximum: 10737418240,
      example: 10737418240,
      description: 'Max insert bytes. Number of bytes to process in a single insert batch',
    }),
  ),
  object_storage_max_file_count: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 10000,
      example: 100,
      description: 'Max file count. Maximum number of files to process in a single insert batch',
    }),
  ),
  object_storage_max_file_size: t.Optional(
    t.Integer({
      minimum: 1048576,
      maximum: 536870912000,
      example: 10737418240,
      description:
        'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
    }),
  ),
  clickhouse_max_threads: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 64,
      example: 8,
      description: 'Max threads. Maximum number of concurrent threads for file processing',
    }),
  ),
  clickhouse_max_insert_threads: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 16,
      example: 1,
      description: 'Max insert threads. Maximum number of concurrent insert threads',
    }),
  ),
  clickhouse_min_insert_block_size_bytes: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 10737418240,
      example: 1073741824,
      description: 'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
    }),
  ),
  clickhouse_max_download_threads: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 32,
      example: 4,
      description: 'Max download threads. Maximum number of concurrent download threads',
    }),
  ),
  clickhouse_parallel_distributed_insert_select: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2,
      example: 2,
      description:
        'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
    }),
  ),
  kafka_read_committed: t.Optional(
    t.Boolean({
      example: false,
      description: 'Kafka Read Committed. Whether Kafka consumers read only committed messages',
    }),
  ),
  object_storage_use_cluster_function: t.Optional(
    t.Boolean({
      example: true,
      description:
        'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
    }),
  ),
  clickhouse_parallel_view_processing: t.Optional(
    t.Boolean({
      example: false,
      description:
        'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
    }),
  ),
})

export const ClickPipePatchDestinationSchema = t.Object({
  columns: t.Optional(
    t.Array(ClickPipeDestinationColumnSchema, {
      description:
        'Columns of the destination table. This will not update the table schema, only the ClickPipe configuration.',
    }),
  ),
})

export const ClickPipesCdcScalingSchema = t.Object({
  replicaCpuMillicores: t.Optional(
    t.Integer({
      minimum: 1000,
      maximum: 32000,
      multipleOf: 1000,
      example: 2000,
      description: 'CPU in millicores for DB ClickPipes.',
    }),
  ),
  replicaMemoryGb: t.Optional(
    t.Number({
      minimum: 4,
      maximum: 128,
      multipleOf: 4,
      example: 8,
      description: 'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
    }),
  ),
})

export const ClickPipeSchemaDiscoverySourceSchema = t.Object({
  kafka: t.Optional(ClickPipePostKafkaSourceSchema),
  kinesis: t.Optional(ClickPipePostKinesisSourceSchema),
  pubsub: t.Optional(ClickPipePostPubSubSourceSchema),
  objectStorage: t.Optional(ClickPipePostObjectStorageSourceSchema),
})

export const ClickPipeSchemaDiscoveryFieldSchema = t.Object({
  name: t.Optional(t.String({ example: 'user_id', description: 'Name of the inferred field.' })),
  type: t.Optional(
    t.String({ example: 'Int64', description: 'Inferred ClickHouse data type of the field.' }),
  ),
  optional: t.Optional(
    t.Union([
      t.Boolean({ description: 'Whether the field is optional (nullable) in the source.' }),
      t.Null(),
    ]),
  ),
  isVirtual: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Whether the field is metadata added by ClickPipes (for example `_topic` or `_path`) rather than part of the source data.',
      }),
      t.Null(),
    ]),
  ),
  isVirtualDisabledDefault: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Whether this metadata field is left unselected by default when building destination columns.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickPipeSchemaDiscoveryMetaSchema = t.Record(t.String(), t.String(), {
  description: 'Source-specific schema discovery metadata.',
})

export const ClickPipeSchemaDiscoveryResponseSchema = t.Object({
  fields: t.Optional(
    t.Array(ClickPipeSchemaDiscoveryFieldSchema, {
      description: 'Inferred schema fields with their ClickHouse data types.',
    }),
  ),
  meta: t.Optional(t.Union([ClickPipeSchemaDiscoveryMetaSchema, t.Null()])),
})

export const ActivitySchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique activity ID.' })),
  createdAt: t.Optional(t.Date({ description: 'Timestamp of the activity. ISO-8601.' })),
  type: t.Optional(
    t.String({
      example: 'service_create',
      description:
        "Type of the activity. One of 'create_organization', 'delete_organization', 'organization_update_name', 'transfer_service_in', 'transfer_service_out', 'save_payment_method', 'marketplace_subscription', 'migrate_marketplace_billing_details_in', 'migrate_marketplace_billing_details_out', 'organization_update_tier', 'organization_invite_create', 'organization_invite_delete', 'organization_member_join', 'organization_member_add', 'organization_member_leave', 'organization_member_delete', 'organization_member_update_role', 'organization_member_update_roles', 'organization_member_update_mfa_method', 'organization_saml_connection_create', 'organization_saml_connection_update', 'user_login', 'user_login_failed', 'user_logout', 'key_create', 'key_delete', 'openapi_key_update', 'service_create', 'service_start', 'service_stop', 'service_awaken', 'service_idle', 'service_running', 'service_partially_running', 'service_delete', 'service_update_name', 'service_update_ip_access_list', 'service_update_autoscaling_memory', 'service_update_autoscaling_idling', 'service_update_password', 'service_update_autoscaling_replicas', 'service_update_max_allowable_replicas', 'service_update_backup_configuration', 'service_restore_backup', 'service_update_release_channel', 'service_update_gpt_usage_consent', 'service_update_private_endpoints', 'service_import_to_organization', 'service_export_from_organization', 'service_maintenance_start', 'service_maintenance_end', 'service_update_core_dump', 'service_update_deletion_protection', 'service_update_autoscaling_schedule', 'service_update_query_endpoints', 'service_update_direct_connection', 'service_update_sql_console_jwt_auth', 'service_update_snapshot_configuration', 'service_update_collector_ip_access_list', 'service_update_mysql_interface', 'service_update_upgrade_window', 'service_delete_upgrade_window', 'service_trigger_failover', 'service_trigger_recovery', 'service_mcp_enabled', 'service_mcp_disabled', 'service_upgrade', 'service_scaled_down_for_tier_change', 'service_encryption_key_check_failed', 'service_encryption_key_rotation_failed', 'service_encryption_key_rotated', 'service_stop_encryption_key_inaccessible', 'service_restart_encryption_key_rotation', 'backup_delete', 'backup_bucket_create', 'backup_bucket_update', 'backup_bucket_delete', 'backup_bucket_archive', 'warehouse_update_name', 'warehouse_update_release_channel', 'role_create', 'role_update', 'role_delete', 'role_resources_delete', 'organization_member_remove_roles', 'scim_user_profile_update', 'scim_group_create', 'scim_group_update', 'scim_group_delete', 'organization_saml_connection_delete', 'organization_update_saml_query_ownership_migration', 'organization_approved_domain_verify', 'organization_approved_domain_update', 'organization_approved_domain_delete', 'organization_approved_domain_auto_join', 'organization_approved_domain_auto_invite', 'datadog_integration_create', 'datadog_integration_delete', 'organization_update_spend_alert', 'organization_update_core_dumps', 'organization_update_ai_support', 'organization_update_ai_data_sharing', 'organization_update_private_endpoints', 'organization_update_pci_compliance', 'organization_update_hipaa_status', 'organization_security_contact_add', 'organization_security_contact_remove', 'organization_security_contact_replace', 'organization_update_public_preview', 'byoc_infrastructure_update_customer_authorized_access', 'transfer_credits_in', 'transfer_credits_out', 'promo_code_claim', 'schema_advisor_seed', 'schema_advisor_generate_plan', 'schema_advisor_approve_plan', 'schema_advisor_start_deployment', 'schema_advisor_start_benchmark', 'schema_advisor_run_benchmark', 'schema_advisor_start_promotion', 'schema_advisor_exchange_tables', 'schema_advisor_drop_sandbox', 'udf_create', 'udf_update', 'udf_delete', 'udf_version_create', 'udf_version_delete', 'udf_attach', 'udf_detach', 'udf_update_services', 'udf_redeploy', 'udf_rebuild', 'postgres_action'. New values may be added; treat unknown values as valid.",
    }),
  ),
  actorType: t.Optional(
    t.UnionEnum(['user', 'support', 'system', 'api'], {
      description: "Type of the actor: 'user', 'support', 'system', 'api'.",
      default: undefined,
    }),
  ),
  actorId: t.Optional(t.String({ description: 'Unique actor ID.' })),
  actorDetails: t.Optional(t.String({ description: 'Additional information about the actor.' })),
  actorIpAddress: t.Optional(
    t.String({ description: "IP address of the actor. Defined for 'user' and 'api' actor types." }),
  ),
  organizationId: t.Optional(
    t.String({
      description: 'Scope of the activity: organization ID this activity is related to.',
    }),
  ),
  serviceId: t.Optional(
    t.String({ description: 'Scope of the activity: service ID this activity is related to.' }),
  ),
  userAgent: t.Optional(t.String({ description: 'User agent of the actor' })),
  targetKeyId: t.Optional(
    t.String({
      description: "For 'openapi_key_update' activities: the ID of the API key that was updated.",
    }),
  ),
  keyUpdateType: t.Optional(
    t.UnionEnum(
      [
        'created',
        'deleted',
        'name-changed',
        'role-changed',
        'state-changed',
        'date-changed',
        'ip-access-list-changed',
        'org-role-changed',
        'default-service-role-changed',
        'service-role-changed',
        'roles-v2-changed',
      ],
      {
        description: "For 'openapi_key_update' activities: the type of update that was performed.",
        default: undefined,
      },
    ),
  ),
  targetRoleIds: t.Optional(
    t.Array(t.String(), {
      description: 'For role and actor-role activities: IDs of the affected roles.',
    }),
  ),
  targetRoleNames: t.Optional(
    t.Array(t.String(), {
      description:
        'For role and actor-role activities: names of the affected roles, when recorded.',
    }),
  ),
  targetActorIds: t.Optional(
    t.Array(t.String(), {
      description:
        "For 'organization_member_update_roles' and 'organization_member_remove_roles' activities: IDs of the affected actors (e.g. 'user/<id>').",
    }),
  ),
  targetResourceIds: t.Optional(
    t.Array(t.String(), {
      description:
        "For 'role_resources_delete' activities: IDs of the deleted resources the roles referenced.",
    }),
  ),
  deletionProtectionBypassed: t.Optional(
    t.Boolean({
      description:
        "For 'service_delete' activities: true when a deletion protection override was recorded for the delete. Omitted when none was recorded.",
    }),
  ),
})

export const AwsBackupBucketSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique backup bucket ID' })),
  bucketProvider: t.Optional(t.Literal('AWS', { description: 'Bucket provider' })),
  bucketPath: t.Optional(t.String({ description: 'Bucket path' })),
  iamRoleArn: t.Optional(t.String({ description: 'AWS Role ARN' })),
  iamRoleSessionName: t.Optional(t.String({ description: 'AWS  Role session name' })),
  iamRoleExternalId: t.Optional(
    t.String({
      description:
        'External ID the IAM role trust policy requires when the data plane assumes the role',
    }),
  ),
})

export const GcpBackupBucketSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique backup bucket ID' })),
  bucketProvider: t.Optional(t.Literal('GCP', { description: 'Bucket provider' })),
  bucketPath: t.Optional(t.String({ description: 'Bucket path' })),
  accessKeyId: t.Optional(t.String({ description: 'Access Key ID (HMAC key)' })),
})

export const AzureBackupBucketSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique backup bucket ID.' })),
  bucketProvider: t.Optional(t.Literal('AZURE', { description: 'Bucket provider' })),
  containerName: t.Optional(t.String({ description: 'Container Name' })),
})

export const BackupBucketSchema = t.Union([
  AwsBackupBucketSchema,
  GcpBackupBucketSchema,
  AzureBackupBucketSchema,
])

export const AwsBackupBucketPropertiesSchema = t.Object({
  bucketProvider: t.Optional(t.Literal('AWS', { description: 'Bucket provider' })),
  bucketPath: t.Optional(t.String({ description: 'Bucket path' })),
  iamRoleArn: t.Optional(t.String({ description: 'AWS IAM Role' })),
  iamRoleSessionName: t.Optional(t.String({ description: 'AWS IAM Role' })),
  iamRoleExternalId: t.Optional(
    t.String({
      description:
        'External ID the IAM role trust policy requires when the data plane assumes the role',
    }),
  ),
})

export const GcpBackupBucketPropertiesSchema = t.Object({
  bucketProvider: t.Optional(t.Literal('GCP', { description: 'Bucket provider' })),
  bucketPath: t.Optional(t.String({ description: 'Bucket path' })),
  accessKeyId: t.Optional(t.String({ description: 'Access Key ID (HMAC key)' })),
})

export const AzureBackupBucketPropertiesSchema = t.Object({
  bucketProvider: t.Optional(t.Literal('AZURE', { description: 'Bucket provider' })),
  containerName: t.Optional(t.String({ description: 'Container Name' })),
})

export const BackupBucketPropertiesSchema = t.Union([
  AwsBackupBucketPropertiesSchema,
  GcpBackupBucketPropertiesSchema,
  AzureBackupBucketPropertiesSchema,
])

export const AwsBackupBucketPostRequestV1Schema = t.Object({
  bucketProvider: t.Optional(t.Literal('AWS', { description: 'Bucket provider' })),
  bucketPath: t.Optional(t.String({ description: 'Bucket path' })),
  iamRoleArn: t.Optional(t.String({ description: 'AWS Role ARN' })),
  iamRoleSessionName: t.Optional(t.String({ description: 'AWS Role session name' })),
  iamRoleExternalId: t.Optional(
    t.String({
      description:
        'External ID the IAM role trust policy requires when the data plane assumes the role',
    }),
  ),
})

export const GcpBackupBucketPostRequestV1Schema = t.Object({
  bucketProvider: t.Optional(t.Literal('GCP', { description: 'Bucket provider' })),
  bucketPath: t.Optional(t.String({ description: 'Bucket path' })),
  accessKeyId: t.Optional(t.String({ description: 'Access Key ID (HMAC key)' })),
  secretAccessKey: t.Optional(t.String({ description: 'Secret Access Key (HMAC secret key)' })),
})

export const AzureBackupBucketPostRequestV1Schema = t.Object({
  bucketProvider: t.Optional(t.Literal('AZURE', { description: 'Bucket provider' })),
  containerName: t.Optional(t.String({ description: 'Container Name' })),
  connectionString: t.Optional(t.String({ description: 'Connection String' })),
})

export const BackupBucketPostRequestSchema = t.Union([
  AwsBackupBucketPostRequestV1Schema,
  GcpBackupBucketPostRequestV1Schema,
  AzureBackupBucketPostRequestV1Schema,
])

export const AwsBackupBucketPatchRequestV1Schema = t.Object({
  bucketProvider: t.Optional(t.Literal('AWS', { description: 'Bucket provider' })),
  bucketPath: t.Optional(t.String({ description: 'Bucket path' })),
  iamRoleArn: t.Optional(t.String({ description: 'AWS Role ARN' })),
  iamRoleSessionName: t.Optional(
    t.Union([t.String({ description: 'AWS IAM Role session name' }), t.Null()]),
  ),
  iamRoleExternalId: t.Optional(
    t.Union([
      t.String({
        description:
          'External ID the IAM role trust policy requires when the data plane assumes the role. Set to `null` to clear it.',
      }),
      t.Null(),
    ]),
  ),
})

export const GcpBackupBucketPatchRequestV1Schema = t.Object({
  bucketProvider: t.Optional(t.Literal('GCP', { description: 'Bucket provider' })),
  bucketPath: t.Optional(t.String({ description: 'Bucket path' })),
  accessKeyId: t.Optional(t.String({ description: 'Access Key ID (HMAC key)' })),
  secretAccessKey: t.Optional(t.String({ description: 'Secret Access Key (HMAC secret key)' })),
})

export const AzureBackupBucketPatchRequestV1Schema = t.Object({
  bucketProvider: t.Optional(t.Literal('AZURE', { description: 'Bucket provider' })),
  containerName: t.Optional(t.String({ description: 'Container Name' })),
  connectionString: t.Optional(t.String({ description: 'Connection String' })),
})

export const BackupBucketPatchRequestSchema = t.Union([
  AwsBackupBucketPatchRequestV1Schema,
  GcpBackupBucketPatchRequestV1Schema,
  AzureBackupBucketPatchRequestV1Schema,
])

export const BackupConfigurationSchema = t.Object({
  backupPeriodInHours: t.Optional(
    t.Number({ description: 'The interval in hours between each backup.' }),
  ),
  backupRetentionPeriodInHours: t.Optional(
    t.Number({
      description:
        'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
    }),
  ),
  backupStartTime: t.Optional(
    t.String({
      description:
        'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
    }),
  ),
})

export const BackupSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique backup ID.' })),
  status: t.Optional(
    t.UnionEnum(['done', 'error', 'in_progress'], {
      description: "Status of the backup: 'done', 'error', 'in_progress'.",
      default: undefined,
    }),
  ),
  serviceId: t.Optional(t.String({ description: 'Name ' })),
  startedAt: t.Optional(t.Date({ description: 'Backup start timestamp. ISO-8601.' })),
  finishedAt: t.Optional(
    t.Date({
      description: 'Backup finish timestamp. ISO-8601. Available only for finished backups',
    }),
  ),
  sizeInBytes: t.Optional(t.Number({ description: 'Size of the backup in bytes.' })),
  durationInSeconds: t.Optional(
    t.Number({
      description:
        'Time in seconds it took to perform the backup. If the status still in_progress, this is the time in seconds since the backup started until now.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['full', 'incremental'], {
      description: 'Backup type ("full" or "incremental").',
      default: undefined,
    }),
  ),
  backupName: t.Optional(t.String({ description: 'Backup name on the external backup bucket.' })),
  bucket: t.Optional(
    t.Union(
      [
        AwsBackupBucketPropertiesSchema,
        GcpBackupBucketPropertiesSchema,
        AzureBackupBucketPropertiesSchema,
      ],
      { description: 'Backup bucket where the backup is stored.' },
    ),
  ),
})

export const SnapshotSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique snapshot ID.' })),
  status: t.Optional(
    t.UnionEnum(['done', 'error', 'in_progress', 'throttled'], {
      description:
        "Status of the snapshot: 'done', 'error', 'in_progress', 'throttled'. 'throttled' means snapshot creation was rate-limited and will be retried.",
      default: undefined,
    }),
  ),
  serviceId: t.Optional(
    t.String({ description: 'ID of the service the snapshot was created from.' }),
  ),
  startedAt: t.Optional(t.Date({ description: 'Snapshot start timestamp. ISO-8601.' })),
  finishedAt: t.Optional(
    t.Date({
      description: 'Snapshot finish timestamp. ISO-8601. Available only for finished snapshots',
    }),
  ),
  sizeInBytes: t.Optional(t.Number({ description: 'Size of the snapshot in bytes.' })),
  durationInSeconds: t.Optional(
    t.Number({
      description:
        'Time in seconds it took to perform the snapshot. If the status is in_progress or throttled, this is the time in seconds since the snapshot started until now.',
    }),
  ),
  type: t.Optional(
    t.Literal('full', {
      description: 'Snapshot type. Always "full" — snapshots never chain off a parent.',
    }),
  ),
  backupName: t.Optional(t.String({ description: 'Snapshot name on the external backup bucket.' })),
  bucket: t.Optional(
    t.Union(
      [
        AwsBackupBucketPropertiesSchema,
        GcpBackupBucketPropertiesSchema,
        AzureBackupBucketPropertiesSchema,
      ],
      { description: 'Backup bucket where the snapshot is stored.' },
    ),
  ),
})

export const NotificationSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '1b7e0a94-2d0f-4c3a-8f1e-6c9b2d5a4e7f',
    description: 'Unique notification ID.',
  }),
  type: t.String({
    example: 'service_backup_failed',
    description: 'Notification type. New types are added over time, so treat this as an open set.',
  }),
  severity: t.String({
    example: 'warning',
    description: "Severity of the notification. One of 'info', 'warning', 'critical'.",
  }),
  resourceType: t.String({
    example: 'service',
    description:
      "Kind of resource the notification is about. One of 'service', 'organization', 'clickpipe', 'postgres'.",
  }),
  resourceId: t.String({ description: 'ID of the resource the notification is about.' }),
  resourceName: t.Optional(
    t.String({
      description:
        'Name the resource had when the notification was created. Absent for most notification types; use `resourceId` to identify the resource.',
    }),
  ),
  createdAt: t.Date({
    example: '2026-10-07T09:30:00Z',
    description: 'When the notification was created. ISO-8601.',
  }),
  title: t.String({
    example: 'Backup failed for analytics-prod',
    description: 'Short human-readable summary.',
  }),
  description: t.String({
    example:
      'A scheduled backup for analytics-prod did not complete. Review the backup settings (https://console.clickhouse.cloud/services/abc/backups).',
    description: 'Human-readable body as plain text, with any links written as "label (url)".',
  }),
})

export const SnapshotConfigurationSchema = t.Object({
  enabled: t.Optional(
    t.Boolean({ description: 'Whether scheduled snapshots are enabled for the service.' }),
  ),
  gap: t.Optional(
    t.Number({
      description:
        'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
    }),
  ),
  timeFrame: t.Optional(
    t.Number({
      description:
        'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
    }),
  ),
})

export const ReplicaAwareRoutingSchema = t.Object({
  httpEnabled: t.Boolean({
    description:
      'Whether replica aware routing is enabled for HTTP connections. When enabled, clients must send the X-ClickHouse-Replica-Tag header. Enabling this changes HTTP connection behavior for the service.',
  }),
  nativeEnabled: t.Boolean({
    description: 'Whether replica aware routing is enabled for native protocol connections.',
  }),
})

export const ReplicaAwareRoutingPatchRequestSchema = t.Object({
  httpEnabled: t.Optional(
    t.Boolean({
      description:
        'Whether replica aware routing is enabled for HTTP connections. Omit to leave unchanged.',
    }),
  ),
  nativeEnabled: t.Optional(
    t.Boolean({
      description:
        'Whether replica aware routing is enabled for native protocol connections. Omit to leave unchanged.',
    }),
  ),
})

export const ClickStackAlertChartConfigOverlaySchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'Error Rate Query',
      description:
        'Display name for the alert query. Used in notification titles and as an alert-name fallback when the alert itself has no name.',
    }),
  ),
  where: t.Optional(
    t.String({
      example: 'ServiceName:api',
      description:
        'Chart-level filter applied on top of every select item\'s own "where" (combined via AND). Builder variants only; rejected on Raw SQL variants (filter inside the sqlTemplate instead).',
    }),
  ),
  whereLanguage: t.Optional(
    t.UnionEnum(['sql', 'lucene'], {
      description: 'Language of the chart-level "where" filter.',
      default: undefined,
    }),
  ),
})

export const ClickStackNumberFormatSchema = t.Object({
  output: t.Optional(
    t.UnionEnum(
      ['currency', 'percent', 'byte', 'time', 'number', 'data_rate', 'throughput', 'duration'],
      {
        example: 'number',
        description: 'Output format applied to the number.',
        default: undefined,
      },
    ),
  ),
  mantissa: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'Number of decimal places.' }),
  ),
  thousandSeparated: t.Optional(
    t.Boolean({ example: true, description: 'Whether to use thousand separators.' }),
  ),
  average: t.Optional(t.Boolean({ example: false, description: 'Whether to show as average.' })),
  decimalBytes: t.Optional(
    t.Boolean({ example: false, description: 'Use decimal bytes (1000) vs binary bytes (1024).' }),
  ),
  factor: t.Optional(t.Number({ example: 1, description: 'Multiplication factor.' })),
  currencySymbol: t.Optional(
    t.String({ example: '$', description: 'Currency symbol for currency format.' }),
  ),
  numericUnit: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        example: 'bytes_iec',
        description: 'Numeric unit for data, data rate, or throughput formats.',
        default: undefined,
      },
    ),
  ),
  unit: t.Optional(t.String({ example: 'ms', description: 'Custom unit label.' })),
})

export const ClickStackSelectItemSchema = t.Object({
  aggFn: t.UnionEnum(
    [
      'avg',
      'count',
      'count_distinct',
      'last_value',
      'max',
      'min',
      'quantile',
      'sum',
      'any',
      'none',
    ],
    {
      example: 'count',
      description:
        'Aggregation function to apply. "count" does not require a valueExpression; "quantile" requires a level field indicating the desired percentile (e.g., 0.95).',
      default: undefined,
    },
  ),
  valueExpression: t.Optional(
    t.String({
      example: 'Duration',
      description:
        'Expression for the column or value to aggregate. Must be omitted when aggFn is "count"; required for all other aggFn values.',
    }),
  ),
  alias: t.Optional(
    t.String({
      example: 'Request Duration',
      description: 'Display alias for this select item in chart legends.',
    }),
  ),
  level: t.Optional(
    t.Number({
      description:
        'Percentile level; only valid when aggFn is "quantile". Allowed values: 0.5, 0.9, 0.95, 0.99.',
    }),
  ),
  where: t.Optional(
    t.String({
      example: 'service:api',
      description: 'SQL or Lucene filter condition applied before aggregation.',
    }),
  ),
  whereLanguage: t.Optional(
    t.UnionEnum(['sql', 'lucene'], {
      description: 'Query language for the where clause.',
      default: undefined,
    }),
  ),
  metricName: t.Optional(
    t.String({
      example: 'http.server.duration',
      description:
        'Name of the metric to aggregate; only applicable when the source is a metrics source.',
    }),
  ),
  metricType: t.Optional(
    t.UnionEnum(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram'], {
      description: 'Metric type; only applicable when the source is a metrics source.',
      default: undefined,
    }),
  ),
  periodAggFn: t.Optional(
    t.Literal('delta', {
      example: 'delta',
      description:
        'Optional period aggregation function for Gauge metrics (e.g., compute the delta over the period).',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
})

export const ClickStackFormulaSchema = t.Object({
  expression: t.String({
    example: 'A / (A + B) * 100',
    description:
      'Arithmetic expression over the select items by position, e.g. "A / (A + B) * 100" for a success-rate percentage.',
  }),
  alias: t.Optional(
    t.String({
      example: 'Success rate %',
      description:
        'Display label for the formula series in chart legends and column headers. Falls back to the raw expression text when unset.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
})

export const ClickStackLineBuilderChartConfigSchema = t.Object({
  displayType: t.Literal('line', {
    example: 'line',
    description: 'Display type discriminator. Must be "line" for line charts.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  }),
  select: t.Array(ClickStackSelectItemSchema, {
    description:
      'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
  }),
  groupBy: t.Optional(
    t.String({
      example: 'host',
      description: 'Field expression to group results by (creates separate lines per group value).',
    }),
  ),
  asRatio: t.Optional(
    t.Boolean({
      description: 'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
    }),
  ),
  alignDateRangeToGranularity: t.Optional(
    t.Boolean({ description: 'Expand date range boundaries to the query granularity interval.' }),
  ),
  fillNulls: t.Optional(
    t.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
  ),
  fitYAxisToData: t.Optional(
    t.Boolean({
      description:
        'Set the y-axis lower bound to the minimum of the displayed data instead of zero, making small fluctuations between series easier to see.',
    }),
  ),
  lineInterpolation: t.Optional(
    t.UnionEnum(['smooth', 'linear', 'step'], {
      example: 'step',
      description: 'How points are connected. Defaults to "smooth" when omitted.',
      default: undefined,
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  compareToPreviousPeriod: t.Optional(
    t.Boolean({ description: 'Overlay the equivalent previous time period for comparison.' }),
  ),
  seriesLimit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
    }),
  ),
  formulas: t.Optional(
    t.Array(ClickStackFormulaSchema, {
      description:
        'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    }),
  ),
  showOperandSeries: t.Optional(
    t.Boolean({
      description:
        'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
    }),
  ),
})

export const ClickStackLineRawSqlChartConfigSchema = t.Object({
  configType: t.Literal('sql', {
    example: 'sql',
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
  }),
  connectionId: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  }),
  sqlTemplate: t.String({
    example: 'SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR',
    description: 'SQL query template to execute. Supports HyperDX template variables.',
  }),
  sourceId: t.Optional(
    t.String({
      example: '65f5e4a3b9e77c001a567890',
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  displayType: t.Literal('line', {
    example: 'line',
    description: 'Display as a line time-series chart.',
  }),
  compareToPreviousPeriod: t.Optional(
    t.Boolean({ description: 'Overlay the equivalent previous time period for comparison.' }),
  ),
  fillNulls: t.Optional(
    t.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
  ),
  alignDateRangeToGranularity: t.Optional(
    t.Boolean({ description: 'Expand date range boundaries to the query granularity interval.' }),
  ),
  fitYAxisToData: t.Optional(
    t.Boolean({
      description:
        'Set the y-axis lower bound to the minimum of the displayed data instead of zero, making small fluctuations between series easier to see.',
    }),
  ),
  lineInterpolation: t.Optional(
    t.UnionEnum(['smooth', 'linear', 'step'], {
      example: 'step',
      description: 'How points are connected. Defaults to "smooth" when omitted.',
      default: undefined,
    }),
  ),
})

export const ClickStackPromqlRangeExpressionSchema = t.Object({
  expression: t.String({
    example: 'sum by (job) (rate(http_requests_total[$__rate_interval]))',
    description:
      'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
  }),
  alias: t.Optional(
    t.String({
      example: 'Requests',
      description: 'Prefixed to every series name this expression produces.',
    }),
  ),
})

export const ClickStackLinePromqlChartConfigSchema = t.Object({
  configType: t.Literal('promql', {
    example: 'promql',
    description: 'Must be "promql" to use the PromQL chart config variant.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a333333',
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
  }),
  granularity: t.Optional(
    t.String({
      example: '5 minute',
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  expressions: t.Array(ClickStackPromqlRangeExpressionSchema, {
    description: 'PromQL expressions to plot.',
  }),
  legendTemplate: t.Optional(
    t.String({
      example: '{{job}} - {{instance}}',
      description:
        "Template for series names, using the series' Prometheus labels in double braces.",
    }),
  ),
  fillNulls: t.Optional(
    t.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
  ),
  alignDateRangeToGranularity: t.Optional(
    t.Boolean({ description: 'Expand date range boundaries to the query granularity interval.' }),
  ),
  seriesLimit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
    }),
  ),
  displayType: t.Literal('line', {
    example: 'line',
    description: 'Display as a line time-series chart.',
  }),
  compareToPreviousPeriod: t.Optional(
    t.Boolean({ description: 'Overlay the equivalent previous time period for comparison.' }),
  ),
  lineInterpolation: t.Optional(
    t.UnionEnum(['smooth', 'linear', 'step'], {
      example: 'step',
      description: 'How points are connected. Defaults to "smooth" when omitted.',
      default: undefined,
    }),
  ),
})

export const ClickStackLineChartConfigSchema = t.Union([
  ClickStackLineBuilderChartConfigSchema,
  ClickStackLineRawSqlChartConfigSchema,
  ClickStackLinePromqlChartConfigSchema,
])

export const ClickStackAlertLineBuilderChartConfigSchema = t.Intersect([
  ClickStackLineBuilderChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export const ClickStackAlertLineRawSqlChartConfigSchema = t.Intersect([
  ClickStackLineRawSqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export const ClickStackAlertLinePromqlChartConfigSchema = t.Intersect([
  ClickStackLinePromqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export const ClickStackAlertLineChartConfigSchema = t.Union([
  ClickStackAlertLineBuilderChartConfigSchema,
  ClickStackAlertLineRawSqlChartConfigSchema,
  ClickStackAlertLinePromqlChartConfigSchema,
])

export const ClickStackBarBuilderChartConfigSchema = t.Object({
  displayType: t.Literal('stacked_bar', {
    example: 'stacked_bar',
    description: 'Display type discriminator. Must be "stacked_bar" for stacked-bar charts.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  }),
  select: t.Array(ClickStackSelectItemSchema, {
    description:
      'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
  }),
  groupBy: t.Optional(
    t.String({
      example: 'service',
      description:
        'Field expression to group results by (creates separate bars segments per group value).',
    }),
  ),
  asRatio: t.Optional(
    t.Boolean({
      description: 'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
    }),
  ),
  alignDateRangeToGranularity: t.Optional(
    t.Boolean({
      description: 'Align the date range boundaries to the query granularity interval.',
    }),
  ),
  fillNulls: t.Optional(
    t.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  seriesLimit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
    }),
  ),
  formulas: t.Optional(
    t.Array(ClickStackFormulaSchema, {
      description:
        'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    }),
  ),
  showOperandSeries: t.Optional(
    t.Boolean({
      description:
        'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
    }),
  ),
})

export const ClickStackBarRawSqlChartConfigSchema = t.Object({
  configType: t.Literal('sql', {
    example: 'sql',
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
  }),
  connectionId: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  }),
  sqlTemplate: t.String({
    example: 'SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR',
    description: 'SQL query template to execute. Supports HyperDX template variables.',
  }),
  sourceId: t.Optional(
    t.String({
      example: '65f5e4a3b9e77c001a567890',
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  displayType: t.Literal('stacked_bar', {
    example: 'stacked_bar',
    description: 'Display as a stacked-bar time-series chart.',
  }),
  fillNulls: t.Optional(
    t.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
  ),
  alignDateRangeToGranularity: t.Optional(
    t.Boolean({ description: 'Expand date range boundaries to the query granularity interval.' }),
  ),
})

export const ClickStackBarPromqlChartConfigSchema = t.Object({
  configType: t.Literal('promql', {
    example: 'promql',
    description: 'Must be "promql" to use the PromQL chart config variant.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a333333',
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
  }),
  granularity: t.Optional(
    t.String({
      example: '5 minute',
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  expressions: t.Array(ClickStackPromqlRangeExpressionSchema, {
    description: 'PromQL expressions to plot.',
  }),
  legendTemplate: t.Optional(
    t.String({
      example: '{{job}} - {{instance}}',
      description:
        "Template for series names, using the series' Prometheus labels in double braces.",
    }),
  ),
  fillNulls: t.Optional(
    t.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
  ),
  alignDateRangeToGranularity: t.Optional(
    t.Boolean({ description: 'Expand date range boundaries to the query granularity interval.' }),
  ),
  seriesLimit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
    }),
  ),
  displayType: t.Literal('stacked_bar', {
    example: 'stacked_bar',
    description: 'Display as a stacked-bar time-series chart.',
  }),
})

export const ClickStackBarChartConfigSchema = t.Union([
  ClickStackBarBuilderChartConfigSchema,
  ClickStackBarRawSqlChartConfigSchema,
  ClickStackBarPromqlChartConfigSchema,
])

export const ClickStackAlertBarBuilderChartConfigSchema = t.Intersect([
  ClickStackBarBuilderChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export const ClickStackAlertBarRawSqlChartConfigSchema = t.Intersect([
  ClickStackBarRawSqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export const ClickStackAlertBarPromqlChartConfigSchema = t.Intersect([
  ClickStackBarPromqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export const ClickStackAlertBarChartConfigSchema = t.Union([
  ClickStackAlertBarBuilderChartConfigSchema,
  ClickStackAlertBarRawSqlChartConfigSchema,
  ClickStackAlertBarPromqlChartConfigSchema,
])

export const ClickStackStackedLineBuilderChartConfigSchema = t.Object({
  displayType: t.Literal('stacked_line', {
    example: 'stacked_line',
    description: 'Display type discriminator. Must be "stacked_line" for stacked-line charts.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  }),
  select: t.Array(ClickStackSelectItemSchema, {
    description:
      'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
  }),
  groupBy: t.Optional(
    t.String({
      example: 'service',
      description:
        'Field expression to group results by (creates separate stacked bands per group value).',
    }),
  ),
  asRatio: t.Optional(
    t.Boolean({
      description: 'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
    }),
  ),
  alignDateRangeToGranularity: t.Optional(
    t.Boolean({
      description: 'Align the date range boundaries to the query granularity interval.',
    }),
  ),
  fillNulls: t.Optional(
    t.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
  ),
  lineInterpolation: t.Optional(
    t.UnionEnum(['smooth', 'linear', 'step'], {
      example: 'step',
      description: 'How points are connected. Defaults to "linear" when omitted.',
      default: undefined,
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  seriesLimit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
    }),
  ),
  formulas: t.Optional(
    t.Array(ClickStackFormulaSchema, {
      description:
        'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    }),
  ),
  showOperandSeries: t.Optional(
    t.Boolean({
      description:
        'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
    }),
  ),
})

export const ClickStackStackedLineRawSqlChartConfigSchema = t.Object({
  configType: t.Literal('sql', {
    example: 'sql',
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
  }),
  connectionId: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  }),
  sqlTemplate: t.String({
    example: 'SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR',
    description: 'SQL query template to execute. Supports HyperDX template variables.',
  }),
  sourceId: t.Optional(
    t.String({
      example: '65f5e4a3b9e77c001a567890',
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  displayType: t.Literal('stacked_line', {
    example: 'stacked_line',
    description: 'Display as a stacked-line time-series chart.',
  }),
  fillNulls: t.Optional(
    t.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
  ),
  alignDateRangeToGranularity: t.Optional(
    t.Boolean({ description: 'Expand date range boundaries to the query granularity interval.' }),
  ),
  lineInterpolation: t.Optional(
    t.UnionEnum(['smooth', 'linear', 'step'], {
      example: 'step',
      description: 'How points are connected. Defaults to "linear" when omitted.',
      default: undefined,
    }),
  ),
})

export const ClickStackStackedLinePromqlChartConfigSchema = t.Object({
  configType: t.Literal('promql', {
    example: 'promql',
    description: 'Must be "promql" to use the PromQL chart config variant.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a333333',
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
  }),
  granularity: t.Optional(
    t.String({
      example: '5 minute',
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  expressions: t.Array(ClickStackPromqlRangeExpressionSchema, {
    description: 'PromQL expressions to plot.',
  }),
  legendTemplate: t.Optional(
    t.String({
      example: '{{job}} - {{instance}}',
      description:
        "Template for series names, using the series' Prometheus labels in double braces.",
    }),
  ),
  fillNulls: t.Optional(
    t.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
  ),
  alignDateRangeToGranularity: t.Optional(
    t.Boolean({ description: 'Expand date range boundaries to the query granularity interval.' }),
  ),
  seriesLimit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
    }),
  ),
  displayType: t.Literal('stacked_line', {
    example: 'stacked_line',
    description: 'Display as a stacked-line time-series chart.',
  }),
  lineInterpolation: t.Optional(
    t.UnionEnum(['smooth', 'linear', 'step'], {
      example: 'step',
      description: 'How points are connected. Defaults to "linear" when omitted.',
      default: undefined,
    }),
  ),
})

export const ClickStackStackedLineChartConfigSchema = t.Union([
  ClickStackStackedLineBuilderChartConfigSchema,
  ClickStackStackedLineRawSqlChartConfigSchema,
  ClickStackStackedLinePromqlChartConfigSchema,
])

export const ClickStackAlertStackedLineBuilderChartConfigSchema = t.Intersect([
  ClickStackStackedLineBuilderChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export const ClickStackAlertStackedLineRawSqlChartConfigSchema = t.Intersect([
  ClickStackStackedLineRawSqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export const ClickStackAlertStackedLinePromqlChartConfigSchema = t.Intersect([
  ClickStackStackedLinePromqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export const ClickStackAlertStackedLineChartConfigSchema = t.Union([
  ClickStackAlertStackedLineBuilderChartConfigSchema,
  ClickStackAlertStackedLineRawSqlChartConfigSchema,
  ClickStackAlertStackedLinePromqlChartConfigSchema,
])

export const ClickStackNumericColorConditionSchema = t.Object({
  operator: t.UnionEnum(['gt', 'gte', 'lt', 'lte'], {
    example: 'gt',
    description: 'Numeric comparison operator.',
    default: undefined,
  }),
  value: t.Number({
    example: 100,
    description:
      'Numeric bound the displayed value is compared against. Only finite numbers are accepted (Infinity and NaN are rejected).',
  }),
  color: t.UnionEnum(
    [
      'chart-blue',
      'chart-orange',
      'chart-red',
      'chart-cyan',
      'chart-green',
      'chart-pink',
      'chart-purple',
      'chart-light-blue',
      'chart-brown',
      'chart-gray',
      'chart-success',
      'chart-warning',
      'chart-error',
    ],
    { description: 'Color applied when the rule matches.', default: undefined },
  ),
  label: t.Optional(
    t.String({ example: 'High', description: 'Optional label describing the rule.' }),
  ),
})

export const ClickStackBetweenColorConditionSchema = t.Object({
  operator: t.Literal('between', { example: 'between', description: 'Range comparison operator.' }),
  value: t.Array(t.Number(), {
    example: [100, 500],
    description: 'Inclusive [min, max] range. Both bounds must be finite numbers.',
  }),
  color: t.UnionEnum(
    [
      'chart-blue',
      'chart-orange',
      'chart-red',
      'chart-cyan',
      'chart-green',
      'chart-pink',
      'chart-purple',
      'chart-light-blue',
      'chart-brown',
      'chart-gray',
      'chart-success',
      'chart-warning',
      'chart-error',
    ],
    { description: 'Color applied when the rule matches.', default: undefined },
  ),
  label: t.Optional(
    t.String({ example: 'Warning', description: 'Optional label describing the rule.' }),
  ),
})

export const ClickStackEqualityColorConditionSchema = t.Object({
  operator: t.UnionEnum(['eq', 'neq'], {
    example: 'eq',
    description: 'Equality comparison operator.',
    default: undefined,
  }),
  value: t.Union([t.Number(), t.String()], {
    description: 'A finite number, or a string up to 200 characters, to compare for equality.',
  }),
  color: t.UnionEnum(
    [
      'chart-blue',
      'chart-orange',
      'chart-red',
      'chart-cyan',
      'chart-green',
      'chart-pink',
      'chart-purple',
      'chart-light-blue',
      'chart-brown',
      'chart-gray',
      'chart-success',
      'chart-warning',
      'chart-error',
    ],
    { description: 'Color applied when the rule matches.', default: undefined },
  ),
  label: t.Optional(
    t.String({ example: 'Healthy', description: 'Optional label describing the rule.' }),
  ),
})

export const ClickStackNumberTileColorConditionSchema = t.Union([
  ClickStackNumericColorConditionSchema,
  ClickStackBetweenColorConditionSchema,
  ClickStackEqualityColorConditionSchema,
])

export const ClickStackBackgroundChartSchema = t.Object({
  type: t.UnionEnum(['line', 'area'], {
    example: 'line',
    description: 'Sparkline shape.',
    default: undefined,
  }),
  color: t.Optional(
    t.UnionEnum(
      [
        'chart-blue',
        'chart-orange',
        'chart-red',
        'chart-cyan',
        'chart-green',
        'chart-pink',
        'chart-purple',
        'chart-light-blue',
        'chart-brown',
        'chart-gray',
        'chart-success',
        'chart-warning',
        'chart-error',
      ],
      {
        description:
          "Optional palette-token override for the sparkline. When unset the sparkline inherits the tile's static color.",
        default: undefined,
      },
    ),
  ),
})

export const ClickStackNumberBuilderChartConfigSchema = t.Object({
  displayType: t.Literal('number', {
    example: 'number',
    description: 'Display type discriminator. Must be "number" for single big-number charts.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  }),
  select: t.Array(ClickStackSelectItemSchema, {
    description:
      'Exactly one aggregated value to display as a single number — unless "formulas" is set, in which case the select items are the formula\'s operands and the (single) formula value is displayed instead.',
  }),
  formulas: t.Optional(
    t.Array(ClickStackFormulaSchema, {
      description:
        'A single derived value computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Number tiles display the formula value and always hide the operand series.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  color: t.Optional(
    t.UnionEnum(
      [
        'chart-blue',
        'chart-orange',
        'chart-red',
        'chart-cyan',
        'chart-green',
        'chart-pink',
        'chart-purple',
        'chart-light-blue',
        'chart-brown',
        'chart-gray',
        'chart-success',
        'chart-warning',
        'chart-error',
      ],
      { description: 'Optional static color applied to the displayed number.', default: undefined },
    ),
  ),
  colorRules: t.Optional(
    t.Array(ClickStackNumberTileColorConditionSchema, {
      description:
        'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
    }),
  ),
  backgroundChart: t.Optional(ClickStackBackgroundChartSchema),
})

export const ClickStackNumberRawSqlChartConfigSchema = t.Object({
  configType: t.Literal('sql', {
    example: 'sql',
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
  }),
  connectionId: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  }),
  sqlTemplate: t.String({
    example: 'SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR',
    description: 'SQL query template to execute. Supports HyperDX template variables.',
  }),
  sourceId: t.Optional(
    t.String({
      example: '65f5e4a3b9e77c001a567890',
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  displayType: t.Literal('number', {
    example: 'number',
    description: 'Display as a single big-number chart.',
  }),
  color: t.Optional(
    t.UnionEnum(
      [
        'chart-blue',
        'chart-orange',
        'chart-red',
        'chart-cyan',
        'chart-green',
        'chart-pink',
        'chart-purple',
        'chart-light-blue',
        'chart-brown',
        'chart-gray',
        'chart-success',
        'chart-warning',
        'chart-error',
      ],
      { description: 'Optional static color applied to the displayed number.', default: undefined },
    ),
  ),
  colorRules: t.Optional(
    t.Array(ClickStackNumberTileColorConditionSchema, {
      description:
        'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
    }),
  ),
})

export const ClickStackPromqlInstantExpressionSchema = t.Object({
  expression: t.String({
    example: 'sum by (job) (rate(http_requests_total[$__rate_interval]))',
    description:
      'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
  }),
  alias: t.Optional(
    t.String({
      example: 'Requests',
      description: 'Prefixed to every series name this expression produces.',
    }),
  ),
  queryType: t.Optional(
    t.UnionEnum(['range', 'instant'], {
      example: 'instant',
      description:
        'Whether to evaluate over the time range or at its end. Defaults to "range" when omitted.',
      default: undefined,
    }),
  ),
})

export const ClickStackPromqlReducibleExpressionSchema = t.Object({
  expression: t.String({
    example: 'sum by (job) (rate(http_requests_total[$__rate_interval]))',
    description:
      'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
  }),
  alias: t.Optional(
    t.String({
      example: 'Requests',
      description: 'Prefixed to every series name this expression produces.',
    }),
  ),
  queryType: t.Optional(
    t.UnionEnum(['range', 'instant'], {
      example: 'instant',
      description:
        'Whether to evaluate over the time range or at its end. Defaults to "range" when omitted.',
      default: undefined,
    }),
  ),
  reducer: t.Optional(
    t.UnionEnum(['lastNotNull', 'min', 'max', 'mean', 'sum', 'count'], {
      example: 'max',
      description:
        'How each series\' samples are reduced to one value. Defaults to "lastNotNull" when omitted. It also applies to instant queries, where each series has a single sample, so e.g. "count" turns every value into 1.',
      default: undefined,
    }),
  ),
})

export const ClickStackNumberPromqlChartConfigSchema = t.Object({
  configType: t.Literal('promql', {
    example: 'promql',
    description: 'Must be "promql" to use the PromQL chart config variant.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a333333',
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
  }),
  granularity: t.Optional(
    t.String({
      example: '5 minute',
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  displayType: t.Literal('number', {
    example: 'number',
    description: 'Display as a single big-number chart.',
  }),
  expressions: t.Array(ClickStackPromqlReducibleExpressionSchema, {
    description:
      'PromQL expressions. Only the first is queried; the rest are kept but ignored. The tile displays the first value.',
  }),
  color: t.Optional(
    t.UnionEnum(
      [
        'chart-blue',
        'chart-orange',
        'chart-red',
        'chart-cyan',
        'chart-green',
        'chart-pink',
        'chart-purple',
        'chart-light-blue',
        'chart-brown',
        'chart-gray',
        'chart-success',
        'chart-warning',
        'chart-error',
      ],
      { description: 'Optional static color applied to the displayed number.', default: undefined },
    ),
  ),
  colorRules: t.Optional(
    t.Array(ClickStackNumberTileColorConditionSchema, {
      description:
        'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
    }),
  ),
  backgroundChart: t.Optional(ClickStackBackgroundChartSchema),
})

export const ClickStackNumberChartConfigSchema = t.Union([
  ClickStackNumberBuilderChartConfigSchema,
  ClickStackNumberRawSqlChartConfigSchema,
  ClickStackNumberPromqlChartConfigSchema,
])

export const ClickStackAlertNumberBuilderChartConfigSchema = t.Intersect([
  ClickStackNumberBuilderChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export const ClickStackAlertNumberRawSqlChartConfigSchema = t.Intersect([
  ClickStackNumberRawSqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export const ClickStackAlertNumberPromqlChartConfigSchema = t.Intersect([
  ClickStackNumberPromqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export const ClickStackAlertNumberChartConfigSchema = t.Union([
  ClickStackAlertNumberBuilderChartConfigSchema,
  ClickStackAlertNumberRawSqlChartConfigSchema,
  ClickStackAlertNumberPromqlChartConfigSchema,
])

export const ClickStackAlertChartConfigSchema = t.Union([
  ClickStackAlertLineChartConfigSchema,
  ClickStackAlertBarChartConfigSchema,
  ClickStackAlertStackedLineChartConfigSchema,
  ClickStackAlertNumberChartConfigSchema,
])

export const ClickStackAlertExecutionErrorSchema = t.Object({
  timestamp: t.Date({
    example: '2026-04-17T12:00:00.000Z',
    description: 'When the error occurred.',
  }),
  type: t.UnionEnum(['QUERY_ERROR', 'QUERY_TIMEOUT', 'WEBHOOK_ERROR', 'INVALID_ALERT', 'UNKNOWN'], {
    example: 'QUERY_ERROR',
    description: 'Category of the error.',
    default: undefined,
  }),
  message: t.String({
    example: 'Query timed out after 30s',
    description: 'Human-readable error message.',
  }),
})

export const ClickStackAlertSilencedSchema = t.Object({
  by: t.Optional(
    t.Union([
      t.String({
        example: '65f5e4a3b9e77c001a234567',
        description: 'User ID who silenced the alert.',
      }),
      t.Null(),
    ]),
  ),
  at: t.Optional(
    t.Date({ example: '2026-03-19T08:00:00.000Z', description: 'Silence start timestamp.' }),
  ),
  until: t.Optional(
    t.Date({ example: '2026-03-20T08:00:00.000Z', description: 'Silence end timestamp.' }),
  ),
})

export const ClickStackAlertChannelEmailSchema = t.Object({
  type: t.UnionEnum(['webhook', 'email'], {
    description: 'Channel type. Must be "email" for email alerts.',
    default: undefined,
  }),
  emailRecipients: t.Array(t.String(), { description: 'Email recipients for email alerts.' }),
})

export const ClickStackAlertChannelWebhookSchema = t.Object({
  type: t.UnionEnum(['webhook', 'email'], {
    description: 'Channel type. Must be "webhook" for webhook alerts.',
    default: undefined,
  }),
  webhookId: t.String({
    example: '65f5e4a3b9e77c001a789012',
    description: 'Webhook destination ID.',
  }),
  webhookService: t.Optional(
    t.Union([
      t.String({ example: 'slack_api', description: 'Webhook service type (e.g., slack_api).' }),
      t.Null(),
    ]),
  ),
  slackChannelId: t.Optional(
    t.Union([
      t.String({ example: 'C01ABCDEF23', description: 'Slack channel ID for Slack webhooks.' }),
      t.Null(),
    ]),
  ),
  severity: t.Optional(
    t.Union([
      t.UnionEnum(['critical', 'error', 'warning', 'info'], {
        description: 'Severity label used by PagerDuty API webhooks.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
})

export const ClickStackAlertChannelSchema = t.Union([
  ClickStackAlertChannelEmailSchema,
  ClickStackAlertChannelWebhookSchema,
])

export const ClickStackAlertChannelsSchema = t.Array(ClickStackAlertChannelSchema, {
  minItems: 1,
  maxItems: 10,
  description:
    'Notification channels to trigger when the alert fires or resolves. Between 1 and 10 channels; duplicates are rejected.',
})

export const ClickStackAlertResponseSchema = t.Object({
  dashboardId: t.Optional(
    t.Union([
      t.String({
        example: '65f5e4a3b9e77c001a567890',
        description: 'Dashboard ID for tile-based alerts.',
      }),
      t.Null(),
    ]),
  ),
  tileId: t.Optional(
    t.Union([
      t.String({
        example: '65f5e4a3b9e77c001a901234',
        description:
          'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
      }),
      t.Null(),
    ]),
  ),
  savedSearchId: t.Optional(
    t.Union([
      t.String({
        example: '65f5e4a3b9e77c001a345678',
        description: 'Saved search ID for saved_search alerts.',
      }),
      t.Null(),
    ]),
  ),
  groupBy: t.Optional(
    t.Union([
      t.String({ example: 'ServiceName', description: 'Group-by key for saved search alerts.' }),
      t.Null(),
    ]),
  ),
  chartConfig: t.Optional(ClickStackAlertChartConfigSchema),
  threshold: t.Optional(
    t.Number({
      example: 100,
      description:
        'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
    }),
  ),
  thresholdMax: t.Optional(
    t.Union([
      t.Number({
        example: 500,
        description:
          'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
      }),
      t.Null(),
    ]),
  ),
  interval: t.Optional(
    t.UnionEnum(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d'], {
      example: '1h',
      description:
        'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
      default: undefined,
    }),
  ),
  scheduleOffsetMinutes: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description:
          'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
      }),
      t.Null(),
    ]),
  ),
  scheduleStartAt: t.Optional(
    t.Union([
      t.Date({
        example: '2026-02-08T10:00:00.000Z',
        description:
          'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
      }),
      t.Null(),
    ]),
  ),
  source: t.Optional(
    t.UnionEnum(['saved_search', 'tile', 'inline'], {
      example: 'tile',
      description: 'Alert source type (tile-based or saved search).',
      default: undefined,
    }),
  ),
  thresholdType: t.Optional(
    t.UnionEnum(
      [
        'above',
        'below',
        'above_exclusive',
        'below_or_equal',
        'equal',
        'not_equal',
        'between',
        'not_between',
      ],
      { example: 'above', description: 'Threshold comparison direction.', default: undefined },
    ),
  ),
  channel: t.Optional(ClickStackAlertChannelSchema),
  channels: t.Optional(ClickStackAlertChannelsSchema),
  name: t.Optional(
    t.Union([
      t.String({
        example: 'Errors for {{group}} hit {{value}}',
        description:
          'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
      }),
      t.Null(),
    ]),
  ),
  message: t.Optional(
    t.Union([
      t.String({ example: 'Test Alert Message', description: 'Alert message template.' }),
      t.Null(),
    ]),
  ),
  note: t.Optional(
    t.Union([
      t.String({
        example:
          'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
        description: 'Freeform note for the alert. Supports markdown formatting.',
      }),
      t.Null(),
    ]),
  ),
  numConsecutiveWindows: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description:
          'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
      }),
      t.Null(),
    ]),
  ),
  displayName: t.String({
    example: 'Checkout error spike',
    description:
      'The display name for the alert in the UI. Derived from the saved search name, dashboard tile name, or inline chartConfig name when not explicitly set.',
  }),
  tags: t.Array(t.String(), {
    example: ['checkout', 'p1'],
    description:
      'The tags for the alert. Derived from the tags of the referenced saved search or dashboard when not explicitly set; inline alerts default to an empty list.',
  }),
  id: t.Optional(
    t.String({ example: '65f5e4a3b9e77c001a123456', description: 'Unique alert identifier.' }),
  ),
  state: t.Optional(
    t.UnionEnum(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING'], {
      example: 'ALERT',
      description: 'Current alert state.',
      default: undefined,
    }),
  ),
  teamId: t.Optional(
    t.String({ example: '65f5e4a3b9e77c001a345678', description: 'Team identifier.' }),
  ),
  silenced: t.Optional(t.Union([ClickStackAlertSilencedSchema, t.Null()])),
  executionErrors: t.Optional(
    t.Array(ClickStackAlertExecutionErrorSchema, {
      description: 'Errors recorded during the most recent alert execution, if any.',
    }),
  ),
  createdAt: t.Optional(
    t.Union([
      t.Date({ example: '2023-01-01T00:00:00.000Z', description: 'Creation timestamp.' }),
      t.Null(),
    ]),
  ),
  updatedAt: t.Optional(
    t.Union([
      t.Date({ example: '2023-01-01T00:00:00.000Z', description: 'Last update timestamp.' }),
      t.Null(),
    ]),
  ),
})

export const ClickStackCreateAlertRequestSchema = t.Object({
  dashboardId: t.Optional(
    t.Union([
      t.String({
        example: '65f5e4a3b9e77c001a567890',
        description: 'Dashboard ID for tile-based alerts.',
      }),
      t.Null(),
    ]),
  ),
  tileId: t.Optional(
    t.Union([
      t.String({
        example: '65f5e4a3b9e77c001a901234',
        description:
          'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
      }),
      t.Null(),
    ]),
  ),
  savedSearchId: t.Optional(
    t.Union([
      t.String({
        example: '65f5e4a3b9e77c001a345678',
        description: 'Saved search ID for saved_search alerts.',
      }),
      t.Null(),
    ]),
  ),
  groupBy: t.Optional(
    t.Union([
      t.String({ example: 'ServiceName', description: 'Group-by key for saved search alerts.' }),
      t.Null(),
    ]),
  ),
  chartConfig: t.Optional(ClickStackAlertChartConfigSchema),
  threshold: t.Number({
    example: 100,
    description:
      'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
  }),
  thresholdMax: t.Optional(
    t.Union([
      t.Number({
        example: 500,
        description:
          'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
      }),
      t.Null(),
    ]),
  ),
  interval: t.UnionEnum(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d'], {
    example: '1h',
    description:
      'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
    default: undefined,
  }),
  scheduleOffsetMinutes: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description:
          'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
      }),
      t.Null(),
    ]),
  ),
  scheduleStartAt: t.Optional(
    t.Union([
      t.Date({
        example: '2026-02-08T10:00:00.000Z',
        description:
          'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
      }),
      t.Null(),
    ]),
  ),
  source: t.Optional(
    t.UnionEnum(['saved_search', 'tile', 'inline'], {
      example: 'tile',
      description: 'Alert source type (tile-based or saved search).',
      default: undefined,
    }),
  ),
  thresholdType: t.UnionEnum(
    [
      'above',
      'below',
      'above_exclusive',
      'below_or_equal',
      'equal',
      'not_equal',
      'between',
      'not_between',
    ],
    { example: 'above', description: 'Threshold comparison direction.', default: undefined },
  ),
  channel: t.Optional(ClickStackAlertChannelSchema),
  channels: t.Optional(ClickStackAlertChannelsSchema),
  name: t.Optional(
    t.Union([
      t.String({
        example: 'Errors for {{group}} hit {{value}}',
        description:
          'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
      }),
      t.Null(),
    ]),
  ),
  displayName: t.Optional(
    t.Union([
      t.String({
        example: 'Checkout error spike',
        description:
          'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
      }),
      t.Null(),
    ]),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['checkout', 'p1'],
      description:
        'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
    }),
  ),
  message: t.Optional(
    t.Union([
      t.String({ example: 'Test Alert Message', description: 'Alert message template.' }),
      t.Null(),
    ]),
  ),
  note: t.Optional(
    t.Union([
      t.String({
        example:
          'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
        description: 'Freeform note for the alert. Supports markdown formatting.',
      }),
      t.Null(),
    ]),
  ),
  numConsecutiveWindows: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description:
          'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickStackUpdateAlertRequestSchema = t.Object({
  dashboardId: t.Optional(
    t.Union([
      t.String({
        example: '65f5e4a3b9e77c001a567890',
        description: 'Dashboard ID for tile-based alerts.',
      }),
      t.Null(),
    ]),
  ),
  tileId: t.Optional(
    t.Union([
      t.String({
        example: '65f5e4a3b9e77c001a901234',
        description:
          'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
      }),
      t.Null(),
    ]),
  ),
  savedSearchId: t.Optional(
    t.Union([
      t.String({
        example: '65f5e4a3b9e77c001a345678',
        description: 'Saved search ID for saved_search alerts.',
      }),
      t.Null(),
    ]),
  ),
  groupBy: t.Optional(
    t.Union([
      t.String({ example: 'ServiceName', description: 'Group-by key for saved search alerts.' }),
      t.Null(),
    ]),
  ),
  chartConfig: t.Optional(ClickStackAlertChartConfigSchema),
  threshold: t.Number({
    example: 100,
    description:
      'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
  }),
  thresholdMax: t.Optional(
    t.Union([
      t.Number({
        example: 500,
        description:
          'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
      }),
      t.Null(),
    ]),
  ),
  interval: t.UnionEnum(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d'], {
    example: '1h',
    description:
      'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
    default: undefined,
  }),
  scheduleOffsetMinutes: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description:
          'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
      }),
      t.Null(),
    ]),
  ),
  scheduleStartAt: t.Optional(
    t.Union([
      t.Date({
        example: '2026-02-08T10:00:00.000Z',
        description:
          'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
      }),
      t.Null(),
    ]),
  ),
  source: t.Optional(
    t.UnionEnum(['saved_search', 'tile', 'inline'], {
      example: 'tile',
      description: 'Alert source type (tile-based or saved search).',
      default: undefined,
    }),
  ),
  thresholdType: t.UnionEnum(
    [
      'above',
      'below',
      'above_exclusive',
      'below_or_equal',
      'equal',
      'not_equal',
      'between',
      'not_between',
    ],
    { example: 'above', description: 'Threshold comparison direction.', default: undefined },
  ),
  channel: t.Optional(ClickStackAlertChannelSchema),
  channels: t.Optional(ClickStackAlertChannelsSchema),
  name: t.Optional(
    t.Union([
      t.String({
        example: 'Errors for {{group}} hit {{value}}',
        description:
          'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
      }),
      t.Null(),
    ]),
  ),
  displayName: t.Optional(
    t.Union([
      t.String({
        example: 'Checkout error spike',
        description:
          'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
      }),
      t.Null(),
    ]),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['checkout', 'p1'],
      description:
        'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
    }),
  ),
  message: t.Optional(
    t.Union([
      t.String({ example: 'Test Alert Message', description: 'Alert message template.' }),
      t.Null(),
    ]),
  ),
  note: t.Optional(
    t.Union([
      t.String({
        example:
          'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
        description: 'Freeform note for the alert. Supports markdown formatting.',
      }),
      t.Null(),
    ]),
  ),
  numConsecutiveWindows: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description:
          'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
      }),
      t.Null(),
    ]),
  ),
})

export const ClickStackSqlSavedFilterValueSchema = t.Object({
  type: t.Optional(t.Literal('sql', { example: 'sql', description: 'Filter type.' })),
  condition: t.String({
    example: "ServiceName IN ('hdx-oss-dev-api')",
    description:
      'SQL filter condition. For example use expressions in the form "column IN (\'value\')".',
  }),
})

export const ClickStackVariableSavedFilterValueSchema = t.Object({
  type: t.Literal('variable', { example: 'variable', description: 'Filter type.' }),
  name: t.String({
    example: 'service',
    description:
      'The variableName of the dashboard variable this selection belongs to. Only allowed for variable-enabled filters.',
  }),
  values: t.Array(t.String(), {
    example: ['hdx-oss-dev-api'],
    description: 'Selected values. Ignored when "all" is true.',
  }),
  all: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Set to true to select every available value rather than a fixed list, which only SOURCE_FILTER filters offer (and only for columns their source declares with allowAll). Send an empty "values" alongside it. Allowed values: true.',
    }),
  ),
})

export const ClickStackAdhocFilterConditionSchema = t.Object({
  key: t.String({
    example: 'ServiceName',
    description:
      'A SQL expression (column or map access) for sql filters, or a label name for promql filters.',
  }),
  operator: t.String({
    example: '=',
    description:
      "Comparison operator. =~ and !~ match a regular expression. IN takes one value per condition. LIKE and NOT LIKE apply to sql filters only; a condition its filter's sourceType can't express is not applied. Allowed values: '=', '!=', '=~', '!~', 'LIKE', 'NOT LIKE', 'IN'.",
  }),
  value: t.String({
    example: 'api',
    description: 'Value, pattern, or regular expression to compare against.',
  }),
})

export const ClickStackAdhocSavedFilterValueSchema = t.Object({
  type: t.Literal('adhoc', { example: 'adhoc', description: 'Filter type.' }),
  name: t.String({
    example: 'conditions',
    description: 'The variableName of the ADHOC filter these conditions belong to.',
  }),
  conditions: t.Array(ClickStackAdhocFilterConditionSchema, {
    description: "The filter's conditions.",
  }),
})

export const ClickStackSavedFilterValueSchema = t.Union([
  ClickStackSqlSavedFilterValueSchema,
  ClickStackVariableSavedFilterValueSchema,
  ClickStackAdhocSavedFilterValueSchema,
])

export const ClickStackTimeChartSeriesSchema = t.Object({
  type: t.Literal('time', {
    example: 'time',
    description: 'Series type discriminator. Must be "time" for time-series charts.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description: 'ID of the data source to query',
  }),
  aggFn: t.UnionEnum(
    [
      'avg',
      'count',
      'count_distinct',
      'last_value',
      'max',
      'min',
      'quantile',
      'sum',
      'any',
      'none',
    ],
    {
      example: 'count',
      description: 'Aggregation function to apply to the field or metric value',
      default: undefined,
    },
  ),
  level: t.Optional(
    t.Number({
      example: 0.95,
      description: 'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
    }),
  ),
  field: t.Optional(
    t.String({
      example: 'duration',
      description:
        'Column or expression to aggregate (required for most aggregation functions except count)',
    }),
  ),
  alias: t.Optional(
    t.String({
      example: 'Request Duration',
      description: 'Display name for the series in the chart',
    }),
  ),
  where: t.String({
    example: 'service:api',
    description: 'Filter query for the data (syntax depends on whereLanguage)',
  }),
  whereLanguage: t.UnionEnum(['sql', 'lucene'], {
    example: 'lucene',
    description: 'Query language for the where clause',
    default: undefined,
  }),
  groupBy: t.Array(t.String(), {
    example: ['host'],
    description: 'Fields to group results by (creates separate series for each group)',
  }),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  metricDataType: t.Optional(
    t.UnionEnum(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram'], {
      example: 'sum',
      description: 'Metric data type, only for metrics data sources.',
      default: undefined,
    }),
  ),
  metricName: t.Optional(
    t.String({
      example: 'http.server.duration',
      description: 'Metric name for metrics data sources',
    }),
  ),
  displayType: t.Optional(
    t.UnionEnum(['stacked_bar', 'stacked_line', 'line'], {
      example: 'line',
      description: 'Visual representation type for the time series',
      default: undefined,
    }),
  ),
})

export const ClickStackTableChartSeriesSchema = t.Object({
  type: t.Literal('table', {
    example: 'table',
    description: 'Series type discriminator. Must be "table" for table charts.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description: 'ID of the data source to query',
  }),
  aggFn: t.UnionEnum(
    [
      'avg',
      'count',
      'count_distinct',
      'last_value',
      'max',
      'min',
      'quantile',
      'sum',
      'any',
      'none',
    ],
    {
      example: 'count',
      description: 'Aggregation function to apply to the field or metric value',
      default: undefined,
    },
  ),
  level: t.Optional(
    t.Number({
      example: 0.95,
      description: 'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
    }),
  ),
  field: t.Optional(
    t.String({
      example: 'duration',
      description:
        'Column or expression to aggregate (required for most aggregation functions except count)',
    }),
  ),
  alias: t.Optional(
    t.String({ example: 'Total Count', description: 'Display name for the series' }),
  ),
  where: t.String({
    example: 'level:error',
    description: 'Filter query for the data (syntax depends on whereLanguage)',
  }),
  whereLanguage: t.UnionEnum(['sql', 'lucene'], {
    example: 'lucene',
    description: 'Query language for the where clause',
    default: undefined,
  }),
  groupBy: t.Array(t.String(), {
    example: ['errorType'],
    description: 'Fields to group results by (creates separate rows for each group)',
  }),
  sortOrder: t.Optional(
    t.UnionEnum(['desc', 'asc'], {
      example: 'desc',
      description: 'Sort order for table rows',
      default: undefined,
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  metricDataType: t.Optional(
    t.UnionEnum(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram'], {
      example: 'sum',
      description: 'Metric data type, only for metrics data sources.',
      default: undefined,
    }),
  ),
  metricName: t.Optional(
    t.String({
      example: 'http.server.duration',
      description: 'Metric name for metrics data sources',
    }),
  ),
})

export const ClickStackNumberChartSeriesSchema = t.Object({
  type: t.Literal('number', {
    example: 'number',
    description: 'Series type discriminator. Must be "number" for single-value number charts.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description: 'ID of the data source to query',
  }),
  aggFn: t.UnionEnum(
    [
      'avg',
      'count',
      'count_distinct',
      'last_value',
      'max',
      'min',
      'quantile',
      'sum',
      'any',
      'none',
    ],
    {
      example: 'count',
      description: 'Aggregation function to apply to the field or metric value',
      default: undefined,
    },
  ),
  level: t.Optional(
    t.Number({
      example: 0.95,
      description: 'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
    }),
  ),
  field: t.Optional(
    t.String({
      example: 'duration',
      description:
        'Column or expression to aggregate (required for most aggregation functions except count)',
    }),
  ),
  alias: t.Optional(
    t.String({
      example: 'Total Requests',
      description: 'Display name for the series in the chart',
    }),
  ),
  where: t.String({
    example: 'service:api',
    description: 'Filter query for the data (syntax depends on whereLanguage)',
  }),
  whereLanguage: t.UnionEnum(['sql', 'lucene'], {
    example: 'lucene',
    description: 'Query language for the where clause',
    default: undefined,
  }),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  metricDataType: t.Optional(
    t.UnionEnum(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram'], {
      example: 'sum',
      description: 'Metric data type, only for metrics data sources.',
      default: undefined,
    }),
  ),
  metricName: t.Optional(
    t.String({
      example: 'http.server.duration',
      description: 'Metric name for metrics data sources.',
    }),
  ),
})

export const ClickStackSearchChartSeriesSchema = t.Object({
  type: t.Literal('search', {
    example: 'search',
    description: 'Series type discriminator. Must be "search" for search/log viewer charts.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description: 'ID of the data source to query',
  }),
  fields: t.Array(t.String(), {
    example: ['timestamp', 'level', 'message'],
    description: 'List of field names to display in the search results table',
  }),
  where: t.String({
    example: 'level:error',
    description: 'Filter query for the data (syntax depends on whereLanguage)',
  }),
  whereLanguage: t.UnionEnum(['sql', 'lucene'], {
    example: 'lucene',
    description: 'Query language for the where clause',
    default: undefined,
  }),
})

export const ClickStackMarkdownChartSeriesSchema = t.Object({
  type: t.Literal('markdown', {
    example: 'markdown',
    description: 'Series type discriminator. Must be "markdown" for markdown text widgets.',
  }),
  content: t.String({
    example: '# Dashboard Title\n\nThis is a markdown widget.',
    description: 'Markdown content to render inside the widget.',
  }),
})

export const ClickStackDashboardChartSeriesSchema = t.Union([
  ClickStackTimeChartSeriesSchema,
  ClickStackTableChartSeriesSchema,
  ClickStackNumberChartSeriesSchema,
  ClickStackSearchChartSeriesSchema,
  ClickStackMarkdownChartSeriesSchema,
])

export const ClickStackOnClickTargetIdVariantSchema = t.Object({
  mode: t.Literal('id', {
    example: 'id',
    description: 'Target is a single dashboard or log/trace source',
  }),
  id: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description: 'ID of the target source (for search) or dashboard (for dashboard).',
  }),
})

export const ClickStackOnClickTargetTemplateVariantSchema = t.Object({
  mode: t.Literal('template', {
    example: 'template',
    description: 'Target is matched by name against the template.',
  }),
  template: t.String({
    example: '{{ServiceName}}',
    description: 'Name template rendered against the clicked row; supports `{{column}}` variables.',
  }),
})

export const ClickStackOnClickTargetSchema = t.Union([
  ClickStackOnClickTargetIdVariantSchema,
  ClickStackOnClickTargetTemplateVariantSchema,
])

export const ClickStackOnClickFilterTemplateSchema = t.Object({
  kind: t.Literal('expressionTemplate', {
    example: 'expressionTemplate',
    description: 'Filter template kind. Currently only "expressionTemplate" is supported.',
  }),
  expression: t.String({
    example: 'ServiceName',
    description: 'The column/expression to filter the destination by (e.g. "ServiceName").',
  }),
  template: t.String({
    example: '{{ServiceName}}',
    description:
      'Value template rendered against the clicked row; supports row column variables in `{{column}}` form (e.g. `{{ServiceName}}`).',
  }),
})

export const ClickStackOnClickSearchSchema = t.Object({
  type: t.Literal('search', {
    example: 'search',
    description: 'OnClick variant discriminator. Must be "search" for search link-outs.',
  }),
  target: ClickStackOnClickTargetSchema,
  whereTemplate: t.Optional(
    t.String({
      example: "ServiceName = '{{ServiceName}}'",
      description: 'Optional WHERE clause template applied to the destination search.',
    }),
  ),
  whereLanguage: t.Optional(
    t.UnionEnum(['sql', 'lucene'], {
      description: 'Language of the rendered whereTemplate.',
      default: undefined,
    }),
  ),
  filters: t.Optional(
    t.Array(ClickStackOnClickFilterTemplateSchema, {
      description: 'Optional dashboard filter templates rendered against the clicked row.',
    }),
  ),
})

export const ClickStackOnClickDashboardSchema = t.Object({
  type: t.Literal('dashboard', {
    example: 'dashboard',
    description: 'OnClick variant discriminator. Must be "dashboard" for dashboard link-outs.',
  }),
  target: ClickStackOnClickTargetSchema,
  whereTemplate: t.Optional(
    t.String({
      example: "ServiceName = '{{ServiceName}}'",
      description: 'Optional WHERE clause template applied to the destination dashboard.',
    }),
  ),
  whereLanguage: t.Optional(
    t.UnionEnum(['sql', 'lucene'], {
      description: 'Language of the rendered whereTemplate.',
      default: undefined,
    }),
  ),
  filters: t.Optional(
    t.Array(ClickStackOnClickFilterTemplateSchema, {
      description: 'Optional dashboard filter templates rendered against the clicked row.',
    }),
  ),
})

export const ClickStackOnClickExternalSchema = t.Object({
  type: t.Literal('external', {
    example: 'external',
    description: 'OnClick variant discriminator. Must be "external" for external link-outs.',
  }),
  urlTemplate: t.String({
    example: 'https://example.com/d/abc?var-service={{ServiceName}}',
    description:
      'Handlebars template rendered against the clicked row; supports `{{column}}` variables. The rendered value must be an absolute http(s) URL.',
  }),
})

export const ClickStackOnClickSchema = t.Union([
  ClickStackOnClickSearchSchema,
  ClickStackOnClickDashboardSchema,
  ClickStackOnClickExternalSchema,
])

export const ClickStackTableBuilderChartConfigSchema = t.Object({
  displayType: t.Literal('table', {
    example: 'table',
    description: 'Display type discriminator. Must be "table" for table charts.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  }),
  select: t.Array(ClickStackSelectItemSchema, {
    description:
      'One or more aggregated values to display as table columns. When asRatio is true, exactly two select items are required.',
  }),
  groupBy: t.Optional(
    t.String({
      example: 'service',
      description: 'Field expression to group results by (one row per group value).',
    }),
  ),
  having: t.Optional(
    t.String({ example: 'count > 100', description: 'Post-aggregation SQL HAVING condition.' }),
  ),
  orderBy: t.Optional(
    t.String({
      example: 'count DESC',
      description: 'SQL ORDER BY expression for sorting table rows.',
    }),
  ),
  asRatio: t.Optional(
    t.Boolean({
      example: false,
      description: 'Display select[0] / select[1] as a ratio. Requires exactly two select items.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  groupByColumnsOnLeft: t.Optional(
    t.Boolean({
      example: false,
      description:
        'When true, render Group By columns to the left of series columns in the table. Defaults to false (Group By columns on the right).',
    }),
  ),
  onClick: t.Optional(ClickStackOnClickSchema),
  formulas: t.Optional(
    t.Array(ClickStackFormulaSchema, {
      description:
        'Derived columns computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    }),
  ),
  showOperandSeries: t.Optional(
    t.Boolean({
      description:
        'Only meaningful with formulas. When false, only the formula columns are returned; the raw operand columns are hidden.',
    }),
  ),
})

export const ClickStackPieBuilderChartConfigSchema = t.Object({
  displayType: t.Literal('pie', {
    example: 'pie',
    description: 'Display type discriminator. Must be "pie" for pie charts.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  }),
  select: t.Array(ClickStackSelectItemSchema, {
    description: 'Exactly one aggregated value used to size each pie slice.',
  }),
  groupBy: t.Optional(
    t.String({
      example: 'service',
      description: 'Field expression to group results by (one slice per group value).',
    }),
  ),
  orderBy: t.Optional(
    t.String({
      example: '"Count" DESC',
      description:
        'Optional custom SQL ORDER BY expression (raw SQL). Overrides the default value-descending ordering and, when combined with "limit", controls which slices are kept.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description:
        'Maximum number of slices (SQL LIMIT). Without a custom "orderBy" the query keeps the groups with the largest aggregated values; with an "orderBy" it keeps the first slices in that order. Omit or set 0 to fetch all groups.',
    }),
  ),
})

export const ClickStackCategoricalBarBuilderChartConfigSchema = t.Object({
  displayType: t.Literal('bar', {
    example: 'bar',
    description: 'Display type discriminator. Must be "bar" for categorical bar charts.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  }),
  select: t.Array(ClickStackSelectItemSchema, {
    description: 'Exactly one aggregated value used to size each bar.',
  }),
  groupBy: t.Optional(
    t.String({
      example: 'service',
      description: 'Field expression to group results by (one bar per group value).',
    }),
  ),
  orderBy: t.Optional(
    t.String({
      example: '"Count" DESC',
      description:
        'Optional custom SQL ORDER BY expression (raw SQL). Overrides the default value-descending ordering and, when combined with "limit", controls which bars are kept.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description:
        'Maximum number of bars (SQL LIMIT). Without a custom "orderBy" the query keeps the groups with the largest aggregated values; with an "orderBy" it keeps the first bars in that order. Omit or set 0 to fetch all groups.',
    }),
  ),
})

export const ClickStackHeatmapSelectItemSchema = t.Object({
  valueExpression: t.String({
    example: 'Duration',
    description: 'SQL expression for the value being bucketed on the y-axis. Must be non-empty.',
  }),
  countExpression: t.Optional(
    t.String({
      example: 'count()',
      description:
        'SQL expression for the count contributing to each bucket. Defaults to "count()" in the editor when omitted.',
    }),
  ),
  heatmapScaleType: t.Optional(
    t.UnionEnum(['log', 'linear'], {
      example: 'log',
      description: 'Scale type used to bucket values on the y-axis.',
      default: undefined,
    }),
  ),
})

export const ClickStackHeatmapDistributionChartConfigSchema = t.Object({
  displayType: t.Literal('heatmap', {
    example: 'heatmap',
    description: 'Display type discriminator. Must be "heatmap" for heatmap tiles.',
  }),
  heatmapMode: t.Optional(
    t.Literal('distribution', {
      example: 'distribution',
      description: 'Heatmap mode. "distribution" is the default when omitted.',
    }),
  ),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  }),
  select: t.Array(ClickStackHeatmapSelectItemSchema, {
    description: 'Exactly one heatmap select item.',
  }),
  where: t.Optional(
    t.String({
      example: "ServiceName = 'api'",
      description: 'Row-level filter (syntax depends on whereLanguage).',
    }),
  ),
  whereLanguage: t.Optional(
    t.UnionEnum(['sql', 'lucene'], {
      description: 'Query language for the where clause.',
      default: undefined,
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
})

export const ClickStackHeatmapSeriesChartConfigSchema = t.Object({
  displayType: t.Literal('heatmap', {
    example: 'heatmap',
    description: 'Display type discriminator. Must be "heatmap" for heatmap tiles.',
  }),
  heatmapMode: t.Literal('series', {
    example: 'series',
    description: 'Heatmap mode. Must be "series" for series heatmaps.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  }),
  select: t.Array(ClickStackSelectItemSchema, {
    description: 'Exactly one aggregated value used to color each cell.',
  }),
  groupBy: t.Optional(
    t.String({
      example: 'ServiceName',
      description: 'Field expression to group results by (one row per group value).',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
})

export const ClickStackHeatmapPromqlChartConfigSchema = t.Object({
  configType: t.Literal('promql', {
    example: 'promql',
    description: 'Must be "promql" to use the PromQL chart config variant.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a333333',
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
  }),
  granularity: t.Optional(
    t.String({
      example: '5 minute',
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  displayType: t.Literal('heatmap', { example: 'heatmap', description: 'Display as a heatmap.' }),
  expressions: t.Array(ClickStackPromqlRangeExpressionSchema, {
    description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
  }),
  heatmapMode: t.Optional(
    t.UnionEnum(['distribution', 'series', 'histogram'], {
      example: 'histogram',
      description:
        '"distribution" buckets the values of all series over time, "series" draws one row per series, and "histogram" draws one row per Prometheus histogram bucket (series need an "le" label). Defaults to "distribution" when omitted.',
      default: undefined,
    }),
  ),
  heatmapScaleType: t.Optional(
    t.UnionEnum(['log', 'linear'], {
      example: 'log',
      description: 'Y-axis scale of a distribution heatmap.',
      default: undefined,
    }),
  ),
  legendTemplate: t.Optional(
    t.String({
      example: '{{job}}',
      description:
        "Template for row names of a series heatmap, using the series' Prometheus labels in double braces.",
    }),
  ),
})

export const ClickStackHeatmapChartConfigSchema = t.Union([
  ClickStackHeatmapDistributionChartConfigSchema,
  ClickStackHeatmapSeriesChartConfigSchema,
  ClickStackHeatmapPromqlChartConfigSchema,
])

export const ClickStackSearchChartConfigSchema = t.Object({
  displayType: t.Literal('search', {
    example: 'search',
    description: 'Display type discriminator. Must be "search" for search/log viewer tiles.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  }),
  select: t.String({
    example: 'timestamp, level, message',
    description: 'Comma-separated list of expressions to display.',
  }),
  where: t.Optional(
    t.String({
      example: 'level:error',
      description: 'Filter condition for the search (syntax depends on whereLanguage).',
    }),
  ),
  whereLanguage: t.UnionEnum(['sql', 'lucene'], {
    description: 'Query language for the where clause.',
    default: undefined,
  }),
})

export const ClickStackEventPatternsChartConfigSchema = t.Object({
  displayType: t.Literal('event_patterns', {
    example: 'event_patterns',
    description: 'Display type discriminator. Must be "event_patterns" for pattern mining tiles.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'ID of the data source to mine patterns from, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
  }),
  select: t.Optional(
    t.String({
      example: 'Body',
      description:
        'Column or expression to mine patterns from. Leave empty to use the source default (Body for logs, SpanName for traces).',
    }),
  ),
  where: t.Optional(
    t.String({
      example: 'level:error',
      description:
        'Filter condition for the pattern mining query (syntax depends on whereLanguage).',
    }),
  ),
  whereLanguage: t.Optional(
    t.UnionEnum(['sql', 'lucene'], {
      description: 'Query language for the where clause.',
      default: undefined,
    }),
  ),
})

export const ClickStackMarkdownChartConfigSchema = t.Object({
  displayType: t.Literal('markdown', {
    example: 'markdown',
    description: 'Display type discriminator. Must be "markdown" for markdown text tiles.',
  }),
  markdown: t.Optional(
    t.String({
      example: '# Dashboard Title\n\nThis is a markdown widget.',
      description: 'Markdown content to render inside the tile.',
    }),
  ),
})

export const ClickStackTableRawSqlChartConfigSchema = t.Object({
  configType: t.Literal('sql', {
    example: 'sql',
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
  }),
  connectionId: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  }),
  sqlTemplate: t.String({
    example: 'SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR',
    description: 'SQL query template to execute. Supports HyperDX template variables.',
  }),
  sourceId: t.Optional(
    t.String({
      example: '65f5e4a3b9e77c001a567890',
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  displayType: t.Literal('table', { example: 'table', description: 'Display as a table chart.' }),
  onClick: t.Optional(ClickStackOnClickSchema),
})

export const ClickStackPieRawSqlChartConfigSchema = t.Object({
  configType: t.Literal('sql', {
    example: 'sql',
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
  }),
  connectionId: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  }),
  sqlTemplate: t.String({
    example: 'SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR',
    description: 'SQL query template to execute. Supports HyperDX template variables.',
  }),
  sourceId: t.Optional(
    t.String({
      example: '65f5e4a3b9e77c001a567890',
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  displayType: t.Literal('pie', { example: 'pie', description: 'Display as a pie chart.' }),
})

export const ClickStackCategoricalBarRawSqlChartConfigSchema = t.Object({
  configType: t.Literal('sql', {
    example: 'sql',
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
  }),
  connectionId: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
  }),
  sqlTemplate: t.String({
    example: 'SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR',
    description: 'SQL query template to execute. Supports HyperDX template variables.',
  }),
  sourceId: t.Optional(
    t.String({
      example: '65f5e4a3b9e77c001a567890',
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  displayType: t.Literal('bar', {
    example: 'bar',
    description: 'Display as a categorical bar chart.',
  }),
})

export const ClickStackTablePromqlChartConfigSchema = t.Object({
  configType: t.Literal('promql', {
    example: 'promql',
    description: 'Must be "promql" to use the PromQL chart config variant.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a333333',
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
  }),
  granularity: t.Optional(
    t.String({
      example: '5 minute',
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  displayType: t.Literal('table', { example: 'table', description: 'Display as a table chart.' }),
  expressions: t.Array(ClickStackPromqlInstantExpressionSchema, {
    description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
  }),
})

export const ClickStackPiePromqlChartConfigSchema = t.Object({
  configType: t.Literal('promql', {
    example: 'promql',
    description: 'Must be "promql" to use the PromQL chart config variant.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a333333',
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
  }),
  granularity: t.Optional(
    t.String({
      example: '5 minute',
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  displayType: t.Literal('pie', { example: 'pie', description: 'Display as a pie chart.' }),
  expressions: t.Array(ClickStackPromqlReducibleExpressionSchema, {
    description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
  }),
  legendTemplate: t.Optional(
    t.String({
      example: '{{job}}',
      description:
        "Template for slice names, using the series' Prometheus labels in double braces.",
    }),
  ),
  limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description:
        'Maximum number of slices (top-N by value), at most 500. Omit or set 0 to show up to 500.',
    }),
  ),
})

export const ClickStackCategoricalBarPromqlChartConfigSchema = t.Object({
  configType: t.Literal('promql', {
    example: 'promql',
    description: 'Must be "promql" to use the PromQL chart config variant.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a333333',
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
  }),
  granularity: t.Optional(
    t.String({
      example: '5 minute',
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
    }),
  ),
  numberFormat: t.Optional(ClickStackNumberFormatSchema),
  displayType: t.Literal('bar', {
    example: 'bar',
    description: 'Display as a categorical bar chart.',
  }),
  expressions: t.Array(ClickStackPromqlReducibleExpressionSchema, {
    description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
  }),
  legendTemplate: t.Optional(
    t.String({
      example: '{{job}}',
      description: "Template for bar names, using the series' Prometheus labels in double braces.",
    }),
  ),
  limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description:
        'Maximum number of bars (top-N by value), at most 500. Omit or set 0 to show up to 500.',
    }),
  ),
})

export const ClickStackTableChartConfigSchema = t.Union([
  ClickStackTableBuilderChartConfigSchema,
  ClickStackTableRawSqlChartConfigSchema,
  ClickStackTablePromqlChartConfigSchema,
])

export const ClickStackPieChartConfigSchema = t.Union([
  ClickStackPieBuilderChartConfigSchema,
  ClickStackPieRawSqlChartConfigSchema,
  ClickStackPiePromqlChartConfigSchema,
])

export const ClickStackCategoricalBarChartConfigSchema = t.Union([
  ClickStackCategoricalBarBuilderChartConfigSchema,
  ClickStackCategoricalBarRawSqlChartConfigSchema,
  ClickStackCategoricalBarPromqlChartConfigSchema,
])

export const ClickStackTileConfigSchema = t.Union([
  ClickStackLineChartConfigSchema,
  ClickStackBarChartConfigSchema,
  ClickStackStackedLineChartConfigSchema,
  ClickStackTableChartConfigSchema,
  ClickStackNumberChartConfigSchema,
  ClickStackPieChartConfigSchema,
  ClickStackCategoricalBarChartConfigSchema,
  ClickStackHeatmapChartConfigSchema,
  ClickStackSearchChartConfigSchema,
  ClickStackEventPatternsChartConfigSchema,
  ClickStackMarkdownChartConfigSchema,
])

export const ClickStackDashboardContainerTabSchema = t.Object({
  id: t.String({
    example: 'errors',
    description: 'Unique identifier for the tab within its container.',
  }),
  title: t.String({ example: 'Errors', description: 'Display title for the tab.' }),
})

export const ClickStackDashboardContainerSchema = t.Object({
  id: t.String({
    example: 'service-health',
    description: 'Unique identifier for the container within the dashboard.',
  }),
  title: t.String({ example: 'Service Health', description: 'Display title for the container.' }),
  collapsed: t.Boolean({
    example: false,
    description: 'Persisted default collapse state. Per-viewer state lives in the URL.',
  }),
  collapsible: t.Optional(
    t.Boolean({ example: true, description: 'Whether the user can collapse the group.' }),
  ),
  bordered: t.Optional(
    t.Boolean({ example: true, description: 'Whether to show a visual border around the group.' }),
  ),
  tabs: t.Optional(
    t.Array(ClickStackDashboardContainerTabSchema, {
      description:
        'Optional tabs. 2+ entries renders a tab bar; 0-1 entries renders a plain group header. Tiles join a tab via tabId.',
    }),
  ),
})

export const ClickStackTileOutputSchema = t.Object({
  name: t.String({ example: 'Error Rate', description: 'Display name for the tile' }),
  x: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Horizontal position in the grid (0-based)',
  }),
  y: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Vertical position in the grid (0-based)',
  }),
  w: t.Integer({ maximum: 9007199254740991, example: 6, description: 'Width in grid units' }),
  h: t.Integer({ maximum: 9007199254740991, example: 3, description: 'Height in grid units' }),
  config: t.Optional(ClickStackTileConfigSchema),
  containerId: t.Optional(
    t.String({
      example: 'service-health',
      description:
        'References a DashboardContainer by id. Tiles without containerId render in the default ungrouped area.',
    }),
  ),
  tabId: t.Optional(
    t.String({
      example: 'errors',
      description:
        "References a tab inside the tile's container by id. Requires containerId to be set, and the container to declare a matching tab.",
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'Share of API requests that returned a 5xx response.',
      description: 'Short explanation of the tile, shown as a tooltip next to its name.',
    }),
  ),
  id: t.String({
    example: '65f5e4a3b9e77c001a901234',
    description: 'Unique tile ID assigned by the server.',
  }),
})

export const ClickStackTileInputSchema = t.Object({
  name: t.String({ example: 'Error Rate', description: 'Display name for the tile' }),
  x: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Horizontal position in the grid (0-based)',
  }),
  y: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Vertical position in the grid (0-based)',
  }),
  w: t.Integer({ maximum: 9007199254740991, example: 6, description: 'Width in grid units' }),
  h: t.Integer({ maximum: 9007199254740991, example: 3, description: 'Height in grid units' }),
  config: t.Optional(ClickStackTileConfigSchema),
  containerId: t.Optional(
    t.String({
      example: 'service-health',
      description:
        'References a DashboardContainer by id. Tiles without containerId render in the default ungrouped area.',
    }),
  ),
  tabId: t.Optional(
    t.String({
      example: 'errors',
      description:
        "References a tab inside the tile's container by id. Requires containerId to be set, and the container to declare a matching tab.",
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'Share of API requests that returned a 5xx response.',
      description: 'Short explanation of the tile, shown as a tooltip next to its name.',
    }),
  ),
  id: t.Optional(
    t.String({
      example: '65f5e4a3b9e77c001a901234',
      description: 'Optional tile ID. Omit to generate a new ID.',
    }),
  ),
  asRatio: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Display two series as a ratio (series[0] / series[1]). Only applicable when providing "series". Deprecated in favor of "config.asRatio".',
      deprecated: true,
    }),
  ),
  series: t.Optional(
    t.Array(ClickStackDashboardChartSeriesSchema, {
      description:
        'Data series to display in this tile (all must be the same type). Deprecated; use "config" instead.',
      deprecated: true,
    }),
  ),
})

export const ClickStackQueryExpressionFilterInputSchema = t.Object({
  type: t.Literal('QUERY_EXPRESSION', {
    example: 'QUERY_EXPRESSION',
    description: 'Filter type discriminator. Must be "QUERY_EXPRESSION".',
  }),
  name: t.String({
    example: 'Environment',
    description: 'Display name for the dashboard filter key',
  }),
  expression: t.String({
    example: 'environment',
    description:
      'SQL expression used when querying values for this filter, and when applying this dashboard filter to tiles.',
  }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'Source ID this dashboard filter key applies to, or `$name` of a DATA_SOURCE filter on the dashboard',
  }),
  sourceMetricType: t.Optional(
    t.UnionEnum(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram'], {
      example: 'gauge',
      description: 'Metric type when source is metrics',
      default: undefined,
    }),
  ),
  where: t.Optional(
    t.String({
      example: 'ServiceName:api',
      description: 'Optional WHERE condition to scope which rows this filter key reads values from',
    }),
  ),
  whereLanguage: t.Optional(
    t.UnionEnum(['sql', 'lucene'], {
      example: 'lucene',
      description: 'Language of the where condition',
      default: undefined,
    }),
  ),
  appliesToSourceIds: t.Optional(
    t.Array(t.String(), {
      example: ['65f5e4a3b9e77c001a111111'],
      description:
        'Optional list of source IDs this filter applies to. Omit or provide an empty array to apply the filter to ALL tiles regardless of source. A non-empty array restricts the filter to only tiles whose source ID is in the list; tiles using other sources are not affected by the selected filter value(s). Scopes the broadcast condition only, so a non-empty array is rejected when isBroadcastEnabled is false, and is omitted from responses for such a filter.',
    }),
  ),
  isBroadcastEnabled: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether the selected value is applied as a filter condition on every builder tile this filter applies to (see appliesToSourceIds), and every raw sql tile using the $__filters macro. Omitting the field means enabled.',
    }),
  ),
  isVariableEnabled: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether the selected value is exposed to tile queries as a dashboard variable named by variableName. Tiles may reference it as `$variableName` or using the (preferred) `$__filter($<variableName>)` and `$__conditionalAll(<condition>, $<variableName>)` macros.',
    }),
  ),
  variableName: t.Optional(
    t.String({
      example: 'environment',
      description:
        "Token tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed, so a variable-enabled filter whose name derives nothing usable must send this field explicitly. Variable names must be unique across a dashboard's variable-enabled filters. Names the variable only, so the field is rejected when isVariableEnabled is not true, and is omitted from responses for such a filter.",
    }),
  ),
  minSelections: t.Optional(
    t.UnionEnum([0, 1], {
      example: 1,
      description:
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      default: undefined,
    }),
  ),
  isGlobalRequirement: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
    }),
  ),
  maxSelections: t.Optional(
    t.Literal(1, {
      example: 1,
      description:
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
    }),
  ),
})

export const ClickStackStaticListFilterInputSchema = t.Object({
  type: t.Literal('STATIC_LIST', {
    example: 'STATIC_LIST',
    description: 'Discriminator. Must be "STATIC_LIST".',
  }),
  name: t.String({
    example: 'Environment',
    description: 'Display name for the dashboard filter key',
  }),
  options: t.Array(t.String(), {
    example: ['prod', 'staging', 'dev'],
    description:
      "The values this filter's dropdown offers. Must be non-empty and free of duplicates.",
  }),
  isBroadcastEnabled: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Must be false — there is no expression to broadcast. Omit it and it is false. Allowed values: false.',
    }),
  ),
  isVariableEnabled: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`, or with the `$__filter(<expression>, $<variableName>)` and `$__conditionalAll(<condition>, $<variableName>)` macros. The one-argument `$__filter($<variableName>)` form renders the filter's own expression, which this kind of filter does not have, so it reports that the expression must be passed explicitly. Allowed values: true.",
    }),
  ),
  variableName: t.Optional(
    t.String({
      example: 'environment',
      description:
        "Token tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed, so a variable-enabled filter whose name derives nothing usable must send this field explicitly. Variable names must be unique across a dashboard's variable-enabled filters. Names the variable only, so the field is rejected when isVariableEnabled is not true, and is omitted from responses for such a filter.",
    }),
  ),
  minSelections: t.Optional(
    t.UnionEnum([0, 1], {
      example: 1,
      description:
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      default: undefined,
    }),
  ),
  isGlobalRequirement: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
    }),
  ),
  maxSelections: t.Optional(
    t.Literal(1, {
      example: 1,
      description:
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
    }),
  ),
})

export const ClickStackPrometheusLabelFilterInputSchema = t.Object({
  type: t.Literal('PROMETHEUS_LABEL', {
    example: 'PROMETHEUS_LABEL',
    description: 'Discriminator. Must be "PROMETHEUS_LABEL".',
  }),
  name: t.String({ example: 'Pod', description: 'Display name for the dashboard filter' }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a123456',
    description: 'Id of the PromQL source the label values are read from.',
  }),
  label: t.String({
    example: 'pod',
    description: 'Label whose values populate the dropdown. Use "__name__" to list metric names.',
  }),
  match: t.Optional(
    t.String({
      example: 'up{job="api"}',
      description:
        'Optional Prometheus series selector narrowing which series the label values are read from.',
    }),
  ),
  isBroadcastEnabled: t.Optional(
    t.Boolean({ example: false, description: 'Must be false or omitted. Allowed values: false.' }),
  ),
  isVariableEnabled: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
    }),
  ),
  variableName: t.Optional(
    t.String({
      example: 'pod',
      description:
        "Token that tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Variable names must be unique across a dashboard's variable-enabled filters.",
    }),
  ),
  minSelections: t.Optional(
    t.UnionEnum([0, 1], {
      example: 1,
      description:
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      default: undefined,
    }),
  ),
  isGlobalRequirement: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
    }),
  ),
  maxSelections: t.Optional(
    t.Literal(1, {
      example: 1,
      description:
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
    }),
  ),
})

export const ClickStackSourceFilterInputSchema = t.Object({
  type: t.Literal('SOURCE_FILTER', {
    example: 'SOURCE_FILTER',
    description: 'Discriminator. Must be "SOURCE_FILTER".',
  }),
  name: t.String({ example: 'Cluster', description: 'Display name for the dashboard filter' }),
  sourceId: t.String({
    example: '65f5e4a3b9e77c001a111111',
    description:
      'Id of the source whose filterSettings declares this column. Read filterSettings from GET /api/v2/sources to see which columns a source declares.',
  }),
  expression: t.String({
    example: 'cluster',
    description:
      "Column this filter selects values for. Must match one of the source's filterSettings.columns[].name values, and is the expression the selection is broadcast on.",
  }),
  appliesToSourceIds: t.Optional(
    t.Array(t.String(), {
      example: ['65f5e4a3b9e77c001a111111'],
      description:
        'Optional list of source IDs this filter broadcasts to. Omit or provide an empty array to apply the selection to ALL tiles regardless of source; a non-empty array restricts it to tiles whose source ID is in the list.',
    }),
  ),
  isBroadcastEnabled: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Must be true if provided, and is true when omitted — a source filter should always broadcast to at least its own source. Allowed values: true.',
    }),
  ),
  isVariableEnabled: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
    }),
  ),
  variableName: t.String({
    example: 'cluster',
    description:
      "Token that tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Variable names must be unique across a dashboard's variable-enabled filters.",
  }),
  minSelections: t.Optional(
    t.UnionEnum([0, 1], {
      example: 1,
      description:
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      default: undefined,
    }),
  ),
  isGlobalRequirement: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
    }),
  ),
  maxSelections: t.Optional(
    t.Literal(1, {
      example: 1,
      description:
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
    }),
  ),
})

export const ClickStackDataSourceFilterInputSchema = t.Object({
  type: t.Literal('DATA_SOURCE', {
    example: 'DATA_SOURCE',
    description: 'Filter type discriminator. Must be "DATA_SOURCE".',
  }),
  name: t.String({
    example: 'Logs source',
    description: "Display name of the variable's dropdown",
  }),
  variableName: t.Optional(
    t.String({
      example: 'logs',
      description: 'Token tiles and filters reference the selected source by, as `$variableName`.',
    }),
  ),
  isGlobalRequirement: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Blocks every tile on the dashboard until a value is selected. False (the default) blocks only the tiles that reference the variable.',
    }),
  ),
  minSelections: t.Optional(
    t.Literal(1, {
      example: 1,
      description: 'Must be 1 if provided. The variable always requires a selection.',
    }),
  ),
  maxSelections: t.Optional(
    t.Literal(1, {
      example: 1,
      description: 'Must be 1 if provided. The variable is always single-select.',
    }),
  ),
  isBroadcastEnabled: t.Optional(
    t.Boolean({ example: false, description: 'Must be false or omitted. Allowed values: false.' }),
  ),
  isVariableEnabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'Must be true if provided, and is true when omitted. Allowed values: true.',
    }),
  ),
  allowedSourceKinds: t.Array(t.String(), {
    example: ['log'],
    description:
      'Kinds of sources offered. A field can reference the variable if it accepts at least one listed kind. A tile whose selected source is a kind it cannot use shows an error instead of running.',
  }),
  connectionId: t.Optional(
    t.String({
      example: '$conn',
      description:
        'Optional connection the offered sources are limited to: a connection ID, or `$name` of a CONNECTION filter on the dashboard.',
    }),
  ),
})

export const ClickStackConnectionFilterInputSchema = t.Object({
  type: t.Literal('CONNECTION', {
    example: 'CONNECTION',
    description: 'Filter type discriminator. Must be "CONNECTION".',
  }),
  name: t.String({ example: 'Connection', description: "Display name of the variable's dropdown" }),
  variableName: t.Optional(
    t.String({
      example: 'conn',
      description: 'Token raw SQL tiles reference the selected connection by, as `$variableName`.',
    }),
  ),
  isGlobalRequirement: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Blocks every tile on the dashboard until a value is selected. False (the default) blocks only the tiles that reference the variable.',
    }),
  ),
  minSelections: t.Optional(
    t.Literal(1, {
      example: 1,
      description: 'Must be 1 if provided. The variable always requires a selection.',
    }),
  ),
  maxSelections: t.Optional(
    t.Literal(1, {
      example: 1,
      description: 'Must be 1 if provided. The variable is always single-select.',
    }),
  ),
  isBroadcastEnabled: t.Optional(
    t.Boolean({ example: false, description: 'Must be false or omitted. Allowed values: false.' }),
  ),
  isVariableEnabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'Must be true if provided, and is true when omitted. Allowed values: true.',
    }),
  ),
})

export const ClickStackSqlQueryFilterInputSchema = t.Object({
  type: t.Literal('SQL_QUERY', {
    example: 'SQL_QUERY',
    description: 'Discriminator. Must be "SQL_QUERY".',
  }),
  name: t.String({ example: 'Environment', description: 'Display name for the dashboard filter' }),
  connectionId: t.String({
    example: '65f5e4a3b9e77c001a567890',
    description:
      'ClickHouse connection the query runs on: a connection ID, or `$name` of a CONNECTION filter on the dashboard.',
  }),
  sourceId: t.Optional(
    t.String({
      example: '65f5e4a3b9e77c001a345678',
      description:
        'Optional Log, Trace, Session, or Metric source on the same connection, or `$name` of a DATA_SOURCE filter on this dashboard. Lets `sqlTemplate` use `$__sourceTable` and `$__filters`.',
    }),
  ),
  sqlTemplate: t.String({
    example: 'SELECT DISTINCT env FROM default.envs ORDER BY env',
    description:
      "Query whose first column populates the dropdown. May use the time macros and other filters' variables. `$__sourceTable` and `$__filters` need a `sourceId`; `$__filters` expands to the dashboard's broadcast filter selections for that source.",
  }),
  isBroadcastEnabled: t.Optional(
    t.Boolean({ example: false, description: 'Must be false or omitted. Allowed values: false.' }),
  ),
  isVariableEnabled: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
    }),
  ),
  variableName: t.Optional(
    t.String({
      example: 'env',
      description:
        "Token that tiles reference this filter's selected value by, as `$variableName`. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Must be unique across a dashboard's variable-enabled filters.",
    }),
  ),
  minSelections: t.Optional(
    t.UnionEnum([0, 1], {
      example: 1,
      description: 'Set to 1 to make the filter required.',
      default: undefined,
    }),
  ),
  isGlobalRequirement: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Widens a required filter's block to every tile on the dashboard. Ignored unless minSelections is 1.",
    }),
  ),
  maxSelections: t.Optional(
    t.Literal(1, { example: 1, description: 'Set to 1 to make the filter single-select.' }),
  ),
})

export const ClickStackAdhocFilterInputSchema = t.Object({
  type: t.Literal('ADHOC', { example: 'ADHOC', description: 'Discriminator. Must be "ADHOC".' }),
  name: t.String({ example: 'Conditions', description: 'Display name for the dashboard filter' }),
  sourceType: t.String({
    example: 'sql',
    description:
      "The kind of sources the filter reads keys from and applies to: Log, Trace, or Session sources for sql, PromQL sources for promql. Allowed values: 'sql', 'promql'.",
  }),
  sources: t.Array(t.String(), {
    example: ['65f5e4a3b9e77c001a111111'],
    description:
      'IDs of the sources whose keys and values the filter suggests, all of sourceType, or `$name` of data source variables.',
  }),
  where: t.Optional(
    t.String({
      example: 'ServiceName:api',
      description:
        "Optional condition narrowing the rows keys and values are suggested from. Never applied to tiles. May reference the dashboard's variables. sql filters only: rejected when sourceType is promql.",
    }),
  ),
  whereLanguage: t.Optional(
    t.String({
      example: 'lucene',
      description:
        "Language of the where condition. Rejected when sourceType is promql. Allowed values: 'sql', 'lucene'.",
    }),
  ),
  appliesToSourceIds: t.Optional(
    t.Array(t.String(), {
      example: ['65f5e4a3b9e77c001a111111'],
      description:
        "IDs of the sources whose tiles the conditions apply to, all of sourceType, or `$name` of data source variables. Omit or send an empty array to apply to the tiles of the filter's sources.",
    }),
  ),
  isBroadcastEnabled: t.Optional(
    t.Boolean({ example: true, description: 'Must be true or omitted. Allowed values: true.' }),
  ),
  isVariableEnabled: t.Optional(
    t.Boolean({ example: true, description: 'Must be true or omitted. Allowed values: true.' }),
  ),
  variableName: t.Optional(
    t.String({
      example: 'conditions',
      description:
        "Unique name the filter's conditions are saved under, in savedFilterValues and the dashboard URL. Tiles can't reference it as a variable. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Must be unique across a dashboard's variable-enabled filters.",
    }),
  ),
})

export const ClickStackFilterInputSchema = t.Union([
  ClickStackQueryExpressionFilterInputSchema,
  ClickStackStaticListFilterInputSchema,
  ClickStackPrometheusLabelFilterInputSchema,
  ClickStackSourceFilterInputSchema,
  ClickStackDataSourceFilterInputSchema,
  ClickStackConnectionFilterInputSchema,
  ClickStackSqlQueryFilterInputSchema,
  ClickStackAdhocFilterInputSchema,
])

export const ClickStackQueryExpressionFilterSchema = t.Intersect([
  ClickStackQueryExpressionFilterInputSchema,
  t.Object({ id: t.String({ description: 'Unique dashboard filter key ID' }) }),
])

export const ClickStackStaticListFilterSchema = t.Intersect([
  ClickStackStaticListFilterInputSchema,
  t.Object({ id: t.String({ description: 'Unique dashboard filter key ID' }) }),
])

export const ClickStackPrometheusLabelFilterSchema = t.Intersect([
  ClickStackPrometheusLabelFilterInputSchema,
  t.Object({ id: t.String({ description: 'Unique dashboard filter key ID' }) }),
])

export const ClickStackSourceFilterSchema = t.Intersect([
  ClickStackSourceFilterInputSchema,
  t.Object({ id: t.String({ description: 'Unique dashboard filter key ID' }) }),
])

export const ClickStackDataSourceFilterSchema = t.Intersect([
  ClickStackDataSourceFilterInputSchema,
  t.Object({ id: t.String({ description: 'Unique dashboard filter key ID' }) }),
])

export const ClickStackConnectionFilterSchema = t.Intersect([
  ClickStackConnectionFilterInputSchema,
  t.Object({ id: t.String({ description: 'Unique dashboard filter key ID' }) }),
])

export const ClickStackSqlQueryFilterSchema = t.Intersect([
  ClickStackSqlQueryFilterInputSchema,
  t.Object({ id: t.String({ description: 'Unique dashboard filter key ID' }) }),
])

export const ClickStackAdhocFilterSchema = t.Intersect([
  ClickStackAdhocFilterInputSchema,
  t.Object({ id: t.String({ description: 'Unique dashboard filter key ID' }) }),
])

export const ClickStackFilterSchema = t.Union([
  ClickStackQueryExpressionFilterSchema,
  ClickStackStaticListFilterSchema,
  ClickStackPrometheusLabelFilterSchema,
  ClickStackSourceFilterSchema,
  ClickStackDataSourceFilterSchema,
  ClickStackConnectionFilterSchema,
  ClickStackSqlQueryFilterSchema,
  ClickStackAdhocFilterSchema,
])

export const ClickStackCreateDashboardRequestSchema = t.Object({
  name: t.String({ example: 'New Dashboard', description: 'Dashboard name.' }),
  tiles: t.Array(ClickStackTileInputSchema, {
    description: 'List of tiles/charts to include in the dashboard.',
  }),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['development'],
      description: 'Tags for organizing and filtering dashboards.',
    }),
  ),
  filters: t.Optional(
    t.Array(ClickStackFilterInputSchema, {
      description:
        'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
    }),
  ),
  savedQuery: t.Optional(
    t.Union([
      t.String({
        example: "service.name = 'api'",
        description: 'Optional default dashboard query to persist on the dashboard.',
      }),
      t.Null(),
    ]),
  ),
  savedQueryLanguage: t.Optional(
    t.Union([
      t.UnionEnum(['sql', 'lucene'], {
        example: 'sql',
        description: 'Query language used by savedQuery.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  savedFilterValues: t.Optional(
    t.Array(ClickStackSavedFilterValueSchema, {
      description: 'Optional default dashboard filter values to persist on the dashboard.',
    }),
  ),
  containers: t.Optional(
    t.Array(ClickStackDashboardContainerSchema, {
      description:
        'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
    }),
  ),
})

export const ClickStackValidateDashboardErrorSchema = t.Object({
  path: t.String({
    example: 'tiles.0.config',
    description: 'Dot-separated field path, or empty string for top-level errors.',
  }),
  message: t.String({ example: 'Required', description: 'Human-readable error description.' }),
})

export const ClickStackValidateDashboardResponseNormalizedSchema = t.Object({})

export const ClickStackValidateDashboardResponseSchema = t.Object({
  valid: t.Boolean({ description: 'True when the body passes all validation rules.' }),
  errors: t.Array(ClickStackValidateDashboardErrorSchema, {
    description: 'Validation errors. Empty when valid is true.',
  }),
  normalized: t.Union([ClickStackValidateDashboardResponseNormalizedSchema, t.Null()]),
})

export const ClickStackUpdateDashboardRequestSchema = t.Object({
  name: t.String({ example: 'Updated Dashboard Name', description: 'Dashboard name.' }),
  tiles: t.Array(ClickStackTileInputSchema, {
    description:
      'Full list of tiles for the dashboard. Existing tiles are matched by ID; tiles with an ID that does not match an existing tile will be assigned a new generated ID.',
  }),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['production', 'updated'],
      description: 'Tags for organizing and filtering dashboards.',
    }),
  ),
  filters: t.Optional(
    t.Array(ClickStackFilterSchema, {
      description:
        'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
    }),
  ),
  savedQuery: t.Optional(
    t.Union([
      t.String({
        example: "service.name = 'api'",
        description: 'Optional default dashboard query to persist on the dashboard.',
      }),
      t.Null(),
    ]),
  ),
  savedQueryLanguage: t.Optional(
    t.Union([
      t.UnionEnum(['sql', 'lucene'], {
        example: 'sql',
        description: 'Query language used by savedQuery.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  savedFilterValues: t.Optional(
    t.Array(ClickStackSavedFilterValueSchema, {
      description: 'Optional default dashboard filter values to persist on the dashboard.',
    }),
  ),
  containers: t.Optional(
    t.Array(ClickStackDashboardContainerSchema, {
      description:
        'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
    }),
  ),
})

export const ClickStackDashboardResponseSchema = t.Object({
  id: t.Optional(t.String({ example: '65f5e4a3b9e77c001a567890', description: 'Dashboard ID' })),
  name: t.Optional(t.String({ example: 'Service Overview', description: 'Dashboard name' })),
  tiles: t.Optional(
    t.Array(ClickStackTileOutputSchema, { description: 'List of tiles/charts in the dashboard' }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['production', 'monitoring'],
      description: 'Tags for organizing and filtering dashboards',
    }),
  ),
  filters: t.Optional(
    t.Array(ClickStackFilterSchema, {
      description:
        'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
    }),
  ),
  savedQuery: t.Optional(
    t.Union([
      t.String({
        example: "service.name = 'api'",
        description: 'Optional default dashboard query restored when loading the dashboard.',
      }),
      t.Null(),
    ]),
  ),
  savedQueryLanguage: t.Optional(
    t.Union([
      t.UnionEnum(['sql', 'lucene'], {
        example: 'sql',
        description: 'Query language used by savedQuery.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  savedFilterValues: t.Optional(
    t.Array(ClickStackSavedFilterValueSchema, {
      description: 'Optional default dashboard filter values restored when loading the dashboard.',
    }),
  ),
  containers: t.Optional(
    t.Array(ClickStackDashboardContainerSchema, {
      description:
        'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
    }),
  ),
})

export const ClickStackMongoDBCASLPermissionConditionsSchema = t.Record(
  t.String(),
  t.Union([t.String(), t.Object({ $regex: t.String(), $options: t.Optional(t.String()) })]),
)

export const ClickStackMongoDBCASLPermissionSchema = t.Object({
  action: t.UnionEnum(['create', 'read', 'update', 'delete', 'manage'], {
    example: 'read',
    description: 'The action this permission grants or denies.',
    default: undefined,
  }),
  subject: t.UnionEnum(
    [
      'Alert',
      'Connection',
      'Dashboard',
      'SavedSearch',
      'Source',
      'Team',
      'User',
      'Webhook',
      'Role',
      'Notebook',
      'SchemaMigration',
      'App',
      'all',
    ],
    {
      example: 'Dashboard',
      description: 'The resource the action applies to.',
      default: undefined,
    },
  ),
  fields: t.Optional(
    t.Array(t.String(), {
      description: 'Optional CASL field restriction limiting the rule to specific fields.',
    }),
  ),
  inverted: t.Optional(
    t.Boolean({
      example: false,
      description: 'When true, the rule denies rather than grants the action.',
    }),
  ),
  integration: t.Literal('mongodb', {
    example: 'mongodb',
    description: 'Scopes the permission to the application (MongoDB) data plane.',
  }),
  conditions: t.Optional(ClickStackMongoDBCASLPermissionConditionsSchema),
})

export const ClickStackClickHouseCASLPermissionConditionsFromSchema = t.Object({
  databaseName: t.String({ example: 'default', description: '' }),
  tableName: t.String({ example: 'otel_logs', description: '' }),
})

export const ClickStackClickHouseCASLPermissionConditionsSchema = t.Object({
  connection: t.String({
    example: '507f1f77bcf86cd799439011',
    description: 'ID of the connection the row policy applies to.',
  }),
  from: ClickStackClickHouseCASLPermissionConditionsFromSchema,
  where: t.String({
    example: "ServiceName = 'checkout'",
    description: 'The row-policy predicate, expressed in `whereLanguage`.',
  }),
  whereLanguage: t.UnionEnum(['sql', 'lucene'], {
    example: 'sql',
    description: '',
    default: undefined,
  }),
})

export const ClickStackClickHouseCASLPermissionSchema = t.Object({
  action: t.UnionEnum(['create', 'read', 'update', 'delete', 'manage'], {
    example: 'read',
    description: 'The action this permission grants or denies.',
    default: undefined,
  }),
  subject: t.UnionEnum(
    [
      'Alert',
      'Connection',
      'Dashboard',
      'SavedSearch',
      'Source',
      'Team',
      'User',
      'Webhook',
      'Role',
      'Notebook',
      'SchemaMigration',
      'App',
      'all',
    ],
    {
      example: 'Dashboard',
      description: 'The resource the action applies to.',
      default: undefined,
    },
  ),
  fields: t.Optional(
    t.Array(t.String(), {
      description: 'Optional CASL field restriction limiting the rule to specific fields.',
    }),
  ),
  inverted: t.Optional(
    t.Boolean({
      example: false,
      description: 'When true, the rule denies rather than grants the action.',
    }),
  ),
  integration: t.Literal('clickhouse', {
    example: 'clickhouse',
    description: 'Scopes the permission to the ClickHouse data plane (row-level access).',
  }),
  conditions: t.Optional(ClickStackClickHouseCASLPermissionConditionsSchema),
})

export const ClickStackCASLPermissionSchema = t.Union([
  ClickStackMongoDBCASLPermissionSchema,
  ClickStackClickHouseCASLPermissionSchema,
])

export const ClickStackRoleSchema = t.Object({
  id: t.String({ example: '507f1f77bcf86cd799439011', description: 'Role ID.' }),
  name: t.String({ example: 'Read Only', description: 'Role name.' }),
  description: t.Optional(
    t.String({
      example: 'Read-only access to all resources',
      description: 'Human-readable role description.',
    }),
  ),
  permissions: t.Array(ClickStackCASLPermissionSchema, {
    description: 'The CASL permissions granted by this role.',
  }),
  isPredefined: t.Boolean({
    example: false,
    description: 'Whether this is an immutable predefined/system role.',
  }),
  createdAt: t.Optional(
    t.Date({ example: '2025-01-01T00:00:00.000Z', description: 'Creation timestamp.' }),
  ),
  updatedAt: t.Optional(
    t.Date({ example: '2025-06-15T10:30:00.000Z', description: 'Last update timestamp.' }),
  ),
})

export const ClickStackCreateRoleRequestSchema = t.Object({
  name: t.String({
    example: 'Deploy Bot',
    description:
      'Role name. Must be unique within the team and not collide with a predefined role.',
  }),
  description: t.Optional(
    t.String({
      example: 'Manages dashboards via Terraform',
      description: 'Human-readable role description.',
    }),
  ),
  permissions: t.Array(ClickStackCASLPermissionSchema, {
    description: 'The CASL permissions to grant to the role.',
  }),
})

export const ClickStackUpdateRoleRequestSchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'Deploy Bot',
      description: 'New role name. Omit to leave the name unchanged.',
    }),
  ),
  description: t.Optional(
    t.String({ example: 'Manages dashboards via Terraform', description: 'New role description.' }),
  ),
  permissions: t.Array(ClickStackCASLPermissionSchema, {
    description: 'The replacement set of CASL permissions for the role.',
  }),
})

export const ClickStackSavedSearchFilterSchema = t.Object({
  type: t.Optional(
    t.Literal('sql', {
      example: 'sql',
      description: 'Always `sql`. Only SQL predicate filters render in the sidebar.',
    }),
  ),
  condition: t.String({
    example: "ServiceName IN ('checkout', 'payments')",
    description: 'SQL predicate applied to the search, in `<column> IN (...)` form.',
  }),
})

export const ClickStackSavedSearchSchema = t.Object({
  id: t.String({
    example: '507f1f77bcf86cd799439011',
    description: 'Unique saved search ID. Server-generated.',
  }),
  name: t.String({
    example: 'Production Errors',
    description: 'Display name for the saved search.',
  }),
  sourceId: t.String({
    example: '507f1f77bcf86cd799439012',
    description: 'ID of the source this saved search queries.',
  }),
  select: t.Optional(
    t.String({
      example: 'Timestamp, ServiceName, Body',
      description:
        'Comma-separated list of column expressions to display. Empty uses the source default.',
    }),
  ),
  where: t.Optional(
    t.String({
      example: 'SeverityText:ERROR',
      description: 'Row filter expression. The language is controlled by whereLanguage.',
    }),
  ),
  whereLanguage: t.Optional(
    t.UnionEnum(['lucene', 'sql'], {
      example: 'lucene',
      description: 'Language used for the where filter.',
      default: undefined,
    }),
  ),
  orderBy: t.Optional(
    t.String({
      example: 'Timestamp DESC',
      description: 'ORDER BY expression. Empty uses the source default.',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['production', 'errors'],
      description: 'Tags used to organize saved searches.',
    }),
  ),
  filters: t.Optional(
    t.Array(ClickStackSavedSearchFilterSchema, {
      example: ['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}'],
      description: 'Structured pinned filters applied to the search.',
    }),
  ),
  teamId: t.Optional(
    t.String({
      example: '507f1f77bcf86cd799439013',
      description: 'ID of the team that owns the saved search.',
    }),
  ),
  createdAt: t.Optional(
    t.Date({ example: '2025-01-01T00:00:00.000Z', description: 'Creation timestamp.' }),
  ),
  updatedAt: t.Optional(
    t.Date({ example: '2025-06-15T10:30:00.000Z', description: 'Last update timestamp.' }),
  ),
})

export const ClickStackSavedSearchInputSchema = t.Object({
  name: t.String({
    example: 'Production Errors',
    description: 'Display name for the saved search.',
  }),
  sourceId: t.String({
    example: '507f1f77bcf86cd799439012',
    description: 'ID of the source to query. Must belong to the team.',
  }),
  select: t.Optional(
    t.String({
      example: 'Timestamp, ServiceName, Body',
      description:
        'Comma-separated list of column expressions to display. Empty uses the source default.',
    }),
  ),
  where: t.Optional(
    t.String({
      example: 'SeverityText:ERROR',
      description: 'Row filter expression. The language is controlled by whereLanguage.',
    }),
  ),
  whereLanguage: t.Optional(
    t.UnionEnum(['lucene', 'sql'], {
      example: 'lucene',
      description: 'Language used for the where filter.',
      default: undefined,
    }),
  ),
  orderBy: t.Optional(
    t.String({
      example: 'Timestamp DESC',
      description: 'ORDER BY expression. Empty uses the source default.',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['production', 'errors'],
      description: 'Tags used to organize saved searches.',
    }),
  ),
  filters: t.Optional(
    t.Array(ClickStackSavedSearchFilterSchema, {
      example: ['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}'],
      description: 'Structured pinned filters applied to the search.',
    }),
  ),
})

export const ClickStackQuerySettingSchema = t.Object({
  setting: t.String({ example: 'max_threads', description: 'ClickHouse setting name' }),
  value: t.String({ example: '4', description: 'Setting value' }),
})

export const ClickStackFilterSettingsColumnSchema = t.Object({
  name: t.String({
    example: 'ServiceName',
    description:
      "Column of the source's table that selected filter values are matched against. Also the key the selection is persisted under in links, saved searches, and dashboards.",
  }),
  label: t.String({ example: 'Service Name', description: 'Display label for the column' }),
  valueExpression: t.Optional(
    t.Union([
      t.String({
        example: 'lower(service_name)',
        description:
          'Optional SQL expression, evaluated against the filter-values table, that produces the available filter options. Use it when the options live in a differently-named column, or must be transformed to match the values stored in the source table. Defaults to reading `name` as a plain column when omitted.',
      }),
      t.Null(),
    ]),
  ),
  allowAll: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether to offer an "All" option that expands to every available value at query time. Best suited to low-cardinality columns. Defaults to false.',
    }),
  ),
})

export const ClickStackSourceFilterSettingsSchema = t.Object({
  databaseName: t.String({ example: 'default', description: 'ClickHouse database name' }),
  tableName: t.String({ example: 'otel_logs', description: 'ClickHouse table name' }),
  columns: t.Array(ClickStackFilterSettingsColumnSchema, {
    description: 'Columns to expose as filters (max 10)',
  }),
})

export const ClickStackSourceFromSchema = t.Object({
  databaseName: t.String({ example: 'otel', description: 'ClickHouse database name' }),
  tableName: t.String({ example: 'otel_logs', description: 'ClickHouse table name' }),
})

export const ClickStackMetricSourceFromSchema = t.Object({
  databaseName: t.String({ example: 'otel', description: 'ClickHouse database name' }),
  tableName: t.Optional(
    t.Union([
      t.String({ example: 'otel_metrics_gauge', description: 'ClickHouse table name' }),
      t.Null(),
    ]),
  ),
})

export const ClickStackMetricTablesSchema = t.Object({
  gauge: t.Optional(
    t.String({ example: 'otel_metrics_gauge', description: 'Table containing gauge metrics data' }),
  ),
  histogram: t.Optional(
    t.String({
      example: 'otel_metrics_histogram',
      description: 'Table containing histogram metrics data',
    }),
  ),
  sum: t.Optional(
    t.String({ example: 'otel_metrics_sum', description: 'Table containing sum metrics data' }),
  ),
  summary: t.Optional(
    t.String({
      example: 'otel_metrics_summary',
      description:
        'Table containing summary metrics data. Note - not yet fully supported by HyperDX',
    }),
  ),
  'exponential histogram': t.Optional(
    t.String({
      example: 'otel_metrics_exponential_histogram',
      description:
        'Table containing exponential histogram metrics data. Note - not yet fully supported by HyperDX',
    }),
  ),
})

export const ClickStackHighlightedAttributeExpressionSchema = t.Object({
  sqlExpression: t.String({
    example: "SpanAttributes['http.status_code']",
    description: 'SQL expression for the attribute',
  }),
  luceneExpression: t.Optional(
    t.Union([
      t.String({
        example: 'http.status_code',
        description:
          'An optional, Lucene version of the sqlExpression expression. If provided, it is used when searching for this attribute value.',
      }),
      t.Null(),
    ]),
  ),
  alias: t.Optional(
    t.Union([
      t.String({ example: 'HTTP Status Code', description: 'Optional alias for the attribute' }),
      t.Null(),
    ]),
  ),
})

export const ClickStackAggregatedColumnSchema = t.Object({
  sourceColumn: t.Optional(
    t.Union([t.String({ example: 'Duration', description: 'Source column name' }), t.Null()]),
  ),
  aggFn: t.String({ example: 'sum', description: 'Aggregation function (e.g., count, sum, avg)' }),
  mvColumn: t.String({ example: 'sum__Duration', description: 'Materialized view column name' }),
})

export const ClickStackMaterializedViewSchema = t.Object({
  databaseName: t.String({
    example: 'otel',
    description: 'Database name for the materialized view',
  }),
  tableName: t.String({
    example: 'otel_logs_mv_5m',
    description: 'Table name for the materialized view',
  }),
  dimensionColumns: t.String({
    example: 'ServiceName, SeverityText',
    description:
      'Columns which are not pre-aggregated in the materialized view and can be used for filtering and grouping.',
  }),
  minGranularity: t.String({
    example: '5m',
    description:
      'The granularity of the timestamp column: a positive integer followed by a unit (s, m, h, d). Common values: 1s, 15s, 30s, 1m, 5m, 15m, 30m, 1h, 2h, 6h, 12h, 1d, 2d, 7d, 30d.',
  }),
  minDate: t.Optional(
    t.Union([
      t.Date({
        example: '2025-01-01T00:00:00Z',
        description:
          '(Optional) The earliest date and time for which the materialized view contains data. If not provided, then HyperDX will assume that the materialized view contains data for all dates for which the source table contains data.',
      }),
      t.Null(),
    ]),
  ),
  timestampColumn: t.String({ example: 'Timestamp', description: 'Timestamp column name' }),
  aggregatedColumns: t.Array(ClickStackAggregatedColumnSchema, {
    description: 'Columns which are pre-aggregated by the materialized view',
  }),
})

export const ClickStackLogSourceMetadataMaterializedViewsSchema = t.Object({
  keyRollupTable: t.Optional(
    t.String({
      example: 'otel_logs_key_rollup_15m',
      description: 'ClickHouse table name for the key rollup (field discovery).',
    }),
  ),
  kvRollupTable: t.Optional(
    t.String({
      example: 'otel_logs_kv_rollup_15m',
      description: 'ClickHouse table name for the key-value rollup (value autocomplete).',
    }),
  ),
  granularity: t.Optional(
    t.String({ example: '15m', description: 'The time granularity of the rollup tables.' }),
  ),
})

export const ClickStackLogSourceSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '507f1f77bcf86cd799439011',
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
    }),
  ),
  name: t.String({ example: 'Logs', description: 'Display name for the source.' }),
  section: t.Optional(
    t.String({
      example: 'Billing',
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
    }),
  ),
  disabled: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      }),
      t.Null(),
    ]),
  ),
  kind: t.Literal('log', {
    example: 'log',
    description: 'Source kind discriminator. Must be "log" for log sources.',
  }),
  connection: t.String({
    example: '507f1f77bcf86cd799439012',
    description: 'ID of the ClickHouse connection used by this source.',
  }),
  from: ClickStackSourceFromSchema,
  querySettings: t.Optional(
    t.Array(ClickStackQuerySettingSchema, {
      description: 'Optional ClickHouse query settings applied when querying this source.',
    }),
  ),
  filterSettings: t.Optional(t.Union([ClickStackSourceFilterSettingsSchema, t.Null()])),
  defaultTableSelectExpression: t.String({
    example: 'Timestamp, ServiceName, SeverityText, Body',
    description:
      'Default columns selected in search results (this can be customized per search later)',
  }),
  timestampValueExpression: t.String({
    example: 'Timestamp',
    description: "DateTime column or expression that is part of your table's primary key.",
  }),
  serviceNameExpression: t.Optional(
    t.Union([
      t.String({
        example: 'ServiceName',
        description: 'Expression to extract the service name from log rows.',
      }),
      t.Null(),
    ]),
  ),
  serviceVersionExpression: t.Optional(
    t.Union([
      t.String({
        example: "ResourceAttributes['service.version']",
        description:
          "Expression identifying the running release of a service. Defaults to the OpenTelemetry service.version resource attribute when unset. Where services carry the release on different attributes, fall back across them with coalesce(nullIf(a, ''), nullIf(b, '')).",
      }),
      t.Null(),
    ]),
  ),
  severityTextExpression: t.Optional(
    t.Union([
      t.String({
        example: 'SeverityText',
        description: 'Expression to extract the severity/log level text.',
      }),
      t.Null(),
    ]),
  ),
  severityNumberExpression: t.Optional(
    t.Union([
      t.String({
        example: 'SeverityNumber',
        description: 'Expression for the numeric OpenTelemetry SeverityNumber (1-24).',
      }),
      t.Null(),
    ]),
  ),
  bodyExpression: t.Optional(
    t.Union([
      t.String({ example: 'Body', description: 'Expression to extract the log message body.' }),
      t.Null(),
    ]),
  ),
  eventNameExpression: t.Optional(
    t.Union([
      t.String({
        example: 'EventName',
        description: 'Expression for the OpenTelemetry log EventName.',
      }),
      t.Null(),
    ]),
  ),
  eventAttributesExpression: t.Optional(
    t.Union([
      t.String({
        example: 'LogAttributes',
        description: 'Expression to extract event-level attributes.',
      }),
      t.Null(),
    ]),
  ),
  resourceAttributesExpression: t.Optional(
    t.Union([
      t.String({
        example: 'ResourceAttributes',
        description: 'Expression to extract resource-level attributes.',
      }),
      t.Null(),
    ]),
  ),
  displayedTimestampValueExpression: t.Optional(
    t.Union([
      t.String({
        example: 'TimestampTime',
        description: 'This DateTime column is used to display and order search results.',
      }),
      t.Null(),
    ]),
  ),
  orderByExpression: t.Optional(
    t.String({
      example: 'Timestamp DESC',
      description:
        'Custom ORDER BY expression that overrides the default ordering. Leave empty to use the auto-detected default.',
    }),
  ),
  metricSourceId: t.Optional(
    t.Union([
      t.String({
        example: '507f1f77bcf86cd799439013',
        description: 'HyperDX Source for metrics associated with logs. Optional',
      }),
      t.Null(),
    ]),
  ),
  traceSourceId: t.Optional(
    t.Union([
      t.String({
        example: '507f1f77bcf86cd799439014',
        description: 'HyperDX Source for traces associated with logs. Optional',
      }),
      t.Null(),
    ]),
  ),
  traceIdExpression: t.Optional(
    t.Union([
      t.String({
        example: 'TraceId',
        description: 'Expression to extract the trace ID for correlating logs with traces.',
      }),
      t.Null(),
    ]),
  ),
  spanIdExpression: t.Optional(
    t.Union([
      t.String({
        example: 'SpanId',
        description: 'Expression to extract the span ID for correlating logs with traces.',
      }),
      t.Null(),
    ]),
  ),
  implicitColumnExpression: t.Optional(
    t.Union([
      t.String({
        example: 'Body',
        description:
          'Column used for full text search if no property is specified in a Lucene-based search. Typically the message body of a log.',
      }),
      t.Null(),
    ]),
  ),
  knownColumnsListExpression: t.Optional(
    t.Union([
      t.String({
        example: 'Timestamp, Body, ServiceName',
        description:
          'For Distributed table sources whose target tables have non-matching column sets. A list of columns supported across all target tables, used instead of SELECT * when fetching full row data. Leave blank to select all columns.',
      }),
      t.Null(),
    ]),
  ),
  rowKeyExpression: t.Optional(
    t.Union([
      t.String({
        example: 'toDate(Timestamp), ServiceName, Timestamp, _block_number, _block_offset',
        description:
          'Comma-separated expressions that together identify one row, e.g. the partition key, primary key, _block_number and _block_offset. When set, row details are looked up by these columns only. Leave blank to detect keys from table metadata.',
      }),
      t.Null(),
    ]),
  ),
  useTextIndexForImplicitColumn: t.Optional(
    t.Union([
      t.UnionEnum(['auto', 'enabled', 'disabled'], {
        example: 'auto',
        description:
          'Controls whether lucene rendering uses ClickHouse text indices via hasAllTokens() against the implicit column. "auto" detects a covering index at query time, "enabled" forces text index usage, "disabled" forces a LIKE/hasToken fallback.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  mapKeyIndexMaxParts: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 20,
        description:
          'How many data parts are read from text indexes to discover attribute keys and filter values, chosen by mapKeyIndexPartSelection. Raise it if keys or values are missing from filters; lower it if they load slowly. Defaults to 20.',
      }),
      t.Null(),
    ]),
  ),
  mapKeyIndexPartSelection: t.Optional(
    t.Union([
      t.String({
        example: 'median',
        description:
          'Which data parts, by row count, are read from text indexes to discover attribute keys and filter values. "median" (the default) balances coverage and cost, "smallest" reads the newest unmerged parts, "largest" reads the most merged data. Allowed values: \'median\', \'smallest\', \'largest\'.',
      }),
      t.Null(),
    ]),
  ),
  highlightedTraceAttributeExpressions: t.Optional(
    t.Array(ClickStackHighlightedAttributeExpressionSchema, {
      description:
        'Expressions defining trace-level attributes which are displayed in the trace view for the selected trace.',
    }),
  ),
  highlightedRowAttributeExpressions: t.Optional(
    t.Array(ClickStackHighlightedAttributeExpressionSchema, {
      description:
        'Expressions defining row-level attributes which are displayed in the row side panel for the selected row.',
    }),
  ),
  materializedViews: t.Optional(
    t.Array(ClickStackMaterializedViewSchema, {
      description:
        'Configure materialized views for query optimization. These pre-aggregated views can significantly improve query performance on aggregation queries.',
    }),
  ),
  metadataMaterializedViews: t.Optional(
    t.Union([ClickStackLogSourceMetadataMaterializedViewsSchema, t.Null()]),
  ),
})

export const ClickStackTraceSourceMetadataMaterializedViewsSchema = t.Object({
  keyRollupTable: t.Optional(
    t.String({
      example: 'otel_traces_key_rollup_15m',
      description: 'ClickHouse table name for the key rollup (field discovery).',
    }),
  ),
  kvRollupTable: t.Optional(
    t.String({
      example: 'otel_traces_kv_rollup_15m',
      description: 'ClickHouse table name for the key-value rollup (value autocomplete).',
    }),
  ),
  granularity: t.Optional(
    t.String({ example: '15m', description: 'The time granularity of the rollup tables.' }),
  ),
})

export const ClickStackTraceSourceSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '507f1f77bcf86cd799439021',
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
    }),
  ),
  name: t.String({ example: 'Traces', description: 'Display name for the source.' }),
  section: t.Optional(
    t.String({
      example: 'Billing',
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
    }),
  ),
  disabled: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      }),
      t.Null(),
    ]),
  ),
  kind: t.Literal('trace', {
    example: 'trace',
    description: 'Source kind discriminator. Must be "trace" for trace sources.',
  }),
  connection: t.String({
    example: '507f1f77bcf86cd799439012',
    description: 'ID of the ClickHouse connection used by this source.',
  }),
  from: ClickStackSourceFromSchema,
  querySettings: t.Optional(
    t.Array(ClickStackQuerySettingSchema, {
      description: 'Optional ClickHouse query settings applied when querying this source.',
    }),
  ),
  filterSettings: t.Optional(t.Union([ClickStackSourceFilterSettingsSchema, t.Null()])),
  defaultTableSelectExpression: t.String({
    example: 'Timestamp, SpanName, ServiceName, Duration',
    description:
      'Default columns selected in search results (this can be customized per search later)',
  }),
  timestampValueExpression: t.String({
    example: 'Timestamp',
    description: 'DateTime column or expression defines the start of the span',
  }),
  durationExpression: t.String({
    example: 'Duration',
    description: 'Expression to extract span duration.',
  }),
  durationPrecision: t.Integer({
    maximum: 9007199254740991,
    description:
      'Number of decimal digits in the duration value (e.g., 3 for milliseconds, 6 for microseconds, 9 for nanoseconds).',
  }),
  traceIdExpression: t.String({
    example: 'TraceId',
    description: 'Expression to extract the trace ID.',
  }),
  spanIdExpression: t.String({
    example: 'SpanId',
    description: 'Expression to extract the span ID.',
  }),
  parentSpanIdExpression: t.String({
    example: 'ParentSpanId',
    description: 'Expression to extract the parent span ID.',
  }),
  spanNameExpression: t.String({
    example: 'SpanName',
    description: 'Expression to extract the span name.',
  }),
  spanKindExpression: t.String({
    example: 'SpanKind',
    description: 'Expression to extract the span kind (e.g., client, server, internal).',
  }),
  logSourceId: t.Optional(
    t.Union([
      t.String({
        example: '507f1f77bcf86cd799439011',
        description: 'HyperDX Source for logs associated with traces. Optional',
      }),
      t.Null(),
    ]),
  ),
  sessionSourceId: t.Optional(
    t.Union([
      t.String({
        example: '507f1f77bcf86cd799439031',
        description: 'HyperDX Source for sessions associated with traces. Optional',
      }),
      t.Null(),
    ]),
  ),
  metricSourceId: t.Optional(
    t.Union([
      t.String({
        example: '507f1f77bcf86cd799439041',
        description: 'HyperDX Source for metrics associated with traces. Optional',
      }),
      t.Null(),
    ]),
  ),
  statusCodeExpression: t.Optional(
    t.Union([
      t.String({
        example: 'StatusCode',
        description: 'Expression to extract the span status code.',
      }),
      t.Null(),
    ]),
  ),
  statusMessageExpression: t.Optional(
    t.Union([
      t.String({
        example: 'StatusMessage',
        description: 'Expression to extract the span status message.',
      }),
      t.Null(),
    ]),
  ),
  serviceNameExpression: t.Optional(
    t.Union([
      t.String({
        example: 'ServiceName',
        description: 'Expression to extract the service name from trace rows.',
      }),
      t.Null(),
    ]),
  ),
  serviceVersionExpression: t.Optional(
    t.Union([
      t.String({
        example: "ResourceAttributes['service.version']",
        description:
          "Expression identifying the running release of a service. Defaults to the OpenTelemetry service.version resource attribute when unset. Where services carry the release on different attributes, fall back across them with coalesce(nullIf(a, ''), nullIf(b, '')).",
      }),
      t.Null(),
    ]),
  ),
  sampleRateExpression: t.Optional(
    t.String({
      example: 'SampleRate',
      description:
        'Column or expression for upstream sampling weight (1/N). When set, aggregations (count, avg, sum, quantile) are corrected for sampling. Percentiles use quantileTDigestWeighted, which is an approximation. Leave empty if spans are not sampled.',
    }),
  ),
  resourceAttributesExpression: t.Optional(
    t.Union([
      t.String({
        example: 'ResourceAttributes',
        description: 'Expression to extract resource-level attributes.',
      }),
      t.Null(),
    ]),
  ),
  eventAttributesExpression: t.Optional(
    t.Union([
      t.String({
        example: 'SpanAttributes',
        description: 'Expression to extract event-level attributes.',
      }),
      t.Null(),
    ]),
  ),
  spanEventsValueExpression: t.Optional(
    t.Union([
      t.String({
        example: 'Events',
        description:
          'Expression to extract span events. Used to capture events associated with spans. Expected to be Nested ( Timestamp DateTime64(9), Name LowCardinality(String), Attributes Map(LowCardinality(String), String)',
      }),
      t.Null(),
    ]),
  ),
  spanLinksValueExpression: t.Optional(
    t.String({
      example: 'Links',
      description:
        'Expression to extract span links. Used to capture links from a span to spans in other traces. Expected to be Nested ( TraceId String, SpanId String, TraceState String, Attributes Map(LowCardinality(String), String) )',
    }),
  ),
  implicitColumnExpression: t.Optional(
    t.Union([
      t.String({
        example: 'SpanName',
        description:
          'Column used for full text search if no property is specified in a Lucene-based search. Typically the message body of a log.',
      }),
      t.Null(),
    ]),
  ),
  knownColumnsListExpression: t.Optional(
    t.Union([
      t.String({
        example: 'Timestamp, Body, ServiceName',
        description:
          'For Distributed table sources whose target tables have non-matching column sets. A list of columns supported across all target tables, used instead of SELECT * when fetching full row data. Leave blank to select all columns.',
      }),
      t.Null(),
    ]),
  ),
  rowKeyExpression: t.Optional(
    t.Union([
      t.String({
        example: 'toDate(Timestamp), SpanName, Timestamp, _block_number, _block_offset',
        description:
          'Comma-separated expressions that together identify one row, e.g. the partition key, primary key, _block_number and _block_offset. When set, row details are looked up by these columns only. Leave blank to detect keys from table metadata.',
      }),
      t.Null(),
    ]),
  ),
  useTextIndexForImplicitColumn: t.Optional(
    t.Union([
      t.UnionEnum(['auto', 'enabled', 'disabled'], {
        example: 'auto',
        description:
          'Controls whether lucene rendering uses ClickHouse text indices via hasAllTokens() against the implicit column. "auto" detects a covering index at query time, "enabled" forces text index usage, "disabled" forces a LIKE/hasToken fallback.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  mapKeyIndexMaxParts: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 20,
        description:
          'How many data parts are read from text indexes to discover attribute keys and filter values, chosen by mapKeyIndexPartSelection. Raise it if keys or values are missing from filters; lower it if they load slowly. Defaults to 20.',
      }),
      t.Null(),
    ]),
  ),
  mapKeyIndexPartSelection: t.Optional(
    t.Union([
      t.String({
        example: 'median',
        description:
          'Which data parts, by row count, are read from text indexes to discover attribute keys and filter values. "median" (the default) balances coverage and cost, "smallest" reads the newest unmerged parts, "largest" reads the most merged data. Allowed values: \'median\', \'smallest\', \'largest\'.',
      }),
      t.Null(),
    ]),
  ),
  highlightedTraceAttributeExpressions: t.Optional(
    t.Array(ClickStackHighlightedAttributeExpressionSchema, {
      description:
        'Expressions defining trace-level attributes which are displayed in the trace view for the selected trace.',
    }),
  ),
  highlightedRowAttributeExpressions: t.Optional(
    t.Array(ClickStackHighlightedAttributeExpressionSchema, {
      description:
        'Expressions defining row-level attributes which are displayed in the row side panel for the selected row',
    }),
  ),
  displayedTimestampValueExpression: t.Optional(
    t.String({
      example: 'Timestamp',
      description: 'This DateTime column is used to display and order search results.',
    }),
  ),
  orderByExpression: t.Optional(
    t.String({
      example: 'Timestamp DESC',
      description:
        'Custom ORDER BY expression that overrides the default ordering. Leave empty to use the auto-detected default.',
    }),
  ),
  materializedViews: t.Optional(
    t.Array(ClickStackMaterializedViewSchema, {
      description:
        'Configure materialized views for query optimization. These pre-aggregated views can significantly improve query performance on aggregation queries.',
    }),
  ),
  metadataMaterializedViews: t.Optional(
    t.Union([ClickStackTraceSourceMetadataMaterializedViewsSchema, t.Null()]),
  ),
})

export const ClickStackMetricSourceSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '507f1f77bcf86cd799439041',
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
    }),
  ),
  name: t.String({ example: 'Metrics', description: 'Display name for the source.' }),
  section: t.Optional(
    t.String({
      example: 'Billing',
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
    }),
  ),
  disabled: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      }),
      t.Null(),
    ]),
  ),
  kind: t.Literal('metric', {
    example: 'metric',
    description: 'Source kind discriminator. Must be "metric" for metric sources.',
  }),
  connection: t.String({
    example: '507f1f77bcf86cd799439012',
    description: 'ID of the ClickHouse connection used by this source.',
  }),
  from: ClickStackMetricSourceFromSchema,
  querySettings: t.Optional(
    t.Array(ClickStackQuerySettingSchema, {
      description: 'Optional ClickHouse query settings applied when querying this source.',
    }),
  ),
  metricTables: ClickStackMetricTablesSchema,
  timestampValueExpression: t.String({
    example: 'TimeUnix',
    description: "DateTime column or expression that is part of your table's primary key.",
  }),
  resourceAttributesExpression: t.String({
    example: 'ResourceAttributes',
    description: 'Column containing resource attributes for metrics',
  }),
  logSourceId: t.Optional(
    t.Union([
      t.String({
        example: '507f1f77bcf86cd799439011',
        description: 'HyperDX Source for logs associated with metrics. Optional',
      }),
      t.Null(),
    ]),
  ),
  minAutoGranularity: t.Optional(
    t.String({
      example: '1 minute',
      description:
        'Floor for the auto-inferred chart granularity. Set it to the scrape/report interval of the metrics so a short time range does not produce buckets smaller than that interval (sparse, steppy series). Only constrains "Auto" granularity; an explicit granularity picked on a tile is never overridden. Omit for no minimum. Uses the SQL interval format (a positive integer followed by second, minute, hour, or day), not the short form of the materialized view granularity fields.',
    }),
  ),
})

export const ClickStackSessionSourceSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '507f1f77bcf86cd799439031',
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
    }),
  ),
  name: t.String({ example: 'Sessions', description: 'Display name for the source.' }),
  section: t.Optional(
    t.String({
      example: 'Billing',
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
    }),
  ),
  disabled: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      }),
      t.Null(),
    ]),
  ),
  kind: t.Literal('session', {
    example: 'session',
    description: 'Source kind discriminator. Must be "session" for session sources.',
  }),
  connection: t.String({
    example: '507f1f77bcf86cd799439012',
    description: 'ID of the ClickHouse connection used by this source.',
  }),
  from: ClickStackSourceFromSchema,
  querySettings: t.Optional(
    t.Array(ClickStackQuerySettingSchema, {
      description: 'Optional ClickHouse query settings applied when querying this source.',
    }),
  ),
  timestampValueExpression: t.Optional(
    t.Union([
      t.String({
        example: 'TimestampTime',
        description: "DateTime column or expression that is part of your table's primary key.",
      }),
      t.Null(),
    ]),
  ),
  traceSourceId: t.String({
    example: '507f1f77bcf86cd799439021',
    description: 'HyperDX Source for traces associated with sessions.',
  }),
  resourceAttributesExpression: t.Optional(
    t.String({
      example: 'ResourceAttributes',
      description: 'Expression to extract resource-level attributes.',
    }),
  ),
})

export const ClickStackPromqlSourceSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '507f1f77bcf86cd799439051',
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
    }),
  ),
  name: t.String({ example: 'Prometheus Metrics', description: 'Display name for the source.' }),
  section: t.Optional(
    t.String({
      example: 'Billing',
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
    }),
  ),
  disabled: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      }),
      t.Null(),
    ]),
  ),
  kind: t.Literal('promql', {
    example: 'promql',
    description: 'Source kind discriminator. Must be "promql" for PromQL sources.',
  }),
  connection: t.String({
    example: '507f1f77bcf86cd799439012',
    description:
      'ID of the connection used by this source. Either a ClickHouse connection holding the TimeSeries table, or a Prometheus-compatible connection.',
  }),
  from: ClickStackSourceFromSchema,
  querySettings: t.Optional(
    t.Array(ClickStackQuerySettingSchema, {
      description: 'Optional ClickHouse query settings applied when querying this source.',
    }),
  ),
  timestampValueExpression: t.String({
    example: 'timestamp',
    description: 'Required by the API for all source kinds; not used by PromQL queries.',
  }),
  minAutoGranularity: t.Optional(
    t.String({
      example: '1 minute',
      description:
        'Floor for the auto-inferred chart granularity, and the scrape interval that `$__rate_interval` is computed from. Set it to the Prometheus scrape interval so a short time range does not produce buckets smaller than that interval. Only constrains "Auto" granularity; an explicit granularity picked on a tile is never overridden. Omit for no minimum. Uses the SQL interval format (a positive integer followed by second, minute, hour, or day), not the short form of the materialized view granularity fields.',
    }),
  ),
  promqlBackend: t.Optional(
    t.UnionEnum(['auto', 'clickhouse-http', 'table-function'], {
      example: 'auto',
      description:
        'How PromQL is evaluated on a ClickHouse connection. "clickhouse-http" uses ClickHouse\'s Prometheus HTTP API, which needs ClickHouse 26.6+ with the prometheus_api_v1 handler configured; queries fail with an error when the server does not serve it. "table-function" uses the prometheusQuery table functions. "auto" (the default when omitted) checks the server and prefers the HTTP API. Ignored when the connection is a Prometheus-compatible endpoint.',
      default: undefined,
    }),
  ),
})

export const ClickStackSourceSchema = t.Union([
  ClickStackLogSourceSchema,
  ClickStackTraceSourceSchema,
  ClickStackMetricSourceSchema,
  ClickStackSessionSourceSchema,
  ClickStackPromqlSourceSchema,
])

export const ClickStackSlackWebhookSchema = t.Object({
  id: t.String({ example: '507f1f77bcf86cd799439011', description: 'Webhook ID' }),
  name: t.String({ example: 'Production Alerts', description: 'Webhook name' }),
  service: t.Literal('slack', { example: 'slack', description: 'Webhook service type' }),
  url: t.Optional(
    t.String({
      example: 'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
      description: 'Slack incoming webhook URL',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'Sends critical alerts to the #incidents channel',
      description: 'Webhook description, shown in the UI',
    }),
  ),
  updatedAt: t.Date({ example: '2025-06-15T10:30:00.000Z', description: 'Last update timestamp' }),
  createdAt: t.Date({ example: '2025-01-01T00:00:00.000Z', description: 'Creation timestamp' }),
})

export const ClickStackIncidentIOWebhookSchema = t.Object({
  id: t.String({ example: '507f1f77bcf86cd799439012', description: 'Webhook ID' }),
  name: t.String({ example: 'Incident Response', description: 'Webhook name' }),
  service: t.Literal('incidentio', { example: 'incidentio', description: 'Webhook service type' }),
  url: t.Optional(
    t.String({
      example: 'https://api.incident.io/v2/alert_events/http/abc123',
      description: 'incident.io alert event HTTP source URL',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'Routes alerts to incident.io for on-call escalation',
      description: 'Webhook description, shown in the UI',
    }),
  ),
  updatedAt: t.Date({ example: '2025-06-15T10:30:00.000Z', description: 'Last update timestamp' }),
  createdAt: t.Date({ example: '2025-01-01T00:00:00.000Z', description: 'Creation timestamp' }),
})

export const ClickStackGenericWebhookSchema = t.Object({
  id: t.String({ example: '507f1f77bcf86cd799439013', description: 'Webhook ID' }),
  name: t.String({ example: 'PagerDuty Integration', description: 'Webhook name' }),
  service: t.Literal('generic', { example: 'generic', description: 'Webhook service type' }),
  url: t.Optional(
    t.String({
      example: 'https://example.com/webhooks/alerts',
      description: 'Webhook destination URL',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'Forwards alert payloads to an external monitoring service',
      description: 'Webhook description, shown in the UI',
    }),
  ),
  body: t.Optional(
    t.String({
      example: '{"alert": "{{title}}", "severity": "{{level}}"}',
      description: 'Optional request body template',
    }),
  ),
  updatedAt: t.Date({ example: '2025-06-15T10:30:00.000Z', description: 'Last update timestamp' }),
  createdAt: t.Date({ example: '2025-01-01T00:00:00.000Z', description: 'Creation timestamp' }),
})

export const ClickStackSlackAPIWebhookSchema = t.Object({
  id: t.String({ example: '65f5e4a3b9e77c001a789012', description: 'Webhook ID' }),
  name: t.String({ example: 'Slack Alerts', description: 'Webhook name' }),
  service: t.Literal('slack_api', { example: 'slack_api', description: 'Webhook service type' }),
  url: t.Optional(
    t.String({
      example: 'https://hooks.slack.com/services/T00/B00/xxxx',
      description: 'Slack API endpoint URL',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'Sends alerts to #engineering channel',
      description: 'Webhook description, shown in the UI',
    }),
  ),
  updatedAt: t.Date({ example: '2025-01-15T12:00:00.000Z', description: 'Last update timestamp' }),
  createdAt: t.Date({ example: '2025-01-01T00:00:00.000Z', description: 'Creation timestamp' }),
})

export const ClickStackPagerDutyAPIWebhookSchema = t.Object({
  id: t.String({ example: '65f5e4a3b9e77c001a789013', description: 'Webhook ID' }),
  name: t.String({ example: 'PagerDuty Alerts', description: 'Webhook name' }),
  service: t.Literal('pagerduty_api', {
    example: 'pagerduty_api',
    description: 'Webhook service type',
  }),
  url: t.Optional(
    t.String({
      example: 'https://events.pagerduty.com/v2/enqueue',
      description: 'PagerDuty Events API endpoint URL',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'Sends critical alerts to PagerDuty',
      description: 'Webhook description, shown in the UI',
    }),
  ),
  updatedAt: t.Date({ example: '2025-01-15T12:00:00.000Z', description: 'Last update timestamp' }),
  createdAt: t.Date({ example: '2025-01-01T00:00:00.000Z', description: 'Creation timestamp' }),
})

export const ClickStackWebhookSchema = t.Union([
  ClickStackSlackWebhookSchema,
  ClickStackIncidentIOWebhookSchema,
  ClickStackGenericWebhookSchema,
  ClickStackSlackAPIWebhookSchema,
  ClickStackPagerDutyAPIWebhookSchema,
])

export const ClickStackWebhookInputHeadersSchema = t.Record(
  t.String(),
  t.String({ maxLength: 4096 }),
)

export const ClickStackWebhookInputQueryParamsSchema = t.Record(
  t.String(),
  t.String({ maxLength: 4096 }),
)

export const ClickStackWebhookInputSchema = t.Object({
  name: t.String({
    example: 'Production Alerts',
    description: 'Webhook name. Must be unique per service within the team.',
  }),
  service: t.UnionEnum(['slack', 'incidentio', 'generic'], {
    example: 'slack',
    description: 'Webhook service type.',
    default: undefined,
  }),
  url: t.String({
    example: 'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
    description: 'Webhook destination URL.',
  }),
  description: t.Optional(
    t.String({
      example: 'Sends critical alerts to the #incidents channel',
      description: 'Webhook description, shown in the UI.',
    }),
  ),
  body: t.Optional(
    t.String({
      example: '{"alert": "{{title}}", "severity": "{{level}}"}',
      description:
        'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
    }),
  ),
  headers: t.Optional(ClickStackWebhookInputHeadersSchema),
  queryParams: t.Optional(ClickStackWebhookInputQueryParamsSchema),
})

export const ClickStackSilenceAlertRequestSchema = t.Object({
  mutedUntil: t.Date({
    example: '2026-01-01T00:00:00.000Z',
    description: 'ISO 8601 timestamp, in the future, until which the alert is silenced.',
  }),
})

export const ClickStackValidateWebhookResponseErrorsItemSchema = t.Object({
  path: t.String({
    description: 'Dot-separated field path, or empty string for top-level errors.',
  }),
  message: t.String({ description: 'Human-readable error description.' }),
})

export const ClickStackValidateWebhookResponseNormalizedSchema = t.Object({})

export const ClickStackValidateWebhookResponseSchema = t.Object({
  valid: t.Boolean({ description: 'True when the body passes all validation rules.' }),
  errors: t.Array(ClickStackValidateWebhookResponseErrorsItemSchema, {
    description: 'Validation errors. Empty when valid is true.',
  }),
  normalized: t.Union([ClickStackValidateWebhookResponseNormalizedSchema, t.Null()]),
})

export const AssignedRoleSchema = t.Object({
  roleId: t.Optional(t.String({ format: 'uuid', description: 'Unique identifier of the role' })),
  roleName: t.Optional(t.String({ description: 'Human-readable name of the role' })),
  roleType: t.Optional(
    t.UnionEnum(['system', 'custom'], {
      description: 'Type of role: system (predefined) or custom (organization-defined)',
      default: undefined,
    }),
  ),
})

export const MemberSchema = t.Object({
  userId: t.Optional(
    t.String({
      description:
        'Unique user ID. If a user is a member in multiple organizations this ID will stay the same.',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of the member as set a personal user profile.' })),
  email: t.Optional(
    t.String({
      format: 'email',
      description: 'Email of the member as set in personal user profile.',
    }),
  ),
  role: t.Optional(
    t.UnionEnum(['admin', 'developer'], {
      description:
        'DEPRECATED. Use `assignedRoles` instead. Role of the member in the organization. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.',
      deprecated: true,
      default: undefined,
    }),
  ),
  joinedAt: t.Optional(
    t.Date({ description: 'Timestamp the member joined the organization. ISO-8601.' }),
  ),
  assignedRoles: t.Optional(
    t.Array(AssignedRoleSchema, {
      description: 'Custom roles and System roles assigned to this member',
    }),
  ),
})

export const InvitationSchema = t.Object({
  role: t.Optional(
    t.UnionEnum(['admin', 'developer'], {
      description:
        'DEPRECATED. Use `assignedRoles` instead. Role of the invited user in the organization. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect the role assignment that will be applied.',
      deprecated: true,
      default: undefined,
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique invitation ID.' })),
  email: t.Optional(
    t.String({
      format: 'email',
      description:
        'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
    }),
  ),
  createdAt: t.Optional(t.Date({ description: 'Invitation creation timestamp. ISO-8601.' })),
  expireAt: t.Optional(t.Date({ description: 'Timestamp the invitation expires. ISO-8601.' })),
  assignedRoles: t.Optional(
    t.Array(AssignedRoleSchema, {
      description:
        'Custom roles and System roles that will be assigned to the user when they accept the invitation',
    }),
  ),
})

export const LicenseSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique license ID.' })),
  name: t.Optional(t.String({ description: 'User-provided name for the license.' })),
  expiration: t.Optional(
    t.Date({
      description:
        "Expiration timestamp, inherited from the organization's licensing terms. Absent when the organization has no licensing terms configured. ISO-8601.",
    }),
  ),
  memory: t.Optional(t.String({ description: 'Memory reserved for license.' })),
  environmentFingerprint: t.Optional(
    t.String({ description: 'Environment fingerprint generated by private infrastructure.' }),
  ),
})

export const ScimEnterpriseManagerSchema = t.Object({
  value: t.Optional(
    t.String({ description: "The id of the SCIM resource representing the user's manager." }),
  ),
  displayName: t.Optional(t.String({ description: "The displayName of the user's manager." })),
})

export const ScimEnterpriseUserSchema = t.Object({
  employeeNumber: t.Optional(
    t.String({
      description:
        'Numeric or alphanumeric identifier assigned to a person, typically based on order of hire or association with an organization.',
    }),
  ),
  costCenter: t.Optional(t.String({ description: 'Identifies the name of a cost center.' })),
  organization: t.Optional(t.String({ description: 'Identifies the name of an organization.' })),
  division: t.Optional(t.String({ description: 'Identifies the name of a division.' })),
  department: t.Optional(t.String({ description: 'Identifies the name of a department.' })),
  manager: t.Optional(ScimEnterpriseManagerSchema),
})

export const ScimUserNameSchema = t.Object({
  formatted: t.Optional(
    t.String({ description: 'The full name, including all middle names, titles, and suffixes.' }),
  ),
  familyName: t.Optional(t.String({ description: 'The family name of the User.' })),
  givenName: t.Optional(t.String({ description: 'The given name of the User.' })),
  middleName: t.Optional(t.String({ description: 'The middle name(s) of the User.' })),
  honorificPrefix: t.Optional(
    t.String({ description: 'The honorific prefix(es) of the User, or title in some cultures.' }),
  ),
  honorificSuffix: t.Optional(t.String({ description: 'The honorific suffix(es) of the User.' })),
})

export const ScimUserEmailSchema = t.Object({
  value: t.String({ format: 'email', description: 'Email address value.' }),
  type: t.Optional(t.String({ description: 'Type of email (e.g., "work", "home").' })),
  primary: t.Optional(
    t.Boolean({ description: 'A Boolean value indicating the primary email address.' }),
  ),
})

export const ScimUserMetaSchema = t.Object({
  resourceType: t.String({ description: 'The name of the resource type of the resource.' }),
  created: t.Date({ description: 'The DateTime the Resource was added to the Service Provider.' }),
  lastModified: t.Date({
    description: 'The most recent DateTime the details of this Resource were updated.',
  }),
  location: t.Optional(t.String({ description: 'The URI of the resource being returned.' })),
})

export const ScimUserGroupSchema = t.Object({
  value: t.Optional(t.String({ description: 'The identifier of the group.' })),
  display: t.Optional(t.String({ description: 'A human-readable name for the group.' })),
  type: t.Optional(
    t.String({
      description: 'A label indicating the attribute\'s function (e.g., "direct" or "indirect").',
    }),
  ),
})

export const ScimUserRoleSchema = t.Object({
  value: t.Optional(
    t.String({
      description:
        'The value of a role; a string or label representing a collection of entitlements. No canonical types.',
    }),
  ),
  display: t.Optional(
    t.String({ description: 'A human-readable name, primarily used for display purposes.' }),
  ),
  type: t.Optional(t.String({ description: "A label indicating the attribute's function." })),
  primary: t.Optional(
    t.Boolean({ description: 'A Boolean value indicating the primary or preferred role.' }),
  ),
})

export const ScimUserEntitlementSchema = t.Object({
  value: t.Optional(t.String({ description: 'The value of an entitlement.' })),
  display: t.Optional(t.String({ description: 'A human-readable name for the entitlement.' })),
  type: t.Optional(t.String({ description: "A label indicating the attribute's function." })),
  primary: t.Optional(
    t.Boolean({ description: 'A Boolean value indicating the primary entitlement.' }),
  ),
})

export const ScimUserPhoneNumberSchema = t.Object({
  value: t.Optional(t.String({ description: 'Phone number value.' })),
  type: t.Optional(
    t.String({ description: 'Type of phone number (e.g., "work", "home", "mobile").' }),
  ),
  primary: t.Optional(
    t.Boolean({ description: 'A Boolean value indicating the preferred phone number.' }),
  ),
})

export const ScimUserImSchema = t.Object({
  value: t.Optional(t.String({ description: 'Instant messaging address.' })),
  type: t.Optional(
    t.String({
      description:
        'Type of IM address (e.g., "aim", "gtalk", "icq", "xmpp", "msn", "skype", "qq").',
    }),
  ),
  primary: t.Optional(
    t.Boolean({ description: 'A Boolean value indicating the preferred IM address.' }),
  ),
})

export const ScimUserPhotoSchema = t.Object({
  value: t.Optional(t.String({ description: 'URL of a photo of the User.' })),
  type: t.Optional(t.String({ description: 'Type of photo (e.g., "photo", "thumbnail").' })),
  primary: t.Optional(
    t.Boolean({ description: 'A Boolean value indicating the preferred photo.' }),
  ),
})

export const ScimUserAddressSchema = t.Object({
  formatted: t.Optional(
    t.String({
      description: 'The full mailing address, formatted for display or use with a mailing label.',
    }),
  ),
  streetAddress: t.Optional(t.String({ description: 'The full street address component.' })),
  locality: t.Optional(t.String({ description: 'The city or locality component.' })),
  region: t.Optional(t.String({ description: 'The state or region component.' })),
  postalCode: t.Optional(t.String({ description: 'The zip code or postal code component.' })),
  country: t.Optional(t.String({ description: 'The country name component.' })),
  type: t.Optional(t.String({ description: 'Type of address (e.g., "work", "home", "other").' })),
  primary: t.Optional(
    t.Boolean({ description: 'A Boolean value indicating the preferred mailing address.' }),
  ),
})

export const ScimX509CertificateSchema = t.Object({
  value: t.Optional(t.String({ description: 'The value of a X.509 certificate.' })),
})

export const ScimUserSchema = t.Object({
  schemas: t.Array(t.String(), {
    example: ['urn:ietf:params:scim:schemas:core:2.0:User'],
    description: 'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
  }),
  id: t.String({
    example: 'samlp|b7a3c2d1-4e5f-6a7b-8c9d-0e1f2a3b4c5d|user@example.com',
    description: 'Unique identifier for the SCIM resource. Returned by the server.',
  }),
  externalId: t.Optional(
    t.String({
      example: 'ext-user-001',
      description:
        'A String that is an identifier for the resource as defined by the provisioning client.',
    }),
  ),
  userName: t.String({
    example: 'user@example.com',
    description:
      'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
  }),
  name: ScimUserNameSchema,
  displayName: t.Optional(
    t.String({ description: 'The name of the User, suitable for display to end-users.' }),
  ),
  nickName: t.Optional(
    t.String({ description: 'The casual way to address the user in real life.' }),
  ),
  profileUrl: t.Optional(
    t.String({
      description:
        "A fully qualified URL pointing to a page representing the User's online profile.",
    }),
  ),
  title: t.Optional(t.String({ description: 'The User\'s title, such as "Vice President".' })),
  userType: t.Optional(
    t.String({ description: 'Identifies the relationship between the organization and the user.' }),
  ),
  preferredLanguage: t.Optional(
    t.String({
      description: 'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
    }),
  ),
  locale: t.Optional(
    t.String({
      description:
        'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
    }),
  ),
  timezone: t.Optional(
    t.String({
      description:
        'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
    }),
  ),
  active: t.Boolean({
    description: "A Boolean value indicating the User's administrative status.",
  }),
  emails: t.Array(ScimUserEmailSchema, { description: 'Email addresses for the user.' }),
  phoneNumbers: t.Optional(
    t.Array(ScimUserPhoneNumberSchema, { description: 'Phone numbers for the User.' }),
  ),
  ims: t.Optional(
    t.Array(ScimUserImSchema, { description: 'Instant messaging addresses for the User.' }),
  ),
  photos: t.Optional(t.Array(ScimUserPhotoSchema, { description: 'URLs of photos of the User.' })),
  addresses: t.Optional(
    t.Array(ScimUserAddressSchema, { description: 'Physical mailing addresses for the User.' }),
  ),
  groups: t.Optional(
    t.Array(ScimUserGroupSchema, {
      description:
        'A list of groups to which the user belongs, either through direct membership, through nested groups, or dynamically calculated.',
    }),
  ),
  entitlements: t.Optional(
    t.Array(ScimUserEntitlementSchema, {
      description: 'A list of entitlements for the user that represent a thing the user has.',
    }),
  ),
  roles: t.Optional(
    t.Array(ScimUserRoleSchema, {
      description:
        'A list of roles for the user that collectively represent who the user is, e.g. "Student", "Faculty". No vocabulary or syntax is specified; role value is a string or label representing a collection of entitlements. RFC 7643.',
    }),
  ),
  x509Certificates: t.Optional(
    t.Array(ScimX509CertificateSchema, {
      description: 'A list of certificates issued to the User.',
    }),
  ),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
    t.Optional(ScimEnterpriseUserSchema),
  meta: ScimUserMetaSchema,
})

export const ScimUserPostRequestSchema = t.Object({
  schemas: t.Array(t.String(), {
    example: ['urn:ietf:params:scim:schemas:core:2.0:User'],
    description: 'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
  }),
  id: t.Optional(
    t.String({
      description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
    }),
  ),
  meta: t.Optional(ScimUserMetaSchema),
  userName: t.String({
    example: 'user@example.com',
    description:
      'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
  }),
  externalId: t.Optional(
    t.String({
      example: 'ext-user-001',
      description:
        'A String that is an identifier for the resource as defined by the provisioning client.',
    }),
  ),
  name: t.Optional(ScimUserNameSchema),
  displayName: t.Optional(
    t.String({ description: 'The name of the User, suitable for display to end-users.' }),
  ),
  nickName: t.Optional(
    t.String({ description: 'The casual way to address the user in real life.' }),
  ),
  profileUrl: t.Optional(
    t.String({
      description:
        "A fully qualified URL pointing to a page representing the User's online profile.",
    }),
  ),
  title: t.Optional(t.String({ description: 'The User\'s title, such as "Vice President".' })),
  userType: t.Optional(
    t.String({ description: 'Identifies the relationship between the organization and the user.' }),
  ),
  preferredLanguage: t.Optional(
    t.String({
      description: 'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
    }),
  ),
  locale: t.Optional(
    t.String({
      description:
        'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
    }),
  ),
  timezone: t.Optional(
    t.String({
      description:
        'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
    }),
  ),
  active: t.Optional(
    t.Boolean({
      description:
        "A Boolean value indicating the User's administrative status. Defaults to true if not specified.",
    }),
  ),
  password: t.Optional(
    t.String({
      description: "The User's cleartext password. Write-only; never returned in responses.",
    }),
  ),
  emails: t.Array(ScimUserEmailSchema, { description: 'Email addresses for the user.' }),
  phoneNumbers: t.Optional(
    t.Array(ScimUserPhoneNumberSchema, { description: 'Phone numbers for the User.' }),
  ),
  ims: t.Optional(
    t.Array(ScimUserImSchema, { description: 'Instant messaging addresses for the User.' }),
  ),
  photos: t.Optional(t.Array(ScimUserPhotoSchema, { description: 'URLs of photos of the User.' })),
  addresses: t.Optional(
    t.Array(ScimUserAddressSchema, { description: 'Physical mailing addresses for the User.' }),
  ),
  groups: t.Optional(
    t.Array(ScimUserGroupSchema, {
      description:
        'A list of groups to which the user belongs. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    }),
  ),
  entitlements: t.Optional(
    t.Array(ScimUserEntitlementSchema, {
      description: 'A list of entitlements for the user that represent a thing the user has.',
    }),
  ),
  roles: t.Optional(
    t.Array(ScimUserRoleSchema, {
      description:
        'A list of roles for the user. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    }),
  ),
  x509Certificates: t.Optional(
    t.Array(ScimX509CertificateSchema, {
      description: 'A list of certificates issued to the User.',
    }),
  ),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
    t.Optional(ScimEnterpriseUserSchema),
})

export const ScimListResponseSchema = t.Object({
  schemas: t.Array(t.String(), {
    description: 'Must be ["urn:ietf:params:scim:api:messages:2.0:ListResponse"].',
  }),
  totalResults: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of results matching the query.',
  }),
  startIndex: t.Integer({
    maximum: 9007199254740991,
    description: '1-based index of the first result in the current set.',
  }),
  itemsPerPage: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of resources returned in this response.',
  }),
  Resources: t.Array(ScimUserSchema, { description: 'Array of SCIM User resources.' }),
})

export const ScimPatchOperationSchema = t.Object({
  op: t.UnionEnum(['add', 'replace', 'remove'], {
    example: 'replace',
    description: 'The operation to perform.',
    default: undefined,
  }),
  path: t.Optional(t.String({ description: 'Target attribute path (e.g. "active", "userName").' })),
  value: t.Optional(t.String({ description: 'New value for the attribute.' })),
})

export const ScimGroupMetaSchema = t.Object({
  resourceType: t.String({ description: 'Always "Group".' }),
  created: t.Date({ description: 'DateTime the Group was created.' }),
  lastModified: t.Date({ description: 'DateTime the Group was last modified.' }),
  location: t.Optional(t.String({ description: 'The URI of this Group resource.' })),
})

export const ScimPatchOpSchema = t.Object({
  schemas: t.Array(t.String(), {
    description: 'Must include "urn:ietf:params:scim:api:messages:2.0:PatchOp".',
  }),
  Operations: t.Array(ScimPatchOperationSchema, {
    description: 'List of PATCH operations to apply.',
  }),
  id: t.Optional(
    t.String({
      description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
    }),
  ),
  meta: t.Optional(
    t.Union([ScimUserMetaSchema, ScimGroupMetaSchema], {
      description: 'Server-assigned metadata echoed back by the IdP. Ignored on write.',
    }),
  ),
})

export const ScimUserPutRequestSchema = t.Object({
  schemas: t.Array(t.String(), {
    example: ['urn:ietf:params:scim:schemas:core:2.0:User'],
    description: 'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
  }),
  id: t.Optional(
    t.String({
      description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
    }),
  ),
  meta: t.Optional(ScimUserMetaSchema),
  userName: t.String({
    example: 'user@example.com',
    description:
      'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
  }),
  externalId: t.Optional(
    t.String({
      example: 'ext-user-001',
      description:
        'A String that is an identifier for the resource as defined by the provisioning client.',
    }),
  ),
  name: t.Optional(ScimUserNameSchema),
  displayName: t.Optional(
    t.String({ description: 'The name of the User, suitable for display to end-users.' }),
  ),
  nickName: t.Optional(
    t.String({ description: 'The casual way to address the user in real life.' }),
  ),
  profileUrl: t.Optional(
    t.String({
      description:
        "A fully qualified URL pointing to a page representing the User's online profile.",
    }),
  ),
  title: t.Optional(t.String({ description: 'The User\'s title, such as "Vice President".' })),
  userType: t.Optional(
    t.String({ description: 'Identifies the relationship between the organization and the user.' }),
  ),
  preferredLanguage: t.Optional(
    t.String({
      description: 'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
    }),
  ),
  locale: t.Optional(
    t.String({
      description:
        'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
    }),
  ),
  timezone: t.Optional(
    t.String({
      description:
        'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
    }),
  ),
  active: t.Optional(
    t.Boolean({
      description:
        "A Boolean value indicating the User's administrative status. Defaults to true if not specified.",
    }),
  ),
  password: t.Optional(
    t.String({
      description: "The User's cleartext password. Write-only; never returned in responses.",
    }),
  ),
  emails: t.Array(ScimUserEmailSchema, { description: 'Email addresses for the user.' }),
  phoneNumbers: t.Optional(
    t.Array(ScimUserPhoneNumberSchema, { description: 'Phone numbers for the User.' }),
  ),
  ims: t.Optional(
    t.Array(ScimUserImSchema, { description: 'Instant messaging addresses for the User.' }),
  ),
  photos: t.Optional(t.Array(ScimUserPhotoSchema, { description: 'URLs of photos of the User.' })),
  addresses: t.Optional(
    t.Array(ScimUserAddressSchema, { description: 'Physical mailing addresses for the User.' }),
  ),
  groups: t.Optional(
    t.Array(ScimUserGroupSchema, {
      description:
        'A list of groups to which the user belongs. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    }),
  ),
  entitlements: t.Optional(
    t.Array(ScimUserEntitlementSchema, {
      description: 'A list of entitlements for the user that represent a thing the user has.',
    }),
  ),
  roles: t.Optional(
    t.Array(ScimUserRoleSchema, {
      description:
        'A list of roles for the user. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    }),
  ),
  x509Certificates: t.Optional(
    t.Array(ScimX509CertificateSchema, {
      description: 'A list of certificates issued to the User.',
    }),
  ),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
    t.Optional(ScimEnterpriseUserSchema),
})

export const ScimGroupMemberSchema = t.Object({
  value: t.String({ description: 'The identifier of the member (user ID).' }),
  display: t.Optional(t.String({ description: 'A human-readable name for the member.' })),
  type: t.Optional(t.String({ description: 'Indicates the type of resource, typically "User".' })),
})

export const ScimGroupSchema = t.Object({
  schemas: t.Array(t.String(), {
    example: ['urn:ietf:params:scim:schemas:core:2.0:Group'],
    description: 'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
  }),
  id: t.String({
    format: 'uuid',
    description: 'Unique identifier for this Group (corresponds to Role ID).',
  }),
  externalId: t.Optional(
    t.String({ description: 'Identifier for the resource as defined by the provisioning client.' }),
  ),
  displayName: t.String({ description: 'Human-readable name for the Group. Maps to Role name.' }),
  members: t.Optional(t.Array(ScimGroupMemberSchema, { description: 'Members of the Group.' })),
  meta: ScimGroupMetaSchema,
})

export const ScimGroupPostRequestSchema = t.Object({
  schemas: t.Array(t.String(), {
    example: ['urn:ietf:params:scim:schemas:core:2.0:Group'],
    description: 'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
  }),
  externalId: t.Optional(
    t.String({ description: 'Identifier for the resource as defined by the provisioning client.' }),
  ),
  displayName: t.String({ description: 'Human-readable name for the Group. Maps to Role name.' }),
  members: t.Optional(t.Array(ScimGroupMemberSchema, { description: 'Members of the Group.' })),
  id: t.Optional(
    t.String({
      description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
    }),
  ),
  meta: t.Optional(ScimGroupMetaSchema),
})

export const ScimGroupPutRequestSchema = t.Object({
  schemas: t.Array(t.String(), {
    example: ['urn:ietf:params:scim:schemas:core:2.0:Group'],
    description: 'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
  }),
  externalId: t.Optional(
    t.String({ description: 'Identifier for the resource as defined by the provisioning client.' }),
  ),
  displayName: t.String({ description: 'Human-readable name for the Group. Maps to Role name.' }),
  members: t.Optional(t.Array(ScimGroupMemberSchema, { description: 'Members of the Group.' })),
  id: t.Optional(
    t.String({
      description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
    }),
  ),
  meta: t.Optional(ScimGroupMetaSchema),
})

export const ScimGroupListResponseSchema = t.Object({
  schemas: t.Array(t.String(), {
    description: 'Must be ["urn:ietf:params:scim:api:messages:2.0:ListResponse"].',
  }),
  totalResults: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of Groups matching the query.',
  }),
  startIndex: t.Integer({
    maximum: 9007199254740991,
    description: '1-based index of the first result in the current set.',
  }),
  itemsPerPage: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of resources returned in this response.',
  }),
  Resources: t.Array(ScimGroupSchema, { description: 'Array of SCIM Group resources.' }),
})

export const ScimBooleanFeatureSchema = t.Object({
  supported: t.Boolean({ description: 'Whether the feature is supported.' }),
})

export const ScimServiceProviderConfigPatchSchema = t.Object({
  supported: t.Boolean({ description: 'Whether PATCH is supported.' }),
})

export const ScimServiceProviderConfigBulkSchema = t.Object({
  supported: t.Boolean({ description: 'Whether bulk operations are supported.' }),
  maxOperations: t.Integer({
    maximum: 9007199254740991,
    description: 'Maximum number of bulk operations per request.',
  }),
  maxPayloadSize: t.Integer({
    maximum: 9007199254740991,
    description: 'Maximum payload size for bulk requests in bytes.',
  }),
})

export const ScimServiceProviderConfigFilterSchema = t.Object({
  supported: t.Boolean({ description: 'Whether filter is supported.' }),
  maxResults: t.Integer({
    maximum: 9007199254740991,
    description: 'Maximum number of results per filter query.',
  }),
})

export const ScimAuthenticationSchemeSchema = t.Object({
  type: t.String({
    description: 'The authentication scheme type (e.g., "httpbasic", "oauthbearertoken").',
  }),
  name: t.String({ description: 'The common authentication scheme name.' }),
  description: t.String({ description: 'A description of the authentication scheme.' }),
  specUri: t.Optional(
    t.String({ description: 'An HTTP-addressable URL pointing to the scheme specification.' }),
  ),
  primary: t.Optional(
    t.Boolean({ description: 'A Boolean value indicating the primary authentication scheme.' }),
  ),
})

export const ScimServiceProviderConfigMetaSchema = t.Object({
  resourceType: t.String({ description: 'The resource type of this resource.' }),
  location: t.String({ description: 'The URI of this resource.' }),
})

export const ScimServiceProviderConfigSchema = t.Object({
  schemas: t.Array(t.String(), { description: 'SCIM schema URIs.' }),
  documentationUri: t.Optional(t.String({ description: 'URI of the service documentation.' })),
  patch: ScimServiceProviderConfigPatchSchema,
  bulk: ScimServiceProviderConfigBulkSchema,
  filter: ScimServiceProviderConfigFilterSchema,
  changePassword: ScimBooleanFeatureSchema,
  sort: ScimBooleanFeatureSchema,
  etag: ScimBooleanFeatureSchema,
  authenticationSchemes: t.Array(ScimAuthenticationSchemeSchema, {
    description: 'Supported authentication schemes.',
  }),
  meta: ScimServiceProviderConfigMetaSchema,
})

export const ScimSchemaExtensionSchema = t.Object({
  schema: t.String({ description: 'The URI of a schema extension.' }),
  required: t.Boolean({ description: 'Whether the schema extension is required.' }),
})

export const ScimResourceTypeMetaSchema = t.Object({
  resourceType: t.String({ description: 'The resource type.' }),
  location: t.String({ description: 'The URI of this resource.' }),
})

export const ScimResourceTypeSchema = t.Object({
  schemas: t.Array(t.String(), { description: 'SCIM schema URIs.' }),
  id: t.String({ description: 'The resource type ID.' }),
  name: t.String({ description: 'The resource type name.' }),
  endpoint: t.String({ description: 'The endpoint path for this resource type.' }),
  description: t.String({ description: 'A description of the resource type.' }),
  schema: t.String({ description: 'The primary schema URI for this resource type.' }),
  schemaExtensions: t.Array(ScimSchemaExtensionSchema, {
    description: 'Optional schema extensions for this resource type.',
  }),
  meta: ScimResourceTypeMetaSchema,
})

export const ScimResourceTypeListResponseSchema = t.Object({
  schemas: t.Array(t.String(), { description: 'SCIM schema URIs.' }),
  totalResults: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of resource types.',
  }),
  itemsPerPage: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of resources per page.',
  }),
  startIndex: t.Integer({ maximum: 9007199254740991, description: '1-based start index.' }),
  Resources: t.Array(ScimResourceTypeSchema, {
    description: 'Array of resource type definitions.',
  }),
})

export const ScimSchemaMetaSchema = t.Object({
  resourceType: t.String({ description: 'The resource type.' }),
  location: t.String({ description: 'The URI of this schema.' }),
})

export const ScimSchemaAttributeSchema = t.Recursive((Self) =>
  t.Object({
    name: t.String({ description: 'The attribute name.' }),
    type: t.String({ description: 'The attribute type (e.g., "string", "boolean", "complex").' }),
    subAttributes: t.Optional(
      t.Array(Self, { description: 'Sub-attributes for complex attributes.' }),
    ),
    multiValued: t.Boolean({ description: 'Whether the attribute can have multiple values.' }),
    description: t.String({ description: 'A human-readable description of the attribute.' }),
    required: t.Boolean({ description: 'Whether the attribute is required.' }),
    caseExact: t.Optional(
      t.Boolean({ description: 'Whether the string attribute is case sensitive.' }),
    ),
    mutability: t.String({
      description: 'The circumstances under which the value of the attribute can be (re)defined.',
    }),
    returned: t.String({
      description: 'The circumstances under which an attribute and associated values are returned.',
    }),
    uniqueness: t.Optional(
      t.String({
        description: 'How the service provider enforces uniqueness of attribute values.',
      }),
    ),
    referenceTypes: t.Optional(
      t.Array(t.String(), { description: 'A multi-valued array of JSON strings.' }),
    ),
    canonicalValues: t.Optional(
      t.Array(t.String(), {
        description: 'A collection of suggested canonical values that MAY be used.',
      }),
    ),
  }),
)

export const ScimSchemaSchema = t.Object({
  schemas: t.Array(t.String(), { description: 'SCIM schema URIs.' }),
  id: t.String({ description: 'The unique URI of the schema.' }),
  name: t.String({ description: 'The schema name.' }),
  description: t.String({ description: 'A description of the schema.' }),
  attributes: t.Array(ScimSchemaAttributeSchema, {
    description: 'Service provider attributes comprising the schema.',
  }),
  meta: ScimSchemaMetaSchema,
})

export const ScimSchemaListResponseSchema = t.Object({
  schemas: t.Array(t.String(), { description: 'SCIM schema URIs.' }),
  totalResults: t.Integer({ maximum: 9007199254740991, description: 'Total number of schemas.' }),
  itemsPerPage: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of schemas per page.',
  }),
  startIndex: t.Integer({ maximum: 9007199254740991, description: '1-based start index.' }),
  Resources: t.Array(ScimSchemaSchema, { description: 'Array of schema definitions.' }),
})

export const ApiKeySchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique API key ID.' })),
  name: t.Optional(t.String({ description: 'Name of the key' })),
  state: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: "State of the key: 'enabled', 'disabled'.",
      default: undefined,
    }),
  ),
  roles: t.Optional(
    t.Array(t.UnionEnum(['admin', 'developer', 'query_endpoints'], { default: undefined }), {
      description:
        'DEPRECATED. Use `assignedRoles` instead. List of roles assigned to the key. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.',
      deprecated: true,
    }),
  ),
  assignedRoles: t.Optional(
    t.Array(AssignedRoleSchema, {
      description: 'Custom roles and System roles assigned to this API key',
    }),
  ),
  keySuffix: t.Optional(t.String({ description: 'Last 4 letters of the key.' })),
  createdAt: t.Optional(t.Date({ description: 'Timestamp the key was created. ISO-8601.' })),
  expireAt: t.Optional(
    t.Union([
      t.Date({
        description:
          'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
      }),
      t.Null(),
    ]),
  ),
  usedAt: t.Optional(
    t.Date({
      description:
        'Timestamp the key was used last time, with one-minute precision. If not present the key was never used. ISO-8601.',
    }),
  ),
  ipAccessList: t.Optional(
    t.Array(IpAccessListEntrySchema, {
      description: 'List of IP addresses allowed to access the API using this key',
    }),
  ),
})

export const ApiKeyHashDataSchema = t.Object({
  keyIdHash: t.Optional(t.String({ description: 'Hash of the key ID. ' })),
  keyIdSuffix: t.Optional(
    t.String({
      description:
        'Last 4 digits of the key ID. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
    }),
  ),
  keySecretHash: t.Optional(
    t.String({
      description:
        'Hash of the key secret. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
    }),
  ),
})

export const ByocCustomerAuthorizedAccessSchema = t.Object({
  mode: t.String({
    example: 'window',
    description:
      'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. When the setting has never been configured this is `always`, the data plane default',
  }),
  startTimestamp: t.Optional(
    t.Date({
      description: 'Start of the access window. ISO-8601. Present only when `mode` is `window`',
    }),
  ),
  durationSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 14400,
      description:
        'Length of the access window in seconds, counted from `startTimestamp`. Present only when `mode` is `window`',
    }),
  ),
  allowed: t.Boolean({
    description:
      'Whether the data plane currently allows ClickHouse personnel access, evaluated at the time of the request',
  }),
  windowEndTimestamp: t.Optional(
    t.Date({
      description:
        'End of the current access window. ISO-8601. Present only while access is allowed until a deadline',
    }),
  ),
})

export const ByocCustomerAuthorizedAccessPatchRequestSchema = t.Object({
  mode: t.String({
    example: 'window',
    description:
      'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. `always` allows access, `never` denies it, and `window` allows it during a single time window described by `startTimestamp` and `durationSeconds`',
  }),
  startTimestamp: t.Optional(
    t.Date({
      description:
        'Start of the access window. ISO-8601. Required when `mode` is `window`, not allowed otherwise',
    }),
  ),
  durationSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 14400,
      description:
        'Length of the access window in seconds, from 1 to 172800 (48 hours). Required when `mode` is `window`, not allowed otherwise',
    }),
  ),
})

export const WhoamiOrganizationSchema = t.Object({
  organizationId: t.String({
    format: 'uuid',
    description: 'ID of the organization the user belongs to.',
  }),
  organizationName: t.String({ description: 'Name of the organization.' }),
})

export const WhoamiUserSchema = t.Object({
  actorType: t.Literal('user', {
    description: 'Discriminator identifying the caller as a user (JWT or clickhousectl token).',
  }),
  userId: t.String({ format: 'uuid', description: 'Unique ID of the user.' }),
  email: t.String({ format: 'email', description: 'Email address of the user.' }),
  name: t.String({ description: 'Full name of the user.' }),
  organizations: t.Array(WhoamiOrganizationSchema, {
    description: 'Organizations the user belongs to.',
  }),
})

export const WhoamiApiKeySchema = t.Object({
  actorType: t.Literal('apiKey', {
    description: 'Discriminator identifying the caller as an organization API key.',
  }),
  keyId: t.String({ description: 'Unique ID of the API key.' }),
  name: t.String({ description: 'Name of the API key.' }),
  organizationId: t.String({
    format: 'uuid',
    description: 'ID of the organization that owns the API key.',
  }),
})

export const WhoamiSchema = t.Union([WhoamiUserSchema, WhoamiApiKeySchema])

export const NotificationSettingSchema = t.Object({
  type: t.String({
    example: 'service_backup_failed',
    description:
      'Notification type the setting applies to, named as in [List notification types](#tag/Notifications/operation/notificationTypesGetList). New types are added over time, so treat this as an open set.',
  }),
  resourceType: t.String({
    example: 'service',
    description:
      'Kind of resource `resourceId` identifies. Current values: service, organization, clickpipe, postgres. New values may be added over time. [List notification types](#tag/Notifications/operation/notificationTypesGetList) reports the same value for every notification of a given type.',
  }),
  resourceId: t.String({
    description:
      'ID of the resource the setting applies to, of the kind `resourceType` gives. Settings that apply to the organization itself, such as billing notifications, carry the organization ID.',
  }),
  channelType: t.String({
    example: 'email',
    description: "Delivery channel the setting applies to. One of 'ui', 'email'.",
  }),
  effect: t.String({
    example: 'disabled',
    description:
      "Whether the member receives this notification on this channel for this resource. One of 'enabled', 'disabled'.",
  }),
})

export const NotificationSettingRuleSchema = t.Object({
  effect: t.String({
    example: 'enabled',
    description:
      "What the rule does to the settings it names. One of 'enabled', 'disabled', 'inherit'. 'inherit' removes the setting, so the notification follows the platform default for the member's role again, whoever set it.",
  }),
  notifications: t.Array(t.String(), {
    minItems: 1,
    example: ['service_backup_failed'],
    description:
      'Notification types the rule applies to, named as in [List notification types](#tag/Notifications/operation/notificationTypesGetList).',
  }),
  resources: t.Array(t.String(), {
    minItems: 1,
    description:
      'IDs of the resources the rule applies to, of the kind each notification type reports as its `resourceType`. Name every ID: there are no wildcards, and a rule covers no resource created afterwards. Notification types that apply to the organization itself, such as billing, take the organization ID.',
  }),
  channels: t.Optional(
    t.Array(t.String(), {
      example: ['ui', 'email'],
      description:
        "Delivery channels the rule applies to. One of 'ui', 'email'. Omit to apply the rule to every channel.",
    }),
  ),
})

export const MemberNotificationSettingsPatchResponseSchema = t.Object({
  settings: t.Array(NotificationSettingSchema, {
    description:
      "The member's settings for what the request addressed, after the change. A setting the request set to 'inherit' is absent, because it no longer exists.",
  }),
})

export const NotificationTypeSchema = t.Object({
  name: t.String({
    example: 'service_backup_failed',
    description: 'Stable identifier of the notification type. Never renamed or reused.',
  }),
  title: t.String({
    example: 'Backup failed',
    description: 'Human-readable name of the notification type.',
  }),
  description: t.Optional(
    t.String({
      description:
        'Longer explanation of what the notification reports. Omitted for types that have none.',
    }),
  ),
  category: t.String({
    example: 'service',
    description:
      'Broad grouping the notification type belongs to. Current values: billing, service, clickpipe, postgres. New values may be added over time.',
  }),
  severity: t.UnionEnum(['info', 'warning', 'critical'], {
    example: 'warning',
    description: 'Relative importance of notifications of this type.',
    default: undefined,
  }),
  resourceType: t.String({
    example: 'service',
    description:
      'Kind of resource a notification of this type is about. Current values: service, organization, clickpipe, postgres. New values may be added over time.',
  }),
  isConfigurable: t.Boolean({
    description:
      'Whether the per-role delivery default can be changed. When false the role default is frozen; this does not mean the notification is always delivered.',
  }),
  isAvailable: t.Boolean({
    description:
      'False when the caller lacks the permission this type requires. The type is still returned, just flagged.',
  }),
})

export const PublicPreviewSchema = t.Object({
  id: t.String({ example: 'preview-id', description: 'Stable identifier of the preview feature.' }),
  name: t.String({ description: 'Name of the preview feature.' }),
  description: t.String({ description: 'What the preview feature does.' }),
  docsUrl: t.String({
    example: 'https://clickhouse.com/docs',
    description: 'Link to the documentation of the preview feature.',
  }),
  enabled: t.Boolean({ description: 'Whether the preview feature is on for the organization.' }),
  canToggle: t.Boolean({
    description: 'Whether the caller may switch the preview feature on or off.',
  }),
})

export const OrganizationQuotaSchema = t.Object({
  quotaCode: t.UnionEnum(
    [
      'services-per-organization',
      'postgres-services-per-organization',
      'replicas-per-warehouse',
      'api-keys-per-organization',
    ],
    {
      example: 'services-per-organization',
      description: 'Stable identifier of the quota. Use it to request a single quota by code.',
      default: undefined,
    },
  ),
  name: t.String({
    example: 'Services per organization',
    description: 'Human-readable name of the quota.',
  }),
  description: t.String({
    description: 'Explanation of the resource the quota limits and how the limit is applied.',
  }),
  scope: t.UnionEnum(['organization', 'warehouse'], {
    example: 'organization',
    description:
      'Granularity at which the limit is applied. For example, `replicas-per-warehouse` is an organization-wide setting that limits each warehouse individually.',
    default: undefined,
  }),
  value: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    example: 20,
    description:
      'Limit currently applied to the organization, including any adjustments made for the organization. The value can change when the billing status of the organization changes.',
  }),
  usage: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 3,
      description:
        'Current consumption of the quota. Omitted for quotas that do not report usage. Usage can exceed `value` when a limit was lowered after resources were created; existing resources are not affected.',
    }),
  ),
  adjustable: t.Boolean({
    description:
      'Whether the limit can be raised for the organization by contacting ClickHouse support.',
  }),
})

export const ServiceProfileSchema = t.Object({
  profile: t.Optional(
    t.String({
      description:
        "Profile name to pass as `profile` when creating a service (e.g. 'v1-standard-byoc-4').",
    }),
  ),
  cpuCores: t.Optional(
    t.Number({
      description:
        "Number of vCPUs per replica. For v2-default, ignore this value: a Gen 2 service's size is set by the minReplicaMemoryGb and maxReplicaMemoryGb you send when creating or scaling it, not by the profile.",
    }),
  ),
  memoryGi: t.Optional(
    t.Number({
      description:
        "Memory per replica in GiB. A BYOC service pinned to this profile must send minReplicaMemoryGb and maxReplicaMemoryGb equal to this value. A BYOC service that scales vertically (no profile, minReplicaMemoryGb lower than maxReplicaMemoryGb) takes both bounds from the memoryGi values in this list. For v2-default, ignore this value: a Gen 2 service's size is set by the minReplicaMemoryGb and maxReplicaMemoryGb you send when creating or scaling it, not by the profile.",
    }),
  ),
})

export const ActiveBalanceSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique ID of the prepaid balance.' })),
  remainingPrepaidCredits: t.Optional(
    t.Number({
      description: 'Remaining credits available on this balance, in ClickHouse Credits (CHCs).',
    }),
  ),
  totalAmount: t.Optional(
    t.Number({
      description: 'Total credits granted on this balance, in ClickHouse Credits (CHCs).',
    }),
  ),
  amountSpent: t.Optional(
    t.Number({ description: 'Credits spent from this balance, in ClickHouse Credits (CHCs).' }),
  ),
  startDate: t.Optional(
    t.Date({ description: 'Date the balance became active. ISO-8601, based on the UTC timezone.' }),
  ),
  expirationDate: t.Optional(
    t.Date({ description: 'Date the balance expires. ISO-8601, based on the UTC timezone.' }),
  ),
})

export const ActiveBalancesSchema = t.Object({
  totalRemainingPrepaidCredits: t.Optional(
    t.Number({
      description:
        'Total remaining credits across all active prepaid balances, in ClickHouse Credits (CHCs).',
    }),
  ),
  prepaidBalances: t.Optional(
    t.Array(ActiveBalanceSchema, {
      description: 'List of active prepaid balances for the organization.',
    }),
  ),
})

export const CreditBalanceSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique ID of the balance.' })),
  type: t.Optional(
    t.UnionEnum(['prepaid', 'trial'], { description: 'Type of the balance.', default: undefined }),
  ),
  remainingCredits: t.Optional(
    t.Number({
      description: 'Remaining credits available on this balance, in ClickHouse Credits (CHCs).',
    }),
  ),
  totalAmount: t.Optional(
    t.Number({
      description: 'Total credits granted on this balance, in ClickHouse Credits (CHCs).',
    }),
  ),
  amountSpent: t.Optional(
    t.Number({ description: 'Credits spent from this balance, in ClickHouse Credits (CHCs).' }),
  ),
  startDate: t.Optional(
    t.Date({ description: 'Date the balance became active. ISO-8601, based on the UTC timezone.' }),
  ),
  expirationDate: t.Optional(
    t.Date({ description: 'Date the balance expires. ISO-8601, based on the UTC timezone.' }),
  ),
})

export const CreditBalancesSchema = t.Object({
  totalRemainingCredits: t.Optional(
    t.Number({
      description:
        'Total remaining credits across all active balances, in ClickHouse Credits (CHCs).',
    }),
  ),
  balances: t.Optional(
    t.Array(CreditBalanceSchema, {
      description:
        'List of active balances for the organization. Empty when the organization has none.',
    }),
  ),
})

export const InferenceUsageCostMetricSchema = t.Object({
  metric: t.Optional(
    t.String({
      example: 'cache_write_5m',
      description:
        'Name of the metric: `input`, `output`, `cache_read`, `cache_write_5m`, `cache_write_30m` or `cache_write_1h`. New values can appear.',
    }),
  ),
  tokensMillions: t.Optional(
    t.Number({
      description: 'Number of tokens used, in millions. For example, 1.5 means 1,500,000 tokens.',
    }),
  ),
  pricePerMillionTokensCHC: t.Optional(
    t.Number({
      description:
        'Average price per million tokens in ClickHouse Credits (CHCs): `totalCHC` divided by `tokensMillions`. It is an average because one model can have more than one price. Zero when no tokens were used.',
    }),
  ),
  totalCHC: t.Optional(
    t.Number({ description: 'Cost of the tokens used in ClickHouse Credits (CHCs).' }),
  ),
})

export const InferenceUsageCostRecordSchema = t.Object({
  date: t.Optional(
    t.Date({
      example: '2026-10-01',
      description: 'Date of the usage. ISO-8601 date, based on the UTC timezone.',
    }),
  ),
  provider: t.Optional(t.String({ example: 'anthropic', description: 'Provider of the model.' })),
  model: t.Optional(
    t.String({
      example: 'claude-opus-4-8',
      description: 'ID of the model. This is the raw model ID; `modelName` has the display name.',
    }),
  ),
  modelName: t.Optional(
    t.String({
      example: 'Claude Opus 4.8',
      description:
        'Display name of the model, as the usage page and the usage statement CSV show it.',
    }),
  ),
  metrics: t.Optional(
    t.Array(InferenceUsageCostMetricSchema, {
      description: 'Usage and cost for each metric that has usage. The costs add up to `totalCHC`.',
    }),
  ),
  totalCHC: t.Optional(
    t.Number({
      description: 'Total cost of usage in ClickHouse Credits (CHCs) for this model on this date.',
    }),
  ),
  locked: t.Optional(
    t.Boolean({
      description:
        'When true, the record is immutable. Unlocked records are subject to change until locked.',
    }),
  ),
})

export const InferenceUsageCostSchema = t.Object({
  grandTotalCHC: t.Optional(
    t.Number({
      description: 'Grand total cost of AI inference usage in ClickHouse Credits (CHCs).',
    }),
  ),
  costs: t.Optional(
    t.Array(InferenceUsageCostRecordSchema, {
      description:
        'List of AI inference usage cost records, one per day, provider and model. Empty when the organization has no usage.',
    }),
  ),
})

export const ServiceClickhouseSettingValueSchema = t.Union(
  [t.String(), t.Integer({ maximum: 9007199254740991 })],
  {
    example: '26.2',
    description:
      'Setting value in its native JSON type. Use the settings schema endpoint for per-setting constraints.',
  },
)

export const ServiceClickhouseSettingsMapSchema = t.Record(
  t.String(),
  ServiceClickhouseSettingValueSchema,
  {
    minProperties: 1,
    example: { compatibility: '26.2', max_query_size: 262144 },
    description:
      'Nonempty object mapping configurable setting names to their values. Use DELETE to reset a setting.',
  },
)

export const ServiceClickhouseSettingSchema = t.Object({
  name: t.Optional(t.String({ example: 'compatibility', description: 'Name of the setting.' })),
  value: t.Optional(ServiceClickhouseSettingValueSchema),
})

export const ServiceClickhouseSettingsListSchema = t.Object({
  settings: t.Optional(
    t.Array(ServiceClickhouseSettingSchema, {
      description: 'List of ClickHouse settings with their current values.',
    }),
  ),
})

export const ServiceClickhouseSettingWarningSchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'compatibility',
      description: 'Name of the setting the warning applies to.',
    }),
  ),
  message: t.Optional(
    t.String({
      example:
        'Changing the compatibility version without comprehensive testing can cause query failures or instability.',
      description: 'Warning message.',
    }),
  ),
})

export const ServiceClickhouseSettingsPatchResponseSchema = t.Object({
  settings: t.Optional(ServiceClickhouseSettingsMapSchema),
  warnings: t.Optional(
    t.Array(ServiceClickhouseSettingWarningSchema, {
      description: 'Warnings for settings that may have disruptive effects.',
    }),
  ),
})

export const ServiceClickhouseSettingDeleteResponseSchema = t.Object({
  warnings: t.Optional(
    t.Array(ServiceClickhouseSettingWarningSchema, {
      description:
        'Warnings about how the reset takes effect, such as a ClickHouse server rollout restart. Omitted when the setting was not configured.',
    }),
  ),
})

export const ServiceClickhouseSettingSchemaEntrySchema = t.Object({
  name: t.Optional(t.String({ example: 'compatibility', description: 'Name of the setting.' })),
  type: t.Optional(t.String({ example: 'string', description: 'Data type of the setting value.' })),
  description: t.Optional(
    t.String({
      example: 'ClickHouse version compatibility setting.',
      description: 'Description of the setting.',
    }),
  ),
  enum: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [0, 1],
      description: 'List of allowed values, if the setting is an enum.',
    }),
  ),
  warning: t.Optional(
    t.String({
      example: 'Changing this setting without comprehensive testing can cause instability.',
      description:
        'Warning message about potential disruptive effects of changing or resetting this setting.',
    }),
  ),
  deprecationNotice: t.Optional(
    t.String({
      example: 'This setting may become obsolete with Cloud v2 stateless workers.',
      description: 'Deprecation notice, if applicable.',
    }),
  ),
  example: t.Optional(t.String({ example: '24.8', description: 'Example value for the setting.' })),
})

export const ServiceClickhouseSettingsSchemaSchema = t.Object({
  settings: t.Optional(
    t.Array(ServiceClickhouseSettingSchemaEntrySchema, {
      description:
        'List of all configurable ClickHouse settings with their types, descriptions, and constraints.',
    }),
  ),
})

export const PostgresIpAccessListEntrySchema = t.Object({
  id: t.Optional(
    t.String({
      description:
        'Rule ID returned by the service. Include it when editing an existing rule; omit it when creating a rule.',
    }),
  ),
  source: t.String({
    example: '203.0.113.0/24',
    description: 'IPv4 address or CIDR allowed to connect. Returned as a canonical CIDR.',
  }),
  portRange: t.String({
    example: '5432',
    description:
      'Port or inclusive range, from 1 to 65535. Use "5432" for Postgres, "6432" for PgBouncer, or a range such as "5432..6432".',
  }),
  description: t.Optional(
    t.String({ description: 'Optional description of the access list entry.' }),
  ),
})

export const PostgresIpAccessListRuleReferenceSchema = t.Object({
  id: t.String({ description: 'Rule ID returned by the service.' }),
})

export const PostgresIpAccessListPatchSchema = t.Object({
  add: t.Optional(
    t.Array(PostgresIpAccessListEntrySchema, {
      description:
        'Rules to create or edit after removals. Omit id to create a TCP rule, or include the returned id to edit an existing rule. Updates can partially succeed; read the current list before retrying.',
    }),
  ),
  remove: t.Optional(
    t.Array(PostgresIpAccessListRuleReferenceSchema, {
      description: 'Rules to remove by their returned IDs before creating or editing rules.',
    }),
  ),
})

export const PgConfigSchema = t.Object(
  {
    max_connections: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_connections/' },
          example: 500,
          description: 'Sets the maximum number of concurrent connections to the database server.',
        }),
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_connections/' },
          example: 500,
          description: 'Sets the maximum number of concurrent connections to the database server.',
        }),
      ]),
    ),
    default_transaction_isolation: t.Optional(
      t.UnionEnum(['read committed', 'repeatable read', 'serializable'], {
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/default_transaction_isolation/',
        },
        example: 'read committed',
        description: 'Sets the default transaction isolation level for new transactions.',
        default: undefined,
      }),
    ),
    ssl_min_protocol_version: t.Optional(
      t.UnionEnum(['TLSv1', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'], {
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/ssl_min_protocol_version/' },
        example: 'TLSv1.3',
        description: 'Sets the minimum SSL/TLS protocol version allowed for client connections.',
        default: undefined,
      }),
    ),
    default_toast_compression: t.Optional(
      t.UnionEnum(['pglz', 'lz4'], {
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/default_toast_compression/' },
        example: 'lz4',
        description:
          'Sets the default compression method for compressible values stored out of line (TOAST).',
        default: undefined,
      }),
    ),
    maintenance_work_mem: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/maintenance_work_mem/' },
          example: '64MB',
          description: 'Sets the maximum memory to be used for maintenance operations.',
        }),
        t.Integer({
          minimum: 64,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/maintenance_work_mem/' },
          example: '64MB',
          description: 'Sets the maximum memory to be used for maintenance operations.',
        }),
      ]),
    ),
    work_mem: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/work_mem/' },
          example: '4MB',
          description:
            'Sets the amount of memory Postgres will use for internal operations like sorting and hashing as part of executing a query.',
        }),
        t.Integer({
          minimum: 64,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/work_mem/' },
          example: '4MB',
          description:
            'Sets the amount of memory Postgres will use for internal operations like sorting and hashing as part of executing a query.',
        }),
      ]),
    ),
    effective_cache_size: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/effective_cache_size/' },
          example: '4GB',
          description: "Sets the planner's assumption about the total size of data caches.",
        }),
        t.Integer({
          minimum: 8,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/effective_cache_size/' },
          example: '4GB',
          description: "Sets the planner's assumption about the total size of data caches.",
        }),
      ]),
    ),
    random_page_cost: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/random_page_cost/' },
          example: 1.1,
          description:
            "Sets the planner's estimate of the cost of a non-sequentially-fetched disk page. Lower values (1.1-1.5) are better for SSDs.",
        }),
        t.Number({
          minimum: 0,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/random_page_cost/' },
          example: 1.1,
          description:
            "Sets the planner's estimate of the cost of a non-sequentially-fetched disk page. Lower values (1.1-1.5) are better for SSDs.",
        }),
      ]),
    ),
    effective_io_concurrency: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/effective_io_concurrency/' },
          example: 200,
          description:
            'Number of concurrent disk I/O operations the planner expects. Higher values (100-200) benefit SSDs.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/effective_io_concurrency/' },
          example: 200,
          description:
            'Number of concurrent disk I/O operations the planner expects. Higher values (100-200) benefit SSDs.',
        }),
      ]),
    ),
    max_worker_processes: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_worker_processes/' },
          example: 8,
          description:
            'Maximum number of background processes the system can support. Includes parallel query workers, logical replication, and more.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_worker_processes/' },
          example: 8,
          description:
            'Maximum number of background processes the system can support. Includes parallel query workers, logical replication, and more.',
        }),
      ]),
    ),
    max_parallel_workers: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_parallel_workers/' },
          example: 4,
          description:
            'Maximum number of workers that can be used for parallel operations. Cannot exceed max_worker_processes.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_parallel_workers/' },
          example: 4,
          description:
            'Maximum number of workers that can be used for parallel operations. Cannot exceed max_worker_processes.',
        }),
      ]),
    ),
    max_parallel_workers_per_gather: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/max_parallel_workers_per_gather/',
          },
          example: 2,
          description:
            'Maximum number of parallel workers per executor node for parallel queries. Use 0 to disable parallel queries.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/max_parallel_workers_per_gather/',
          },
          example: 2,
          description:
            'Maximum number of parallel workers per executor node for parallel queries. Use 0 to disable parallel queries.',
        }),
      ]),
    ),
    max_parallel_maintenance_workers: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/max_parallel_maintenance_workers/',
          },
          example: 2,
          description:
            'Maximum number of parallel workers for maintenance operations like CREATE INDEX and VACUUM.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/max_parallel_maintenance_workers/',
          },
          example: 2,
          description:
            'Maximum number of parallel workers for maintenance operations like CREATE INDEX and VACUUM.',
        }),
      ]),
    ),
    shared_memory_percent: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/shared_buffers/' },
          example: 25,
          description:
            'Percent of VM memory reserved for the shared_memory, from 25% to 75%. shared_buffers sized to fit in it. Limited to 50% on VMs with memory less or equal 16GB',
        }),
        t.Integer({
          minimum: 25,
          maximum: 75,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/shared_buffers/' },
          example: 25,
          description:
            'Percent of VM memory reserved for the shared_memory, from 25% to 75%. shared_buffers sized to fit in it. Limited to 50% on VMs with memory less or equal 16GB',
        }),
      ]),
    ),
    temp_buffers: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/temp_buffers/' },
          example: '8MB',
          description: 'Sets the maximum memory each session uses for temporary table buffers.',
        }),
        t.Integer({
          minimum: 800,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/temp_buffers/' },
          example: '8MB',
          description: 'Sets the maximum memory each session uses for temporary table buffers.',
        }),
      ]),
    ),
    hash_mem_multiplier: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/hash_mem_multiplier/' },
          example: 2,
          description: 'Multiple of work_mem that hash-based operations may use.',
        }),
        t.Integer({
          minimum: 1,
          maximum: 1000,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/hash_mem_multiplier/' },
          example: 2,
          description: 'Multiple of work_mem that hash-based operations may use.',
        }),
      ]),
    ),
    enable_parallel_hash: t.Optional(
      t.UnionEnum(['on', 'off'], {
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/enable_parallel_hash/' },
        example: 'on',
        description: "Enables the planner's use of parallel hash plans.",
        default: undefined,
      }),
    ),
    maintenance_io_concurrency: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/maintenance_io_concurrency/' },
          example: 10,
          description:
            'Number of concurrent disk I/O operations used for maintenance work such as vacuum.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 1000,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/maintenance_io_concurrency/' },
          example: 10,
          description:
            'Number of concurrent disk I/O operations used for maintenance work such as vacuum.',
        }),
      ]),
    ),
    io_method: t.Optional(
      t.UnionEnum(['sync', 'worker', 'io_uring'], {
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_method/' },
        example: 'worker',
        description: 'Selects the method used to perform asynchronous I/O. Postgres 18 and later.',
        default: undefined,
      }),
    ),
    io_workers: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_workers/' },
          example: 3,
          description:
            'Number of I/O worker processes used when io_method is worker. Postgres 18 only.',
        }),
        t.Integer({
          minimum: 1,
          maximum: 32,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_workers/' },
          example: 3,
          description:
            'Number of I/O worker processes used when io_method is worker. Postgres 18 only.',
        }),
      ]),
    ),
    io_min_workers: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_min_workers/' },
          example: 2,
          description:
            'Minimum number of I/O worker processes kept running when io_method is worker. Postgres 19 and later.',
        }),
        t.Integer({
          minimum: 1,
          maximum: 32,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_min_workers/' },
          example: 2,
          description:
            'Minimum number of I/O worker processes kept running when io_method is worker. Postgres 19 and later.',
        }),
      ]),
    ),
    io_max_workers: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_max_workers/' },
          example: 8,
          description:
            'Maximum number of I/O worker processes started when io_method is worker. Postgres 19 and later.',
        }),
        t.Integer({
          minimum: 1,
          maximum: 32,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_max_workers/' },
          example: 8,
          description:
            'Maximum number of I/O worker processes started when io_method is worker. Postgres 19 and later.',
        }),
      ]),
    ),
    bgwriter_delay: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_delay/' },
          example: '200ms',
          description: 'Sleep time between background writer activity rounds.',
        }),
        t.Integer({
          minimum: 10,
          maximum: 10000,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_delay/' },
          example: '200ms',
          description: 'Sleep time between background writer activity rounds.',
        }),
      ]),
    ),
    bgwriter_flush_after: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_flush_after/' },
          example: '512kB',
          description:
            'Amount of data written by the background writer after which the OS is asked to flush it to disk.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 2048,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_flush_after/' },
          example: '512kB',
          description:
            'Amount of data written by the background writer after which the OS is asked to flush it to disk.',
        }),
      ]),
    ),
    bgwriter_lru_maxpages: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_lru_maxpages/' },
          example: 100,
          description: 'Maximum number of buffers the background writer writes per round.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 1073741823,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_lru_maxpages/' },
          example: 100,
          description: 'Maximum number of buffers the background writer writes per round.',
        }),
      ]),
    ),
    bgwriter_lru_multiplier: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_lru_multiplier/' },
          example: 2,
          description:
            'Multiple of the average recent buffer demand that the background writer cleans per round.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 10,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_lru_multiplier/' },
          example: 2,
          description:
            'Multiple of the average recent buffer demand that the background writer cleans per round.',
        }),
      ]),
    ),
    statement_timeout: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/statement_timeout/' },
          example: '60s',
          description:
            'Abort any statement that runs longer than the specified time. Use 0 to disable.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/statement_timeout/' },
          example: '60s',
          description:
            'Abort any statement that runs longer than the specified time. Use 0 to disable.',
        }),
      ]),
    ),
    lock_timeout: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/lock_timeout/' },
          example: '10s',
          description:
            'Abort any statement that waits longer than the specified time while attempting to acquire a lock. Use 0 to disable.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/lock_timeout/' },
          example: '10s',
          description:
            'Abort any statement that waits longer than the specified time while attempting to acquire a lock. Use 0 to disable.',
        }),
      ]),
    ),
    idle_session_timeout: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/idle_session_timeout/' },
          example: '2m',
          description:
            'Terminate any session that has been idle for longer than the specified time. Use 0 to disable.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/idle_session_timeout/' },
          example: '2m',
          description:
            'Terminate any session that has been idle for longer than the specified time. Use 0 to disable.',
        }),
      ]),
    ),
    idle_in_transaction_session_timeout: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/idle_in_transaction_session_timeout/',
          },
          example: '2h',
          description:
            'Terminate any session that has been idle within an open transaction for longer than the specified time. Use 0 to disable.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/idle_in_transaction_session_timeout/',
          },
          example: '2h',
          description:
            'Terminate any session that has been idle within an open transaction for longer than the specified time. Use 0 to disable.',
        }),
      ]),
    ),
    transaction_timeout: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/transaction_timeout/' },
          example: '120s',
          description:
            'Terminate any statement that takes more than the specified time, even while active. Use 0 to disable.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/transaction_timeout/' },
          example: '120s',
          description:
            'Terminate any statement that takes more than the specified time, even while active. Use 0 to disable.',
        }),
      ]),
    ),
    wal_sender_timeout: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_sender_timeout/' },
          example: '120m',
          description:
            'Terminate replication connections that are inactive for longer than this time. Use 0 to disable.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_sender_timeout/' },
          example: '120m',
          description:
            'Terminate replication connections that are inactive for longer than this time. Use 0 to disable.',
        }),
      ]),
    ),
    wal_keep_size: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_keep_size/' },
          example: '1GB',
          description:
            'Minimum size of past WAL files kept in pg_wal for standby servers. Use 0 to disable.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_keep_size/' },
          example: '1GB',
          description:
            'Minimum size of past WAL files kept in pg_wal for standby servers. Use 0 to disable.',
        }),
      ]),
    ),
    min_wal_size: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/min_wal_size/' },
          example: '80MB',
          description:
            'Minimum size to shrink the WAL to. WAL files are recycled rather than removed when below this size.',
        }),
        t.Integer({
          minimum: 32768,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/min_wal_size/' },
          example: '80MB',
          description:
            'Minimum size to shrink the WAL to. WAL files are recycled rather than removed when below this size.',
        }),
      ]),
    ),
    max_wal_size: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_wal_size/' },
          example: '5GB',
          description:
            'Maximum size WAL can grow between checkpoints. Larger values improve write performance but increase crash recovery time.',
        }),
        t.Integer({
          minimum: 32768,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_wal_size/' },
          example: '5GB',
          description:
            'Maximum size WAL can grow between checkpoints. Larger values improve write performance but increase crash recovery time.',
        }),
      ]),
    ),
    checkpoint_timeout: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/checkpoint_timeout/' },
          example: '5min',
          description: 'Sets the maximum time between automatic WAL checkpoints.',
        }),
        t.Integer({
          minimum: 30,
          maximum: 3600,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/checkpoint_timeout/' },
          example: '5min',
          description: 'Sets the maximum time between automatic WAL checkpoints.',
        }),
      ]),
    ),
    max_slot_wal_keep_size: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_slot_wal_keep_size/' },
          example: '-1',
          description:
            'Specifies the maximum size of WAL files that replication slots are allowed to retain. Use -1 for unlimited.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_slot_wal_keep_size/' },
          example: '-1',
          description:
            'Specifies the maximum size of WAL files that replication slots are allowed to retain. Use -1 for unlimited.',
        }),
      ]),
    ),
    wal_compression: t.Optional(
      t.UnionEnum(['off', 'on', 'lz4', 'zstd'], {
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_compression/' },
        example: 'lz4',
        description:
          'Compress full-page writes in WAL. Reduces I/O at the cost of CPU. Options vary by PostgreSQL version.',
        default: undefined,
      }),
    ),
    wal_buffers: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_buffers/' },
          example: '16MB',
          description:
            'Sets the number of disk-page buffers in shared memory for WAL. A number without a unit is in 8 kB pages.',
        }),
        t.Integer({
          minimum: 32,
          maximum: 262144,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_buffers/' },
          example: '16MB',
          description:
            'Sets the number of disk-page buffers in shared memory for WAL. A number without a unit is in 8 kB pages.',
        }),
      ]),
    ),
    max_replication_slots: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_replication_slots/' },
          example: 10,
          description:
            'Maximum number of replication slots. Standbys and logical replication each use slots.',
        }),
        t.Integer({
          minimum: 10,
          maximum: 262143,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_replication_slots/' },
          example: 10,
          description:
            'Maximum number of replication slots. Standbys and logical replication each use slots.',
        }),
      ]),
    ),
    max_wal_senders: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_wal_senders/' },
          example: 10,
          description: 'Maximum number of simultaneously running WAL sender processes.',
        }),
        t.Integer({
          minimum: 10,
          maximum: 262143,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_wal_senders/' },
          example: 10,
          description: 'Maximum number of simultaneously running WAL sender processes.',
        }),
      ]),
    ),
    max_logical_replication_workers: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/max_logical_replication_workers/',
          },
          example: 4,
          description:
            'Maximum number of logical replication workers for subscriptions on this server.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 262143,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/max_logical_replication_workers/',
          },
          example: 4,
          description:
            'Maximum number of logical replication workers for subscriptions on this server.',
        }),
      ]),
    ),
    max_repack_replication_slots: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/max_repack_replication_slots/',
          },
          example: 5,
          description:
            'Replication slots reserved for REPACK CONCURRENTLY, separate from max_replication_slots. Postgres 19 and later.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 262143,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/max_repack_replication_slots/',
          },
          example: 5,
          description:
            'Replication slots reserved for REPACK CONCURRENTLY, separate from max_replication_slots. Postgres 19 and later.',
        }),
      ]),
    ),
    max_sync_workers_per_subscription: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/max_sync_workers_per_subscription/',
          },
          example: 2,
          description: 'Maximum number of table synchronization workers per subscription.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 262143,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/max_sync_workers_per_subscription/',
          },
          example: 2,
          description: 'Maximum number of table synchronization workers per subscription.',
        }),
      ]),
    ),
    logical_decoding_work_mem: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/logical_decoding_work_mem/' },
          example: '64MB',
          description: 'Maximum memory used for logical decoding before changes spill to disk.',
        }),
        t.Integer({
          minimum: 64,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/logical_decoding_work_mem/' },
          example: '64MB',
          description: 'Maximum memory used for logical decoding before changes spill to disk.',
        }),
      ]),
    ),
    autovacuum_max_workers: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_max_workers/' },
          example: 8,
          description:
            'Maximum number of autovacuum worker processes that can run at the same time. Workers share a single cost-limit budget, so raising this alone may not speed up vacuuming.',
        }),
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_max_workers/' },
          example: 8,
          description:
            'Maximum number of autovacuum worker processes that can run at the same time. Workers share a single cost-limit budget, so raising this alone may not speed up vacuuming.',
        }),
      ]),
    ),
    autovacuum_max_parallel_workers: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_max_parallel_workers/',
          },
          example: 2,
          description:
            'Maximum number of parallel workers a single autovacuum worker can use. 0 (the default) turns parallel autovacuum off. Postgres 19 and later.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 1024,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_max_parallel_workers/',
          },
          example: 2,
          description:
            'Maximum number of parallel workers a single autovacuum worker can use. 0 (the default) turns parallel autovacuum off. Postgres 19 and later.',
        }),
      ]),
    ),
    autovacuum_naptime: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_naptime/' },
          example: '5s',
          description:
            'Minimum delay between autovacuum runs. Lower values make autovacuum check for work more frequently.',
        }),
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_naptime/' },
          example: '5s',
          description:
            'Minimum delay between autovacuum runs. Lower values make autovacuum check for work more frequently.',
        }),
      ]),
    ),
    autovacuum_work_mem: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_work_mem/' },
          example: '64000kB',
          description:
            'Maximum memory each autovacuum worker uses to track dead tuples. Higher values reduce repeated index-vacuum passes on large tables. Use -1 to fall back to maintenance_work_mem.',
        }),
        t.Integer({
          minimum: 1024,
          maximum: 9007199254740991,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_work_mem/' },
          example: '64000kB',
          description:
            'Maximum memory each autovacuum worker uses to track dead tuples. Higher values reduce repeated index-vacuum passes on large tables. Use -1 to fall back to maintenance_work_mem.',
        }),
      ]),
    ),
    autovacuum_vacuum_scale_factor: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_scale_factor/',
          },
          example: 0.2,
          description:
            "Fraction of a table's rows that must change before autovacuum runs. Lower values vacuum large tables more frequently.",
        }),
        t.Number({
          minimum: 0,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_scale_factor/',
          },
          example: 0.2,
          description:
            "Fraction of a table's rows that must change before autovacuum runs. Lower values vacuum large tables more frequently.",
        }),
      ]),
    ),
    autovacuum_analyze_scale_factor: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_analyze_scale_factor/',
          },
          example: 0.1,
          description:
            "Fraction of a table's rows that must change before autovacuum runs ANALYZE to refresh planner statistics.",
        }),
        t.Number({
          minimum: 0,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_analyze_scale_factor/',
          },
          example: 0.1,
          description:
            "Fraction of a table's rows that must change before autovacuum runs ANALYZE to refresh planner statistics.",
        }),
      ]),
    ),
    autovacuum_vacuum_insert_scale_factor: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_insert_scale_factor/',
          },
          example: 0.2,
          description:
            "Fraction of a table's rows that must be inserted before autovacuum runs. Helps vacuum insert-heavy, rarely-updated tables.",
        }),
        t.Number({
          minimum: 0,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_insert_scale_factor/',
          },
          example: 0.2,
          description:
            "Fraction of a table's rows that must be inserted before autovacuum runs. Helps vacuum insert-heavy, rarely-updated tables.",
        }),
      ]),
    ),
    autovacuum_vacuum_threshold: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_threshold/',
          },
          example: 50,
          description: 'Minimum number of tuple updates or deletes prior to vacuum.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 2147483647,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_threshold/',
          },
          example: 50,
          description: 'Minimum number of tuple updates or deletes prior to vacuum.',
        }),
      ]),
    ),
    autovacuum_analyze_threshold: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_analyze_threshold/',
          },
          example: 50,
          description: 'Minimum number of tuple inserts, updates, or deletes prior to analyze.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 2147483647,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_analyze_threshold/',
          },
          example: 50,
          description: 'Minimum number of tuple inserts, updates, or deletes prior to analyze.',
        }),
      ]),
    ),
    autovacuum_vacuum_insert_threshold: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_insert_threshold/',
          },
          example: 1000,
          description:
            'Minimum number of tuple inserts prior to vacuum, or -1 to disable insert vacuums.',
        }),
        t.Integer({
          minimum: -1,
          maximum: 2147483647,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_insert_threshold/',
          },
          example: 1000,
          description:
            'Minimum number of tuple inserts prior to vacuum, or -1 to disable insert vacuums.',
        }),
      ]),
    ),
    autovacuum_freeze_max_age: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_freeze_max_age/' },
          example: 200000000,
          description: 'Age at which to autovacuum a table to prevent transaction ID wraparound.',
        }),
        t.Integer({
          minimum: 100000,
          maximum: 2000000000,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_freeze_max_age/' },
          example: 200000000,
          description: 'Age at which to autovacuum a table to prevent transaction ID wraparound.',
        }),
      ]),
    ),
    autovacuum_vacuum_cost_limit: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_cost_limit/',
          },
          example: '-1',
          description:
            'Cost-accounting limit shared across all autovacuum workers before they pause. Use -1 to inherit vacuum_cost_limit.',
        }),
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_cost_limit/',
          },
          example: '-1',
          description:
            'Cost-accounting limit shared across all autovacuum workers before they pause. Use -1 to inherit vacuum_cost_limit.',
        }),
      ]),
    ),
    autovacuum_vacuum_cost_delay: t.Optional(
      t.Union([
        t.String({
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_cost_delay/',
          },
          example: '2ms',
          description:
            'Time autovacuum sleeps when the cost limit is reached. Lower values speed up vacuuming at the cost of more I/O.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_cost_delay/',
          },
          example: '2ms',
          description:
            'Time autovacuum sleeps when the cost limit is reached. Lower values speed up vacuuming at the cost of more I/O.',
        }),
      ]),
    ),
    vacuum_cost_delay: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/vacuum_cost_delay/' },
          example: '0',
          description:
            'Time in milliseconds a manual VACUUM sleeps when its cost limit is exceeded. 0 disables cost-based delay.',
        }),
        t.Integer({
          minimum: 0,
          maximum: 100,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/vacuum_cost_delay/' },
          example: '0',
          description:
            'Time in milliseconds a manual VACUUM sleeps when its cost limit is exceeded. 0 disables cost-based delay.',
        }),
      ]),
    ),
    log_min_duration_statement: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_min_duration_statement/' },
          example: 1000,
          description:
            'Logs statements that run at least this many milliseconds. 0 logs all statements; -1 disables.',
        }),
        t.Integer({
          minimum: -1,
          maximum: 2147483647,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_min_duration_statement/' },
          example: 1000,
          description:
            'Logs statements that run at least this many milliseconds. 0 logs all statements; -1 disables.',
        }),
      ]),
    ),
    log_temp_files: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_temp_files/' },
          example: '-1',
          description:
            'Logs temporary files of at least this size in kilobytes. 0 logs all temporary files; -1 disables.',
        }),
        t.Integer({
          minimum: -1,
          maximum: 2147483647,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_temp_files/' },
          example: '-1',
          description:
            'Logs temporary files of at least this size in kilobytes. 0 logs all temporary files; -1 disables.',
        }),
      ]),
    ),
    log_lock_waits: t.Optional(
      t.UnionEnum(['on', 'off'], {
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_lock_waits/' },
        example: 'off',
        description:
          'Logs a message when a session waits longer than deadlock_timeout to acquire a lock.',
        default: undefined,
      }),
    ),
    log_parameter_max_length: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_parameter_max_length/' },
          example: '-1',
          description:
            'Maximum bytes of each bind parameter value logged with statements. 0 disables; -1 logs values in full.',
        }),
        t.Integer({
          minimum: -1,
          maximum: 1073741823,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_parameter_max_length/' },
          example: '-1',
          description:
            'Maximum bytes of each bind parameter value logged with statements. 0 disables; -1 logs values in full.',
        }),
      ]),
    ),
    track_activity_query_size: t.Optional(
      t.Union([
        t.String({
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/track_activity_query_size/' },
          example: 4096,
          description:
            'Bytes reserved to store the text of the currently running command of each session, shown in pg_stat_activity.',
        }),
        t.Integer({
          minimum: 100,
          maximum: 1048576,
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/track_activity_query_size/' },
          example: 4096,
          description:
            'Bytes reserved to store the text of the currently running command of each session, shown in pg_stat_activity.',
        }),
      ]),
    ),
  },
  {
    minProperties: 1,
    additionalProperties: false,
    example: { max_connections: 100 },
    title: 'Postgres Configuration',
    description:
      'Postgres [runtime configuration](https://www.postgresql.org/docs/current/runtime-config.html) configuration.',
  },
)

export const PgBouncerConfigSchema = t.Record(
  t.String(),
  t.String({ description: 'Any PgBouncer configuration parameter.' }),
  {
    minProperties: 1,
    maxProperties: 64,
    example: { default_pool_size: '16' },
    title: 'PgBouncer Configuration',
    description:
      'PgBouncer [runtime configuration](https://www.pgbouncer.org/config.html) configuration.',
  },
)

export const PgStorageSizeSchema = t.Integer({
  maximum: 9007199254740991,
  title: 'Storage Size',
  description: 'The storage size, in GiB, which must be supported by the specified `size`.',
})

export const PgSizeSchema = t.UnionEnum(
  [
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
  ],
  { title: 'VM size', description: 'The VM size for a Postgres service.', default: undefined },
)

export const PgHaTypeSchema = t.UnionEnum(['none', 'async', 'sync'], {
  description:
    'Type of high availability: “none” for no replication, “async” for asynchronous replication to a single standby, and “sync” for synchronous replication to the number of standbys in `standbyCount` (two by default).',
  default: undefined,
})

export const PgStandbyCountSchema = t.UnionEnum([0, 1, 2], {
  description:
    'Number of hot standby instances. Accepted values and defaults depend on `haType`:\n- “none”: 0 (default)\n- “async”: 1 (default)\n- “sync”: 1, or 2 (default)\n\nWhen `haType` is updated without `standbyCount`, the default for the new `haType` applies.',
  default: undefined,
})

export const PgProviderSchema = t.UnionEnum(['aws', 'gcp'], {
  title: 'Cloud provider',
  description: 'The cloud provider for a Postgres service.',
  default: undefined,
})

export const PgRegionSchema = t.String({
  title: 'Service region',
  description: 'The cloud region for a Postgres service.',
})

export const PgVersionSchema = t.UnionEnum(['19', '18', '17'], {
  title: 'Postgres major version',
  default: undefined,
})

export const PgTagsSchema = t.Array(ResourceTagsV1Schema, {
  maxItems: 50,
  title: 'Postgres Tags',
  description:
    'Tags associated with the Postgres service. Tag keys starting with “chc_” are reserved for internal use.',
})

export const PgDeletionProtectionPropertySchema = t.Boolean({
  title: 'Postgres Service Deletion Protection',
  description:
    'When true, the service cannot be deleted until deletion protection is turned off. Only available for organizations with deletion protection enabled.',
})

export const PgNamePropertySchema = t.String({
  minLength: 1,
  maxLength: 50,
  title: 'Postgres Service Name',
  description:
    'Name of the Postgres service. Alphanumerical string with whitespaces up to 50 characters.',
})

export const PgIdPropertySchema = t.String({
  format: 'uuid',
  example: 'f71df78e-ddad-82d0-8dfa-abbec741b82e',
  title: 'Unique Postgres service ID',
})

export const PgStatePropertySchema = t.UnionEnum(
  [
    'creating',
    'restarting',
    'running',
    'replaying_wal',
    'restoring_backup',
    'finalizing_restore',
    'unavailable',
    'stopped',
    'deleting',
  ],
  {
    title: 'Postgres Service State',
    description: 'Current state of the service',
    default: undefined,
  },
)

export const PgIsPrimaryPropertySchema = t.Boolean({
  title: 'Postgres Service is Primary',
  description: 'True if this service is the primary service in the data warehouse',
  default: false,
})

export const PgCreatedAtPropertySchema = t.Date({
  example: '2026-03-26T20:51:16.384Z',
  title: 'Postgres Service creation timestamp',
})

export const BasePostgresServiceSchema = t.Object({
  name: t.Optional(PgNamePropertySchema),
  provider: t.Optional(PgProviderSchema),
  region: t.Optional(PgRegionSchema),
  postgresVersion: t.Optional(PgVersionSchema),
  size: t.Optional(PgSizeSchema),
  haType: t.Optional(PgHaTypeSchema),
  standbyCount: t.Optional(PgStandbyCountSchema),
  tags: t.Optional(PgTagsSchema),
})

export const PostgresServiceSchema = t.Object({
  name: t.Optional(PgNamePropertySchema),
  provider: t.Optional(PgProviderSchema),
  region: t.Optional(PgRegionSchema),
  postgresVersion: t.Optional(PgVersionSchema),
  size: t.Optional(PgSizeSchema),
  haType: t.Optional(PgHaTypeSchema),
  standbyCount: t.Optional(PgStandbyCountSchema),
  tags: t.Optional(PgTagsSchema),
  ipAccessList: t.Optional(
    t.Array(PostgresIpAccessListEntrySchema, {
      description:
        'IPv4 access rules shown in the console. IPv6 rules are not included. Returned when reading or configuring access; omitted from other service updates.',
    }),
  ),
  id: t.Optional(PgIdPropertySchema),
  storageSize: t.Optional(PgStorageSizeSchema),
  state: t.Optional(PgStatePropertySchema),
  createdAt: t.Optional(PgCreatedAtPropertySchema),
  isPrimary: t.Optional(PgIsPrimaryPropertySchema),
  connectionString: t.Optional(
    t.String({
      description:
        'Connection string to the Postgres service. Embeds the service password, so it is only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.',
    }),
  ),
  username: t.Optional(t.String({ description: 'Username for the Postgres service' })),
  password: t.Optional(
    t.String({
      description:
        'Password for the Postgres service. Only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.',
    }),
  ),
  hostname: t.Optional(t.String({ description: 'Hostname for the Postgres service' })),
  deletionProtection: t.Optional(PgDeletionProtectionPropertySchema),
  earliestRestoreTime: t.Optional(
    t.Date({
      description:
        'Earliest point in time the service can be restored to with the restore endpoint. ISO-8601. Only present for a primary service once its first backup has completed.',
    }),
  ),
})

export const PostgresServicePostRequestSchema = t.Object({
  name: PgNamePropertySchema,
  provider: PgProviderSchema,
  region: PgRegionSchema,
  postgresVersion: t.Optional(PgVersionSchema),
  size: PgSizeSchema,
  haType: t.Optional(PgHaTypeSchema),
  standbyCount: t.Optional(PgStandbyCountSchema),
  tags: t.Optional(PgTagsSchema),
  ipAccessList: t.Optional(
    t.Array(PostgresIpAccessListEntrySchema, {
      description:
        'IPv4 TCP access rules to apply when creating the service. Omit to allow all IPv4 and IPv6 addresses on Postgres (5432) and PgBouncer (6432). Provide an empty list to block public access. When provided, only these rules are allowed; include separate rules for each required port.',
    }),
  ),
  pgConfig: t.Optional(PgConfigSchema),
  pgBouncerConfig: t.Optional(PgBouncerConfigSchema),
})

export const PostgresServicePatchRequestSchema = t.Object({
  ipAccessList: t.Optional(PostgresIpAccessListPatchSchema),
  name: t.Optional(PgNamePropertySchema),
  size: t.Optional(PgSizeSchema),
  haType: t.Optional(PgHaTypeSchema),
  standbyCount: t.Optional(PgStandbyCountSchema),
  tags: t.Optional(PgTagsSchema),
  deletionProtection: t.Optional(PgDeletionProtectionPropertySchema),
})

export const PgPitrRestoreTargetPropertySchema = t.Date({
  example: '2026-03-31T18:17:37Z',
  title: 'PITR Restore Target as an RFC 3339-formatted timestamp in UTC time.',
  description:
    'The point in time at which to recover, as either date/time, named restore point, or a specific transaction ID.',
})

export const PgPasswordSchema = t.Intersect([t.Unknown(), t.Unknown(), t.Unknown()], {
  title: 'Password',
  description:
    'Optional password. If not provided a new password is generated and provided in the response. Must contain:\n\n* At least one lowercase letter\n* At least one uppercase letter\n* At least one digit\n',
})

export const PostgresServiceRestoreRequestSchema = t.Object({
  name: PgNamePropertySchema,
  restoreTarget: PgPitrRestoreTargetPropertySchema,
  pgConfig: t.Optional(PgConfigSchema),
  pgBouncerConfig: t.Optional(PgBouncerConfigSchema),
  tags: t.Optional(PgTagsSchema),
})

export const PostgresServiceSetPasswordSchema = t.Object({ password: t.Optional(PgPasswordSchema) })

export const PostgresServicePasswordResourceSchema = t.Object({
  password: t.Optional(
    t.String({
      description:
        "New Postgres superuser password. Provided only if there was no 'password' in the request.",
    }),
  ),
})

export const PostgresServiceListItemSchema = t.Object({
  name: t.Optional(PgNamePropertySchema),
  provider: t.Optional(PgProviderSchema),
  region: t.Optional(PgRegionSchema),
  postgresVersion: t.Optional(PgVersionSchema),
  size: t.Optional(PgSizeSchema),
  haType: t.Optional(PgHaTypeSchema),
  standbyCount: t.Optional(PgStandbyCountSchema),
  tags: t.Optional(PgTagsSchema),
  id: t.Optional(PgIdPropertySchema),
  state: t.Optional(PgStatePropertySchema),
  createdAt: t.Optional(PgCreatedAtPropertySchema),
  isPrimary: t.Optional(PgIsPrimaryPropertySchema),
  deletionProtection: t.Optional(PgDeletionProtectionPropertySchema),
})

export const PostgresServiceSetStateSchema = t.Object({
  command: t.Optional(
    t.UnionEnum(['restart', 'promote', 'switchover'], {
      description: 'Postgres status, which initiates a process.',
      default: undefined,
    }),
  ),
})

export const PostgresServiceReadReplicaRequestSchema = t.Object({
  name: PgNamePropertySchema,
  pgConfig: t.Optional(PgConfigSchema),
  pgBouncerConfig: t.Optional(PgBouncerConfigSchema),
  tags: t.Optional(PgTagsSchema),
})

export const PostgresInstanceConfigSchema = t.Object({
  pgConfig: PgConfigSchema,
  pgBouncerConfig: PgBouncerConfigSchema,
})

export const PostgresInstanceUpdateConfigResponseSchema = t.Object({
  pgConfig: PgConfigSchema,
  pgBouncerConfig: PgBouncerConfigSchema,
  message: t.Optional(
    t.String({
      description:
        'Informational message about the configuration update, such as restart requirements.',
    }),
  ),
})

export const PostgresPrivateEndpointVpcEndpointSchema = t.Object({
  vpcEndpointId: t.String({
    pattern: '^vpce-[0-9a-f]{17}$',
    example: 'vpce-0123456789abcdef0',
    description: 'ID of the AWS VPC endpoint that is allowed to connect.',
  }),
  description: t.Optional(
    t.String({
      maxLength: 255,
      example: 'Production VPC',
      description: 'Optional description of the VPC endpoint.',
    }),
  ),
})

export const PostgresPrivateEndpointPortSchema = t.Object({
  port: t.Integer({
    maximum: 9007199254740991,
    example: 5432,
    description: 'Port exposed by the endpoint service.',
  }),
  targetPort: t.Integer({
    maximum: 9007199254740991,
    example: 5432,
    description: 'Port on the Postgres service it forwards to.',
  }),
})

export const PostgresPrivateEndpointSchema = t.Object({
  state: t.String({
    example: 'available',
    description:
      "State of the private endpoint service: one of 'creating', 'available', 'deleting'. More states may be added. It is `creating` for about 5 to 10 minutes after creation, then `available`.",
  }),
  endpointServiceName: t.Optional(
    t.String({
      example: 'com.amazonaws.vpce.us-east-1.vpce-svc-0123456789abcdef0',
      description:
        'Name of the AWS endpoint service. Use it as the service name when creating a VPC endpoint. Omitted until the service is created.',
    }),
  ),
  endpointServiceId: t.Optional(
    t.String({
      example: 'vpce-svc-0123456789abcdef0',
      description: 'ID of the AWS endpoint service. Omitted until the service is created.',
    }),
  ),
  privateHostname: t.Optional(
    t.String({
      description:
        'Hostname that resolves to the Postgres service from an approved VPC endpoint. Omitted until the service is available.',
    }),
  ),
  privateDnsName: t.Optional(
    t.String({
      description: 'Private DNS name of the endpoint service. Omitted until it is assigned.',
    }),
  ),
  privateDnsVerificationState: t.Optional(
    t.String({
      description: 'Verification state of the private DNS name. Omitted until it is assigned.',
    }),
  ),
  ipAddressType: t.String({
    example: 'dual',
    description: 'IP address type of the endpoint service.',
  }),
  ports: t.Array(PostgresPrivateEndpointPortSchema, {
    description: 'Ports the endpoint service forwards.',
  }),
  supportedRegions: t.Array(t.String(), {
    example: ['us-west-2'],
    description:
      'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
  }),
  allowedVpcEndpoints: t.Array(PostgresPrivateEndpointVpcEndpointSchema, {
    description: 'VPC endpoints approved to connect.',
  }),
})

export const PostgresPrivateEndpointPostRequestSchema = t.Object({
  supportedRegions: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      example: ['us-west-2'],
      description:
        'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
    }),
  ),
})

export const PostgresPrivateEndpointPatchRequestSchema = t.Object({
  allowedVpcEndpoints: t.Optional(
    t.Array(PostgresPrivateEndpointVpcEndpointSchema, {
      maxItems: 50,
      example: [{ vpcEndpointId: 'vpce-0123456789abcdef0', description: 'Production VPC' }],
      description:
        'Full replacement of the approved VPC endpoints: endpoints not listed are no longer allowed to connect. Each endpoint ID must be unique.',
    }),
  ),
  supportedRegions: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      example: ['us-west-2'],
      description:
        'Full replacement of the supported regions. AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
    }),
  ),
})

export const PostgresBackupSchema = t.Object({
  key: t.String({
    example: 'basebackups_005/000000010000000000000002_backup_stop_sentinel.json',
    description: 'Identifier of the base backup.',
  }),
  status: t.String({
    description:
      'Status of the backup. Only completed backups are listed, so this is always `ready`.',
  }),
  lastModified: t.Date({
    example: '2026-03-31T18:17:37Z',
    description:
      'Time the backup finished. ISO-8601. This is not the earliest point a service can be restored to; use `earliestRestoreTime` on the Postgres service for that.',
  }),
})

export const PostgresMetricDataPointSchema = t.Object({
  timestamp: t.Integer({
    maximum: 9007199254740991,
    description: 'Bucket start time as a Unix timestamp in seconds.',
  }),
  value: t.Number({ description: 'Metric value for the bucket.' }),
})

export const PostgresMetricSeriesSchema = t.Object({
  label: t.String({
    description:
      'Distinguishing label for this series within the metric (for example a CPU mode, a database name, a wait event such as "Lock:relation", or "Reads").',
  }),
  dataPoints: t.Array(PostgresMetricDataPointSchema, {
    description: 'Time-ordered data points, one per bucket.',
  }),
})

export const PostgresMetricSchema = t.Object({
  key: t.String({
    description:
      'Stable metric identifier (for example cpu_usage, connection_count, cache_hit_ratio, active_sessions_by_wait).',
  }),
  name: t.String({ description: 'Human-readable metric name.' }),
  unit: t.String({
    description: 'Unit of the metric values (for example %, IOPS, bytes/s, count).',
  }),
  description: t.String({ description: 'Human-readable description of what the metric measures.' }),
  series: t.Array(PostgresMetricSeriesSchema, {
    description: 'One series per label dimension of the metric.',
  }),
})

export const PostgresMetricsSchema = t.Object({
  metrics: t.Array(PostgresMetricSchema, {
    description: 'Available metrics, each with its bucketed time series.',
  }),
})

export const PostgresSlowQueryPatternSchema = t.Object({
  queryId: t.String({ description: 'Stable identifier for the query pattern (normalized SQL).' }),
  queryText: t.String({
    description: 'Normalized query text with literals replaced by placeholders.',
  }),
  dbName: t.String({ description: 'Database the query ran in.' }),
  dbUser: t.String({ description: 'Database user that executed the query.' }),
  dbOperation: t.String({
    description:
      'Top-level SQL operation type (for example, SELECT, INSERT, UPDATE, DELETE, UTILITY).',
  }),
  app: t.String({
    description: 'Value of the Postgres `application_name` for executions matching this pattern.',
  }),
  callCount: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of times the pattern executed in the window.',
  }),
  errorCount: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of executions of the pattern that raised an error.',
  }),
  totalDurationUs: t.Integer({
    maximum: 9007199254740991,
    description: 'Total execution time across all calls, in microseconds.',
  }),
  avgDurationUs: t.Number({ description: 'Average execution time per call, in microseconds.' }),
  maxDurationUs: t.Integer({
    maximum: 9007199254740991,
    description: 'Maximum execution time of any call, in microseconds.',
  }),
  p50DurationUs: t.Number({ description: '50th percentile execution time, in microseconds.' }),
  p95DurationUs: t.Number({ description: '95th percentile execution time, in microseconds.' }),
  p99DurationUs: t.Number({ description: '99th percentile execution time, in microseconds.' }),
  totalRows: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of rows returned or affected across all calls.',
  }),
  totalSharedBlksRead: t.Integer({
    maximum: 9007199254740991,
    description: 'Total shared buffer blocks read from disk (cache misses) across all calls.',
  }),
  totalSharedBlksHit: t.Integer({
    maximum: 9007199254740991,
    description: 'Total shared buffer blocks hit (cache hits) across all calls.',
  }),
  totalCpuTimeUs: t.Integer({
    maximum: 9007199254740991,
    description: 'Total CPU time across all calls, in microseconds.',
  }),
  totalWalBytes: t.Integer({
    maximum: 9007199254740991,
    description: 'Total WAL (write-ahead log) bytes generated across all calls.',
  }),
})

export const PostgresQueryExecutionSchema = t.Object({
  timestamp: t.Date({ description: 'Execution timestamp (RFC 3339).' }),
  queryId: t.String({ description: 'Stable identifier for the query pattern.' }),
  dbName: t.String({ description: 'Database the query ran in.' }),
  dbUser: t.String({ description: 'Database user that executed the query.' }),
  dbOperation: t.String({ description: 'Top-level SQL operation type.' }),
  app: t.String({ description: 'Value of the Postgres `application_name` for this execution.' }),
  queryText: t.String({ description: 'Normalized query text for this execution.' }),
  pid: t.String({ description: 'Postgres backend process ID that executed the query.' }),
  durationUs: t.Integer({
    maximum: 9007199254740991,
    description: 'Execution duration in microseconds.',
  }),
  rows: t.Integer({ maximum: 9007199254740991, description: 'Rows returned or affected.' }),
  sharedBlksHit: t.Integer({ maximum: 9007199254740991, description: 'Shared buffer blocks hit.' }),
  sharedBlksRead: t.Integer({
    maximum: 9007199254740991,
    description: 'Shared buffer blocks read from disk.',
  }),
  sharedBlksWritten: t.Integer({
    maximum: 9007199254740991,
    description: 'Shared buffer blocks written.',
  }),
  sharedBlksDirtied: t.Integer({
    maximum: 9007199254740991,
    description: 'Shared buffer blocks dirtied.',
  }),
  sharedBlkReadTimeUs: t.Integer({
    maximum: 9007199254740991,
    description: 'Time spent reading shared blocks, in microseconds.',
  }),
  sharedBlkWriteTimeUs: t.Integer({
    maximum: 9007199254740991,
    description: 'Time spent writing shared blocks, in microseconds.',
  }),
  localBlksHit: t.Integer({
    maximum: 9007199254740991,
    description: 'Local buffer blocks hit (temp tables).',
  }),
  localBlksRead: t.Integer({
    maximum: 9007199254740991,
    description: 'Local buffer blocks read (temp tables).',
  }),
  localBlksWritten: t.Integer({
    maximum: 9007199254740991,
    description: 'Local buffer blocks written (temp tables).',
  }),
  localBlksDirtied: t.Integer({
    maximum: 9007199254740991,
    description: 'Local buffer blocks dirtied (temp tables).',
  }),
  tempBlksRead: t.Integer({
    maximum: 9007199254740991,
    description: 'Temp blocks read (spills to disk).',
  }),
  tempBlksWritten: t.Integer({
    maximum: 9007199254740991,
    description: 'Temp blocks written (spills to disk).',
  }),
  tempBlkReadTimeUs: t.Integer({
    maximum: 9007199254740991,
    description: 'Time spent reading temp blocks, in microseconds.',
  }),
  tempBlkWriteTimeUs: t.Integer({
    maximum: 9007199254740991,
    description: 'Time spent writing temp blocks, in microseconds.',
  }),
  walRecords: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of WAL records produced.',
  }),
  walBytes: t.Integer({ maximum: 9007199254740991, description: 'Number of WAL bytes produced.' }),
  walFpi: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of WAL full-page images produced.',
  }),
  cpuUserTimeUs: t.Integer({
    maximum: 9007199254740991,
    description: 'CPU time spent in user mode, in microseconds.',
  }),
  cpuSysTimeUs: t.Integer({
    maximum: 9007199254740991,
    description: 'CPU time spent in kernel mode, in microseconds.',
  }),
  jitFunctions: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of JIT-compiled functions.',
  }),
  jitGenerationTimeUs: t.Integer({
    maximum: 9007199254740991,
    description: 'JIT generation time, in microseconds.',
  }),
  jitInliningTimeUs: t.Integer({
    maximum: 9007199254740991,
    description: 'JIT inlining time, in microseconds.',
  }),
  jitOptimizationTimeUs: t.Integer({
    maximum: 9007199254740991,
    description: 'JIT optimization time, in microseconds.',
  }),
  jitEmissionTimeUs: t.Integer({
    maximum: 9007199254740991,
    description: 'JIT emission time, in microseconds.',
  }),
  jitDeformTimeUs: t.Integer({
    maximum: 9007199254740991,
    description: 'JIT deform time, in microseconds.',
  }),
  parallelWorkersPlanned: t.Integer({
    maximum: 9007199254740991,
    description: 'Parallel workers planned for this execution.',
  }),
  parallelWorkersLaunched: t.Integer({
    maximum: 9007199254740991,
    description: 'Parallel workers actually launched for this execution.',
  }),
  errMessage: t.Optional(
    t.String({ description: 'Error message if the execution raised an error.' }),
  ),
  errSqlstate: t.Optional(
    t.String({ description: 'Postgres SQLSTATE code if the execution raised an error.' }),
  ),
  errElevel: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Postgres error severity level if the execution raised an error.',
    }),
  ),
  serverRole: t.String({
    description: 'Role of the server that executed the query (for example, primary or standby).',
  }),
  traceId: t.Optional(
    t.String({ description: 'OpenTelemetry trace ID associated with the execution.' }),
  ),
  spanId: t.Optional(
    t.String({ description: 'OpenTelemetry span ID associated with the execution.' }),
  ),
})

export const PostgresSlowQueryPatternDetailSchema = t.Object({
  aggregate: t.Optional(PostgresSlowQueryPatternSchema),
  recentExecutions: t.Array(PostgresQueryExecutionSchema, {
    description: 'Recent individual executions matching the pattern.',
  }),
})

export const PostgresLogEntrySchema = t.Object({
  timestamp: t.Date({ description: 'Time the entry was logged (RFC 3339).' }),
  severity: t.String({
    description:
      'PostgreSQL severity of the entry (for example, LOG, WARNING, ERROR, FATAL, PANIC).',
  }),
  body: t.String({
    description:
      'Raw log entry body as emitted by PostgreSQL. Structured bodies are returned as a JSON-encoded string.',
  }),
})

export const PostgresBlockingQuerySchema = t.Object({
  database: t.String({ description: 'Database of the waiting sessions.' }),
  blockedQueryId: t.String({
    description:
      'Query ID of the waiting statement, as in slow query patterns. Empty when Postgres had none yet; the group is then a single waiting session.',
  }),
  blockedQuery: t.String({
    description:
      'Normalized text of the waiting statement from Query Insights. Empty when no text is available.',
  }),
  blockedUsers: t.Array(t.String(), {
    description: 'Database users of the waiting sessions (up to 10).',
  }),
  blockedApps: t.Array(t.String(), {
    description: 'Non-empty `application_name` values of the waiting sessions (up to 10).',
  }),
  blockedPids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
    description: 'Process IDs of the waiting sessions, most recently seen first (up to 10).',
  }),
  lockType: t.String({
    example: 'transactionid',
    description:
      'Postgres lock type waited on at the latest sample (for example, relation, tuple, transactionid, advisory).',
  }),
  blockedMode: t.String({
    example: 'ShareLock',
    description:
      'Lock mode requested by the waiting session at the latest sample (for example, ShareLock).',
  }),
  blockingDatabase: t.String({
    description: 'Database of the blocking session. Empty for a prepared transaction.',
  }),
  blockingQueryId: t.String({
    description:
      'Query ID of the blocking statement. Empty when the blocker had none; the group is then a single blocking session.',
  }),
  blockingQuery: t.String({
    description:
      'Normalized text of the blocking statement from Query Insights. Empty when no text is available.',
  }),
  blockingUsers: t.Array(t.String(), {
    description: 'Database users of the blocking sessions (up to 10).',
  }),
  blockingApps: t.Array(t.String(), {
    description: 'Non-empty `application_name` values of the blocking sessions (up to 10).',
  }),
  blockingPids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
    description:
      'Process IDs of the blocking sessions, most recently seen first (up to 10). A prepared transaction reports 0.',
  }),
  blockingPrepared: t.Boolean({
    description: 'True when the blocker is a prepared transaction, which has no session.',
  }),
  blockingInternal: t.Boolean({
    description:
      'True when the blocker is a session the service uses internally, for example for monitoring or replication. Its query text is not returned.',
  }),
  latestBlockingState: t.String({
    example: 'idle in transaction',
    description:
      'State of the blocking session at the latest sample (for example, active, idle in transaction).',
  }),
  latestBlockingXactSeconds: t.Union([
    t.Number({
      description:
        'Age of the blocking transaction at the latest sample, in seconds. `null` when not reported, as for a prepared transaction.',
    }),
    t.Null(),
  ]),
  latestBlockingBackendType: t.String({
    example: 'client backend',
    description:
      'Postgres backend type of the blocker at the latest sample (for example, client backend, autovacuum worker).',
  }),
  blockingSeenWaiting: t.Boolean({
    description: 'True when the blocker was itself waiting on a lock in at least one sample.',
  }),
  sessions: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of distinct waiting sessions in the group.',
  }),
  samples: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of samples in which the group was seen.',
  }),
  longestWaitSeconds: t.Union([
    t.Number({
      description:
        'Longest observed wait of a waiting session, in seconds. `null` when no sample reported how long the session had waited.',
    }),
    t.Null(),
  ]),
  lastSeen: t.Date({
    example: '2026-04-22T14:06:00Z',
    description: 'Time of the latest sample (RFC 3339).',
  }),
})

export const UpgradeWindowSchema = t.Object({
  weekday: t.Integer({
    minimum: 0,
    maximum: 6,
    example: 3,
    description:
      'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
  }),
  startHourUtc: t.UnionEnum([0, 6, 12, 18], {
    example: 12,
    description: 'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18.',
    default: undefined,
  }),
  duration: t.Literal(6, {
    example: 6,
    description:
      'Length of the upgrade window in hours. Currently only a 6-hour window is supported.',
  }),
})

export const UpgradeWindowPutRequestSchema = t.Object({
  weekday: t.Integer({
    minimum: 0,
    maximum: 6,
    example: 3,
    description:
      'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
  }),
  startHourUtc: t.UnionEnum([0, 6, 12, 18], {
    example: 12,
    description:
      'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18. The upgrade window currently lasts 6 hours from this start time.',
    default: undefined,
  }),
})

export const JwtProviderSchema = t.Object({
  name: t.String({
    pattern: '^[a-z0-9-]{1,59}$',
    maxLength: 59,
    example: 'my-oidc-provider',
    description:
      'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
  }),
  issuer: t.String({
    maxLength: 256,
    example: 'https://auth.example.com',
    description:
      'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
  }),
  audience: t.String({
    maxLength: 256,
    example: 'my-clickhouse-service',
    description:
      'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
  }),
  jwksUrl: t.String({
    maxLength: 256,
    example: 'https://auth.example.com/.well-known/jwks.json',
    description:
      'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
  }),
  rolesClaim: t.Optional(
    t.String({
      example: 'clickhouse:roles',
      description:
        'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Absent when no roles claim is configured.',
    }),
  ),
})

export const JwtProviderPostRequestSchema = t.Object({
  name: t.String({
    pattern: '^[a-z0-9-]{1,59}$',
    maxLength: 59,
    example: 'my-oidc-provider',
    description:
      'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
  }),
  issuer: t.String({
    maxLength: 256,
    example: 'https://auth.example.com',
    description:
      'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
  }),
  audience: t.String({
    maxLength: 256,
    example: 'my-clickhouse-service',
    description:
      'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
  }),
  jwksUrl: t.String({
    maxLength: 256,
    example: 'https://auth.example.com/.well-known/jwks.json',
    description:
      'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
  }),
  rolesClaim: t.Optional(
    t.String({
      example: 'clickhouse:roles',
      description:
        'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Omit to configure no roles claim.',
    }),
  ),
})

export const JwtProviderPutRequestSchema = t.Object({
  issuer: t.String({
    maxLength: 256,
    example: 'https://auth.example.com',
    description:
      'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
  }),
  audience: t.String({
    maxLength: 256,
    example: 'my-clickhouse-service',
    description:
      'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
  }),
  jwksUrl: t.String({
    maxLength: 256,
    example: 'https://auth.example.com/.well-known/jwks.json',
    description:
      'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
  }),
  rolesClaim: t.Optional(
    t.String({
      example: 'clickhouse:roles',
      description:
        'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). The request replaces the whole provider configuration, so omitting this field removes an existing roles claim.',
    }),
  ),
})

export const OrganizationPatchRequestSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the organization.' })),
  privateEndpoints: t.Optional(OrganizationPrivateEndpointsPatchSchema),
  enableCoreDumps: t.Optional(
    t.Boolean({
      description:
        'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
    }),
  ),
})

export const PublicPreviewPatchRequestSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether the preview feature should be on.' }),
})

export const InstanceServiceQueryApiEndpointsPostRequestSchema = t.Object({
  roles: t.Array(
    t.UnionEnum(['sql_console_read_only', 'sql_console_admin'], { default: undefined }),
    { description: 'The roles' },
  ),
  openApiKeys: t.Array(t.String(), { description: 'The version of the service query endpoint' }),
  allowedOrigins: t.Optional(
    t.String({ description: 'The allowed origins as comma separated list of domains' }),
  ),
})

export const ServicePostResponseSchema = t.Object({
  service: t.Optional(ServiceSchema),
  password: t.Optional(t.String({ description: 'Password for the newly created service.' })),
})

export const ServicePostRequestSchema = t.Object({
  name: t.String({
    minLength: 1,
    maxLength: 50,
    description: 'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
  }),
  provider: t.UnionEnum(['aws', 'gcp', 'azure'], {
    description: 'Cloud provider',
    default: undefined,
  }),
  region: t.UnionEnum(
    [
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
    ],
    { description: 'Service region.', default: undefined },
  ),
  tier: t.Optional(
    t.UnionEnum(['development', 'production'], {
      description:
        "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production'. Production services scale, Development are fixed size. Azure services don't support Development tier",
      deprecated: true,
      default: undefined,
    }),
  ),
  ipAccessList: t.Array(IpAccessListEntrySchema, {
    description: 'List of IP addresses allowed to access the service',
  }),
  minTotalMemoryGb: t.Optional(
    t.Number({
      minimum: 24,
      maximum: 1068,
      multipleOf: 12,
      example: 48,
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      deprecated: true,
    }),
  ),
  maxTotalMemoryGb: t.Optional(
    t.Number({
      minimum: 24,
      maximum: 1068,
      multipleOf: 12,
      example: 360,
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      deprecated: true,
    }),
  ),
  autoscalingMode: t.Optional(
    t.UnionEnum(['vertical', 'horizontal'], {
      example: 'vertical',
      description:
        'Autoscaling mode. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
      default: undefined,
    }),
  ),
  minReplicaMemoryGb: t.Optional(
    t.Number({
      minimum: 8,
      maximum: 356,
      multipleOf: 4,
      example: 16,
      description:
        'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
    }),
  ),
  maxReplicaMemoryGb: t.Optional(
    t.Number({
      minimum: 8,
      maximum: 356,
      multipleOf: 4,
      example: 120,
      description:
        'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
    }),
  ),
  numReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 3,
      description:
        'Fixed replica count for vertical autoscaling (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas.',
    }),
  ),
  minReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 1,
      description:
        'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
    }),
  ),
  maxReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 5,
      description:
        'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
    }),
  ),
  idleScaling: t.Optional(
    t.Boolean({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    }),
  ),
  idleTimeoutMinutes: t.Optional(
    t.Number({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' }),
  ),
  isReadonly: t.Optional(
    t.Boolean({
      description:
        'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
    }),
  ),
  dataWarehouseId: t.Optional(t.String({ description: 'Data warehouse containing this service' })),
  backupId: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "Optional backup ID used as an initial state for the new service. When used the region and the tier of the new instance must be the same as the values of the original instance. If the backup is stored in your organization's own bucket, `backupEncryptionConfig` is required; it must be omitted otherwise.",
    }),
  ),
  backupEncryptionConfig: t.Optional(BackupEncryptionConfigSchema),
  privateEndpointIds: t.Optional(
    t.Array(t.String(), {
      description:
        'DEPRECATED. To associate the service with private endpoints, first create the service, then use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field to modify private endpoints.',
      deprecated: true,
    }),
  ),
  privatePreviewTermsChecked: t.Optional(
    t.Boolean({
      description:
        'Accept the private preview terms and conditions. It is only needed when creating the first service in the organization in case of a private preview',
    }),
  ),
  releaseChannel: t.Optional(
    t.UnionEnum(['slow', 'default', 'fast'], {
      description:
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
      default: undefined,
    }),
  ),
  byocId: t.Optional(
    t.String({
      description:
        "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
    }),
  ),
  hasTransparentDataEncryption: t.Optional(
    t.Boolean({
      description:
        'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
    }),
  ),
  endpoints: t.Optional(
    t.Array(ServiceEndpointChangeSchema, {
      description: 'List of service endpoints to enable or disable',
    }),
  ),
  profile: t.Optional(
    t.String({
      description:
        "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization. Creating a 'v2-default' service needs Gen 2 enabled for the organization and included in its plan (SCALE or ENTERPRISE) or settings, an AWS region where Gen 2 is available, and no byocId (BYOC infrastructure is not supported). Gen 2 services use a fixed size: minReplicaMemoryGb must equal maxReplicaMemoryGb and the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas). Gen 2 services cannot idle: send idleScaling as false, since it defaults to true.",
    }),
  ),
  complianceType: t.Optional(
    t.UnionEnum(['hipaa', 'pci'], {
      description: 'Type of regulatory compliance for service.',
      default: undefined,
    }),
  ),
  tags: t.Optional(
    t.Array(ResourceTagsV1Schema, {
      maxItems: 50,
      description: 'Tags associated with the service.',
    }),
  ),
  enableCoreDumps: t.Optional(
    t.Boolean({
      description: 'Enables the underlying infra for collecting core dumps. Default is enabled.',
    }),
  ),
  deletionProtection: t.Optional(
    t.Boolean({
      description:
        'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Default is false. Setting it to true requires the `control-plane:service:delete` permission granted for all services in the organization (not service by service), in addition to `control-plane:organization:create-service`.',
    }),
  ),
})

export const ServicePatchRequestSchema = t.Object({
  name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
    }),
  ),
  ipAccessList: t.Optional(IpAccessListPatchSchema),
  privateEndpointIds: t.Optional(InstancePrivateEndpointsPatchSchema),
  releaseChannel: t.Optional(
    t.UnionEnum(['slow', 'default', 'fast'], {
      description:
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel. All services in a warehouse share one release channel, so changing it on one service changes it for all of them. Changing it through a secondary service also requires the `control-plane:service:manage` permission on the warehouse's primary service.",
      default: undefined,
    }),
  ),
  endpoints: t.Optional(
    t.Array(ServiceEndpointChangeSchema, { description: 'List of service endpoints to change' }),
  ),
  transparentDataEncryptionKeyId: t.Optional(
    t.String({ description: 'The id of the key to rotate' }),
  ),
  tags: t.Optional(InstanceTagsPatchSchema),
  enableCoreDumps: t.Optional(
    t.Boolean({
      description: 'If true, the underlying infra is enabled for collecting core dumps.',
    }),
  ),
  deletionProtection: t.Optional(
    t.Boolean({
      description:
        "When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Changing it in either direction requires the `control-plane:service:delete` permission on the service, in addition to `control-plane:service:manage`; sending the current value changes nothing and needs no extra permission. ClickStack services can't be updated through the API; manage their deletion protection in the console.",
    }),
  ),
})

export const ServiceStatePatchRequestSchema = t.Object({
  command: t.UnionEnum(['start', 'stop', 'awake'], {
    description: "Command to change the state: 'start', 'stop', 'awake'.",
    default: undefined,
  }),
})

export const ServiceScalingPatchRequestSchema = t.Object({
  minTotalMemoryGb: t.Optional(
    t.Number({
      minimum: 24,
      maximum: 1068,
      multipleOf: 12,
      example: 48,
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      deprecated: true,
    }),
  ),
  maxTotalMemoryGb: t.Optional(
    t.Number({
      minimum: 24,
      maximum: 1068,
      multipleOf: 12,
      example: 360,
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      deprecated: true,
    }),
  ),
  numReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 3,
      description:
        "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers.",
    }),
  ),
  idleScaling: t.Optional(
    t.Boolean({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    }),
  ),
  idleTimeoutMinutes: t.Optional(
    t.Number({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' }),
  ),
})

export const ServiceScalingPatchResponseSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Unique service ID.' })),
  name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
    }),
  ),
  provider: t.Optional(
    t.UnionEnum(['aws', 'gcp', 'azure'], { description: 'Cloud provider', default: undefined }),
  ),
  region: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Service region.', default: undefined },
    ),
  ),
  state: t.Optional(
    t.UnionEnum(
      [
        'starting',
        'stopping',
        'terminating',
        'softdeleting',
        'awaking',
        'partially_running',
        'provisioning',
        'running',
        'stopped',
        'terminated',
        'softdeleted',
        'degraded',
        'failed',
        'idle',
      ],
      { description: 'Current state of the service.', default: undefined },
    ),
  ),
  clickhouseVersion: t.Optional(t.String({ description: 'ClickHouse version of the service.' })),
  endpoints: t.Optional(
    t.Array(ServiceEndpointSchema, { description: 'List of all service endpoints.' }),
  ),
  tier: t.Optional(
    t.UnionEnum(
      [
        'development',
        'production',
        'dedicated_high_mem',
        'dedicated_high_cpu',
        'dedicated_standard',
        'dedicated_standard_n2d_standard_4',
        'dedicated_standard_n2d_standard_8',
        'dedicated_standard_n2d_standard_32',
        'dedicated_standard_n2d_standard_128',
        'dedicated_standard_n2d_standard_32_16SSD',
        'dedicated_standard_n2d_standard_64_24SSD',
      ],
      {
        description:
          "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production', 'dedicated_high_mem', 'dedicated_high_cpu', 'dedicated_standard', 'dedicated_standard_n2d_standard_4', 'dedicated_standard_n2d_standard_8', 'dedicated_standard_n2d_standard_32', 'dedicated_standard_n2d_standard_128', 'dedicated_standard_n2d_standard_32_16SSD', 'dedicated_standard_n2d_standard_64_24SSD'. Production services scale, Development are fixed size. Azure services don't support Development tier",
        deprecated: true,
        default: undefined,
      },
    ),
  ),
  minTotalMemoryGb: t.Optional(
    t.Number({
      minimum: 24,
      maximum: 1068,
      multipleOf: 12,
      example: 48,
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      deprecated: true,
    }),
  ),
  maxTotalMemoryGb: t.Optional(
    t.Number({
      minimum: 24,
      maximum: 1068,
      multipleOf: 12,
      example: 360,
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      deprecated: true,
    }),
  ),
  minReplicaMemoryGb: t.Optional(
    t.Number({
      minimum: 8,
      maximum: 356,
      multipleOf: 4,
      example: 16,
      description:
        "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales).",
    }),
  ),
  maxReplicaMemoryGb: t.Optional(
    t.Number({
      minimum: 8,
      maximum: 356,
      multipleOf: 4,
      example: 120,
      description:
        "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales).",
    }),
  ),
  numReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 3,
      description:
        "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers. Present only when the service uses vertical autoscaling. For horizontal autoscaling, use minReplicas and maxReplicas instead.",
    }),
  ),
  minReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 1,
      description:
        'Minimum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
    }),
  ),
  maxReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 5,
      description:
        'Maximum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
    }),
  ),
  autoscalingMode: t.UnionEnum(['vertical', 'horizontal'], {
    example: 'vertical',
    description:
      'Configured autoscaling mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory. This is the baseline configuration; the mode currently applied (which may differ while a schedule entry is active) is currentScaling.effectiveAutoscalingMode.',
    default: undefined,
  }),
  replicaMemoryGb: t.Optional(
    t.Number({
      minimum: 8,
      maximum: 356,
      multipleOf: 4,
      example: 32,
      description:
        'Fixed memory per replica in Gb for horizontal autoscaling. Present only when the service uses horizontal autoscaling. Must be a multiple of 4, at least 8 Gb, and at most 120 Gb for non paid services or 356 Gb for paid services.',
    }),
  ),
  idleScaling: t.Optional(
    t.Boolean({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    }),
  ),
  idleTimeoutMinutes: t.Optional(
    t.Number({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' }),
  ),
  ipAccessList: t.Optional(
    t.Array(IpAccessListEntrySchema, {
      description: 'List of IP addresses allowed to access the service',
    }),
  ),
  createdAt: t.Optional(t.Date({ description: 'Service creation timestamp. ISO-8601.' })),
  encryptionKey: t.Optional(
    t.String({ description: 'Optional customer provided disk encryption key' }),
  ),
  encryptionAssumedRoleIdentifier: t.Optional(
    t.String({ description: 'Optional role to use for disk encryption' }),
  ),
  iamRole: t.Optional(t.String({ description: 'IAM role used for accessing objects in s3' })),
  privateEndpointIds: t.Optional(t.Array(t.String(), { description: 'List of private endpoints' })),
  availablePrivateEndpointIds: t.Optional(
    t.Array(t.String(), {
      description: 'List of available private endpoints ids that can be attached to the service',
    }),
  ),
  dataWarehouseId: t.Optional(t.String({ description: 'Data warehouse containing this service' })),
  isPrimary: t.Optional(
    t.Boolean({ description: 'True if this service is the primary service in the data warehouse' }),
  ),
  isReadonly: t.Optional(
    t.Boolean({
      description:
        'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
    }),
  ),
  releaseChannel: t.Optional(
    t.UnionEnum(['slow', 'default', 'fast'], {
      description:
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
      default: undefined,
    }),
  ),
  byocId: t.Optional(
    t.String({
      description:
        "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
    }),
  ),
  hasTransparentDataEncryption: t.Optional(
    t.Boolean({
      description:
        'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
    }),
  ),
  profile: t.Optional(
    t.String({
      description:
        "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization.",
    }),
  ),
  transparentDataEncryptionKeyId: t.Optional(
    t.String({
      description:
        'The ID of the Transparent Data Encryption key used for the service. This is only available if hasTransparentDataEncryption is true.',
    }),
  ),
  encryptionRoleId: t.Optional(
    t.String({
      description:
        'The ID of the IAM role used for encryption. This is only available if hasTransparentDataEncryption is true.',
    }),
  ),
  complianceType: t.Optional(
    t.UnionEnum(['hipaa', 'pci'], {
      description: 'Type of regulatory compliance for service.',
      default: undefined,
    }),
  ),
  tags: t.Optional(
    t.Array(ResourceTagsV1Schema, {
      maxItems: 50,
      description: 'Tags associated with the service.',
    }),
  ),
  enableCoreDumps: t.Optional(
    t.Boolean({
      description:
        "True if the service's underline infra is enabled for collecting core dumps. This is an experimental feature",
    }),
  ),
  deletionProtection: t.Optional(
    t.Boolean({
      description:
        'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off.',
    }),
  ),
  scalingSchedule: t.Optional(ScalingScheduleSchema),
  currentScaling: CurrentScalingSchema,
})

export const ServiceReplicaScalingPatchRequestSchema = t.Object({
  minReplicaMemoryGb: t.Optional(
    t.Number({
      minimum: 8,
      maximum: 356,
      multipleOf: 4,
      example: 16,
      description:
        "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal.",
    }),
  ),
  maxReplicaMemoryGb: t.Optional(
    t.Number({
      minimum: 8,
      maximum: 356,
      multipleOf: 4,
      example: 120,
      description:
        "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal.",
    }),
  ),
  autoscalingMode: t.Optional(
    t.UnionEnum(['vertical', 'horizontal'], {
      example: 'vertical',
      description:
        'Target autoscaling mode. Omit to keep the service on its current mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Switching to horizontal requires the feature to be enabled for the organization.',
      default: undefined,
    }),
  ),
  numReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 3,
      description:
        'Fixed replica count for vertical autoscaling (autoscalingMode "vertical"). Mutually exclusive with minReplicas/maxReplicas. When switching to vertical (autoscalingMode "vertical") with numReplicas and no memory, the service\'s stored baseline per-replica memory is kept as the new vertical range.',
    }),
  ),
  minReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 1,
      description:
        'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
    }),
  ),
  maxReplicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 50,
      example: 5,
      description:
        'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
    }),
  ),
  idleScaling: t.Optional(
    t.Boolean({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    }),
  ),
  idleTimeoutMinutes: t.Optional(
    t.Number({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' }),
  ),
  profile: t.Optional(
    t.String({
      description:
        "Custom instance profile. Omit to leave the current profile unchanged. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. A BYOC profile (e.g. 'v1-standard-byoc-16') is a pin: minReplicaMemoryGb and maxReplicaMemoryGb must both be sent and equal that profile's memory size, and a memory range cannot be combined with it. To move a pinned BYOC service to a memory range, send the range without a profile, or with 'v1-default'. A non-BYOC custom profile other than v2-default cannot be combined with a memory change; send the profile alone to change only the name. The profile cannot switch a service between Gen 1 and Gen 2 hardware (to or from 'v2-default'): the request is rejected with a 400 error; contact support to move it. While a schedule entry is active the new profile is stored on the schedule base config and the running service keeps the entry profile until the window ends. Use the serviceProfiles endpoint to list the profiles available to the organization.",
    }),
  ),
})

export const ServicePasswordPatchResponseSchema = t.Object({
  password: t.Optional(
    t.String({
      description:
        "New service password. Provided only if there was no 'newPasswordHash' in the request",
    }),
  ),
})

export const ServicePasswordPatchRequestSchema = t.Object({
  newPasswordHash: t.Optional(
    t.String({
      description:
        'Optional password hash. Used to avoid password transmission over network. If not provided a new password is generated and is provided in the response. Otherwise this hash is used. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
    }),
  ),
  newDoubleSha1Hash: t.Optional(
    t.String({
      description:
        "Optional double SHA1 password hash for MySQL protocol. If newPasswordHash is not provided this key will be ignored and the generated password will be used. Algorithm: echo -n \"yourpassword\" | sha1sum | tr -d '-' | xxd -r -p | sha1sum | tr -d '-'",
    }),
  ),
})

export const ServicPrivateEndpointePostRequestSchema = t.Object({
  id: t.String({ description: 'Private endpoint identifier' }),
  description: t.Optional(t.String({ description: 'Description of private endpoint' })),
})

export const ServiceClickhouseSettingsPatchRequestSchema = t.Object({
  settings: ServiceClickhouseSettingsMapSchema,
})

export const BackupConfigurationPatchRequestSchema = t.Object({
  backupPeriodInHours: t.Optional(
    t.Union([t.Number({ description: 'The interval in hours between each backup.' }), t.Null()]),
  ),
  backupRetentionPeriodInHours: t.Optional(
    t.Union([
      t.Number({
        description:
          'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
      }),
      t.Null(),
    ]),
  ),
  backupStartTime: t.Optional(
    t.Union([
      t.String({
        description:
          'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
      }),
      t.Null(),
    ]),
  ),
})

export const SnapshotConfigurationPatchRequestSchema = t.Object({
  enabled: t.Optional(
    t.Boolean({ description: 'Whether scheduled snapshots are enabled for the service.' }),
  ),
  gap: t.Optional(
    t.Number({
      description:
        'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
    }),
  ),
  timeFrame: t.Optional(
    t.Number({
      description:
        'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
    }),
  ),
})

export const ApiKeyPostResponseSchema = t.Object({
  key: t.Optional(ApiKeySchema),
  keyId: t.Optional(
    t.String({
      description: "Generated key ID. Provided only if there was no 'hashData' in the request.",
    }),
  ),
  keySecret: t.Optional(
    t.String({
      description: "Generated key secret. Provided only if there was no 'hashData' in the request.",
    }),
  ),
})

export const ApiKeyPostRequestSchema = t.Object({
  name: t.String({ description: 'Name of the key.' }),
  expireAt: t.Optional(
    t.Union([
      t.Date({
        description:
          'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
      }),
      t.Null(),
    ]),
  ),
  state: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        "Initial state of the key: 'enabled', 'disabled'. If not provided the new key will be 'enabled'.",
      default: undefined,
    }),
  ),
  hashData: t.Optional(ApiKeyHashDataSchema),
  roles: t.Optional(
    t.Array(t.UnionEnum(['admin', 'developer', 'query_endpoints'], { default: undefined }), {
      description:
        'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key. Contains at least 1 element.',
      deprecated: true,
    }),
  ),
  assignedRoleIds: t.Optional(
    t.Array(t.String({ format: 'uuid' }), {
      description: 'Array of role UUIDs to assign to the API key',
    }),
  ),
  ipAccessList: t.Optional(
    t.Array(IpAccessListEntrySchema, {
      description: 'List of IP addresses allowed to access the API using this key',
    }),
  ),
})

export const ApiKeyPatchRequestSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the key' })),
  roles: t.Optional(
    t.Array(t.UnionEnum(['admin', 'developer', 'query_endpoints'], { default: undefined }), {
      description: 'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key.',
      deprecated: true,
    }),
  ),
  assignedRoleIds: t.Optional(
    t.Array(t.String({ format: 'uuid' }), {
      description: 'Array of role UUIDs to assign to the API key',
    }),
  ),
  expireAt: t.Optional(
    t.Union([
      t.Date({
        description:
          'Timestamp the key expires. If `null` or is empty the key never expires. ISO-8601.',
      }),
      t.Null(),
    ]),
  ),
  state: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: "State of the key: 'enabled', 'disabled'.",
      default: undefined,
    }),
  ),
  ipAccessList: t.Optional(
    t.Array(IpAccessListEntrySchema, {
      description: 'List of IP addresses allowed to access the API using this key',
    }),
  ),
})

export const MemberPatchRequestSchema = t.Object({
  role: t.Optional(
    t.UnionEnum(['admin', 'developer'], {
      description:
        'DEPRECATED. Use `assignedRoleIds` instead. Role of the member in the organization.',
      deprecated: true,
      default: undefined,
    }),
  ),
  assignedRoleIds: t.Optional(
    t.Array(t.String(), { description: 'List of role IDs to assign to the member' }),
  ),
})

export const InvitationPostRequestSchema = t.Object({
  email: t.String({
    format: 'email',
    description:
      'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
  }),
  role: t.Optional(
    t.UnionEnum(['admin', 'developer'], {
      description:
        'DEPRECATED. Use `assignedRoleIds` instead. Role to assign to the invited user in the organization.',
      deprecated: true,
      default: undefined,
    }),
  ),
  assignedRoleIds: t.Optional(
    t.Array(t.String(), {
      description: 'List of role IDs to assign to the invited user when they accept the invitation',
    }),
  ),
})

export const MemberNotificationSettingsPatchRequestSchema = t.Object({
  rules: t.Array(NotificationSettingRuleSchema, {
    minItems: 1,
    maxItems: 100,
    description: 'Rules to apply. Every rule is applied, in the order given.',
  }),
})

export const ClickPipePostRequestSchema = t.Object({
  name: t.String({ description: 'Name of the ClickPipe.' }),
  source: ClickPipePostSourceSchema,
  destination: ClickPipeMutateDestinationSchema,
  fieldMappings: t.Optional(
    t.Array(ClickPipeFieldMappingSchema, {
      description:
        'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
    }),
  ),
  scaling: t.Optional(ClickPipeScalingSchema),
  settings: t.Optional(ClickPipeSettingsPutRequestSchema),
  startPaused: t.Optional(
    t.Boolean({
      description:
        'Create the ClickPipe in the Stopped state instead of starting ingestion immediately. Start it later with the state endpoint. Not supported for database ClickPipes.',
    }),
  ),
})

export const ClickPipeSchemaDiscoveryRequestSchema = t.Object({
  source: ClickPipeSchemaDiscoverySourceSchema,
})

export const ClickPipePatchRequestSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the ClickPipe.' })),
  source: t.Optional(ClickPipePatchSourceSchema),
  destination: t.Optional(ClickPipePatchDestinationSchema),
  fieldMappings: t.Optional(
    t.Array(ClickPipeFieldMappingSchema, {
      description:
        'Field mappings of the ClickPipe. This will not update the table schema, only the ClickPipe configuration.',
    }),
  ),
  settings: t.Optional(ClickPipeSettingsPutRequestSchema),
})

export const ClickPipeScalingPatchRequestSchema = t.Object({
  replicas: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 40,
      description: 'Number of replicas to scale to. Use to scale Kafka pipes.',
    }),
  ),
  concurrency: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 34,
      description: 'Number of concurrency to scale to. Use to scale S3 pipes.',
      deprecated: true,
    }),
  ),
  replicaCpuMillicores: t.Optional(
    t.Integer({
      minimum: 125,
      maximum: 2000,
      description: 'CPU in millicores for each replica. Use to scale streaming pipes.',
    }),
  ),
  replicaMemoryGb: t.Optional(
    t.Number({
      minimum: 0.5,
      maximum: 8,
      description: 'Memory in GB for each replica. Use to scale streaming pipes.',
    }),
  ),
})

export const ClickPipeStatePatchRequestSchema = t.Object({
  command: t.UnionEnum(['start', 'stop', 'resync'], {
    description: "Command to change the state: 'start', 'stop', 'resync'.",
    default: undefined,
  }),
})

export const ClickPipesCdcScalingPatchRequestSchema = t.Object({
  replicaCpuMillicores: t.Optional(
    t.Integer({
      minimum: 1000,
      maximum: 32000,
      multipleOf: 1000,
      example: 2000,
      description: 'CPU in millicores for DB ClickPipes.',
    }),
  ),
  replicaMemoryGb: t.Optional(
    t.Number({
      minimum: 4,
      maximum: 128,
      multipleOf: 4,
      example: 8,
      description: 'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
    }),
  ),
})

export const ByocInfrastructurePostRequestSchema = t.Object({
  regionId: t.UnionEnum(
    [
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
    ],
    { description: 'Region in which the BYOC infrastructure will be located', default: undefined },
  ),
  accountId: t.String({
    example: '123456789012',
    description:
      'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
  }),
  availabilityZoneSuffixes: t.Optional(
    t.Array(t.UnionEnum(['a', 'b', 'c', 'd', 'e', 'f'], { default: undefined }), {
      description: 'List of availability zone suffixes',
    }),
  ),
  vpcCidrRange: t.Optional(
    t.String({
      example: '10.0.0.0/16',
      description:
        'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
    }),
  ),
  externalId: t.Optional(
    t.String({
      example: 'ch-0a1b2c3d4e5f6789',
      description:
        'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
    }),
  ),
  tenantId: t.Optional(
    t.String({
      description: 'Azure only (required for Azure regions): Entra tenant ID of the subscription',
    }),
  ),
  servicePrincipalClientId: t.Optional(
    t.String({
      description:
        'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
    }),
  ),
  vpcId: t.Optional(
    t.String({
      example: 'vpc-0abc1234def567890',
      description:
        'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
    }),
  ),
  privateSubnetIds: t.Optional(
    t.Array(t.String(), {
      description:
        'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
    }),
  ),
  publicSubnetIds: t.Optional(
    t.Array(t.String(), { description: 'AWS BYO-VPC only: public subnet IDs (at most 6 entries)' }),
  ),
  gcpPodCidrRangeNames: t.Optional(
    t.Array(t.String(), {
      description:
        'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
    }),
  ),
  gcpSharedVpcHostProjectId: t.Optional(
    t.String({
      description:
        'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
    }),
  ),
  tags: t.Optional(ByocInfrastructureTagsSchema),
  accessModel: t.Optional(
    t.String({
      description:
        'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
    }),
  ),
  restrictedFacts: t.Optional(ByocRestrictedFactsSchema),
  displayName: t.Optional(t.String({ description: 'Human readable name for infrastructure' })),
})

export const ByocInfrastructureValidatePostRequestSchema = t.Object({
  regionId: t.UnionEnum(
    [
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
    ],
    { description: 'Region in which the BYOC infrastructure will be located', default: undefined },
  ),
  accountId: t.String({
    example: '123456789012',
    description:
      'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
  }),
  availabilityZoneSuffixes: t.Optional(
    t.Array(t.UnionEnum(['a', 'b', 'c', 'd', 'e', 'f'], { default: undefined }), {
      description: 'List of availability zone suffixes',
    }),
  ),
  vpcCidrRange: t.Optional(
    t.String({
      example: '10.0.0.0/16',
      description:
        'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
    }),
  ),
  externalId: t.Optional(
    t.String({
      example: 'ch-0a1b2c3d4e5f6789',
      description:
        'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
    }),
  ),
  tenantId: t.Optional(
    t.String({
      description: 'Azure only (required for Azure regions): Entra tenant ID of the subscription',
    }),
  ),
  servicePrincipalClientId: t.Optional(
    t.String({
      description:
        'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
    }),
  ),
  vpcId: t.Optional(
    t.String({
      example: 'vpc-0abc1234def567890',
      description:
        'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
    }),
  ),
  privateSubnetIds: t.Optional(
    t.Array(t.String(), {
      description:
        'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
    }),
  ),
  publicSubnetIds: t.Optional(
    t.Array(t.String(), { description: 'AWS BYO-VPC only: public subnet IDs (at most 6 entries)' }),
  ),
  gcpPodCidrRangeNames: t.Optional(
    t.Array(t.String(), {
      description:
        'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
    }),
  ),
  gcpSharedVpcHostProjectId: t.Optional(
    t.String({
      description:
        'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
    }),
  ),
  tags: t.Optional(ByocInfrastructureTagsSchema),
  accessModel: t.Optional(
    t.String({
      description:
        'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
    }),
  ),
  restrictedFacts: t.Optional(ByocRestrictedFactsSchema),
})

export const ByocInfrastructureEnrollmentTokenPostRequestSchema = t.Object({
  ttlSeconds: t.Optional(
    t.Integer({
      minimum: 3600,
      maximum: 86400,
      description:
        'Lifetime of the token in seconds: whole minutes between 3600 and 86400. Omitted: four hours',
    }),
  ),
})

export const ByocInfrastructurePatchRequestSchema = t.Object({
  displayName: t.Optional(
    t.String({ description: 'Human readable name for infrastructure object' }),
  ),
  enablePrivateLink: t.Optional(
    t.Boolean({
      description:
        'Enable or disable private link connectivity on the infrastructure. Disabling is rejected while any service in the organization has active private endpoints',
    }),
  ),
  gcpPscSubnetId: t.Optional(
    t.String({
      description:
        'GCP BYO-VPC only: customer-provided Private Service Connect NAT subnet name required to enable private link. Only accepted together with `enablePrivateLink: true`',
    }),
  ),
  enablePrivateLoadBalancer: t.Optional(
    t.Boolean({
      description: 'Enable or disable the private (internal) load balancer of the infrastructure',
    }),
  ),
  enablePublicLoadBalancer: t.Optional(
    t.Boolean({
      description:
        'Enable or disable the public (internet-facing) load balancer of the infrastructure',
    }),
  ),
  tags: t.Optional(ByocInfrastructureTagsSchema),
})

export const PublicQueryApiEndpointRequestSchema = t.Object({
  name: t.String({ pattern: '\\S', minLength: 1, description: 'Name of the Query API endpoint.' }),
  sql: t.String({
    pattern: '\\S',
    maxLength: 4194304,
    description: 'SQL executed by the endpoint.',
  }),
  database: t.String({ pattern: '\\S', description: 'Database used by the Query API endpoint.' }),
  parameters: t.Optional(
    t.Record(t.String(), t.String(), { description: 'Default query parameters.', default: {} }),
  ),
  apiKeyIds: t.Array(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
    }),
    { minItems: 1, description: 'API key IDs allowed to call the endpoint.' },
  ),
  roles: t.Array(t.String({ minLength: 1 }), {
    minItems: 1,
    description: 'Database roles used by the endpoint.',
  }),
  allowedOrigins: t.Optional(
    t.Array(t.String(), {
      description: 'Origins allowed by the endpoint CORS policy.',
      default: [],
    }),
  ),
})

export const PublicSavedQueryRequestSchema = t.Object({
  name: t.String({ minLength: 1, description: 'Name of the saved query.' }),
  sql: t.String({ maxLength: 4194304, description: 'Saved SQL query.' }),
  database: t.String({ description: 'Database used by the saved query.' }),
  parameters: t.Optional(
    t.Record(t.String(), t.String(), { description: 'Default query parameters.', default: {} }),
  ),
})

export const UdfArgumentSchema = t.Object({
  name: t.String({
    pattern: '^[A-Za-z][A-Za-z0-9_]*$',
    description: 'Name of the argument. Required for Native and JSONEachRow formats.',
  }),
  type: t.String({ description: 'ClickHouse data type of the argument.' }),
})

export const UdfCreateRequestSchema = t.Union([
  t.Object({
    uploadId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Identifier of the uploaded source archive.',
    }),
    runtime: t.UnionEnum(['python3.11', 'native'], { default: undefined }),
    arguments: t.Array(UdfArgumentSchema),
    returnType: t.String(),
    returnName: t.Optional(
      t.Union([t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$' }), t.Null()], { default: null }),
    ),
    commandReadTimeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 10000 }),
    ),
    commandWriteTimeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 10000 }),
    ),
    memoryLimitMib: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 1048576 }), t.Null()], { default: null }),
    ),
    sendChunkHeader: t.Optional(t.Boolean({ default: false })),
    deterministic: t.Optional(
      t.Boolean({
        description:
          'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
        default: false,
      }),
    ),
    format: t.Optional(t.String({ default: 'TabSeparated' })),
    sandboxType: t.Optional(t.UnionEnum(['basic', 'netenable'], { default: 'basic' })),
    type: t.Literal('executable'),
    poolSize: t.Optional(t.Null()),
    maxCommandExecutionTime: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }), t.Null()], {
        default: 10,
      }),
    ),
    functionName: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', maxLength: 64 }),
  }),
  t.Object({
    uploadId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Identifier of the uploaded source archive.',
    }),
    runtime: t.UnionEnum(['python3.11', 'native'], { default: undefined }),
    arguments: t.Array(UdfArgumentSchema),
    returnType: t.String(),
    returnName: t.Optional(
      t.Union([t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$' }), t.Null()], { default: null }),
    ),
    commandReadTimeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 10000 }),
    ),
    commandWriteTimeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 10000 }),
    ),
    memoryLimitMib: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 1048576 }), t.Null()], { default: null }),
    ),
    sendChunkHeader: t.Optional(t.Boolean({ default: false })),
    deterministic: t.Optional(
      t.Boolean({
        description:
          'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
        default: false,
      }),
    ),
    format: t.Optional(t.String({ default: 'TabSeparated' })),
    sandboxType: t.Optional(t.UnionEnum(['basic', 'netenable'], { default: 'basic' })),
    type: t.Literal('executable_pool'),
    poolSize: t.Optional(t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 3 })),
    maxCommandExecutionTime: t.Optional(
      t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 10 }),
    ),
    functionName: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', maxLength: 64 }),
  }),
])

export const UdfVersionCreateRequestSchema = t.Union([
  t.Object({
    uploadId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Identifier of the uploaded source archive.',
    }),
    runtime: t.UnionEnum(['python3.11', 'native'], { default: undefined }),
    arguments: t.Array(UdfArgumentSchema),
    returnType: t.String(),
    returnName: t.Optional(
      t.Union([t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$' }), t.Null()], { default: null }),
    ),
    commandReadTimeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 10000 }),
    ),
    commandWriteTimeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 10000 }),
    ),
    memoryLimitMib: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 1048576 }), t.Null()], { default: null }),
    ),
    sendChunkHeader: t.Optional(t.Boolean({ default: false })),
    deterministic: t.Optional(
      t.Boolean({
        description:
          'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
        default: false,
      }),
    ),
    format: t.Optional(t.String({ default: 'TabSeparated' })),
    sandboxType: t.Optional(t.UnionEnum(['basic', 'netenable'], { default: 'basic' })),
    type: t.Literal('executable'),
    poolSize: t.Optional(t.Null()),
    maxCommandExecutionTime: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }), t.Null()], {
        default: 10,
      }),
    ),
  }),
  t.Object({
    uploadId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Identifier of the uploaded source archive.',
    }),
    runtime: t.UnionEnum(['python3.11', 'native'], { default: undefined }),
    arguments: t.Array(UdfArgumentSchema),
    returnType: t.String(),
    returnName: t.Optional(
      t.Union([t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$' }), t.Null()], { default: null }),
    ),
    commandReadTimeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 10000 }),
    ),
    commandWriteTimeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 10000 }),
    ),
    memoryLimitMib: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 1048576 }), t.Null()], { default: null }),
    ),
    sendChunkHeader: t.Optional(t.Boolean({ default: false })),
    deterministic: t.Optional(
      t.Boolean({
        description:
          'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
        default: false,
      }),
    ),
    format: t.Optional(t.String({ default: 'TabSeparated' })),
    sandboxType: t.Optional(t.UnionEnum(['basic', 'netenable'], { default: 'basic' })),
    type: t.Literal('executable_pool'),
    poolSize: t.Optional(t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 3 })),
    maxCommandExecutionTime: t.Optional(
      t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 10 }),
    ),
  }),
])

export const PublicQueryApiEndpointListItemSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Unique ID of the Query API endpoint.',
    }),
    name: t.String({ description: 'Name of the Query API endpoint.' }),
    database: t.String({ description: 'Database used by the Query API endpoint.' }),
    apiKeyIds: t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      }),
      { description: 'API key IDs allowed to call the endpoint.' },
    ),
    roles: t.Array(t.String(), { description: 'Database roles used by the endpoint.' }),
    allowedOrigins: t.Array(t.String(), {
      description: 'Origins allowed by the endpoint CORS policy.',
    }),
    url: t.String({
      format: 'uri',
      example: 'https://queries.clickhouse.cloud/run/00000000-0000-0000-0000-000000000000',
      description: 'Public URL used to execute the endpoint.',
    }),
    ownerType: t.UnionEnum(['user', 'queryApiEndpoint'], {
      description:
        'Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const PublicQueryApiEndpointSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Unique ID of the Query API endpoint.',
    }),
    name: t.String({ description: 'Name of the Query API endpoint.' }),
    sql: t.String({ maxLength: 4194304, description: 'SQL executed by the endpoint.' }),
    database: t.String({ description: 'Database used by the Query API endpoint.' }),
    parameters: t.Record(t.String(), t.String(), { description: 'Query parameters.' }),
    apiKeyIds: t.Array(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      }),
      { description: 'API key IDs allowed to call the endpoint.' },
    ),
    roles: t.Array(t.String(), { description: 'Database roles used by the endpoint.' }),
    allowedOrigins: t.Array(t.String(), {
      description: 'Origins allowed by the endpoint CORS policy.',
    }),
    url: t.String({
      format: 'uri',
      example: 'https://queries.clickhouse.cloud/run/00000000-0000-0000-0000-000000000000',
      description: 'Public URL used to execute the endpoint.',
    }),
    ownerType: t.UnionEnum(['user', 'queryApiEndpoint'], {
      description:
        'Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const PublicSavedQueryListItemSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Unique ID of the saved query.',
    }),
    name: t.String({ description: 'Name of the saved query.' }),
    database: t.String({ description: 'Database used by the saved query.' }),
  },
  { additionalProperties: false },
)

export const PublicSavedQuerySchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Unique ID of the saved query.',
    }),
    name: t.String({ description: 'Name of the saved query.' }),
    sql: t.String({ maxLength: 4194304, description: 'Saved SQL query.' }),
    database: t.String({ description: 'Database used by the saved query.' }),
    parameters: t.Record(t.String(), t.String(), { description: 'Query parameters.' }),
  },
  { additionalProperties: false },
)

export const UdfUploadSessionSchema = t.Object(
  {
    uploadId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Identifier of the uploaded source archive.',
    }),
    uploadUrl: t.String({
      format: 'uri',
      description: 'Presigned URL for uploading the source archive.',
    }),
    expiresAt: t.Date({ description: 'Presigned-URL expiry timestamp.' }),
  },
  { additionalProperties: false },
)

export const UdfArgumentOutputSchema = t.Object(
  {
    name: t.String({
      pattern: '^[A-Za-z][A-Za-z0-9_]*$',
      description: 'Name of the argument. Required for Native and JSONEachRow formats.',
    }),
    type: t.String({ description: 'ClickHouse data type of the argument.' }),
  },
  { additionalProperties: false },
)

export const UdfSchema = t.Object(
  {
    functionName: t.String({ description: 'Name of the UDF. Unique within the organization.' }),
    version: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      example: 1,
      description: 'Version number of the UDF.',
    }),
    status: t.UnionEnum(['building', 'error', 'ready'], {
      description: 'Build state of this UDF version.',
      default: undefined,
    }),
    runtime: t.UnionEnum(['python3.11', 'native'], {
      description: 'Runtime used to execute the UDF command.',
      default: undefined,
    }),
    type: t.UnionEnum(['executable', 'executable_pool'], {
      description: 'Executable UDF type.',
      default: undefined,
    }),
    arguments: t.Array(UdfArgumentOutputSchema, {
      description: 'Arguments passed to the UDF command.',
    }),
    returnType: t.String({ description: 'ClickHouse data type of the returned value.' }),
    returnName: t.Union([t.String(), t.Null()], {
      description: 'Name of the returned value, or null when unnamed.',
    }),
    poolSize: t.Union([t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }), t.Null()], {
      description: 'Command pool size for executable_pool UDFs.',
    }),
    commandReadTimeout: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      description: 'Command stdout read timeout in milliseconds.',
    }),
    commandWriteTimeout: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      description: 'Command stdin write timeout in milliseconds.',
    }),
    maxCommandExecutionTime: t.Union(
      [t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }), t.Null()],
      { description: 'Maximum command execution time in seconds for executable_pool UDFs.' },
    ),
    memoryLimitMib: t.Union([t.Integer({ minimum: 1, maximum: 1048576 }), t.Null()], {
      description:
        'Maximum memory, in MiB, available to each UDF sandbox process. Null uses the sandbox default.',
      default: null,
    }),
    sendChunkHeader: t.Boolean({
      description: 'Whether ClickHouse sends a row-count chunk header.',
    }),
    deterministic: t.Boolean({
      description: 'Whether ClickHouse may reuse cached query results for this UDF.',
    }),
    format: t.String({ description: 'Input and output format used by the UDF command.' }),
    sandboxType: t.UnionEnum(['basic', 'netenable'], {
      description: 'Sandbox isolation level.',
      default: undefined,
    }),
    sandboxVersion: t.UnionEnum(['v1', 'v2', 'v3'], {
      description: 'Sandbox runtime version.',
      default: undefined,
    }),
    error: t.Union([t.String(), t.Null()], {
      description: 'Build error, or null when no build error is present.',
    }),
    createdAt: t.Date({ description: 'Creation timestamp.' }),
    updatedAt: t.Date({ description: 'Last-update timestamp.' }),
  },
  { additionalProperties: false },
)

export const UdfAttachmentSchema = t.Object(
  {
    functionName: t.String({ description: 'Name of the UDF.' }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the attached service.',
    }),
    status: t.UnionEnum(['deployed', 'deprovisioning', 'error', 'provisioning', 'standby'], {
      description: 'Current attachment lifecycle state.',
      default: undefined,
    }),
    version: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      example: 1,
      description: 'Attached UDF version.',
    }),
  },
  { additionalProperties: false },
)
