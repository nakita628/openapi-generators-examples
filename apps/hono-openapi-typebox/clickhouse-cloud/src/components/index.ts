import { Type, type Static } from 'typebox'

export const ResourceTagsV1Schema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-zA-Z0-9._-]+$',
      minLength: 1,
      maxLength: 128,
      description: 'Tag key. Must be alphanumeric with dashes, underscores and dots.',
    }),
    value: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9._-]+$',
        maxLength: 256,
        description: 'Tag value. Must be alphanumeric with dashes, underscores and dots.',
      }),
    ),
  },
  { ref: 'ResourceTagsV1', examples: [{ key: 'Environment', value: 'staging' }] },
)

export type ResourceTagsV1 = Static<typeof ResourceTagsV1Schema>

export const ScalingScheduleEntrySchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Unique identifier for this schedule entry.' }),
    name: Type.String({ description: 'Human-readable label for this schedule entry.' }),
    weekdays: Type.Array(Type.Integer(), {
      minItems: 1,
      description:
        'Days of the week this entry applies to. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
    }),
    startHourUtc: Type.Integer({
      minimum: 0,
      maximum: 23,
      description: 'UTC hour (0–23) when this entry becomes active (inclusive).',
    }),
    endHourUtc: Type.Integer({
      minimum: 1,
      maximum: 24,
      description:
        'UTC hour (1–24) when this entry deactivates (exclusive). Must differ from startHourUtc. Set to 24 to end at midnight. Values less than startHourUtc create an overnight window spanning midnight.',
    }),
    autoscalingMode: Type.Union([Type.Literal('vertical'), Type.Literal('horizontal')], {
      description:
        'Autoscaling mode for this entry. "vertical" runs a fixed replica count while memory scales; "horizontal" scales the replica count at a fixed per-replica memory. Defaults to "vertical" for entries persisted before the mode was exposed.',
    }),
    minReplicaMemoryGb: Type.Optional(
      Type.Number({
        description:
          'Minimum memory per replica (Gb) during this window. A range in vertical; in horizontal it equals maxReplicaMemoryGb (memory is fixed while the replica count scales).',
      }),
    ),
    maxReplicaMemoryGb: Type.Optional(
      Type.Number({
        description:
          'Maximum memory per replica (Gb) during this window. A range in vertical; in horizontal it equals minReplicaMemoryGb (memory is fixed while the replica count scales).',
      }),
    ),
    minReplicas: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of replicas during this window. For a horizontal entry the replica count scales between minReplicas and maxReplicas; for a vertical entry minReplicas and maxReplicas are equal and report the fixed replica count (both omitted when the entry stored no count).',
      }),
    ),
    maxReplicas: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of replicas during this window. For a horizontal entry the replica count scales between minReplicas and maxReplicas; for a vertical entry minReplicas and maxReplicas are equal and report the fixed replica count (both omitted when the entry stored no count).',
      }),
    ),
    idleScaling: Type.Optional(
      Type.Boolean({
        description:
          'Whether idle scaling is enabled during this window. Never true on a Gen 2 (v2-default) service.',
      }),
    ),
    idleTimeoutMinutes: Type.Optional(
      Type.Integer({ description: 'Idle timeout in minutes during this window.' }),
    ),
    isActiveNow: Type.Boolean({
      description:
        'Whether this entry is currently active. Scheduled times are indicative — actions are applied on a best-effort basis and may be delayed by a few minutes.',
    }),
  },
  { ref: 'ScalingScheduleEntry' },
)

export type ScalingScheduleEntry = Static<typeof ScalingScheduleEntrySchema>

export const ScalingScheduleBaseConfigSchema = Type.Object(
  {
    autoscalingMode: Type.Optional(
      Type.Union([Type.Literal('vertical'), Type.Literal('horizontal')], {
        description:
          'Autoscaling mode applied when no schedule entry is active. "vertical" runs a fixed replica count while memory scales; "horizontal" scales the replica count at a fixed per-replica memory.',
      }),
    ),
    minReplicaMemoryGb: Type.Optional(
      Type.Number({
        description:
          'Minimum memory per replica (Gb) when no schedule entry is active. Absent for services that do not autoscale memory.',
      }),
    ),
    maxReplicaMemoryGb: Type.Optional(
      Type.Number({
        description:
          'Maximum memory per replica (Gb) when no schedule entry is active. Absent for services that do not autoscale memory.',
      }),
    ),
    minReplicas: Type.Optional(
      Type.Integer({ description: 'Minimum number of replicas when no schedule entry is active.' }),
    ),
    maxReplicas: Type.Optional(
      Type.Integer({ description: 'Maximum number of replicas when no schedule entry is active.' }),
    ),
    idleScaling: Type.Optional(
      Type.Boolean({
        description: 'Whether idle scaling is enabled when no schedule entry is active.',
      }),
    ),
    idleTimeoutMinutes: Type.Optional(
      Type.Integer({ description: 'Idle timeout in minutes when no schedule entry is active.' }),
    ),
  },
  { ref: 'ScalingScheduleBaseConfig' },
)

export type ScalingScheduleBaseConfig = Static<typeof ScalingScheduleBaseConfigSchema>

export const ScalingScheduleSchema = Type.Object(
  {
    entries: Type.Array(ScalingScheduleEntrySchema, { description: 'List of schedule entries.' }),
    baseConfig: ScalingScheduleBaseConfigSchema,
    activeEntryId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'ID of the currently-active schedule entry. Absent when no entry is active and the base config is in effect.',
      }),
    ),
  },
  { ref: 'ScalingSchedule' },
)

export type ScalingSchedule = Static<typeof ScalingScheduleSchema>

export const ScalingScheduleEntryRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'Human-readable label for this schedule entry.',
      examples: ['Business hours'],
    }),
    weekdays: Type.Array(Type.Integer(), {
      minItems: 1,
      description:
        'Days of the week this entry applies to. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
      examples: [[1, 2, 3, 4, 5]],
    }),
    startHourUtc: Type.Integer({
      minimum: 0,
      maximum: 23,
      description: 'UTC hour (0–23) when this entry becomes active (inclusive).',
      examples: [9],
    }),
    endHourUtc: Type.Integer({
      minimum: 1,
      maximum: 24,
      description:
        'UTC hour (1–24) when this entry deactivates (exclusive). Must differ from startHourUtc. Set to 24 to end at midnight. Values less than startHourUtc create an overnight window spanning midnight.',
      examples: [17],
    }),
    autoscalingMode: Type.Optional(
      Type.Union([Type.Literal('vertical'), Type.Literal('horizontal')], {
        description:
          'Autoscaling mode for this entry. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
        examples: ['vertical'],
      }),
    ),
    minReplicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 8,
        maximum: 356,
        multipleOf: 4,
        description:
          'Minimum memory per replica (Gb). Optional for vertical entries — provide both bounds for a memory range, or omit both to inherit memory from the base scaling config. Required for horizontal (both bounds, equal to maxReplicaMemoryGb — memory is fixed while the replica count scales). The upper bound is tier-dependent (lower for non-paid organizations) and enforced when the entry is applied.',
        examples: [16],
      }),
    ),
    maxReplicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 8,
        maximum: 356,
        multipleOf: 4,
        description:
          'Maximum memory per replica (Gb). Optional for vertical entries — provide both bounds for a memory range, or omit both to inherit memory from the base scaling config. Required for horizontal (both bounds, equal to minReplicaMemoryGb — memory is fixed while the replica count scales). The upper bound is tier-dependent (lower for non-paid organizations) and enforced when the entry is applied.',
        examples: [16],
      }),
    ),
    numReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Fixed replica count for a vertical entry (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
        examples: [3],
      }),
    ),
    minReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in a horizontal entry (autoscalingMode "horizontal"); when autoscalingMode is omitted or "vertical", an equal band (minReplicas === maxReplicas) is instead an accepted vertical fixed count and needs no horizontal entitlement. Must be provided together with maxReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
        examples: [2],
      }),
    ),
    maxReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in a horizontal entry (autoscalingMode "horizontal"); when autoscalingMode is omitted or "vertical", an equal band (minReplicas === maxReplicas) is instead an accepted vertical fixed count and needs no horizontal entitlement. Must be provided together with minReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
        examples: [3],
      }),
    ),
    idleScaling: Type.Optional(
      Type.Boolean({
        description:
          'Whether idle scaling is enabled during this window. Cannot be true on a Gen 2 (v2-default) service.',
      }),
    ),
    idleTimeoutMinutes: Type.Optional(
      Type.Integer({ description: 'Idle timeout in minutes during this window.' }),
    ),
  },
  { ref: 'ScalingScheduleEntryRequest' },
)

export type ScalingScheduleEntryRequest = Static<typeof ScalingScheduleEntryRequestSchema>

export const ScalingSchedulePostRequestSchema = Type.Object(
  {
    entries: Type.Array(ScalingScheduleEntryRequestSchema, {
      description: 'List of schedule entries. Pass an empty array to clear the schedule.',
    }),
  },
  { ref: 'ScalingSchedulePostRequest' },
)

export type ScalingSchedulePostRequest = Static<typeof ScalingSchedulePostRequestSchema>

export const CurrentScalingSchema = Type.Object(
  {
    effectiveAutoscalingMode: Type.Optional(
      Type.Union([Type.Literal('vertical'), Type.Literal('horizontal')], {
        description:
          'Autoscaling mode currently in effect on the running service. May diverge from the configured baseline mode while a schedule entry is active.',
      }),
    ),
    effectiveMinReplicaMemoryGb: Type.Optional(
      Type.Number({
        description:
          'Minimum memory per replica (Gb) currently applied to the running service. May diverge from the top-level `minReplicaMemoryGb` baseline while a schedule entry is active.',
      }),
    ),
    effectiveMaxReplicaMemoryGb: Type.Optional(
      Type.Number({
        description:
          'Maximum memory per replica (Gb) currently applied to the running service. May diverge from the top-level `maxReplicaMemoryGb` baseline while a schedule entry is active. Reflects the stored value: normally equal to `effectiveMinReplicaMemoryGb` in horizontal mode, but a legacy service stored with an unequal memory range reports the stored bounds as-is.',
      }),
    ),
    effectiveMinReplicas: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of replicas currently applied to the running service. May diverge from the baseline while a schedule entry is active. Reflects the stored value: normally equal to `effectiveMaxReplicas` in vertical mode (a fixed replica count), but a legacy service stored with an unequal replica range reports the stored bounds as-is.',
      }),
    ),
    effectiveMaxReplicas: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of replicas currently applied to the running service. May diverge from the baseline while a schedule entry is active.',
      }),
    ),
    effectiveIdleScaling: Type.Optional(
      Type.Boolean({
        description:
          'Whether idle scaling is currently in effect on the service. May diverge from the top-level `idleScaling` baseline while a schedule entry is active.',
      }),
    ),
    effectiveIdleTimeoutMinutes: Type.Optional(
      Type.Integer({
        description:
          'Idle timeout in minutes currently in effect on the service. May diverge from the top-level `idleTimeoutMinutes` baseline while a schedule entry is active.',
      }),
    ),
    activeEntryId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'ID of the schedule entry whose values are currently applied to the service. Absent when no entry is active.',
      }),
    ),
  },
  { ref: 'CurrentScaling' },
)

export type CurrentScaling = Static<typeof CurrentScalingSchema>

export const ServiceEndpointSchema = Type.Object(
  {
    protocol: Type.Optional(
      Type.Union([Type.Literal('https'), Type.Literal('nativesecure'), Type.Literal('mysql')], {
        description: "Endpoint protocol: 'https', 'nativesecure', 'mysql'.",
        examples: ['mysql'],
      }),
    ),
    host: Type.Optional(Type.String({ description: 'Service host name' })),
    port: Type.Optional(Type.Number({ description: 'Numeric port' })),
    username: Type.Optional(
      Type.Union([Type.String({ description: 'Optional username for the endpoint' }), Type.Null()]),
    ),
  },
  { ref: 'ServiceEndpoint' },
)

export type ServiceEndpoint = Static<typeof ServiceEndpointSchema>

export const IpAccessListEntrySchema = Type.Object(
  {
    source: Type.Optional(Type.String({ description: 'IP or CIDR' })),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of IPv4 address or IPv4 CIDR to allow access from',
      }),
    ),
  },
  { ref: 'IpAccessListEntry' },
)

export type IpAccessListEntry = Static<typeof IpAccessListEntrySchema>

export const ServiceSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique service ID.' })),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
      }),
    ),
    provider: Type.Optional(
      Type.Union([Type.Literal('aws'), Type.Literal('gcp'), Type.Literal('azure')], {
        description: 'Cloud provider',
      }),
    ),
    region: Type.Optional(
      Type.Union(
        [
          Type.Literal('ap-northeast-1'),
          Type.Literal('ap-northeast-2'),
          Type.Literal('ap-south-1'),
          Type.Literal('ap-southeast-1'),
          Type.Literal('ap-southeast-2'),
          Type.Literal('ca-central-1'),
          Type.Literal('eu-central-1'),
          Type.Literal('eu-west-1'),
          Type.Literal('eu-west-2'),
          Type.Literal('il-central-1'),
          Type.Literal('us-east-1'),
          Type.Literal('us-east-2'),
          Type.Literal('us-west-2'),
          Type.Literal('us-east1'),
          Type.Literal('us-central1'),
          Type.Literal('europe-west2'),
          Type.Literal('europe-west4'),
          Type.Literal('asia-southeast1'),
          Type.Literal('asia-northeast1'),
          Type.Literal('eastus'),
          Type.Literal('eastus2'),
          Type.Literal('westus3'),
          Type.Literal('germanywestcentral'),
          Type.Literal('centralus'),
        ],
        { description: 'Service region.' },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('starting'),
          Type.Literal('stopping'),
          Type.Literal('terminating'),
          Type.Literal('softdeleting'),
          Type.Literal('awaking'),
          Type.Literal('partially_running'),
          Type.Literal('provisioning'),
          Type.Literal('running'),
          Type.Literal('stopped'),
          Type.Literal('terminated'),
          Type.Literal('softdeleted'),
          Type.Literal('degraded'),
          Type.Literal('failed'),
          Type.Literal('idle'),
        ],
        { description: 'Current state of the service.' },
      ),
    ),
    clickhouseVersion: Type.Optional(
      Type.String({ description: 'ClickHouse version of the service.' }),
    ),
    endpoints: Type.Optional(
      Type.Array(ServiceEndpointSchema, { description: 'List of all service endpoints.' }),
    ),
    tier: Type.Optional(
      Type.Union(
        [
          Type.Literal('development'),
          Type.Literal('production'),
          Type.Literal('dedicated_high_mem'),
          Type.Literal('dedicated_high_cpu'),
          Type.Literal('dedicated_standard'),
          Type.Literal('dedicated_standard_n2d_standard_4'),
          Type.Literal('dedicated_standard_n2d_standard_8'),
          Type.Literal('dedicated_standard_n2d_standard_32'),
          Type.Literal('dedicated_standard_n2d_standard_128'),
          Type.Literal('dedicated_standard_n2d_standard_32_16SSD'),
          Type.Literal('dedicated_standard_n2d_standard_64_24SSD'),
        ],
        {
          description:
            "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production', 'dedicated_high_mem', 'dedicated_high_cpu', 'dedicated_standard', 'dedicated_standard_n2d_standard_4', 'dedicated_standard_n2d_standard_8', 'dedicated_standard_n2d_standard_32', 'dedicated_standard_n2d_standard_128', 'dedicated_standard_n2d_standard_32_16SSD', 'dedicated_standard_n2d_standard_64_24SSD'. Production services scale, Development are fixed size. Azure services don't support Development tier",
          deprecated: true,
        },
      ),
    ),
    minTotalMemoryGb: Type.Optional(
      Type.Number({
        minimum: 24,
        maximum: 1068,
        multipleOf: 12,
        description:
          "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
        examples: [48],
        deprecated: true,
      }),
    ),
    maxTotalMemoryGb: Type.Optional(
      Type.Number({
        minimum: 24,
        maximum: 1068,
        multipleOf: 12,
        description:
          "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
        examples: [360],
        deprecated: true,
      }),
    ),
    minReplicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 8,
        maximum: 356,
        multipleOf: 4,
        description:
          'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
        examples: [16],
      }),
    ),
    maxReplicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 8,
        maximum: 356,
        multipleOf: 4,
        description:
          'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
        examples: [120],
      }),
    ),
    numReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers. Present only when the service uses vertical autoscaling. For horizontal autoscaling, use minReplicas and maxReplicas instead.",
        examples: [3],
      }),
    ),
    minReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Minimum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
        examples: [1],
      }),
    ),
    maxReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Maximum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
        examples: [5],
      }),
    ),
    autoscalingMode: Type.Union([Type.Literal('vertical'), Type.Literal('horizontal')], {
      description:
        'Configured autoscaling mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory. This is the baseline configuration; the mode currently applied (which may differ while a schedule entry is active) is currentScaling.effectiveAutoscalingMode.',
      examples: ['vertical'],
    }),
    replicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 8,
        maximum: 356,
        multipleOf: 4,
        description:
          'Fixed memory per replica in Gb for horizontal autoscaling. Present only when the service uses horizontal autoscaling. Must be a multiple of 4, at least 8 Gb, and at most 120 Gb for non paid services or 356 Gb for paid services.',
        examples: [32],
      }),
    ),
    idleScaling: Type.Optional(
      Type.Boolean({
        description:
          'When set to true the service is allowed to scale down to zero when idle. True by default.',
      }),
    ),
    idleTimeoutMinutes: Type.Optional(
      Type.Number({
        description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
      }),
    ),
    ipAccessList: Type.Optional(
      Type.Array(IpAccessListEntrySchema, {
        description: 'List of IP addresses allowed to access the service',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Service creation timestamp. ISO-8601.' }),
    ),
    encryptionKey: Type.Optional(
      Type.String({ description: 'Optional customer provided disk encryption key' }),
    ),
    encryptionAssumedRoleIdentifier: Type.Optional(
      Type.String({ description: 'Optional role to use for disk encryption' }),
    ),
    iamRole: Type.Optional(
      Type.String({ description: 'IAM role used for accessing objects in s3' }),
    ),
    privateEndpointIds: Type.Optional(
      Type.Array(Type.String(), { description: 'List of private endpoints' }),
    ),
    availablePrivateEndpointIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of available private endpoints ids that can be attached to the service',
      }),
    ),
    dataWarehouseId: Type.Optional(
      Type.String({ description: 'Data warehouse containing this service' }),
    ),
    isPrimary: Type.Optional(
      Type.Boolean({
        description: 'True if this service is the primary service in the data warehouse',
      }),
    ),
    isReadonly: Type.Optional(
      Type.Boolean({
        description:
          'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
      }),
    ),
    releaseChannel: Type.Optional(
      Type.Union([Type.Literal('slow'), Type.Literal('default'), Type.Literal('fast')], {
        description:
          "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
      }),
    ),
    byocId: Type.Optional(
      Type.String({
        description:
          "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
      }),
    ),
    hasTransparentDataEncryption: Type.Optional(
      Type.Boolean({
        description:
          'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
      }),
    ),
    profile: Type.Optional(
      Type.String({
        description:
          "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization.",
      }),
    ),
    transparentDataEncryptionKeyId: Type.Optional(
      Type.String({
        description:
          'The ID of the Transparent Data Encryption key used for the service. This is only available if hasTransparentDataEncryption is true.',
      }),
    ),
    encryptionRoleId: Type.Optional(
      Type.String({
        description:
          'The ID of the IAM role used for encryption. This is only available if hasTransparentDataEncryption is true.',
      }),
    ),
    complianceType: Type.Optional(
      Type.Union([Type.Literal('hipaa'), Type.Literal('pci')], {
        description: 'Type of regulatory compliance for service.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(ResourceTagsV1Schema, {
        maxItems: 50,
        description: 'Tags associated with the service.',
      }),
    ),
    enableCoreDumps: Type.Optional(
      Type.Boolean({
        description:
          "True if the service's underline infra is enabled for collecting core dumps. This is an experimental feature",
      }),
    ),
    deletionProtection: Type.Optional(
      Type.Boolean({
        description:
          'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off.',
      }),
    ),
    scalingSchedule: Type.Optional(ScalingScheduleSchema),
    currentScaling: CurrentScalingSchema,
  },
  { ref: 'Service' },
)

export type Service = Static<typeof ServiceSchema>

export const PrivateEndpointConfigSchema = Type.Object(
  {
    endpointServiceId: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the interface endpoint you created in your VPC with the AWS(Service Name), GCP(Target Service) or AZURE (Private Link Service) resource',
      }),
    ),
    privateDnsHostname: Type.Optional(
      Type.String({ description: 'Private DNS Hostname of the VPC you created' }),
    ),
  },
  { ref: 'PrivateEndpointConfig' },
)

export type PrivateEndpointConfig = Static<typeof PrivateEndpointConfigSchema>

export const ServiceQueryAPIEndpointSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The id of the service query endpoint' })),
    openApiKeys: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of OpenAPI keys that can access the service query endpoint',
      }),
    ),
    roles: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('sql_console_read_only'), Type.Literal('sql_console_admin')]),
        { description: 'List of roles that can access the service query endpoint' },
      ),
    ),
    allowedOrigins: Type.Optional(
      Type.String({ description: 'The allowed origins as comma separated list of domains' }),
    ),
  },
  { ref: 'ServiceQueryAPIEndpoint' },
)

export type ServiceQueryAPIEndpoint = Static<typeof ServiceQueryAPIEndpointSchema>

export const ServiceEndpointChangeSchema = Type.Object(
  {
    protocol: Type.Optional(
      Type.Literal('mysql', { description: 'Endpoint protocol', examples: ['mysql'] }),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Enable or disable the endpoint' })),
  },
  { ref: 'ServiceEndpointChange' },
)

export type ServiceEndpointChange = Static<typeof ServiceEndpointChangeSchema>

export const BackupEncryptionConfigSchema = Type.Any({
  ref: 'BackupEncryptionConfig',
  description:
    'The `encryption_config.json` stored alongside this backup in your bucket, passed through unchanged. Supply the file contents verbatim rather than constructing this object — its shape is versioned and depends on your cloud provider. See [Export backups to your own cloud account](https://clickhouse.com/docs/cloud/manage/backups/export-backups-to-own-cloud-account) for what it contains.\n\nAccepted only for organizations enrolled in the private preview, and only when the backup is of a service that has transparent data encryption enabled. Such a restore always produces a service with transparent data encryption enabled, inherited from the source service.',
  examples: [
    {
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
  ],
})

export type BackupEncryptionConfig = Static<typeof BackupEncryptionConfigSchema>

export const IpAccessListPatchSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(IpAccessListEntrySchema, {
        description: 'Elements to add. Executed after "remove" part is processed.',
      }),
    ),
    remove: Type.Optional(
      Type.Array(IpAccessListEntrySchema, {
        description: 'Elements to remove. Executed before "add" part is processed.',
      }),
    ),
  },
  { ref: 'IpAccessListPatch' },
)

export type IpAccessListPatch = Static<typeof IpAccessListPatchSchema>

export const InstanceTagsPatchSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(ResourceTagsV1Schema, {
        maxItems: 50,
        description: 'Elements to add. Executed after "remove" part is processed.',
      }),
    ),
    remove: Type.Optional(
      Type.Array(ResourceTagsV1Schema, {
        maxItems: 50,
        description: 'Elements to remove. Executed before "add" part is processed.',
      }),
    ),
  },
  { ref: 'InstanceTagsPatch' },
)

export type InstanceTagsPatch = Static<typeof InstanceTagsPatchSchema>

export const InstancePrivateEndpointsPatchSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Elements to add. Executed after "remove" part is processed.',
      }),
    ),
    remove: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Elements to remove. Executed before "add" part is processed.',
      }),
    ),
  },
  { ref: 'InstancePrivateEndpointsPatch' },
)

export type InstancePrivateEndpointsPatch = Static<typeof InstancePrivateEndpointsPatchSchema>

export const InstancePrivateEndpointSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Private endpoint identifier' })),
    description: Type.Optional(Type.String({ description: 'Description of private endpoint' })),
    cloudProvider: Type.Optional(
      Type.Union([Type.Literal('gcp'), Type.Literal('aws'), Type.Literal('azure')], {
        description: 'Cloud provider in which the private endpoint is lcoated',
      }),
    ),
    region: Type.Optional(
      Type.Union(
        [
          Type.Literal('ap-northeast-1'),
          Type.Literal('ap-northeast-2'),
          Type.Literal('ap-south-1'),
          Type.Literal('ap-southeast-1'),
          Type.Literal('ap-southeast-2'),
          Type.Literal('ca-central-1'),
          Type.Literal('eu-central-1'),
          Type.Literal('eu-west-1'),
          Type.Literal('eu-west-2'),
          Type.Literal('il-central-1'),
          Type.Literal('us-east-1'),
          Type.Literal('us-east-2'),
          Type.Literal('us-west-2'),
          Type.Literal('us-east1'),
          Type.Literal('us-central1'),
          Type.Literal('europe-west2'),
          Type.Literal('europe-west4'),
          Type.Literal('asia-southeast1'),
          Type.Literal('asia-northeast1'),
          Type.Literal('eastus'),
          Type.Literal('eastus2'),
          Type.Literal('westus3'),
          Type.Literal('germanywestcentral'),
          Type.Literal('centralus'),
        ],
        { description: 'Region in which the private endpoint is located' },
      ),
    ),
  },
  { ref: 'InstancePrivateEndpoint' },
)

export type InstancePrivateEndpoint = Static<typeof InstancePrivateEndpointSchema>

export const OrganizationPrivateEndpointSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Private endpoint identifier' })),
    description: Type.Optional(Type.String({ description: 'Description of private endpoint' })),
    cloudProvider: Type.Optional(
      Type.Union([Type.Literal('gcp'), Type.Literal('aws'), Type.Literal('azure')], {
        description: 'Cloud provider in which the private endpoint is lcoated',
      }),
    ),
    region: Type.Optional(
      Type.Union(
        [
          Type.Literal('ap-northeast-1'),
          Type.Literal('ap-northeast-2'),
          Type.Literal('ap-south-1'),
          Type.Literal('ap-southeast-1'),
          Type.Literal('ap-southeast-2'),
          Type.Literal('ca-central-1'),
          Type.Literal('eu-central-1'),
          Type.Literal('eu-west-1'),
          Type.Literal('eu-west-2'),
          Type.Literal('il-central-1'),
          Type.Literal('us-east-1'),
          Type.Literal('us-east-2'),
          Type.Literal('us-west-2'),
          Type.Literal('us-east1'),
          Type.Literal('us-central1'),
          Type.Literal('europe-west2'),
          Type.Literal('europe-west4'),
          Type.Literal('asia-southeast1'),
          Type.Literal('asia-northeast1'),
          Type.Literal('eastus'),
          Type.Literal('eastus2'),
          Type.Literal('westus3'),
          Type.Literal('germanywestcentral'),
          Type.Literal('centralus'),
        ],
        { description: 'Region in which the private endpoint is located' },
      ),
    ),
  },
  { ref: 'OrganizationPrivateEndpoint' },
)

export type OrganizationPrivateEndpoint = Static<typeof OrganizationPrivateEndpointSchema>

export const ByocConfigSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier of the BYOC configuration' })),
    state: Type.Optional(
      Type.String({
        description:
          "State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready",
        examples: ['infra-ready'],
      }),
    ),
    accountId: Type.Optional(
      Type.String({
        description:
          'Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID',
        examples: ['123456789012'],
      }),
    ),
    accountName: Type.Optional(
      Type.String({
        description:
          'DEPRECATED. Use `accountId` instead. Cloud account ID the BYOC infrastructure is bound to',
        deprecated: true,
      }),
    ),
    regionId: Type.Optional(
      Type.Union(
        [
          Type.Literal('ap-northeast-1'),
          Type.Literal('ap-northeast-2'),
          Type.Literal('ap-south-1'),
          Type.Literal('ap-southeast-1'),
          Type.Literal('ap-southeast-2'),
          Type.Literal('ca-central-1'),
          Type.Literal('eu-central-1'),
          Type.Literal('eu-west-1'),
          Type.Literal('eu-west-2'),
          Type.Literal('il-central-1'),
          Type.Literal('us-east-1'),
          Type.Literal('us-east-2'),
          Type.Literal('us-west-2'),
          Type.Literal('us-east1'),
          Type.Literal('us-central1'),
          Type.Literal('europe-west2'),
          Type.Literal('europe-west4'),
          Type.Literal('asia-southeast1'),
          Type.Literal('asia-northeast1'),
          Type.Literal('eastus'),
          Type.Literal('eastus2'),
          Type.Literal('westus3'),
          Type.Literal('germanywestcentral'),
          Type.Literal('centralus'),
        ],
        {
          description:
            'Region for which the BYOC has been configured and where it is possible to create services',
        },
      ),
    ),
    cloudProvider: Type.Optional(
      Type.Union([Type.Literal('gcp'), Type.Literal('aws'), Type.Literal('azure')], {
        description: 'Cloud provider of the region',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Human readable name for infrastructure' }),
    ),
    accessModel: Type.Optional(
      Type.String({
        description:
          'How ClickHouse reaches the infrastructure: `standard` through a management role in your account, or `restricted` through a connector you install in a cluster you own',
        examples: ['standard'],
      }),
    ),
  },
  { ref: 'ByocConfig' },
)

export type ByocConfig = Static<typeof ByocConfigSchema>

export const ByocRestrictedFactsSchema = Type.Object(
  {
    clusterName: Type.String({ description: 'Name of the EKS cluster the connector runs in' }),
    platformNodeGroup: Type.Optional(
      Type.String({ description: 'Node group the platform components run on. Omitted: `system`' }),
    ),
    availabilityZones: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'At least three distinct availability zones of the region. Omitted: the region default',
      }),
    ),
    namespacePrefix: Type.Optional(
      Type.String({
        description:
          'Prefix of the namespace each service runs in. Must match the executor configuration. Omitted: `ns-`',
      }),
    ),
    executorRoleArn: Type.Optional(
      Type.String({
        description:
          'Direct image mode only (required there): IAM role of the connector executor, in `accountId`',
      }),
    ),
    nodeRoleArns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Direct image mode only (required there): IAM roles of the cluster nodes, in `accountId`',
      }),
    ),
    imageMode: Type.String({
      description:
        'How the connector pulls platform images: `direct` from the ClickHouse registry, or `bundle` from `imageRegistry`',
      examples: ['bundle'],
    }),
    imageRegistry: Type.Optional(
      Type.String({
        description:
          'Bundle image mode only (required there): OCI repository root holding the platform images',
      }),
    ),
    dataBucket: Type.String({ description: 'S3 bucket services store data in' }),
    backupBucket: Type.String({ description: 'S3 bucket services store backups in' }),
    storageRoleArn: Type.String({
      description: 'IAM role services assume to reach the buckets, in `accountId`',
    }),
    scraperEndpoint: Type.Optional(
      Type.String({
        description:
          'Remote-write URL of the connector scraper. Required unless `enableMonitoring` is false',
        examples: [
          'http://clicklink-connector-scraper.clicklink.svc.cluster.local:9093/api/v1/write',
        ],
      }),
    ),
    enableMonitoring: Type.Optional(
      Type.Boolean({ description: 'Install the monitoring components. Default true' }),
    ),
    enableSnapshotController: Type.Optional(
      Type.Boolean({ description: 'Install the volume snapshot controller. Default true' }),
    ),
    enableAutoscaler: Type.Optional(
      Type.Boolean({ description: 'Install the ClickHouse autoscaler. Default false' }),
    ),
  },
  { ref: 'ByocRestrictedFacts' },
)

export type ByocRestrictedFacts = Static<typeof ByocRestrictedFactsSchema>

export const ByocConnectorComponentSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Connector component, e.g. scraper, executor or troubleshooter',
        examples: ['scraper'],
      }),
    ),
    state: Type.Optional(Type.String({ description: 'State the component last reported' })),
    version: Type.Optional(Type.String({ description: 'Version the component last reported' })),
    lastHeartbeatAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Last heartbeat of the component. ISO-8601',
      }),
    ),
  },
  { ref: 'ByocConnectorComponent' },
)

export type ByocConnectorComponent = Static<typeof ByocConnectorComponentSchema>

export const ByocConnectorSchema = Type.Object(
  {
    lastHeartbeatAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Last heartbeat of the connector. ISO-8601. Absent until the connector first reports',
      }),
    ),
    components: Type.Optional(
      Type.Array(ByocConnectorComponentSchema, {
        description: 'Components the connector reports on',
      }),
    ),
    platformState: Type.Optional(
      Type.String({ description: 'State of the platform layer the connector installs' }),
    ),
    platformDetail: Type.Optional(
      Type.String({ description: 'What you need to do when the platform layer waits on you' }),
    ),
  },
  { ref: 'ByocConnector' },
)

export type ByocConnector = Static<typeof ByocConnectorSchema>

export const ByocInfrastructureEnrollmentTokenSchema = Type.Object(
  {
    token: Type.String({
      description:
        'One-time token the connector enrolls with. It cannot be read again after this response',
    }),
    expiresAt: Type.String({
      format: 'date-time',
      description: 'When the token expires. ISO-8601',
    }),
  },
  { ref: 'ByocInfrastructureEnrollmentToken' },
)

export type ByocInfrastructureEnrollmentToken = Static<
  typeof ByocInfrastructureEnrollmentTokenSchema
>

export const OrganizationCapabilitiesSchema = Type.Object(
  {
    snapshots: Type.Optional(
      Type.Boolean({
        description:
          'Whether the organization is eligible to enable snapshots on its primary services.',
      }),
    ),
  },
  { ref: 'OrganizationCapabilities' },
)

export type OrganizationCapabilities = Static<typeof OrganizationCapabilitiesSchema>

export const OrganizationSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique organization ID.' })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp the organization was created. ISO-8601.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the organization.' })),
    privateEndpoints: Type.Optional(
      Type.Array(OrganizationPrivateEndpointSchema, {
        description: 'List of private endpoints for organization',
      }),
    ),
    byocConfig: Type.Optional(
      Type.Array(ByocConfigSchema, { description: 'BYOC configuration for the organization' }),
    ),
    enableCoreDumps: Type.Optional(
      Type.Boolean({
        description:
          'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
      }),
    ),
    capabilities: Type.Optional(OrganizationCapabilitiesSchema),
    knowledgeBasedAiSupportEnabled: Type.Optional(
      Type.Boolean({
        description:
          "Whether knowledge-based AI support, which answers support questions with an AI model trained on public documentation, is turned on in the organization's settings. Read-only.",
        readOnly: true,
      }),
    ),
    aiDataUseForProductImprovementEnabled: Type.Optional(
      Type.Boolean({
        description:
          "Whether the organization's settings allow AI inputs, outputs and related metadata to be used for product improvement and support. Read-only.",
        readOnly: true,
      }),
    ),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const OrganizationCloudRegionPrivateEndpointConfigSchema = Type.Object(
  {
    endpointServiceId: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the interface endpoint you created in your VPC with the AWS(Service Name) or GCP(Target Service) resource',
      }),
    ),
  },
  { ref: 'OrganizationCloudRegionPrivateEndpointConfig' },
)

export type OrganizationCloudRegionPrivateEndpointConfig = Static<
  typeof OrganizationCloudRegionPrivateEndpointConfigSchema
>

export const PrometheusDiscoveryLabelsSchema = Type.Object(
  {
    __scheme__: Type.Optional(
      Type.String({ description: 'URL scheme Prometheus must scrape the target with.' }),
    ),
    __metrics_path__: Type.Optional(
      Type.String({ description: 'Path of the per-service Prometheus metrics endpoint.' }),
    ),
    __param_filtered_metrics: Type.Optional(
      Type.String({
        description: 'Value passed as the filtered_metrics query parameter on each scrape.',
      }),
    ),
    clickhouse_org_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Organization ID the service belongs to.' }),
    ),
    clickhouse_service_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Service ID.' }),
    ),
    clickhouse_discovery_service_name: Type.Optional(Type.String({ description: 'Service name.' })),
    __meta_clickhouse_region: Type.Optional(
      Type.String({ description: 'Service region, for example `us-east-1`.' }),
    ),
    __meta_clickhouse_provider: Type.Optional(
      Type.String({ description: 'Cloud provider, for example `aws`.' }),
    ),
  },
  { ref: 'PrometheusDiscoveryLabels', additionalProperties: Type.String() },
)

export type PrometheusDiscoveryLabels = Static<typeof PrometheusDiscoveryLabelsSchema>

export const PrometheusDiscoveryTargetGroupSchema = Type.Object(
  {
    targets: Type.Optional(
      Type.Array(Type.String(), { description: 'Host (and port) of the ClickHouse Cloud API.' }),
    ),
    labels: Type.Optional(PrometheusDiscoveryLabelsSchema),
  },
  { ref: 'PrometheusDiscoveryTargetGroup' },
)

export type PrometheusDiscoveryTargetGroup = Static<typeof PrometheusDiscoveryTargetGroupSchema>

export const OrganizationPatchPrivateEndpointSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Private endpoint identifier' })),
    description: Type.Optional(
      Type.String({ description: 'Optional description of private endpoint' }),
    ),
    cloudProvider: Type.Optional(
      Type.Union([Type.Literal('gcp'), Type.Literal('aws'), Type.Literal('azure')], {
        description: 'Cloud provider in which the private endpoint is lcoated',
      }),
    ),
    region: Type.Optional(
      Type.Union(
        [
          Type.Literal('ap-northeast-1'),
          Type.Literal('ap-northeast-2'),
          Type.Literal('ap-south-1'),
          Type.Literal('ap-southeast-1'),
          Type.Literal('ap-southeast-2'),
          Type.Literal('ca-central-1'),
          Type.Literal('eu-central-1'),
          Type.Literal('eu-west-1'),
          Type.Literal('eu-west-2'),
          Type.Literal('il-central-1'),
          Type.Literal('us-east-1'),
          Type.Literal('us-east-2'),
          Type.Literal('us-west-2'),
          Type.Literal('us-east1'),
          Type.Literal('us-central1'),
          Type.Literal('europe-west2'),
          Type.Literal('europe-west4'),
          Type.Literal('asia-southeast1'),
          Type.Literal('asia-northeast1'),
          Type.Literal('eastus'),
          Type.Literal('eastus2'),
          Type.Literal('westus3'),
          Type.Literal('germanywestcentral'),
          Type.Literal('centralus'),
        ],
        { description: 'Region in which the private endpoint is located' },
      ),
    ),
  },
  { ref: 'OrganizationPatchPrivateEndpoint' },
)

export type OrganizationPatchPrivateEndpoint = Static<typeof OrganizationPatchPrivateEndpointSchema>

export const OrganizationPrivateEndpointsPatchSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(OrganizationPatchPrivateEndpointSchema, {
        description:
          'DEPRECATED. Elements to add. Executed after "remove" part is processed. Please use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field instead to modify the private endpoints.',
        deprecated: true,
      }),
    ),
    remove: Type.Optional(
      Type.Array(OrganizationPatchPrivateEndpointSchema, {
        description: 'Elements to remove. Executed before "add" part is processed.',
      }),
    ),
  },
  { ref: 'OrganizationPrivateEndpointsPatch' },
)

export type OrganizationPrivateEndpointsPatch = Static<
  typeof OrganizationPrivateEndpointsPatchSchema
>

export const ByocInfrastructureTagsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'ByocInfrastructureTags',
  maxProperties: 50,
})

export type ByocInfrastructureTags = Static<typeof ByocInfrastructureTagsSchema>

export const ByocInfrastructureValidationCheckSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Human readable name of the check',
        examples: ['Create EKS cluster'],
      }),
    ),
    action: Type.Optional(
      Type.String({
        description: 'Cloud permission or action the check simulated',
        examples: ['eks:CreateCluster'],
      }),
    ),
    allowed: Type.Optional(
      Type.Boolean({ description: 'Whether the account allowed the simulated action' }),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'Cloud-provider detail for a denied check, e.g. an IAM decision reason',
        examples: ['implicitDeny'],
      }),
    ),
    group: Type.Optional(
      Type.String({
        description:
          'Free-form grouping of related checks, e.g. base or vpc-write. Groupings may change as validations evolve',
      }),
    ),
  },
  { ref: 'ByocInfrastructureValidationCheck' },
)

export type ByocInfrastructureValidationCheck = Static<
  typeof ByocInfrastructureValidationCheckSchema
>

export const ByocInfrastructureValidationSchema = Type.Object(
  {
    cloudProvider: Type.Optional(
      Type.Union([Type.Literal('gcp'), Type.Literal('aws'), Type.Literal('azure')], {
        description: 'Cloud provider of the requested region',
      }),
    ),
    allPassed: Type.Optional(Type.Boolean({ description: 'True when every check passed' })),
    anyPassed: Type.Optional(Type.Boolean({ description: 'True when at least one check passed' })),
    supported: Type.Optional(
      Type.Boolean({
        description:
          'Whether preflight validation is implemented for the requested cloud and configuration. When false, an empty check list means nothing was verified rather than everything passed',
      }),
    ),
    checks: Type.Optional(
      Type.Array(ByocInfrastructureValidationCheckSchema, {
        description: 'Individual permission checks with their outcomes',
      }),
    ),
  },
  { ref: 'ByocInfrastructureValidation' },
)

export type ByocInfrastructureValidation = Static<typeof ByocInfrastructureValidationSchema>

export const ByocInfrastructureTagsResponseSchema = Type.Object(
  { tags: ByocInfrastructureTagsSchema },
  { ref: 'ByocInfrastructureTagsResponse' },
)

export type ByocInfrastructureTagsResponse = Static<typeof ByocInfrastructureTagsResponseSchema>

export const ByocInfrastructurePrivateEndpointConfigSchema = Type.Object(
  {
    endpointName: Type.String({
      description:
        'Cloud-provider identifier of the private link endpoint service of the infrastructure: VPC endpoint service name on AWS, Private Service Connect service attachment on GCP, or Private Link service on Azure',
    }),
    privateDnsHostname: Type.String({
      description:
        'Private DNS hostname under which services of the infrastructure are reachable over private link',
    }),
  },
  { ref: 'ByocInfrastructurePrivateEndpointConfig' },
)

export type ByocInfrastructurePrivateEndpointConfig = Static<
  typeof ByocInfrastructurePrivateEndpointConfigSchema
>

export const ByocInfrastructureDetailsSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier of the BYOC infrastructure' })),
    state: Type.Optional(
      Type.String({
        description:
          "State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready",
        examples: ['infra-ready'],
      }),
    ),
    accountId: Type.Optional(
      Type.String({
        description:
          'Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID',
        examples: ['123456789012'],
      }),
    ),
    regionId: Type.Optional(
      Type.Union(
        [
          Type.Literal('ap-northeast-1'),
          Type.Literal('ap-northeast-2'),
          Type.Literal('ap-south-1'),
          Type.Literal('ap-southeast-1'),
          Type.Literal('ap-southeast-2'),
          Type.Literal('ca-central-1'),
          Type.Literal('eu-central-1'),
          Type.Literal('eu-west-1'),
          Type.Literal('eu-west-2'),
          Type.Literal('il-central-1'),
          Type.Literal('us-east-1'),
          Type.Literal('us-east-2'),
          Type.Literal('us-west-2'),
          Type.Literal('us-east1'),
          Type.Literal('us-central1'),
          Type.Literal('europe-west2'),
          Type.Literal('europe-west4'),
          Type.Literal('asia-southeast1'),
          Type.Literal('asia-northeast1'),
          Type.Literal('eastus'),
          Type.Literal('eastus2'),
          Type.Literal('westus3'),
          Type.Literal('germanywestcentral'),
          Type.Literal('centralus'),
        ],
        { description: 'Region the BYOC infrastructure is located in' },
      ),
    ),
    cloudProvider: Type.Optional(
      Type.Union([Type.Literal('gcp'), Type.Literal('aws'), Type.Literal('azure')], {
        description: 'Cloud provider of the region',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Human readable name for infrastructure' }),
    ),
    enablePrivateLink: Type.Optional(
      Type.Boolean({
        description: 'Whether private link connectivity is enabled on the infrastructure',
      }),
    ),
    enablePrivateLoadBalancer: Type.Optional(
      Type.Boolean({
        description: 'Whether the private load balancer is enabled on the infrastructure',
      }),
    ),
    enablePublicLoadBalancer: Type.Optional(
      Type.Boolean({
        description: 'Whether the public load balancer is enabled on the infrastructure',
      }),
    ),
    vpcCidrRange: Type.Optional(
      Type.String({
        description: 'CIDR range of the ClickHouse-managed VPC. Absent for BYO-VPC infrastructures',
        examples: ['10.0.0.0/16'],
      }),
    ),
    vpcAvailabilityZoneList: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Availability zones the infrastructure spans',
        examples: [['us-east-1a', 'us-east-1b', 'us-east-1c']],
      }),
    ),
    isByoVpc: Type.Optional(
      Type.Boolean({
        description:
          'True when the infrastructure runs in a customer-provided VPC (BYO-VPC) instead of a ClickHouse-managed one',
      }),
    ),
    byoVpcId: Type.Optional(
      Type.String({
        description: 'Customer VPC ID or network name (BYO-VPC only)',
        examples: ['vpc-0abc1234def567890'],
      }),
    ),
    byoVpcPrivateSubnetIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Customer private subnet IDs or names (BYO-VPC only; exactly one entry on GCP)',
      }),
    ),
    byoVpcPodCidrRangeNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Secondary IP range names pinned for pod IPs (GCP BYO-VPC only). Absent when all secondary ranges are used',
      }),
    ),
    byoVpcSharedVpcHostProjectId: Type.Optional(
      Type.String({
        description:
          'Shared VPC host project owning the VPC and subnet (GCP BYO-VPC only). Absent when the VPC lives in the service project',
      }),
    ),
    gcpPscSubnetId: Type.Optional(
      Type.String({
        description:
          'Customer-provided Private Service Connect NAT subnet name configured for private link (GCP BYO-VPC only)',
      }),
    ),
    accessModel: Type.Optional(
      Type.String({
        description:
          'Access model of the infrastructure: `standard` or `restricted`. With `restricted`, private link, load balancer and VPC fields are false or absent',
        examples: ['standard'],
      }),
    ),
    restrictedFacts: Type.Optional(ByocRestrictedFactsSchema),
    connector: Type.Optional(ByocConnectorSchema),
  },
  { ref: 'ByocInfrastructureDetails' },
)

export type ByocInfrastructureDetails = Static<typeof ByocInfrastructureDetailsSchema>

export const ByocInfrastructureProgressStageSchema = Type.Cyclic(
  {
    ByocInfrastructureProgressStageSchema: Type.Object({
      name: Type.Optional(
        Type.String({
          description: 'Name of the provisioning stage or resource',
          examples: ['vpc'],
        }),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('not_started'),
            Type.Literal('pending'),
            Type.Literal('waiting'),
            Type.Literal('in_progress'),
            Type.Literal('ready'),
            Type.Literal('failed'),
          ],
          { description: 'Status of this stage', examples: ['ready'] },
        ),
      ),
      updatedAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'Timestamp the stage status last changed. ISO-8601',
        }),
      ),
      message: Type.Optional(
        Type.String({
          description: 'Human readable detail for the current status, e.g. an error message',
        }),
      ),
      subStages: Type.Optional(
        Type.Array(Type.Ref('ByocInfrastructureProgressStageSchema'), {
          description: 'Nested stages; leaf entries are individual cloud resources',
        }),
      ),
    }),
  },
  'ByocInfrastructureProgressStageSchema',
  { ref: 'ByocInfrastructureProgressStage' },
)

export type ByocInfrastructureProgressStage = Static<typeof ByocInfrastructureProgressStageSchema>

export const ByocInfrastructureProgressSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier of the BYOC infrastructure' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_started'),
          Type.Literal('pending'),
          Type.Literal('waiting'),
          Type.Literal('in_progress'),
          Type.Literal('ready'),
          Type.Literal('failed'),
        ],
        {
          description: 'Overall provisioning status of the infrastructure',
          examples: ['in_progress'],
        },
      ),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp the overall status last changed. ISO-8601',
      }),
    ),
    stages: Type.Optional(
      Type.Array(ByocInfrastructureProgressStageSchema, {
        description: 'Top-level provisioning stages with their nested resources',
      }),
    ),
  },
  { ref: 'ByocInfrastructureProgress' },
)

export type ByocInfrastructureProgress = Static<typeof ByocInfrastructureProgressSchema>

export const RBACPolicyTagsSchema = Type.Object(
  {
    grants: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional list of database grants (e.g., database names)',
      }),
    ),
    roleV2: Type.Optional(
      Type.Union([Type.Literal('sql-console-readonly'), Type.Literal('sql-console-admin')], {
        description: 'Optional SQL console role type',
      }),
    ),
  },
  { ref: 'RBACPolicyTags' },
)

export type RBACPolicyTags = Static<typeof RBACPolicyTagsSchema>

export const RBACPolicySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique policy identifier' })),
    roleId: Type.Optional(Type.String({ description: 'ID of the role this policy belongs to' })),
    tenantId: Type.Optional(
      Type.String({ description: 'Tenant resource ID (e.g., organization/uuid)' }),
    ),
    allowDeny: Type.Optional(
      Type.Union([Type.Literal('ALLOW'), Type.Literal('DENY')], {
        description: 'Whether this policy allows or denies access',
      }),
    ),
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of permissions granted or denied by this policy',
      }),
    ),
    resources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of resource IDs this policy applies to (e.g., instance/uuid, instance/*)',
      }),
    ),
    tags: Type.Optional(RBACPolicyTagsSchema),
  },
  { ref: 'RBACPolicy' },
)

export type RBACPolicy = Static<typeof RBACPolicySchema>

export const RBACRoleSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique role identifier' })),
    tenantId: Type.Optional(
      Type.String({ description: 'Tenant resource ID (e.g., organization/uuid)' }),
    ),
    ownerId: Type.Optional(
      Type.String({ description: 'Owner resource ID (e.g., organization/uuid)' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the role' })),
    type: Type.Optional(
      Type.Union([Type.Literal('system'), Type.Literal('custom')], {
        description: 'Whether this is a system role or a custom role',
      }),
    ),
    actors: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of actor resource IDs assigned to this role (e.g., user/uuid, apiKey/uuid)',
      }),
    ),
    policies: Type.Optional(
      Type.Array(RBACPolicySchema, { description: 'List of policies associated with this role' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the role was created. ISO-8601.',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the role was last updated. ISO-8601.',
      }),
    ),
  },
  { ref: 'RBACRole' },
)

export type RBACRole = Static<typeof RBACRoleSchema>

export const RBACPolicyCreateRequestSchema = Type.Object(
  {
    allowDeny: Type.Union([Type.Literal('ALLOW'), Type.Literal('DENY')], {
      description: 'Whether this policy allows or denies access',
    }),
    permissions: Type.Array(Type.String(), {
      description:
        'List of permissions to grant or deny (e.g., ["control-plane:organization:view"])',
    }),
    resources: Type.Array(Type.String(), {
      description:
        'List of resource IDs this policy applies to (e.g., ["instance/uuid", "instance/*"])',
    }),
    tags: Type.Optional(RBACPolicyTagsSchema),
  },
  { ref: 'RBACPolicyCreateRequest' },
)

export type RBACPolicyCreateRequest = Static<typeof RBACPolicyCreateRequestSchema>

export const RoleCreateRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the role' }),
    actors: Type.Array(Type.String(), {
      description:
        'List of actor resource IDs to assign to this role (e.g., ["user/uuid", "apiKey/uuid"])',
    }),
    policies: Type.Array(RBACPolicyCreateRequestSchema, {
      description: 'List of policies to create for this role',
    }),
  },
  { ref: 'RoleCreateRequest' },
)

export type RoleCreateRequest = Static<typeof RoleCreateRequestSchema>

export const RoleUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'New name for the role' })),
    actors: Type.Optional(
      Type.Array(Type.String(), {
        description: 'New list of actor resource IDs (replaces existing actors)',
      }),
    ),
    policies: Type.Optional(
      Type.Array(RBACPolicyCreateRequestSchema, {
        description: 'New list of policies (replaces existing policies)',
      }),
    ),
  },
  { ref: 'RoleUpdateRequest' },
)

export type RoleUpdateRequest = Static<typeof RoleUpdateRequestSchema>

export const UsageCostMetricsSchema = Type.Object(
  {
    storageCHC: Type.Optional(
      Type.Number({
        description:
          'Cost of storage in ClickHouse Credits (CHCs). Applies to dataWarehouse entities.',
      }),
    ),
    backupCHC: Type.Optional(
      Type.Number({
        description:
          'Cost of backup in ClickHouse Credits (CHCs). Applies to dataWarehouse entities.',
      }),
    ),
    computeCHC: Type.Optional(
      Type.Number({
        description:
          'Cost of compute in ClickHouse Credits (CHCs). Applies to service and clickpipe entities.',
      }),
    ),
    dataTransferCHC: Type.Optional(
      Type.Number({
        description:
          'Cost of data transfer in ClickHouse Credits (CHCs). Applies to clickpipe entities.',
      }),
    ),
    initialLoadCHC: Type.Optional(
      Type.Number({
        description:
          'Cost of initial load and resyncs in ClickHouse Credits (CHCs). Applies to clickpipe entities.',
      }),
    ),
    publicDataTransferCHC: Type.Optional(
      Type.Number({
        description:
          'Cost of data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
      }),
    ),
    interRegionTier1DataTransferCHC: Type.Optional(
      Type.Number({
        description:
          'Cost of tier1 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
      }),
    ),
    interRegionTier2DataTransferCHC: Type.Optional(
      Type.Number({
        description:
          'Cost of tier2 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
      }),
    ),
    interRegionTier3DataTransferCHC: Type.Optional(
      Type.Number({
        description:
          'Cost of tier3 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
      }),
    ),
    interRegionTier4DataTransferCHC: Type.Optional(
      Type.Number({
        description:
          'Cost of tier4 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
      }),
    ),
  },
  { ref: 'UsageCostMetrics' },
)

export type UsageCostMetrics = Static<typeof UsageCostMetricsSchema>

export const UsageCostRecordSchema = Type.Object(
  {
    dataWarehouseId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'ID of the dataWarehouse this entity belongs to (or is).',
      }),
    ),
    serviceId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'ID of the service this entity belongs to (or is). Set to null for dataWarehouse entities.',
        }),
        Type.Null(),
      ]),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date of the usage. ISO-8601 date, based on the UTC timezone.',
      }),
    ),
    entityType: Type.Optional(
      Type.Union(
        [Type.Literal('datawarehouse'), Type.Literal('service'), Type.Literal('clickpipe')],
        { description: 'Type of the entity.' },
      ),
    ),
    entityId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique ID of the entity.' }),
    ),
    entityName: Type.Optional(Type.String({ description: 'Name of the entity.' })),
    metrics: Type.Optional(UsageCostMetricsSchema),
    totalCHC: Type.Optional(
      Type.Number({
        description: 'Total cost of usage in ClickHouse Credits (CHCs) for this entity.',
      }),
    ),
    locked: Type.Optional(
      Type.Boolean({
        description:
          'When true, the record is immutable. Unlocked records are subject to change until locked.',
      }),
    ),
  },
  { ref: 'UsageCostRecord' },
)

export type UsageCostRecord = Static<typeof UsageCostRecordSchema>

export const UsageCostSchema = Type.Object(
  {
    grandTotalCHC: Type.Optional(
      Type.Number({ description: 'Grand total cost of usage in ClickHouse Credits (CHCs).' }),
    ),
    costs: Type.Optional(
      Type.Array(UsageCostRecordSchema, {
        description: 'List of daily, per-entity usage cost records.',
      }),
    ),
  },
  { ref: 'UsageCost' },
)

export type UsageCost = Static<typeof UsageCostSchema>

export const CustomPrivateDnsMappingSchema = Type.Object(
  {
    privateDnsName: Type.Optional(
      Type.String({
        description:
          'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
        examples: ['*.my-service.example.com'],
      }),
    ),
    targetId: Type.Optional(
      Type.String({
        description:
          'Optional DNS target ID. For VPC_RESOURCE, it is the CHILD resource configuration ID (rcfg-…), or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, it is an AWS availability zone ID (for example use1-az1, not the zone name us-east-1a) that the endpoint service offers and ClickPipes supports in the region; if the endpoint is not in that zone yet, ClickPipes adds the zone to the endpoint. Cross-region VPC endpoint services reject targetId. Not supported for other endpoint types. Set it at create time to route a custom DNS name to that target. If the target is not reported in dnsTargets yet, the mapping is not served until it appears; it does not fall back to the default target. If omitted, the default target is used. For VPC_RESOURCE, once dnsTargets is non-empty, adding or changing a targetId requires an ID in that list; unchanged target IDs are not re-checked.',
        examples: ['rcfg-097648d8068504966'],
      }),
    ),
  },
  { ref: 'CustomPrivateDnsMapping' },
)

export type CustomPrivateDnsMapping = Static<typeof CustomPrivateDnsMappingSchema>

export const ReversePrivateEndpointPrivateDnsMappingSchema = Type.Object(
  {
    privateDnsName: Type.Optional(
      Type.String({
        description: 'Provider private DNS name reported by the Reverse Private Endpoint.',
        examples: ['my-service.example.com'],
      }),
    ),
    internalDnsName: Type.Optional(
      Type.String({
        description: 'Internal DNS target for the provider private DNS name.',
        examples: [
          'vpce-0123456789abcdef0-abcdefg.vpce-svc-0123456789abcdef0.us-east-1.vpce.amazonaws.com',
        ],
      }),
    ),
  },
  { ref: 'ReversePrivateEndpointPrivateDnsMapping' },
)

export type ReversePrivateEndpointPrivateDnsMapping = Static<
  typeof ReversePrivateEndpointPrivateDnsMappingSchema
>

export const ReversePrivateEndpointDnsTargetSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'DNS target ID. For VPC_RESOURCE, the associated CHILD resource configuration ID, or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, the AWS availability zone ID of the zonal endpoint DNS name.',
        examples: ['rcfg-097648d8068504966'],
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          "DNS target kind. Current values: 'RESOURCE_CONFIGURATION', 'AVAILABILITY_ZONE'. RESOURCE_CONFIGURATION is used for VPC_RESOURCE targets and AVAILABILITY_ZONE for VPC_ENDPOINT_SERVICE zonal targets. New kinds may be added, so clients must accept unknown values.",
        examples: ['RESOURCE_CONFIGURATION'],
      }),
    ),
    internalDnsName: Type.Optional(
      Type.String({
        description:
          'Internal DNS name currently reported for this target. To select a target for a custom private DNS mapping, use its id as targetId.',
        examples: [
          'vpce-052ef252671124ada.rcfg-097648d8068504966.4232ccc.vpc-lattice-rsc.us-east-1.on.aws',
        ],
      }),
    ),
  },
  { ref: 'ReversePrivateEndpointDnsTarget' },
)

export type ReversePrivateEndpointDnsTarget = Static<typeof ReversePrivateEndpointDnsTargetSchema>

export const CreateReversePrivateEndpointSchema = Type.Object(
  {
    description: Type.String({
      description: 'Reverse private endpoint description. Maximum length is 255 characters.',
      examples: ['My reverse private endpoint'],
    }),
    type: Type.Union(
      [
        Type.Literal('VPC_ENDPOINT_SERVICE'),
        Type.Literal('VPC_RESOURCE'),
        Type.Literal('MSK_MULTI_VPC'),
        Type.Literal('GCP_PSC_SERVICE_ATTACHMENT'),
      ],
      { description: 'Reverse private endpoint type.', examples: ['VPC_ENDPOINT_SERVICE'] },
    ),
    vpcEndpointServiceName: Type.Optional(
      Type.String({
        description: 'VPC endpoint service name.',
        examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567'],
      }),
    ),
    vpcResourceConfigurationId: Type.Optional(
      Type.String({
        description: 'VPC resource configuration ID. Required for VPC_RESOURCE type.',
        examples: ['rcfg-12345678901234567'],
      }),
    ),
    vpcResourceShareArn: Type.Optional(
      Type.String({
        description: 'VPC resource share ARN. Required for VPC_RESOURCE type.',
        examples: ['arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567'],
      }),
    ),
    mskClusterArn: Type.Optional(
      Type.String({
        description: 'MSK cluster ARN. Required for MSK_MULTI_VPC type.',
        examples: [
          'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
        ],
      }),
    ),
    mskAuthentication: Type.Optional(
      Type.Union([Type.Literal('SASL_IAM'), Type.Literal('SASL_SCRAM')], {
        description: 'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
        examples: ['SASL_IAM'],
      }),
    ),
    gcpServiceAttachment: Type.Optional(
      Type.String({
        description:
          'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
        examples: ['projects/my-project/regions/us-central1/serviceAttachments/my-service'],
      }),
    ),
    customPrivateDnsMappings: Type.Optional(
      Type.Array(CustomPrivateDnsMappingSchema, {
        description:
          'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
        examples: [
          [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
        ],
      }),
    ),
  },
  { ref: 'CreateReversePrivateEndpoint' },
)

export type CreateReversePrivateEndpoint = Static<typeof CreateReversePrivateEndpointSchema>

export const UpdateReversePrivateEndpointSchema = Type.Object(
  {
    customPrivateDnsMappings: Type.Optional(
      Type.Array(CustomPrivateDnsMappingSchema, {
        description:
          'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
        examples: [
          [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
        ],
      }),
    ),
  },
  { ref: 'UpdateReversePrivateEndpoint' },
)

export type UpdateReversePrivateEndpoint = Static<typeof UpdateReversePrivateEndpointSchema>

export const ReversePrivateEndpointSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Reverse private endpoint description. Maximum length is 255 characters.',
        examples: ['My reverse private endpoint'],
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('VPC_ENDPOINT_SERVICE'),
          Type.Literal('VPC_RESOURCE'),
          Type.Literal('MSK_MULTI_VPC'),
          Type.Literal('GCP_PSC_SERVICE_ATTACHMENT'),
        ],
        { description: 'Reverse private endpoint type.', examples: ['VPC_ENDPOINT_SERVICE'] },
      ),
    ),
    vpcEndpointServiceName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'VPC endpoint service name.',
          examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567'],
        }),
        Type.Null(),
      ]),
    ),
    vpcResourceConfigurationId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'VPC resource configuration ID. Required for VPC_RESOURCE type.',
          examples: ['rcfg-12345678901234567'],
        }),
        Type.Null(),
      ]),
    ),
    vpcResourceShareArn: Type.Optional(
      Type.Union([
        Type.String({
          description: 'VPC resource share ARN. Required for VPC_RESOURCE type.',
          examples: ['arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567'],
        }),
        Type.Null(),
      ]),
    ),
    mskClusterArn: Type.Optional(
      Type.Union([
        Type.String({
          description: 'MSK cluster ARN. Required for MSK_MULTI_VPC type.',
          examples: [
            'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
          ],
        }),
        Type.Null(),
      ]),
    ),
    mskAuthentication: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('SASL_IAM'), Type.Literal('SASL_SCRAM')], {
          description: 'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
          examples: ['SASL_IAM'],
        }),
        Type.Null(),
      ]),
    ),
    gcpServiceAttachment: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
          examples: ['projects/my-project/regions/us-central1/serviceAttachments/my-service'],
        }),
        Type.Null(),
      ]),
    ),
    customPrivateDnsMappings: Type.Optional(
      Type.Array(CustomPrivateDnsMappingSchema, {
        description:
          'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
        examples: [
          [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
        ],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Reverse private endpoint ID.',
        examples: ['12345678-1234-1234-1234-123456789012'],
      }),
    ),
    serviceId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'ClickHouse service ID reverse private endpoint is associated with.',
        examples: ['12345678-1234-1234-1234-123456789012'],
      }),
    ),
    endpointId: Type.Optional(
      Type.String({
        description: 'Reverse private endpoint endpoint ID.',
        examples: ['vpce-12345678901234567'],
      }),
    ),
    dnsNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Reverse private endpoint internal DNS names.',
        examples: [['vpce-12345678901234567-abcdefg.execute-api.us-east-1.vpce.amazonaws.com']],
      }),
    ),
    privateDnsNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Reverse private endpoint private DNS names.',
        examples: [['vpce-12345678901234567-abcdefg.execute-api.us-east-1.vpce.amazonaws.com']],
      }),
    ),
    privateDnsMappings: Type.Optional(
      Type.Array(ReversePrivateEndpointPrivateDnsMappingSchema, {
        description:
          'Read-only provider private DNS names and their internal DNS targets reported by the Reverse Private Endpoint. For VPC_RESOURCE, this list can be empty when CHILD resources have no provider private DNS.',
        examples: [
          [{ privateDnsName: 'my-service.example.com', internalDnsName: 'internal.example.com' }],
        ],
      }),
    ),
    dnsTargets: Type.Optional(
      Type.Array(ReversePrivateEndpointDnsTargetSchema, {
        description:
          'Read-only DNS targets the Reverse Private Endpoint currently reports. For VPC_RESOURCE, there is one RESOURCE_CONFIGURATION target per resource configuration association, identified by its CHILD resource configuration ID, or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, there is one AVAILABILITY_ZONE target per zonal endpoint DNS name, identified by its AWS availability zone ID; the regional DNS name is the default target and is not listed. Cross-region VPC endpoint services report no AVAILABILITY_ZONE targets. Other endpoint types report an empty list. Targets can appear over time; a custom mapping with a targetId that is not reported yet is not served until it appears.',
        examples: [
          [
            {
              id: 'rcfg-097648d8068504966',
              kind: 'RESOURCE_CONFIGURATION',
              internalDnsName: 'internal.example.com',
            },
          ],
        ],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Unknown'),
          Type.Literal('Provisioning'),
          Type.Literal('Deleting'),
          Type.Literal('Ready'),
          Type.Literal('Failed'),
          Type.Literal('PendingAcceptance'),
          Type.Literal('Rejected'),
          Type.Literal('Expired'),
        ],
        { description: 'Reverse private endpoint status.', examples: ['Ready'] },
      ),
    ),
  },
  { ref: 'ReversePrivateEndpoint' },
)

export type ReversePrivateEndpoint = Static<typeof ReversePrivateEndpointSchema>

export const PLAINSchema = Type.Object(
  {
    username: Type.Optional(
      Type.String({ description: 'Database username.', examples: ['postgres_user'] }),
    ),
    password: Type.Optional(
      Type.String({ description: 'Database password.', examples: ['your_secure_password'] }),
    ),
  },
  { ref: 'PLAIN' },
)

export type PLAIN = Static<typeof PLAINSchema>

export const MskIamUserSchema = Type.Object(
  {
    accessKeyId: Type.Optional(Type.String({ description: 'IAM access key ID.' })),
    secretKey: Type.Optional(Type.String({ description: 'IAM secret key.' })),
  },
  { ref: 'MskIamUser' },
)

export type MskIamUser = Static<typeof MskIamUserSchema>

export const ServiceAccountSchema = Type.Object(
  {
    serviceAccountFile: Type.String({
      description: 'Google Cloud service account JSON key file content, base64 encoded.',
    }),
  },
  { ref: 'ServiceAccount' },
)

export type ServiceAccount = Static<typeof ServiceAccountSchema>

export const ClickPipeKafkaOffsetSchema = Type.Object(
  {
    strategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('from_beginning'),
          Type.Literal('from_latest'),
          Type.Literal('from_timestamp'),
        ],
        { description: 'Offset strategy.' },
      ),
    ),
    timestamp: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A minute precision UTC timestamp to start from. Required for "from_timestamp" strategy.',
          examples: ['2021-01-01T00:00'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipeKafkaOffset' },
)

export type ClickPipeKafkaOffset = Static<typeof ClickPipeKafkaOffsetSchema>

export const ClickPipeKafkaConfluentSchemaRegistrySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('confluent', {
        description:
          "Type of the schema registry. Defaults to 'confluent' (a Confluent-compatible REST registry).",
      }),
    ),
    url: Type.String({
      description: 'Schema URL. HTTPS required.',
      examples: ['https://psrc-aa00.us-east-2.aws.confluent.cloud/schemas/ids/100004'],
    }),
    authentication: Type.Optional(
      Type.String({
        description:
          "Authentication type of the schema registry. One of 'PLAIN', 'CLIENT_CREDENTIALS'. PLAIN uses a username and password. CLIENT_CREDENTIALS uses the OAuth2 client credentials flow.",
        examples: ['PLAIN'],
      }),
    ),
    caCertificate: Type.Optional(
      Type.Union([
        Type.String({
          description: "PEM encoded CA certificates to validate the schema registry's certificate.",
        }),
        Type.Null(),
      ]),
    ),
    tokenUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'OAuth2 token endpoint. HTTPS required. Required when authentication is CLIENT_CREDENTIALS.',
          examples: ['https://auth.example.com/oauth2/v1/token'],
        }),
        Type.Null(),
      ]),
    ),
    scope: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Space-separated OAuth2 scopes to request. Only used when authentication is CLIENT_CREDENTIALS.',
          examples: ['schema_registry'],
        }),
        Type.Null(),
      ]),
    ),
    audience: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'OAuth2 audience to request. Only used when authentication is CLIENT_CREDENTIALS.',
          examples: ['https://schema-registry.example.com'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipeKafkaConfluentSchemaRegistry' },
)

export type ClickPipeKafkaConfluentSchemaRegistry = Static<
  typeof ClickPipeKafkaConfluentSchemaRegistrySchema
>

export const ClickPipeKafkaGlueSchemaRegistrySchema = Type.Object(
  {
    type: Type.Literal('glue', {
      description:
        "Type of the schema registry. Use 'glue' for the AWS Glue Schema Registry, which authenticates with IAM instead of credentials.",
    }),
    glueRegion: Type.String({
      description: 'AWS region of the Glue Schema Registry.',
      examples: ['us-east-1'],
    }),
    glueRegistryName: Type.String({
      description: 'Name of the Glue Schema Registry.',
      examples: ['my-registry'],
    }),
    glueRoleArn: Type.Optional(
      Type.String({
        description:
          'IAM role to assume for Glue Schema Registry access. Defaults to the iamRole of the Kafka source, so it is required when the source does not authenticate with IAM. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
        examples: ['arn:aws:iam::123456789012:role/MyGlueRegistryRole'],
      }),
    ),
  },
  { ref: 'ClickPipeKafkaGlueSchemaRegistry' },
)

export type ClickPipeKafkaGlueSchemaRegistry = Static<typeof ClickPipeKafkaGlueSchemaRegistrySchema>

export const ClickPipeKafkaSchemaRegistrySchema = Type.Union(
  [ClickPipeKafkaConfluentSchemaRegistrySchema, ClickPipeKafkaGlueSchemaRegistrySchema],
  { ref: 'ClickPipeKafkaSchemaRegistry' },
)

export type ClickPipeKafkaSchemaRegistry = Static<typeof ClickPipeKafkaSchemaRegistrySchema>

export const ClickPipeKafkaSchemaRegistryCredentialsSchema = Type.Object(
  {
    username: Type.String({ description: 'Username for the schema registry.' }),
    password: Type.String({ description: 'Password for the schema registry.' }),
  },
  { ref: 'ClickPipeKafkaSchemaRegistryCredentials' },
)

export type ClickPipeKafkaSchemaRegistryCredentials = Static<
  typeof ClickPipeKafkaSchemaRegistryCredentialsSchema
>

export const ClickPipeKafkaSchemaRegistryClientCredentialsSchema = Type.Object(
  {
    clientId: Type.String({ description: 'OAuth2 client ID for the schema registry.' }),
    clientSecret: Type.String({ description: 'OAuth2 client secret for the schema registry.' }),
  },
  { ref: 'ClickPipeKafkaSchemaRegistryClientCredentials' },
)

export type ClickPipeKafkaSchemaRegistryClientCredentials = Static<
  typeof ClickPipeKafkaSchemaRegistryClientCredentialsSchema
>

export const ClickPipeMutateKafkaConfluentSchemaRegistrySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('confluent', {
        description:
          "Type of the schema registry. Defaults to 'confluent' (a Confluent-compatible REST registry).",
      }),
    ),
    url: Type.String({
      description: 'Schema URL. HTTPS required.',
      examples: ['https://psrc-aa00.us-east-2.aws.confluent.cloud/schemas/ids/100004'],
    }),
    authentication: Type.String({
      description:
        "Authentication type of the schema registry. One of 'PLAIN', 'CLIENT_CREDENTIALS'. PLAIN uses a username and password. CLIENT_CREDENTIALS uses the OAuth2 client credentials flow.",
      examples: ['PLAIN'],
    }),
    caCertificate: Type.Optional(
      Type.Union([
        Type.String({
          description: "PEM encoded CA certificates to validate the schema registry's certificate.",
        }),
        Type.Null(),
      ]),
    ),
    tokenUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'OAuth2 token endpoint. HTTPS required. Required when authentication is CLIENT_CREDENTIALS.',
          examples: ['https://auth.example.com/oauth2/v1/token'],
        }),
        Type.Null(),
      ]),
    ),
    scope: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Space-separated OAuth2 scopes to request. Only used when authentication is CLIENT_CREDENTIALS.',
          examples: ['schema_registry'],
        }),
        Type.Null(),
      ]),
    ),
    audience: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'OAuth2 audience to request. Only used when authentication is CLIENT_CREDENTIALS.',
          examples: ['https://schema-registry.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    credentials: Type.Union(
      [
        ClickPipeKafkaSchemaRegistryCredentialsSchema,
        ClickPipeKafkaSchemaRegistryClientCredentialsSchema,
      ],
      {
        description:
          'Credentials for the schema registry. Use a username and password for PLAIN, or a client ID and secret for CLIENT_CREDENTIALS.',
      },
    ),
  },
  { ref: 'ClickPipeMutateKafkaConfluentSchemaRegistry' },
)

export type ClickPipeMutateKafkaConfluentSchemaRegistry = Static<
  typeof ClickPipeMutateKafkaConfluentSchemaRegistrySchema
>

export const ClickPipeMutateKafkaSchemaRegistrySchema = Type.Union(
  [ClickPipeMutateKafkaConfluentSchemaRegistrySchema, ClickPipeKafkaGlueSchemaRegistrySchema],
  { ref: 'ClickPipeMutateKafkaSchemaRegistry' },
)

export type ClickPipeMutateKafkaSchemaRegistry = Static<
  typeof ClickPipeMutateKafkaSchemaRegistrySchema
>

export const AzureEventHubSchema = Type.Object(
  {
    connectionString: Type.Optional(
      Type.String({ description: 'Connection string for Azure EventHub source.' }),
    ),
  },
  { ref: 'AzureEventHub' },
)

export type AzureEventHub = Static<typeof AzureEventHubSchema>

export const MutualTLSSchema = Type.Object(
  {
    certificate: Type.Optional(
      Type.String({ description: 'PEM encoded client certificate for mTLS authentication.' }),
    ),
    privateKey: Type.Optional(
      Type.String({ description: 'PEM encoded client private key for mTLS authentication.' }),
    ),
  },
  { ref: 'MutualTLS' },
)

export type MutualTLS = Static<typeof MutualTLSSchema>

export const ClickPipeKafkaSourceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('kafka'),
          Type.Literal('redpanda'),
          Type.Literal('msk'),
          Type.Literal('gcmk'),
          Type.Literal('confluent'),
          Type.Literal('warpstream'),
          Type.Literal('azureeventhub'),
          Type.Literal('dokafka'),
        ],
        { description: 'Type of the Kafka source.' },
      ),
    ),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('JSONEachRow'),
          Type.Literal('Avro'),
          Type.Literal('AvroConfluent'),
          Type.Literal('Protobuf'),
        ],
        { description: 'Format of the Kafka source.' },
      ),
    ),
    brokers: Type.Optional(Type.String({ description: 'Brokers of the Kafka source.' })),
    topics: Type.Optional(
      Type.String({
        description:
          'One or more Kafka topics as a comma-separated string. All topics must have the same schema and are ingested into the same destination table by a single ClickPipe.',
        examples: ['topic1,topic2'],
      }),
    ),
    consumerGroup: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Consumer group of the Kafka source. If not provided "clickpipes-<<ID>>" will be used.',
          examples: ['my-clickpipe-consumer-group'],
        }),
        Type.Null(),
      ]),
    ),
    authentication: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLAIN'),
          Type.Literal('SCRAM-SHA-256'),
          Type.Literal('SCRAM-SHA-512'),
          Type.Literal('IAM_ROLE'),
          Type.Literal('IAM_USER'),
          Type.Literal('MUTUAL_TLS'),
          Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
        ],
        {
          description:
            'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
        },
      ),
    ),
    iamRole: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
          examples: ['arn:aws:iam::123456789012:role/MyRole'],
        }),
        Type.Null(),
      ]),
    ),
    offset: Type.Optional(Type.Union([ClickPipeKafkaOffsetSchema, Type.Null()])),
    schemaRegistry: Type.Optional(Type.Union([ClickPipeKafkaSchemaRegistrySchema, Type.Null()])),
    caCertificate: Type.Optional(
      Type.Union([
        Type.String({
          description: "PEM encoded CA certificates to validate the broker's certificate.",
        }),
        Type.Null(),
      ]),
    ),
    reversePrivateEndpointIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
      }),
    ),
    exactlyOnce: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enable exactly-once delivery. Guarantees every Kafka record is inserted exactly once across restarts and rebalances. Can only be set at pipe creation.',
        }),
        Type.Null(),
      ]),
    ),
    tombstoneMode: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('delete'), Type.Literal('soft_delete')], {
          description:
            'How Kafka tombstone records are handled. Set to "delete" to delete the matching destination row; this requires exactly-once delivery. Set to "soft_delete" to write a row with the _is_deleted virtual column set to true; exactly-once delivery is not required. Can only be set at pipe creation.',
          examples: ['soft_delete'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipeKafkaSource' },
)

export type ClickPipeKafkaSource = Static<typeof ClickPipeKafkaSourceSchema>

export const ClickPipePostKafkaSourceSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('kafka'),
        Type.Literal('redpanda'),
        Type.Literal('msk'),
        Type.Literal('gcmk'),
        Type.Literal('confluent'),
        Type.Literal('warpstream'),
        Type.Literal('azureeventhub'),
        Type.Literal('dokafka'),
      ],
      { description: 'Type of the Kafka source.' },
    ),
    format: Type.Union(
      [
        Type.Literal('JSONEachRow'),
        Type.Literal('Avro'),
        Type.Literal('AvroConfluent'),
        Type.Literal('Protobuf'),
      ],
      { description: 'Format of the Kafka source.' },
    ),
    brokers: Type.String({ description: 'Brokers of the Kafka source.' }),
    topics: Type.String({
      description:
        'One or more Kafka topics as a comma-separated string. All topics must have the same schema and are ingested into the same destination table by a single ClickPipe.',
      examples: ['topic1,topic2'],
    }),
    consumerGroup: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Consumer group of the Kafka source. If not provided "clickpipes-<<ID>>" will be used.',
          examples: ['my-clickpipe-consumer-group'],
        }),
        Type.Null(),
      ]),
    ),
    authentication: Type.Union(
      [
        Type.Literal('PLAIN'),
        Type.Literal('SCRAM-SHA-256'),
        Type.Literal('SCRAM-SHA-512'),
        Type.Literal('IAM_ROLE'),
        Type.Literal('IAM_USER'),
        Type.Literal('MUTUAL_TLS'),
        Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
      ],
      {
        description:
          'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
      },
    ),
    iamRole: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
          examples: ['arn:aws:iam::123456789012:role/MyRole'],
        }),
        Type.Null(),
      ]),
    ),
    offset: Type.Optional(Type.Union([ClickPipeKafkaOffsetSchema, Type.Null()])),
    schemaRegistry: Type.Optional(
      Type.Union([ClickPipeMutateKafkaSchemaRegistrySchema, Type.Null()]),
    ),
    caCertificate: Type.Optional(
      Type.Union([
        Type.String({
          description: "PEM encoded CA certificates to validate the broker's certificate.",
        }),
        Type.Null(),
      ]),
    ),
    reversePrivateEndpointIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
      }),
    ),
    exactlyOnce: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enable exactly-once delivery. Guarantees every Kafka record is inserted exactly once across restarts and rebalances. Can only be set at pipe creation.',
        }),
        Type.Null(),
      ]),
    ),
    tombstoneMode: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('delete'), Type.Literal('soft_delete')], {
          description:
            'How Kafka tombstone records are handled. Set to "delete" to delete the matching destination row; this requires exactly-once delivery. Set to "soft_delete" to write a row with the _is_deleted virtual column set to true; exactly-once delivery is not required. Can only be set at pipe creation.',
          examples: ['soft_delete'],
        }),
        Type.Null(),
      ]),
    ),
    credentials: Type.Optional(
      Type.Union([PLAINSchema, MskIamUserSchema, AzureEventHubSchema, MutualTLSSchema], {
        description:
          'Credentials for Kafka source. Choose one that is supported by the authentication method.',
      }),
    ),
    protobufSchema: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 1048576,
        description:
          'Base64-encoded .proto source or serialized FileDescriptorSet. Supported only with Protobuf format and cannot be combined with schemaRegistry.',
        examples: ['c3ludGF4ID0gInByb3RvMyI7IG1lc3NhZ2UgRXZlbnQge30='],
        writeOnly: true,
      }),
    ),
  },
  { ref: 'ClickPipePostKafkaSource' },
)

export type ClickPipePostKafkaSource = Static<typeof ClickPipePostKafkaSourceSchema>

export const ClickPipePatchKafkaSourceSchema = Type.Object(
  {
    authentication: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('PLAIN'),
            Type.Literal('SCRAM-SHA-256'),
            Type.Literal('SCRAM-SHA-512'),
            Type.Literal('IAM_ROLE'),
            Type.Literal('IAM_USER'),
            Type.Literal('MUTUAL_TLS'),
            Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
          ],
          {
            description:
              'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
          },
        ),
        Type.Null(),
      ]),
    ),
    iamRole: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
          examples: ['arn:aws:iam::123456789012:role/MyRole'],
        }),
        Type.Null(),
      ]),
    ),
    caCertificate: Type.Optional(
      Type.Union([
        Type.String({
          description: "PEM encoded CA certificates to validate the broker's certificate.",
        }),
        Type.Null(),
      ]),
    ),
    reversePrivateEndpointIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
      }),
    ),
    credentials: Type.Optional(
      Type.Union([PLAINSchema, MskIamUserSchema, AzureEventHubSchema, MutualTLSSchema], {
        description:
          'Credentials for Kafka source. Choose one that is supported by the authentication method.',
      }),
    ),
  },
  { ref: 'ClickPipePatchKafkaSource' },
)

export type ClickPipePatchKafkaSource = Static<typeof ClickPipePatchKafkaSourceSchema>

export const ClickPipeKinesisSchemaRegistrySchema = Type.Object(
  {
    type: Type.Literal('glue', {
      description:
        'Type of the schema registry. Kinesis ClickPipes support the AWS Glue Schema Registry, which authenticates with IAM instead of credentials.',
    }),
    glueRegion: Type.String({
      description: 'AWS region of the Glue Schema Registry.',
      examples: ['us-east-1'],
    }),
    glueRegistryName: Type.String({
      description: 'Name of the Glue Schema Registry.',
      examples: ['my-registry'],
    }),
    glueRoleArn: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'IAM role to assume for Glue Schema Registry access. Defaults to the IAM identity of the Kinesis source.',
          examples: ['arn:aws:iam::123456789012:role/MyGlueRegistryRole'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipeKinesisSchemaRegistry' },
)

export type ClickPipeKinesisSchemaRegistry = Static<typeof ClickPipeKinesisSchemaRegistrySchema>

export const ClickPipeKinesisSourceSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('JSONEachRow'),
          Type.Literal('Avro'),
          Type.Literal('AvroConfluent'),
          Type.Literal('Protobuf'),
        ],
        { description: 'Format of the Kinesis stream.' },
      ),
    ),
    streamName: Type.Optional(
      Type.String({ description: 'Name of the Kinesis stream.', examples: ['my-stream'] }),
    ),
    region: Type.Optional(
      Type.String({ description: 'AWS region of the Kinesis stream.', examples: ['us-east-1'] }),
    ),
    useEnhancedFanOut: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Use enhanced fan-out for the Kinesis stream.' }),
        Type.Null(),
      ]),
    ),
    iteratorType: Type.Optional(
      Type.Union(
        [Type.Literal('TRIM_HORIZON'), Type.Literal('LATEST'), Type.Literal('AT_TIMESTAMP')],
        {
          description:
            'Type of iterator to use when reading from the Kinesis stream. If AT_TIMESTAMP is used, the timestamp field must be provided.',
        },
      ),
    ),
    timestamp: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'UNIX timestamp to start reading from the Kinesis stream. Required if iteratorType is AT_TIMESTAMP.',
          examples: [1615766400],
        }),
        Type.Null(),
      ]),
    ),
    authentication: Type.Optional(
      Type.Union([Type.Literal('IAM_ROLE'), Type.Literal('IAM_USER')], {
        description: 'Authentication method to use with the Kinesis stream.',
      }),
    ),
    iamRole: Type.Optional(
      Type.Union([
        Type.String({
          description: 'IAM role to use for authentication. Required if IAM_ROLE is used.',
          examples: ['arn:aws:iam::123456789012:role/MyRole'],
        }),
        Type.Null(),
      ]),
    ),
    schemaRegistry: Type.Optional(Type.Union([ClickPipeKinesisSchemaRegistrySchema, Type.Null()])),
  },
  { ref: 'ClickPipeKinesisSource' },
)

export type ClickPipeKinesisSource = Static<typeof ClickPipeKinesisSourceSchema>

export const ClickPipePostKinesisSourceSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('JSONEachRow'),
          Type.Literal('Avro'),
          Type.Literal('AvroConfluent'),
          Type.Literal('Protobuf'),
        ],
        { description: 'Format of the Kinesis stream.' },
      ),
    ),
    streamName: Type.Optional(
      Type.String({ description: 'Name of the Kinesis stream.', examples: ['my-stream'] }),
    ),
    region: Type.Optional(
      Type.String({ description: 'AWS region of the Kinesis stream.', examples: ['us-east-1'] }),
    ),
    useEnhancedFanOut: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Use enhanced fan-out for the Kinesis stream.' }),
        Type.Null(),
      ]),
    ),
    iteratorType: Type.Optional(
      Type.Union(
        [Type.Literal('TRIM_HORIZON'), Type.Literal('LATEST'), Type.Literal('AT_TIMESTAMP')],
        {
          description:
            'Type of iterator to use when reading from the Kinesis stream. If AT_TIMESTAMP is used, the timestamp field must be provided.',
        },
      ),
    ),
    timestamp: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'UNIX timestamp to start reading from the Kinesis stream. Required if iteratorType is AT_TIMESTAMP.',
          examples: [1615766400],
        }),
        Type.Null(),
      ]),
    ),
    authentication: Type.Optional(
      Type.Union([Type.Literal('IAM_ROLE'), Type.Literal('IAM_USER')], {
        description: 'Authentication method to use with the Kinesis stream.',
      }),
    ),
    iamRole: Type.Optional(
      Type.Union([
        Type.String({
          description: 'IAM role to use for authentication. Required if IAM_ROLE is used.',
          examples: ['arn:aws:iam::123456789012:role/MyRole'],
        }),
        Type.Null(),
      ]),
    ),
    schemaRegistry: Type.Optional(Type.Union([ClickPipeKinesisSchemaRegistrySchema, Type.Null()])),
    accessKey: Type.Optional(Type.Union([MskIamUserSchema, Type.Null()])),
    protobufSchema: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 1048576,
        description:
          'Base64-encoded .proto source or serialized FileDescriptorSet. Required with Protobuf format unless a schema registry is configured, and not supported with other formats.',
        examples: ['c3ludGF4ID0gInByb3RvMyI7IG1lc3NhZ2UgRXZlbnQge30='],
        writeOnly: true,
      }),
    ),
  },
  { ref: 'ClickPipePostKinesisSource' },
)

export type ClickPipePostKinesisSource = Static<typeof ClickPipePostKinesisSourceSchema>

export const ClickPipePatchKinesisSourceSchema = Type.Object(
  {
    authentication: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('IAM_ROLE'), Type.Literal('IAM_USER')], {
          description: 'Authentication method to use with the Kinesis stream.',
        }),
        Type.Null(),
      ]),
    ),
    iamRole: Type.Optional(
      Type.Union([
        Type.String({
          description: 'IAM role to use for authentication. Required if IAM_ROLE is used.',
          examples: ['arn:aws:iam::123456789012:role/MyRole'],
        }),
        Type.Null(),
      ]),
    ),
    accessKey: Type.Optional(Type.Union([MskIamUserSchema, Type.Null()])),
  },
  { ref: 'ClickPipePatchKinesisSource' },
)

export type ClickPipePatchKinesisSource = Static<typeof ClickPipePatchKinesisSourceSchema>

export const ClickPipeObjectStorageSourceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('s3'),
          Type.Literal('gcs'),
          Type.Literal('dospaces'),
          Type.Literal('azureblobstorage'),
          Type.Literal('cloudflarer2'),
          Type.Literal('ovhobjectstorage'),
        ],
        { description: 'Type of the ObjectStorage source.' },
      ),
    ),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('JSONEachRow'),
          Type.Literal('JSONAsObject'),
          Type.Literal('CSV'),
          Type.Literal('CSVWithNames'),
          Type.Literal('TabSeparated'),
          Type.Literal('TabSeparatedWithNames'),
          Type.Literal('Parquet'),
          Type.Literal('Avro'),
        ],
        { description: 'Format of the files.' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Provide a path to the file(s) you want to ingest. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
        examples: ['https://datasets-documentation.s3.eu-west-3.amazonaws.com/http/**.ndjson.gz'],
      }),
    ),
    delimiter: Type.Optional(
      Type.Union([
        Type.String({ description: 'Delimiter used in the files.', examples: [','] }),
        Type.Null(),
      ]),
    ),
    skipFirstLines: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'Number of lines to skip at the start of each file. Only for TabSeparated and TabSeparatedWithNames formats. Can only be set at pipe creation.',
        examples: [1],
      }),
    ),
    compression: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('none'),
            Type.Literal('gzip'),
            Type.Literal('gz'),
            Type.Literal('brotli'),
            Type.Literal('br'),
            Type.Literal('xz'),
            Type.Literal('LZMA'),
            Type.Literal('zstd'),
            Type.Literal('auto'),
          ],
          { description: 'Compression algorithm used for the files.', examples: ['auto'] },
        ),
        Type.Null(),
      ]),
    ),
    isContinuous: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If set to true, the pipe will continuously read new files from the source. If set to false, the pipe will read the files only once. New files have to be uploaded lexically order.',
        }),
        Type.Null(),
      ]),
    ),
    queueUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Queue URL for event-based continuous ingestion. For S3, provide an SQS queue URL. For GCS, provide a Pub/Sub subscription (e.g. projects/{project}/subscriptions/{name}). When provided, files are ingested based on event notifications rather than lexicographical order. Only applicable when isContinuous is true and authentication is not public.',
          examples: ['https://sqs.us-east-1.amazonaws.com/123456789012/MyQueue'],
        }),
        Type.Null(),
      ]),
    ),
    skipInitialLoad: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
        }),
        Type.Null(),
      ]),
    ),
    startAfter: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
          examples: ['events/2026-06-01/'],
        }),
        Type.Null(),
      ]),
    ),
    authentication: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('IAM_ROLE'),
            Type.Literal('IAM_USER'),
            Type.Literal('CONNECTION_STRING'),
            Type.Literal('SERVICE_ACCOUNT'),
            Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
          ],
          {
            description:
              'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
          },
        ),
        Type.Null(),
      ]),
    ),
    iamRole: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
          examples: ['arn:aws:iam::123456789012:role/MyRole'],
        }),
        Type.Null(),
      ]),
    ),
    connectionString: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
          examples: [
            'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
          ],
        }),
        Type.Null(),
      ]),
    ),
    path: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
          examples: ['data/logs/*.json'],
        }),
        Type.Null(),
      ]),
    ),
    azureContainerName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
          examples: ['mycontainer'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipeObjectStorageSource' },
)

export type ClickPipeObjectStorageSource = Static<typeof ClickPipeObjectStorageSourceSchema>

export const ClickPipePostObjectStorageSourceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('s3'),
          Type.Literal('gcs'),
          Type.Literal('dospaces'),
          Type.Literal('azureblobstorage'),
          Type.Literal('cloudflarer2'),
          Type.Literal('ovhobjectstorage'),
        ],
        { description: 'Type of the ObjectStorage source.' },
      ),
    ),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('JSONEachRow'),
          Type.Literal('JSONAsObject'),
          Type.Literal('CSV'),
          Type.Literal('CSVWithNames'),
          Type.Literal('TabSeparated'),
          Type.Literal('TabSeparatedWithNames'),
          Type.Literal('Parquet'),
          Type.Literal('Avro'),
        ],
        { description: 'Format of the files.' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Provide a path to the file(s) you want to ingest. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
        examples: ['https://datasets-documentation.s3.eu-west-3.amazonaws.com/http/**.ndjson.gz'],
      }),
    ),
    delimiter: Type.Optional(
      Type.Union([
        Type.String({ description: 'Delimiter used in the files.', examples: [','] }),
        Type.Null(),
      ]),
    ),
    skipFirstLines: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'Number of lines to skip at the start of each file. Only for TabSeparated and TabSeparatedWithNames formats. Can only be set at pipe creation.',
        examples: [1],
      }),
    ),
    compression: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('none'),
            Type.Literal('gzip'),
            Type.Literal('gz'),
            Type.Literal('brotli'),
            Type.Literal('br'),
            Type.Literal('xz'),
            Type.Literal('LZMA'),
            Type.Literal('zstd'),
            Type.Literal('auto'),
          ],
          { description: 'Compression algorithm used for the files.', examples: ['auto'] },
        ),
        Type.Null(),
      ]),
    ),
    isContinuous: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If set to true, the pipe will continuously read new files from the source. If set to false, the pipe will read the files only once. New files have to be uploaded lexically order.',
        }),
        Type.Null(),
      ]),
    ),
    queueUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Queue URL for event-based continuous ingestion. For S3, provide an SQS queue URL. For GCS, provide a Pub/Sub subscription (e.g. projects/{project}/subscriptions/{name}). When provided, files are ingested based on event notifications rather than lexicographical order. Only applicable when isContinuous is true and authentication is not public.',
          examples: ['https://sqs.us-east-1.amazonaws.com/123456789012/MyQueue'],
        }),
        Type.Null(),
      ]),
    ),
    skipInitialLoad: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
        }),
        Type.Null(),
      ]),
    ),
    startAfter: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
          examples: ['events/2026-06-01/'],
        }),
        Type.Null(),
      ]),
    ),
    authentication: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('IAM_ROLE'),
            Type.Literal('IAM_USER'),
            Type.Literal('CONNECTION_STRING'),
            Type.Literal('SERVICE_ACCOUNT'),
            Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
          ],
          {
            description:
              'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
          },
        ),
        Type.Null(),
      ]),
    ),
    iamRole: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
          examples: ['arn:aws:iam::123456789012:role/MyRole'],
        }),
        Type.Null(),
      ]),
    ),
    connectionString: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
          examples: [
            'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
          ],
        }),
        Type.Null(),
      ]),
    ),
    path: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
          examples: ['data/logs/*.json'],
        }),
        Type.Null(),
      ]),
    ),
    azureContainerName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
          examples: ['mycontainer'],
        }),
        Type.Null(),
      ]),
    ),
    accessKey: Type.Optional(Type.Union([MskIamUserSchema, Type.Null()])),
    serviceAccountKey: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Base64-encoded GCP service account JSON key. Required when authentication is SERVICE_ACCOUNT.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipePostObjectStorageSource' },
)

export type ClickPipePostObjectStorageSource = Static<typeof ClickPipePostObjectStorageSourceSchema>

export const ClickPipePatchObjectStorageSourceSchema = Type.Object(
  {
    skipInitialLoad: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
        }),
        Type.Null(),
      ]),
    ),
    startAfter: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
          examples: ['events/2026-06-01/'],
        }),
        Type.Null(),
      ]),
    ),
    authentication: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('IAM_ROLE'),
            Type.Literal('IAM_USER'),
            Type.Literal('CONNECTION_STRING'),
            Type.Literal('SERVICE_ACCOUNT'),
            Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
          ],
          {
            description:
              'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
          },
        ),
        Type.Null(),
      ]),
    ),
    iamRole: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
          examples: ['arn:aws:iam::123456789012:role/MyRole'],
        }),
        Type.Null(),
      ]),
    ),
    connectionString: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
          examples: [
            'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
          ],
        }),
        Type.Null(),
      ]),
    ),
    path: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
          examples: ['data/logs/*.json'],
        }),
        Type.Null(),
      ]),
    ),
    azureContainerName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
          examples: ['mycontainer'],
        }),
        Type.Null(),
      ]),
    ),
    accessKey: Type.Optional(Type.Union([MskIamUserSchema, Type.Null()])),
    serviceAccountKey: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Base64-encoded GCP service account JSON key. Required when authentication is SERVICE_ACCOUNT.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipePatchObjectStorageSource' },
)

export type ClickPipePatchObjectStorageSource = Static<
  typeof ClickPipePatchObjectStorageSourceSchema
>

export const ClickPipePostgresPipeSettingsSchema = Type.Object(
  {
    syncIntervalSeconds: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Interval in seconds to sync data from Postgres during CDC replication.',
        examples: [60],
      }),
    ),
    pullBatchSize: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Number of rows to pull in each batch during CDC replication.',
        examples: [1000],
      }),
    ),
    publicationName: Type.Optional(
      Type.String({
        description:
          'PostgreSQL publication name to use for CDC replication. If not provided, ClickPipes will create one automatically.',
        examples: ['clickpipes_publication'],
      }),
    ),
    replicationMode: Type.Optional(
      Type.Union([Type.Literal('cdc'), Type.Literal('snapshot'), Type.Literal('cdc_only')], {
        description:
          'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
        examples: ['cdc'],
      }),
    ),
    replicationSlotName: Type.Optional(
      Type.String({
        description:
          'PostgreSQL replication slot name. Only valid for "cdc_only" mode. For "cdc" mode, ClickPipes creates the slot automatically.',
        examples: ['clickpipes_slot'],
      }),
    ),
    allowNullableColumns: Type.Optional(
      Type.Boolean({
        description:
          'Preserve nullability from Postgres in the destination ClickHouse table. When true, columns without NOT NULL constraints are created as Nullable(...). When false, all columns are non-nullable and NULL values are replaced with the default value for the type. Note: Nullable types have performance overhead in ClickHouse.',
        examples: [false],
      }),
    ),
    initialLoadParallelism: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 64,
        description: 'Number of parallel workers to use per table in the initial snapshot phase.',
        examples: [4],
      }),
    ),
    snapshotNumRowsPerPartition: Type.Optional(
      Type.Integer({
        minimum: 1000,
        description: 'Number of rows per partition during the snapshot phase.',
        examples: [100000],
      }),
    ),
    snapshotNumberOfParallelTables: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 64,
        description: 'Number of tables to snapshot in parallel during the initial load phase.',
        examples: [1],
      }),
    ),
    enableFailoverSlots: Type.Optional(
      Type.Boolean({
        description:
          'Enable failover support for the replication slot on PG17 and newer. Only applicable when ClickPipes creates the replication slot (i.e., replicationSlotName is NOT provided).',
        examples: [false],
      }),
    ),
    deleteOnMerge: Type.Optional(
      Type.Boolean({
        description:
          'Enable hard delete behavior in ReplacingMergeTree for PostgreSQL DELETE operations.',
        examples: [false],
      }),
    ),
    useJsonNativeFormat: Type.Optional(
      Type.Boolean({
        description:
          'Store json and jsonb columns in native ClickHouse JSON format (requires ClickHouse 25.3+). Non-object values are wrapped as {"_value": ...}, and json[]/jsonb[] become Array(JSON). When disabled, JSON data is stored as String. Can only be set at creation. Must be enabled for your organization.',
        examples: [false],
      }),
    ),
  },
  { ref: 'ClickPipePostgresPipeSettings' },
)

export type ClickPipePostgresPipeSettings = Static<typeof ClickPipePostgresPipeSettingsSchema>

export const ClickPipePatchPostgresPipeSettingsSchema = Type.Object(
  {
    syncIntervalSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Interval in seconds to sync data from Postgres during CDC replication.',
          examples: [60],
        }),
        Type.Null(),
      ]),
    ),
    pullBatchSize: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Number of rows to pull in each batch during CDC replication.',
          examples: [1000],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipePatchPostgresPipeSettings' },
)

export type ClickPipePatchPostgresPipeSettings = Static<
  typeof ClickPipePatchPostgresPipeSettingsSchema
>

export const ClickPipePostgresPipeTableMappingSchema = Type.Object(
  {
    sourceSchemaName: Type.Optional(
      Type.String({ description: 'PostgreSQL source schema name.', examples: ['public'] }),
    ),
    sourceTable: Type.Optional(
      Type.String({ description: 'PostgreSQL source table name.', examples: ['users'] }),
    ),
    targetTable: Type.Optional(
      Type.String({
        description:
          'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_schema_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
        examples: ['public_users'],
      }),
    ),
    excludedColumns: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'List of column names to exclude from replication. Column names must be unique within this list.',
        examples: [['internal_id', 'temp_data']],
      }),
    ),
    useCustomSortingKey: Type.Optional(
      Type.Boolean({
        description:
          'Whether to use a custom sorting key. If true, sortingKeys must be provided. If false or omitted, the default sorting key is the PostgreSQL primary key.',
        examples: [false],
      }),
    ),
    sortingKeys: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. Only used when useCustomSortingKey is true. Column names must be unique within this list.',
        examples: [['created_at_date', 'event_id']],
      }),
    ),
    tableEngine: Type.Optional(
      Type.Union(
        [Type.Literal('MergeTree'), Type.Literal('ReplacingMergeTree'), Type.Literal('Null')],
        {
          description:
            'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
          examples: ['ReplacingMergeTree'],
        },
      ),
    ),
    partitionKey: Type.Optional(
      Type.String({
        description:
          'Custom partitioning column used for parallel snapshotting. Only beneficial for PostgreSQL 13 (no benefit for PG14+, which supports indexed ctid scans). Must be an indexed column of type: `smallint`, `integer`, `bigint`, `timestamp without time zone`, or `timestamp with time zone`. Unrelated to ClickHouse partitioning.',
        examples: ['id'],
      }),
    ),
    partitionByExpr: Type.Optional(
      Type.String({
        description:
          'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
        examples: ['toYYYYMM(created_at)'],
      }),
    ),
  },
  { ref: 'ClickPipePostgresPipeTableMapping' },
)

export type ClickPipePostgresPipeTableMapping = Static<
  typeof ClickPipePostgresPipeTableMappingSchema
>

export const ClickPipePatchPostgresPipeRemoveTableMappingSchema = Type.Object(
  {
    sourceSchemaName: Type.Optional(
      Type.Union([
        Type.String({ description: 'PostgreSQL source schema name.', examples: ['public'] }),
        Type.Null(),
      ]),
    ),
    sourceTable: Type.Optional(
      Type.Union([
        Type.String({ description: 'PostgreSQL source table name.', examples: ['users'] }),
        Type.Null(),
      ]),
    ),
    targetTable: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_schema_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
          examples: ['public_users'],
        }),
        Type.Null(),
      ]),
    ),
    tableEngine: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('MergeTree'), Type.Literal('ReplacingMergeTree'), Type.Literal('Null')],
          {
            description:
              'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
            examples: ['ReplacingMergeTree'],
          },
        ),
        Type.Null(),
      ]),
    ),
    partitionKey: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Custom partitioning column used for parallel snapshotting. Only beneficial for PostgreSQL 13 (no benefit for PG14+, which supports indexed ctid scans). Must be an indexed column of type: `smallint`, `integer`, `bigint`, `timestamp without time zone`, or `timestamp with time zone`. Unrelated to ClickHouse partitioning.',
          examples: ['id'],
        }),
        Type.Null(),
      ]),
    ),
    partitionByExpr: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
          examples: ['toYYYYMM(created_at)'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipePatchPostgresPipeRemoveTableMapping' },
)

export type ClickPipePatchPostgresPipeRemoveTableMapping = Static<
  typeof ClickPipePatchPostgresPipeRemoveTableMappingSchema
>

export const ClickPipePostgresSourceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('postgres'),
            Type.Literal('supabase'),
            Type.Literal('neon'),
            Type.Literal('alloydb'),
            Type.Literal('planetscale'),
            Type.Literal('rdspostgres'),
            Type.Literal('aurorapostgres'),
            Type.Literal('cloudsqlpostgres'),
            Type.Literal('azurepostgres'),
            Type.Literal('crunchybridge'),
            Type.Literal('tigerdata'),
          ],
          { description: 'Type of the Postgres source. Defaults to "postgres" if not specified.' },
        ),
        Type.Null(),
      ]),
    ),
    host: Type.Optional(
      Type.String({
        description:
          'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
        examples: ['my-postgres-server.example.com'],
      }),
    ),
    port: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 65535,
        description: 'PostgreSQL server port.',
        examples: [5432],
      }),
    ),
    database: Type.Optional(
      Type.String({
        description: 'PostgreSQL database name to replicate from.',
        examples: ['production_db'],
      }),
    ),
    authentication: Type.Optional(
      Type.Union(
        [
          Type.Literal('basic'),
          Type.Literal('IAM_ROLE'),
          Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
        ],
        {
          description:
            'Authentication method for Postgres connection. IAM_ROLE is only available for services on AWS.',
          examples: ['IAM_ROLE'],
        },
      ),
    ),
    iamRole: Type.Optional(
      Type.String({
        description:
          'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
        examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
      }),
    ),
    tlsHost: Type.Optional(
      Type.String({
        description: 'TLS/SSL host for secure connections.',
        examples: ['my-postgres-server.example.com'],
      }),
    ),
    caCertificate: Type.Optional(
      Type.String({
        description: 'PEM encoded CA certificate to validate the Postgres server certificate.',
        examples: ['-----BEGIN CERTIFICATE-----\n...'],
      }),
    ),
    disableTls: Type.Optional(
      Type.Boolean({
        description:
          'Disable TLS for the Postgres connection. Use with caution in production environments.',
        examples: [false],
      }),
    ),
    skipCertVerification: Type.Optional(
      Type.Boolean({
        description:
          'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
        examples: [false],
      }),
    ),
    settings: Type.Optional(ClickPipePostgresPipeSettingsSchema),
    tableMappings: Type.Optional(
      Type.Array(ClickPipePostgresPipeTableMappingSchema, {
        description:
          'List of table mappings defining which PostgreSQL tables to replicate and how they map to ClickHouse tables.',
      }),
    ),
  },
  { ref: 'ClickPipePostgresSource' },
)

export type ClickPipePostgresSource = Static<typeof ClickPipePostgresSourceSchema>

export const ClickPipeMutatePostgresSourceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('postgres'),
            Type.Literal('supabase'),
            Type.Literal('neon'),
            Type.Literal('alloydb'),
            Type.Literal('planetscale'),
            Type.Literal('rdspostgres'),
            Type.Literal('aurorapostgres'),
            Type.Literal('cloudsqlpostgres'),
            Type.Literal('azurepostgres'),
            Type.Literal('crunchybridge'),
            Type.Literal('tigerdata'),
          ],
          { description: 'Type of the Postgres source. Defaults to "postgres" if not specified.' },
        ),
        Type.Null(),
      ]),
    ),
    credentials: Type.Optional(PLAINSchema),
    host: Type.Optional(
      Type.String({
        description:
          'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
        examples: ['my-postgres-server.example.com'],
      }),
    ),
    port: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 65535,
        description: 'PostgreSQL server port.',
        examples: [5432],
      }),
    ),
    database: Type.Optional(
      Type.String({
        description: 'PostgreSQL database name to replicate from.',
        examples: ['production_db'],
      }),
    ),
    settings: Type.Optional(ClickPipePostgresPipeSettingsSchema),
    authentication: Type.Optional(
      Type.Union(
        [
          Type.Literal('basic'),
          Type.Literal('IAM_ROLE'),
          Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
        ],
        {
          description:
            'Authentication method for Postgres connection. IAM_ROLE is only available for services on AWS.',
          examples: ['IAM_ROLE'],
        },
      ),
    ),
    iamRole: Type.Optional(
      Type.String({
        description:
          'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
        examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
      }),
    ),
    tlsHost: Type.Optional(
      Type.String({
        description: 'TLS/SSL host for secure connections.',
        examples: ['my-postgres-server.example.com'],
      }),
    ),
    caCertificate: Type.Optional(
      Type.String({
        description: 'PEM encoded CA certificate to validate the Postgres server certificate.',
        examples: ['-----BEGIN CERTIFICATE-----\n...'],
      }),
    ),
    disableTls: Type.Optional(
      Type.Boolean({
        description:
          'Disable TLS for the Postgres connection. Use with caution in production environments. Defaults to false when omitted.',
        examples: [false],
        default: false,
      }),
    ),
    skipCertVerification: Type.Optional(
      Type.Boolean({
        description:
          'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
        examples: [false],
      }),
    ),
    tableMappings: Type.Optional(
      Type.Array(ClickPipePostgresPipeTableMappingSchema, {
        description:
          'List of table mappings defining which PostgreSQL tables to replicate and how they map to ClickHouse tables.',
      }),
    ),
  },
  { ref: 'ClickPipeMutatePostgresSource' },
)

export type ClickPipeMutatePostgresSource = Static<typeof ClickPipeMutatePostgresSourceSchema>

export const ClickPipePatchPostgresSourceSchema = Type.Object(
  {
    credentials: Type.Optional(PLAINSchema),
    host: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
          examples: ['my-postgres-server.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    port: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 65535,
          description: 'PostgreSQL server port.',
          examples: [5432],
        }),
        Type.Null(),
      ]),
    ),
    database: Type.Optional(
      Type.Union([
        Type.String({
          description: 'PostgreSQL database name to replicate from.',
          examples: ['production_db'],
        }),
        Type.Null(),
      ]),
    ),
    tlsHost: Type.Optional(
      Type.Union([
        Type.String({
          description: 'TLS/SSL host for secure connections.',
          examples: ['my-postgres-server.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    caCertificate: Type.Optional(
      Type.Union([
        Type.String({
          description: 'PEM encoded CA certificate to validate the Postgres server certificate.',
          examples: ['-----BEGIN CERTIFICATE-----\n...'],
        }),
        Type.Null(),
      ]),
    ),
    disableTls: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Disable TLS for the Postgres connection. Use with caution in production environments.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    skipCertVerification: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    settings: Type.Optional(ClickPipePatchPostgresPipeSettingsSchema),
    tableMappingsToAdd: Type.Optional(
      Type.Array(ClickPipePostgresPipeTableMappingSchema, {
        minItems: 0,
        description:
          'Table mappings to add to the pipe. Can be an empty array if no tables are being added.',
      }),
    ),
    tableMappingsToRemove: Type.Optional(
      Type.Array(ClickPipePatchPostgresPipeRemoveTableMappingSchema, {
        minItems: 0,
        description:
          'Table mappings to remove from the pipe. Only sourceSchemaName, sourceTable, and targetTable are required for removal.',
      }),
    ),
  },
  { ref: 'ClickPipePatchPostgresSource' },
)

export type ClickPipePatchPostgresSource = Static<typeof ClickPipePatchPostgresSourceSchema>

export const ClickPipeMySQLPipeSettingsSchema = Type.Object(
  {
    syncIntervalSeconds: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Interval in seconds to sync data from MySQL during CDC replication.',
        examples: [60],
      }),
    ),
    pullBatchSize: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Number of rows to pull in each batch during CDC replication.',
        examples: [1000],
      }),
    ),
    replicationMode: Type.Union(
      [Type.Literal('cdc'), Type.Literal('snapshot'), Type.Literal('cdc_only')],
      {
        description:
          'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
        examples: ['cdc'],
      },
    ),
    replicationMechanism: Type.Optional(
      Type.Union([Type.Literal('GTID'), Type.Literal('FILE_POS')], {
        description:
          'MySQL replication mechanism: "GTID" (Global Transaction Identifier) or "FILE_POS" (binary log file and position). Defaults to "GTID" if not specified. MariaDB supports "GTID" only. For "FILE_POS" on MySQL, contact support.',
        examples: ['GTID'],
      }),
    ),
    useCompression: Type.Optional(
      Type.Boolean({
        description: 'Enable compression for the MySQL connection.',
        examples: [false],
      }),
    ),
    allowNullableColumns: Type.Optional(
      Type.Boolean({
        description:
          'Preserve nullability from MySQL in the destination ClickHouse table. When true, columns without NOT NULL constraints are created as Nullable(...). When false, all columns are non-nullable and NULL values are replaced with the default value for the type. Note: Nullable types have performance overhead in ClickHouse.',
        examples: [false],
      }),
    ),
    initialLoadParallelism: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 64,
        description: 'Number of parallel workers to use per table in the initial snapshot phase.',
        examples: [4],
      }),
    ),
    snapshotNumRowsPerPartition: Type.Optional(
      Type.Integer({
        minimum: 1000,
        description: 'Number of rows per partition during the snapshot phase.',
        examples: [100000],
      }),
    ),
    snapshotNumberOfParallelTables: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 64,
        description: 'Number of tables to snapshot in parallel during the initial load phase.',
        examples: [1],
      }),
    ),
    deleteOnMerge: Type.Optional(
      Type.Boolean({
        description:
          'Enable hard delete behavior in ReplacingMergeTree for MySQL DELETE operations.',
        examples: [false],
      }),
    ),
    useJsonNativeFormat: Type.Optional(
      Type.Boolean({
        description:
          'Store JSON columns in native ClickHouse JSON format (requires ClickHouse 25.3+). Non-object values are wrapped as {"_value": ...}. When disabled, JSON data is stored as String. Can only be set at creation. Must be enabled for your organization.',
        examples: [false],
      }),
    ),
  },
  { ref: 'ClickPipeMySQLPipeSettings' },
)

export type ClickPipeMySQLPipeSettings = Static<typeof ClickPipeMySQLPipeSettingsSchema>

export const ClickPipePatchMySQLPipeSettingsSchema = Type.Object(
  {
    syncIntervalSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Interval in seconds to sync data from MySQL during CDC replication.',
          examples: [60],
        }),
        Type.Null(),
      ]),
    ),
    pullBatchSize: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Number of rows to pull in each batch during CDC replication.',
          examples: [1000],
        }),
        Type.Null(),
      ]),
    ),
    useCompression: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Enable compression for the MySQL connection.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipePatchMySQLPipeSettings' },
)

export type ClickPipePatchMySQLPipeSettings = Static<typeof ClickPipePatchMySQLPipeSettingsSchema>

export const ClickPipeMySQLPipeTableMappingSchema = Type.Object(
  {
    sourceSchemaName: Type.String({
      description: 'MySQL source database name.',
      examples: ['my_database'],
    }),
    sourceTable: Type.String({ description: 'MySQL source table name.', examples: ['users'] }),
    targetTable: Type.String({
      description:
        'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_database_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
      examples: ['my_database_users'],
    }),
    excludedColumns: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'List of column names to exclude from replication. Column names must be unique within this list.',
        examples: [['internal_id', 'temp_data']],
      }),
    ),
    useCustomSortingKey: Type.Optional(
      Type.Boolean({
        description:
          'Whether to use a custom sorting key. If true, sortingKeys must be provided. If false or omitted, the default sorting key is the MySQL primary key.',
        examples: [false],
      }),
    ),
    sortingKeys: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. Only used when useCustomSortingKey is true. Column names must be unique within this list.',
        examples: [['created_at_date', 'event_id']],
      }),
    ),
    tableEngine: Type.Optional(
      Type.Union(
        [Type.Literal('MergeTree'), Type.Literal('ReplacingMergeTree'), Type.Literal('Null')],
        {
          description:
            'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
          examples: ['ReplacingMergeTree'],
        },
      ),
    ),
    partitionKey: Type.Optional(
      Type.String({
        description:
          'Custom partitioning column used for parallel snapshotting. Must be an indexed column of an integer, date, datetime or timestamp type. Unrelated to ClickHouse partitioning.',
        examples: ['id'],
      }),
    ),
    partitionByExpr: Type.Optional(
      Type.String({
        description:
          'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
        examples: ['toYYYYMM(created_at)'],
      }),
    ),
  },
  { ref: 'ClickPipeMySQLPipeTableMapping' },
)

export type ClickPipeMySQLPipeTableMapping = Static<typeof ClickPipeMySQLPipeTableMappingSchema>

export const ClickPipePatchMySQLPipeRemoveTableMappingSchema = Type.Object(
  {
    sourceSchemaName: Type.Union([
      Type.String({ description: 'MySQL source database name.', examples: ['my_database'] }),
      Type.Null(),
    ]),
    sourceTable: Type.Union([
      Type.String({ description: 'MySQL source table name.', examples: ['users'] }),
      Type.Null(),
    ]),
    targetTable: Type.Union([
      Type.String({
        description:
          'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_database_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
        examples: ['my_database_users'],
      }),
      Type.Null(),
    ]),
    tableEngine: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('MergeTree'), Type.Literal('ReplacingMergeTree'), Type.Literal('Null')],
          {
            description:
              'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
            examples: ['ReplacingMergeTree'],
          },
        ),
        Type.Null(),
      ]),
    ),
    partitionKey: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Custom partitioning column used for parallel snapshotting. Must be an indexed column of an integer, date, datetime or timestamp type. Unrelated to ClickHouse partitioning.',
          examples: ['id'],
        }),
        Type.Null(),
      ]),
    ),
    partitionByExpr: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
          examples: ['toYYYYMM(created_at)'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipePatchMySQLPipeRemoveTableMapping' },
)

export type ClickPipePatchMySQLPipeRemoveTableMapping = Static<
  typeof ClickPipePatchMySQLPipeRemoveTableMappingSchema
>

export const ClickPipeMySQLSourceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('mysql'),
            Type.Literal('rdsmysql'),
            Type.Literal('auroramysql'),
            Type.Literal('cloudsqlmysql'),
            Type.Literal('mariadb'),
            Type.Literal('rdsmariadb'),
          ],
          { description: 'Type of the MySQL source. Defaults to "mysql" if not specified.' },
        ),
        Type.Null(),
      ]),
    ),
    host: Type.String({
      description:
        'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      examples: ['my-mysql-server.example.com'],
    }),
    port: Type.Integer({
      minimum: 1,
      maximum: 65535,
      description: 'MySQL server port.',
      examples: [3306],
    }),
    authentication: Type.Optional(
      Type.Union(
        [
          Type.Literal('basic'),
          Type.Literal('IAM_ROLE'),
          Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
        ],
        {
          description:
            'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
          examples: ['basic'],
        },
      ),
    ),
    iamRole: Type.Optional(
      Type.String({
        description:
          'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
        examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
      }),
    ),
    tlsHost: Type.Optional(
      Type.String({
        description: 'TLS/SSL host for secure connections.',
        examples: ['my-mysql-server.example.com'],
      }),
    ),
    caCertificate: Type.Optional(
      Type.String({
        description: 'PEM encoded CA certificate to validate the MySQL server certificate.',
        examples: ['-----BEGIN CERTIFICATE-----\n...'],
      }),
    ),
    disableTls: Type.Optional(
      Type.Boolean({
        description:
          'Disable TLS for the MySQL connection. Use with caution in production environments.',
        examples: [false],
      }),
    ),
    skipCertVerification: Type.Optional(
      Type.Boolean({
        description:
          'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
        examples: [false],
      }),
    ),
    serverId: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 4294967295,
        description:
          'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
        examples: [4242],
      }),
    ),
    settings: ClickPipeMySQLPipeSettingsSchema,
    tableMappings: Type.Array(ClickPipeMySQLPipeTableMappingSchema, {
      description:
        'List of table mappings defining which MySQL tables to replicate and how they map to ClickHouse tables.',
    }),
  },
  { ref: 'ClickPipeMySQLSource' },
)

export type ClickPipeMySQLSource = Static<typeof ClickPipeMySQLSourceSchema>

export const ClickPipeMutateMySQLSourceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('mysql'),
            Type.Literal('rdsmysql'),
            Type.Literal('auroramysql'),
            Type.Literal('cloudsqlmysql'),
            Type.Literal('mariadb'),
            Type.Literal('rdsmariadb'),
          ],
          { description: 'Type of the MySQL source. Defaults to "mysql" if not specified.' },
        ),
        Type.Null(),
      ]),
    ),
    credentials: Type.Optional(PLAINSchema),
    host: Type.String({
      description:
        'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      examples: ['my-mysql-server.example.com'],
    }),
    port: Type.Integer({
      minimum: 1,
      maximum: 65535,
      description: 'MySQL server port.',
      examples: [3306],
    }),
    settings: ClickPipeMySQLPipeSettingsSchema,
    authentication: Type.Optional(
      Type.Union(
        [
          Type.Literal('basic'),
          Type.Literal('IAM_ROLE'),
          Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
        ],
        {
          description:
            'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
          examples: ['basic'],
        },
      ),
    ),
    iamRole: Type.Optional(
      Type.String({
        description:
          'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
        examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
      }),
    ),
    tlsHost: Type.Optional(
      Type.String({
        description: 'TLS/SSL host for secure connections.',
        examples: ['my-mysql-server.example.com'],
      }),
    ),
    caCertificate: Type.Optional(
      Type.String({
        description: 'PEM encoded CA certificate to validate the MySQL server certificate.',
        examples: ['-----BEGIN CERTIFICATE-----\n...'],
      }),
    ),
    disableTls: Type.Optional(
      Type.Boolean({
        description:
          'Disable TLS for the MySQL connection. Use with caution in production environments. Defaults to false when omitted.',
        examples: [false],
        default: false,
      }),
    ),
    skipCertVerification: Type.Optional(
      Type.Boolean({
        description:
          'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
        examples: [false],
      }),
    ),
    serverId: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 4294967295,
        description:
          'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
        examples: [4242],
      }),
    ),
    tableMappings: Type.Array(ClickPipeMySQLPipeTableMappingSchema, {
      description:
        'List of table mappings defining which MySQL tables to replicate and how they map to ClickHouse tables.',
    }),
  },
  { ref: 'ClickPipeMutateMySQLSource' },
)

export type ClickPipeMutateMySQLSource = Static<typeof ClickPipeMutateMySQLSourceSchema>

export const ClickPipePatchMySQLSourceSchema = Type.Object(
  {
    credentials: Type.Optional(PLAINSchema),
    host: Type.Union([
      Type.String({
        description:
          'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
        examples: ['my-mysql-server.example.com'],
      }),
      Type.Null(),
    ]),
    port: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 65535,
        description: 'MySQL server port.',
        examples: [3306],
      }),
      Type.Null(),
    ]),
    authentication: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('basic'),
            Type.Literal('IAM_ROLE'),
            Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
          ],
          {
            description:
              'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
            examples: ['basic'],
          },
        ),
        Type.Null(),
      ]),
    ),
    iamRole: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
          examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
        }),
        Type.Null(),
      ]),
    ),
    tlsHost: Type.Optional(
      Type.Union([
        Type.String({
          description: 'TLS/SSL host for secure connections.',
          examples: ['my-mysql-server.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    caCertificate: Type.Optional(
      Type.Union([
        Type.String({
          description: 'PEM encoded CA certificate to validate the MySQL server certificate.',
          examples: ['-----BEGIN CERTIFICATE-----\n...'],
        }),
        Type.Null(),
      ]),
    ),
    disableTls: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Disable TLS for the MySQL connection. Use with caution in production environments.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    skipCertVerification: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    serverId: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 4294967295,
          description:
            'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
          examples: [4242],
        }),
        Type.Null(),
      ]),
    ),
    settings: Type.Optional(ClickPipePatchMySQLPipeSettingsSchema),
    tableMappingsToAdd: Type.Optional(
      Type.Array(ClickPipeMySQLPipeTableMappingSchema, {
        minItems: 0,
        description:
          'Table mappings to add to the pipe. Can be an empty array if no tables are being added.',
      }),
    ),
    tableMappingsToRemove: Type.Optional(
      Type.Array(ClickPipePatchMySQLPipeRemoveTableMappingSchema, {
        minItems: 0,
        description:
          'Table mappings to remove from the pipe. Only sourceSchemaName, sourceTable, and targetTable are required for removal.',
      }),
    ),
  },
  { ref: 'ClickPipePatchMySQLSource' },
)

export type ClickPipePatchMySQLSource = Static<typeof ClickPipePatchMySQLSourceSchema>

export const ClickPipeBigQueryPipeSettingsSchema = Type.Object(
  {
    replicationMode: Type.String({
      description:
        'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
      examples: ['cdc'],
    }),
    replicationMethod: Type.Optional(
      Type.String({
        description:
          'How changes are captured from BigQuery. "query_based" polls each table using a watermark timestamp column, "events_based" reads the BigQuery change history using the APPENDS or CHANGES table function. Required for "cdc" and "cdc_only" replication modes and not allowed for "snapshot".',
        examples: ['query_based'],
      }),
    ),
    syncIntervalSeconds: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Interval in seconds between CDC syncs. Not allowed for "snapshot" replication mode.',
        examples: [60],
      }),
    ),
    queryCdcPullSyncParallelism: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Number of tables pulled in parallel during a CDC sync. Not allowed for "snapshot" replication mode.',
        examples: [4],
      }),
    ),
    syncDelaySeconds: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Each CDC sync reads data only up to now minus this delay, giving recently written rows time to become visible in BigQuery. Increase it if your tables are loaded via batch jobs or Google Cloud Dataflow; if set too low, late-visible rows may be skipped. Not allowed for "snapshot" replication mode.',
        examples: [60],
      }),
    ),
    pullWindowSizeSeconds: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Maximum amount of time one pull (query) can cover. Applies when the pipe has fallen behind, e.g. on the first CDC sync or when resuming after a pause: with a 6 hour limit, a pipe that is 3 days behind catches up in 12 smaller pulls instead of one large query. If a pull fails, only that pull is retried. Not allowed for "snapshot" replication mode.',
        examples: [86400],
      }),
    ),
    syncCron: Type.Optional(
      Type.String({
        description:
          'Standard 5-field cron expression (or a descriptor such as "@hourly") that schedules CDC syncs, e.g. "0 * * * *" to sync every hour sharp. Evaluated in UTC unless prefixed with "CRON_TZ=<zone>". Must not fire more than once a minute. Syncs run on this schedule instead of every syncIntervalSeconds, so the two cannot both be set. Not allowed for "snapshot" replication mode.',
        examples: ['0 * * * *'],
      }),
    ),
    allowNullableColumns: Type.Optional(
      Type.Boolean({ description: 'Allow nullable columns in the destination table.' }),
    ),
    initialLoadParallelism: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 64,
        description: 'Number of parallel workers during initial load.',
      }),
    ),
    snapshotNumRowsPerPartition: Type.Optional(
      Type.Number({ description: 'Number of rows to snapshot per partition.' }),
    ),
    snapshotNumberOfParallelTables: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 64,
        description: 'Number of parallel tables to snapshot.',
      }),
    ),
  },
  { ref: 'ClickPipeBigQueryPipeSettings' },
)

export type ClickPipeBigQueryPipeSettings = Static<typeof ClickPipeBigQueryPipeSettingsSchema>

export const ClickPipeBigQueryPipeTableMappingSchema = Type.Object(
  {
    sourceDatasetName: Type.String({ description: 'Source BigQuery dataset name.' }),
    sourceTable: Type.String({ description: 'Source table name.' }),
    targetTable: Type.String({ description: 'Target ClickHouse table name.' }),
    excludedColumns: Type.Optional(
      Type.Array(Type.String(), { description: 'Columns to exclude from the target table.' }),
    ),
    useCustomSortingKey: Type.Optional(
      Type.Boolean({ description: 'Whether to use a custom sorting key for the target table.' }),
    ),
    sortingKeys: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Ordered list of columns to use as sorting key for the target table.',
      }),
    ),
    tableEngine: Type.Optional(
      Type.Union(
        [Type.Literal('MergeTree'), Type.Literal('ReplacingMergeTree'), Type.Literal('Null')],
        { description: 'Table engine to use for the target table.' },
      ),
    ),
    queryCdcWatermarkColumn: Type.Optional(
      Type.String({
        description:
          'Source column of type TIMESTAMP used as the CDC watermark. Required for every table when replicationMethod is "query_based"; not allowed otherwise.',
      }),
    ),
    eventsFunction: Type.Optional(
      Type.String({
        description:
          'BigQuery table function used to read changes: "appends" (newly appended rows) or "changes" (all row changes). Required for every table when replicationMethod is "events_based"; not allowed otherwise.',
        examples: ['appends'],
      }),
    ),
  },
  { ref: 'ClickPipeBigQueryPipeTableMapping' },
)

export type ClickPipeBigQueryPipeTableMapping = Static<
  typeof ClickPipeBigQueryPipeTableMappingSchema
>

export const ClickPipeBigQueryServiceAccountSourceSchema = Type.Object(
  {
    snapshotStagingPath: Type.String({
      description:
        'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    }),
    settings: ClickPipeBigQueryPipeSettingsSchema,
    tableMappings: Type.Array(ClickPipeBigQueryPipeTableMappingSchema, {
      description: 'Table mappings for BigQuery pipe.',
    }),
    authentication: Type.Literal('SERVICE_ACCOUNT', {
      description: 'Authenticated with a Google Cloud service account JSON key.',
    }),
    projectId: Type.Optional(
      Type.String({
        description: 'GCP project ID that owns the BigQuery resources.',
        examples: ['my-gcp-project'],
      }),
    ),
  },
  { ref: 'ClickPipeBigQueryServiceAccountSource' },
)

export type ClickPipeBigQueryServiceAccountSource = Static<
  typeof ClickPipeBigQueryServiceAccountSourceSchema
>

export const ClickPipeBigQueryWorkloadIdentitySourceSchema = Type.Object(
  {
    snapshotStagingPath: Type.String({
      description:
        'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    }),
    settings: ClickPipeBigQueryPipeSettingsSchema,
    tableMappings: Type.Array(ClickPipeBigQueryPipeTableMappingSchema, {
      description: 'Table mappings for BigQuery pipe.',
    }),
    authentication: Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY', {
      description:
        'Authenticated with the ClickPipes service tenant identity. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
    }),
    projectId: Type.Optional(
      Type.String({
        description:
          'GCP project ID that owns the BigQuery resources. Older pipes created outside OpenAPI may omit this field.',
        examples: ['my-gcp-project'],
      }),
    ),
  },
  { ref: 'ClickPipeBigQueryWorkloadIdentitySource' },
)

export type ClickPipeBigQueryWorkloadIdentitySource = Static<
  typeof ClickPipeBigQueryWorkloadIdentitySourceSchema
>

export const ClickPipeBigQuerySourceSchema = Type.Union(
  [ClickPipeBigQueryServiceAccountSourceSchema, ClickPipeBigQueryWorkloadIdentitySourceSchema],
  { ref: 'ClickPipeBigQuerySource' },
)

export type ClickPipeBigQuerySource = Static<typeof ClickPipeBigQuerySourceSchema>

export const ClickPipePostBigQueryServiceAccountSourceSchema = Type.Object(
  {
    snapshotStagingPath: Type.String({
      description:
        'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    }),
    settings: ClickPipeBigQueryPipeSettingsSchema,
    tableMappings: Type.Array(ClickPipeBigQueryPipeTableMappingSchema, {
      description: 'Table mappings for BigQuery pipe.',
    }),
    authentication: Type.Optional(
      Type.Literal('SERVICE_ACCOUNT', {
        description:
          'Authenticate with a Google Cloud service account JSON key. Defaults to SERVICE_ACCOUNT when omitted.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description: 'GCP project ID that owns the BigQuery resources.',
        examples: ['my-gcp-project'],
      }),
    ),
    credentials: ServiceAccountSchema,
  },
  { ref: 'ClickPipePostBigQueryServiceAccountSource', additionalProperties: false },
)

export type ClickPipePostBigQueryServiceAccountSource = Static<
  typeof ClickPipePostBigQueryServiceAccountSourceSchema
>

export const ClickPipePostBigQueryWorkloadIdentitySourceSchema = Type.Object(
  {
    snapshotStagingPath: Type.String({
      description:
        'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    }),
    settings: ClickPipeBigQueryPipeSettingsSchema,
    tableMappings: Type.Array(ClickPipeBigQueryPipeTableMappingSchema, {
      description: 'Table mappings for BigQuery pipe.',
    }),
    authentication: Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY', {
      description:
        'Authenticate with the ClickPipes service tenant identity. Customer credentials must not be provided. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
      examples: ['SERVICE_ACCOUNT_WORKLOAD_IDENTITY'],
    }),
    projectId: Type.String({
      description: 'GCP project ID that owns the BigQuery resources.',
      examples: ['my-gcp-project'],
    }),
  },
  { ref: 'ClickPipePostBigQueryWorkloadIdentitySource', additionalProperties: false },
)

export type ClickPipePostBigQueryWorkloadIdentitySource = Static<
  typeof ClickPipePostBigQueryWorkloadIdentitySourceSchema
>

export const ClickPipeMutateBigQuerySourceSchema = Type.Union(
  [
    ClickPipePostBigQueryServiceAccountSourceSchema,
    ClickPipePostBigQueryWorkloadIdentitySourceSchema,
  ],
  { ref: 'ClickPipeMutateBigQuerySource' },
)

export type ClickPipeMutateBigQuerySource = Static<typeof ClickPipeMutateBigQuerySourceSchema>

export const ClickPipeMongoDBPipeSettingsSchema = Type.Object(
  {
    syncIntervalSeconds: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Interval in seconds to sync data from MongoDB during CDC replication.',
        examples: [60],
      }),
    ),
    pullBatchSize: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Number of rows to pull in each batch during CDC replication.',
        examples: [100000],
      }),
    ),
    replicationMode: Type.Union(
      [Type.Literal('cdc'), Type.Literal('snapshot'), Type.Literal('cdc_only')],
      {
        description:
          'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
        examples: ['cdc'],
      },
    ),
    initialLoadParallelism: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 64,
        description:
          'Number of parallel workers to use per collection in the initial snapshot phase.',
        examples: [4],
      }),
    ),
    snapshotNumRowsPerPartition: Type.Optional(
      Type.Integer({
        minimum: 1000,
        description: 'Number of rows per partition during the snapshot phase.',
        examples: [100000],
      }),
    ),
    snapshotNumberOfParallelTables: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 64,
        description: 'Number of collections to snapshot in parallel during the initial load phase.',
        examples: [1],
      }),
    ),
    deleteOnMerge: Type.Optional(
      Type.Boolean({
        description:
          'Enable hard delete behavior in ReplacingMergeTree for MongoDB DELETE operations.',
        examples: [false],
      }),
    ),
    useJsonNativeFormat: Type.Optional(
      Type.Boolean({
        description:
          'Store JSON values in native ClickHouse JSON format. When disabled, JSON data is stored as String.',
        examples: [true],
      }),
    ),
  },
  { ref: 'ClickPipeMongoDBPipeSettings' },
)

export type ClickPipeMongoDBPipeSettings = Static<typeof ClickPipeMongoDBPipeSettingsSchema>

export const ClickPipePatchMongoDBPipeSettingsSchema = Type.Object(
  {
    syncIntervalSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Interval in seconds to sync data from MongoDB during CDC replication.',
          examples: [60],
        }),
        Type.Null(),
      ]),
    ),
    pullBatchSize: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Number of rows to pull in each batch during CDC replication.',
          examples: [100000],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipePatchMongoDBPipeSettings' },
)

export type ClickPipePatchMongoDBPipeSettings = Static<
  typeof ClickPipePatchMongoDBPipeSettingsSchema
>

export const ClickPipeMongoDBPipeColumnSchema = Type.Object(
  {
    name: Type.String({ description: 'Top-level document field name.', examples: ['amount'] }),
    type: Type.String({
      description:
        'ClickHouse type the field is replicated as. Must be a valid ClickHouse column type supported by structured ingestion.',
      examples: ['Float64'],
    }),
  },
  { ref: 'ClickPipeMongoDBPipeColumn' },
)

export type ClickPipeMongoDBPipeColumn = Static<typeof ClickPipeMongoDBPipeColumnSchema>

export const ClickPipeMongoDBStructuredIngestionSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description:
        'Replicate the collection into typed ClickHouse columns instead of a single JSON document column.',
      examples: [true],
    }),
    dropUnexpectedValues: Type.Optional(
      Type.Boolean({
        description:
          "When true, values that don't fit their column are reported with only the field name and reason, without the value.",
        examples: [false],
        default: false,
      }),
    ),
    columns: Type.Optional(
      Type.Array(ClickPipeMongoDBPipeColumnSchema, {
        description:
          'Typed columns of the collection, taken as provided. When omitted, the columns are inferred from a sample of the collection documents. The _id document is always replicated and uses String type.',
      }),
    ),
    excludedColumns: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Names of columns, provided or inferred, to leave out of replication. Names that match no column are ignored. Column names must be unique within this list.',
        examples: [['internal_notes']],
      }),
    ),
    sortingKeys: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. When omitted, the sorting key is the _id document key.',
        examples: [['_id', 'created_at']],
      }),
    ),
    partitionByExpr: Type.Optional(
      Type.String({
        description:
          'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
        examples: ['toYYYYMM(created_at)'],
      }),
    ),
  },
  { ref: 'ClickPipeMongoDBStructuredIngestion' },
)

export type ClickPipeMongoDBStructuredIngestion = Static<
  typeof ClickPipeMongoDBStructuredIngestionSchema
>

export const ClickPipeMongoDBTableConfigSchema = Type.Object(
  {
    persistDeletedDocuments: Type.Optional(
      Type.Boolean({
        description:
          'Persist the full document as it was right before it was deleted, instead of only its _id. Requires changeStreamPreAndPostImages to be enabled on the source collection.',
        examples: [false],
        default: false,
      }),
    ),
  },
  { ref: 'ClickPipeMongoDBTableConfig' },
)

export type ClickPipeMongoDBTableConfig = Static<typeof ClickPipeMongoDBTableConfigSchema>

export const ClickPipeMongoDBPipeTableMappingSchema = Type.Object(
  {
    sourceDatabaseName: Type.String({
      description: 'MongoDB source database name.',
      examples: ['mydb'],
    }),
    sourceCollection: Type.String({
      description: 'MongoDB source collection name.',
      examples: ['users'],
    }),
    targetTable: Type.String({
      description:
        'ClickHouse target table name. The table will be created automatically if it does not exist.',
      examples: ['mydb_users'],
    }),
    tableEngine: Type.Optional(
      Type.Union(
        [Type.Literal('MergeTree'), Type.Literal('ReplacingMergeTree'), Type.Literal('Null')],
        {
          description:
            'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
          examples: ['ReplacingMergeTree'],
        },
      ),
    ),
    structuredIngestion: Type.Optional(ClickPipeMongoDBStructuredIngestionSchema),
    mongoConfig: Type.Optional(ClickPipeMongoDBTableConfigSchema),
  },
  { ref: 'ClickPipeMongoDBPipeTableMapping' },
)

export type ClickPipeMongoDBPipeTableMapping = Static<typeof ClickPipeMongoDBPipeTableMappingSchema>

export const ClickPipePatchMongoDBPipeRemoveTableMappingSchema = Type.Object(
  {
    sourceDatabaseName: Type.Union([
      Type.String({ description: 'MongoDB source database name.', examples: ['mydb'] }),
      Type.Null(),
    ]),
    sourceCollection: Type.Union([
      Type.String({ description: 'MongoDB source collection name.', examples: ['users'] }),
      Type.Null(),
    ]),
    targetTable: Type.Union([
      Type.String({
        description:
          'ClickHouse target table name. The table will be created automatically if it does not exist.',
        examples: ['mydb_users'],
      }),
      Type.Null(),
    ]),
    tableEngine: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('MergeTree'), Type.Literal('ReplacingMergeTree'), Type.Literal('Null')],
          {
            description:
              'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
            examples: ['ReplacingMergeTree'],
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipePatchMongoDBPipeRemoveTableMapping' },
)

export type ClickPipePatchMongoDBPipeRemoveTableMapping = Static<
  typeof ClickPipePatchMongoDBPipeRemoveTableMappingSchema
>

export const ClickPipeMongoDBSourceSchema = Type.Object(
  {
    uri: Type.String({
      description:
        'MongoDB connection URI. Supports both standard URIs (mongodb://...) and SRV URIs (mongodb+srv://...). Embedded credentials are redacted from API responses, so the returned value can differ from what was submitted.',
      examples: ['mongodb+srv://cluster0.example.mongodb.net/mydb'],
    }),
    readPreference: Type.Union(
      [
        Type.Literal('primary'),
        Type.Literal('primaryPreferred'),
        Type.Literal('secondary'),
        Type.Literal('secondaryPreferred'),
        Type.Literal('nearest'),
      ],
      {
        description: 'MongoDB read preference for replica set reads.',
        examples: ['secondaryPreferred'],
      },
    ),
    tlsHost: Type.Optional(
      Type.String({
        description: 'TLS/SSL host for secure connections.',
        examples: ['cluster0.example.mongodb.net'],
      }),
    ),
    disableTls: Type.Optional(
      Type.Boolean({
        description: 'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
        examples: [false],
      }),
    ),
    skipCertVerification: Type.Optional(
      Type.Boolean({
        description:
          'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
        examples: [false],
      }),
    ),
    caCertificate: Type.Optional(
      Type.String({
        description: 'PEM encoded CA certificate to validate the MongoDB server certificate.',
        examples: ['-----BEGIN CERTIFICATE-----\n...'],
      }),
    ),
    settings: Type.Optional(ClickPipeMongoDBPipeSettingsSchema),
    tableMappings: Type.Optional(
      Type.Array(ClickPipeMongoDBPipeTableMappingSchema, {
        description:
          'List of collection mappings defining which MongoDB collections to replicate and how they map to ClickHouse tables.',
      }),
    ),
  },
  { ref: 'ClickPipeMongoDBSource' },
)

export type ClickPipeMongoDBSource = Static<typeof ClickPipeMongoDBSourceSchema>

export const ClickPipeMutateMongoDBSourceSchema = Type.Object(
  {
    credentials: Type.Optional(PLAINSchema),
    uri: Type.String({
      description:
        'MongoDB connection URI. Supports both standard URIs (mongodb://...) and SRV URIs (mongodb+srv://...). Embedded credentials are redacted from API responses, so the returned value can differ from what was submitted.',
      examples: ['mongodb+srv://cluster0.example.mongodb.net/mydb'],
    }),
    readPreference: Type.Union(
      [
        Type.Literal('primary'),
        Type.Literal('primaryPreferred'),
        Type.Literal('secondary'),
        Type.Literal('secondaryPreferred'),
        Type.Literal('nearest'),
      ],
      {
        description: 'MongoDB read preference for replica set reads.',
        examples: ['secondaryPreferred'],
      },
    ),
    tlsHost: Type.Optional(
      Type.String({
        description: 'TLS/SSL host for secure connections.',
        examples: ['cluster0.example.mongodb.net'],
      }),
    ),
    disableTls: Type.Optional(
      Type.Boolean({
        description: 'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
        examples: [false],
        default: false,
      }),
    ),
    skipCertVerification: Type.Optional(
      Type.Boolean({
        description:
          'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
        examples: [false],
      }),
    ),
    caCertificate: Type.Optional(
      Type.String({
        description: 'PEM encoded CA certificate to validate the MongoDB server certificate.',
        examples: ['-----BEGIN CERTIFICATE-----\n...'],
      }),
    ),
    settings: ClickPipeMongoDBPipeSettingsSchema,
    tableMappings: Type.Array(ClickPipeMongoDBPipeTableMappingSchema, {
      description:
        'List of collection mappings defining which MongoDB collections to replicate and how they map to ClickHouse tables.',
    }),
  },
  { ref: 'ClickPipeMutateMongoDBSource' },
)

export type ClickPipeMutateMongoDBSource = Static<typeof ClickPipeMutateMongoDBSourceSchema>

export const ClickPipePatchMongoDBSourceSchema = Type.Object(
  {
    credentials: Type.Optional(PLAINSchema),
    uri: Type.Union([
      Type.String({
        description:
          'MongoDB connection URI (mongodb:// or mongodb+srv://). Credentials are redacted in responses; a masked value is never saved as a credential, so a real credential equal to [REDACTED] cannot be set. To change the connection, send the full URI with real credentials; omit this field or resend the redacted value to leave it unchanged.',
        examples: ['mongodb+srv://cluster0.example.mongodb.net/mydb'],
      }),
      Type.Null(),
    ]),
    readPreference: Type.Union([
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('primaryPreferred'),
          Type.Literal('secondary'),
          Type.Literal('secondaryPreferred'),
          Type.Literal('nearest'),
        ],
        {
          description: 'MongoDB read preference for replica set reads.',
          examples: ['secondaryPreferred'],
        },
      ),
      Type.Null(),
    ]),
    tlsHost: Type.Optional(
      Type.Union([
        Type.String({
          description: 'TLS/SSL host for secure connections.',
          examples: ['cluster0.example.mongodb.net'],
        }),
        Type.Null(),
      ]),
    ),
    disableTls: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    skipCertVerification: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    caCertificate: Type.Optional(
      Type.Union([
        Type.String({
          description: 'PEM encoded CA certificate to validate the MongoDB server certificate.',
          examples: ['-----BEGIN CERTIFICATE-----\n...'],
        }),
        Type.Null(),
      ]),
    ),
    settings: Type.Optional(ClickPipePatchMongoDBPipeSettingsSchema),
    tableMappingsToAdd: Type.Optional(
      Type.Array(ClickPipeMongoDBPipeTableMappingSchema, {
        minItems: 0,
        description:
          'Collection mappings to add to the pipe. Can be an empty array if no collections are being added.',
      }),
    ),
    tableMappingsToRemove: Type.Optional(
      Type.Array(ClickPipePatchMongoDBPipeRemoveTableMappingSchema, {
        minItems: 0,
        description:
          'Collection mappings to remove from the pipe. Only sourceDatabaseName, sourceCollection, and targetTable are required for removal.',
      }),
    ),
  },
  { ref: 'ClickPipePatchMongoDBSource' },
)

export type ClickPipePatchMongoDBSource = Static<typeof ClickPipePatchMongoDBSourceSchema>

export const ClickPipePubSubSourceSchema = Type.Object(
  {
    format: Type.Union(
      [Type.Literal('JSONEachRow'), Type.Literal('Avro'), Type.Literal('Protobuf')],
      {
        description:
          'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
        examples: ['JSONEachRow'],
      },
    ),
    projectId: Type.String({
      description: 'GCP project ID that owns the Pub/Sub topic.',
      examples: ['my-gcp-project'],
    }),
    topic: Type.String({
      description: 'Pub/Sub topic name (not the fully-qualified path).',
      examples: ['my-topic'],
    }),
    authentication: Type.Union(
      [Type.Literal('SERVICE_ACCOUNT'), Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY')],
      {
        description:
          'Authentication method to use with GCP Pub/Sub. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
        examples: ['SERVICE_ACCOUNT'],
      },
    ),
    seekType: Type.Union(
      [Type.Literal('latest'), Type.Literal('earliest'), Type.Literal('timestamp')],
      {
        description:
          'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
        examples: ['earliest'],
      },
    ),
    seekTimestamp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
          examples: ['2026-04-10T12:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 256,
          description:
            'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
        }),
        Type.Null(),
      ]),
    ),
    enableOrdering: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
        }),
        Type.Null(),
      ]),
    ),
    ackDeadline: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 10,
          maximum: 600,
          description:
            'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipePubSubSource' },
)

export type ClickPipePubSubSource = Static<typeof ClickPipePubSubSourceSchema>

export const ClickPipePostPubSubServiceAccountSourceSchema = Type.Object(
  {
    format: Type.Union(
      [Type.Literal('JSONEachRow'), Type.Literal('Avro'), Type.Literal('Protobuf')],
      {
        description:
          'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
        examples: ['JSONEachRow'],
      },
    ),
    projectId: Type.String({
      description: 'GCP project ID that owns the Pub/Sub topic.',
      examples: ['my-gcp-project'],
    }),
    topic: Type.String({
      description: 'Pub/Sub topic name (not the fully-qualified path).',
      examples: ['my-topic'],
    }),
    authentication: Type.Literal('SERVICE_ACCOUNT', {
      description: 'Authenticate with a GCP service account JSON key.',
      examples: ['SERVICE_ACCOUNT'],
    }),
    seekType: Type.Union(
      [Type.Literal('latest'), Type.Literal('earliest'), Type.Literal('timestamp')],
      {
        description:
          'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
        examples: ['earliest'],
      },
    ),
    seekTimestamp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
          examples: ['2026-04-10T12:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 256,
          description:
            'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
        }),
        Type.Null(),
      ]),
    ),
    enableOrdering: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
        }),
        Type.Null(),
      ]),
    ),
    ackDeadline: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 10,
          maximum: 600,
          description:
            'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
        }),
        Type.Null(),
      ]),
    ),
    serviceAccountKey: ServiceAccountSchema,
  },
  { ref: 'ClickPipePostPubSubServiceAccountSource', additionalProperties: false },
)

export type ClickPipePostPubSubServiceAccountSource = Static<
  typeof ClickPipePostPubSubServiceAccountSourceSchema
>

export const ClickPipePostPubSubWorkloadIdentitySourceSchema = Type.Object(
  {
    format: Type.Union(
      [Type.Literal('JSONEachRow'), Type.Literal('Avro'), Type.Literal('Protobuf')],
      {
        description:
          'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
        examples: ['JSONEachRow'],
      },
    ),
    projectId: Type.String({
      description: 'GCP project ID that owns the Pub/Sub topic.',
      examples: ['my-gcp-project'],
    }),
    topic: Type.String({
      description: 'Pub/Sub topic name (not the fully-qualified path).',
      examples: ['my-topic'],
    }),
    authentication: Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY', {
      description:
        'SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
      examples: ['SERVICE_ACCOUNT_WORKLOAD_IDENTITY'],
    }),
    seekType: Type.Union(
      [Type.Literal('latest'), Type.Literal('earliest'), Type.Literal('timestamp')],
      {
        description:
          'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
        examples: ['earliest'],
      },
    ),
    seekTimestamp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
          examples: ['2026-04-10T12:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 256,
          description:
            'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
        }),
        Type.Null(),
      ]),
    ),
    enableOrdering: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
        }),
        Type.Null(),
      ]),
    ),
    ackDeadline: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 10,
          maximum: 600,
          description:
            'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipePostPubSubWorkloadIdentitySource', additionalProperties: false },
)

export type ClickPipePostPubSubWorkloadIdentitySource = Static<
  typeof ClickPipePostPubSubWorkloadIdentitySourceSchema
>

export const ClickPipePostPubSubSourceSchema = Type.Union(
  [ClickPipePostPubSubServiceAccountSourceSchema, ClickPipePostPubSubWorkloadIdentitySourceSchema],
  { ref: 'ClickPipePostPubSubSource' },
)

export type ClickPipePostPubSubSource = Static<typeof ClickPipePostPubSubSourceSchema>

export const ClickPipePatchPubSubSourceSchema = Type.Object(
  {
    authentication: Type.Union([
      Type.Union(
        [Type.Literal('SERVICE_ACCOUNT'), Type.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY')],
        {
          description:
            'Authentication method to use with GCP Pub/Sub. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
          examples: ['SERVICE_ACCOUNT'],
        },
      ),
      Type.Null(),
    ]),
    ackDeadline: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 10,
          maximum: 600,
          description:
            'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
        }),
        Type.Null(),
      ]),
    ),
    serviceAccountKey: Type.Optional(Type.Union([ServiceAccountSchema, Type.Null()])),
  },
  { ref: 'ClickPipePatchPubSubSource' },
)

export type ClickPipePatchPubSubSource = Static<typeof ClickPipePatchPubSubSourceSchema>

export const ClickPipesGcpWorkloadIdentityContextSchema = Type.Object(
  {
    supported: Type.Optional(
      Type.Boolean({
        description:
          'Whether the ClickPipes deployment supports GCP workload identity, which is in Beta. The principal field identifies the GCP service account used for source access.',
      }),
    ),
    ready: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether the service tenant identity is ready for workload identity authentication.',
        }),
        Type.Null(),
      ]),
    ),
    principal: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'GCP service account used by ClickPipes for workload identity authentication. Grant this service account access to customer source resources.',
          examples: ['ch-deadbeef@clickpipes-development.iam.gserviceaccount.com'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipesGcpWorkloadIdentityContext' },
)

export type ClickPipesGcpWorkloadIdentityContext = Static<
  typeof ClickPipesGcpWorkloadIdentityContextSchema
>

export const ClickPipesServiceContextSchema = Type.Object(
  { gcpWorkloadIdentity: Type.Optional(ClickPipesGcpWorkloadIdentityContextSchema) },
  { ref: 'ClickPipesServiceContext' },
)

export type ClickPipesServiceContext = Static<typeof ClickPipesServiceContextSchema>

export const ClickPipeScalingSchema = Type.Object(
  {
    replicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 40,
        description: 'Desired number of replicas. Only for scalable pipes.',
      }),
    ),
    concurrency: Type.Optional(
      Type.Integer({
        description:
          'Desired number of concurrency. Only for S3 pipes. If set to 0, concurrency is auto-scaled based on the cluster memory.',
        deprecated: true,
      }),
    ),
    replicaCpuMillicores: Type.Optional(
      Type.Integer({
        minimum: 125,
        maximum: 2000,
        description: 'CPU in millicores for each replica. Only for streaming pipes.',
      }),
    ),
    replicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 0.5,
        maximum: 8,
        description: 'Memory in GB for each replica. Only for streaming pipes.',
      }),
    ),
  },
  { ref: 'ClickPipeScaling' },
)

export type ClickPipeScaling = Static<typeof ClickPipeScalingSchema>

export const ClickPipeSourceSchema = Type.Object(
  {
    kafka: Type.Optional(Type.Union([ClickPipeKafkaSourceSchema, Type.Null()])),
    objectStorage: Type.Optional(Type.Union([ClickPipeObjectStorageSourceSchema, Type.Null()])),
    kinesis: Type.Optional(Type.Union([ClickPipeKinesisSourceSchema, Type.Null()])),
    pubsub: Type.Optional(Type.Union([ClickPipePubSubSourceSchema, Type.Null()])),
    postgres: Type.Optional(Type.Union([ClickPipePostgresSourceSchema, Type.Null()])),
    mysql: Type.Optional(Type.Union([ClickPipeMySQLSourceSchema, Type.Null()])),
    bigquery: Type.Optional(Type.Union([ClickPipeBigQuerySourceSchema, Type.Null()])),
    mongodb: Type.Optional(Type.Union([ClickPipeMongoDBSourceSchema, Type.Null()])),
  },
  { ref: 'ClickPipeSource' },
)

export type ClickPipeSource = Static<typeof ClickPipeSourceSchema>

export const ClickPipeDestinationColumnSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the column.' })),
    type: Type.Optional(Type.String({ description: 'Type of the column.' })),
  },
  { ref: 'ClickPipeDestinationColumn' },
)

export type ClickPipeDestinationColumn = Static<typeof ClickPipeDestinationColumnSchema>

export const ClickPipeDestinationTableEngineSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('MergeTree'),
          Type.Literal('ReplacingMergeTree'),
          Type.Literal('SummingMergeTree'),
          Type.Literal('Null'),
        ],
        { description: 'Engine type of the destination table.' },
      ),
    ),
    versionColumnId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Column name to use as version for ReplacingMergeTree engine.',
        }),
        Type.Null(),
      ]),
    ),
    columnIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Column names to sum for SummingMergeTree engine.',
      }),
    ),
  },
  { ref: 'ClickPipeDestinationTableEngine' },
)

export type ClickPipeDestinationTableEngine = Static<typeof ClickPipeDestinationTableEngineSchema>

export const ClickPipeDestinationTableDefinitionSchema = Type.Object(
  {
    engine: Type.Optional(ClickPipeDestinationTableEngineSchema),
    sortingKey: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Sorting key of the destination table. An entry that matches the name of a column declared in `columns` is used as that column. Any other entry is used as a SQL expression, for example a JSON sub-path such as `payload.workspace_id`. Entries must not contain commas, and every component must be non-Nullable.',
      }),
    ),
    partitionBy: Type.Optional(Type.String({ description: 'Partition key SQL expression.' })),
    primaryKey: Type.Optional(Type.String({ description: 'Primary key of SQL expression.' })),
    ttl: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'TTL SQL expression of the destination table.',
        examples: ['toDateTime(event_time) + INTERVAL 30 DAY'],
      }),
    ),
  },
  { ref: 'ClickPipeDestinationTableDefinition' },
)

export type ClickPipeDestinationTableDefinition = Static<
  typeof ClickPipeDestinationTableDefinitionSchema
>

export const ClickPipeDestinationSchema = Type.Object(
  {
    database: Type.Optional(Type.String({ description: 'Destination database.' })),
    table: Type.Optional(
      Type.String({
        description:
          'Destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
      }),
    ),
    managedTable: Type.Optional(
      Type.Boolean({
        description:
          'Is the table managed by ClickPipes? Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
      }),
    ),
    tableDefinition: Type.Optional(ClickPipeDestinationTableDefinitionSchema),
    columns: Type.Optional(
      Type.Array(ClickPipeDestinationColumnSchema, {
        description:
          'Columns of the destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
      }),
    ),
  },
  { ref: 'ClickPipeDestination' },
)

export type ClickPipeDestination = Static<typeof ClickPipeDestinationSchema>

export const ClickPipeFieldMappingSchema = Type.Object(
  {
    sourceField: Type.Optional(Type.String({ description: 'Source field name.' })),
    destinationField: Type.Optional(Type.String({ description: 'Destination field name.' })),
  },
  { ref: 'ClickPipeFieldMapping' },
)

export type ClickPipeFieldMapping = Static<typeof ClickPipeFieldMappingSchema>

export const ClickPipeSettingsSchema = Type.Object(
  {
    streaming_max_insert_wait_ms: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 500,
          maximum: 60000,
          description:
            'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
          examples: [5000],
        }),
        Type.Null(),
      ]),
    ),
    object_storage_concurrency: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 35,
          description: 'Object storage concurrency. Number of concurrent file processing threads',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    object_storage_polling_interval_ms: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 100,
          maximum: 3600000,
          description:
            'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
          examples: [30000],
        }),
        Type.Null(),
      ]),
    ),
    object_storage_max_insert_bytes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 524288000,
          maximum: 10737418240,
          description: 'Max insert bytes. Number of bytes to process in a single insert batch',
          examples: [10737418240],
        }),
        Type.Null(),
      ]),
    ),
    object_storage_max_file_count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 10000,
          description:
            'Max file count. Maximum number of files to process in a single insert batch',
          examples: [100],
        }),
        Type.Null(),
      ]),
    ),
    object_storage_max_file_size: Type.Optional(
      Type.Integer({
        minimum: 1048576,
        maximum: 536870912000,
        description:
          'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
        examples: [10737418240],
      }),
    ),
    clickhouse_max_threads: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 64,
          description: 'Max threads. Maximum number of concurrent threads for file processing',
          examples: [8],
        }),
        Type.Null(),
      ]),
    ),
    clickhouse_max_insert_threads: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 16,
          description: 'Max insert threads. Maximum number of concurrent insert threads',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    clickhouse_min_insert_block_size_bytes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 10737418240,
          description:
            'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
          examples: [1073741824],
        }),
        Type.Null(),
      ]),
    ),
    clickhouse_max_download_threads: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32,
          description: 'Max download threads. Maximum number of concurrent download threads',
          examples: [4],
        }),
        Type.Null(),
      ]),
    ),
    clickhouse_parallel_distributed_insert_select: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 2,
          description:
            'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    kafka_read_committed: Type.Optional(
      Type.Boolean({
        description: 'Kafka Read Committed. Whether Kafka consumers read only committed messages',
        examples: [false],
      }),
    ),
    object_storage_use_cluster_function: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    clickhouse_parallel_view_processing: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipeSettings' },
)

export type ClickPipeSettings = Static<typeof ClickPipeSettingsSchema>

export const ClickPipeSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique ClickPipe ID.' })),
    serviceId: Type.Optional(
      Type.String({ format: 'uuid', description: 'ID of the service this ClickPipe belongs to.' }),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'Name of the ClickPipe.',
        examples: ['my_postgres_pipe'],
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('Unknown'),
          Type.Literal('Provisioning'),
          Type.Literal('Running'),
          Type.Literal('Degraded'),
          Type.Literal('Stopping'),
          Type.Literal('Stopped'),
          Type.Literal('Failed'),
          Type.Literal('Completed'),
          Type.Literal('InternalError'),
          Type.Literal('Setup'),
          Type.Literal('Snapshot'),
          Type.Literal('Paused'),
          Type.Literal('Pausing'),
          Type.Literal('Modifying'),
          Type.Literal('Resync'),
        ],
        {
          description:
            'Current lifecycle state of the ClickPipe. For database pipes: "Provisioning" (initial setup), "Setup" (configuring replication), "Snapshot" (initial data load), "Running" (actively replicating), "Pausing" (transitioning to paused state), "Paused" (temporarily paused), "Modifying" (applying configuration updates), "Resync" (swapping resync tables with original tables), "Failed" (error occurred), "Unknown". For streaming/object storage pipes (Kafka, Kinesis, S3): "Unknown" (initial state), "Provisioning" (setting up resources), "Running" (actively ingesting data), "Stopping" (transitioning to stopped state), "Stopped" (manually stopped, can be restarted), "Completed" (batch ingestion finished for object storage), "Failed" (error occurred, pipe stopped), "InternalError" (internal system error).',
          examples: ['Running'],
        },
      ),
    ),
    scaling: Type.Optional(ClickPipeScalingSchema),
    source: Type.Optional(ClickPipeSourceSchema),
    destination: Type.Optional(ClickPipeDestinationSchema),
    fieldMappings: Type.Optional(
      Type.Array(ClickPipeFieldMappingSchema, {
        description:
          'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
      }),
    ),
    settings: Type.Optional(ClickPipeSettingsSchema),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Creation timestamp of the ClickPipe in ISO 8601 format.',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Last update timestamp of the ClickPipe in ISO 8601 format.',
      }),
    ),
  },
  { ref: 'ClickPipe' },
)

export type ClickPipe = Static<typeof ClickPipeSchema>

export const ClickPipePostSourceSchema = Type.Object(
  {
    kafka: Type.Optional(ClickPipePostKafkaSourceSchema),
    objectStorage: Type.Optional(ClickPipePostObjectStorageSourceSchema),
    kinesis: Type.Optional(ClickPipePostKinesisSourceSchema),
    pubsub: Type.Optional(ClickPipePostPubSubSourceSchema),
    postgres: Type.Optional(ClickPipeMutatePostgresSourceSchema),
    mysql: Type.Optional(ClickPipeMutateMySQLSourceSchema),
    bigquery: Type.Optional(ClickPipeMutateBigQuerySourceSchema),
    mongodb: Type.Optional(ClickPipeMutateMongoDBSourceSchema),
    validateSamples: Type.Optional(
      Type.Boolean({
        description:
          'Validate data samples received from data source. It will validate the connection and data availability and correctness. If not enabled, only connection will be validated. This has no effect on Postgres or MySQL pipes, they always only validate the connection and table definitions. This is experimental and can be removed in the future.',
      }),
    ),
  },
  { ref: 'ClickPipePostSource' },
)

export type ClickPipePostSource = Static<typeof ClickPipePostSourceSchema>

export const ClickPipePatchSourceSchema = Type.Object(
  {
    kafka: Type.Optional(ClickPipePatchKafkaSourceSchema),
    objectStorage: Type.Optional(ClickPipePatchObjectStorageSourceSchema),
    kinesis: Type.Optional(ClickPipePatchKinesisSourceSchema),
    pubsub: Type.Optional(ClickPipePatchPubSubSourceSchema),
    postgres: Type.Optional(ClickPipePatchPostgresSourceSchema),
    mysql: Type.Optional(ClickPipePatchMySQLSourceSchema),
    mongodb: Type.Optional(ClickPipePatchMongoDBSourceSchema),
    validateSamples: Type.Optional(
      Type.Boolean({
        description:
          'Validate data samples received from data source. It will validate the connection and data availability and correctness. If not enabled, only connection will be validated. This has no effect on Postgres or MySQL pipes, they always only validate the connection and table definitions. This is experimental and can be removed in the future.',
      }),
    ),
  },
  { ref: 'ClickPipePatchSource' },
)

export type ClickPipePatchSource = Static<typeof ClickPipePatchSourceSchema>

export const ClickPipeMutateDestinationSchema = Type.Object(
  {
    database: Type.String({ description: 'Destination database.' }),
    table: Type.Optional(
      Type.String({
        description:
          'Destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
      }),
    ),
    managedTable: Type.Optional(
      Type.Boolean({
        description:
          'Is the table managed by ClickPipes? Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
      }),
    ),
    tableDefinition: Type.Optional(ClickPipeDestinationTableDefinitionSchema),
    columns: Type.Optional(
      Type.Array(ClickPipeDestinationColumnSchema, {
        description:
          'Columns of the destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
      }),
    ),
    roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Roles to grant to the ClickHouse user that ClickPipe creates. If omitted, the user is granted the default role (`default_role`). Add your custom roles here if required. The role names `clickpipes` and `clickpipes_system` are reserved for internal use and cannot be assigned.',
      }),
    ),
  },
  { ref: 'ClickPipeMutateDestination' },
)

export type ClickPipeMutateDestination = Static<typeof ClickPipeMutateDestinationSchema>

export const ClickPipeSettingsPutRequestSchema = Type.Object(
  {
    streaming_max_insert_wait_ms: Type.Optional(
      Type.Integer({
        minimum: 500,
        maximum: 60000,
        description:
          'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
        examples: [5000],
      }),
    ),
    object_storage_concurrency: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 35,
        description: 'Object storage concurrency. Number of concurrent file processing threads',
        examples: [1],
      }),
    ),
    object_storage_polling_interval_ms: Type.Optional(
      Type.Integer({
        minimum: 100,
        maximum: 3600000,
        description:
          'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
        examples: [30000],
      }),
    ),
    object_storage_max_insert_bytes: Type.Optional(
      Type.Integer({
        minimum: 524288000,
        maximum: 10737418240,
        description: 'Max insert bytes. Number of bytes to process in a single insert batch',
        examples: [10737418240],
      }),
    ),
    object_storage_max_file_count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'Max file count. Maximum number of files to process in a single insert batch',
        examples: [100],
      }),
    ),
    object_storage_max_file_size: Type.Optional(
      Type.Integer({
        minimum: 1048576,
        maximum: 536870912000,
        description:
          'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
        examples: [10737418240],
      }),
    ),
    clickhouse_max_threads: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 64,
        description: 'Max threads. Maximum number of concurrent threads for file processing',
        examples: [8],
      }),
    ),
    clickhouse_max_insert_threads: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 16,
        description: 'Max insert threads. Maximum number of concurrent insert threads',
        examples: [1],
      }),
    ),
    clickhouse_min_insert_block_size_bytes: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10737418240,
        description:
          'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
        examples: [1073741824],
      }),
    ),
    clickhouse_max_download_threads: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 32,
        description: 'Max download threads. Maximum number of concurrent download threads',
        examples: [4],
      }),
    ),
    clickhouse_parallel_distributed_insert_select: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2,
        description:
          'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
        examples: [2],
      }),
    ),
    kafka_read_committed: Type.Optional(
      Type.Boolean({
        description: 'Kafka Read Committed. Whether Kafka consumers read only committed messages',
        examples: [false],
      }),
    ),
    object_storage_use_cluster_function: Type.Optional(
      Type.Boolean({
        description:
          'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
        examples: [true],
      }),
    ),
    clickhouse_parallel_view_processing: Type.Optional(
      Type.Boolean({
        description:
          'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
        examples: [false],
      }),
    ),
  },
  { ref: 'ClickPipeSettingsPutRequest' },
)

export type ClickPipeSettingsPutRequest = Static<typeof ClickPipeSettingsPutRequestSchema>

export const ClickPipePatchDestinationSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(ClickPipeDestinationColumnSchema, {
        description:
          'Columns of the destination table. This will not update the table schema, only the ClickPipe configuration.',
      }),
    ),
  },
  { ref: 'ClickPipePatchDestination' },
)

export type ClickPipePatchDestination = Static<typeof ClickPipePatchDestinationSchema>

export const ClickPipesCdcScalingSchema = Type.Object(
  {
    replicaCpuMillicores: Type.Optional(
      Type.Integer({
        minimum: 1000,
        maximum: 32000,
        multipleOf: 1000,
        description: 'CPU in millicores for DB ClickPipes.',
        examples: [2000],
      }),
    ),
    replicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 4,
        maximum: 128,
        multipleOf: 4,
        description: 'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
        examples: [8],
      }),
    ),
  },
  { ref: 'ClickPipesCdcScaling' },
)

export type ClickPipesCdcScaling = Static<typeof ClickPipesCdcScalingSchema>

export const ClickPipeSchemaDiscoverySourceSchema = Type.Object(
  {
    kafka: Type.Optional(ClickPipePostKafkaSourceSchema),
    kinesis: Type.Optional(ClickPipePostKinesisSourceSchema),
    pubsub: Type.Optional(ClickPipePostPubSubSourceSchema),
    objectStorage: Type.Optional(ClickPipePostObjectStorageSourceSchema),
  },
  { ref: 'ClickPipeSchemaDiscoverySource' },
)

export type ClickPipeSchemaDiscoverySource = Static<typeof ClickPipeSchemaDiscoverySourceSchema>

export const ClickPipeSchemaDiscoveryFieldSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the inferred field.', examples: ['user_id'] }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'Inferred ClickHouse data type of the field.',
        examples: ['Int64'],
      }),
    ),
    optional: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the field is optional (nullable) in the source.' }),
        Type.Null(),
      ]),
    ),
    isVirtual: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether the field is metadata added by ClickPipes (for example `_topic` or `_path`) rather than part of the source data.',
        }),
        Type.Null(),
      ]),
    ),
    isVirtualDisabledDefault: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether this metadata field is left unselected by default when building destination columns.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickPipeSchemaDiscoveryField' },
)

export type ClickPipeSchemaDiscoveryField = Static<typeof ClickPipeSchemaDiscoveryFieldSchema>

export const ClickPipeSchemaDiscoveryMetaSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'ClickPipeSchemaDiscoveryMeta',
  description: 'Source-specific schema discovery metadata.',
})

export type ClickPipeSchemaDiscoveryMeta = Static<typeof ClickPipeSchemaDiscoveryMetaSchema>

export const ClickPipeSchemaDiscoveryResponseSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(ClickPipeSchemaDiscoveryFieldSchema, {
        description: 'Inferred schema fields with their ClickHouse data types.',
      }),
    ),
    meta: Type.Optional(Type.Union([ClickPipeSchemaDiscoveryMetaSchema, Type.Null()])),
  },
  { ref: 'ClickPipeSchemaDiscoveryResponse' },
)

export type ClickPipeSchemaDiscoveryResponse = Static<typeof ClickPipeSchemaDiscoveryResponseSchema>

export const ActivitySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique activity ID.' })),
    createdAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp of the activity. ISO-8601.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          "Type of the activity. One of 'create_organization', 'delete_organization', 'organization_update_name', 'transfer_service_in', 'transfer_service_out', 'save_payment_method', 'marketplace_subscription', 'migrate_marketplace_billing_details_in', 'migrate_marketplace_billing_details_out', 'organization_update_tier', 'organization_invite_create', 'organization_invite_delete', 'organization_member_join', 'organization_member_add', 'organization_member_leave', 'organization_member_delete', 'organization_member_update_role', 'organization_member_update_roles', 'organization_member_update_mfa_method', 'organization_saml_connection_create', 'organization_saml_connection_update', 'user_login', 'user_login_failed', 'user_logout', 'key_create', 'key_delete', 'openapi_key_update', 'service_create', 'service_start', 'service_stop', 'service_awaken', 'service_idle', 'service_running', 'service_partially_running', 'service_delete', 'service_update_name', 'service_update_ip_access_list', 'service_update_autoscaling_memory', 'service_update_autoscaling_idling', 'service_update_password', 'service_update_autoscaling_replicas', 'service_update_max_allowable_replicas', 'service_update_backup_configuration', 'service_restore_backup', 'service_update_release_channel', 'service_update_gpt_usage_consent', 'service_update_private_endpoints', 'service_import_to_organization', 'service_export_from_organization', 'service_maintenance_start', 'service_maintenance_end', 'service_update_core_dump', 'service_update_deletion_protection', 'service_update_autoscaling_schedule', 'service_update_query_endpoints', 'service_update_direct_connection', 'service_update_sql_console_jwt_auth', 'service_update_snapshot_configuration', 'service_update_collector_ip_access_list', 'service_update_mysql_interface', 'service_update_upgrade_window', 'service_delete_upgrade_window', 'service_trigger_failover', 'service_trigger_recovery', 'service_mcp_enabled', 'service_mcp_disabled', 'service_upgrade', 'service_scaled_down_for_tier_change', 'service_encryption_key_check_failed', 'service_encryption_key_rotation_failed', 'service_encryption_key_rotated', 'service_stop_encryption_key_inaccessible', 'service_restart_encryption_key_rotation', 'backup_delete', 'backup_bucket_create', 'backup_bucket_update', 'backup_bucket_delete', 'backup_bucket_archive', 'warehouse_update_name', 'warehouse_update_release_channel', 'role_create', 'role_update', 'role_delete', 'role_resources_delete', 'organization_member_remove_roles', 'scim_user_profile_update', 'scim_group_create', 'scim_group_update', 'scim_group_delete', 'organization_saml_connection_delete', 'organization_update_saml_query_ownership_migration', 'organization_approved_domain_verify', 'organization_approved_domain_update', 'organization_approved_domain_delete', 'organization_approved_domain_auto_join', 'organization_approved_domain_auto_invite', 'datadog_integration_create', 'datadog_integration_delete', 'organization_update_spend_alert', 'organization_update_core_dumps', 'organization_update_ai_support', 'organization_update_ai_data_sharing', 'organization_update_private_endpoints', 'organization_update_pci_compliance', 'organization_update_hipaa_status', 'organization_security_contact_add', 'organization_security_contact_remove', 'organization_security_contact_replace', 'organization_update_public_preview', 'byoc_infrastructure_update_customer_authorized_access', 'transfer_credits_in', 'transfer_credits_out', 'promo_code_claim', 'schema_advisor_seed', 'schema_advisor_generate_plan', 'schema_advisor_approve_plan', 'schema_advisor_start_deployment', 'schema_advisor_start_benchmark', 'schema_advisor_run_benchmark', 'schema_advisor_start_promotion', 'schema_advisor_exchange_tables', 'schema_advisor_drop_sandbox', 'udf_create', 'udf_update', 'udf_delete', 'udf_version_create', 'udf_version_delete', 'udf_attach', 'udf_detach', 'udf_update_services', 'udf_redeploy', 'udf_rebuild', 'postgres_action'. New values may be added; treat unknown values as valid.",
        examples: ['service_create'],
      }),
    ),
    actorType: Type.Optional(
      Type.Union(
        [
          Type.Literal('user'),
          Type.Literal('support'),
          Type.Literal('system'),
          Type.Literal('api'),
        ],
        { description: "Type of the actor: 'user', 'support', 'system', 'api'." },
      ),
    ),
    actorId: Type.Optional(Type.String({ description: 'Unique actor ID.' })),
    actorDetails: Type.Optional(
      Type.String({ description: 'Additional information about the actor.' }),
    ),
    actorIpAddress: Type.Optional(
      Type.String({
        description: "IP address of the actor. Defined for 'user' and 'api' actor types.",
      }),
    ),
    organizationId: Type.Optional(
      Type.String({
        description: 'Scope of the activity: organization ID this activity is related to.',
      }),
    ),
    serviceId: Type.Optional(
      Type.String({
        description: 'Scope of the activity: service ID this activity is related to.',
      }),
    ),
    userAgent: Type.Optional(Type.String({ description: 'User agent of the actor' })),
    targetKeyId: Type.Optional(
      Type.String({
        description: "For 'openapi_key_update' activities: the ID of the API key that was updated.",
      }),
    ),
    keyUpdateType: Type.Optional(
      Type.Union(
        [
          Type.Literal('created'),
          Type.Literal('deleted'),
          Type.Literal('name-changed'),
          Type.Literal('role-changed'),
          Type.Literal('state-changed'),
          Type.Literal('date-changed'),
          Type.Literal('ip-access-list-changed'),
          Type.Literal('org-role-changed'),
          Type.Literal('default-service-role-changed'),
          Type.Literal('service-role-changed'),
          Type.Literal('roles-v2-changed'),
        ],
        {
          description:
            "For 'openapi_key_update' activities: the type of update that was performed.",
        },
      ),
    ),
    targetRoleIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'For role and actor-role activities: IDs of the affected roles.',
      }),
    ),
    targetRoleNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For role and actor-role activities: names of the affected roles, when recorded.',
      }),
    ),
    targetActorIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "For 'organization_member_update_roles' and 'organization_member_remove_roles' activities: IDs of the affected actors (e.g. 'user/<id>').",
      }),
    ),
    targetResourceIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "For 'role_resources_delete' activities: IDs of the deleted resources the roles referenced.",
      }),
    ),
    deletionProtectionBypassed: Type.Optional(
      Type.Boolean({
        description:
          "For 'service_delete' activities: true when a deletion protection override was recorded for the delete. Omitted when none was recorded.",
      }),
    ),
  },
  { ref: 'Activity' },
)

export type Activity = Static<typeof ActivitySchema>

export const AwsBackupBucketSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique backup bucket ID' })),
    bucketProvider: Type.Optional(Type.Literal('AWS', { description: 'Bucket provider' })),
    bucketPath: Type.Optional(Type.String({ description: 'Bucket path' })),
    iamRoleArn: Type.Optional(Type.String({ description: 'AWS Role ARN' })),
    iamRoleSessionName: Type.Optional(Type.String({ description: 'AWS  Role session name' })),
    iamRoleExternalId: Type.Optional(
      Type.String({
        description:
          'External ID the IAM role trust policy requires when the data plane assumes the role',
      }),
    ),
  },
  { ref: 'AwsBackupBucket' },
)

export type AwsBackupBucket = Static<typeof AwsBackupBucketSchema>

export const GcpBackupBucketSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique backup bucket ID' })),
    bucketProvider: Type.Optional(Type.Literal('GCP', { description: 'Bucket provider' })),
    bucketPath: Type.Optional(Type.String({ description: 'Bucket path' })),
    accessKeyId: Type.Optional(Type.String({ description: 'Access Key ID (HMAC key)' })),
  },
  { ref: 'GcpBackupBucket' },
)

export type GcpBackupBucket = Static<typeof GcpBackupBucketSchema>

export const AzureBackupBucketSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique backup bucket ID.' })),
    bucketProvider: Type.Optional(Type.Literal('AZURE', { description: 'Bucket provider' })),
    containerName: Type.Optional(Type.String({ description: 'Container Name' })),
  },
  { ref: 'AzureBackupBucket' },
)

export type AzureBackupBucket = Static<typeof AzureBackupBucketSchema>

export const BackupBucketSchema = Type.Union(
  [AwsBackupBucketSchema, GcpBackupBucketSchema, AzureBackupBucketSchema],
  { ref: 'BackupBucket' },
)

export type BackupBucket = Static<typeof BackupBucketSchema>

export const AwsBackupBucketPropertiesSchema = Type.Object(
  {
    bucketProvider: Type.Optional(Type.Literal('AWS', { description: 'Bucket provider' })),
    bucketPath: Type.Optional(Type.String({ description: 'Bucket path' })),
    iamRoleArn: Type.Optional(Type.String({ description: 'AWS IAM Role' })),
    iamRoleSessionName: Type.Optional(Type.String({ description: 'AWS IAM Role' })),
    iamRoleExternalId: Type.Optional(
      Type.String({
        description:
          'External ID the IAM role trust policy requires when the data plane assumes the role',
      }),
    ),
  },
  { ref: 'AwsBackupBucketProperties' },
)

export type AwsBackupBucketProperties = Static<typeof AwsBackupBucketPropertiesSchema>

export const GcpBackupBucketPropertiesSchema = Type.Object(
  {
    bucketProvider: Type.Optional(Type.Literal('GCP', { description: 'Bucket provider' })),
    bucketPath: Type.Optional(Type.String({ description: 'Bucket path' })),
    accessKeyId: Type.Optional(Type.String({ description: 'Access Key ID (HMAC key)' })),
  },
  { ref: 'GcpBackupBucketProperties' },
)

export type GcpBackupBucketProperties = Static<typeof GcpBackupBucketPropertiesSchema>

export const AzureBackupBucketPropertiesSchema = Type.Object(
  {
    bucketProvider: Type.Optional(Type.Literal('AZURE', { description: 'Bucket provider' })),
    containerName: Type.Optional(Type.String({ description: 'Container Name' })),
  },
  { ref: 'AzureBackupBucketProperties' },
)

export type AzureBackupBucketProperties = Static<typeof AzureBackupBucketPropertiesSchema>

export const BackupBucketPropertiesSchema = Type.Union(
  [
    AwsBackupBucketPropertiesSchema,
    GcpBackupBucketPropertiesSchema,
    AzureBackupBucketPropertiesSchema,
  ],
  { ref: 'BackupBucketProperties' },
)

export type BackupBucketProperties = Static<typeof BackupBucketPropertiesSchema>

export const AwsBackupBucketPostRequestV1Schema = Type.Object(
  {
    bucketProvider: Type.Optional(Type.Literal('AWS', { description: 'Bucket provider' })),
    bucketPath: Type.Optional(Type.String({ description: 'Bucket path' })),
    iamRoleArn: Type.Optional(Type.String({ description: 'AWS Role ARN' })),
    iamRoleSessionName: Type.Optional(Type.String({ description: 'AWS Role session name' })),
    iamRoleExternalId: Type.Optional(
      Type.String({
        description:
          'External ID the IAM role trust policy requires when the data plane assumes the role',
      }),
    ),
  },
  { ref: 'AwsBackupBucketPostRequestV1' },
)

export type AwsBackupBucketPostRequestV1 = Static<typeof AwsBackupBucketPostRequestV1Schema>

export const GcpBackupBucketPostRequestV1Schema = Type.Object(
  {
    bucketProvider: Type.Optional(Type.Literal('GCP', { description: 'Bucket provider' })),
    bucketPath: Type.Optional(Type.String({ description: 'Bucket path' })),
    accessKeyId: Type.Optional(Type.String({ description: 'Access Key ID (HMAC key)' })),
    secretAccessKey: Type.Optional(
      Type.String({ description: 'Secret Access Key (HMAC secret key)' }),
    ),
  },
  { ref: 'GcpBackupBucketPostRequestV1' },
)

export type GcpBackupBucketPostRequestV1 = Static<typeof GcpBackupBucketPostRequestV1Schema>

export const AzureBackupBucketPostRequestV1Schema = Type.Object(
  {
    bucketProvider: Type.Optional(Type.Literal('AZURE', { description: 'Bucket provider' })),
    containerName: Type.Optional(Type.String({ description: 'Container Name' })),
    connectionString: Type.Optional(Type.String({ description: 'Connection String' })),
  },
  { ref: 'AzureBackupBucketPostRequestV1' },
)

export type AzureBackupBucketPostRequestV1 = Static<typeof AzureBackupBucketPostRequestV1Schema>

export const BackupBucketPostRequestSchema = Type.Union(
  [
    AwsBackupBucketPostRequestV1Schema,
    GcpBackupBucketPostRequestV1Schema,
    AzureBackupBucketPostRequestV1Schema,
  ],
  { ref: 'BackupBucketPostRequest' },
)

export type BackupBucketPostRequest = Static<typeof BackupBucketPostRequestSchema>

export const AwsBackupBucketPatchRequestV1Schema = Type.Object(
  {
    bucketProvider: Type.Optional(Type.Literal('AWS', { description: 'Bucket provider' })),
    bucketPath: Type.Optional(Type.String({ description: 'Bucket path' })),
    iamRoleArn: Type.Optional(Type.String({ description: 'AWS Role ARN' })),
    iamRoleSessionName: Type.Optional(
      Type.Union([Type.String({ description: 'AWS IAM Role session name' }), Type.Null()]),
    ),
    iamRoleExternalId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'External ID the IAM role trust policy requires when the data plane assumes the role. Set to `null` to clear it.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AwsBackupBucketPatchRequestV1' },
)

export type AwsBackupBucketPatchRequestV1 = Static<typeof AwsBackupBucketPatchRequestV1Schema>

export const GcpBackupBucketPatchRequestV1Schema = Type.Object(
  {
    bucketProvider: Type.Optional(Type.Literal('GCP', { description: 'Bucket provider' })),
    bucketPath: Type.Optional(Type.String({ description: 'Bucket path' })),
    accessKeyId: Type.Optional(Type.String({ description: 'Access Key ID (HMAC key)' })),
    secretAccessKey: Type.Optional(
      Type.String({ description: 'Secret Access Key (HMAC secret key)' }),
    ),
  },
  { ref: 'GcpBackupBucketPatchRequestV1' },
)

export type GcpBackupBucketPatchRequestV1 = Static<typeof GcpBackupBucketPatchRequestV1Schema>

export const AzureBackupBucketPatchRequestV1Schema = Type.Object(
  {
    bucketProvider: Type.Optional(Type.Literal('AZURE', { description: 'Bucket provider' })),
    containerName: Type.Optional(Type.String({ description: 'Container Name' })),
    connectionString: Type.Optional(Type.String({ description: 'Connection String' })),
  },
  { ref: 'AzureBackupBucketPatchRequestV1' },
)

export type AzureBackupBucketPatchRequestV1 = Static<typeof AzureBackupBucketPatchRequestV1Schema>

export const BackupBucketPatchRequestSchema = Type.Union(
  [
    AwsBackupBucketPatchRequestV1Schema,
    GcpBackupBucketPatchRequestV1Schema,
    AzureBackupBucketPatchRequestV1Schema,
  ],
  { ref: 'BackupBucketPatchRequest' },
)

export type BackupBucketPatchRequest = Static<typeof BackupBucketPatchRequestSchema>

export const BackupConfigurationSchema = Type.Object(
  {
    backupPeriodInHours: Type.Optional(
      Type.Number({ description: 'The interval in hours between each backup.' }),
    ),
    backupRetentionPeriodInHours: Type.Optional(
      Type.Number({
        description:
          'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
      }),
    ),
    backupStartTime: Type.Optional(
      Type.String({
        description:
          'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
      }),
    ),
  },
  { ref: 'BackupConfiguration' },
)

export type BackupConfiguration = Static<typeof BackupConfigurationSchema>

export const BackupSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique backup ID.' })),
    status: Type.Optional(
      Type.Union([Type.Literal('done'), Type.Literal('error'), Type.Literal('in_progress')], {
        description: "Status of the backup: 'done', 'error', 'in_progress'.",
      }),
    ),
    serviceId: Type.Optional(Type.String({ description: 'Name ' })),
    startedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Backup start timestamp. ISO-8601.' }),
    ),
    finishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Backup finish timestamp. ISO-8601. Available only for finished backups',
      }),
    ),
    sizeInBytes: Type.Optional(Type.Number({ description: 'Size of the backup in bytes.' })),
    durationInSeconds: Type.Optional(
      Type.Number({
        description:
          'Time in seconds it took to perform the backup. If the status still in_progress, this is the time in seconds since the backup started until now.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('full'), Type.Literal('incremental')], {
        description: 'Backup type ("full" or "incremental").',
      }),
    ),
    backupName: Type.Optional(
      Type.String({ description: 'Backup name on the external backup bucket.' }),
    ),
    bucket: Type.Optional(
      Type.Union(
        [
          AwsBackupBucketPropertiesSchema,
          GcpBackupBucketPropertiesSchema,
          AzureBackupBucketPropertiesSchema,
        ],
        { description: 'Backup bucket where the backup is stored.' },
      ),
    ),
  },
  { ref: 'Backup' },
)

export type Backup = Static<typeof BackupSchema>

export const SnapshotSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique snapshot ID.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('done'),
          Type.Literal('error'),
          Type.Literal('in_progress'),
          Type.Literal('throttled'),
        ],
        {
          description:
            "Status of the snapshot: 'done', 'error', 'in_progress', 'throttled'. 'throttled' means snapshot creation was rate-limited and will be retried.",
        },
      ),
    ),
    serviceId: Type.Optional(
      Type.String({ description: 'ID of the service the snapshot was created from.' }),
    ),
    startedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Snapshot start timestamp. ISO-8601.' }),
    ),
    finishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Snapshot finish timestamp. ISO-8601. Available only for finished snapshots',
      }),
    ),
    sizeInBytes: Type.Optional(Type.Number({ description: 'Size of the snapshot in bytes.' })),
    durationInSeconds: Type.Optional(
      Type.Number({
        description:
          'Time in seconds it took to perform the snapshot. If the status is in_progress or throttled, this is the time in seconds since the snapshot started until now.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('full', {
        description: 'Snapshot type. Always "full" — snapshots never chain off a parent.',
      }),
    ),
    backupName: Type.Optional(
      Type.String({ description: 'Snapshot name on the external backup bucket.' }),
    ),
    bucket: Type.Optional(
      Type.Union(
        [
          AwsBackupBucketPropertiesSchema,
          GcpBackupBucketPropertiesSchema,
          AzureBackupBucketPropertiesSchema,
        ],
        { description: 'Backup bucket where the snapshot is stored.' },
      ),
    ),
  },
  { ref: 'Snapshot' },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const NotificationSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'Unique notification ID.',
      examples: ['1b7e0a94-2d0f-4c3a-8f1e-6c9b2d5a4e7f'],
    }),
    type: Type.String({
      description:
        'Notification type. New types are added over time, so treat this as an open set.',
      examples: ['service_backup_failed'],
    }),
    severity: Type.String({
      description: "Severity of the notification. One of 'info', 'warning', 'critical'.",
      examples: ['warning'],
    }),
    resourceType: Type.String({
      description:
        "Kind of resource the notification is about. One of 'service', 'organization', 'clickpipe', 'postgres'.",
      examples: ['service'],
    }),
    resourceId: Type.String({ description: 'ID of the resource the notification is about.' }),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Name the resource had when the notification was created. Absent for most notification types; use `resourceId` to identify the resource.',
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the notification was created. ISO-8601.',
      examples: ['2026-10-07T09:30:00Z'],
    }),
    title: Type.String({
      description: 'Short human-readable summary.',
      examples: ['Backup failed for analytics-prod'],
    }),
    description: Type.String({
      description: 'Human-readable body as plain text, with any links written as "label (url)".',
      examples: [
        'A scheduled backup for analytics-prod did not complete. Review the backup settings (https://console.clickhouse.cloud/services/abc/backups).',
      ],
    }),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const SnapshotConfigurationSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether scheduled snapshots are enabled for the service.' }),
    ),
    gap: Type.Optional(
      Type.Number({
        description:
          'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
      }),
    ),
    timeFrame: Type.Optional(
      Type.Number({
        description:
          'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
      }),
    ),
  },
  { ref: 'SnapshotConfiguration' },
)

export type SnapshotConfiguration = Static<typeof SnapshotConfigurationSchema>

export const ReplicaAwareRoutingSchema = Type.Object(
  {
    httpEnabled: Type.Boolean({
      description:
        'Whether replica aware routing is enabled for HTTP connections. When enabled, clients must send the X-ClickHouse-Replica-Tag header. Enabling this changes HTTP connection behavior for the service.',
    }),
    nativeEnabled: Type.Boolean({
      description: 'Whether replica aware routing is enabled for native protocol connections.',
    }),
  },
  { ref: 'ReplicaAwareRouting' },
)

export type ReplicaAwareRouting = Static<typeof ReplicaAwareRoutingSchema>

export const ReplicaAwareRoutingPatchRequestSchema = Type.Object(
  {
    httpEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether replica aware routing is enabled for HTTP connections. Omit to leave unchanged.',
      }),
    ),
    nativeEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether replica aware routing is enabled for native protocol connections. Omit to leave unchanged.',
      }),
    ),
  },
  { ref: 'ReplicaAwareRoutingPatchRequest' },
)

export type ReplicaAwareRoutingPatchRequest = Static<typeof ReplicaAwareRoutingPatchRequestSchema>

export const ClickStackAlertChartConfigOverlaySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Display name for the alert query. Used in notification titles and as an alert-name fallback when the alert itself has no name.',
        examples: ['Error Rate Query'],
      }),
    ),
    where: Type.Optional(
      Type.String({
        description:
          'Chart-level filter applied on top of every select item\'s own "where" (combined via AND). Builder variants only; rejected on Raw SQL variants (filter inside the sqlTemplate instead).',
        examples: ['ServiceName:api'],
      }),
    ),
    whereLanguage: Type.Optional(
      Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
        description: 'Language of the chart-level "where" filter.',
      }),
    ),
  },
  { ref: 'ClickStackAlertChartConfigOverlay' },
)

export type ClickStackAlertChartConfigOverlay = Static<
  typeof ClickStackAlertChartConfigOverlaySchema
>

export const ClickStackNumberFormatSchema = Type.Object(
  {
    output: Type.Optional(
      Type.Union(
        [
          Type.Literal('currency'),
          Type.Literal('percent'),
          Type.Literal('byte'),
          Type.Literal('time'),
          Type.Literal('number'),
          Type.Literal('data_rate'),
          Type.Literal('throughput'),
          Type.Literal('duration'),
        ],
        { description: 'Output format applied to the number.', examples: ['number'] },
      ),
    ),
    mantissa: Type.Optional(
      Type.Integer({ description: 'Number of decimal places.', examples: [2] }),
    ),
    thousandSeparated: Type.Optional(
      Type.Boolean({ description: 'Whether to use thousand separators.', examples: [true] }),
    ),
    average: Type.Optional(
      Type.Boolean({ description: 'Whether to show as average.', examples: [false] }),
    ),
    decimalBytes: Type.Optional(
      Type.Boolean({
        description: 'Use decimal bytes (1000) vs binary bytes (1024).',
        examples: [false],
      }),
    ),
    factor: Type.Optional(Type.Number({ description: 'Multiplication factor.', examples: [1] })),
    currencySymbol: Type.Optional(
      Type.String({ description: 'Currency symbol for currency format.', examples: ['$'] }),
    ),
    numericUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('bytes_iec'),
          Type.Literal('bytes_si'),
          Type.Literal('bits_iec'),
          Type.Literal('bits_si'),
          Type.Literal('kibibytes'),
          Type.Literal('kilobytes'),
          Type.Literal('mebibytes'),
          Type.Literal('megabytes'),
          Type.Literal('gibibytes'),
          Type.Literal('gigabytes'),
          Type.Literal('tebibytes'),
          Type.Literal('terabytes'),
          Type.Literal('pebibytes'),
          Type.Literal('petabytes'),
          Type.Literal('packets_sec'),
          Type.Literal('bytes_sec_iec'),
          Type.Literal('bytes_sec_si'),
          Type.Literal('bits_sec_iec'),
          Type.Literal('bits_sec_si'),
          Type.Literal('kibibytes_sec'),
          Type.Literal('kibibits_sec'),
          Type.Literal('kilobytes_sec'),
          Type.Literal('kilobits_sec'),
          Type.Literal('mebibytes_sec'),
          Type.Literal('mebibits_sec'),
          Type.Literal('megabytes_sec'),
          Type.Literal('megabits_sec'),
          Type.Literal('gibibytes_sec'),
          Type.Literal('gibibits_sec'),
          Type.Literal('gigabytes_sec'),
          Type.Literal('gigabits_sec'),
          Type.Literal('tebibytes_sec'),
          Type.Literal('tebibits_sec'),
          Type.Literal('terabytes_sec'),
          Type.Literal('terabits_sec'),
          Type.Literal('pebibytes_sec'),
          Type.Literal('pebibits_sec'),
          Type.Literal('petabytes_sec'),
          Type.Literal('petabits_sec'),
          Type.Literal('cps'),
          Type.Literal('ops'),
          Type.Literal('rps'),
          Type.Literal('reads_sec'),
          Type.Literal('wps'),
          Type.Literal('iops'),
          Type.Literal('cpm'),
          Type.Literal('opm'),
          Type.Literal('rpm_reads'),
          Type.Literal('wpm'),
        ],
        {
          description: 'Numeric unit for data, data rate, or throughput formats.',
          examples: ['bytes_iec'],
        },
      ),
    ),
    unit: Type.Optional(Type.String({ description: 'Custom unit label.', examples: ['ms'] })),
  },
  { ref: 'ClickStackNumberFormat' },
)

export type ClickStackNumberFormat = Static<typeof ClickStackNumberFormatSchema>

export const ClickStackSelectItemSchema = Type.Object(
  {
    aggFn: Type.Union(
      [
        Type.Literal('avg'),
        Type.Literal('count'),
        Type.Literal('count_distinct'),
        Type.Literal('last_value'),
        Type.Literal('max'),
        Type.Literal('min'),
        Type.Literal('quantile'),
        Type.Literal('sum'),
        Type.Literal('any'),
        Type.Literal('none'),
      ],
      {
        description:
          'Aggregation function to apply. "count" does not require a valueExpression; "quantile" requires a level field indicating the desired percentile (e.g., 0.95).',
        examples: ['count'],
      },
    ),
    valueExpression: Type.Optional(
      Type.String({
        description:
          'Expression for the column or value to aggregate. Must be omitted when aggFn is "count"; required for all other aggFn values.',
        examples: ['Duration'],
      }),
    ),
    alias: Type.Optional(
      Type.String({
        description: 'Display alias for this select item in chart legends.',
        examples: ['Request Duration'],
      }),
    ),
    level: Type.Optional(
      Type.Number({
        description:
          'Percentile level; only valid when aggFn is "quantile". Allowed values: 0.5, 0.9, 0.95, 0.99.',
      }),
    ),
    where: Type.Optional(
      Type.String({
        description: 'SQL or Lucene filter condition applied before aggregation.',
        examples: ['service:api'],
      }),
    ),
    whereLanguage: Type.Optional(
      Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
        description: 'Query language for the where clause.',
      }),
    ),
    metricName: Type.Optional(
      Type.String({
        description:
          'Name of the metric to aggregate; only applicable when the source is a metrics source.',
        examples: ['http.server.duration'],
      }),
    ),
    metricType: Type.Optional(
      Type.Union(
        [
          Type.Literal('sum'),
          Type.Literal('gauge'),
          Type.Literal('histogram'),
          Type.Literal('summary'),
          Type.Literal('exponential histogram'),
        ],
        { description: 'Metric type; only applicable when the source is a metrics source.' },
      ),
    ),
    periodAggFn: Type.Optional(
      Type.Literal('delta', {
        description:
          'Optional period aggregation function for Gauge metrics (e.g., compute the delta over the period).',
        examples: ['delta'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
  },
  { ref: 'ClickStackSelectItem' },
)

export type ClickStackSelectItem = Static<typeof ClickStackSelectItemSchema>

export const ClickStackFormulaSchema = Type.Object(
  {
    expression: Type.String({
      description:
        'Arithmetic expression over the select items by position, e.g. "A / (A + B) * 100" for a success-rate percentage.',
      examples: ['A / (A + B) * 100'],
    }),
    alias: Type.Optional(
      Type.String({
        description:
          'Display label for the formula series in chart legends and column headers. Falls back to the raw expression text when unset.',
        examples: ['Success rate %'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
  },
  { ref: 'ClickStackFormula' },
)

export type ClickStackFormula = Static<typeof ClickStackFormulaSchema>

export const ClickStackLineBuilderChartConfigSchema = Type.Object(
  {
    displayType: Type.Literal('line', {
      description: 'Display type discriminator. Must be "line" for line charts.',
      examples: ['line'],
    }),
    sourceId: Type.String({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    select: Type.Array(ClickStackSelectItemSchema, {
      description:
        'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
    }),
    groupBy: Type.Optional(
      Type.String({
        description:
          'Field expression to group results by (creates separate lines per group value).',
        examples: ['host'],
      }),
    ),
    asRatio: Type.Optional(
      Type.Boolean({
        description: 'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
      }),
    ),
    alignDateRangeToGranularity: Type.Optional(
      Type.Boolean({
        description: 'Expand date range boundaries to the query granularity interval.',
      }),
    ),
    fillNulls: Type.Optional(
      Type.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
    ),
    fitYAxisToData: Type.Optional(
      Type.Boolean({
        description:
          'Set the y-axis lower bound to the minimum of the displayed data instead of zero, making small fluctuations between series easier to see.',
      }),
    ),
    lineInterpolation: Type.Optional(
      Type.Union([Type.Literal('smooth'), Type.Literal('linear'), Type.Literal('step')], {
        description: 'How points are connected. Defaults to "smooth" when omitted.',
        examples: ['step'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    compareToPreviousPeriod: Type.Optional(
      Type.Boolean({ description: 'Overlay the equivalent previous time period for comparison.' }),
    ),
    seriesLimit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
        examples: [5],
      }),
    ),
    formulas: Type.Optional(
      Type.Array(ClickStackFormulaSchema, {
        description:
          'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
      }),
    ),
    showOperandSeries: Type.Optional(
      Type.Boolean({
        description:
          'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
      }),
    ),
  },
  { ref: 'ClickStackLineBuilderChartConfig' },
)

export type ClickStackLineBuilderChartConfig = Static<typeof ClickStackLineBuilderChartConfigSchema>

export const ClickStackLineRawSqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('sql', {
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
    connectionId: Type.String({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
    sqlTemplate: Type.String({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
    sourceId: Type.Optional(
      Type.String({
        description:
          'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
        examples: ['65f5e4a3b9e77c001a567890'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    displayType: Type.Literal('line', {
      description: 'Display as a line time-series chart.',
      examples: ['line'],
    }),
    compareToPreviousPeriod: Type.Optional(
      Type.Boolean({ description: 'Overlay the equivalent previous time period for comparison.' }),
    ),
    fillNulls: Type.Optional(
      Type.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
    ),
    alignDateRangeToGranularity: Type.Optional(
      Type.Boolean({
        description: 'Expand date range boundaries to the query granularity interval.',
      }),
    ),
    fitYAxisToData: Type.Optional(
      Type.Boolean({
        description:
          'Set the y-axis lower bound to the minimum of the displayed data instead of zero, making small fluctuations between series easier to see.',
      }),
    ),
    lineInterpolation: Type.Optional(
      Type.Union([Type.Literal('smooth'), Type.Literal('linear'), Type.Literal('step')], {
        description: 'How points are connected. Defaults to "smooth" when omitted.',
        examples: ['step'],
      }),
    ),
  },
  { ref: 'ClickStackLineRawSqlChartConfig' },
)

export type ClickStackLineRawSqlChartConfig = Static<typeof ClickStackLineRawSqlChartConfigSchema>

export const ClickStackPromqlRangeExpressionSchema = Type.Object(
  {
    expression: Type.String({
      description:
        'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
      examples: ['sum by (job) (rate(http_requests_total[$__rate_interval]))'],
    }),
    alias: Type.Optional(
      Type.String({
        description: 'Prefixed to every series name this expression produces.',
        examples: ['Requests'],
      }),
    ),
  },
  { ref: 'ClickStackPromqlRangeExpression' },
)

export type ClickStackPromqlRangeExpression = Static<typeof ClickStackPromqlRangeExpressionSchema>

export const ClickStackLinePromqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('promql', {
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
    sourceId: Type.String({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
    granularity: Type.Optional(
      Type.String({
        description:
          'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
        examples: ['5 minute'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    expressions: Type.Array(ClickStackPromqlRangeExpressionSchema, {
      description: 'PromQL expressions to plot.',
    }),
    legendTemplate: Type.Optional(
      Type.String({
        description:
          "Template for series names, using the series' Prometheus labels in double braces.",
        examples: ['{{job}} - {{instance}}'],
      }),
    ),
    fillNulls: Type.Optional(
      Type.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
    ),
    alignDateRangeToGranularity: Type.Optional(
      Type.Boolean({
        description: 'Expand date range boundaries to the query granularity interval.',
      }),
    ),
    seriesLimit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
        examples: [5],
      }),
    ),
    displayType: Type.Literal('line', {
      description: 'Display as a line time-series chart.',
      examples: ['line'],
    }),
    compareToPreviousPeriod: Type.Optional(
      Type.Boolean({ description: 'Overlay the equivalent previous time period for comparison.' }),
    ),
    lineInterpolation: Type.Optional(
      Type.Union([Type.Literal('smooth'), Type.Literal('linear'), Type.Literal('step')], {
        description: 'How points are connected. Defaults to "smooth" when omitted.',
        examples: ['step'],
      }),
    ),
  },
  { ref: 'ClickStackLinePromqlChartConfig' },
)

export type ClickStackLinePromqlChartConfig = Static<typeof ClickStackLinePromqlChartConfigSchema>

export const ClickStackLineChartConfigSchema = Type.Union(
  [
    ClickStackLineBuilderChartConfigSchema,
    ClickStackLineRawSqlChartConfigSchema,
    ClickStackLinePromqlChartConfigSchema,
  ],
  { ref: 'ClickStackLineChartConfig' },
)

export type ClickStackLineChartConfig = Static<typeof ClickStackLineChartConfigSchema>

export const ClickStackAlertLineBuilderChartConfigSchema = Type.Intersect(
  [ClickStackLineBuilderChartConfigSchema, ClickStackAlertChartConfigOverlaySchema],
  { ref: 'ClickStackAlertLineBuilderChartConfig' },
)

export type ClickStackAlertLineBuilderChartConfig = Static<
  typeof ClickStackAlertLineBuilderChartConfigSchema
>

export const ClickStackAlertLineRawSqlChartConfigSchema = Type.Intersect(
  [ClickStackLineRawSqlChartConfigSchema, ClickStackAlertChartConfigOverlaySchema],
  { ref: 'ClickStackAlertLineRawSqlChartConfig' },
)

export type ClickStackAlertLineRawSqlChartConfig = Static<
  typeof ClickStackAlertLineRawSqlChartConfigSchema
>

export const ClickStackAlertLinePromqlChartConfigSchema = Type.Intersect(
  [ClickStackLinePromqlChartConfigSchema, ClickStackAlertChartConfigOverlaySchema],
  { ref: 'ClickStackAlertLinePromqlChartConfig' },
)

export type ClickStackAlertLinePromqlChartConfig = Static<
  typeof ClickStackAlertLinePromqlChartConfigSchema
>

export const ClickStackAlertLineChartConfigSchema = Type.Union(
  [
    ClickStackAlertLineBuilderChartConfigSchema,
    ClickStackAlertLineRawSqlChartConfigSchema,
    ClickStackAlertLinePromqlChartConfigSchema,
  ],
  { ref: 'ClickStackAlertLineChartConfig' },
)

export type ClickStackAlertLineChartConfig = Static<typeof ClickStackAlertLineChartConfigSchema>

export const ClickStackBarBuilderChartConfigSchema = Type.Object(
  {
    displayType: Type.Literal('stacked_bar', {
      description: 'Display type discriminator. Must be "stacked_bar" for stacked-bar charts.',
      examples: ['stacked_bar'],
    }),
    sourceId: Type.String({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    select: Type.Array(ClickStackSelectItemSchema, {
      description:
        'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
    }),
    groupBy: Type.Optional(
      Type.String({
        description:
          'Field expression to group results by (creates separate bars segments per group value).',
        examples: ['service'],
      }),
    ),
    asRatio: Type.Optional(
      Type.Boolean({
        description: 'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
      }),
    ),
    alignDateRangeToGranularity: Type.Optional(
      Type.Boolean({
        description: 'Align the date range boundaries to the query granularity interval.',
      }),
    ),
    fillNulls: Type.Optional(
      Type.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    seriesLimit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
        examples: [5],
      }),
    ),
    formulas: Type.Optional(
      Type.Array(ClickStackFormulaSchema, {
        description:
          'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
      }),
    ),
    showOperandSeries: Type.Optional(
      Type.Boolean({
        description:
          'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
      }),
    ),
  },
  { ref: 'ClickStackBarBuilderChartConfig' },
)

export type ClickStackBarBuilderChartConfig = Static<typeof ClickStackBarBuilderChartConfigSchema>

export const ClickStackBarRawSqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('sql', {
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
    connectionId: Type.String({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
    sqlTemplate: Type.String({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
    sourceId: Type.Optional(
      Type.String({
        description:
          'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
        examples: ['65f5e4a3b9e77c001a567890'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    displayType: Type.Literal('stacked_bar', {
      description: 'Display as a stacked-bar time-series chart.',
      examples: ['stacked_bar'],
    }),
    fillNulls: Type.Optional(
      Type.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
    ),
    alignDateRangeToGranularity: Type.Optional(
      Type.Boolean({
        description: 'Expand date range boundaries to the query granularity interval.',
      }),
    ),
  },
  { ref: 'ClickStackBarRawSqlChartConfig' },
)

export type ClickStackBarRawSqlChartConfig = Static<typeof ClickStackBarRawSqlChartConfigSchema>

export const ClickStackBarPromqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('promql', {
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
    sourceId: Type.String({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
    granularity: Type.Optional(
      Type.String({
        description:
          'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
        examples: ['5 minute'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    expressions: Type.Array(ClickStackPromqlRangeExpressionSchema, {
      description: 'PromQL expressions to plot.',
    }),
    legendTemplate: Type.Optional(
      Type.String({
        description:
          "Template for series names, using the series' Prometheus labels in double braces.",
        examples: ['{{job}} - {{instance}}'],
      }),
    ),
    fillNulls: Type.Optional(
      Type.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
    ),
    alignDateRangeToGranularity: Type.Optional(
      Type.Boolean({
        description: 'Expand date range boundaries to the query granularity interval.',
      }),
    ),
    seriesLimit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
        examples: [5],
      }),
    ),
    displayType: Type.Literal('stacked_bar', {
      description: 'Display as a stacked-bar time-series chart.',
      examples: ['stacked_bar'],
    }),
  },
  { ref: 'ClickStackBarPromqlChartConfig' },
)

export type ClickStackBarPromqlChartConfig = Static<typeof ClickStackBarPromqlChartConfigSchema>

export const ClickStackBarChartConfigSchema = Type.Union(
  [
    ClickStackBarBuilderChartConfigSchema,
    ClickStackBarRawSqlChartConfigSchema,
    ClickStackBarPromqlChartConfigSchema,
  ],
  { ref: 'ClickStackBarChartConfig' },
)

export type ClickStackBarChartConfig = Static<typeof ClickStackBarChartConfigSchema>

export const ClickStackAlertBarBuilderChartConfigSchema = Type.Intersect(
  [ClickStackBarBuilderChartConfigSchema, ClickStackAlertChartConfigOverlaySchema],
  { ref: 'ClickStackAlertBarBuilderChartConfig' },
)

export type ClickStackAlertBarBuilderChartConfig = Static<
  typeof ClickStackAlertBarBuilderChartConfigSchema
>

export const ClickStackAlertBarRawSqlChartConfigSchema = Type.Intersect(
  [ClickStackBarRawSqlChartConfigSchema, ClickStackAlertChartConfigOverlaySchema],
  { ref: 'ClickStackAlertBarRawSqlChartConfig' },
)

export type ClickStackAlertBarRawSqlChartConfig = Static<
  typeof ClickStackAlertBarRawSqlChartConfigSchema
>

export const ClickStackAlertBarPromqlChartConfigSchema = Type.Intersect(
  [ClickStackBarPromqlChartConfigSchema, ClickStackAlertChartConfigOverlaySchema],
  { ref: 'ClickStackAlertBarPromqlChartConfig' },
)

export type ClickStackAlertBarPromqlChartConfig = Static<
  typeof ClickStackAlertBarPromqlChartConfigSchema
>

export const ClickStackAlertBarChartConfigSchema = Type.Union(
  [
    ClickStackAlertBarBuilderChartConfigSchema,
    ClickStackAlertBarRawSqlChartConfigSchema,
    ClickStackAlertBarPromqlChartConfigSchema,
  ],
  { ref: 'ClickStackAlertBarChartConfig' },
)

export type ClickStackAlertBarChartConfig = Static<typeof ClickStackAlertBarChartConfigSchema>

export const ClickStackStackedLineBuilderChartConfigSchema = Type.Object(
  {
    displayType: Type.Literal('stacked_line', {
      description: 'Display type discriminator. Must be "stacked_line" for stacked-line charts.',
      examples: ['stacked_line'],
    }),
    sourceId: Type.String({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    select: Type.Array(ClickStackSelectItemSchema, {
      description:
        'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
    }),
    groupBy: Type.Optional(
      Type.String({
        description:
          'Field expression to group results by (creates separate stacked bands per group value).',
        examples: ['service'],
      }),
    ),
    asRatio: Type.Optional(
      Type.Boolean({
        description: 'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
      }),
    ),
    alignDateRangeToGranularity: Type.Optional(
      Type.Boolean({
        description: 'Align the date range boundaries to the query granularity interval.',
      }),
    ),
    fillNulls: Type.Optional(
      Type.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
    ),
    lineInterpolation: Type.Optional(
      Type.Union([Type.Literal('smooth'), Type.Literal('linear'), Type.Literal('step')], {
        description: 'How points are connected. Defaults to "linear" when omitted.',
        examples: ['step'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    seriesLimit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
        examples: [5],
      }),
    ),
    formulas: Type.Optional(
      Type.Array(ClickStackFormulaSchema, {
        description:
          'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
      }),
    ),
    showOperandSeries: Type.Optional(
      Type.Boolean({
        description:
          'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
      }),
    ),
  },
  { ref: 'ClickStackStackedLineBuilderChartConfig' },
)

export type ClickStackStackedLineBuilderChartConfig = Static<
  typeof ClickStackStackedLineBuilderChartConfigSchema
>

export const ClickStackStackedLineRawSqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('sql', {
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
    connectionId: Type.String({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
    sqlTemplate: Type.String({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
    sourceId: Type.Optional(
      Type.String({
        description:
          'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
        examples: ['65f5e4a3b9e77c001a567890'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    displayType: Type.Literal('stacked_line', {
      description: 'Display as a stacked-line time-series chart.',
      examples: ['stacked_line'],
    }),
    fillNulls: Type.Optional(
      Type.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
    ),
    alignDateRangeToGranularity: Type.Optional(
      Type.Boolean({
        description: 'Expand date range boundaries to the query granularity interval.',
      }),
    ),
    lineInterpolation: Type.Optional(
      Type.Union([Type.Literal('smooth'), Type.Literal('linear'), Type.Literal('step')], {
        description: 'How points are connected. Defaults to "linear" when omitted.',
        examples: ['step'],
      }),
    ),
  },
  { ref: 'ClickStackStackedLineRawSqlChartConfig' },
)

export type ClickStackStackedLineRawSqlChartConfig = Static<
  typeof ClickStackStackedLineRawSqlChartConfigSchema
>

export const ClickStackStackedLinePromqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('promql', {
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
    sourceId: Type.String({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
    granularity: Type.Optional(
      Type.String({
        description:
          'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
        examples: ['5 minute'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    expressions: Type.Array(ClickStackPromqlRangeExpressionSchema, {
      description: 'PromQL expressions to plot.',
    }),
    legendTemplate: Type.Optional(
      Type.String({
        description:
          "Template for series names, using the series' Prometheus labels in double braces.",
        examples: ['{{job}} - {{instance}}'],
      }),
    ),
    fillNulls: Type.Optional(
      Type.Boolean({ description: 'Fill missing time buckets with zero instead of leaving gaps.' }),
    ),
    alignDateRangeToGranularity: Type.Optional(
      Type.Boolean({
        description: 'Expand date range boundaries to the query granularity interval.',
      }),
    ),
    seriesLimit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
        examples: [5],
      }),
    ),
    displayType: Type.Literal('stacked_line', {
      description: 'Display as a stacked-line time-series chart.',
      examples: ['stacked_line'],
    }),
    lineInterpolation: Type.Optional(
      Type.Union([Type.Literal('smooth'), Type.Literal('linear'), Type.Literal('step')], {
        description: 'How points are connected. Defaults to "linear" when omitted.',
        examples: ['step'],
      }),
    ),
  },
  { ref: 'ClickStackStackedLinePromqlChartConfig' },
)

export type ClickStackStackedLinePromqlChartConfig = Static<
  typeof ClickStackStackedLinePromqlChartConfigSchema
>

export const ClickStackStackedLineChartConfigSchema = Type.Union(
  [
    ClickStackStackedLineBuilderChartConfigSchema,
    ClickStackStackedLineRawSqlChartConfigSchema,
    ClickStackStackedLinePromqlChartConfigSchema,
  ],
  { ref: 'ClickStackStackedLineChartConfig' },
)

export type ClickStackStackedLineChartConfig = Static<typeof ClickStackStackedLineChartConfigSchema>

export const ClickStackAlertStackedLineBuilderChartConfigSchema = Type.Intersect(
  [ClickStackStackedLineBuilderChartConfigSchema, ClickStackAlertChartConfigOverlaySchema],
  { ref: 'ClickStackAlertStackedLineBuilderChartConfig' },
)

export type ClickStackAlertStackedLineBuilderChartConfig = Static<
  typeof ClickStackAlertStackedLineBuilderChartConfigSchema
>

export const ClickStackAlertStackedLineRawSqlChartConfigSchema = Type.Intersect(
  [ClickStackStackedLineRawSqlChartConfigSchema, ClickStackAlertChartConfigOverlaySchema],
  { ref: 'ClickStackAlertStackedLineRawSqlChartConfig' },
)

export type ClickStackAlertStackedLineRawSqlChartConfig = Static<
  typeof ClickStackAlertStackedLineRawSqlChartConfigSchema
>

export const ClickStackAlertStackedLinePromqlChartConfigSchema = Type.Intersect(
  [ClickStackStackedLinePromqlChartConfigSchema, ClickStackAlertChartConfigOverlaySchema],
  { ref: 'ClickStackAlertStackedLinePromqlChartConfig' },
)

export type ClickStackAlertStackedLinePromqlChartConfig = Static<
  typeof ClickStackAlertStackedLinePromqlChartConfigSchema
>

export const ClickStackAlertStackedLineChartConfigSchema = Type.Union(
  [
    ClickStackAlertStackedLineBuilderChartConfigSchema,
    ClickStackAlertStackedLineRawSqlChartConfigSchema,
    ClickStackAlertStackedLinePromqlChartConfigSchema,
  ],
  { ref: 'ClickStackAlertStackedLineChartConfig' },
)

export type ClickStackAlertStackedLineChartConfig = Static<
  typeof ClickStackAlertStackedLineChartConfigSchema
>

export const ClickStackNumericColorConditionSchema = Type.Object(
  {
    operator: Type.Union(
      [Type.Literal('gt'), Type.Literal('gte'), Type.Literal('lt'), Type.Literal('lte')],
      { description: 'Numeric comparison operator.', examples: ['gt'] },
    ),
    value: Type.Number({
      description:
        'Numeric bound the displayed value is compared against. Only finite numbers are accepted (Infinity and NaN are rejected).',
      examples: [100],
    }),
    color: Type.Union(
      [
        Type.Literal('chart-blue'),
        Type.Literal('chart-orange'),
        Type.Literal('chart-red'),
        Type.Literal('chart-cyan'),
        Type.Literal('chart-green'),
        Type.Literal('chart-pink'),
        Type.Literal('chart-purple'),
        Type.Literal('chart-light-blue'),
        Type.Literal('chart-brown'),
        Type.Literal('chart-gray'),
        Type.Literal('chart-success'),
        Type.Literal('chart-warning'),
        Type.Literal('chart-error'),
      ],
      { description: 'Color applied when the rule matches.' },
    ),
    label: Type.Optional(
      Type.String({ description: 'Optional label describing the rule.', examples: ['High'] }),
    ),
  },
  { ref: 'ClickStackNumericColorCondition' },
)

export type ClickStackNumericColorCondition = Static<typeof ClickStackNumericColorConditionSchema>

export const ClickStackBetweenColorConditionSchema = Type.Object(
  {
    operator: Type.Literal('between', {
      description: 'Range comparison operator.',
      examples: ['between'],
    }),
    value: Type.Array(Type.Number(), {
      description: 'Inclusive [min, max] range. Both bounds must be finite numbers.',
      examples: [[100, 500]],
    }),
    color: Type.Union(
      [
        Type.Literal('chart-blue'),
        Type.Literal('chart-orange'),
        Type.Literal('chart-red'),
        Type.Literal('chart-cyan'),
        Type.Literal('chart-green'),
        Type.Literal('chart-pink'),
        Type.Literal('chart-purple'),
        Type.Literal('chart-light-blue'),
        Type.Literal('chart-brown'),
        Type.Literal('chart-gray'),
        Type.Literal('chart-success'),
        Type.Literal('chart-warning'),
        Type.Literal('chart-error'),
      ],
      { description: 'Color applied when the rule matches.' },
    ),
    label: Type.Optional(
      Type.String({ description: 'Optional label describing the rule.', examples: ['Warning'] }),
    ),
  },
  { ref: 'ClickStackBetweenColorCondition' },
)

export type ClickStackBetweenColorCondition = Static<typeof ClickStackBetweenColorConditionSchema>

export const ClickStackEqualityColorConditionSchema = Type.Object(
  {
    operator: Type.Union([Type.Literal('eq'), Type.Literal('neq')], {
      description: 'Equality comparison operator.',
      examples: ['eq'],
    }),
    value: Type.Union([Type.Number(), Type.String()], {
      description: 'A finite number, or a string up to 200 characters, to compare for equality.',
    }),
    color: Type.Union(
      [
        Type.Literal('chart-blue'),
        Type.Literal('chart-orange'),
        Type.Literal('chart-red'),
        Type.Literal('chart-cyan'),
        Type.Literal('chart-green'),
        Type.Literal('chart-pink'),
        Type.Literal('chart-purple'),
        Type.Literal('chart-light-blue'),
        Type.Literal('chart-brown'),
        Type.Literal('chart-gray'),
        Type.Literal('chart-success'),
        Type.Literal('chart-warning'),
        Type.Literal('chart-error'),
      ],
      { description: 'Color applied when the rule matches.' },
    ),
    label: Type.Optional(
      Type.String({ description: 'Optional label describing the rule.', examples: ['Healthy'] }),
    ),
  },
  { ref: 'ClickStackEqualityColorCondition' },
)

export type ClickStackEqualityColorCondition = Static<typeof ClickStackEqualityColorConditionSchema>

export const ClickStackNumberTileColorConditionSchema = Type.Union(
  [
    ClickStackNumericColorConditionSchema,
    ClickStackBetweenColorConditionSchema,
    ClickStackEqualityColorConditionSchema,
  ],
  { ref: 'ClickStackNumberTileColorCondition' },
)

export type ClickStackNumberTileColorCondition = Static<
  typeof ClickStackNumberTileColorConditionSchema
>

export const ClickStackBackgroundChartSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('line'), Type.Literal('area')], {
      description: 'Sparkline shape.',
      examples: ['line'],
    }),
    color: Type.Optional(
      Type.Union(
        [
          Type.Literal('chart-blue'),
          Type.Literal('chart-orange'),
          Type.Literal('chart-red'),
          Type.Literal('chart-cyan'),
          Type.Literal('chart-green'),
          Type.Literal('chart-pink'),
          Type.Literal('chart-purple'),
          Type.Literal('chart-light-blue'),
          Type.Literal('chart-brown'),
          Type.Literal('chart-gray'),
          Type.Literal('chart-success'),
          Type.Literal('chart-warning'),
          Type.Literal('chart-error'),
        ],
        {
          description:
            "Optional palette-token override for the sparkline. When unset the sparkline inherits the tile's static color.",
        },
      ),
    ),
  },
  { ref: 'ClickStackBackgroundChart' },
)

export type ClickStackBackgroundChart = Static<typeof ClickStackBackgroundChartSchema>

export const ClickStackNumberBuilderChartConfigSchema = Type.Object(
  {
    displayType: Type.Literal('number', {
      description: 'Display type discriminator. Must be "number" for single big-number charts.',
      examples: ['number'],
    }),
    sourceId: Type.String({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    select: Type.Array(ClickStackSelectItemSchema, {
      description:
        'Exactly one aggregated value to display as a single number — unless "formulas" is set, in which case the select items are the formula\'s operands and the (single) formula value is displayed instead.',
    }),
    formulas: Type.Optional(
      Type.Array(ClickStackFormulaSchema, {
        description:
          'A single derived value computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Number tiles display the formula value and always hide the operand series.',
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    color: Type.Optional(
      Type.Union(
        [
          Type.Literal('chart-blue'),
          Type.Literal('chart-orange'),
          Type.Literal('chart-red'),
          Type.Literal('chart-cyan'),
          Type.Literal('chart-green'),
          Type.Literal('chart-pink'),
          Type.Literal('chart-purple'),
          Type.Literal('chart-light-blue'),
          Type.Literal('chart-brown'),
          Type.Literal('chart-gray'),
          Type.Literal('chart-success'),
          Type.Literal('chart-warning'),
          Type.Literal('chart-error'),
        ],
        { description: 'Optional static color applied to the displayed number.' },
      ),
    ),
    colorRules: Type.Optional(
      Type.Array(ClickStackNumberTileColorConditionSchema, {
        description:
          'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
      }),
    ),
    backgroundChart: Type.Optional(ClickStackBackgroundChartSchema),
  },
  { ref: 'ClickStackNumberBuilderChartConfig' },
)

export type ClickStackNumberBuilderChartConfig = Static<
  typeof ClickStackNumberBuilderChartConfigSchema
>

export const ClickStackNumberRawSqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('sql', {
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
    connectionId: Type.String({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
    sqlTemplate: Type.String({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
    sourceId: Type.Optional(
      Type.String({
        description:
          'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
        examples: ['65f5e4a3b9e77c001a567890'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    displayType: Type.Literal('number', {
      description: 'Display as a single big-number chart.',
      examples: ['number'],
    }),
    color: Type.Optional(
      Type.Union(
        [
          Type.Literal('chart-blue'),
          Type.Literal('chart-orange'),
          Type.Literal('chart-red'),
          Type.Literal('chart-cyan'),
          Type.Literal('chart-green'),
          Type.Literal('chart-pink'),
          Type.Literal('chart-purple'),
          Type.Literal('chart-light-blue'),
          Type.Literal('chart-brown'),
          Type.Literal('chart-gray'),
          Type.Literal('chart-success'),
          Type.Literal('chart-warning'),
          Type.Literal('chart-error'),
        ],
        { description: 'Optional static color applied to the displayed number.' },
      ),
    ),
    colorRules: Type.Optional(
      Type.Array(ClickStackNumberTileColorConditionSchema, {
        description:
          'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
      }),
    ),
  },
  { ref: 'ClickStackNumberRawSqlChartConfig' },
)

export type ClickStackNumberRawSqlChartConfig = Static<
  typeof ClickStackNumberRawSqlChartConfigSchema
>

export const ClickStackPromqlInstantExpressionSchema = Type.Object(
  {
    expression: Type.String({
      description:
        'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
      examples: ['sum by (job) (rate(http_requests_total[$__rate_interval]))'],
    }),
    alias: Type.Optional(
      Type.String({
        description: 'Prefixed to every series name this expression produces.',
        examples: ['Requests'],
      }),
    ),
    queryType: Type.Optional(
      Type.Union([Type.Literal('range'), Type.Literal('instant')], {
        description:
          'Whether to evaluate over the time range or at its end. Defaults to "range" when omitted.',
        examples: ['instant'],
      }),
    ),
  },
  { ref: 'ClickStackPromqlInstantExpression' },
)

export type ClickStackPromqlInstantExpression = Static<
  typeof ClickStackPromqlInstantExpressionSchema
>

export const ClickStackPromqlReducibleExpressionSchema = Type.Object(
  {
    expression: Type.String({
      description:
        'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
      examples: ['sum by (job) (rate(http_requests_total[$__rate_interval]))'],
    }),
    alias: Type.Optional(
      Type.String({
        description: 'Prefixed to every series name this expression produces.',
        examples: ['Requests'],
      }),
    ),
    queryType: Type.Optional(
      Type.Union([Type.Literal('range'), Type.Literal('instant')], {
        description:
          'Whether to evaluate over the time range or at its end. Defaults to "range" when omitted.',
        examples: ['instant'],
      }),
    ),
    reducer: Type.Optional(
      Type.Union(
        [
          Type.Literal('lastNotNull'),
          Type.Literal('min'),
          Type.Literal('max'),
          Type.Literal('mean'),
          Type.Literal('sum'),
          Type.Literal('count'),
        ],
        {
          description:
            'How each series\' samples are reduced to one value. Defaults to "lastNotNull" when omitted. It also applies to instant queries, where each series has a single sample, so e.g. "count" turns every value into 1.',
          examples: ['max'],
        },
      ),
    ),
  },
  { ref: 'ClickStackPromqlReducibleExpression' },
)

export type ClickStackPromqlReducibleExpression = Static<
  typeof ClickStackPromqlReducibleExpressionSchema
>

export const ClickStackNumberPromqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('promql', {
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
    sourceId: Type.String({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
    granularity: Type.Optional(
      Type.String({
        description:
          'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
        examples: ['5 minute'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    displayType: Type.Literal('number', {
      description: 'Display as a single big-number chart.',
      examples: ['number'],
    }),
    expressions: Type.Array(ClickStackPromqlReducibleExpressionSchema, {
      description:
        'PromQL expressions. Only the first is queried; the rest are kept but ignored. The tile displays the first value.',
    }),
    color: Type.Optional(
      Type.Union(
        [
          Type.Literal('chart-blue'),
          Type.Literal('chart-orange'),
          Type.Literal('chart-red'),
          Type.Literal('chart-cyan'),
          Type.Literal('chart-green'),
          Type.Literal('chart-pink'),
          Type.Literal('chart-purple'),
          Type.Literal('chart-light-blue'),
          Type.Literal('chart-brown'),
          Type.Literal('chart-gray'),
          Type.Literal('chart-success'),
          Type.Literal('chart-warning'),
          Type.Literal('chart-error'),
        ],
        { description: 'Optional static color applied to the displayed number.' },
      ),
    ),
    colorRules: Type.Optional(
      Type.Array(ClickStackNumberTileColorConditionSchema, {
        description:
          'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
      }),
    ),
    backgroundChart: Type.Optional(ClickStackBackgroundChartSchema),
  },
  { ref: 'ClickStackNumberPromqlChartConfig' },
)

export type ClickStackNumberPromqlChartConfig = Static<
  typeof ClickStackNumberPromqlChartConfigSchema
>

export const ClickStackNumberChartConfigSchema = Type.Union(
  [
    ClickStackNumberBuilderChartConfigSchema,
    ClickStackNumberRawSqlChartConfigSchema,
    ClickStackNumberPromqlChartConfigSchema,
  ],
  { ref: 'ClickStackNumberChartConfig' },
)

export type ClickStackNumberChartConfig = Static<typeof ClickStackNumberChartConfigSchema>

export const ClickStackAlertNumberBuilderChartConfigSchema = Type.Intersect(
  [ClickStackNumberBuilderChartConfigSchema, ClickStackAlertChartConfigOverlaySchema],
  { ref: 'ClickStackAlertNumberBuilderChartConfig' },
)

export type ClickStackAlertNumberBuilderChartConfig = Static<
  typeof ClickStackAlertNumberBuilderChartConfigSchema
>

export const ClickStackAlertNumberRawSqlChartConfigSchema = Type.Intersect(
  [ClickStackNumberRawSqlChartConfigSchema, ClickStackAlertChartConfigOverlaySchema],
  { ref: 'ClickStackAlertNumberRawSqlChartConfig' },
)

export type ClickStackAlertNumberRawSqlChartConfig = Static<
  typeof ClickStackAlertNumberRawSqlChartConfigSchema
>

export const ClickStackAlertNumberPromqlChartConfigSchema = Type.Intersect(
  [ClickStackNumberPromqlChartConfigSchema, ClickStackAlertChartConfigOverlaySchema],
  { ref: 'ClickStackAlertNumberPromqlChartConfig' },
)

export type ClickStackAlertNumberPromqlChartConfig = Static<
  typeof ClickStackAlertNumberPromqlChartConfigSchema
>

export const ClickStackAlertNumberChartConfigSchema = Type.Union(
  [
    ClickStackAlertNumberBuilderChartConfigSchema,
    ClickStackAlertNumberRawSqlChartConfigSchema,
    ClickStackAlertNumberPromqlChartConfigSchema,
  ],
  { ref: 'ClickStackAlertNumberChartConfig' },
)

export type ClickStackAlertNumberChartConfig = Static<typeof ClickStackAlertNumberChartConfigSchema>

export const ClickStackAlertChartConfigSchema = Type.Union(
  [
    ClickStackAlertLineChartConfigSchema,
    ClickStackAlertBarChartConfigSchema,
    ClickStackAlertStackedLineChartConfigSchema,
    ClickStackAlertNumberChartConfigSchema,
  ],
  { ref: 'ClickStackAlertChartConfig' },
)

export type ClickStackAlertChartConfig = Static<typeof ClickStackAlertChartConfigSchema>

export const ClickStackAlertExecutionErrorSchema = Type.Object(
  {
    timestamp: Type.String({
      format: 'date-time',
      description: 'When the error occurred.',
      examples: ['2026-04-17T12:00:00.000Z'],
    }),
    type: Type.Union(
      [
        Type.Literal('QUERY_ERROR'),
        Type.Literal('QUERY_TIMEOUT'),
        Type.Literal('WEBHOOK_ERROR'),
        Type.Literal('INVALID_ALERT'),
        Type.Literal('UNKNOWN'),
      ],
      { description: 'Category of the error.', examples: ['QUERY_ERROR'] },
    ),
    message: Type.String({
      description: 'Human-readable error message.',
      examples: ['Query timed out after 30s'],
    }),
  },
  { ref: 'ClickStackAlertExecutionError' },
)

export type ClickStackAlertExecutionError = Static<typeof ClickStackAlertExecutionErrorSchema>

export const ClickStackAlertSilencedSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Union([
        Type.String({
          description: 'User ID who silenced the alert.',
          examples: ['65f5e4a3b9e77c001a234567'],
        }),
        Type.Null(),
      ]),
    ),
    at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Silence start timestamp.',
        examples: ['2026-03-19T08:00:00.000Z'],
      }),
    ),
    until: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Silence end timestamp.',
        examples: ['2026-03-20T08:00:00.000Z'],
      }),
    ),
  },
  { ref: 'ClickStackAlertSilenced' },
)

export type ClickStackAlertSilenced = Static<typeof ClickStackAlertSilencedSchema>

export const ClickStackAlertChannelEmailSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('webhook'), Type.Literal('email')], {
      description: 'Channel type. Must be "email" for email alerts.',
    }),
    emailRecipients: Type.Array(Type.String(), {
      description: 'Email recipients for email alerts.',
    }),
  },
  { ref: 'ClickStackAlertChannelEmail' },
)

export type ClickStackAlertChannelEmail = Static<typeof ClickStackAlertChannelEmailSchema>

export const ClickStackAlertChannelWebhookSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('webhook'), Type.Literal('email')], {
      description: 'Channel type. Must be "webhook" for webhook alerts.',
    }),
    webhookId: Type.String({
      description: 'Webhook destination ID.',
      examples: ['65f5e4a3b9e77c001a789012'],
    }),
    webhookService: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Webhook service type (e.g., slack_api).',
          examples: ['slack_api'],
        }),
        Type.Null(),
      ]),
    ),
    slackChannelId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Slack channel ID for Slack webhooks.',
          examples: ['C01ABCDEF23'],
        }),
        Type.Null(),
      ]),
    ),
    severity: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('critical'),
            Type.Literal('error'),
            Type.Literal('warning'),
            Type.Literal('info'),
          ],
          { description: 'Severity label used by PagerDuty API webhooks.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickStackAlertChannelWebhook' },
)

export type ClickStackAlertChannelWebhook = Static<typeof ClickStackAlertChannelWebhookSchema>

export const ClickStackAlertChannelSchema = Type.Union(
  [ClickStackAlertChannelEmailSchema, ClickStackAlertChannelWebhookSchema],
  { ref: 'ClickStackAlertChannel' },
)

export type ClickStackAlertChannel = Static<typeof ClickStackAlertChannelSchema>

export const ClickStackAlertChannelsSchema = Type.Array(ClickStackAlertChannelSchema, {
  ref: 'ClickStackAlertChannels',
  minItems: 1,
  maxItems: 10,
  description:
    'Notification channels to trigger when the alert fires or resolves. Between 1 and 10 channels; duplicates are rejected.',
})

export type ClickStackAlertChannels = Static<typeof ClickStackAlertChannelsSchema>

export const ClickStackAlertResponseSchema = Type.Object(
  {
    dashboardId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Dashboard ID for tile-based alerts.',
          examples: ['65f5e4a3b9e77c001a567890'],
        }),
        Type.Null(),
      ]),
    ),
    tileId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
          examples: ['65f5e4a3b9e77c001a901234'],
        }),
        Type.Null(),
      ]),
    ),
    savedSearchId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Saved search ID for saved_search alerts.',
          examples: ['65f5e4a3b9e77c001a345678'],
        }),
        Type.Null(),
      ]),
    ),
    groupBy: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Group-by key for saved search alerts.',
          examples: ['ServiceName'],
        }),
        Type.Null(),
      ]),
    ),
    chartConfig: Type.Optional(ClickStackAlertChartConfigSchema),
    threshold: Type.Optional(
      Type.Number({
        description:
          'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
        examples: [100],
      }),
    ),
    thresholdMax: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
          examples: [500],
        }),
        Type.Null(),
      ]),
    ),
    interval: Type.Optional(
      Type.Union(
        [
          Type.Literal('30s'),
          Type.Literal('1m'),
          Type.Literal('5m'),
          Type.Literal('15m'),
          Type.Literal('30m'),
          Type.Literal('1h'),
          Type.Literal('6h'),
          Type.Literal('12h'),
          Type.Literal('1d'),
        ],
        {
          description:
            'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
          examples: ['1h'],
        },
      ),
    ),
    scheduleOffsetMinutes: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    scheduleStartAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
          examples: ['2026-02-08T10:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('saved_search'), Type.Literal('tile'), Type.Literal('inline')], {
        description: 'Alert source type (tile-based or saved search).',
        examples: ['tile'],
      }),
    ),
    thresholdType: Type.Optional(
      Type.Union(
        [
          Type.Literal('above'),
          Type.Literal('below'),
          Type.Literal('above_exclusive'),
          Type.Literal('below_or_equal'),
          Type.Literal('equal'),
          Type.Literal('not_equal'),
          Type.Literal('between'),
          Type.Literal('not_between'),
        ],
        { description: 'Threshold comparison direction.', examples: ['above'] },
      ),
    ),
    channel: Type.Optional(ClickStackAlertChannelSchema),
    channels: Type.Optional(ClickStackAlertChannelsSchema),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
          examples: ['Errors for {{group}} hit {{value}}'],
        }),
        Type.Null(),
      ]),
    ),
    message: Type.Optional(
      Type.Union([
        Type.String({ description: 'Alert message template.', examples: ['Test Alert Message'] }),
        Type.Null(),
      ]),
    ),
    note: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Freeform note for the alert. Supports markdown formatting.',
          examples: [
            'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
          ],
        }),
        Type.Null(),
      ]),
    ),
    numConsecutiveWindows: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
    displayName: Type.String({
      description:
        'The display name for the alert in the UI. Derived from the saved search name, dashboard tile name, or inline chartConfig name when not explicitly set.',
      examples: ['Checkout error spike'],
    }),
    tags: Type.Array(Type.String(), {
      description:
        'The tags for the alert. Derived from the tags of the referenced saved search or dashboard when not explicitly set; inline alerts default to an empty list.',
      examples: [['checkout', 'p1']],
    }),
    id: Type.Optional(
      Type.String({
        description: 'Unique alert identifier.',
        examples: ['65f5e4a3b9e77c001a123456'],
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALERT'),
          Type.Literal('OK'),
          Type.Literal('INSUFFICIENT_DATA'),
          Type.Literal('DISABLED'),
          Type.Literal('PENDING'),
        ],
        { description: 'Current alert state.', examples: ['ALERT'] },
      ),
    ),
    teamId: Type.Optional(
      Type.String({ description: 'Team identifier.', examples: ['65f5e4a3b9e77c001a345678'] }),
    ),
    silenced: Type.Optional(Type.Union([ClickStackAlertSilencedSchema, Type.Null()])),
    executionErrors: Type.Optional(
      Type.Array(ClickStackAlertExecutionErrorSchema, {
        description: 'Errors recorded during the most recent alert execution, if any.',
      }),
    ),
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Creation timestamp.',
          examples: ['2023-01-01T00:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Last update timestamp.',
          examples: ['2023-01-01T00:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickStackAlertResponse' },
)

export type ClickStackAlertResponse = Static<typeof ClickStackAlertResponseSchema>

export const ClickStackCreateAlertRequestSchema = Type.Object(
  {
    dashboardId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Dashboard ID for tile-based alerts.',
          examples: ['65f5e4a3b9e77c001a567890'],
        }),
        Type.Null(),
      ]),
    ),
    tileId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
          examples: ['65f5e4a3b9e77c001a901234'],
        }),
        Type.Null(),
      ]),
    ),
    savedSearchId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Saved search ID for saved_search alerts.',
          examples: ['65f5e4a3b9e77c001a345678'],
        }),
        Type.Null(),
      ]),
    ),
    groupBy: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Group-by key for saved search alerts.',
          examples: ['ServiceName'],
        }),
        Type.Null(),
      ]),
    ),
    chartConfig: Type.Optional(ClickStackAlertChartConfigSchema),
    threshold: Type.Number({
      description:
        'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
      examples: [100],
    }),
    thresholdMax: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
          examples: [500],
        }),
        Type.Null(),
      ]),
    ),
    interval: Type.Union(
      [
        Type.Literal('30s'),
        Type.Literal('1m'),
        Type.Literal('5m'),
        Type.Literal('15m'),
        Type.Literal('30m'),
        Type.Literal('1h'),
        Type.Literal('6h'),
        Type.Literal('12h'),
        Type.Literal('1d'),
      ],
      {
        description:
          'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
        examples: ['1h'],
      },
    ),
    scheduleOffsetMinutes: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    scheduleStartAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
          examples: ['2026-02-08T10:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('saved_search'), Type.Literal('tile'), Type.Literal('inline')], {
        description: 'Alert source type (tile-based or saved search).',
        examples: ['tile'],
      }),
    ),
    thresholdType: Type.Union(
      [
        Type.Literal('above'),
        Type.Literal('below'),
        Type.Literal('above_exclusive'),
        Type.Literal('below_or_equal'),
        Type.Literal('equal'),
        Type.Literal('not_equal'),
        Type.Literal('between'),
        Type.Literal('not_between'),
      ],
      { description: 'Threshold comparison direction.', examples: ['above'] },
    ),
    channel: Type.Optional(ClickStackAlertChannelSchema),
    channels: Type.Optional(ClickStackAlertChannelsSchema),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
          examples: ['Errors for {{group}} hit {{value}}'],
        }),
        Type.Null(),
      ]),
    ),
    displayName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
          examples: ['Checkout error spike'],
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
        examples: [['checkout', 'p1']],
      }),
    ),
    message: Type.Optional(
      Type.Union([
        Type.String({ description: 'Alert message template.', examples: ['Test Alert Message'] }),
        Type.Null(),
      ]),
    ),
    note: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Freeform note for the alert. Supports markdown formatting.',
          examples: [
            'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
          ],
        }),
        Type.Null(),
      ]),
    ),
    numConsecutiveWindows: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickStackCreateAlertRequest' },
)

export type ClickStackCreateAlertRequest = Static<typeof ClickStackCreateAlertRequestSchema>

export const ClickStackUpdateAlertRequestSchema = Type.Object(
  {
    dashboardId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Dashboard ID for tile-based alerts.',
          examples: ['65f5e4a3b9e77c001a567890'],
        }),
        Type.Null(),
      ]),
    ),
    tileId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
          examples: ['65f5e4a3b9e77c001a901234'],
        }),
        Type.Null(),
      ]),
    ),
    savedSearchId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Saved search ID for saved_search alerts.',
          examples: ['65f5e4a3b9e77c001a345678'],
        }),
        Type.Null(),
      ]),
    ),
    groupBy: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Group-by key for saved search alerts.',
          examples: ['ServiceName'],
        }),
        Type.Null(),
      ]),
    ),
    chartConfig: Type.Optional(ClickStackAlertChartConfigSchema),
    threshold: Type.Number({
      description:
        'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
      examples: [100],
    }),
    thresholdMax: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
          examples: [500],
        }),
        Type.Null(),
      ]),
    ),
    interval: Type.Union(
      [
        Type.Literal('30s'),
        Type.Literal('1m'),
        Type.Literal('5m'),
        Type.Literal('15m'),
        Type.Literal('30m'),
        Type.Literal('1h'),
        Type.Literal('6h'),
        Type.Literal('12h'),
        Type.Literal('1d'),
      ],
      {
        description:
          'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
        examples: ['1h'],
      },
    ),
    scheduleOffsetMinutes: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    scheduleStartAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
          examples: ['2026-02-08T10:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('saved_search'), Type.Literal('tile'), Type.Literal('inline')], {
        description: 'Alert source type (tile-based or saved search).',
        examples: ['tile'],
      }),
    ),
    thresholdType: Type.Union(
      [
        Type.Literal('above'),
        Type.Literal('below'),
        Type.Literal('above_exclusive'),
        Type.Literal('below_or_equal'),
        Type.Literal('equal'),
        Type.Literal('not_equal'),
        Type.Literal('between'),
        Type.Literal('not_between'),
      ],
      { description: 'Threshold comparison direction.', examples: ['above'] },
    ),
    channel: Type.Optional(ClickStackAlertChannelSchema),
    channels: Type.Optional(ClickStackAlertChannelsSchema),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
          examples: ['Errors for {{group}} hit {{value}}'],
        }),
        Type.Null(),
      ]),
    ),
    displayName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
          examples: ['Checkout error spike'],
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
        examples: [['checkout', 'p1']],
      }),
    ),
    message: Type.Optional(
      Type.Union([
        Type.String({ description: 'Alert message template.', examples: ['Test Alert Message'] }),
        Type.Null(),
      ]),
    ),
    note: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Freeform note for the alert. Supports markdown formatting.',
          examples: [
            'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
          ],
        }),
        Type.Null(),
      ]),
    ),
    numConsecutiveWindows: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickStackUpdateAlertRequest' },
)

export type ClickStackUpdateAlertRequest = Static<typeof ClickStackUpdateAlertRequestSchema>

export const ClickStackSqlSavedFilterValueSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('sql', { description: 'Filter type.', examples: ['sql'] })),
    condition: Type.String({
      description:
        'SQL filter condition. For example use expressions in the form "column IN (\'value\')".',
      examples: ["ServiceName IN ('hdx-oss-dev-api')"],
    }),
  },
  { ref: 'ClickStackSqlSavedFilterValue' },
)

export type ClickStackSqlSavedFilterValue = Static<typeof ClickStackSqlSavedFilterValueSchema>

export const ClickStackVariableSavedFilterValueSchema = Type.Object(
  {
    type: Type.Literal('variable', { description: 'Filter type.', examples: ['variable'] }),
    name: Type.String({
      description:
        'The variableName of the dashboard variable this selection belongs to. Only allowed for variable-enabled filters.',
      examples: ['service'],
    }),
    values: Type.Array(Type.String(), {
      description: 'Selected values. Ignored when "all" is true.',
      examples: [['hdx-oss-dev-api']],
    }),
    all: Type.Optional(
      Type.Boolean({
        description:
          'Set to true to select every available value rather than a fixed list, which only SOURCE_FILTER filters offer (and only for columns their source declares with allowAll). Send an empty "values" alongside it. Allowed values: true.',
        examples: [true],
      }),
    ),
  },
  { ref: 'ClickStackVariableSavedFilterValue' },
)

export type ClickStackVariableSavedFilterValue = Static<
  typeof ClickStackVariableSavedFilterValueSchema
>

export const ClickStackAdhocFilterConditionSchema = Type.Object(
  {
    key: Type.String({
      description:
        'A SQL expression (column or map access) for sql filters, or a label name for promql filters.',
      examples: ['ServiceName'],
    }),
    operator: Type.String({
      description:
        "Comparison operator. =~ and !~ match a regular expression. IN takes one value per condition. LIKE and NOT LIKE apply to sql filters only; a condition its filter's sourceType can't express is not applied. Allowed values: '=', '!=', '=~', '!~', 'LIKE', 'NOT LIKE', 'IN'.",
      examples: ['='],
    }),
    value: Type.String({
      description: 'Value, pattern, or regular expression to compare against.',
      examples: ['api'],
    }),
  },
  { ref: 'ClickStackAdhocFilterCondition' },
)

export type ClickStackAdhocFilterCondition = Static<typeof ClickStackAdhocFilterConditionSchema>

export const ClickStackAdhocSavedFilterValueSchema = Type.Object(
  {
    type: Type.Literal('adhoc', { description: 'Filter type.', examples: ['adhoc'] }),
    name: Type.String({
      description: 'The variableName of the ADHOC filter these conditions belong to.',
      examples: ['conditions'],
    }),
    conditions: Type.Array(ClickStackAdhocFilterConditionSchema, {
      description: "The filter's conditions.",
    }),
  },
  { ref: 'ClickStackAdhocSavedFilterValue' },
)

export type ClickStackAdhocSavedFilterValue = Static<typeof ClickStackAdhocSavedFilterValueSchema>

export const ClickStackSavedFilterValueSchema = Type.Union(
  [
    ClickStackSqlSavedFilterValueSchema,
    ClickStackVariableSavedFilterValueSchema,
    ClickStackAdhocSavedFilterValueSchema,
  ],
  { ref: 'ClickStackSavedFilterValue' },
)

export type ClickStackSavedFilterValue = Static<typeof ClickStackSavedFilterValueSchema>

export const ClickStackTimeChartSeriesSchema = Type.Object(
  {
    type: Type.Literal('time', {
      description: 'Series type discriminator. Must be "time" for time-series charts.',
      examples: ['time'],
    }),
    sourceId: Type.String({
      description: 'ID of the data source to query',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
    aggFn: Type.Union(
      [
        Type.Literal('avg'),
        Type.Literal('count'),
        Type.Literal('count_distinct'),
        Type.Literal('last_value'),
        Type.Literal('max'),
        Type.Literal('min'),
        Type.Literal('quantile'),
        Type.Literal('sum'),
        Type.Literal('any'),
        Type.Literal('none'),
      ],
      {
        description: 'Aggregation function to apply to the field or metric value',
        examples: ['count'],
      },
    ),
    level: Type.Optional(
      Type.Number({
        description: 'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
        examples: [0.95],
      }),
    ),
    field: Type.Optional(
      Type.String({
        description:
          'Column or expression to aggregate (required for most aggregation functions except count)',
        examples: ['duration'],
      }),
    ),
    alias: Type.Optional(
      Type.String({
        description: 'Display name for the series in the chart',
        examples: ['Request Duration'],
      }),
    ),
    where: Type.String({
      description: 'Filter query for the data (syntax depends on whereLanguage)',
      examples: ['service:api'],
    }),
    whereLanguage: Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
      description: 'Query language for the where clause',
      examples: ['lucene'],
    }),
    groupBy: Type.Array(Type.String(), {
      description: 'Fields to group results by (creates separate series for each group)',
      examples: [['host']],
    }),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    metricDataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('sum'),
          Type.Literal('gauge'),
          Type.Literal('histogram'),
          Type.Literal('summary'),
          Type.Literal('exponential histogram'),
        ],
        { description: 'Metric data type, only for metrics data sources.', examples: ['sum'] },
      ),
    ),
    metricName: Type.Optional(
      Type.String({
        description: 'Metric name for metrics data sources',
        examples: ['http.server.duration'],
      }),
    ),
    displayType: Type.Optional(
      Type.Union(
        [Type.Literal('stacked_bar'), Type.Literal('stacked_line'), Type.Literal('line')],
        { description: 'Visual representation type for the time series', examples: ['line'] },
      ),
    ),
  },
  { ref: 'ClickStackTimeChartSeries' },
)

export type ClickStackTimeChartSeries = Static<typeof ClickStackTimeChartSeriesSchema>

export const ClickStackTableChartSeriesSchema = Type.Object(
  {
    type: Type.Literal('table', {
      description: 'Series type discriminator. Must be "table" for table charts.',
      examples: ['table'],
    }),
    sourceId: Type.String({
      description: 'ID of the data source to query',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
    aggFn: Type.Union(
      [
        Type.Literal('avg'),
        Type.Literal('count'),
        Type.Literal('count_distinct'),
        Type.Literal('last_value'),
        Type.Literal('max'),
        Type.Literal('min'),
        Type.Literal('quantile'),
        Type.Literal('sum'),
        Type.Literal('any'),
        Type.Literal('none'),
      ],
      {
        description: 'Aggregation function to apply to the field or metric value',
        examples: ['count'],
      },
    ),
    level: Type.Optional(
      Type.Number({
        description: 'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
        examples: [0.95],
      }),
    ),
    field: Type.Optional(
      Type.String({
        description:
          'Column or expression to aggregate (required for most aggregation functions except count)',
        examples: ['duration'],
      }),
    ),
    alias: Type.Optional(
      Type.String({ description: 'Display name for the series', examples: ['Total Count'] }),
    ),
    where: Type.String({
      description: 'Filter query for the data (syntax depends on whereLanguage)',
      examples: ['level:error'],
    }),
    whereLanguage: Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
      description: 'Query language for the where clause',
      examples: ['lucene'],
    }),
    groupBy: Type.Array(Type.String(), {
      description: 'Fields to group results by (creates separate rows for each group)',
      examples: [['errorType']],
    }),
    sortOrder: Type.Optional(
      Type.Union([Type.Literal('desc'), Type.Literal('asc')], {
        description: 'Sort order for table rows',
        examples: ['desc'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    metricDataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('sum'),
          Type.Literal('gauge'),
          Type.Literal('histogram'),
          Type.Literal('summary'),
          Type.Literal('exponential histogram'),
        ],
        { description: 'Metric data type, only for metrics data sources.', examples: ['sum'] },
      ),
    ),
    metricName: Type.Optional(
      Type.String({
        description: 'Metric name for metrics data sources',
        examples: ['http.server.duration'],
      }),
    ),
  },
  { ref: 'ClickStackTableChartSeries' },
)

export type ClickStackTableChartSeries = Static<typeof ClickStackTableChartSeriesSchema>

export const ClickStackNumberChartSeriesSchema = Type.Object(
  {
    type: Type.Literal('number', {
      description: 'Series type discriminator. Must be "number" for single-value number charts.',
      examples: ['number'],
    }),
    sourceId: Type.String({
      description: 'ID of the data source to query',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
    aggFn: Type.Union(
      [
        Type.Literal('avg'),
        Type.Literal('count'),
        Type.Literal('count_distinct'),
        Type.Literal('last_value'),
        Type.Literal('max'),
        Type.Literal('min'),
        Type.Literal('quantile'),
        Type.Literal('sum'),
        Type.Literal('any'),
        Type.Literal('none'),
      ],
      {
        description: 'Aggregation function to apply to the field or metric value',
        examples: ['count'],
      },
    ),
    level: Type.Optional(
      Type.Number({
        description: 'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
        examples: [0.95],
      }),
    ),
    field: Type.Optional(
      Type.String({
        description:
          'Column or expression to aggregate (required for most aggregation functions except count)',
        examples: ['duration'],
      }),
    ),
    alias: Type.Optional(
      Type.String({
        description: 'Display name for the series in the chart',
        examples: ['Total Requests'],
      }),
    ),
    where: Type.String({
      description: 'Filter query for the data (syntax depends on whereLanguage)',
      examples: ['service:api'],
    }),
    whereLanguage: Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
      description: 'Query language for the where clause',
      examples: ['lucene'],
    }),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    metricDataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('sum'),
          Type.Literal('gauge'),
          Type.Literal('histogram'),
          Type.Literal('summary'),
          Type.Literal('exponential histogram'),
        ],
        { description: 'Metric data type, only for metrics data sources.', examples: ['sum'] },
      ),
    ),
    metricName: Type.Optional(
      Type.String({
        description: 'Metric name for metrics data sources.',
        examples: ['http.server.duration'],
      }),
    ),
  },
  { ref: 'ClickStackNumberChartSeries' },
)

export type ClickStackNumberChartSeries = Static<typeof ClickStackNumberChartSeriesSchema>

export const ClickStackSearchChartSeriesSchema = Type.Object(
  {
    type: Type.Literal('search', {
      description: 'Series type discriminator. Must be "search" for search/log viewer charts.',
      examples: ['search'],
    }),
    sourceId: Type.String({
      description: 'ID of the data source to query',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
    fields: Type.Array(Type.String(), {
      description: 'List of field names to display in the search results table',
      examples: [['timestamp', 'level', 'message']],
    }),
    where: Type.String({
      description: 'Filter query for the data (syntax depends on whereLanguage)',
      examples: ['level:error'],
    }),
    whereLanguage: Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
      description: 'Query language for the where clause',
      examples: ['lucene'],
    }),
  },
  { ref: 'ClickStackSearchChartSeries' },
)

export type ClickStackSearchChartSeries = Static<typeof ClickStackSearchChartSeriesSchema>

export const ClickStackMarkdownChartSeriesSchema = Type.Object(
  {
    type: Type.Literal('markdown', {
      description: 'Series type discriminator. Must be "markdown" for markdown text widgets.',
      examples: ['markdown'],
    }),
    content: Type.String({
      description: 'Markdown content to render inside the widget.',
      examples: ['# Dashboard Title\n\nThis is a markdown widget.'],
    }),
  },
  { ref: 'ClickStackMarkdownChartSeries' },
)

export type ClickStackMarkdownChartSeries = Static<typeof ClickStackMarkdownChartSeriesSchema>

export const ClickStackDashboardChartSeriesSchema = Type.Union(
  [
    ClickStackTimeChartSeriesSchema,
    ClickStackTableChartSeriesSchema,
    ClickStackNumberChartSeriesSchema,
    ClickStackSearchChartSeriesSchema,
    ClickStackMarkdownChartSeriesSchema,
  ],
  { ref: 'ClickStackDashboardChartSeries' },
)

export type ClickStackDashboardChartSeries = Static<typeof ClickStackDashboardChartSeriesSchema>

export const ClickStackOnClickTargetIdVariantSchema = Type.Object(
  {
    mode: Type.Literal('id', {
      description: 'Target is a single dashboard or log/trace source',
      examples: ['id'],
    }),
    id: Type.String({
      description: 'ID of the target source (for search) or dashboard (for dashboard).',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  },
  { ref: 'ClickStackOnClickTargetIdVariant' },
)

export type ClickStackOnClickTargetIdVariant = Static<typeof ClickStackOnClickTargetIdVariantSchema>

export const ClickStackOnClickTargetTemplateVariantSchema = Type.Object(
  {
    mode: Type.Literal('template', {
      description: 'Target is matched by name against the template.',
      examples: ['template'],
    }),
    template: Type.String({
      description:
        'Name template rendered against the clicked row; supports `{{column}}` variables.',
      examples: ['{{ServiceName}}'],
    }),
  },
  { ref: 'ClickStackOnClickTargetTemplateVariant' },
)

export type ClickStackOnClickTargetTemplateVariant = Static<
  typeof ClickStackOnClickTargetTemplateVariantSchema
>

export const ClickStackOnClickTargetSchema = Type.Union(
  [ClickStackOnClickTargetIdVariantSchema, ClickStackOnClickTargetTemplateVariantSchema],
  { ref: 'ClickStackOnClickTarget' },
)

export type ClickStackOnClickTarget = Static<typeof ClickStackOnClickTargetSchema>

export const ClickStackOnClickFilterTemplateSchema = Type.Object(
  {
    kind: Type.Literal('expressionTemplate', {
      description: 'Filter template kind. Currently only "expressionTemplate" is supported.',
      examples: ['expressionTemplate'],
    }),
    expression: Type.String({
      description: 'The column/expression to filter the destination by (e.g. "ServiceName").',
      examples: ['ServiceName'],
    }),
    template: Type.String({
      description:
        'Value template rendered against the clicked row; supports row column variables in `{{column}}` form (e.g. `{{ServiceName}}`).',
      examples: ['{{ServiceName}}'],
    }),
  },
  { ref: 'ClickStackOnClickFilterTemplate' },
)

export type ClickStackOnClickFilterTemplate = Static<typeof ClickStackOnClickFilterTemplateSchema>

export const ClickStackOnClickSearchSchema = Type.Object(
  {
    type: Type.Literal('search', {
      description: 'OnClick variant discriminator. Must be "search" for search link-outs.',
      examples: ['search'],
    }),
    target: ClickStackOnClickTargetSchema,
    whereTemplate: Type.Optional(
      Type.String({
        description: 'Optional WHERE clause template applied to the destination search.',
        examples: ["ServiceName = '{{ServiceName}}'"],
      }),
    ),
    whereLanguage: Type.Optional(
      Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
        description: 'Language of the rendered whereTemplate.',
      }),
    ),
    filters: Type.Optional(
      Type.Array(ClickStackOnClickFilterTemplateSchema, {
        description: 'Optional dashboard filter templates rendered against the clicked row.',
      }),
    ),
  },
  { ref: 'ClickStackOnClickSearch' },
)

export type ClickStackOnClickSearch = Static<typeof ClickStackOnClickSearchSchema>

export const ClickStackOnClickDashboardSchema = Type.Object(
  {
    type: Type.Literal('dashboard', {
      description: 'OnClick variant discriminator. Must be "dashboard" for dashboard link-outs.',
      examples: ['dashboard'],
    }),
    target: ClickStackOnClickTargetSchema,
    whereTemplate: Type.Optional(
      Type.String({
        description: 'Optional WHERE clause template applied to the destination dashboard.',
        examples: ["ServiceName = '{{ServiceName}}'"],
      }),
    ),
    whereLanguage: Type.Optional(
      Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
        description: 'Language of the rendered whereTemplate.',
      }),
    ),
    filters: Type.Optional(
      Type.Array(ClickStackOnClickFilterTemplateSchema, {
        description: 'Optional dashboard filter templates rendered against the clicked row.',
      }),
    ),
  },
  { ref: 'ClickStackOnClickDashboard' },
)

export type ClickStackOnClickDashboard = Static<typeof ClickStackOnClickDashboardSchema>

export const ClickStackOnClickExternalSchema = Type.Object(
  {
    type: Type.Literal('external', {
      description: 'OnClick variant discriminator. Must be "external" for external link-outs.',
      examples: ['external'],
    }),
    urlTemplate: Type.String({
      description:
        'Handlebars template rendered against the clicked row; supports `{{column}}` variables. The rendered value must be an absolute http(s) URL.',
      examples: ['https://example.com/d/abc?var-service={{ServiceName}}'],
    }),
  },
  { ref: 'ClickStackOnClickExternal' },
)

export type ClickStackOnClickExternal = Static<typeof ClickStackOnClickExternalSchema>

export const ClickStackOnClickSchema = Type.Union(
  [
    ClickStackOnClickSearchSchema,
    ClickStackOnClickDashboardSchema,
    ClickStackOnClickExternalSchema,
  ],
  { ref: 'ClickStackOnClick' },
)

export type ClickStackOnClick = Static<typeof ClickStackOnClickSchema>

export const ClickStackTableBuilderChartConfigSchema = Type.Object(
  {
    displayType: Type.Literal('table', {
      description: 'Display type discriminator. Must be "table" for table charts.',
      examples: ['table'],
    }),
    sourceId: Type.String({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    select: Type.Array(ClickStackSelectItemSchema, {
      description:
        'One or more aggregated values to display as table columns. When asRatio is true, exactly two select items are required.',
    }),
    groupBy: Type.Optional(
      Type.String({
        description: 'Field expression to group results by (one row per group value).',
        examples: ['service'],
      }),
    ),
    having: Type.Optional(
      Type.String({
        description: 'Post-aggregation SQL HAVING condition.',
        examples: ['count > 100'],
      }),
    ),
    orderBy: Type.Optional(
      Type.String({
        description: 'SQL ORDER BY expression for sorting table rows.',
        examples: ['count DESC'],
      }),
    ),
    asRatio: Type.Optional(
      Type.Boolean({
        description: 'Display select[0] / select[1] as a ratio. Requires exactly two select items.',
        examples: [false],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    groupByColumnsOnLeft: Type.Optional(
      Type.Boolean({
        description:
          'When true, render Group By columns to the left of series columns in the table. Defaults to false (Group By columns on the right).',
        examples: [false],
      }),
    ),
    onClick: Type.Optional(ClickStackOnClickSchema),
    formulas: Type.Optional(
      Type.Array(ClickStackFormulaSchema, {
        description:
          'Derived columns computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
      }),
    ),
    showOperandSeries: Type.Optional(
      Type.Boolean({
        description:
          'Only meaningful with formulas. When false, only the formula columns are returned; the raw operand columns are hidden.',
      }),
    ),
  },
  { ref: 'ClickStackTableBuilderChartConfig' },
)

export type ClickStackTableBuilderChartConfig = Static<
  typeof ClickStackTableBuilderChartConfigSchema
>

export const ClickStackPieBuilderChartConfigSchema = Type.Object(
  {
    displayType: Type.Literal('pie', {
      description: 'Display type discriminator. Must be "pie" for pie charts.',
      examples: ['pie'],
    }),
    sourceId: Type.String({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    select: Type.Array(ClickStackSelectItemSchema, {
      description: 'Exactly one aggregated value used to size each pie slice.',
    }),
    groupBy: Type.Optional(
      Type.String({
        description: 'Field expression to group results by (one slice per group value).',
        examples: ['service'],
      }),
    ),
    orderBy: Type.Optional(
      Type.String({
        description:
          'Optional custom SQL ORDER BY expression (raw SQL). Overrides the default value-descending ordering and, when combined with "limit", controls which slices are kept.',
        examples: ['"Count" DESC'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of slices (SQL LIMIT). Without a custom "orderBy" the query keeps the groups with the largest aggregated values; with an "orderBy" it keeps the first slices in that order. Omit or set 0 to fetch all groups.',
        examples: [10],
      }),
    ),
  },
  { ref: 'ClickStackPieBuilderChartConfig' },
)

export type ClickStackPieBuilderChartConfig = Static<typeof ClickStackPieBuilderChartConfigSchema>

export const ClickStackCategoricalBarBuilderChartConfigSchema = Type.Object(
  {
    displayType: Type.Literal('bar', {
      description: 'Display type discriminator. Must be "bar" for categorical bar charts.',
      examples: ['bar'],
    }),
    sourceId: Type.String({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    select: Type.Array(ClickStackSelectItemSchema, {
      description: 'Exactly one aggregated value used to size each bar.',
    }),
    groupBy: Type.Optional(
      Type.String({
        description: 'Field expression to group results by (one bar per group value).',
        examples: ['service'],
      }),
    ),
    orderBy: Type.Optional(
      Type.String({
        description:
          'Optional custom SQL ORDER BY expression (raw SQL). Overrides the default value-descending ordering and, when combined with "limit", controls which bars are kept.',
        examples: ['"Count" DESC'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of bars (SQL LIMIT). Without a custom "orderBy" the query keeps the groups with the largest aggregated values; with an "orderBy" it keeps the first bars in that order. Omit or set 0 to fetch all groups.',
        examples: [10],
      }),
    ),
  },
  { ref: 'ClickStackCategoricalBarBuilderChartConfig' },
)

export type ClickStackCategoricalBarBuilderChartConfig = Static<
  typeof ClickStackCategoricalBarBuilderChartConfigSchema
>

export const ClickStackHeatmapSelectItemSchema = Type.Object(
  {
    valueExpression: Type.String({
      description: 'SQL expression for the value being bucketed on the y-axis. Must be non-empty.',
      examples: ['Duration'],
    }),
    countExpression: Type.Optional(
      Type.String({
        description:
          'SQL expression for the count contributing to each bucket. Defaults to "count()" in the editor when omitted.',
        examples: ['count()'],
      }),
    ),
    heatmapScaleType: Type.Optional(
      Type.Union([Type.Literal('log'), Type.Literal('linear')], {
        description: 'Scale type used to bucket values on the y-axis.',
        examples: ['log'],
      }),
    ),
  },
  { ref: 'ClickStackHeatmapSelectItem' },
)

export type ClickStackHeatmapSelectItem = Static<typeof ClickStackHeatmapSelectItemSchema>

export const ClickStackHeatmapDistributionChartConfigSchema = Type.Object(
  {
    displayType: Type.Literal('heatmap', {
      description: 'Display type discriminator. Must be "heatmap" for heatmap tiles.',
      examples: ['heatmap'],
    }),
    heatmapMode: Type.Optional(
      Type.Literal('distribution', {
        description: 'Heatmap mode. "distribution" is the default when omitted.',
        examples: ['distribution'],
      }),
    ),
    sourceId: Type.String({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    select: Type.Array(ClickStackHeatmapSelectItemSchema, {
      description: 'Exactly one heatmap select item.',
    }),
    where: Type.Optional(
      Type.String({
        description: 'Row-level filter (syntax depends on whereLanguage).',
        examples: ["ServiceName = 'api'"],
      }),
    ),
    whereLanguage: Type.Optional(
      Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
        description: 'Query language for the where clause.',
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
  },
  { ref: 'ClickStackHeatmapDistributionChartConfig' },
)

export type ClickStackHeatmapDistributionChartConfig = Static<
  typeof ClickStackHeatmapDistributionChartConfigSchema
>

export const ClickStackHeatmapSeriesChartConfigSchema = Type.Object(
  {
    displayType: Type.Literal('heatmap', {
      description: 'Display type discriminator. Must be "heatmap" for heatmap tiles.',
      examples: ['heatmap'],
    }),
    heatmapMode: Type.Literal('series', {
      description: 'Heatmap mode. Must be "series" for series heatmaps.',
      examples: ['series'],
    }),
    sourceId: Type.String({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    select: Type.Array(ClickStackSelectItemSchema, {
      description: 'Exactly one aggregated value used to color each cell.',
    }),
    groupBy: Type.Optional(
      Type.String({
        description: 'Field expression to group results by (one row per group value).',
        examples: ['ServiceName'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
  },
  { ref: 'ClickStackHeatmapSeriesChartConfig' },
)

export type ClickStackHeatmapSeriesChartConfig = Static<
  typeof ClickStackHeatmapSeriesChartConfigSchema
>

export const ClickStackHeatmapPromqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('promql', {
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
    sourceId: Type.String({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
    granularity: Type.Optional(
      Type.String({
        description:
          'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
        examples: ['5 minute'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    displayType: Type.Literal('heatmap', {
      description: 'Display as a heatmap.',
      examples: ['heatmap'],
    }),
    expressions: Type.Array(ClickStackPromqlRangeExpressionSchema, {
      description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
    }),
    heatmapMode: Type.Optional(
      Type.Union(
        [Type.Literal('distribution'), Type.Literal('series'), Type.Literal('histogram')],
        {
          description:
            '"distribution" buckets the values of all series over time, "series" draws one row per series, and "histogram" draws one row per Prometheus histogram bucket (series need an "le" label). Defaults to "distribution" when omitted.',
          examples: ['histogram'],
        },
      ),
    ),
    heatmapScaleType: Type.Optional(
      Type.Union([Type.Literal('log'), Type.Literal('linear')], {
        description: 'Y-axis scale of a distribution heatmap.',
        examples: ['log'],
      }),
    ),
    legendTemplate: Type.Optional(
      Type.String({
        description:
          "Template for row names of a series heatmap, using the series' Prometheus labels in double braces.",
        examples: ['{{job}}'],
      }),
    ),
  },
  { ref: 'ClickStackHeatmapPromqlChartConfig' },
)

export type ClickStackHeatmapPromqlChartConfig = Static<
  typeof ClickStackHeatmapPromqlChartConfigSchema
>

export const ClickStackHeatmapChartConfigSchema = Type.Union(
  [
    ClickStackHeatmapDistributionChartConfigSchema,
    ClickStackHeatmapSeriesChartConfigSchema,
    ClickStackHeatmapPromqlChartConfigSchema,
  ],
  { ref: 'ClickStackHeatmapChartConfig' },
)

export type ClickStackHeatmapChartConfig = Static<typeof ClickStackHeatmapChartConfigSchema>

export const ClickStackSearchChartConfigSchema = Type.Object(
  {
    displayType: Type.Literal('search', {
      description: 'Display type discriminator. Must be "search" for search/log viewer tiles.',
      examples: ['search'],
    }),
    sourceId: Type.String({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    select: Type.String({
      description: 'Comma-separated list of expressions to display.',
      examples: ['timestamp, level, message'],
    }),
    where: Type.Optional(
      Type.String({
        description: 'Filter condition for the search (syntax depends on whereLanguage).',
        examples: ['level:error'],
      }),
    ),
    whereLanguage: Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
      description: 'Query language for the where clause.',
    }),
  },
  { ref: 'ClickStackSearchChartConfig' },
)

export type ClickStackSearchChartConfig = Static<typeof ClickStackSearchChartConfigSchema>

export const ClickStackEventPatternsChartConfigSchema = Type.Object(
  {
    displayType: Type.Literal('event_patterns', {
      description: 'Display type discriminator. Must be "event_patterns" for pattern mining tiles.',
      examples: ['event_patterns'],
    }),
    sourceId: Type.String({
      description:
        'ID of the data source to mine patterns from, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    select: Type.Optional(
      Type.String({
        description:
          'Column or expression to mine patterns from. Leave empty to use the source default (Body for logs, SpanName for traces).',
        examples: ['Body'],
      }),
    ),
    where: Type.Optional(
      Type.String({
        description:
          'Filter condition for the pattern mining query (syntax depends on whereLanguage).',
        examples: ['level:error'],
      }),
    ),
    whereLanguage: Type.Optional(
      Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
        description: 'Query language for the where clause.',
      }),
    ),
  },
  { ref: 'ClickStackEventPatternsChartConfig' },
)

export type ClickStackEventPatternsChartConfig = Static<
  typeof ClickStackEventPatternsChartConfigSchema
>

export const ClickStackMarkdownChartConfigSchema = Type.Object(
  {
    displayType: Type.Literal('markdown', {
      description: 'Display type discriminator. Must be "markdown" for markdown text tiles.',
      examples: ['markdown'],
    }),
    markdown: Type.Optional(
      Type.String({
        description: 'Markdown content to render inside the tile.',
        examples: ['# Dashboard Title\n\nThis is a markdown widget.'],
      }),
    ),
  },
  { ref: 'ClickStackMarkdownChartConfig' },
)

export type ClickStackMarkdownChartConfig = Static<typeof ClickStackMarkdownChartConfigSchema>

export const ClickStackTableRawSqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('sql', {
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
    connectionId: Type.String({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
    sqlTemplate: Type.String({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
    sourceId: Type.Optional(
      Type.String({
        description:
          'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
        examples: ['65f5e4a3b9e77c001a567890'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    displayType: Type.Literal('table', {
      description: 'Display as a table chart.',
      examples: ['table'],
    }),
    onClick: Type.Optional(ClickStackOnClickSchema),
  },
  { ref: 'ClickStackTableRawSqlChartConfig' },
)

export type ClickStackTableRawSqlChartConfig = Static<typeof ClickStackTableRawSqlChartConfigSchema>

export const ClickStackPieRawSqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('sql', {
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
    connectionId: Type.String({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
    sqlTemplate: Type.String({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
    sourceId: Type.Optional(
      Type.String({
        description:
          'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
        examples: ['65f5e4a3b9e77c001a567890'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    displayType: Type.Literal('pie', { description: 'Display as a pie chart.', examples: ['pie'] }),
  },
  { ref: 'ClickStackPieRawSqlChartConfig' },
)

export type ClickStackPieRawSqlChartConfig = Static<typeof ClickStackPieRawSqlChartConfigSchema>

export const ClickStackCategoricalBarRawSqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('sql', {
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
    connectionId: Type.String({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
    sqlTemplate: Type.String({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
    sourceId: Type.Optional(
      Type.String({
        description:
          'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
        examples: ['65f5e4a3b9e77c001a567890'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    displayType: Type.Literal('bar', {
      description: 'Display as a categorical bar chart.',
      examples: ['bar'],
    }),
  },
  { ref: 'ClickStackCategoricalBarRawSqlChartConfig' },
)

export type ClickStackCategoricalBarRawSqlChartConfig = Static<
  typeof ClickStackCategoricalBarRawSqlChartConfigSchema
>

export const ClickStackTablePromqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('promql', {
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
    sourceId: Type.String({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
    granularity: Type.Optional(
      Type.String({
        description:
          'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
        examples: ['5 minute'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    displayType: Type.Literal('table', {
      description: 'Display as a table chart.',
      examples: ['table'],
    }),
    expressions: Type.Array(ClickStackPromqlInstantExpressionSchema, {
      description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
    }),
  },
  { ref: 'ClickStackTablePromqlChartConfig' },
)

export type ClickStackTablePromqlChartConfig = Static<typeof ClickStackTablePromqlChartConfigSchema>

export const ClickStackPiePromqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('promql', {
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
    sourceId: Type.String({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
    granularity: Type.Optional(
      Type.String({
        description:
          'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
        examples: ['5 minute'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    displayType: Type.Literal('pie', { description: 'Display as a pie chart.', examples: ['pie'] }),
    expressions: Type.Array(ClickStackPromqlReducibleExpressionSchema, {
      description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
    }),
    legendTemplate: Type.Optional(
      Type.String({
        description:
          "Template for slice names, using the series' Prometheus labels in double braces.",
        examples: ['{{job}}'],
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of slices (top-N by value), at most 500. Omit or set 0 to show up to 500.',
        examples: [10],
      }),
    ),
  },
  { ref: 'ClickStackPiePromqlChartConfig' },
)

export type ClickStackPiePromqlChartConfig = Static<typeof ClickStackPiePromqlChartConfigSchema>

export const ClickStackCategoricalBarPromqlChartConfigSchema = Type.Object(
  {
    configType: Type.Literal('promql', {
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
    sourceId: Type.String({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
    granularity: Type.Optional(
      Type.String({
        description:
          'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
        examples: ['5 minute'],
      }),
    ),
    numberFormat: Type.Optional(ClickStackNumberFormatSchema),
    displayType: Type.Literal('bar', {
      description: 'Display as a categorical bar chart.',
      examples: ['bar'],
    }),
    expressions: Type.Array(ClickStackPromqlReducibleExpressionSchema, {
      description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
    }),
    legendTemplate: Type.Optional(
      Type.String({
        description:
          "Template for bar names, using the series' Prometheus labels in double braces.",
        examples: ['{{job}}'],
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of bars (top-N by value), at most 500. Omit or set 0 to show up to 500.',
        examples: [10],
      }),
    ),
  },
  { ref: 'ClickStackCategoricalBarPromqlChartConfig' },
)

export type ClickStackCategoricalBarPromqlChartConfig = Static<
  typeof ClickStackCategoricalBarPromqlChartConfigSchema
>

export const ClickStackTableChartConfigSchema = Type.Union(
  [
    ClickStackTableBuilderChartConfigSchema,
    ClickStackTableRawSqlChartConfigSchema,
    ClickStackTablePromqlChartConfigSchema,
  ],
  { ref: 'ClickStackTableChartConfig' },
)

export type ClickStackTableChartConfig = Static<typeof ClickStackTableChartConfigSchema>

export const ClickStackPieChartConfigSchema = Type.Union(
  [
    ClickStackPieBuilderChartConfigSchema,
    ClickStackPieRawSqlChartConfigSchema,
    ClickStackPiePromqlChartConfigSchema,
  ],
  { ref: 'ClickStackPieChartConfig' },
)

export type ClickStackPieChartConfig = Static<typeof ClickStackPieChartConfigSchema>

export const ClickStackCategoricalBarChartConfigSchema = Type.Union(
  [
    ClickStackCategoricalBarBuilderChartConfigSchema,
    ClickStackCategoricalBarRawSqlChartConfigSchema,
    ClickStackCategoricalBarPromqlChartConfigSchema,
  ],
  { ref: 'ClickStackCategoricalBarChartConfig' },
)

export type ClickStackCategoricalBarChartConfig = Static<
  typeof ClickStackCategoricalBarChartConfigSchema
>

export const ClickStackTileConfigSchema = Type.Union(
  [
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
  ],
  { ref: 'ClickStackTileConfig' },
)

export type ClickStackTileConfig = Static<typeof ClickStackTileConfigSchema>

export const ClickStackDashboardContainerTabSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the tab within its container.',
      examples: ['errors'],
    }),
    title: Type.String({ description: 'Display title for the tab.', examples: ['Errors'] }),
  },
  { ref: 'ClickStackDashboardContainerTab' },
)

export type ClickStackDashboardContainerTab = Static<typeof ClickStackDashboardContainerTabSchema>

export const ClickStackDashboardContainerSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the container within the dashboard.',
      examples: ['service-health'],
    }),
    title: Type.String({
      description: 'Display title for the container.',
      examples: ['Service Health'],
    }),
    collapsed: Type.Boolean({
      description: 'Persisted default collapse state. Per-viewer state lives in the URL.',
      examples: [false],
    }),
    collapsible: Type.Optional(
      Type.Boolean({ description: 'Whether the user can collapse the group.', examples: [true] }),
    ),
    bordered: Type.Optional(
      Type.Boolean({
        description: 'Whether to show a visual border around the group.',
        examples: [true],
      }),
    ),
    tabs: Type.Optional(
      Type.Array(ClickStackDashboardContainerTabSchema, {
        description:
          'Optional tabs. 2+ entries renders a tab bar; 0-1 entries renders a plain group header. Tiles join a tab via tabId.',
      }),
    ),
  },
  { ref: 'ClickStackDashboardContainer' },
)

export type ClickStackDashboardContainer = Static<typeof ClickStackDashboardContainerSchema>

export const ClickStackTileOutputSchema = Type.Object(
  {
    name: Type.String({ description: 'Display name for the tile', examples: ['Error Rate'] }),
    x: Type.Integer({ description: 'Horizontal position in the grid (0-based)', examples: [0] }),
    y: Type.Integer({ description: 'Vertical position in the grid (0-based)', examples: [0] }),
    w: Type.Integer({ description: 'Width in grid units', examples: [6] }),
    h: Type.Integer({ description: 'Height in grid units', examples: [3] }),
    config: Type.Optional(ClickStackTileConfigSchema),
    containerId: Type.Optional(
      Type.String({
        description:
          'References a DashboardContainer by id. Tiles without containerId render in the default ungrouped area.',
        examples: ['service-health'],
      }),
    ),
    tabId: Type.Optional(
      Type.String({
        description:
          "References a tab inside the tile's container by id. Requires containerId to be set, and the container to declare a matching tab.",
        examples: ['errors'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Short explanation of the tile, shown as a tooltip next to its name.',
        examples: ['Share of API requests that returned a 5xx response.'],
      }),
    ),
    id: Type.String({
      description: 'Unique tile ID assigned by the server.',
      examples: ['65f5e4a3b9e77c001a901234'],
    }),
  },
  { ref: 'ClickStackTileOutput' },
)

export type ClickStackTileOutput = Static<typeof ClickStackTileOutputSchema>

export const ClickStackTileInputSchema = Type.Object(
  {
    name: Type.String({ description: 'Display name for the tile', examples: ['Error Rate'] }),
    x: Type.Integer({ description: 'Horizontal position in the grid (0-based)', examples: [0] }),
    y: Type.Integer({ description: 'Vertical position in the grid (0-based)', examples: [0] }),
    w: Type.Integer({ description: 'Width in grid units', examples: [6] }),
    h: Type.Integer({ description: 'Height in grid units', examples: [3] }),
    config: Type.Optional(ClickStackTileConfigSchema),
    containerId: Type.Optional(
      Type.String({
        description:
          'References a DashboardContainer by id. Tiles without containerId render in the default ungrouped area.',
        examples: ['service-health'],
      }),
    ),
    tabId: Type.Optional(
      Type.String({
        description:
          "References a tab inside the tile's container by id. Requires containerId to be set, and the container to declare a matching tab.",
        examples: ['errors'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Short explanation of the tile, shown as a tooltip next to its name.',
        examples: ['Share of API requests that returned a 5xx response.'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Optional tile ID. Omit to generate a new ID.',
        examples: ['65f5e4a3b9e77c001a901234'],
      }),
    ),
    asRatio: Type.Optional(
      Type.Boolean({
        description:
          'Display two series as a ratio (series[0] / series[1]). Only applicable when providing "series". Deprecated in favor of "config.asRatio".',
        examples: [false],
        deprecated: true,
      }),
    ),
    series: Type.Optional(
      Type.Array(ClickStackDashboardChartSeriesSchema, {
        description:
          'Data series to display in this tile (all must be the same type). Deprecated; use "config" instead.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'ClickStackTileInput' },
)

export type ClickStackTileInput = Static<typeof ClickStackTileInputSchema>

export const ClickStackQueryExpressionFilterInputSchema = Type.Object(
  {
    type: Type.Literal('QUERY_EXPRESSION', {
      description: 'Filter type discriminator. Must be "QUERY_EXPRESSION".',
      examples: ['QUERY_EXPRESSION'],
    }),
    name: Type.String({
      description: 'Display name for the dashboard filter key',
      examples: ['Environment'],
    }),
    expression: Type.String({
      description:
        'SQL expression used when querying values for this filter, and when applying this dashboard filter to tiles.',
      examples: ['environment'],
    }),
    sourceId: Type.String({
      description:
        'Source ID this dashboard filter key applies to, or `$name` of a DATA_SOURCE filter on the dashboard',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    sourceMetricType: Type.Optional(
      Type.Union(
        [
          Type.Literal('sum'),
          Type.Literal('gauge'),
          Type.Literal('histogram'),
          Type.Literal('summary'),
          Type.Literal('exponential histogram'),
        ],
        { description: 'Metric type when source is metrics', examples: ['gauge'] },
      ),
    ),
    where: Type.Optional(
      Type.String({
        description:
          'Optional WHERE condition to scope which rows this filter key reads values from',
        examples: ['ServiceName:api'],
      }),
    ),
    whereLanguage: Type.Optional(
      Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
        description: 'Language of the where condition',
        examples: ['lucene'],
      }),
    ),
    appliesToSourceIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional list of source IDs this filter applies to. Omit or provide an empty array to apply the filter to ALL tiles regardless of source. A non-empty array restricts the filter to only tiles whose source ID is in the list; tiles using other sources are not affected by the selected filter value(s). Scopes the broadcast condition only, so a non-empty array is rejected when isBroadcastEnabled is false, and is omitted from responses for such a filter.',
        examples: [['65f5e4a3b9e77c001a111111']],
      }),
    ),
    isBroadcastEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the selected value is applied as a filter condition on every builder tile this filter applies to (see appliesToSourceIds), and every raw sql tile using the $__filters macro. Omitting the field means enabled.',
        examples: [false],
      }),
    ),
    isVariableEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the selected value is exposed to tile queries as a dashboard variable named by variableName. Tiles may reference it as `$variableName` or using the (preferred) `$__filter($<variableName>)` and `$__conditionalAll(<condition>, $<variableName>)` macros.',
        examples: [true],
      }),
    ),
    variableName: Type.Optional(
      Type.String({
        description:
          "Token tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed, so a variable-enabled filter whose name derives nothing usable must send this field explicitly. Variable names must be unique across a dashboard's variable-enabled filters. Names the variable only, so the field is rejected when isVariableEnabled is not true, and is omitted from responses for such a filter.",
        examples: ['environment'],
      }),
    ),
    minSelections: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
        examples: [1],
      }),
    ),
    isGlobalRequirement: Type.Optional(
      Type.Boolean({
        description:
          "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
        examples: [true],
      }),
    ),
    maxSelections: Type.Optional(
      Type.Literal(1, {
        description:
          'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
        examples: [1],
      }),
    ),
  },
  { ref: 'ClickStackQueryExpressionFilterInput' },
)

export type ClickStackQueryExpressionFilterInput = Static<
  typeof ClickStackQueryExpressionFilterInputSchema
>

export const ClickStackStaticListFilterInputSchema = Type.Object(
  {
    type: Type.Literal('STATIC_LIST', {
      description: 'Discriminator. Must be "STATIC_LIST".',
      examples: ['STATIC_LIST'],
    }),
    name: Type.String({
      description: 'Display name for the dashboard filter key',
      examples: ['Environment'],
    }),
    options: Type.Array(Type.String(), {
      description:
        "The values this filter's dropdown offers. Must be non-empty and free of duplicates.",
      examples: [['prod', 'staging', 'dev']],
    }),
    isBroadcastEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Must be false — there is no expression to broadcast. Omit it and it is false. Allowed values: false.',
        examples: [false],
      }),
    ),
    isVariableEnabled: Type.Optional(
      Type.Boolean({
        description:
          "Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`, or with the `$__filter(<expression>, $<variableName>)` and `$__conditionalAll(<condition>, $<variableName>)` macros. The one-argument `$__filter($<variableName>)` form renders the filter's own expression, which this kind of filter does not have, so it reports that the expression must be passed explicitly. Allowed values: true.",
        examples: [true],
      }),
    ),
    variableName: Type.Optional(
      Type.String({
        description:
          "Token tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed, so a variable-enabled filter whose name derives nothing usable must send this field explicitly. Variable names must be unique across a dashboard's variable-enabled filters. Names the variable only, so the field is rejected when isVariableEnabled is not true, and is omitted from responses for such a filter.",
        examples: ['environment'],
      }),
    ),
    minSelections: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
        examples: [1],
      }),
    ),
    isGlobalRequirement: Type.Optional(
      Type.Boolean({
        description:
          "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
        examples: [true],
      }),
    ),
    maxSelections: Type.Optional(
      Type.Literal(1, {
        description:
          'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
        examples: [1],
      }),
    ),
  },
  { ref: 'ClickStackStaticListFilterInput' },
)

export type ClickStackStaticListFilterInput = Static<typeof ClickStackStaticListFilterInputSchema>

export const ClickStackPrometheusLabelFilterInputSchema = Type.Object(
  {
    type: Type.Literal('PROMETHEUS_LABEL', {
      description: 'Discriminator. Must be "PROMETHEUS_LABEL".',
      examples: ['PROMETHEUS_LABEL'],
    }),
    name: Type.String({ description: 'Display name for the dashboard filter', examples: ['Pod'] }),
    sourceId: Type.String({
      description: 'Id of the PromQL source the label values are read from.',
      examples: ['65f5e4a3b9e77c001a123456'],
    }),
    label: Type.String({
      description: 'Label whose values populate the dropdown. Use "__name__" to list metric names.',
      examples: ['pod'],
    }),
    match: Type.Optional(
      Type.String({
        description:
          'Optional Prometheus series selector narrowing which series the label values are read from.',
        examples: ['up{job="api"}'],
      }),
    ),
    isBroadcastEnabled: Type.Optional(
      Type.Boolean({
        description: 'Must be false or omitted. Allowed values: false.',
        examples: [false],
      }),
    ),
    isVariableEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
        examples: [true],
      }),
    ),
    variableName: Type.Optional(
      Type.String({
        description:
          "Token that tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Variable names must be unique across a dashboard's variable-enabled filters.",
        examples: ['pod'],
      }),
    ),
    minSelections: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
        examples: [1],
      }),
    ),
    isGlobalRequirement: Type.Optional(
      Type.Boolean({
        description:
          "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
        examples: [true],
      }),
    ),
    maxSelections: Type.Optional(
      Type.Literal(1, {
        description:
          'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
        examples: [1],
      }),
    ),
  },
  { ref: 'ClickStackPrometheusLabelFilterInput' },
)

export type ClickStackPrometheusLabelFilterInput = Static<
  typeof ClickStackPrometheusLabelFilterInputSchema
>

export const ClickStackSourceFilterInputSchema = Type.Object(
  {
    type: Type.Literal('SOURCE_FILTER', {
      description: 'Discriminator. Must be "SOURCE_FILTER".',
      examples: ['SOURCE_FILTER'],
    }),
    name: Type.String({
      description: 'Display name for the dashboard filter',
      examples: ['Cluster'],
    }),
    sourceId: Type.String({
      description:
        'Id of the source whose filterSettings declares this column. Read filterSettings from GET /api/v2/sources to see which columns a source declares.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
    expression: Type.String({
      description:
        "Column this filter selects values for. Must match one of the source's filterSettings.columns[].name values, and is the expression the selection is broadcast on.",
      examples: ['cluster'],
    }),
    appliesToSourceIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional list of source IDs this filter broadcasts to. Omit or provide an empty array to apply the selection to ALL tiles regardless of source; a non-empty array restricts it to tiles whose source ID is in the list.',
        examples: [['65f5e4a3b9e77c001a111111']],
      }),
    ),
    isBroadcastEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Must be true if provided, and is true when omitted — a source filter should always broadcast to at least its own source. Allowed values: true.',
        examples: [true],
      }),
    ),
    isVariableEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
        examples: [true],
      }),
    ),
    variableName: Type.String({
      description:
        "Token that tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Variable names must be unique across a dashboard's variable-enabled filters.",
      examples: ['cluster'],
    }),
    minSelections: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
        examples: [1],
      }),
    ),
    isGlobalRequirement: Type.Optional(
      Type.Boolean({
        description:
          "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
        examples: [true],
      }),
    ),
    maxSelections: Type.Optional(
      Type.Literal(1, {
        description:
          'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
        examples: [1],
      }),
    ),
  },
  { ref: 'ClickStackSourceFilterInput' },
)

export type ClickStackSourceFilterInput = Static<typeof ClickStackSourceFilterInputSchema>

export const ClickStackDataSourceFilterInputSchema = Type.Object(
  {
    type: Type.Literal('DATA_SOURCE', {
      description: 'Filter type discriminator. Must be "DATA_SOURCE".',
      examples: ['DATA_SOURCE'],
    }),
    name: Type.String({
      description: "Display name of the variable's dropdown",
      examples: ['Logs source'],
    }),
    variableName: Type.Optional(
      Type.String({
        description:
          'Token tiles and filters reference the selected source by, as `$variableName`.',
        examples: ['logs'],
      }),
    ),
    isGlobalRequirement: Type.Optional(
      Type.Boolean({
        description:
          'Blocks every tile on the dashboard until a value is selected. False (the default) blocks only the tiles that reference the variable.',
        examples: [true],
      }),
    ),
    minSelections: Type.Optional(
      Type.Literal(1, {
        description: 'Must be 1 if provided. The variable always requires a selection.',
        examples: [1],
      }),
    ),
    maxSelections: Type.Optional(
      Type.Literal(1, {
        description: 'Must be 1 if provided. The variable is always single-select.',
        examples: [1],
      }),
    ),
    isBroadcastEnabled: Type.Optional(
      Type.Boolean({
        description: 'Must be false or omitted. Allowed values: false.',
        examples: [false],
      }),
    ),
    isVariableEnabled: Type.Optional(
      Type.Boolean({
        description: 'Must be true if provided, and is true when omitted. Allowed values: true.',
        examples: [true],
      }),
    ),
    allowedSourceKinds: Type.Array(Type.String(), {
      description:
        'Kinds of sources offered. A field can reference the variable if it accepts at least one listed kind. A tile whose selected source is a kind it cannot use shows an error instead of running.',
      examples: [['log']],
    }),
    connectionId: Type.Optional(
      Type.String({
        description:
          'Optional connection the offered sources are limited to: a connection ID, or `$name` of a CONNECTION filter on the dashboard.',
        examples: ['$conn'],
      }),
    ),
  },
  { ref: 'ClickStackDataSourceFilterInput' },
)

export type ClickStackDataSourceFilterInput = Static<typeof ClickStackDataSourceFilterInputSchema>

export const ClickStackConnectionFilterInputSchema = Type.Object(
  {
    type: Type.Literal('CONNECTION', {
      description: 'Filter type discriminator. Must be "CONNECTION".',
      examples: ['CONNECTION'],
    }),
    name: Type.String({
      description: "Display name of the variable's dropdown",
      examples: ['Connection'],
    }),
    variableName: Type.Optional(
      Type.String({
        description:
          'Token raw SQL tiles reference the selected connection by, as `$variableName`.',
        examples: ['conn'],
      }),
    ),
    isGlobalRequirement: Type.Optional(
      Type.Boolean({
        description:
          'Blocks every tile on the dashboard until a value is selected. False (the default) blocks only the tiles that reference the variable.',
        examples: [true],
      }),
    ),
    minSelections: Type.Optional(
      Type.Literal(1, {
        description: 'Must be 1 if provided. The variable always requires a selection.',
        examples: [1],
      }),
    ),
    maxSelections: Type.Optional(
      Type.Literal(1, {
        description: 'Must be 1 if provided. The variable is always single-select.',
        examples: [1],
      }),
    ),
    isBroadcastEnabled: Type.Optional(
      Type.Boolean({
        description: 'Must be false or omitted. Allowed values: false.',
        examples: [false],
      }),
    ),
    isVariableEnabled: Type.Optional(
      Type.Boolean({
        description: 'Must be true if provided, and is true when omitted. Allowed values: true.',
        examples: [true],
      }),
    ),
  },
  { ref: 'ClickStackConnectionFilterInput' },
)

export type ClickStackConnectionFilterInput = Static<typeof ClickStackConnectionFilterInputSchema>

export const ClickStackSqlQueryFilterInputSchema = Type.Object(
  {
    type: Type.Literal('SQL_QUERY', {
      description: 'Discriminator. Must be "SQL_QUERY".',
      examples: ['SQL_QUERY'],
    }),
    name: Type.String({
      description: 'Display name for the dashboard filter',
      examples: ['Environment'],
    }),
    connectionId: Type.String({
      description:
        'ClickHouse connection the query runs on: a connection ID, or `$name` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
    sourceId: Type.Optional(
      Type.String({
        description:
          'Optional Log, Trace, Session, or Metric source on the same connection, or `$name` of a DATA_SOURCE filter on this dashboard. Lets `sqlTemplate` use `$__sourceTable` and `$__filters`.',
        examples: ['65f5e4a3b9e77c001a345678'],
      }),
    ),
    sqlTemplate: Type.String({
      description:
        "Query whose first column populates the dropdown. May use the time macros and other filters' variables. `$__sourceTable` and `$__filters` need a `sourceId`; `$__filters` expands to the dashboard's broadcast filter selections for that source.",
      examples: ['SELECT DISTINCT env FROM default.envs ORDER BY env'],
    }),
    isBroadcastEnabled: Type.Optional(
      Type.Boolean({
        description: 'Must be false or omitted. Allowed values: false.',
        examples: [false],
      }),
    ),
    isVariableEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
        examples: [true],
      }),
    ),
    variableName: Type.Optional(
      Type.String({
        description:
          "Token that tiles reference this filter's selected value by, as `$variableName`. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Must be unique across a dashboard's variable-enabled filters.",
        examples: ['env'],
      }),
    ),
    minSelections: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Set to 1 to make the filter required.',
        examples: [1],
      }),
    ),
    isGlobalRequirement: Type.Optional(
      Type.Boolean({
        description:
          "Widens a required filter's block to every tile on the dashboard. Ignored unless minSelections is 1.",
        examples: [true],
      }),
    ),
    maxSelections: Type.Optional(
      Type.Literal(1, { description: 'Set to 1 to make the filter single-select.', examples: [1] }),
    ),
  },
  { ref: 'ClickStackSqlQueryFilterInput' },
)

export type ClickStackSqlQueryFilterInput = Static<typeof ClickStackSqlQueryFilterInputSchema>

export const ClickStackAdhocFilterInputSchema = Type.Object(
  {
    type: Type.Literal('ADHOC', {
      description: 'Discriminator. Must be "ADHOC".',
      examples: ['ADHOC'],
    }),
    name: Type.String({
      description: 'Display name for the dashboard filter',
      examples: ['Conditions'],
    }),
    sourceType: Type.String({
      description:
        "The kind of sources the filter reads keys from and applies to: Log, Trace, or Session sources for sql, PromQL sources for promql. Allowed values: 'sql', 'promql'.",
      examples: ['sql'],
    }),
    sources: Type.Array(Type.String(), {
      description:
        'IDs of the sources whose keys and values the filter suggests, all of sourceType, or `$name` of data source variables.',
      examples: [['65f5e4a3b9e77c001a111111']],
    }),
    where: Type.Optional(
      Type.String({
        description:
          "Optional condition narrowing the rows keys and values are suggested from. Never applied to tiles. May reference the dashboard's variables. sql filters only: rejected when sourceType is promql.",
        examples: ['ServiceName:api'],
      }),
    ),
    whereLanguage: Type.Optional(
      Type.String({
        description:
          "Language of the where condition. Rejected when sourceType is promql. Allowed values: 'sql', 'lucene'.",
        examples: ['lucene'],
      }),
    ),
    appliesToSourceIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "IDs of the sources whose tiles the conditions apply to, all of sourceType, or `$name` of data source variables. Omit or send an empty array to apply to the tiles of the filter's sources.",
        examples: [['65f5e4a3b9e77c001a111111']],
      }),
    ),
    isBroadcastEnabled: Type.Optional(
      Type.Boolean({
        description: 'Must be true or omitted. Allowed values: true.',
        examples: [true],
      }),
    ),
    isVariableEnabled: Type.Optional(
      Type.Boolean({
        description: 'Must be true or omitted. Allowed values: true.',
        examples: [true],
      }),
    ),
    variableName: Type.Optional(
      Type.String({
        description:
          "Unique name the filter's conditions are saved under, in savedFilterValues and the dashboard URL. Tiles can't reference it as a variable. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Must be unique across a dashboard's variable-enabled filters.",
        examples: ['conditions'],
      }),
    ),
  },
  { ref: 'ClickStackAdhocFilterInput' },
)

export type ClickStackAdhocFilterInput = Static<typeof ClickStackAdhocFilterInputSchema>

export const ClickStackFilterInputSchema = Type.Union(
  [
    ClickStackQueryExpressionFilterInputSchema,
    ClickStackStaticListFilterInputSchema,
    ClickStackPrometheusLabelFilterInputSchema,
    ClickStackSourceFilterInputSchema,
    ClickStackDataSourceFilterInputSchema,
    ClickStackConnectionFilterInputSchema,
    ClickStackSqlQueryFilterInputSchema,
    ClickStackAdhocFilterInputSchema,
  ],
  { ref: 'ClickStackFilterInput' },
)

export type ClickStackFilterInput = Static<typeof ClickStackFilterInputSchema>

export const ClickStackQueryExpressionFilterSchema = Type.Intersect(
  [
    ClickStackQueryExpressionFilterInputSchema,
    Type.Object({ id: Type.String({ description: 'Unique dashboard filter key ID' }) }),
  ],
  { ref: 'ClickStackQueryExpressionFilter' },
)

export type ClickStackQueryExpressionFilter = Static<typeof ClickStackQueryExpressionFilterSchema>

export const ClickStackStaticListFilterSchema = Type.Intersect(
  [
    ClickStackStaticListFilterInputSchema,
    Type.Object({ id: Type.String({ description: 'Unique dashboard filter key ID' }) }),
  ],
  { ref: 'ClickStackStaticListFilter' },
)

export type ClickStackStaticListFilter = Static<typeof ClickStackStaticListFilterSchema>

export const ClickStackPrometheusLabelFilterSchema = Type.Intersect(
  [
    ClickStackPrometheusLabelFilterInputSchema,
    Type.Object({ id: Type.String({ description: 'Unique dashboard filter key ID' }) }),
  ],
  { ref: 'ClickStackPrometheusLabelFilter' },
)

export type ClickStackPrometheusLabelFilter = Static<typeof ClickStackPrometheusLabelFilterSchema>

export const ClickStackSourceFilterSchema = Type.Intersect(
  [
    ClickStackSourceFilterInputSchema,
    Type.Object({ id: Type.String({ description: 'Unique dashboard filter key ID' }) }),
  ],
  { ref: 'ClickStackSourceFilter' },
)

export type ClickStackSourceFilter = Static<typeof ClickStackSourceFilterSchema>

export const ClickStackDataSourceFilterSchema = Type.Intersect(
  [
    ClickStackDataSourceFilterInputSchema,
    Type.Object({ id: Type.String({ description: 'Unique dashboard filter key ID' }) }),
  ],
  { ref: 'ClickStackDataSourceFilter' },
)

export type ClickStackDataSourceFilter = Static<typeof ClickStackDataSourceFilterSchema>

export const ClickStackConnectionFilterSchema = Type.Intersect(
  [
    ClickStackConnectionFilterInputSchema,
    Type.Object({ id: Type.String({ description: 'Unique dashboard filter key ID' }) }),
  ],
  { ref: 'ClickStackConnectionFilter' },
)

export type ClickStackConnectionFilter = Static<typeof ClickStackConnectionFilterSchema>

export const ClickStackSqlQueryFilterSchema = Type.Intersect(
  [
    ClickStackSqlQueryFilterInputSchema,
    Type.Object({ id: Type.String({ description: 'Unique dashboard filter key ID' }) }),
  ],
  { ref: 'ClickStackSqlQueryFilter' },
)

export type ClickStackSqlQueryFilter = Static<typeof ClickStackSqlQueryFilterSchema>

export const ClickStackAdhocFilterSchema = Type.Intersect(
  [
    ClickStackAdhocFilterInputSchema,
    Type.Object({ id: Type.String({ description: 'Unique dashboard filter key ID' }) }),
  ],
  { ref: 'ClickStackAdhocFilter' },
)

export type ClickStackAdhocFilter = Static<typeof ClickStackAdhocFilterSchema>

export const ClickStackFilterSchema = Type.Union(
  [
    ClickStackQueryExpressionFilterSchema,
    ClickStackStaticListFilterSchema,
    ClickStackPrometheusLabelFilterSchema,
    ClickStackSourceFilterSchema,
    ClickStackDataSourceFilterSchema,
    ClickStackConnectionFilterSchema,
    ClickStackSqlQueryFilterSchema,
    ClickStackAdhocFilterSchema,
  ],
  { ref: 'ClickStackFilter' },
)

export type ClickStackFilter = Static<typeof ClickStackFilterSchema>

export const ClickStackCreateDashboardRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Dashboard name.', examples: ['New Dashboard'] }),
    tiles: Type.Array(ClickStackTileInputSchema, {
      description: 'List of tiles/charts to include in the dashboard.',
    }),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags for organizing and filtering dashboards.',
        examples: [['development']],
      }),
    ),
    filters: Type.Optional(
      Type.Array(ClickStackFilterInputSchema, {
        description:
          'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
      }),
    ),
    savedQuery: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional default dashboard query to persist on the dashboard.',
          examples: ["service.name = 'api'"],
        }),
        Type.Null(),
      ]),
    ),
    savedQueryLanguage: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
          description: 'Query language used by savedQuery.',
          examples: ['sql'],
        }),
        Type.Null(),
      ]),
    ),
    savedFilterValues: Type.Optional(
      Type.Array(ClickStackSavedFilterValueSchema, {
        description: 'Optional default dashboard filter values to persist on the dashboard.',
      }),
    ),
    containers: Type.Optional(
      Type.Array(ClickStackDashboardContainerSchema, {
        description:
          'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
      }),
    ),
  },
  { ref: 'ClickStackCreateDashboardRequest' },
)

export type ClickStackCreateDashboardRequest = Static<typeof ClickStackCreateDashboardRequestSchema>

export const ClickStackValidateDashboardErrorSchema = Type.Object(
  {
    path: Type.String({
      description: 'Dot-separated field path, or empty string for top-level errors.',
      examples: ['tiles.0.config'],
    }),
    message: Type.String({
      description: 'Human-readable error description.',
      examples: ['Required'],
    }),
  },
  { ref: 'ClickStackValidateDashboardError' },
)

export type ClickStackValidateDashboardError = Static<typeof ClickStackValidateDashboardErrorSchema>

export const ClickStackValidateDashboardResponseNormalizedSchema = Type.Object(
  {},
  { ref: 'ClickStackValidateDashboardResponseNormalized' },
)

export type ClickStackValidateDashboardResponseNormalized = Static<
  typeof ClickStackValidateDashboardResponseNormalizedSchema
>

export const ClickStackValidateDashboardResponseSchema = Type.Object(
  {
    valid: Type.Boolean({ description: 'True when the body passes all validation rules.' }),
    errors: Type.Array(ClickStackValidateDashboardErrorSchema, {
      description: 'Validation errors. Empty when valid is true.',
    }),
    normalized: Type.Union([ClickStackValidateDashboardResponseNormalizedSchema, Type.Null()]),
  },
  { ref: 'ClickStackValidateDashboardResponse' },
)

export type ClickStackValidateDashboardResponse = Static<
  typeof ClickStackValidateDashboardResponseSchema
>

export const ClickStackUpdateDashboardRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Dashboard name.', examples: ['Updated Dashboard Name'] }),
    tiles: Type.Array(ClickStackTileInputSchema, {
      description:
        'Full list of tiles for the dashboard. Existing tiles are matched by ID; tiles with an ID that does not match an existing tile will be assigned a new generated ID.',
    }),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags for organizing and filtering dashboards.',
        examples: [['production', 'updated']],
      }),
    ),
    filters: Type.Optional(
      Type.Array(ClickStackFilterSchema, {
        description:
          'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
      }),
    ),
    savedQuery: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional default dashboard query to persist on the dashboard.',
          examples: ["service.name = 'api'"],
        }),
        Type.Null(),
      ]),
    ),
    savedQueryLanguage: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
          description: 'Query language used by savedQuery.',
          examples: ['sql'],
        }),
        Type.Null(),
      ]),
    ),
    savedFilterValues: Type.Optional(
      Type.Array(ClickStackSavedFilterValueSchema, {
        description: 'Optional default dashboard filter values to persist on the dashboard.',
      }),
    ),
    containers: Type.Optional(
      Type.Array(ClickStackDashboardContainerSchema, {
        description:
          'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
      }),
    ),
  },
  { ref: 'ClickStackUpdateDashboardRequest' },
)

export type ClickStackUpdateDashboardRequest = Static<typeof ClickStackUpdateDashboardRequestSchema>

export const ClickStackDashboardResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Dashboard ID', examples: ['65f5e4a3b9e77c001a567890'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Dashboard name', examples: ['Service Overview'] }),
    ),
    tiles: Type.Optional(
      Type.Array(ClickStackTileOutputSchema, {
        description: 'List of tiles/charts in the dashboard',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags for organizing and filtering dashboards',
        examples: [['production', 'monitoring']],
      }),
    ),
    filters: Type.Optional(
      Type.Array(ClickStackFilterSchema, {
        description:
          'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
      }),
    ),
    savedQuery: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional default dashboard query restored when loading the dashboard.',
          examples: ["service.name = 'api'"],
        }),
        Type.Null(),
      ]),
    ),
    savedQueryLanguage: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
          description: 'Query language used by savedQuery.',
          examples: ['sql'],
        }),
        Type.Null(),
      ]),
    ),
    savedFilterValues: Type.Optional(
      Type.Array(ClickStackSavedFilterValueSchema, {
        description:
          'Optional default dashboard filter values restored when loading the dashboard.',
      }),
    ),
    containers: Type.Optional(
      Type.Array(ClickStackDashboardContainerSchema, {
        description:
          'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
      }),
    ),
  },
  { ref: 'ClickStackDashboardResponse' },
)

export type ClickStackDashboardResponse = Static<typeof ClickStackDashboardResponseSchema>

export const ClickStackMongoDBCASLPermissionConditionsSchema = Type.Object(
  {},
  {
    ref: 'ClickStackMongoDBCASLPermissionConditions',
    additionalProperties: Type.Union([
      Type.String(),
      Type.Object({ $regex: Type.String(), $options: Type.Optional(Type.String()) }),
    ]),
  },
)

export type ClickStackMongoDBCASLPermissionConditions = Static<
  typeof ClickStackMongoDBCASLPermissionConditionsSchema
>

export const ClickStackMongoDBCASLPermissionSchema = Type.Object(
  {
    action: Type.Union(
      [
        Type.Literal('create'),
        Type.Literal('read'),
        Type.Literal('update'),
        Type.Literal('delete'),
        Type.Literal('manage'),
      ],
      { description: 'The action this permission grants or denies.', examples: ['read'] },
    ),
    subject: Type.Union(
      [
        Type.Literal('Alert'),
        Type.Literal('Connection'),
        Type.Literal('Dashboard'),
        Type.Literal('SavedSearch'),
        Type.Literal('Source'),
        Type.Literal('Team'),
        Type.Literal('User'),
        Type.Literal('Webhook'),
        Type.Literal('Role'),
        Type.Literal('Notebook'),
        Type.Literal('SchemaMigration'),
        Type.Literal('App'),
        Type.Literal('all'),
      ],
      { description: 'The resource the action applies to.', examples: ['Dashboard'] },
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional CASL field restriction limiting the rule to specific fields.',
      }),
    ),
    inverted: Type.Optional(
      Type.Boolean({
        description: 'When true, the rule denies rather than grants the action.',
        examples: [false],
      }),
    ),
    integration: Type.Literal('mongodb', {
      description: 'Scopes the permission to the application (MongoDB) data plane.',
      examples: ['mongodb'],
    }),
    conditions: Type.Optional(ClickStackMongoDBCASLPermissionConditionsSchema),
  },
  { ref: 'ClickStackMongoDBCASLPermission' },
)

export type ClickStackMongoDBCASLPermission = Static<typeof ClickStackMongoDBCASLPermissionSchema>

export const ClickStackClickHouseCASLPermissionConditionsFromSchema = Type.Object(
  {
    databaseName: Type.String({ description: '', examples: ['default'] }),
    tableName: Type.String({ description: '', examples: ['otel_logs'] }),
  },
  { ref: 'ClickStackClickHouseCASLPermissionConditionsFrom' },
)

export type ClickStackClickHouseCASLPermissionConditionsFrom = Static<
  typeof ClickStackClickHouseCASLPermissionConditionsFromSchema
>

export const ClickStackClickHouseCASLPermissionConditionsSchema = Type.Object(
  {
    connection: Type.String({
      description: 'ID of the connection the row policy applies to.',
      examples: ['507f1f77bcf86cd799439011'],
    }),
    from: ClickStackClickHouseCASLPermissionConditionsFromSchema,
    where: Type.String({
      description: 'The row-policy predicate, expressed in `whereLanguage`.',
      examples: ["ServiceName = 'checkout'"],
    }),
    whereLanguage: Type.Union([Type.Literal('sql'), Type.Literal('lucene')], {
      description: '',
      examples: ['sql'],
    }),
  },
  { ref: 'ClickStackClickHouseCASLPermissionConditions' },
)

export type ClickStackClickHouseCASLPermissionConditions = Static<
  typeof ClickStackClickHouseCASLPermissionConditionsSchema
>

export const ClickStackClickHouseCASLPermissionSchema = Type.Object(
  {
    action: Type.Union(
      [
        Type.Literal('create'),
        Type.Literal('read'),
        Type.Literal('update'),
        Type.Literal('delete'),
        Type.Literal('manage'),
      ],
      { description: 'The action this permission grants or denies.', examples: ['read'] },
    ),
    subject: Type.Union(
      [
        Type.Literal('Alert'),
        Type.Literal('Connection'),
        Type.Literal('Dashboard'),
        Type.Literal('SavedSearch'),
        Type.Literal('Source'),
        Type.Literal('Team'),
        Type.Literal('User'),
        Type.Literal('Webhook'),
        Type.Literal('Role'),
        Type.Literal('Notebook'),
        Type.Literal('SchemaMigration'),
        Type.Literal('App'),
        Type.Literal('all'),
      ],
      { description: 'The resource the action applies to.', examples: ['Dashboard'] },
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional CASL field restriction limiting the rule to specific fields.',
      }),
    ),
    inverted: Type.Optional(
      Type.Boolean({
        description: 'When true, the rule denies rather than grants the action.',
        examples: [false],
      }),
    ),
    integration: Type.Literal('clickhouse', {
      description: 'Scopes the permission to the ClickHouse data plane (row-level access).',
      examples: ['clickhouse'],
    }),
    conditions: Type.Optional(ClickStackClickHouseCASLPermissionConditionsSchema),
  },
  { ref: 'ClickStackClickHouseCASLPermission' },
)

export type ClickStackClickHouseCASLPermission = Static<
  typeof ClickStackClickHouseCASLPermissionSchema
>

export const ClickStackCASLPermissionSchema = Type.Union(
  [ClickStackMongoDBCASLPermissionSchema, ClickStackClickHouseCASLPermissionSchema],
  { ref: 'ClickStackCASLPermission' },
)

export type ClickStackCASLPermission = Static<typeof ClickStackCASLPermissionSchema>

export const ClickStackRoleSchema = Type.Object(
  {
    id: Type.String({ description: 'Role ID.', examples: ['507f1f77bcf86cd799439011'] }),
    name: Type.String({ description: 'Role name.', examples: ['Read Only'] }),
    description: Type.Optional(
      Type.String({
        description: 'Human-readable role description.',
        examples: ['Read-only access to all resources'],
      }),
    ),
    permissions: Type.Array(ClickStackCASLPermissionSchema, {
      description: 'The CASL permissions granted by this role.',
    }),
    isPredefined: Type.Boolean({
      description: 'Whether this is an immutable predefined/system role.',
      examples: [false],
    }),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Creation timestamp.',
        examples: ['2025-01-01T00:00:00.000Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Last update timestamp.',
        examples: ['2025-06-15T10:30:00.000Z'],
      }),
    ),
  },
  { ref: 'ClickStackRole' },
)

export type ClickStackRole = Static<typeof ClickStackRoleSchema>

export const ClickStackCreateRoleRequestSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Role name. Must be unique within the team and not collide with a predefined role.',
      examples: ['Deploy Bot'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'Human-readable role description.',
        examples: ['Manages dashboards via Terraform'],
      }),
    ),
    permissions: Type.Array(ClickStackCASLPermissionSchema, {
      description: 'The CASL permissions to grant to the role.',
    }),
  },
  { ref: 'ClickStackCreateRoleRequest' },
)

export type ClickStackCreateRoleRequest = Static<typeof ClickStackCreateRoleRequestSchema>

export const ClickStackUpdateRoleRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'New role name. Omit to leave the name unchanged.',
        examples: ['Deploy Bot'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'New role description.',
        examples: ['Manages dashboards via Terraform'],
      }),
    ),
    permissions: Type.Array(ClickStackCASLPermissionSchema, {
      description: 'The replacement set of CASL permissions for the role.',
    }),
  },
  { ref: 'ClickStackUpdateRoleRequest' },
)

export type ClickStackUpdateRoleRequest = Static<typeof ClickStackUpdateRoleRequestSchema>

export const ClickStackSavedSearchFilterSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('sql', {
        description: 'Always `sql`. Only SQL predicate filters render in the sidebar.',
        examples: ['sql'],
      }),
    ),
    condition: Type.String({
      description: 'SQL predicate applied to the search, in `<column> IN (...)` form.',
      examples: ["ServiceName IN ('checkout', 'payments')"],
    }),
  },
  { ref: 'ClickStackSavedSearchFilter' },
)

export type ClickStackSavedSearchFilter = Static<typeof ClickStackSavedSearchFilterSchema>

export const ClickStackSavedSearchSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique saved search ID. Server-generated.',
      examples: ['507f1f77bcf86cd799439011'],
    }),
    name: Type.String({
      description: 'Display name for the saved search.',
      examples: ['Production Errors'],
    }),
    sourceId: Type.String({
      description: 'ID of the source this saved search queries.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
    select: Type.Optional(
      Type.String({
        description:
          'Comma-separated list of column expressions to display. Empty uses the source default.',
        examples: ['Timestamp, ServiceName, Body'],
      }),
    ),
    where: Type.Optional(
      Type.String({
        description: 'Row filter expression. The language is controlled by whereLanguage.',
        examples: ['SeverityText:ERROR'],
      }),
    ),
    whereLanguage: Type.Optional(
      Type.Union([Type.Literal('lucene'), Type.Literal('sql')], {
        description: 'Language used for the where filter.',
        examples: ['lucene'],
      }),
    ),
    orderBy: Type.Optional(
      Type.String({
        description: 'ORDER BY expression. Empty uses the source default.',
        examples: ['Timestamp DESC'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags used to organize saved searches.',
        examples: [['production', 'errors']],
      }),
    ),
    filters: Type.Optional(
      Type.Array(ClickStackSavedSearchFilterSchema, {
        description: 'Structured pinned filters applied to the search.',
        examples: [['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}']],
      }),
    ),
    teamId: Type.Optional(
      Type.String({
        description: 'ID of the team that owns the saved search.',
        examples: ['507f1f77bcf86cd799439013'],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Creation timestamp.',
        examples: ['2025-01-01T00:00:00.000Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Last update timestamp.',
        examples: ['2025-06-15T10:30:00.000Z'],
      }),
    ),
  },
  { ref: 'ClickStackSavedSearch' },
)

export type ClickStackSavedSearch = Static<typeof ClickStackSavedSearchSchema>

export const ClickStackSavedSearchInputSchema = Type.Object(
  {
    name: Type.String({
      description: 'Display name for the saved search.',
      examples: ['Production Errors'],
    }),
    sourceId: Type.String({
      description: 'ID of the source to query. Must belong to the team.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
    select: Type.Optional(
      Type.String({
        description:
          'Comma-separated list of column expressions to display. Empty uses the source default.',
        examples: ['Timestamp, ServiceName, Body'],
      }),
    ),
    where: Type.Optional(
      Type.String({
        description: 'Row filter expression. The language is controlled by whereLanguage.',
        examples: ['SeverityText:ERROR'],
      }),
    ),
    whereLanguage: Type.Optional(
      Type.Union([Type.Literal('lucene'), Type.Literal('sql')], {
        description: 'Language used for the where filter.',
        examples: ['lucene'],
      }),
    ),
    orderBy: Type.Optional(
      Type.String({
        description: 'ORDER BY expression. Empty uses the source default.',
        examples: ['Timestamp DESC'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags used to organize saved searches.',
        examples: [['production', 'errors']],
      }),
    ),
    filters: Type.Optional(
      Type.Array(ClickStackSavedSearchFilterSchema, {
        description: 'Structured pinned filters applied to the search.',
        examples: [['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}']],
      }),
    ),
  },
  { ref: 'ClickStackSavedSearchInput' },
)

export type ClickStackSavedSearchInput = Static<typeof ClickStackSavedSearchInputSchema>

export const ClickStackQuerySettingSchema = Type.Object(
  {
    setting: Type.String({ description: 'ClickHouse setting name', examples: ['max_threads'] }),
    value: Type.String({ description: 'Setting value', examples: ['4'] }),
  },
  { ref: 'ClickStackQuerySetting' },
)

export type ClickStackQuerySetting = Static<typeof ClickStackQuerySettingSchema>

export const ClickStackFilterSettingsColumnSchema = Type.Object(
  {
    name: Type.String({
      description:
        "Column of the source's table that selected filter values are matched against. Also the key the selection is persisted under in links, saved searches, and dashboards.",
      examples: ['ServiceName'],
    }),
    label: Type.String({ description: 'Display label for the column', examples: ['Service Name'] }),
    valueExpression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Optional SQL expression, evaluated against the filter-values table, that produces the available filter options. Use it when the options live in a differently-named column, or must be transformed to match the values stored in the source table. Defaults to reading `name` as a plain column when omitted.',
          examples: ['lower(service_name)'],
        }),
        Type.Null(),
      ]),
    ),
    allowAll: Type.Optional(
      Type.Boolean({
        description:
          'Whether to offer an "All" option that expands to every available value at query time. Best suited to low-cardinality columns. Defaults to false.',
        examples: [false],
      }),
    ),
  },
  { ref: 'ClickStackFilterSettingsColumn' },
)

export type ClickStackFilterSettingsColumn = Static<typeof ClickStackFilterSettingsColumnSchema>

export const ClickStackSourceFilterSettingsSchema = Type.Object(
  {
    databaseName: Type.String({ description: 'ClickHouse database name', examples: ['default'] }),
    tableName: Type.String({ description: 'ClickHouse table name', examples: ['otel_logs'] }),
    columns: Type.Array(ClickStackFilterSettingsColumnSchema, {
      description: 'Columns to expose as filters (max 10)',
    }),
  },
  { ref: 'ClickStackSourceFilterSettings' },
)

export type ClickStackSourceFilterSettings = Static<typeof ClickStackSourceFilterSettingsSchema>

export const ClickStackSourceFromSchema = Type.Object(
  {
    databaseName: Type.String({ description: 'ClickHouse database name', examples: ['otel'] }),
    tableName: Type.String({ description: 'ClickHouse table name', examples: ['otel_logs'] }),
  },
  { ref: 'ClickStackSourceFrom' },
)

export type ClickStackSourceFrom = Static<typeof ClickStackSourceFromSchema>

export const ClickStackMetricSourceFromSchema = Type.Object(
  {
    databaseName: Type.String({ description: 'ClickHouse database name', examples: ['otel'] }),
    tableName: Type.Optional(
      Type.Union([
        Type.String({ description: 'ClickHouse table name', examples: ['otel_metrics_gauge'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickStackMetricSourceFrom' },
)

export type ClickStackMetricSourceFrom = Static<typeof ClickStackMetricSourceFromSchema>

export const ClickStackMetricTablesSchema = Type.Object(
  {
    gauge: Type.Optional(
      Type.String({
        description: 'Table containing gauge metrics data',
        examples: ['otel_metrics_gauge'],
      }),
    ),
    histogram: Type.Optional(
      Type.String({
        description: 'Table containing histogram metrics data',
        examples: ['otel_metrics_histogram'],
      }),
    ),
    sum: Type.Optional(
      Type.String({
        description: 'Table containing sum metrics data',
        examples: ['otel_metrics_sum'],
      }),
    ),
    summary: Type.Optional(
      Type.String({
        description:
          'Table containing summary metrics data. Note - not yet fully supported by HyperDX',
        examples: ['otel_metrics_summary'],
      }),
    ),
    'exponential histogram': Type.Optional(
      Type.String({
        description:
          'Table containing exponential histogram metrics data. Note - not yet fully supported by HyperDX',
        examples: ['otel_metrics_exponential_histogram'],
      }),
    ),
  },
  { ref: 'ClickStackMetricTables' },
)

export type ClickStackMetricTables = Static<typeof ClickStackMetricTablesSchema>

export const ClickStackHighlightedAttributeExpressionSchema = Type.Object(
  {
    sqlExpression: Type.String({
      description: 'SQL expression for the attribute',
      examples: ["SpanAttributes['http.status_code']"],
    }),
    luceneExpression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional, Lucene version of the sqlExpression expression. If provided, it is used when searching for this attribute value.',
          examples: ['http.status_code'],
        }),
        Type.Null(),
      ]),
    ),
    alias: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional alias for the attribute',
          examples: ['HTTP Status Code'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ClickStackHighlightedAttributeExpression' },
)

export type ClickStackHighlightedAttributeExpression = Static<
  typeof ClickStackHighlightedAttributeExpressionSchema
>

export const ClickStackAggregatedColumnSchema = Type.Object(
  {
    sourceColumn: Type.Optional(
      Type.Union([
        Type.String({ description: 'Source column name', examples: ['Duration'] }),
        Type.Null(),
      ]),
    ),
    aggFn: Type.String({
      description: 'Aggregation function (e.g., count, sum, avg)',
      examples: ['sum'],
    }),
    mvColumn: Type.String({
      description: 'Materialized view column name',
      examples: ['sum__Duration'],
    }),
  },
  { ref: 'ClickStackAggregatedColumn' },
)

export type ClickStackAggregatedColumn = Static<typeof ClickStackAggregatedColumnSchema>

export const ClickStackMaterializedViewSchema = Type.Object(
  {
    databaseName: Type.String({
      description: 'Database name for the materialized view',
      examples: ['otel'],
    }),
    tableName: Type.String({
      description: 'Table name for the materialized view',
      examples: ['otel_logs_mv_5m'],
    }),
    dimensionColumns: Type.String({
      description:
        'Columns which are not pre-aggregated in the materialized view and can be used for filtering and grouping.',
      examples: ['ServiceName, SeverityText'],
    }),
    minGranularity: Type.String({
      description:
        'The granularity of the timestamp column: a positive integer followed by a unit (s, m, h, d). Common values: 1s, 15s, 30s, 1m, 5m, 15m, 30m, 1h, 2h, 6h, 12h, 1d, 2d, 7d, 30d.',
      examples: ['5m'],
    }),
    minDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            '(Optional) The earliest date and time for which the materialized view contains data. If not provided, then HyperDX will assume that the materialized view contains data for all dates for which the source table contains data.',
          examples: ['2025-01-01T00:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
    timestampColumn: Type.String({ description: 'Timestamp column name', examples: ['Timestamp'] }),
    aggregatedColumns: Type.Array(ClickStackAggregatedColumnSchema, {
      description: 'Columns which are pre-aggregated by the materialized view',
    }),
  },
  { ref: 'ClickStackMaterializedView' },
)

export type ClickStackMaterializedView = Static<typeof ClickStackMaterializedViewSchema>

export const ClickStackLogSourceMetadataMaterializedViewsSchema = Type.Object(
  {
    keyRollupTable: Type.Optional(
      Type.String({
        description: 'ClickHouse table name for the key rollup (field discovery).',
        examples: ['otel_logs_key_rollup_15m'],
      }),
    ),
    kvRollupTable: Type.Optional(
      Type.String({
        description: 'ClickHouse table name for the key-value rollup (value autocomplete).',
        examples: ['otel_logs_kv_rollup_15m'],
      }),
    ),
    granularity: Type.Optional(
      Type.String({ description: 'The time granularity of the rollup tables.', examples: ['15m'] }),
    ),
  },
  { ref: 'ClickStackLogSourceMetadataMaterializedViews' },
)

export type ClickStackLogSourceMetadataMaterializedViews = Static<
  typeof ClickStackLogSourceMetadataMaterializedViewsSchema
>

export const ClickStackLogSourceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Unique source ID. Server-generated; ignored if sent in create/update requests.',
        examples: ['507f1f77bcf86cd799439011'],
      }),
    ),
    name: Type.String({ description: 'Display name for the source.', examples: ['Logs'] }),
    section: Type.Optional(
      Type.String({
        description:
          'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
        examples: ['Billing'],
      }),
    ),
    disabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When true, the source is hidden from source selectors in the UI. Defaults to false.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    kind: Type.Literal('log', {
      description: 'Source kind discriminator. Must be "log" for log sources.',
      examples: ['log'],
    }),
    connection: Type.String({
      description: 'ID of the ClickHouse connection used by this source.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
    from: ClickStackSourceFromSchema,
    querySettings: Type.Optional(
      Type.Array(ClickStackQuerySettingSchema, {
        description: 'Optional ClickHouse query settings applied when querying this source.',
      }),
    ),
    filterSettings: Type.Optional(Type.Union([ClickStackSourceFilterSettingsSchema, Type.Null()])),
    defaultTableSelectExpression: Type.String({
      description:
        'Default columns selected in search results (this can be customized per search later)',
      examples: ['Timestamp, ServiceName, SeverityText, Body'],
    }),
    timestampValueExpression: Type.String({
      description: "DateTime column or expression that is part of your table's primary key.",
      examples: ['Timestamp'],
    }),
    serviceNameExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression to extract the service name from log rows.',
          examples: ['ServiceName'],
        }),
        Type.Null(),
      ]),
    ),
    serviceVersionExpression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Expression identifying the running release of a service. Defaults to the OpenTelemetry service.version resource attribute when unset. Where services carry the release on different attributes, fall back across them with coalesce(nullIf(a, ''), nullIf(b, '')).",
          examples: ["ResourceAttributes['service.version']"],
        }),
        Type.Null(),
      ]),
    ),
    severityTextExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression to extract the severity/log level text.',
          examples: ['SeverityText'],
        }),
        Type.Null(),
      ]),
    ),
    severityNumberExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression for the numeric OpenTelemetry SeverityNumber (1-24).',
          examples: ['SeverityNumber'],
        }),
        Type.Null(),
      ]),
    ),
    bodyExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression to extract the log message body.',
          examples: ['Body'],
        }),
        Type.Null(),
      ]),
    ),
    eventNameExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression for the OpenTelemetry log EventName.',
          examples: ['EventName'],
        }),
        Type.Null(),
      ]),
    ),
    eventAttributesExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression to extract event-level attributes.',
          examples: ['LogAttributes'],
        }),
        Type.Null(),
      ]),
    ),
    resourceAttributesExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression to extract resource-level attributes.',
          examples: ['ResourceAttributes'],
        }),
        Type.Null(),
      ]),
    ),
    displayedTimestampValueExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'This DateTime column is used to display and order search results.',
          examples: ['TimestampTime'],
        }),
        Type.Null(),
      ]),
    ),
    orderByExpression: Type.Optional(
      Type.String({
        description:
          'Custom ORDER BY expression that overrides the default ordering. Leave empty to use the auto-detected default.',
        examples: ['Timestamp DESC'],
      }),
    ),
    metricSourceId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'HyperDX Source for metrics associated with logs. Optional',
          examples: ['507f1f77bcf86cd799439013'],
        }),
        Type.Null(),
      ]),
    ),
    traceSourceId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'HyperDX Source for traces associated with logs. Optional',
          examples: ['507f1f77bcf86cd799439014'],
        }),
        Type.Null(),
      ]),
    ),
    traceIdExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression to extract the trace ID for correlating logs with traces.',
          examples: ['TraceId'],
        }),
        Type.Null(),
      ]),
    ),
    spanIdExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression to extract the span ID for correlating logs with traces.',
          examples: ['SpanId'],
        }),
        Type.Null(),
      ]),
    ),
    implicitColumnExpression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Column used for full text search if no property is specified in a Lucene-based search. Typically the message body of a log.',
          examples: ['Body'],
        }),
        Type.Null(),
      ]),
    ),
    knownColumnsListExpression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For Distributed table sources whose target tables have non-matching column sets. A list of columns supported across all target tables, used instead of SELECT * when fetching full row data. Leave blank to select all columns.',
          examples: ['Timestamp, Body, ServiceName'],
        }),
        Type.Null(),
      ]),
    ),
    rowKeyExpression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Comma-separated expressions that together identify one row, e.g. the partition key, primary key, _block_number and _block_offset. When set, row details are looked up by these columns only. Leave blank to detect keys from table metadata.',
          examples: ['toDate(Timestamp), ServiceName, Timestamp, _block_number, _block_offset'],
        }),
        Type.Null(),
      ]),
    ),
    useTextIndexForImplicitColumn: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('auto'), Type.Literal('enabled'), Type.Literal('disabled')], {
          description:
            'Controls whether lucene rendering uses ClickHouse text indices via hasAllTokens() against the implicit column. "auto" detects a covering index at query time, "enabled" forces text index usage, "disabled" forces a LIKE/hasToken fallback.',
          examples: ['auto'],
        }),
        Type.Null(),
      ]),
    ),
    mapKeyIndexMaxParts: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'How many data parts are read from text indexes to discover attribute keys and filter values, chosen by mapKeyIndexPartSelection. Raise it if keys or values are missing from filters; lower it if they load slowly. Defaults to 20.',
          examples: [20],
        }),
        Type.Null(),
      ]),
    ),
    mapKeyIndexPartSelection: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Which data parts, by row count, are read from text indexes to discover attribute keys and filter values. "median" (the default) balances coverage and cost, "smallest" reads the newest unmerged parts, "largest" reads the most merged data. Allowed values: \'median\', \'smallest\', \'largest\'.',
          examples: ['median'],
        }),
        Type.Null(),
      ]),
    ),
    highlightedTraceAttributeExpressions: Type.Optional(
      Type.Array(ClickStackHighlightedAttributeExpressionSchema, {
        description:
          'Expressions defining trace-level attributes which are displayed in the trace view for the selected trace.',
      }),
    ),
    highlightedRowAttributeExpressions: Type.Optional(
      Type.Array(ClickStackHighlightedAttributeExpressionSchema, {
        description:
          'Expressions defining row-level attributes which are displayed in the row side panel for the selected row.',
      }),
    ),
    materializedViews: Type.Optional(
      Type.Array(ClickStackMaterializedViewSchema, {
        description:
          'Configure materialized views for query optimization. These pre-aggregated views can significantly improve query performance on aggregation queries.',
      }),
    ),
    metadataMaterializedViews: Type.Optional(
      Type.Union([ClickStackLogSourceMetadataMaterializedViewsSchema, Type.Null()]),
    ),
  },
  { ref: 'ClickStackLogSource' },
)

export type ClickStackLogSource = Static<typeof ClickStackLogSourceSchema>

export const ClickStackTraceSourceMetadataMaterializedViewsSchema = Type.Object(
  {
    keyRollupTable: Type.Optional(
      Type.String({
        description: 'ClickHouse table name for the key rollup (field discovery).',
        examples: ['otel_traces_key_rollup_15m'],
      }),
    ),
    kvRollupTable: Type.Optional(
      Type.String({
        description: 'ClickHouse table name for the key-value rollup (value autocomplete).',
        examples: ['otel_traces_kv_rollup_15m'],
      }),
    ),
    granularity: Type.Optional(
      Type.String({ description: 'The time granularity of the rollup tables.', examples: ['15m'] }),
    ),
  },
  { ref: 'ClickStackTraceSourceMetadataMaterializedViews' },
)

export type ClickStackTraceSourceMetadataMaterializedViews = Static<
  typeof ClickStackTraceSourceMetadataMaterializedViewsSchema
>

export const ClickStackTraceSourceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Unique source ID. Server-generated; ignored if sent in create/update requests.',
        examples: ['507f1f77bcf86cd799439021'],
      }),
    ),
    name: Type.String({ description: 'Display name for the source.', examples: ['Traces'] }),
    section: Type.Optional(
      Type.String({
        description:
          'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
        examples: ['Billing'],
      }),
    ),
    disabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When true, the source is hidden from source selectors in the UI. Defaults to false.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    kind: Type.Literal('trace', {
      description: 'Source kind discriminator. Must be "trace" for trace sources.',
      examples: ['trace'],
    }),
    connection: Type.String({
      description: 'ID of the ClickHouse connection used by this source.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
    from: ClickStackSourceFromSchema,
    querySettings: Type.Optional(
      Type.Array(ClickStackQuerySettingSchema, {
        description: 'Optional ClickHouse query settings applied when querying this source.',
      }),
    ),
    filterSettings: Type.Optional(Type.Union([ClickStackSourceFilterSettingsSchema, Type.Null()])),
    defaultTableSelectExpression: Type.String({
      description:
        'Default columns selected in search results (this can be customized per search later)',
      examples: ['Timestamp, SpanName, ServiceName, Duration'],
    }),
    timestampValueExpression: Type.String({
      description: 'DateTime column or expression defines the start of the span',
      examples: ['Timestamp'],
    }),
    durationExpression: Type.String({
      description: 'Expression to extract span duration.',
      examples: ['Duration'],
    }),
    durationPrecision: Type.Integer({
      description:
        'Number of decimal digits in the duration value (e.g., 3 for milliseconds, 6 for microseconds, 9 for nanoseconds).',
    }),
    traceIdExpression: Type.String({
      description: 'Expression to extract the trace ID.',
      examples: ['TraceId'],
    }),
    spanIdExpression: Type.String({
      description: 'Expression to extract the span ID.',
      examples: ['SpanId'],
    }),
    parentSpanIdExpression: Type.String({
      description: 'Expression to extract the parent span ID.',
      examples: ['ParentSpanId'],
    }),
    spanNameExpression: Type.String({
      description: 'Expression to extract the span name.',
      examples: ['SpanName'],
    }),
    spanKindExpression: Type.String({
      description: 'Expression to extract the span kind (e.g., client, server, internal).',
      examples: ['SpanKind'],
    }),
    logSourceId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'HyperDX Source for logs associated with traces. Optional',
          examples: ['507f1f77bcf86cd799439011'],
        }),
        Type.Null(),
      ]),
    ),
    sessionSourceId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'HyperDX Source for sessions associated with traces. Optional',
          examples: ['507f1f77bcf86cd799439031'],
        }),
        Type.Null(),
      ]),
    ),
    metricSourceId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'HyperDX Source for metrics associated with traces. Optional',
          examples: ['507f1f77bcf86cd799439041'],
        }),
        Type.Null(),
      ]),
    ),
    statusCodeExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression to extract the span status code.',
          examples: ['StatusCode'],
        }),
        Type.Null(),
      ]),
    ),
    statusMessageExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression to extract the span status message.',
          examples: ['StatusMessage'],
        }),
        Type.Null(),
      ]),
    ),
    serviceNameExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression to extract the service name from trace rows.',
          examples: ['ServiceName'],
        }),
        Type.Null(),
      ]),
    ),
    serviceVersionExpression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Expression identifying the running release of a service. Defaults to the OpenTelemetry service.version resource attribute when unset. Where services carry the release on different attributes, fall back across them with coalesce(nullIf(a, ''), nullIf(b, '')).",
          examples: ["ResourceAttributes['service.version']"],
        }),
        Type.Null(),
      ]),
    ),
    sampleRateExpression: Type.Optional(
      Type.String({
        description:
          'Column or expression for upstream sampling weight (1/N). When set, aggregations (count, avg, sum, quantile) are corrected for sampling. Percentiles use quantileTDigestWeighted, which is an approximation. Leave empty if spans are not sampled.',
        examples: ['SampleRate'],
      }),
    ),
    resourceAttributesExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression to extract resource-level attributes.',
          examples: ['ResourceAttributes'],
        }),
        Type.Null(),
      ]),
    ),
    eventAttributesExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Expression to extract event-level attributes.',
          examples: ['SpanAttributes'],
        }),
        Type.Null(),
      ]),
    ),
    spanEventsValueExpression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Expression to extract span events. Used to capture events associated with spans. Expected to be Nested ( Timestamp DateTime64(9), Name LowCardinality(String), Attributes Map(LowCardinality(String), String)',
          examples: ['Events'],
        }),
        Type.Null(),
      ]),
    ),
    spanLinksValueExpression: Type.Optional(
      Type.String({
        description:
          'Expression to extract span links. Used to capture links from a span to spans in other traces. Expected to be Nested ( TraceId String, SpanId String, TraceState String, Attributes Map(LowCardinality(String), String) )',
        examples: ['Links'],
      }),
    ),
    implicitColumnExpression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Column used for full text search if no property is specified in a Lucene-based search. Typically the message body of a log.',
          examples: ['SpanName'],
        }),
        Type.Null(),
      ]),
    ),
    knownColumnsListExpression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For Distributed table sources whose target tables have non-matching column sets. A list of columns supported across all target tables, used instead of SELECT * when fetching full row data. Leave blank to select all columns.',
          examples: ['Timestamp, Body, ServiceName'],
        }),
        Type.Null(),
      ]),
    ),
    rowKeyExpression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Comma-separated expressions that together identify one row, e.g. the partition key, primary key, _block_number and _block_offset. When set, row details are looked up by these columns only. Leave blank to detect keys from table metadata.',
          examples: ['toDate(Timestamp), SpanName, Timestamp, _block_number, _block_offset'],
        }),
        Type.Null(),
      ]),
    ),
    useTextIndexForImplicitColumn: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('auto'), Type.Literal('enabled'), Type.Literal('disabled')], {
          description:
            'Controls whether lucene rendering uses ClickHouse text indices via hasAllTokens() against the implicit column. "auto" detects a covering index at query time, "enabled" forces text index usage, "disabled" forces a LIKE/hasToken fallback.',
          examples: ['auto'],
        }),
        Type.Null(),
      ]),
    ),
    mapKeyIndexMaxParts: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'How many data parts are read from text indexes to discover attribute keys and filter values, chosen by mapKeyIndexPartSelection. Raise it if keys or values are missing from filters; lower it if they load slowly. Defaults to 20.',
          examples: [20],
        }),
        Type.Null(),
      ]),
    ),
    mapKeyIndexPartSelection: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Which data parts, by row count, are read from text indexes to discover attribute keys and filter values. "median" (the default) balances coverage and cost, "smallest" reads the newest unmerged parts, "largest" reads the most merged data. Allowed values: \'median\', \'smallest\', \'largest\'.',
          examples: ['median'],
        }),
        Type.Null(),
      ]),
    ),
    highlightedTraceAttributeExpressions: Type.Optional(
      Type.Array(ClickStackHighlightedAttributeExpressionSchema, {
        description:
          'Expressions defining trace-level attributes which are displayed in the trace view for the selected trace.',
      }),
    ),
    highlightedRowAttributeExpressions: Type.Optional(
      Type.Array(ClickStackHighlightedAttributeExpressionSchema, {
        description:
          'Expressions defining row-level attributes which are displayed in the row side panel for the selected row',
      }),
    ),
    displayedTimestampValueExpression: Type.Optional(
      Type.String({
        description: 'This DateTime column is used to display and order search results.',
        examples: ['Timestamp'],
      }),
    ),
    orderByExpression: Type.Optional(
      Type.String({
        description:
          'Custom ORDER BY expression that overrides the default ordering. Leave empty to use the auto-detected default.',
        examples: ['Timestamp DESC'],
      }),
    ),
    materializedViews: Type.Optional(
      Type.Array(ClickStackMaterializedViewSchema, {
        description:
          'Configure materialized views for query optimization. These pre-aggregated views can significantly improve query performance on aggregation queries.',
      }),
    ),
    metadataMaterializedViews: Type.Optional(
      Type.Union([ClickStackTraceSourceMetadataMaterializedViewsSchema, Type.Null()]),
    ),
  },
  { ref: 'ClickStackTraceSource' },
)

export type ClickStackTraceSource = Static<typeof ClickStackTraceSourceSchema>

export const ClickStackMetricSourceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Unique source ID. Server-generated; ignored if sent in create/update requests.',
        examples: ['507f1f77bcf86cd799439041'],
      }),
    ),
    name: Type.String({ description: 'Display name for the source.', examples: ['Metrics'] }),
    section: Type.Optional(
      Type.String({
        description:
          'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
        examples: ['Billing'],
      }),
    ),
    disabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When true, the source is hidden from source selectors in the UI. Defaults to false.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    kind: Type.Literal('metric', {
      description: 'Source kind discriminator. Must be "metric" for metric sources.',
      examples: ['metric'],
    }),
    connection: Type.String({
      description: 'ID of the ClickHouse connection used by this source.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
    from: ClickStackMetricSourceFromSchema,
    querySettings: Type.Optional(
      Type.Array(ClickStackQuerySettingSchema, {
        description: 'Optional ClickHouse query settings applied when querying this source.',
      }),
    ),
    metricTables: ClickStackMetricTablesSchema,
    timestampValueExpression: Type.String({
      description: "DateTime column or expression that is part of your table's primary key.",
      examples: ['TimeUnix'],
    }),
    resourceAttributesExpression: Type.String({
      description: 'Column containing resource attributes for metrics',
      examples: ['ResourceAttributes'],
    }),
    logSourceId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'HyperDX Source for logs associated with metrics. Optional',
          examples: ['507f1f77bcf86cd799439011'],
        }),
        Type.Null(),
      ]),
    ),
    minAutoGranularity: Type.Optional(
      Type.String({
        description:
          'Floor for the auto-inferred chart granularity. Set it to the scrape/report interval of the metrics so a short time range does not produce buckets smaller than that interval (sparse, steppy series). Only constrains "Auto" granularity; an explicit granularity picked on a tile is never overridden. Omit for no minimum. Uses the SQL interval format (a positive integer followed by second, minute, hour, or day), not the short form of the materialized view granularity fields.',
        examples: ['1 minute'],
      }),
    ),
  },
  { ref: 'ClickStackMetricSource' },
)

export type ClickStackMetricSource = Static<typeof ClickStackMetricSourceSchema>

export const ClickStackSessionSourceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Unique source ID. Server-generated; ignored if sent in create/update requests.',
        examples: ['507f1f77bcf86cd799439031'],
      }),
    ),
    name: Type.String({ description: 'Display name for the source.', examples: ['Sessions'] }),
    section: Type.Optional(
      Type.String({
        description:
          'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
        examples: ['Billing'],
      }),
    ),
    disabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When true, the source is hidden from source selectors in the UI. Defaults to false.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    kind: Type.Literal('session', {
      description: 'Source kind discriminator. Must be "session" for session sources.',
      examples: ['session'],
    }),
    connection: Type.String({
      description: 'ID of the ClickHouse connection used by this source.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
    from: ClickStackSourceFromSchema,
    querySettings: Type.Optional(
      Type.Array(ClickStackQuerySettingSchema, {
        description: 'Optional ClickHouse query settings applied when querying this source.',
      }),
    ),
    timestampValueExpression: Type.Optional(
      Type.Union([
        Type.String({
          description: "DateTime column or expression that is part of your table's primary key.",
          examples: ['TimestampTime'],
        }),
        Type.Null(),
      ]),
    ),
    traceSourceId: Type.String({
      description: 'HyperDX Source for traces associated with sessions.',
      examples: ['507f1f77bcf86cd799439021'],
    }),
    resourceAttributesExpression: Type.Optional(
      Type.String({
        description: 'Expression to extract resource-level attributes.',
        examples: ['ResourceAttributes'],
      }),
    ),
  },
  { ref: 'ClickStackSessionSource' },
)

export type ClickStackSessionSource = Static<typeof ClickStackSessionSourceSchema>

export const ClickStackPromqlSourceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Unique source ID. Server-generated; ignored if sent in create/update requests.',
        examples: ['507f1f77bcf86cd799439051'],
      }),
    ),
    name: Type.String({
      description: 'Display name for the source.',
      examples: ['Prometheus Metrics'],
    }),
    section: Type.Optional(
      Type.String({
        description:
          'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
        examples: ['Billing'],
      }),
    ),
    disabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When true, the source is hidden from source selectors in the UI. Defaults to false.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    kind: Type.Literal('promql', {
      description: 'Source kind discriminator. Must be "promql" for PromQL sources.',
      examples: ['promql'],
    }),
    connection: Type.String({
      description:
        'ID of the connection used by this source. Either a ClickHouse connection holding the TimeSeries table, or a Prometheus-compatible connection.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
    from: ClickStackSourceFromSchema,
    querySettings: Type.Optional(
      Type.Array(ClickStackQuerySettingSchema, {
        description: 'Optional ClickHouse query settings applied when querying this source.',
      }),
    ),
    timestampValueExpression: Type.String({
      description: 'Required by the API for all source kinds; not used by PromQL queries.',
      examples: ['timestamp'],
    }),
    minAutoGranularity: Type.Optional(
      Type.String({
        description:
          'Floor for the auto-inferred chart granularity, and the scrape interval that `$__rate_interval` is computed from. Set it to the Prometheus scrape interval so a short time range does not produce buckets smaller than that interval. Only constrains "Auto" granularity; an explicit granularity picked on a tile is never overridden. Omit for no minimum. Uses the SQL interval format (a positive integer followed by second, minute, hour, or day), not the short form of the materialized view granularity fields.',
        examples: ['1 minute'],
      }),
    ),
    promqlBackend: Type.Optional(
      Type.Union(
        [Type.Literal('auto'), Type.Literal('clickhouse-http'), Type.Literal('table-function')],
        {
          description:
            'How PromQL is evaluated on a ClickHouse connection. "clickhouse-http" uses ClickHouse\'s Prometheus HTTP API, which needs ClickHouse 26.6+ with the prometheus_api_v1 handler configured; queries fail with an error when the server does not serve it. "table-function" uses the prometheusQuery table functions. "auto" (the default when omitted) checks the server and prefers the HTTP API. Ignored when the connection is a Prometheus-compatible endpoint.',
          examples: ['auto'],
        },
      ),
    ),
  },
  { ref: 'ClickStackPromqlSource' },
)

export type ClickStackPromqlSource = Static<typeof ClickStackPromqlSourceSchema>

export const ClickStackSourceSchema = Type.Union(
  [
    ClickStackLogSourceSchema,
    ClickStackTraceSourceSchema,
    ClickStackMetricSourceSchema,
    ClickStackSessionSourceSchema,
    ClickStackPromqlSourceSchema,
  ],
  { ref: 'ClickStackSource' },
)

export type ClickStackSource = Static<typeof ClickStackSourceSchema>

export const ClickStackSlackWebhookSchema = Type.Object(
  {
    id: Type.String({ description: 'Webhook ID', examples: ['507f1f77bcf86cd799439011'] }),
    name: Type.String({ description: 'Webhook name', examples: ['Production Alerts'] }),
    service: Type.Literal('slack', { description: 'Webhook service type', examples: ['slack'] }),
    url: Type.Optional(
      Type.String({
        description: 'Slack incoming webhook URL',
        examples: ['https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Webhook description, shown in the UI',
        examples: ['Sends critical alerts to the #incidents channel'],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Last update timestamp',
      examples: ['2025-06-15T10:30:00.000Z'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'ClickStackSlackWebhook' },
)

export type ClickStackSlackWebhook = Static<typeof ClickStackSlackWebhookSchema>

export const ClickStackIncidentIOWebhookSchema = Type.Object(
  {
    id: Type.String({ description: 'Webhook ID', examples: ['507f1f77bcf86cd799439012'] }),
    name: Type.String({ description: 'Webhook name', examples: ['Incident Response'] }),
    service: Type.Literal('incidentio', {
      description: 'Webhook service type',
      examples: ['incidentio'],
    }),
    url: Type.Optional(
      Type.String({
        description: 'incident.io alert event HTTP source URL',
        examples: ['https://api.incident.io/v2/alert_events/http/abc123'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Webhook description, shown in the UI',
        examples: ['Routes alerts to incident.io for on-call escalation'],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Last update timestamp',
      examples: ['2025-06-15T10:30:00.000Z'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'ClickStackIncidentIOWebhook' },
)

export type ClickStackIncidentIOWebhook = Static<typeof ClickStackIncidentIOWebhookSchema>

export const ClickStackGenericWebhookSchema = Type.Object(
  {
    id: Type.String({ description: 'Webhook ID', examples: ['507f1f77bcf86cd799439013'] }),
    name: Type.String({ description: 'Webhook name', examples: ['PagerDuty Integration'] }),
    service: Type.Literal('generic', {
      description: 'Webhook service type',
      examples: ['generic'],
    }),
    url: Type.Optional(
      Type.String({
        description: 'Webhook destination URL',
        examples: ['https://example.com/webhooks/alerts'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Webhook description, shown in the UI',
        examples: ['Forwards alert payloads to an external monitoring service'],
      }),
    ),
    body: Type.Optional(
      Type.String({
        description: 'Optional request body template',
        examples: ['{"alert": "{{title}}", "severity": "{{level}}"}'],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Last update timestamp',
      examples: ['2025-06-15T10:30:00.000Z'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'ClickStackGenericWebhook' },
)

export type ClickStackGenericWebhook = Static<typeof ClickStackGenericWebhookSchema>

export const ClickStackSlackAPIWebhookSchema = Type.Object(
  {
    id: Type.String({ description: 'Webhook ID', examples: ['65f5e4a3b9e77c001a789012'] }),
    name: Type.String({ description: 'Webhook name', examples: ['Slack Alerts'] }),
    service: Type.Literal('slack_api', {
      description: 'Webhook service type',
      examples: ['slack_api'],
    }),
    url: Type.Optional(
      Type.String({
        description: 'Slack API endpoint URL',
        examples: ['https://hooks.slack.com/services/T00/B00/xxxx'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Webhook description, shown in the UI',
        examples: ['Sends alerts to #engineering channel'],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Last update timestamp',
      examples: ['2025-01-15T12:00:00.000Z'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'ClickStackSlackAPIWebhook' },
)

export type ClickStackSlackAPIWebhook = Static<typeof ClickStackSlackAPIWebhookSchema>

export const ClickStackPagerDutyAPIWebhookSchema = Type.Object(
  {
    id: Type.String({ description: 'Webhook ID', examples: ['65f5e4a3b9e77c001a789013'] }),
    name: Type.String({ description: 'Webhook name', examples: ['PagerDuty Alerts'] }),
    service: Type.Literal('pagerduty_api', {
      description: 'Webhook service type',
      examples: ['pagerduty_api'],
    }),
    url: Type.Optional(
      Type.String({
        description: 'PagerDuty Events API endpoint URL',
        examples: ['https://events.pagerduty.com/v2/enqueue'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Webhook description, shown in the UI',
        examples: ['Sends critical alerts to PagerDuty'],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Last update timestamp',
      examples: ['2025-01-15T12:00:00.000Z'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'ClickStackPagerDutyAPIWebhook' },
)

export type ClickStackPagerDutyAPIWebhook = Static<typeof ClickStackPagerDutyAPIWebhookSchema>

export const ClickStackWebhookSchema = Type.Union(
  [
    ClickStackSlackWebhookSchema,
    ClickStackIncidentIOWebhookSchema,
    ClickStackGenericWebhookSchema,
    ClickStackSlackAPIWebhookSchema,
    ClickStackPagerDutyAPIWebhookSchema,
  ],
  { ref: 'ClickStackWebhook' },
)

export type ClickStackWebhook = Static<typeof ClickStackWebhookSchema>

export const ClickStackWebhookInputHeadersSchema = Type.Object(
  {},
  { ref: 'ClickStackWebhookInputHeaders', additionalProperties: Type.String({ maxLength: 4096 }) },
)

export type ClickStackWebhookInputHeaders = Static<typeof ClickStackWebhookInputHeadersSchema>

export const ClickStackWebhookInputQueryParamsSchema = Type.Object(
  {},
  {
    ref: 'ClickStackWebhookInputQueryParams',
    additionalProperties: Type.String({ maxLength: 4096 }),
  },
)

export type ClickStackWebhookInputQueryParams = Static<
  typeof ClickStackWebhookInputQueryParamsSchema
>

export const ClickStackWebhookInputSchema = Type.Object(
  {
    name: Type.String({
      description: 'Webhook name. Must be unique per service within the team.',
      examples: ['Production Alerts'],
    }),
    service: Type.Union(
      [Type.Literal('slack'), Type.Literal('incidentio'), Type.Literal('generic')],
      { description: 'Webhook service type.', examples: ['slack'] },
    ),
    url: Type.String({
      description: 'Webhook destination URL.',
      examples: ['https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'Webhook description, shown in the UI.',
        examples: ['Sends critical alerts to the #incidents channel'],
      }),
    ),
    body: Type.Optional(
      Type.String({
        description:
          'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
        examples: ['{"alert": "{{title}}", "severity": "{{level}}"}'],
      }),
    ),
    headers: Type.Optional(ClickStackWebhookInputHeadersSchema),
    queryParams: Type.Optional(ClickStackWebhookInputQueryParamsSchema),
  },
  { ref: 'ClickStackWebhookInput' },
)

export type ClickStackWebhookInput = Static<typeof ClickStackWebhookInputSchema>

export const ClickStackSilenceAlertRequestSchema = Type.Object(
  {
    mutedUntil: Type.String({
      format: 'date-time',
      description: 'ISO 8601 timestamp, in the future, until which the alert is silenced.',
      examples: ['2026-01-01T00:00:00.000Z'],
    }),
  },
  { ref: 'ClickStackSilenceAlertRequest' },
)

export type ClickStackSilenceAlertRequest = Static<typeof ClickStackSilenceAlertRequestSchema>

export const ClickStackValidateWebhookResponseErrorsItemSchema = Type.Object(
  {
    path: Type.String({
      description: 'Dot-separated field path, or empty string for top-level errors.',
    }),
    message: Type.String({ description: 'Human-readable error description.' }),
  },
  { ref: 'ClickStackValidateWebhookResponseErrorsItem' },
)

export type ClickStackValidateWebhookResponseErrorsItem = Static<
  typeof ClickStackValidateWebhookResponseErrorsItemSchema
>

export const ClickStackValidateWebhookResponseNormalizedSchema = Type.Object(
  {},
  { ref: 'ClickStackValidateWebhookResponseNormalized' },
)

export type ClickStackValidateWebhookResponseNormalized = Static<
  typeof ClickStackValidateWebhookResponseNormalizedSchema
>

export const ClickStackValidateWebhookResponseSchema = Type.Object(
  {
    valid: Type.Boolean({ description: 'True when the body passes all validation rules.' }),
    errors: Type.Array(ClickStackValidateWebhookResponseErrorsItemSchema, {
      description: 'Validation errors. Empty when valid is true.',
    }),
    normalized: Type.Union([ClickStackValidateWebhookResponseNormalizedSchema, Type.Null()]),
  },
  { ref: 'ClickStackValidateWebhookResponse' },
)

export type ClickStackValidateWebhookResponse = Static<
  typeof ClickStackValidateWebhookResponseSchema
>

export const AssignedRoleSchema = Type.Object(
  {
    roleId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier of the role' }),
    ),
    roleName: Type.Optional(Type.String({ description: 'Human-readable name of the role' })),
    roleType: Type.Optional(
      Type.Union([Type.Literal('system'), Type.Literal('custom')], {
        description: 'Type of role: system (predefined) or custom (organization-defined)',
      }),
    ),
  },
  { ref: 'AssignedRole' },
)

export type AssignedRole = Static<typeof AssignedRoleSchema>

export const MemberSchema = Type.Object(
  {
    userId: Type.Optional(
      Type.String({
        description:
          'Unique user ID. If a user is a member in multiple organizations this ID will stay the same.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the member as set a personal user profile.' }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Email of the member as set in personal user profile.',
      }),
    ),
    role: Type.Optional(
      Type.Union([Type.Literal('admin'), Type.Literal('developer')], {
        description:
          'DEPRECATED. Use `assignedRoles` instead. Role of the member in the organization. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.',
        deprecated: true,
      }),
    ),
    joinedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp the member joined the organization. ISO-8601.',
      }),
    ),
    assignedRoles: Type.Optional(
      Type.Array(AssignedRoleSchema, {
        description: 'Custom roles and System roles assigned to this member',
      }),
    ),
  },
  { ref: 'Member' },
)

export type Member = Static<typeof MemberSchema>

export const InvitationSchema = Type.Object(
  {
    role: Type.Optional(
      Type.Union([Type.Literal('admin'), Type.Literal('developer')], {
        description:
          'DEPRECATED. Use `assignedRoles` instead. Role of the invited user in the organization. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect the role assignment that will be applied.',
        deprecated: true,
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique invitation ID.' })),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description:
          'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Invitation creation timestamp. ISO-8601.' }),
    ),
    expireAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp the invitation expires. ISO-8601.',
      }),
    ),
    assignedRoles: Type.Optional(
      Type.Array(AssignedRoleSchema, {
        description:
          'Custom roles and System roles that will be assigned to the user when they accept the invitation',
      }),
    ),
  },
  { ref: 'Invitation' },
)

export type Invitation = Static<typeof InvitationSchema>

export const LicenseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique license ID.' })),
    name: Type.Optional(Type.String({ description: 'User-provided name for the license.' })),
    expiration: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Expiration timestamp, inherited from the organization's licensing terms. Absent when the organization has no licensing terms configured. ISO-8601.",
      }),
    ),
    memory: Type.Optional(Type.String({ description: 'Memory reserved for license.' })),
    environmentFingerprint: Type.Optional(
      Type.String({ description: 'Environment fingerprint generated by private infrastructure.' }),
    ),
  },
  { ref: 'License' },
)

export type License = Static<typeof LicenseSchema>

export const ScimEnterpriseManagerSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: "The id of the SCIM resource representing the user's manager." }),
    ),
    displayName: Type.Optional(
      Type.String({ description: "The displayName of the user's manager." }),
    ),
  },
  { ref: 'ScimEnterpriseManager' },
)

export type ScimEnterpriseManager = Static<typeof ScimEnterpriseManagerSchema>

export const ScimEnterpriseUserSchema = Type.Object(
  {
    employeeNumber: Type.Optional(
      Type.String({
        description:
          'Numeric or alphanumeric identifier assigned to a person, typically based on order of hire or association with an organization.',
      }),
    ),
    costCenter: Type.Optional(
      Type.String({ description: 'Identifies the name of a cost center.' }),
    ),
    organization: Type.Optional(
      Type.String({ description: 'Identifies the name of an organization.' }),
    ),
    division: Type.Optional(Type.String({ description: 'Identifies the name of a division.' })),
    department: Type.Optional(Type.String({ description: 'Identifies the name of a department.' })),
    manager: Type.Optional(ScimEnterpriseManagerSchema),
  },
  { ref: 'ScimEnterpriseUser' },
)

export type ScimEnterpriseUser = Static<typeof ScimEnterpriseUserSchema>

export const ScimUserNameSchema = Type.Object(
  {
    formatted: Type.Optional(
      Type.String({
        description: 'The full name, including all middle names, titles, and suffixes.',
      }),
    ),
    familyName: Type.Optional(Type.String({ description: 'The family name of the User.' })),
    givenName: Type.Optional(Type.String({ description: 'The given name of the User.' })),
    middleName: Type.Optional(Type.String({ description: 'The middle name(s) of the User.' })),
    honorificPrefix: Type.Optional(
      Type.String({
        description: 'The honorific prefix(es) of the User, or title in some cultures.',
      }),
    ),
    honorificSuffix: Type.Optional(
      Type.String({ description: 'The honorific suffix(es) of the User.' }),
    ),
  },
  { ref: 'ScimUserName' },
)

export type ScimUserName = Static<typeof ScimUserNameSchema>

export const ScimUserEmailSchema = Type.Object(
  {
    value: Type.String({ format: 'email', description: 'Email address value.' }),
    type: Type.Optional(Type.String({ description: 'Type of email (e.g., "work", "home").' })),
    primary: Type.Optional(
      Type.Boolean({ description: 'A Boolean value indicating the primary email address.' }),
    ),
  },
  { ref: 'ScimUserEmail' },
)

export type ScimUserEmail = Static<typeof ScimUserEmailSchema>

export const ScimUserMetaSchema = Type.Object(
  {
    resourceType: Type.String({ description: 'The name of the resource type of the resource.' }),
    created: Type.String({
      format: 'date-time',
      description: 'The DateTime the Resource was added to the Service Provider.',
    }),
    lastModified: Type.String({
      format: 'date-time',
      description: 'The most recent DateTime the details of this Resource were updated.',
    }),
    location: Type.Optional(
      Type.String({ description: 'The URI of the resource being returned.' }),
    ),
  },
  { ref: 'ScimUserMeta' },
)

export type ScimUserMeta = Static<typeof ScimUserMetaSchema>

export const ScimUserGroupSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: 'The identifier of the group.' })),
    display: Type.Optional(Type.String({ description: 'A human-readable name for the group.' })),
    type: Type.Optional(
      Type.String({
        description: 'A label indicating the attribute\'s function (e.g., "direct" or "indirect").',
      }),
    ),
  },
  { ref: 'ScimUserGroup' },
)

export type ScimUserGroup = Static<typeof ScimUserGroupSchema>

export const ScimUserRoleSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description:
          'The value of a role; a string or label representing a collection of entitlements. No canonical types.',
      }),
    ),
    display: Type.Optional(
      Type.String({ description: 'A human-readable name, primarily used for display purposes.' }),
    ),
    type: Type.Optional(
      Type.String({ description: "A label indicating the attribute's function." }),
    ),
    primary: Type.Optional(
      Type.Boolean({ description: 'A Boolean value indicating the primary or preferred role.' }),
    ),
  },
  { ref: 'ScimUserRole' },
)

export type ScimUserRole = Static<typeof ScimUserRoleSchema>

export const ScimUserEntitlementSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: 'The value of an entitlement.' })),
    display: Type.Optional(
      Type.String({ description: 'A human-readable name for the entitlement.' }),
    ),
    type: Type.Optional(
      Type.String({ description: "A label indicating the attribute's function." }),
    ),
    primary: Type.Optional(
      Type.Boolean({ description: 'A Boolean value indicating the primary entitlement.' }),
    ),
  },
  { ref: 'ScimUserEntitlement' },
)

export type ScimUserEntitlement = Static<typeof ScimUserEntitlementSchema>

export const ScimUserPhoneNumberSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: 'Phone number value.' })),
    type: Type.Optional(
      Type.String({ description: 'Type of phone number (e.g., "work", "home", "mobile").' }),
    ),
    primary: Type.Optional(
      Type.Boolean({ description: 'A Boolean value indicating the preferred phone number.' }),
    ),
  },
  { ref: 'ScimUserPhoneNumber' },
)

export type ScimUserPhoneNumber = Static<typeof ScimUserPhoneNumberSchema>

export const ScimUserImSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: 'Instant messaging address.' })),
    type: Type.Optional(
      Type.String({
        description:
          'Type of IM address (e.g., "aim", "gtalk", "icq", "xmpp", "msn", "skype", "qq").',
      }),
    ),
    primary: Type.Optional(
      Type.Boolean({ description: 'A Boolean value indicating the preferred IM address.' }),
    ),
  },
  { ref: 'ScimUserIm' },
)

export type ScimUserIm = Static<typeof ScimUserImSchema>

export const ScimUserPhotoSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: 'URL of a photo of the User.' })),
    type: Type.Optional(
      Type.String({ description: 'Type of photo (e.g., "photo", "thumbnail").' }),
    ),
    primary: Type.Optional(
      Type.Boolean({ description: 'A Boolean value indicating the preferred photo.' }),
    ),
  },
  { ref: 'ScimUserPhoto' },
)

export type ScimUserPhoto = Static<typeof ScimUserPhotoSchema>

export const ScimUserAddressSchema = Type.Object(
  {
    formatted: Type.Optional(
      Type.String({
        description: 'The full mailing address, formatted for display or use with a mailing label.',
      }),
    ),
    streetAddress: Type.Optional(
      Type.String({ description: 'The full street address component.' }),
    ),
    locality: Type.Optional(Type.String({ description: 'The city or locality component.' })),
    region: Type.Optional(Type.String({ description: 'The state or region component.' })),
    postalCode: Type.Optional(
      Type.String({ description: 'The zip code or postal code component.' }),
    ),
    country: Type.Optional(Type.String({ description: 'The country name component.' })),
    type: Type.Optional(
      Type.String({ description: 'Type of address (e.g., "work", "home", "other").' }),
    ),
    primary: Type.Optional(
      Type.Boolean({ description: 'A Boolean value indicating the preferred mailing address.' }),
    ),
  },
  { ref: 'ScimUserAddress' },
)

export type ScimUserAddress = Static<typeof ScimUserAddressSchema>

export const ScimX509CertificateSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'The value of a X.509 certificate.' })) },
  { ref: 'ScimX509Certificate' },
)

export type ScimX509Certificate = Static<typeof ScimX509CertificateSchema>

export const ScimUserSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), {
      description:
        'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
      examples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
    }),
    id: Type.String({
      description: 'Unique identifier for the SCIM resource. Returned by the server.',
      examples: ['samlp|b7a3c2d1-4e5f-6a7b-8c9d-0e1f2a3b4c5d|user@example.com'],
    }),
    externalId: Type.Optional(
      Type.String({
        description:
          'A String that is an identifier for the resource as defined by the provisioning client.',
        examples: ['ext-user-001'],
      }),
    ),
    userName: Type.String({
      description:
        'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
      examples: ['user@example.com'],
    }),
    name: ScimUserNameSchema,
    displayName: Type.Optional(
      Type.String({ description: 'The name of the User, suitable for display to end-users.' }),
    ),
    nickName: Type.Optional(
      Type.String({ description: 'The casual way to address the user in real life.' }),
    ),
    profileUrl: Type.Optional(
      Type.String({
        description:
          "A fully qualified URL pointing to a page representing the User's online profile.",
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The User\'s title, such as "Vice President".' }),
    ),
    userType: Type.Optional(
      Type.String({
        description: 'Identifies the relationship between the organization and the user.',
      }),
    ),
    preferredLanguage: Type.Optional(
      Type.String({
        description: 'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
      }),
    ),
    active: Type.Boolean({
      description: "A Boolean value indicating the User's administrative status.",
    }),
    emails: Type.Array(ScimUserEmailSchema, { description: 'Email addresses for the user.' }),
    phoneNumbers: Type.Optional(
      Type.Array(ScimUserPhoneNumberSchema, { description: 'Phone numbers for the User.' }),
    ),
    ims: Type.Optional(
      Type.Array(ScimUserImSchema, { description: 'Instant messaging addresses for the User.' }),
    ),
    photos: Type.Optional(
      Type.Array(ScimUserPhotoSchema, { description: 'URLs of photos of the User.' }),
    ),
    addresses: Type.Optional(
      Type.Array(ScimUserAddressSchema, {
        description: 'Physical mailing addresses for the User.',
      }),
    ),
    groups: Type.Optional(
      Type.Array(ScimUserGroupSchema, {
        description:
          'A list of groups to which the user belongs, either through direct membership, through nested groups, or dynamically calculated.',
      }),
    ),
    entitlements: Type.Optional(
      Type.Array(ScimUserEntitlementSchema, {
        description: 'A list of entitlements for the user that represent a thing the user has.',
      }),
    ),
    roles: Type.Optional(
      Type.Array(ScimUserRoleSchema, {
        description:
          'A list of roles for the user that collectively represent who the user is, e.g. "Student", "Faculty". No vocabulary or syntax is specified; role value is a string or label representing a collection of entitlements. RFC 7643.',
      }),
    ),
    x509Certificates: Type.Optional(
      Type.Array(ScimX509CertificateSchema, {
        description: 'A list of certificates issued to the User.',
      }),
    ),
    'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
      Type.Optional(ScimEnterpriseUserSchema),
    meta: ScimUserMetaSchema,
  },
  { ref: 'ScimUser' },
)

export type ScimUser = Static<typeof ScimUserSchema>

export const ScimUserPostRequestSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), {
      description:
        'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
      examples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
    }),
    id: Type.Optional(
      Type.String({
        description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
      }),
    ),
    meta: Type.Optional(ScimUserMetaSchema),
    userName: Type.String({
      description:
        'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
      examples: ['user@example.com'],
    }),
    externalId: Type.Optional(
      Type.String({
        description:
          'A String that is an identifier for the resource as defined by the provisioning client.',
        examples: ['ext-user-001'],
      }),
    ),
    name: Type.Optional(ScimUserNameSchema),
    displayName: Type.Optional(
      Type.String({ description: 'The name of the User, suitable for display to end-users.' }),
    ),
    nickName: Type.Optional(
      Type.String({ description: 'The casual way to address the user in real life.' }),
    ),
    profileUrl: Type.Optional(
      Type.String({
        description:
          "A fully qualified URL pointing to a page representing the User's online profile.",
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The User\'s title, such as "Vice President".' }),
    ),
    userType: Type.Optional(
      Type.String({
        description: 'Identifies the relationship between the organization and the user.',
      }),
    ),
    preferredLanguage: Type.Optional(
      Type.String({
        description: 'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description:
          "A Boolean value indicating the User's administrative status. Defaults to true if not specified.",
      }),
    ),
    password: Type.Optional(
      Type.String({
        description: "The User's cleartext password. Write-only; never returned in responses.",
      }),
    ),
    emails: Type.Array(ScimUserEmailSchema, { description: 'Email addresses for the user.' }),
    phoneNumbers: Type.Optional(
      Type.Array(ScimUserPhoneNumberSchema, { description: 'Phone numbers for the User.' }),
    ),
    ims: Type.Optional(
      Type.Array(ScimUserImSchema, { description: 'Instant messaging addresses for the User.' }),
    ),
    photos: Type.Optional(
      Type.Array(ScimUserPhotoSchema, { description: 'URLs of photos of the User.' }),
    ),
    addresses: Type.Optional(
      Type.Array(ScimUserAddressSchema, {
        description: 'Physical mailing addresses for the User.',
      }),
    ),
    groups: Type.Optional(
      Type.Array(ScimUserGroupSchema, {
        description:
          'A list of groups to which the user belongs. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
      }),
    ),
    entitlements: Type.Optional(
      Type.Array(ScimUserEntitlementSchema, {
        description: 'A list of entitlements for the user that represent a thing the user has.',
      }),
    ),
    roles: Type.Optional(
      Type.Array(ScimUserRoleSchema, {
        description:
          'A list of roles for the user. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
      }),
    ),
    x509Certificates: Type.Optional(
      Type.Array(ScimX509CertificateSchema, {
        description: 'A list of certificates issued to the User.',
      }),
    ),
    'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
      Type.Optional(ScimEnterpriseUserSchema),
  },
  { ref: 'ScimUserPostRequest' },
)

export type ScimUserPostRequest = Static<typeof ScimUserPostRequestSchema>

export const ScimListResponseSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), {
      description: 'Must be ["urn:ietf:params:scim:api:messages:2.0:ListResponse"].',
    }),
    totalResults: Type.Integer({ description: 'Total number of results matching the query.' }),
    startIndex: Type.Integer({
      description: '1-based index of the first result in the current set.',
    }),
    itemsPerPage: Type.Integer({ description: 'Number of resources returned in this response.' }),
    Resources: Type.Array(ScimUserSchema, { description: 'Array of SCIM User resources.' }),
  },
  { ref: 'ScimListResponse' },
)

export type ScimListResponse = Static<typeof ScimListResponseSchema>

export const ScimPatchOperationSchema = Type.Object(
  {
    op: Type.Union([Type.Literal('add'), Type.Literal('replace'), Type.Literal('remove')], {
      description: 'The operation to perform.',
      examples: ['replace'],
    }),
    path: Type.Optional(
      Type.String({ description: 'Target attribute path (e.g. "active", "userName").' }),
    ),
    value: Type.Optional(Type.String({ description: 'New value for the attribute.' })),
  },
  { ref: 'ScimPatchOperation' },
)

export type ScimPatchOperation = Static<typeof ScimPatchOperationSchema>

export const ScimGroupMetaSchema = Type.Object(
  {
    resourceType: Type.String({ description: 'Always "Group".' }),
    created: Type.String({ format: 'date-time', description: 'DateTime the Group was created.' }),
    lastModified: Type.String({
      format: 'date-time',
      description: 'DateTime the Group was last modified.',
    }),
    location: Type.Optional(Type.String({ description: 'The URI of this Group resource.' })),
  },
  { ref: 'ScimGroupMeta' },
)

export type ScimGroupMeta = Static<typeof ScimGroupMetaSchema>

export const ScimPatchOpSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), {
      description: 'Must include "urn:ietf:params:scim:api:messages:2.0:PatchOp".',
    }),
    Operations: Type.Array(ScimPatchOperationSchema, {
      description: 'List of PATCH operations to apply.',
    }),
    id: Type.Optional(
      Type.String({
        description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
      }),
    ),
    meta: Type.Optional(
      Type.Union([ScimUserMetaSchema, ScimGroupMetaSchema], {
        description: 'Server-assigned metadata echoed back by the IdP. Ignored on write.',
      }),
    ),
  },
  { ref: 'ScimPatchOp' },
)

export type ScimPatchOp = Static<typeof ScimPatchOpSchema>

export const ScimUserPutRequestSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), {
      description:
        'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
      examples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
    }),
    id: Type.Optional(
      Type.String({
        description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
      }),
    ),
    meta: Type.Optional(ScimUserMetaSchema),
    userName: Type.String({
      description:
        'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
      examples: ['user@example.com'],
    }),
    externalId: Type.Optional(
      Type.String({
        description:
          'A String that is an identifier for the resource as defined by the provisioning client.',
        examples: ['ext-user-001'],
      }),
    ),
    name: Type.Optional(ScimUserNameSchema),
    displayName: Type.Optional(
      Type.String({ description: 'The name of the User, suitable for display to end-users.' }),
    ),
    nickName: Type.Optional(
      Type.String({ description: 'The casual way to address the user in real life.' }),
    ),
    profileUrl: Type.Optional(
      Type.String({
        description:
          "A fully qualified URL pointing to a page representing the User's online profile.",
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The User\'s title, such as "Vice President".' }),
    ),
    userType: Type.Optional(
      Type.String({
        description: 'Identifies the relationship between the organization and the user.',
      }),
    ),
    preferredLanguage: Type.Optional(
      Type.String({
        description: 'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description:
          "A Boolean value indicating the User's administrative status. Defaults to true if not specified.",
      }),
    ),
    password: Type.Optional(
      Type.String({
        description: "The User's cleartext password. Write-only; never returned in responses.",
      }),
    ),
    emails: Type.Array(ScimUserEmailSchema, { description: 'Email addresses for the user.' }),
    phoneNumbers: Type.Optional(
      Type.Array(ScimUserPhoneNumberSchema, { description: 'Phone numbers for the User.' }),
    ),
    ims: Type.Optional(
      Type.Array(ScimUserImSchema, { description: 'Instant messaging addresses for the User.' }),
    ),
    photos: Type.Optional(
      Type.Array(ScimUserPhotoSchema, { description: 'URLs of photos of the User.' }),
    ),
    addresses: Type.Optional(
      Type.Array(ScimUserAddressSchema, {
        description: 'Physical mailing addresses for the User.',
      }),
    ),
    groups: Type.Optional(
      Type.Array(ScimUserGroupSchema, {
        description:
          'A list of groups to which the user belongs. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
      }),
    ),
    entitlements: Type.Optional(
      Type.Array(ScimUserEntitlementSchema, {
        description: 'A list of entitlements for the user that represent a thing the user has.',
      }),
    ),
    roles: Type.Optional(
      Type.Array(ScimUserRoleSchema, {
        description:
          'A list of roles for the user. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
      }),
    ),
    x509Certificates: Type.Optional(
      Type.Array(ScimX509CertificateSchema, {
        description: 'A list of certificates issued to the User.',
      }),
    ),
    'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
      Type.Optional(ScimEnterpriseUserSchema),
  },
  { ref: 'ScimUserPutRequest' },
)

export type ScimUserPutRequest = Static<typeof ScimUserPutRequestSchema>

export const ScimGroupMemberSchema = Type.Object(
  {
    value: Type.String({ description: 'The identifier of the member (user ID).' }),
    display: Type.Optional(Type.String({ description: 'A human-readable name for the member.' })),
    type: Type.Optional(
      Type.String({ description: 'Indicates the type of resource, typically "User".' }),
    ),
  },
  { ref: 'ScimGroupMember' },
)

export type ScimGroupMember = Static<typeof ScimGroupMemberSchema>

export const ScimGroupSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), {
      description: 'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
      examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']],
    }),
    id: Type.String({
      format: 'uuid',
      description: 'Unique identifier for this Group (corresponds to Role ID).',
    }),
    externalId: Type.Optional(
      Type.String({
        description: 'Identifier for the resource as defined by the provisioning client.',
      }),
    ),
    displayName: Type.String({
      description: 'Human-readable name for the Group. Maps to Role name.',
    }),
    members: Type.Optional(
      Type.Array(ScimGroupMemberSchema, { description: 'Members of the Group.' }),
    ),
    meta: ScimGroupMetaSchema,
  },
  { ref: 'ScimGroup' },
)

export type ScimGroup = Static<typeof ScimGroupSchema>

export const ScimGroupPostRequestSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), {
      description: 'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
      examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']],
    }),
    externalId: Type.Optional(
      Type.String({
        description: 'Identifier for the resource as defined by the provisioning client.',
      }),
    ),
    displayName: Type.String({
      description: 'Human-readable name for the Group. Maps to Role name.',
    }),
    members: Type.Optional(
      Type.Array(ScimGroupMemberSchema, { description: 'Members of the Group.' }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
      }),
    ),
    meta: Type.Optional(ScimGroupMetaSchema),
  },
  { ref: 'ScimGroupPostRequest' },
)

export type ScimGroupPostRequest = Static<typeof ScimGroupPostRequestSchema>

export const ScimGroupPutRequestSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), {
      description: 'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
      examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']],
    }),
    externalId: Type.Optional(
      Type.String({
        description: 'Identifier for the resource as defined by the provisioning client.',
      }),
    ),
    displayName: Type.String({
      description: 'Human-readable name for the Group. Maps to Role name.',
    }),
    members: Type.Optional(
      Type.Array(ScimGroupMemberSchema, { description: 'Members of the Group.' }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
      }),
    ),
    meta: Type.Optional(ScimGroupMetaSchema),
  },
  { ref: 'ScimGroupPutRequest' },
)

export type ScimGroupPutRequest = Static<typeof ScimGroupPutRequestSchema>

export const ScimGroupListResponseSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), {
      description: 'Must be ["urn:ietf:params:scim:api:messages:2.0:ListResponse"].',
    }),
    totalResults: Type.Integer({ description: 'Total number of Groups matching the query.' }),
    startIndex: Type.Integer({
      description: '1-based index of the first result in the current set.',
    }),
    itemsPerPage: Type.Integer({ description: 'Number of resources returned in this response.' }),
    Resources: Type.Array(ScimGroupSchema, { description: 'Array of SCIM Group resources.' }),
  },
  { ref: 'ScimGroupListResponse' },
)

export type ScimGroupListResponse = Static<typeof ScimGroupListResponseSchema>

export const ScimBooleanFeatureSchema = Type.Object(
  { supported: Type.Boolean({ description: 'Whether the feature is supported.' }) },
  { ref: 'ScimBooleanFeature' },
)

export type ScimBooleanFeature = Static<typeof ScimBooleanFeatureSchema>

export const ScimServiceProviderConfigPatchSchema = Type.Object(
  { supported: Type.Boolean({ description: 'Whether PATCH is supported.' }) },
  { ref: 'ScimServiceProviderConfigPatch' },
)

export type ScimServiceProviderConfigPatch = Static<typeof ScimServiceProviderConfigPatchSchema>

export const ScimServiceProviderConfigBulkSchema = Type.Object(
  {
    supported: Type.Boolean({ description: 'Whether bulk operations are supported.' }),
    maxOperations: Type.Integer({ description: 'Maximum number of bulk operations per request.' }),
    maxPayloadSize: Type.Integer({
      description: 'Maximum payload size for bulk requests in bytes.',
    }),
  },
  { ref: 'ScimServiceProviderConfigBulk' },
)

export type ScimServiceProviderConfigBulk = Static<typeof ScimServiceProviderConfigBulkSchema>

export const ScimServiceProviderConfigFilterSchema = Type.Object(
  {
    supported: Type.Boolean({ description: 'Whether filter is supported.' }),
    maxResults: Type.Integer({ description: 'Maximum number of results per filter query.' }),
  },
  { ref: 'ScimServiceProviderConfigFilter' },
)

export type ScimServiceProviderConfigFilter = Static<typeof ScimServiceProviderConfigFilterSchema>

export const ScimAuthenticationSchemeSchema = Type.Object(
  {
    type: Type.String({
      description: 'The authentication scheme type (e.g., "httpbasic", "oauthbearertoken").',
    }),
    name: Type.String({ description: 'The common authentication scheme name.' }),
    description: Type.String({ description: 'A description of the authentication scheme.' }),
    specUri: Type.Optional(
      Type.String({ description: 'An HTTP-addressable URL pointing to the scheme specification.' }),
    ),
    primary: Type.Optional(
      Type.Boolean({
        description: 'A Boolean value indicating the primary authentication scheme.',
      }),
    ),
  },
  { ref: 'ScimAuthenticationScheme' },
)

export type ScimAuthenticationScheme = Static<typeof ScimAuthenticationSchemeSchema>

export const ScimServiceProviderConfigMetaSchema = Type.Object(
  {
    resourceType: Type.String({ description: 'The resource type of this resource.' }),
    location: Type.String({ description: 'The URI of this resource.' }),
  },
  { ref: 'ScimServiceProviderConfigMeta' },
)

export type ScimServiceProviderConfigMeta = Static<typeof ScimServiceProviderConfigMetaSchema>

export const ScimServiceProviderConfigSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), { description: 'SCIM schema URIs.' }),
    documentationUri: Type.Optional(
      Type.String({ description: 'URI of the service documentation.' }),
    ),
    patch: ScimServiceProviderConfigPatchSchema,
    bulk: ScimServiceProviderConfigBulkSchema,
    filter: ScimServiceProviderConfigFilterSchema,
    changePassword: ScimBooleanFeatureSchema,
    sort: ScimBooleanFeatureSchema,
    etag: ScimBooleanFeatureSchema,
    authenticationSchemes: Type.Array(ScimAuthenticationSchemeSchema, {
      description: 'Supported authentication schemes.',
    }),
    meta: ScimServiceProviderConfigMetaSchema,
  },
  { ref: 'ScimServiceProviderConfig' },
)

export type ScimServiceProviderConfig = Static<typeof ScimServiceProviderConfigSchema>

export const ScimSchemaExtensionSchema = Type.Object(
  {
    schema: Type.String({ description: 'The URI of a schema extension.' }),
    required: Type.Boolean({ description: 'Whether the schema extension is required.' }),
  },
  { ref: 'ScimSchemaExtension' },
)

export type ScimSchemaExtension = Static<typeof ScimSchemaExtensionSchema>

export const ScimResourceTypeMetaSchema = Type.Object(
  {
    resourceType: Type.String({ description: 'The resource type.' }),
    location: Type.String({ description: 'The URI of this resource.' }),
  },
  { ref: 'ScimResourceTypeMeta' },
)

export type ScimResourceTypeMeta = Static<typeof ScimResourceTypeMetaSchema>

export const ScimResourceTypeSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), { description: 'SCIM schema URIs.' }),
    id: Type.String({ description: 'The resource type ID.' }),
    name: Type.String({ description: 'The resource type name.' }),
    endpoint: Type.String({ description: 'The endpoint path for this resource type.' }),
    description: Type.String({ description: 'A description of the resource type.' }),
    schema: Type.String({ description: 'The primary schema URI for this resource type.' }),
    schemaExtensions: Type.Array(ScimSchemaExtensionSchema, {
      description: 'Optional schema extensions for this resource type.',
    }),
    meta: ScimResourceTypeMetaSchema,
  },
  { ref: 'ScimResourceType' },
)

export type ScimResourceType = Static<typeof ScimResourceTypeSchema>

export const ScimResourceTypeListResponseSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), { description: 'SCIM schema URIs.' }),
    totalResults: Type.Integer({ description: 'Total number of resource types.' }),
    itemsPerPage: Type.Integer({ description: 'Number of resources per page.' }),
    startIndex: Type.Integer({ description: '1-based start index.' }),
    Resources: Type.Array(ScimResourceTypeSchema, {
      description: 'Array of resource type definitions.',
    }),
  },
  { ref: 'ScimResourceTypeListResponse' },
)

export type ScimResourceTypeListResponse = Static<typeof ScimResourceTypeListResponseSchema>

export const ScimSchemaMetaSchema = Type.Object(
  {
    resourceType: Type.String({ description: 'The resource type.' }),
    location: Type.String({ description: 'The URI of this schema.' }),
  },
  { ref: 'ScimSchemaMeta' },
)

export type ScimSchemaMeta = Static<typeof ScimSchemaMetaSchema>

export const ScimSchemaAttributeSchema = Type.Cyclic(
  {
    ScimSchemaAttributeSchema: Type.Object({
      name: Type.String({ description: 'The attribute name.' }),
      type: Type.String({
        description: 'The attribute type (e.g., "string", "boolean", "complex").',
      }),
      subAttributes: Type.Optional(
        Type.Array(Type.Ref('ScimSchemaAttributeSchema'), {
          description: 'Sub-attributes for complex attributes.',
        }),
      ),
      multiValued: Type.Boolean({ description: 'Whether the attribute can have multiple values.' }),
      description: Type.String({ description: 'A human-readable description of the attribute.' }),
      required: Type.Boolean({ description: 'Whether the attribute is required.' }),
      caseExact: Type.Optional(
        Type.Boolean({ description: 'Whether the string attribute is case sensitive.' }),
      ),
      mutability: Type.String({
        description: 'The circumstances under which the value of the attribute can be (re)defined.',
      }),
      returned: Type.String({
        description:
          'The circumstances under which an attribute and associated values are returned.',
      }),
      uniqueness: Type.Optional(
        Type.String({
          description: 'How the service provider enforces uniqueness of attribute values.',
        }),
      ),
      referenceTypes: Type.Optional(
        Type.Array(Type.String(), { description: 'A multi-valued array of JSON strings.' }),
      ),
      canonicalValues: Type.Optional(
        Type.Array(Type.String(), {
          description: 'A collection of suggested canonical values that MAY be used.',
        }),
      ),
    }),
  },
  'ScimSchemaAttributeSchema',
  { ref: 'ScimSchemaAttribute' },
)

export type ScimSchemaAttribute = Static<typeof ScimSchemaAttributeSchema>

export const ScimSchemaSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), { description: 'SCIM schema URIs.' }),
    id: Type.String({ description: 'The unique URI of the schema.' }),
    name: Type.String({ description: 'The schema name.' }),
    description: Type.String({ description: 'A description of the schema.' }),
    attributes: Type.Array(ScimSchemaAttributeSchema, {
      description: 'Service provider attributes comprising the schema.',
    }),
    meta: ScimSchemaMetaSchema,
  },
  { ref: 'ScimSchema' },
)

export type ScimSchema = Static<typeof ScimSchemaSchema>

export const ScimSchemaListResponseSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), { description: 'SCIM schema URIs.' }),
    totalResults: Type.Integer({ description: 'Total number of schemas.' }),
    itemsPerPage: Type.Integer({ description: 'Number of schemas per page.' }),
    startIndex: Type.Integer({ description: '1-based start index.' }),
    Resources: Type.Array(ScimSchemaSchema, { description: 'Array of schema definitions.' }),
  },
  { ref: 'ScimSchemaListResponse' },
)

export type ScimSchemaListResponse = Static<typeof ScimSchemaListResponseSchema>

export const ApiKeySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique API key ID.' })),
    name: Type.Optional(Type.String({ description: 'Name of the key' })),
    state: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: "State of the key: 'enabled', 'disabled'.",
      }),
    ),
    roles: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('admin'),
          Type.Literal('developer'),
          Type.Literal('query_endpoints'),
        ]),
        {
          description:
            'DEPRECATED. Use `assignedRoles` instead. List of roles assigned to the key. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.',
          deprecated: true,
        },
      ),
    ),
    assignedRoles: Type.Optional(
      Type.Array(AssignedRoleSchema, {
        description: 'Custom roles and System roles assigned to this API key',
      }),
    ),
    keySuffix: Type.Optional(Type.String({ description: 'Last 4 letters of the key.' })),
    createdAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp the key was created. ISO-8601.' }),
    ),
    expireAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
        }),
        Type.Null(),
      ]),
    ),
    usedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp the key was used last time, with one-minute precision. If not present the key was never used. ISO-8601.',
      }),
    ),
    ipAccessList: Type.Optional(
      Type.Array(IpAccessListEntrySchema, {
        description: 'List of IP addresses allowed to access the API using this key',
      }),
    ),
  },
  { ref: 'ApiKey' },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const ApiKeyHashDataSchema = Type.Object(
  {
    keyIdHash: Type.Optional(Type.String({ description: 'Hash of the key ID. ' })),
    keyIdSuffix: Type.Optional(
      Type.String({
        description:
          'Last 4 digits of the key ID. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
      }),
    ),
    keySecretHash: Type.Optional(
      Type.String({
        description:
          'Hash of the key secret. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
      }),
    ),
  },
  { ref: 'ApiKeyHashData' },
)

export type ApiKeyHashData = Static<typeof ApiKeyHashDataSchema>

export const ByocCustomerAuthorizedAccessSchema = Type.Object(
  {
    mode: Type.String({
      description:
        'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. When the setting has never been configured this is `always`, the data plane default',
      examples: ['window'],
    }),
    startTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Start of the access window. ISO-8601. Present only when `mode` is `window`',
      }),
    ),
    durationSeconds: Type.Optional(
      Type.Integer({
        description:
          'Length of the access window in seconds, counted from `startTimestamp`. Present only when `mode` is `window`',
        examples: [14400],
      }),
    ),
    allowed: Type.Boolean({
      description:
        'Whether the data plane currently allows ClickHouse personnel access, evaluated at the time of the request',
    }),
    windowEndTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'End of the current access window. ISO-8601. Present only while access is allowed until a deadline',
      }),
    ),
  },
  { ref: 'ByocCustomerAuthorizedAccess' },
)

export type ByocCustomerAuthorizedAccess = Static<typeof ByocCustomerAuthorizedAccessSchema>

export const ByocCustomerAuthorizedAccessPatchRequestSchema = Type.Object(
  {
    mode: Type.String({
      description:
        'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. `always` allows access, `never` denies it, and `window` allows it during a single time window described by `startTimestamp` and `durationSeconds`',
      examples: ['window'],
    }),
    startTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Start of the access window. ISO-8601. Required when `mode` is `window`, not allowed otherwise',
      }),
    ),
    durationSeconds: Type.Optional(
      Type.Integer({
        description:
          'Length of the access window in seconds, from 1 to 172800 (48 hours). Required when `mode` is `window`, not allowed otherwise',
        examples: [14400],
      }),
    ),
  },
  { ref: 'ByocCustomerAuthorizedAccessPatchRequest' },
)

export type ByocCustomerAuthorizedAccessPatchRequest = Static<
  typeof ByocCustomerAuthorizedAccessPatchRequestSchema
>

export const WhoamiOrganizationSchema = Type.Object(
  {
    organizationId: Type.String({
      format: 'uuid',
      description: 'ID of the organization the user belongs to.',
    }),
    organizationName: Type.String({ description: 'Name of the organization.' }),
  },
  { ref: 'WhoamiOrganization' },
)

export type WhoamiOrganization = Static<typeof WhoamiOrganizationSchema>

export const WhoamiUserSchema = Type.Object(
  {
    actorType: Type.Literal('user', {
      description: 'Discriminator identifying the caller as a user (JWT or clickhousectl token).',
    }),
    userId: Type.String({ format: 'uuid', description: 'Unique ID of the user.' }),
    email: Type.String({ format: 'email', description: 'Email address of the user.' }),
    name: Type.String({ description: 'Full name of the user.' }),
    organizations: Type.Array(WhoamiOrganizationSchema, {
      description: 'Organizations the user belongs to.',
    }),
  },
  { ref: 'WhoamiUser' },
)

export type WhoamiUser = Static<typeof WhoamiUserSchema>

export const WhoamiApiKeySchema = Type.Object(
  {
    actorType: Type.Literal('apiKey', {
      description: 'Discriminator identifying the caller as an organization API key.',
    }),
    keyId: Type.String({ description: 'Unique ID of the API key.' }),
    name: Type.String({ description: 'Name of the API key.' }),
    organizationId: Type.String({
      format: 'uuid',
      description: 'ID of the organization that owns the API key.',
    }),
  },
  { ref: 'WhoamiApiKey' },
)

export type WhoamiApiKey = Static<typeof WhoamiApiKeySchema>

export const WhoamiSchema = Type.Union([WhoamiUserSchema, WhoamiApiKeySchema], { ref: 'Whoami' })

export type Whoami = Static<typeof WhoamiSchema>

export const NotificationSettingSchema = Type.Object(
  {
    type: Type.String({
      description:
        'Notification type the setting applies to, named as in [List notification types](#tag/Notifications/operation/notificationTypesGetList). New types are added over time, so treat this as an open set.',
      examples: ['service_backup_failed'],
    }),
    resourceType: Type.String({
      description:
        'Kind of resource `resourceId` identifies. Current values: service, organization, clickpipe, postgres. New values may be added over time. [List notification types](#tag/Notifications/operation/notificationTypesGetList) reports the same value for every notification of a given type.',
      examples: ['service'],
    }),
    resourceId: Type.String({
      description:
        'ID of the resource the setting applies to, of the kind `resourceType` gives. Settings that apply to the organization itself, such as billing notifications, carry the organization ID.',
    }),
    channelType: Type.String({
      description: "Delivery channel the setting applies to. One of 'ui', 'email'.",
      examples: ['email'],
    }),
    effect: Type.String({
      description:
        "Whether the member receives this notification on this channel for this resource. One of 'enabled', 'disabled'.",
      examples: ['disabled'],
    }),
  },
  { ref: 'NotificationSetting' },
)

export type NotificationSetting = Static<typeof NotificationSettingSchema>

export const NotificationSettingRuleSchema = Type.Object(
  {
    effect: Type.String({
      description:
        "What the rule does to the settings it names. One of 'enabled', 'disabled', 'inherit'. 'inherit' removes the setting, so the notification follows the platform default for the member's role again, whoever set it.",
      examples: ['enabled'],
    }),
    notifications: Type.Array(Type.String(), {
      minItems: 1,
      description:
        'Notification types the rule applies to, named as in [List notification types](#tag/Notifications/operation/notificationTypesGetList).',
      examples: [['service_backup_failed']],
    }),
    resources: Type.Array(Type.String(), {
      minItems: 1,
      description:
        'IDs of the resources the rule applies to, of the kind each notification type reports as its `resourceType`. Name every ID: there are no wildcards, and a rule covers no resource created afterwards. Notification types that apply to the organization itself, such as billing, take the organization ID.',
    }),
    channels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Delivery channels the rule applies to. One of 'ui', 'email'. Omit to apply the rule to every channel.",
        examples: [['ui', 'email']],
      }),
    ),
  },
  { ref: 'NotificationSettingRule' },
)

export type NotificationSettingRule = Static<typeof NotificationSettingRuleSchema>

export const MemberNotificationSettingsPatchResponseSchema = Type.Object(
  {
    settings: Type.Array(NotificationSettingSchema, {
      description:
        "The member's settings for what the request addressed, after the change. A setting the request set to 'inherit' is absent, because it no longer exists.",
    }),
  },
  { ref: 'MemberNotificationSettingsPatchResponse' },
)

export type MemberNotificationSettingsPatchResponse = Static<
  typeof MemberNotificationSettingsPatchResponseSchema
>

export const NotificationTypeSchema = Type.Object(
  {
    name: Type.String({
      description: 'Stable identifier of the notification type. Never renamed or reused.',
      examples: ['service_backup_failed'],
    }),
    title: Type.String({
      description: 'Human-readable name of the notification type.',
      examples: ['Backup failed'],
    }),
    description: Type.Optional(
      Type.String({
        description:
          'Longer explanation of what the notification reports. Omitted for types that have none.',
      }),
    ),
    category: Type.String({
      description:
        'Broad grouping the notification type belongs to. Current values: billing, service, clickpipe, postgres. New values may be added over time.',
      examples: ['service'],
    }),
    severity: Type.Union(
      [Type.Literal('info'), Type.Literal('warning'), Type.Literal('critical')],
      { description: 'Relative importance of notifications of this type.', examples: ['warning'] },
    ),
    resourceType: Type.String({
      description:
        'Kind of resource a notification of this type is about. Current values: service, organization, clickpipe, postgres. New values may be added over time.',
      examples: ['service'],
    }),
    isConfigurable: Type.Boolean({
      description:
        'Whether the per-role delivery default can be changed. When false the role default is frozen; this does not mean the notification is always delivered.',
    }),
    isAvailable: Type.Boolean({
      description:
        'False when the caller lacks the permission this type requires. The type is still returned, just flagged.',
    }),
  },
  { ref: 'NotificationType' },
)

export type NotificationType = Static<typeof NotificationTypeSchema>

export const PublicPreviewSchema = Type.Object(
  {
    id: Type.String({
      description: 'Stable identifier of the preview feature.',
      examples: ['preview-id'],
    }),
    name: Type.String({ description: 'Name of the preview feature.' }),
    description: Type.String({ description: 'What the preview feature does.' }),
    docsUrl: Type.String({
      description: 'Link to the documentation of the preview feature.',
      examples: ['https://clickhouse.com/docs'],
    }),
    enabled: Type.Boolean({
      description: 'Whether the preview feature is on for the organization.',
    }),
    canToggle: Type.Boolean({
      description: 'Whether the caller may switch the preview feature on or off.',
    }),
  },
  { ref: 'PublicPreview' },
)

export type PublicPreview = Static<typeof PublicPreviewSchema>

export const OrganizationQuotaSchema = Type.Object(
  {
    quotaCode: Type.Union(
      [
        Type.Literal('services-per-organization'),
        Type.Literal('postgres-services-per-organization'),
        Type.Literal('replicas-per-warehouse'),
        Type.Literal('api-keys-per-organization'),
      ],
      {
        description: 'Stable identifier of the quota. Use it to request a single quota by code.',
        examples: ['services-per-organization'],
      },
    ),
    name: Type.String({
      description: 'Human-readable name of the quota.',
      examples: ['Services per organization'],
    }),
    description: Type.String({
      description: 'Explanation of the resource the quota limits and how the limit is applied.',
    }),
    scope: Type.Union([Type.Literal('organization'), Type.Literal('warehouse')], {
      description:
        'Granularity at which the limit is applied. For example, `replicas-per-warehouse` is an organization-wide setting that limits each warehouse individually.',
      examples: ['organization'],
    }),
    value: Type.Integer({
      minimum: 0,
      description:
        'Limit currently applied to the organization, including any adjustments made for the organization. The value can change when the billing status of the organization changes.',
      examples: [20],
    }),
    usage: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Current consumption of the quota. Omitted for quotas that do not report usage. Usage can exceed `value` when a limit was lowered after resources were created; existing resources are not affected.',
        examples: [3],
      }),
    ),
    adjustable: Type.Boolean({
      description:
        'Whether the limit can be raised for the organization by contacting ClickHouse support.',
    }),
  },
  { ref: 'OrganizationQuota' },
)

export type OrganizationQuota = Static<typeof OrganizationQuotaSchema>

export const ServiceProfileSchema = Type.Object(
  {
    profile: Type.Optional(
      Type.String({
        description:
          "Profile name to pass as `profile` when creating a service (e.g. 'v1-standard-byoc-4').",
      }),
    ),
    cpuCores: Type.Optional(
      Type.Number({
        description:
          "Number of vCPUs per replica. For v2-default, ignore this value: a Gen 2 service's size is set by the minReplicaMemoryGb and maxReplicaMemoryGb you send when creating or scaling it, not by the profile.",
      }),
    ),
    memoryGi: Type.Optional(
      Type.Number({
        description:
          "Memory per replica in GiB. A BYOC service pinned to this profile must send minReplicaMemoryGb and maxReplicaMemoryGb equal to this value. A BYOC service that scales vertically (no profile, minReplicaMemoryGb lower than maxReplicaMemoryGb) takes both bounds from the memoryGi values in this list. For v2-default, ignore this value: a Gen 2 service's size is set by the minReplicaMemoryGb and maxReplicaMemoryGb you send when creating or scaling it, not by the profile.",
      }),
    ),
  },
  { ref: 'ServiceProfile' },
)

export type ServiceProfile = Static<typeof ServiceProfileSchema>

export const ActiveBalanceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique ID of the prepaid balance.' }),
    ),
    remainingPrepaidCredits: Type.Optional(
      Type.Number({
        description: 'Remaining credits available on this balance, in ClickHouse Credits (CHCs).',
      }),
    ),
    totalAmount: Type.Optional(
      Type.Number({
        description: 'Total credits granted on this balance, in ClickHouse Credits (CHCs).',
      }),
    ),
    amountSpent: Type.Optional(
      Type.Number({
        description: 'Credits spent from this balance, in ClickHouse Credits (CHCs).',
      }),
    ),
    startDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the balance became active. ISO-8601, based on the UTC timezone.',
      }),
    ),
    expirationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the balance expires. ISO-8601, based on the UTC timezone.',
      }),
    ),
  },
  { ref: 'ActiveBalance' },
)

export type ActiveBalance = Static<typeof ActiveBalanceSchema>

export const ActiveBalancesSchema = Type.Object(
  {
    totalRemainingPrepaidCredits: Type.Optional(
      Type.Number({
        description:
          'Total remaining credits across all active prepaid balances, in ClickHouse Credits (CHCs).',
      }),
    ),
    prepaidBalances: Type.Optional(
      Type.Array(ActiveBalanceSchema, {
        description: 'List of active prepaid balances for the organization.',
      }),
    ),
  },
  { ref: 'ActiveBalances' },
)

export type ActiveBalances = Static<typeof ActiveBalancesSchema>

export const CreditBalanceSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique ID of the balance.' })),
    type: Type.Optional(
      Type.Union([Type.Literal('prepaid'), Type.Literal('trial')], {
        description: 'Type of the balance.',
      }),
    ),
    remainingCredits: Type.Optional(
      Type.Number({
        description: 'Remaining credits available on this balance, in ClickHouse Credits (CHCs).',
      }),
    ),
    totalAmount: Type.Optional(
      Type.Number({
        description: 'Total credits granted on this balance, in ClickHouse Credits (CHCs).',
      }),
    ),
    amountSpent: Type.Optional(
      Type.Number({
        description: 'Credits spent from this balance, in ClickHouse Credits (CHCs).',
      }),
    ),
    startDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the balance became active. ISO-8601, based on the UTC timezone.',
      }),
    ),
    expirationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the balance expires. ISO-8601, based on the UTC timezone.',
      }),
    ),
  },
  { ref: 'CreditBalance' },
)

export type CreditBalance = Static<typeof CreditBalanceSchema>

export const CreditBalancesSchema = Type.Object(
  {
    totalRemainingCredits: Type.Optional(
      Type.Number({
        description:
          'Total remaining credits across all active balances, in ClickHouse Credits (CHCs).',
      }),
    ),
    balances: Type.Optional(
      Type.Array(CreditBalanceSchema, {
        description:
          'List of active balances for the organization. Empty when the organization has none.',
      }),
    ),
  },
  { ref: 'CreditBalances' },
)

export type CreditBalances = Static<typeof CreditBalancesSchema>

export const InferenceUsageCostMetricSchema = Type.Object(
  {
    metric: Type.Optional(
      Type.String({
        description:
          'Name of the metric: `input`, `output`, `cache_read`, `cache_write_5m`, `cache_write_30m` or `cache_write_1h`. New values can appear.',
        examples: ['cache_write_5m'],
      }),
    ),
    tokensMillions: Type.Optional(
      Type.Number({
        description: 'Number of tokens used, in millions. For example, 1.5 means 1,500,000 tokens.',
      }),
    ),
    pricePerMillionTokensCHC: Type.Optional(
      Type.Number({
        description:
          'Average price per million tokens in ClickHouse Credits (CHCs): `totalCHC` divided by `tokensMillions`. It is an average because one model can have more than one price. Zero when no tokens were used.',
      }),
    ),
    totalCHC: Type.Optional(
      Type.Number({ description: 'Cost of the tokens used in ClickHouse Credits (CHCs).' }),
    ),
  },
  { ref: 'InferenceUsageCostMetric' },
)

export type InferenceUsageCostMetric = Static<typeof InferenceUsageCostMetricSchema>

export const InferenceUsageCostRecordSchema = Type.Object(
  {
    date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date of the usage. ISO-8601 date, based on the UTC timezone.',
        examples: ['2026-10-01'],
      }),
    ),
    provider: Type.Optional(
      Type.String({ description: 'Provider of the model.', examples: ['anthropic'] }),
    ),
    model: Type.Optional(
      Type.String({
        description: 'ID of the model. This is the raw model ID; `modelName` has the display name.',
        examples: ['claude-opus-4-8'],
      }),
    ),
    modelName: Type.Optional(
      Type.String({
        description:
          'Display name of the model, as the usage page and the usage statement CSV show it.',
        examples: ['Claude Opus 4.8'],
      }),
    ),
    metrics: Type.Optional(
      Type.Array(InferenceUsageCostMetricSchema, {
        description:
          'Usage and cost for each metric that has usage. The costs add up to `totalCHC`.',
      }),
    ),
    totalCHC: Type.Optional(
      Type.Number({
        description:
          'Total cost of usage in ClickHouse Credits (CHCs) for this model on this date.',
      }),
    ),
    locked: Type.Optional(
      Type.Boolean({
        description:
          'When true, the record is immutable. Unlocked records are subject to change until locked.',
      }),
    ),
  },
  { ref: 'InferenceUsageCostRecord' },
)

export type InferenceUsageCostRecord = Static<typeof InferenceUsageCostRecordSchema>

export const InferenceUsageCostSchema = Type.Object(
  {
    grandTotalCHC: Type.Optional(
      Type.Number({
        description: 'Grand total cost of AI inference usage in ClickHouse Credits (CHCs).',
      }),
    ),
    costs: Type.Optional(
      Type.Array(InferenceUsageCostRecordSchema, {
        description:
          'List of AI inference usage cost records, one per day, provider and model. Empty when the organization has no usage.',
      }),
    ),
  },
  { ref: 'InferenceUsageCost' },
)

export type InferenceUsageCost = Static<typeof InferenceUsageCostSchema>

export const ServiceClickhouseSettingValueSchema = Type.Union([Type.String(), Type.Integer()], {
  ref: 'ServiceClickhouseSettingValue',
  description:
    'Setting value in its native JSON type. Use the settings schema endpoint for per-setting constraints.',
  examples: ['26.2'],
})

export type ServiceClickhouseSettingValue = Static<typeof ServiceClickhouseSettingValueSchema>

export const ServiceClickhouseSettingsMapSchema = Type.Record(
  Type.String(),
  ServiceClickhouseSettingValueSchema,
  {
    ref: 'ServiceClickhouseSettingsMap',
    minProperties: 1,
    description:
      'Nonempty object mapping configurable setting names to their values. Use DELETE to reset a setting.',
    examples: [{ compatibility: '26.2', max_query_size: 262144 }],
  },
)

export type ServiceClickhouseSettingsMap = Static<typeof ServiceClickhouseSettingsMapSchema>

export const ServiceClickhouseSettingSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the setting.', examples: ['compatibility'] }),
    ),
    value: Type.Optional(ServiceClickhouseSettingValueSchema),
  },
  { ref: 'ServiceClickhouseSetting' },
)

export type ServiceClickhouseSetting = Static<typeof ServiceClickhouseSettingSchema>

export const ServiceClickhouseSettingsListSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Array(ServiceClickhouseSettingSchema, {
        description: 'List of ClickHouse settings with their current values.',
      }),
    ),
  },
  { ref: 'ServiceClickhouseSettingsList' },
)

export type ServiceClickhouseSettingsList = Static<typeof ServiceClickhouseSettingsListSchema>

export const ServiceClickhouseSettingWarningSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Name of the setting the warning applies to.',
        examples: ['compatibility'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Warning message.',
        examples: [
          'Changing the compatibility version without comprehensive testing can cause query failures or instability.',
        ],
      }),
    ),
  },
  { ref: 'ServiceClickhouseSettingWarning' },
)

export type ServiceClickhouseSettingWarning = Static<typeof ServiceClickhouseSettingWarningSchema>

export const ServiceClickhouseSettingsPatchResponseSchema = Type.Object(
  {
    settings: Type.Optional(ServiceClickhouseSettingsMapSchema),
    warnings: Type.Optional(
      Type.Array(ServiceClickhouseSettingWarningSchema, {
        description: 'Warnings for settings that may have disruptive effects.',
      }),
    ),
  },
  { ref: 'ServiceClickhouseSettingsPatchResponse' },
)

export type ServiceClickhouseSettingsPatchResponse = Static<
  typeof ServiceClickhouseSettingsPatchResponseSchema
>

export const ServiceClickhouseSettingDeleteResponseSchema = Type.Object(
  {
    warnings: Type.Optional(
      Type.Array(ServiceClickhouseSettingWarningSchema, {
        description:
          'Warnings about how the reset takes effect, such as a ClickHouse server rollout restart. Omitted when the setting was not configured.',
      }),
    ),
  },
  { ref: 'ServiceClickhouseSettingDeleteResponse' },
)

export type ServiceClickhouseSettingDeleteResponse = Static<
  typeof ServiceClickhouseSettingDeleteResponseSchema
>

export const ServiceClickhouseSettingSchemaEntrySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the setting.', examples: ['compatibility'] }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Data type of the setting value.', examples: ['string'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Description of the setting.',
        examples: ['ClickHouse version compatibility setting.'],
      }),
    ),
    enum: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of allowed values, if the setting is an enum.',
        examples: [[0, 1]],
      }),
    ),
    warning: Type.Optional(
      Type.String({
        description:
          'Warning message about potential disruptive effects of changing or resetting this setting.',
        examples: ['Changing this setting without comprehensive testing can cause instability.'],
      }),
    ),
    deprecationNotice: Type.Optional(
      Type.String({
        description: 'Deprecation notice, if applicable.',
        examples: ['This setting may become obsolete with Cloud v2 stateless workers.'],
      }),
    ),
    example: Type.Optional(
      Type.String({ description: 'Example value for the setting.', examples: ['24.8'] }),
    ),
  },
  { ref: 'ServiceClickhouseSettingSchemaEntry' },
)

export type ServiceClickhouseSettingSchemaEntry = Static<
  typeof ServiceClickhouseSettingSchemaEntrySchema
>

export const ServiceClickhouseSettingsSchemaSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Array(ServiceClickhouseSettingSchemaEntrySchema, {
        description:
          'List of all configurable ClickHouse settings with their types, descriptions, and constraints.',
      }),
    ),
  },
  { ref: 'ServiceClickhouseSettingsSchema' },
)

export type ServiceClickhouseSettingsSchema = Static<typeof ServiceClickhouseSettingsSchemaSchema>

export const PostgresIpAccessListEntrySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Rule ID returned by the service. Include it when editing an existing rule; omit it when creating a rule.',
      }),
    ),
    source: Type.String({
      description: 'IPv4 address or CIDR allowed to connect. Returned as a canonical CIDR.',
      examples: ['203.0.113.0/24'],
    }),
    portRange: Type.String({
      description:
        'Port or inclusive range, from 1 to 65535. Use "5432" for Postgres, "6432" for PgBouncer, or a range such as "5432..6432".',
      examples: ['5432'],
    }),
    description: Type.Optional(
      Type.String({ description: 'Optional description of the access list entry.' }),
    ),
  },
  { ref: 'PostgresIpAccessListEntry' },
)

export type PostgresIpAccessListEntry = Static<typeof PostgresIpAccessListEntrySchema>

export const PostgresIpAccessListRuleReferenceSchema = Type.Object(
  { id: Type.String({ description: 'Rule ID returned by the service.' }) },
  { ref: 'PostgresIpAccessListRuleReference' },
)

export type PostgresIpAccessListRuleReference = Static<
  typeof PostgresIpAccessListRuleReferenceSchema
>

export const PostgresIpAccessListPatchSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(PostgresIpAccessListEntrySchema, {
        description:
          'Rules to create or edit after removals. Omit id to create a TCP rule, or include the returned id to edit an existing rule. Updates can partially succeed; read the current list before retrying.',
      }),
    ),
    remove: Type.Optional(
      Type.Array(PostgresIpAccessListRuleReferenceSchema, {
        description: 'Rules to remove by their returned IDs before creating or editing rules.',
      }),
    ),
  },
  { ref: 'PostgresIpAccessListPatch' },
)

export type PostgresIpAccessListPatch = Static<typeof PostgresIpAccessListPatchSchema>

export const PgConfigSchema = Type.Object(
  {
    max_connections: Type.Optional(
      Type.String({
        description: 'Sets the maximum number of concurrent connections to the database server.',
        examples: [500],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_connections/' },
      }),
    ),
    default_transaction_isolation: Type.Optional(
      Type.Union(
        [
          Type.Literal('read committed'),
          Type.Literal('repeatable read'),
          Type.Literal('serializable'),
        ],
        {
          description: 'Sets the default transaction isolation level for new transactions.',
          examples: ['read committed'],
          externalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/default_transaction_isolation/',
          },
        },
      ),
    ),
    ssl_min_protocol_version: Type.Optional(
      Type.Union(
        [
          Type.Literal('TLSv1'),
          Type.Literal('TLSv1.1'),
          Type.Literal('TLSv1.2'),
          Type.Literal('TLSv1.3'),
        ],
        {
          description: 'Sets the minimum SSL/TLS protocol version allowed for client connections.',
          examples: ['TLSv1.3'],
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/ssl_min_protocol_version/' },
        },
      ),
    ),
    default_toast_compression: Type.Optional(
      Type.Union([Type.Literal('pglz'), Type.Literal('lz4')], {
        description:
          'Sets the default compression method for compressible values stored out of line (TOAST).',
        examples: ['lz4'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/default_toast_compression/' },
      }),
    ),
    maintenance_work_mem: Type.Optional(
      Type.String({
        description: 'Sets the maximum memory to be used for maintenance operations.',
        examples: ['64MB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/maintenance_work_mem/' },
      }),
    ),
    work_mem: Type.Optional(
      Type.String({
        description:
          'Sets the amount of memory Postgres will use for internal operations like sorting and hashing as part of executing a query.',
        examples: ['4MB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/work_mem/' },
      }),
    ),
    effective_cache_size: Type.Optional(
      Type.String({
        description: "Sets the planner's assumption about the total size of data caches.",
        examples: ['4GB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/effective_cache_size/' },
      }),
    ),
    random_page_cost: Type.Optional(
      Type.String({
        description:
          "Sets the planner's estimate of the cost of a non-sequentially-fetched disk page. Lower values (1.1-1.5) are better for SSDs.",
        examples: [1.1],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/random_page_cost/' },
      }),
    ),
    effective_io_concurrency: Type.Optional(
      Type.String({
        description:
          'Number of concurrent disk I/O operations the planner expects. Higher values (100-200) benefit SSDs.',
        examples: [200],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/effective_io_concurrency/' },
      }),
    ),
    max_worker_processes: Type.Optional(
      Type.String({
        description:
          'Maximum number of background processes the system can support. Includes parallel query workers, logical replication, and more.',
        examples: [8],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_worker_processes/' },
      }),
    ),
    max_parallel_workers: Type.Optional(
      Type.String({
        description:
          'Maximum number of workers that can be used for parallel operations. Cannot exceed max_worker_processes.',
        examples: [4],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_parallel_workers/' },
      }),
    ),
    max_parallel_workers_per_gather: Type.Optional(
      Type.String({
        description:
          'Maximum number of parallel workers per executor node for parallel queries. Use 0 to disable parallel queries.',
        examples: [2],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_parallel_workers_per_gather/',
        },
      }),
    ),
    max_parallel_maintenance_workers: Type.Optional(
      Type.String({
        description:
          'Maximum number of parallel workers for maintenance operations like CREATE INDEX and VACUUM.',
        examples: [2],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_parallel_maintenance_workers/',
        },
      }),
    ),
    shared_memory_percent: Type.Optional(
      Type.String({
        description:
          'Percent of VM memory reserved for the shared_memory, from 25% to 75%. shared_buffers sized to fit in it. Limited to 50% on VMs with memory less or equal 16GB',
        examples: [25],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/shared_buffers/' },
      }),
    ),
    temp_buffers: Type.Optional(
      Type.String({
        description: 'Sets the maximum memory each session uses for temporary table buffers.',
        examples: ['8MB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/temp_buffers/' },
      }),
    ),
    hash_mem_multiplier: Type.Optional(
      Type.String({
        description: 'Multiple of work_mem that hash-based operations may use.',
        examples: [2],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/hash_mem_multiplier/' },
      }),
    ),
    enable_parallel_hash: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: "Enables the planner's use of parallel hash plans.",
        examples: ['on'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/enable_parallel_hash/' },
      }),
    ),
    maintenance_io_concurrency: Type.Optional(
      Type.String({
        description:
          'Number of concurrent disk I/O operations used for maintenance work such as vacuum.',
        examples: [10],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/maintenance_io_concurrency/' },
      }),
    ),
    io_method: Type.Optional(
      Type.Union([Type.Literal('sync'), Type.Literal('worker'), Type.Literal('io_uring')], {
        description: 'Selects the method used to perform asynchronous I/O. Postgres 18 and later.',
        examples: ['worker'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_method/' },
      }),
    ),
    io_workers: Type.Optional(
      Type.String({
        description:
          'Number of I/O worker processes used when io_method is worker. Postgres 18 only.',
        examples: [3],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_workers/' },
      }),
    ),
    io_min_workers: Type.Optional(
      Type.String({
        description:
          'Minimum number of I/O worker processes kept running when io_method is worker. Postgres 19 and later.',
        examples: [2],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_min_workers/' },
      }),
    ),
    io_max_workers: Type.Optional(
      Type.String({
        description:
          'Maximum number of I/O worker processes started when io_method is worker. Postgres 19 and later.',
        examples: [8],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_max_workers/' },
      }),
    ),
    bgwriter_delay: Type.Optional(
      Type.String({
        description: 'Sleep time between background writer activity rounds.',
        examples: ['200ms'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_delay/' },
      }),
    ),
    bgwriter_flush_after: Type.Optional(
      Type.String({
        description:
          'Amount of data written by the background writer after which the OS is asked to flush it to disk.',
        examples: ['512kB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_flush_after/' },
      }),
    ),
    bgwriter_lru_maxpages: Type.Optional(
      Type.String({
        description: 'Maximum number of buffers the background writer writes per round.',
        examples: [100],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_lru_maxpages/' },
      }),
    ),
    bgwriter_lru_multiplier: Type.Optional(
      Type.String({
        description:
          'Multiple of the average recent buffer demand that the background writer cleans per round.',
        examples: [2],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_lru_multiplier/' },
      }),
    ),
    statement_timeout: Type.Optional(
      Type.String({
        description:
          'Abort any statement that runs longer than the specified time. Use 0 to disable.',
        examples: ['60s'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/statement_timeout/' },
      }),
    ),
    lock_timeout: Type.Optional(
      Type.String({
        description:
          'Abort any statement that waits longer than the specified time while attempting to acquire a lock. Use 0 to disable.',
        examples: ['10s'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/lock_timeout/' },
      }),
    ),
    idle_session_timeout: Type.Optional(
      Type.String({
        description:
          'Terminate any session that has been idle for longer than the specified time. Use 0 to disable.',
        examples: ['2m'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/idle_session_timeout/' },
      }),
    ),
    idle_in_transaction_session_timeout: Type.Optional(
      Type.String({
        description:
          'Terminate any session that has been idle within an open transaction for longer than the specified time. Use 0 to disable.',
        examples: ['2h'],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/idle_in_transaction_session_timeout/',
        },
      }),
    ),
    transaction_timeout: Type.Optional(
      Type.String({
        description:
          'Terminate any statement that takes more than the specified time, even while active. Use 0 to disable.',
        examples: ['120s'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/transaction_timeout/' },
      }),
    ),
    wal_sender_timeout: Type.Optional(
      Type.String({
        description:
          'Terminate replication connections that are inactive for longer than this time. Use 0 to disable.',
        examples: ['120m'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_sender_timeout/' },
      }),
    ),
    wal_keep_size: Type.Optional(
      Type.String({
        description:
          'Minimum size of past WAL files kept in pg_wal for standby servers. Use 0 to disable.',
        examples: ['1GB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_keep_size/' },
      }),
    ),
    min_wal_size: Type.Optional(
      Type.String({
        description:
          'Minimum size to shrink the WAL to. WAL files are recycled rather than removed when below this size.',
        examples: ['80MB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/min_wal_size/' },
      }),
    ),
    max_wal_size: Type.Optional(
      Type.String({
        description:
          'Maximum size WAL can grow between checkpoints. Larger values improve write performance but increase crash recovery time.',
        examples: ['5GB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_wal_size/' },
      }),
    ),
    checkpoint_timeout: Type.Optional(
      Type.String({
        description: 'Sets the maximum time between automatic WAL checkpoints.',
        examples: ['5min'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/checkpoint_timeout/' },
      }),
    ),
    max_slot_wal_keep_size: Type.Optional(
      Type.String({
        description:
          'Specifies the maximum size of WAL files that replication slots are allowed to retain. Use -1 for unlimited.',
        examples: ['-1'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_slot_wal_keep_size/' },
      }),
    ),
    wal_compression: Type.Optional(
      Type.Union(
        [Type.Literal('off'), Type.Literal('on'), Type.Literal('lz4'), Type.Literal('zstd')],
        {
          description:
            'Compress full-page writes in WAL. Reduces I/O at the cost of CPU. Options vary by PostgreSQL version.',
          examples: ['lz4'],
          externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_compression/' },
        },
      ),
    ),
    wal_buffers: Type.Optional(
      Type.String({
        description:
          'Sets the number of disk-page buffers in shared memory for WAL. A number without a unit is in 8 kB pages.',
        examples: ['16MB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_buffers/' },
      }),
    ),
    max_replication_slots: Type.Optional(
      Type.String({
        description:
          'Maximum number of replication slots. Standbys and logical replication each use slots.',
        examples: [10],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_replication_slots/' },
      }),
    ),
    max_wal_senders: Type.Optional(
      Type.String({
        description: 'Maximum number of simultaneously running WAL sender processes.',
        examples: [10],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_wal_senders/' },
      }),
    ),
    max_logical_replication_workers: Type.Optional(
      Type.String({
        description:
          'Maximum number of logical replication workers for subscriptions on this server.',
        examples: [4],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_logical_replication_workers/',
        },
      }),
    ),
    max_repack_replication_slots: Type.Optional(
      Type.String({
        description:
          'Replication slots reserved for REPACK CONCURRENTLY, separate from max_replication_slots. Postgres 19 and later.',
        examples: [5],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_repack_replication_slots/' },
      }),
    ),
    max_sync_workers_per_subscription: Type.Optional(
      Type.String({
        description: 'Maximum number of table synchronization workers per subscription.',
        examples: [2],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_sync_workers_per_subscription/',
        },
      }),
    ),
    logical_decoding_work_mem: Type.Optional(
      Type.String({
        description: 'Maximum memory used for logical decoding before changes spill to disk.',
        examples: ['64MB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/logical_decoding_work_mem/' },
      }),
    ),
    autovacuum_max_workers: Type.Optional(
      Type.String({
        description:
          'Maximum number of autovacuum worker processes that can run at the same time. Workers share a single cost-limit budget, so raising this alone may not speed up vacuuming.',
        examples: [8],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_max_workers/' },
      }),
    ),
    autovacuum_max_parallel_workers: Type.Optional(
      Type.String({
        description:
          'Maximum number of parallel workers a single autovacuum worker can use. 0 (the default) turns parallel autovacuum off. Postgres 19 and later.',
        examples: [2],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_max_parallel_workers/',
        },
      }),
    ),
    autovacuum_naptime: Type.Optional(
      Type.String({
        description:
          'Minimum delay between autovacuum runs. Lower values make autovacuum check for work more frequently.',
        examples: ['5s'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_naptime/' },
      }),
    ),
    autovacuum_work_mem: Type.Optional(
      Type.String({
        description:
          'Maximum memory each autovacuum worker uses to track dead tuples. Higher values reduce repeated index-vacuum passes on large tables. Use -1 to fall back to maintenance_work_mem.',
        examples: ['64000kB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_work_mem/' },
      }),
    ),
    autovacuum_vacuum_scale_factor: Type.Optional(
      Type.String({
        description:
          "Fraction of a table's rows that must change before autovacuum runs. Lower values vacuum large tables more frequently.",
        examples: [0.2],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_scale_factor/',
        },
      }),
    ),
    autovacuum_analyze_scale_factor: Type.Optional(
      Type.String({
        description:
          "Fraction of a table's rows that must change before autovacuum runs ANALYZE to refresh planner statistics.",
        examples: [0.1],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_analyze_scale_factor/',
        },
      }),
    ),
    autovacuum_vacuum_insert_scale_factor: Type.Optional(
      Type.String({
        description:
          "Fraction of a table's rows that must be inserted before autovacuum runs. Helps vacuum insert-heavy, rarely-updated tables.",
        examples: [0.2],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_insert_scale_factor/',
        },
      }),
    ),
    autovacuum_vacuum_threshold: Type.Optional(
      Type.String({
        description: 'Minimum number of tuple updates or deletes prior to vacuum.',
        examples: [50],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_threshold/' },
      }),
    ),
    autovacuum_analyze_threshold: Type.Optional(
      Type.String({
        description: 'Minimum number of tuple inserts, updates, or deletes prior to analyze.',
        examples: [50],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_analyze_threshold/' },
      }),
    ),
    autovacuum_vacuum_insert_threshold: Type.Optional(
      Type.String({
        description:
          'Minimum number of tuple inserts prior to vacuum, or -1 to disable insert vacuums.',
        examples: [1000],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_insert_threshold/',
        },
      }),
    ),
    autovacuum_freeze_max_age: Type.Optional(
      Type.String({
        description: 'Age at which to autovacuum a table to prevent transaction ID wraparound.',
        examples: [200000000],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_freeze_max_age/' },
      }),
    ),
    autovacuum_vacuum_cost_limit: Type.Optional(
      Type.String({
        description:
          'Cost-accounting limit shared across all autovacuum workers before they pause. Use -1 to inherit vacuum_cost_limit.',
        examples: ['-1'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_cost_limit/' },
      }),
    ),
    autovacuum_vacuum_cost_delay: Type.Optional(
      Type.String({
        description:
          'Time autovacuum sleeps when the cost limit is reached. Lower values speed up vacuuming at the cost of more I/O.',
        examples: ['2ms'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_cost_delay/' },
      }),
    ),
    vacuum_cost_delay: Type.Optional(
      Type.String({
        description:
          'Time in milliseconds a manual VACUUM sleeps when its cost limit is exceeded. 0 disables cost-based delay.',
        examples: ['0'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/vacuum_cost_delay/' },
      }),
    ),
    log_min_duration_statement: Type.Optional(
      Type.String({
        description:
          'Logs statements that run at least this many milliseconds. 0 logs all statements; -1 disables.',
        examples: [1000],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_min_duration_statement/' },
      }),
    ),
    log_temp_files: Type.Optional(
      Type.String({
        description:
          'Logs temporary files of at least this size in kilobytes. 0 logs all temporary files; -1 disables.',
        examples: ['-1'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_temp_files/' },
      }),
    ),
    log_lock_waits: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description:
          'Logs a message when a session waits longer than deadlock_timeout to acquire a lock.',
        examples: ['off'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_lock_waits/' },
      }),
    ),
    log_parameter_max_length: Type.Optional(
      Type.String({
        description:
          'Maximum bytes of each bind parameter value logged with statements. 0 disables; -1 logs values in full.',
        examples: ['-1'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_parameter_max_length/' },
      }),
    ),
    track_activity_query_size: Type.Optional(
      Type.String({
        description:
          'Bytes reserved to store the text of the currently running command of each session, shown in pg_stat_activity.',
        examples: [4096],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/track_activity_query_size/' },
      }),
    ),
  },
  {
    ref: 'pgConfig',
    additionalProperties: false,
    minProperties: 1,
    description:
      'Postgres [runtime configuration](https://www.postgresql.org/docs/current/runtime-config.html) configuration.',
    examples: [{ max_connections: 100 }],
  },
)

export type PgConfig = Static<typeof PgConfigSchema>

export const PgBouncerConfigSchema = Type.Record(
  Type.String(),
  Type.String({ description: 'Any PgBouncer configuration parameter.' }),
  {
    ref: 'pgBouncerConfig',
    minProperties: 1,
    maxProperties: 64,
    description:
      'PgBouncer [runtime configuration](https://www.pgbouncer.org/config.html) configuration.',
    examples: [{ default_pool_size: '16' }],
  },
)

export type PgBouncerConfig = Static<typeof PgBouncerConfigSchema>

export const PgStorageSizeSchema = Type.Integer({
  ref: 'pgStorageSize',
  description: 'The storage size, in GiB, which must be supported by the specified `size`.',
})

export type PgStorageSize = Static<typeof PgStorageSizeSchema>

export const PgSizeSchema = Type.Union(
  [
    Type.Literal('c6gd.large'),
    Type.Literal('c6gd.xlarge'),
    Type.Literal('c6gd.2xlarge'),
    Type.Literal('c6gd.4xlarge'),
    Type.Literal('c6gd.8xlarge'),
    Type.Literal('c6gd.16xlarge'),
    Type.Literal('i7i.large'),
    Type.Literal('i7i.xlarge'),
    Type.Literal('i7i.2xlarge'),
    Type.Literal('i7i.4xlarge'),
    Type.Literal('i7i.8xlarge'),
    Type.Literal('i7i.12xlarge'),
    Type.Literal('i7i.16xlarge'),
    Type.Literal('i7i.24xlarge'),
    Type.Literal('i7ie.large'),
    Type.Literal('i7ie.xlarge'),
    Type.Literal('i7ie.2xlarge'),
    Type.Literal('i7ie.3xlarge'),
    Type.Literal('i7ie.6xlarge'),
    Type.Literal('i7ie.12xlarge'),
    Type.Literal('i7ie.18xlarge'),
    Type.Literal('i7ie.24xlarge'),
    Type.Literal('i8g.large'),
    Type.Literal('i8g.xlarge'),
    Type.Literal('i8g.2xlarge'),
    Type.Literal('i8g.4xlarge'),
    Type.Literal('i8g.8xlarge'),
    Type.Literal('i8g.16xlarge'),
    Type.Literal('i8g.24xlarge'),
    Type.Literal('i8ge.large'),
    Type.Literal('i8ge.xlarge'),
    Type.Literal('i8ge.2xlarge'),
    Type.Literal('i8ge.3xlarge'),
    Type.Literal('i8ge.6xlarge'),
    Type.Literal('i8ge.12xlarge'),
    Type.Literal('i8ge.18xlarge'),
    Type.Literal('i8ge.24xlarge'),
    Type.Literal('m6gd.large'),
    Type.Literal('m6gd.xlarge'),
    Type.Literal('m6gd.2xlarge'),
    Type.Literal('m6gd.4xlarge'),
    Type.Literal('m6gd.8xlarge'),
    Type.Literal('m6gd.16xlarge'),
    Type.Literal('m6id.large'),
    Type.Literal('m6id.xlarge'),
    Type.Literal('m6id.2xlarge'),
    Type.Literal('m6id.4xlarge'),
    Type.Literal('m6id.8xlarge'),
    Type.Literal('m6id.16xlarge'),
    Type.Literal('m8gd.large'),
    Type.Literal('m8gd.xlarge'),
    Type.Literal('m8gd.2xlarge'),
    Type.Literal('m8gd.4xlarge'),
    Type.Literal('m8gd.8xlarge'),
    Type.Literal('m8gd.16xlarge'),
    Type.Literal('r6gd.medium'),
    Type.Literal('r6gd.large'),
    Type.Literal('r6gd.xlarge'),
    Type.Literal('r6gd.2xlarge'),
    Type.Literal('r6gd.4xlarge'),
    Type.Literal('r6gd.8xlarge'),
    Type.Literal('r6gd.12xlarge'),
    Type.Literal('r6gd.16xlarge'),
    Type.Literal('r6id.large'),
    Type.Literal('r6id.xlarge'),
    Type.Literal('r6id.2xlarge'),
    Type.Literal('r6id.4xlarge'),
    Type.Literal('r6id.8xlarge'),
    Type.Literal('r6id.12xlarge'),
    Type.Literal('r6id.16xlarge'),
    Type.Literal('r6id.24xlarge'),
    Type.Literal('r6id.32xlarge'),
    Type.Literal('r8gd.medium'),
    Type.Literal('r8gd.large'),
    Type.Literal('r8gd.xlarge'),
    Type.Literal('r8gd.2xlarge'),
    Type.Literal('r8gd.4xlarge'),
    Type.Literal('r8gd.8xlarge'),
    Type.Literal('r8gd.12xlarge'),
    Type.Literal('r8gd.16xlarge'),
    Type.Literal('r8gd.24xlarge'),
    Type.Literal('r8gd.48xlarge'),
    Type.Literal('c4a-highmem-lssd-4'),
    Type.Literal('c4a-highmem-lssd-8'),
    Type.Literal('c4a-highmem-lssd-16'),
    Type.Literal('c4a-highmem-lssd-32'),
    Type.Literal('c4a-highmem-lssd-48'),
    Type.Literal('c4a-highmem-lssd-64'),
    Type.Literal('c4a-highmem-lssd-72'),
    Type.Literal('c4a-standard-lssd-4'),
    Type.Literal('c4a-standard-lssd-8'),
    Type.Literal('c4a-standard-lssd-16'),
    Type.Literal('c4a-standard-lssd-32'),
    Type.Literal('c4a-standard-lssd-48'),
    Type.Literal('c4a-standard-lssd-64'),
    Type.Literal('c4a-standard-lssd-72'),
    Type.Literal('c4-highmem-lssd-4'),
    Type.Literal('c4-highmem-lssd-8'),
    Type.Literal('c4-highmem-lssd-16'),
    Type.Literal('c4-highmem-lssd-24'),
    Type.Literal('c4-highmem-lssd-32'),
    Type.Literal('c4-highmem-lssd-48'),
    Type.Literal('c4-highmem-lssd-96'),
    Type.Literal('c4-highmem-lssd-144'),
    Type.Literal('c4-highmem-lssd-192'),
    Type.Literal('c4-highmem-lssd-288'),
    Type.Literal('c4-standard-lssd-4'),
    Type.Literal('c4-standard-lssd-8'),
    Type.Literal('c4-standard-lssd-16'),
    Type.Literal('c4-standard-lssd-24'),
    Type.Literal('c4-standard-lssd-32'),
    Type.Literal('c4-standard-lssd-48'),
    Type.Literal('c4-standard-lssd-96'),
    Type.Literal('c4-standard-lssd-144'),
    Type.Literal('c4-standard-lssd-192'),
    Type.Literal('c4-standard-lssd-288'),
    Type.Literal('c4d-highmem-lssd-8'),
    Type.Literal('c4d-highmem-lssd-16'),
    Type.Literal('c4d-highmem-lssd-32'),
    Type.Literal('c4d-highmem-lssd-48'),
    Type.Literal('c4d-highmem-lssd-64'),
    Type.Literal('c4d-highmem-lssd-96'),
    Type.Literal('c4d-highmem-lssd-192'),
    Type.Literal('c4d-highmem-lssd-384'),
    Type.Literal('c4d-standard-lssd-8'),
    Type.Literal('c4d-standard-lssd-16'),
    Type.Literal('c4d-standard-lssd-32'),
    Type.Literal('c4d-standard-lssd-48'),
    Type.Literal('c4d-standard-lssd-64'),
    Type.Literal('c4d-standard-lssd-96'),
    Type.Literal('c4d-standard-lssd-192'),
    Type.Literal('c4d-standard-lssd-384'),
    Type.Literal('c3-standard-lssd-4'),
    Type.Literal('c3-standard-lssd-8'),
    Type.Literal('c3-standard-lssd-22'),
    Type.Literal('c3-standard-lssd-44'),
    Type.Literal('c3-standard-lssd-88'),
    Type.Literal('c3-standard-lssd-176'),
    Type.Literal('c3d-highmem-lssd-8'),
    Type.Literal('c3d-highmem-lssd-16'),
    Type.Literal('c3d-highmem-lssd-30'),
    Type.Literal('c3d-highmem-lssd-60'),
    Type.Literal('c3d-highmem-lssd-90'),
    Type.Literal('c3d-highmem-lssd-180'),
    Type.Literal('c3d-highmem-lssd-360'),
    Type.Literal('c3d-standard-lssd-8'),
    Type.Literal('c3d-standard-lssd-16'),
    Type.Literal('c3d-standard-lssd-30'),
    Type.Literal('c3d-standard-lssd-60'),
    Type.Literal('c3d-standard-lssd-90'),
    Type.Literal('c3d-standard-lssd-180'),
    Type.Literal('c3d-standard-lssd-360'),
    Type.Literal('z3-highmem-highlssd-8'),
    Type.Literal('z3-highmem-highlssd-16'),
    Type.Literal('z3-highmem-highlssd-22'),
    Type.Literal('z3-highmem-highlssd-32'),
    Type.Literal('z3-highmem-highlssd-44'),
    Type.Literal('z3-highmem-highlssd-88'),
    Type.Literal('z3-highmem-standardlssd-14'),
    Type.Literal('z3-highmem-standardlssd-22'),
    Type.Literal('z3-highmem-standardlssd-44'),
    Type.Literal('z3-highmem-standardlssd-88'),
    Type.Literal('z3-highmem-standardlssd-176'),
    Type.Literal('n2-highmem-2xlssd-4'),
    Type.Literal('n2-highmem-2xlssd-8'),
    Type.Literal('n2-highmem-2xlssd-16'),
    Type.Literal('n2-highmem-2xlssd-32'),
    Type.Literal('n2-highmem-2xlssd-48'),
    Type.Literal('n2-highmem-2xlssd-64'),
    Type.Literal('n2-highmem-2xlssd-96'),
    Type.Literal('n2-standard-2xlssd-4'),
    Type.Literal('n2-standard-2xlssd-8'),
    Type.Literal('n2-standard-2xlssd-16'),
    Type.Literal('n2-standard-2xlssd-32'),
    Type.Literal('n2-standard-2xlssd-48'),
    Type.Literal('n2-standard-2xlssd-64'),
    Type.Literal('n2-standard-2xlssd-96'),
    Type.Literal('n2-highmem-4xlssd-2'),
    Type.Literal('n2-highmem-4xlssd-4'),
    Type.Literal('n2-highmem-4xlssd-8'),
    Type.Literal('n2-highmem-4xlssd-16'),
    Type.Literal('n2-highmem-4xlssd-32'),
    Type.Literal('n2-highmem-4xlssd-48'),
    Type.Literal('n2-highmem-8xlssd-2'),
    Type.Literal('n2-highmem-8xlssd-4'),
    Type.Literal('n2-highmem-8xlssd-8'),
    Type.Literal('n2-highmem-8xlssd-16'),
    Type.Literal('n2-highmem-8xlssd-32'),
    Type.Literal('n2-highmem-16xlssd-2'),
    Type.Literal('n2-highmem-16xlssd-4'),
    Type.Literal('n2-highmem-16xlssd-8'),
    Type.Literal('n2-highmem-16xlssd-16'),
  ],
  { ref: 'pgSize', description: 'The VM size for a Postgres service.' },
)

export type PgSize = Static<typeof PgSizeSchema>

export const PgHaTypeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('async'), Type.Literal('sync')],
  {
    ref: 'pgHaType',
    description:
      'Type of high availability: “none” for no replication, “async” for asynchronous replication to a single standby, and “sync” for synchronous replication to the number of standbys in `standbyCount` (two by default).',
  },
)

export type PgHaType = Static<typeof PgHaTypeSchema>

export const PgStandbyCountSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  {
    ref: 'pgStandbyCount',
    description:
      'Number of hot standby instances. Accepted values and defaults depend on `haType`:\n- “none”: 0 (default)\n- “async”: 1 (default)\n- “sync”: 1, or 2 (default)\n\nWhen `haType` is updated without `standbyCount`, the default for the new `haType` applies.',
  },
)

export type PgStandbyCount = Static<typeof PgStandbyCountSchema>

export const PgProviderSchema = Type.Union([Type.Literal('aws'), Type.Literal('gcp')], {
  ref: 'pgProvider',
  description: 'The cloud provider for a Postgres service.',
})

export type PgProvider = Static<typeof PgProviderSchema>

export const PgRegionSchema = Type.String({
  ref: 'pgRegion',
  description: 'The cloud region for a Postgres service.',
})

export type PgRegion = Static<typeof PgRegionSchema>

export const PgVersionSchema = Type.Union(
  [Type.Literal('19'), Type.Literal('18'), Type.Literal('17')],
  { ref: 'pgVersion' },
)

export type PgVersion = Static<typeof PgVersionSchema>

export const PgTagsSchema = Type.Array(ResourceTagsV1Schema, {
  ref: 'pgTags',
  maxItems: 50,
  description:
    'Tags associated with the Postgres service. Tag keys starting with “chc_” are reserved for internal use.',
})

export type PgTags = Static<typeof PgTagsSchema>

export const PgDeletionProtectionPropertySchema = Type.Boolean({
  ref: 'pgDeletionProtectionProperty',
  description:
    'When true, the service cannot be deleted until deletion protection is turned off. Only available for organizations with deletion protection enabled.',
})

export type PgDeletionProtectionProperty = Static<typeof PgDeletionProtectionPropertySchema>

export const PgNamePropertySchema = Type.String({
  ref: 'pgNameProperty',
  minLength: 1,
  maxLength: 50,
  description:
    'Name of the Postgres service. Alphanumerical string with whitespaces up to 50 characters.',
})

export type PgNameProperty = Static<typeof PgNamePropertySchema>

export const PgIdPropertySchema = Type.String({
  ref: 'pgIdProperty',
  format: 'uuid',
  examples: ['f71df78e-ddad-82d0-8dfa-abbec741b82e'],
})

export type PgIdProperty = Static<typeof PgIdPropertySchema>

export const PgStatePropertySchema = Type.Union(
  [
    Type.Literal('creating'),
    Type.Literal('restarting'),
    Type.Literal('running'),
    Type.Literal('replaying_wal'),
    Type.Literal('restoring_backup'),
    Type.Literal('finalizing_restore'),
    Type.Literal('unavailable'),
    Type.Literal('stopped'),
    Type.Literal('deleting'),
  ],
  { ref: 'pgStateProperty', description: 'Current state of the service' },
)

export type PgStateProperty = Static<typeof PgStatePropertySchema>

export const PgIsPrimaryPropertySchema = Type.Optional(
  Type.Boolean({
    ref: 'pgIsPrimaryProperty',
    description: 'True if this service is the primary service in the data warehouse',
    default: false,
  }),
)

export type PgIsPrimaryProperty = Static<typeof PgIsPrimaryPropertySchema>

export const PgCreatedAtPropertySchema = Type.String({
  ref: 'pgCreatedAtProperty',
  format: 'date-time',
  examples: ['2026-03-26T20:51:16.384Z'],
})

export type PgCreatedAtProperty = Static<typeof PgCreatedAtPropertySchema>

export const BasePostgresServiceSchema = Type.Object(
  {
    name: Type.Optional(PgNamePropertySchema),
    provider: Type.Optional(PgProviderSchema),
    region: Type.Optional(PgRegionSchema),
    postgresVersion: Type.Optional(PgVersionSchema),
    size: Type.Optional(PgSizeSchema),
    haType: Type.Optional(PgHaTypeSchema),
    standbyCount: Type.Optional(PgStandbyCountSchema),
    tags: Type.Optional(PgTagsSchema),
  },
  { ref: 'BasePostgresService' },
)

export type BasePostgresService = Static<typeof BasePostgresServiceSchema>

export const PostgresServiceSchema = Type.Object(
  {
    name: Type.Optional(PgNamePropertySchema),
    provider: Type.Optional(PgProviderSchema),
    region: Type.Optional(PgRegionSchema),
    postgresVersion: Type.Optional(PgVersionSchema),
    size: Type.Optional(PgSizeSchema),
    haType: Type.Optional(PgHaTypeSchema),
    standbyCount: Type.Optional(PgStandbyCountSchema),
    tags: Type.Optional(PgTagsSchema),
    ipAccessList: Type.Optional(
      Type.Array(PostgresIpAccessListEntrySchema, {
        description:
          'IPv4 access rules shown in the console. IPv6 rules are not included. Returned when reading or configuring access; omitted from other service updates.',
      }),
    ),
    id: Type.Optional(PgIdPropertySchema),
    storageSize: Type.Optional(PgStorageSizeSchema),
    state: Type.Optional(PgStatePropertySchema),
    createdAt: Type.Optional(PgCreatedAtPropertySchema),
    isPrimary: Type.Optional(PgIsPrimaryPropertySchema),
    connectionString: Type.Optional(
      Type.String({
        description:
          'Connection string to the Postgres service. Embeds the service password, so it is only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Username for the Postgres service' })),
    password: Type.Optional(
      Type.String({
        description:
          'Password for the Postgres service. Only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.',
      }),
    ),
    hostname: Type.Optional(Type.String({ description: 'Hostname for the Postgres service' })),
    deletionProtection: Type.Optional(PgDeletionProtectionPropertySchema),
    earliestRestoreTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Earliest point in time the service can be restored to with the restore endpoint. ISO-8601. Only present for a primary service once its first backup has completed.',
      }),
    ),
  },
  { ref: 'PostgresService' },
)

export type PostgresService = Static<typeof PostgresServiceSchema>

export const PostgresServicePostRequestSchema = Type.Object(
  {
    name: PgNamePropertySchema,
    provider: PgProviderSchema,
    region: PgRegionSchema,
    postgresVersion: Type.Optional(PgVersionSchema),
    size: PgSizeSchema,
    haType: Type.Optional(PgHaTypeSchema),
    standbyCount: Type.Optional(PgStandbyCountSchema),
    tags: Type.Optional(PgTagsSchema),
    ipAccessList: Type.Optional(
      Type.Array(PostgresIpAccessListEntrySchema, {
        description:
          'IPv4 TCP access rules to apply when creating the service. Omit to allow all IPv4 and IPv6 addresses on Postgres (5432) and PgBouncer (6432). Provide an empty list to block public access. When provided, only these rules are allowed; include separate rules for each required port.',
      }),
    ),
    pgConfig: Type.Optional(PgConfigSchema),
    pgBouncerConfig: Type.Optional(PgBouncerConfigSchema),
  },
  { ref: 'PostgresServicePostRequest' },
)

export type PostgresServicePostRequest = Static<typeof PostgresServicePostRequestSchema>

export const PostgresServicePatchRequestSchema = Type.Object(
  {
    ipAccessList: Type.Optional(PostgresIpAccessListPatchSchema),
    name: Type.Optional(PgNamePropertySchema),
    size: Type.Optional(PgSizeSchema),
    haType: Type.Optional(PgHaTypeSchema),
    standbyCount: Type.Optional(PgStandbyCountSchema),
    tags: Type.Optional(PgTagsSchema),
    deletionProtection: Type.Optional(PgDeletionProtectionPropertySchema),
  },
  { ref: 'PostgresServicePatchRequest' },
)

export type PostgresServicePatchRequest = Static<typeof PostgresServicePatchRequestSchema>

export const PgPitrRestoreTargetPropertySchema = Type.String({
  ref: 'pgPitrRestoreTargetProperty',
  format: 'date-time',
  description:
    'The point in time at which to recover, as either date/time, named restore point, or a specific transaction ID.',
  examples: ['2026-03-31T18:17:37Z'],
})

export type PgPitrRestoreTargetProperty = Static<typeof PgPitrRestoreTargetPropertySchema>

export const PgPasswordSchema = Type.Intersect(
  [
    Type.String({ pattern: '[a-z]' }),
    Type.String({ pattern: '[A-Z]' }),
    Type.String({ pattern: '[0-9]' }),
  ],
  {
    ref: 'pgPassword',
    description:
      'Optional password. If not provided a new password is generated and provided in the response. Must contain:\n\n* At least one lowercase letter\n* At least one uppercase letter\n* At least one digit\n',
  },
)

export type PgPassword = Static<typeof PgPasswordSchema>

export const PostgresServiceRestoreRequestSchema = Type.Object(
  {
    name: PgNamePropertySchema,
    restoreTarget: PgPitrRestoreTargetPropertySchema,
    pgConfig: Type.Optional(PgConfigSchema),
    pgBouncerConfig: Type.Optional(PgBouncerConfigSchema),
    tags: Type.Optional(PgTagsSchema),
  },
  { ref: 'PostgresServiceRestoreRequest' },
)

export type PostgresServiceRestoreRequest = Static<typeof PostgresServiceRestoreRequestSchema>

export const PostgresServiceSetPasswordSchema = Type.Object(
  { password: Type.Optional(PgPasswordSchema) },
  { ref: 'PostgresServiceSetPassword' },
)

export type PostgresServiceSetPassword = Static<typeof PostgresServiceSetPasswordSchema>

export const PostgresServicePasswordResourceSchema = Type.Object(
  {
    password: Type.Optional(
      Type.String({
        description:
          "New Postgres superuser password. Provided only if there was no 'password' in the request.",
      }),
    ),
  },
  { ref: 'PostgresServicePasswordResource' },
)

export type PostgresServicePasswordResource = Static<typeof PostgresServicePasswordResourceSchema>

export const PostgresServiceListItemSchema = Type.Object(
  {
    name: Type.Optional(PgNamePropertySchema),
    provider: Type.Optional(PgProviderSchema),
    region: Type.Optional(PgRegionSchema),
    postgresVersion: Type.Optional(PgVersionSchema),
    size: Type.Optional(PgSizeSchema),
    haType: Type.Optional(PgHaTypeSchema),
    standbyCount: Type.Optional(PgStandbyCountSchema),
    tags: Type.Optional(PgTagsSchema),
    id: Type.Optional(PgIdPropertySchema),
    state: Type.Optional(PgStatePropertySchema),
    createdAt: Type.Optional(PgCreatedAtPropertySchema),
    isPrimary: Type.Optional(PgIsPrimaryPropertySchema),
    deletionProtection: Type.Optional(PgDeletionProtectionPropertySchema),
  },
  { ref: 'PostgresServiceListItem' },
)

export type PostgresServiceListItem = Static<typeof PostgresServiceListItemSchema>

export const PostgresServiceSetStateSchema = Type.Object(
  {
    command: Type.Optional(
      Type.Union([Type.Literal('restart'), Type.Literal('promote'), Type.Literal('switchover')], {
        description: 'Postgres status, which initiates a process.',
      }),
    ),
  },
  { ref: 'PostgresServiceSetState' },
)

export type PostgresServiceSetState = Static<typeof PostgresServiceSetStateSchema>

export const PostgresServiceReadReplicaRequestSchema = Type.Object(
  {
    name: PgNamePropertySchema,
    pgConfig: Type.Optional(PgConfigSchema),
    pgBouncerConfig: Type.Optional(PgBouncerConfigSchema),
    tags: Type.Optional(PgTagsSchema),
  },
  { ref: 'PostgresServiceReadReplicaRequest' },
)

export type PostgresServiceReadReplicaRequest = Static<
  typeof PostgresServiceReadReplicaRequestSchema
>

export const PostgresInstanceConfigSchema = Type.Object(
  { pgConfig: PgConfigSchema, pgBouncerConfig: PgBouncerConfigSchema },
  { ref: 'postgresInstanceConfig' },
)

export type PostgresInstanceConfig = Static<typeof PostgresInstanceConfigSchema>

export const PostgresInstanceUpdateConfigResponseSchema = Type.Object(
  {
    pgConfig: PgConfigSchema,
    pgBouncerConfig: PgBouncerConfigSchema,
    message: Type.Optional(
      Type.String({
        description:
          'Informational message about the configuration update, such as restart requirements.',
      }),
    ),
  },
  { ref: 'postgresInstanceUpdateConfigResponse' },
)

export type PostgresInstanceUpdateConfigResponse = Static<
  typeof PostgresInstanceUpdateConfigResponseSchema
>

export const PostgresPrivateEndpointVpcEndpointSchema = Type.Object(
  {
    vpcEndpointId: Type.String({
      pattern: '^vpce-[0-9a-f]{17}$',
      description: 'ID of the AWS VPC endpoint that is allowed to connect.',
      examples: ['vpce-0123456789abcdef0'],
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'Optional description of the VPC endpoint.',
        examples: ['Production VPC'],
      }),
    ),
  },
  { ref: 'PostgresPrivateEndpointVpcEndpoint' },
)

export type PostgresPrivateEndpointVpcEndpoint = Static<
  typeof PostgresPrivateEndpointVpcEndpointSchema
>

export const PostgresPrivateEndpointPortSchema = Type.Object(
  {
    port: Type.Integer({ description: 'Port exposed by the endpoint service.', examples: [5432] }),
    targetPort: Type.Integer({
      description: 'Port on the Postgres service it forwards to.',
      examples: [5432],
    }),
  },
  { ref: 'PostgresPrivateEndpointPort' },
)

export type PostgresPrivateEndpointPort = Static<typeof PostgresPrivateEndpointPortSchema>

export const PostgresPrivateEndpointSchema = Type.Object(
  {
    state: Type.String({
      description:
        "State of the private endpoint service: one of 'creating', 'available', 'deleting'. More states may be added. It is `creating` for about 5 to 10 minutes after creation, then `available`.",
      examples: ['available'],
    }),
    endpointServiceName: Type.Optional(
      Type.String({
        description:
          'Name of the AWS endpoint service. Use it as the service name when creating a VPC endpoint. Omitted until the service is created.',
        examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-0123456789abcdef0'],
      }),
    ),
    endpointServiceId: Type.Optional(
      Type.String({
        description: 'ID of the AWS endpoint service. Omitted until the service is created.',
        examples: ['vpce-svc-0123456789abcdef0'],
      }),
    ),
    privateHostname: Type.Optional(
      Type.String({
        description:
          'Hostname that resolves to the Postgres service from an approved VPC endpoint. Omitted until the service is available.',
      }),
    ),
    privateDnsName: Type.Optional(
      Type.String({
        description: 'Private DNS name of the endpoint service. Omitted until it is assigned.',
      }),
    ),
    privateDnsVerificationState: Type.Optional(
      Type.String({
        description: 'Verification state of the private DNS name. Omitted until it is assigned.',
      }),
    ),
    ipAddressType: Type.String({
      description: 'IP address type of the endpoint service.',
      examples: ['dual'],
    }),
    ports: Type.Array(PostgresPrivateEndpointPortSchema, {
      description: 'Ports the endpoint service forwards.',
    }),
    supportedRegions: Type.Array(Type.String(), {
      description:
        'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
      examples: [['us-west-2']],
    }),
    allowedVpcEndpoints: Type.Array(PostgresPrivateEndpointVpcEndpointSchema, {
      description: 'VPC endpoints approved to connect.',
    }),
  },
  { ref: 'PostgresPrivateEndpoint' },
)

export type PostgresPrivateEndpoint = Static<typeof PostgresPrivateEndpointSchema>

export const PostgresPrivateEndpointPostRequestSchema = Type.Object(
  {
    supportedRegions: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
        examples: [['us-west-2']],
      }),
    ),
  },
  { ref: 'PostgresPrivateEndpointPostRequest' },
)

export type PostgresPrivateEndpointPostRequest = Static<
  typeof PostgresPrivateEndpointPostRequestSchema
>

export const PostgresPrivateEndpointPatchRequestSchema = Type.Object(
  {
    allowedVpcEndpoints: Type.Optional(
      Type.Array(PostgresPrivateEndpointVpcEndpointSchema, {
        maxItems: 50,
        description:
          'Full replacement of the approved VPC endpoints: endpoints not listed are no longer allowed to connect. Each endpoint ID must be unique.',
        examples: [[{ vpcEndpointId: 'vpce-0123456789abcdef0', description: 'Production VPC' }]],
      }),
    ),
    supportedRegions: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Full replacement of the supported regions. AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
        examples: [['us-west-2']],
      }),
    ),
  },
  { ref: 'PostgresPrivateEndpointPatchRequest' },
)

export type PostgresPrivateEndpointPatchRequest = Static<
  typeof PostgresPrivateEndpointPatchRequestSchema
>

export const PostgresBackupSchema = Type.Object(
  {
    key: Type.String({
      description: 'Identifier of the base backup.',
      examples: ['basebackups_005/000000010000000000000002_backup_stop_sentinel.json'],
    }),
    status: Type.String({
      description:
        'Status of the backup. Only completed backups are listed, so this is always `ready`.',
    }),
    lastModified: Type.String({
      format: 'date-time',
      description:
        'Time the backup finished. ISO-8601. This is not the earliest point a service can be restored to; use `earliestRestoreTime` on the Postgres service for that.',
      examples: ['2026-03-31T18:17:37Z'],
    }),
  },
  { ref: 'PostgresBackup' },
)

export type PostgresBackup = Static<typeof PostgresBackupSchema>

export const PostgresMetricDataPointSchema = Type.Object(
  {
    timestamp: Type.Integer({ description: 'Bucket start time as a Unix timestamp in seconds.' }),
    value: Type.Number({ description: 'Metric value for the bucket.' }),
  },
  { ref: 'PostgresMetricDataPoint' },
)

export type PostgresMetricDataPoint = Static<typeof PostgresMetricDataPointSchema>

export const PostgresMetricSeriesSchema = Type.Object(
  {
    label: Type.String({
      description:
        'Distinguishing label for this series within the metric (for example a CPU mode, a database name, a wait event such as "Lock:relation", or "Reads").',
    }),
    dataPoints: Type.Array(PostgresMetricDataPointSchema, {
      description: 'Time-ordered data points, one per bucket.',
    }),
  },
  { ref: 'PostgresMetricSeries' },
)

export type PostgresMetricSeries = Static<typeof PostgresMetricSeriesSchema>

export const PostgresMetricSchema = Type.Object(
  {
    key: Type.String({
      description:
        'Stable metric identifier (for example cpu_usage, connection_count, cache_hit_ratio, active_sessions_by_wait).',
    }),
    name: Type.String({ description: 'Human-readable metric name.' }),
    unit: Type.String({
      description: 'Unit of the metric values (for example %, IOPS, bytes/s, count).',
    }),
    description: Type.String({
      description: 'Human-readable description of what the metric measures.',
    }),
    series: Type.Array(PostgresMetricSeriesSchema, {
      description: 'One series per label dimension of the metric.',
    }),
  },
  { ref: 'PostgresMetric' },
)

export type PostgresMetric = Static<typeof PostgresMetricSchema>

export const PostgresMetricsSchema = Type.Object(
  {
    metrics: Type.Array(PostgresMetricSchema, {
      description: 'Available metrics, each with its bucketed time series.',
    }),
  },
  { ref: 'PostgresMetrics' },
)

export type PostgresMetrics = Static<typeof PostgresMetricsSchema>

export const PostgresSlowQueryPatternSchema = Type.Object(
  {
    queryId: Type.String({
      description: 'Stable identifier for the query pattern (normalized SQL).',
    }),
    queryText: Type.String({
      description: 'Normalized query text with literals replaced by placeholders.',
    }),
    dbName: Type.String({ description: 'Database the query ran in.' }),
    dbUser: Type.String({ description: 'Database user that executed the query.' }),
    dbOperation: Type.String({
      description:
        'Top-level SQL operation type (for example, SELECT, INSERT, UPDATE, DELETE, UTILITY).',
    }),
    app: Type.String({
      description: 'Value of the Postgres `application_name` for executions matching this pattern.',
    }),
    callCount: Type.Integer({ description: 'Number of times the pattern executed in the window.' }),
    errorCount: Type.Integer({
      description: 'Number of executions of the pattern that raised an error.',
    }),
    totalDurationUs: Type.Integer({
      description: 'Total execution time across all calls, in microseconds.',
    }),
    avgDurationUs: Type.Number({
      description: 'Average execution time per call, in microseconds.',
    }),
    maxDurationUs: Type.Integer({
      description: 'Maximum execution time of any call, in microseconds.',
    }),
    p50DurationUs: Type.Number({ description: '50th percentile execution time, in microseconds.' }),
    p95DurationUs: Type.Number({ description: '95th percentile execution time, in microseconds.' }),
    p99DurationUs: Type.Number({ description: '99th percentile execution time, in microseconds.' }),
    totalRows: Type.Integer({
      description: 'Total number of rows returned or affected across all calls.',
    }),
    totalSharedBlksRead: Type.Integer({
      description: 'Total shared buffer blocks read from disk (cache misses) across all calls.',
    }),
    totalSharedBlksHit: Type.Integer({
      description: 'Total shared buffer blocks hit (cache hits) across all calls.',
    }),
    totalCpuTimeUs: Type.Integer({
      description: 'Total CPU time across all calls, in microseconds.',
    }),
    totalWalBytes: Type.Integer({
      description: 'Total WAL (write-ahead log) bytes generated across all calls.',
    }),
  },
  { ref: 'PostgresSlowQueryPattern' },
)

export type PostgresSlowQueryPattern = Static<typeof PostgresSlowQueryPatternSchema>

export const PostgresQueryExecutionSchema = Type.Object(
  {
    timestamp: Type.String({ format: 'date-time', description: 'Execution timestamp (RFC 3339).' }),
    queryId: Type.String({ description: 'Stable identifier for the query pattern.' }),
    dbName: Type.String({ description: 'Database the query ran in.' }),
    dbUser: Type.String({ description: 'Database user that executed the query.' }),
    dbOperation: Type.String({ description: 'Top-level SQL operation type.' }),
    app: Type.String({
      description: 'Value of the Postgres `application_name` for this execution.',
    }),
    queryText: Type.String({ description: 'Normalized query text for this execution.' }),
    pid: Type.String({ description: 'Postgres backend process ID that executed the query.' }),
    durationUs: Type.Integer({ description: 'Execution duration in microseconds.' }),
    rows: Type.Integer({ description: 'Rows returned or affected.' }),
    sharedBlksHit: Type.Integer({ description: 'Shared buffer blocks hit.' }),
    sharedBlksRead: Type.Integer({ description: 'Shared buffer blocks read from disk.' }),
    sharedBlksWritten: Type.Integer({ description: 'Shared buffer blocks written.' }),
    sharedBlksDirtied: Type.Integer({ description: 'Shared buffer blocks dirtied.' }),
    sharedBlkReadTimeUs: Type.Integer({
      description: 'Time spent reading shared blocks, in microseconds.',
    }),
    sharedBlkWriteTimeUs: Type.Integer({
      description: 'Time spent writing shared blocks, in microseconds.',
    }),
    localBlksHit: Type.Integer({ description: 'Local buffer blocks hit (temp tables).' }),
    localBlksRead: Type.Integer({ description: 'Local buffer blocks read (temp tables).' }),
    localBlksWritten: Type.Integer({ description: 'Local buffer blocks written (temp tables).' }),
    localBlksDirtied: Type.Integer({ description: 'Local buffer blocks dirtied (temp tables).' }),
    tempBlksRead: Type.Integer({ description: 'Temp blocks read (spills to disk).' }),
    tempBlksWritten: Type.Integer({ description: 'Temp blocks written (spills to disk).' }),
    tempBlkReadTimeUs: Type.Integer({
      description: 'Time spent reading temp blocks, in microseconds.',
    }),
    tempBlkWriteTimeUs: Type.Integer({
      description: 'Time spent writing temp blocks, in microseconds.',
    }),
    walRecords: Type.Integer({ description: 'Number of WAL records produced.' }),
    walBytes: Type.Integer({ description: 'Number of WAL bytes produced.' }),
    walFpi: Type.Integer({ description: 'Number of WAL full-page images produced.' }),
    cpuUserTimeUs: Type.Integer({ description: 'CPU time spent in user mode, in microseconds.' }),
    cpuSysTimeUs: Type.Integer({ description: 'CPU time spent in kernel mode, in microseconds.' }),
    jitFunctions: Type.Integer({ description: 'Number of JIT-compiled functions.' }),
    jitGenerationTimeUs: Type.Integer({ description: 'JIT generation time, in microseconds.' }),
    jitInliningTimeUs: Type.Integer({ description: 'JIT inlining time, in microseconds.' }),
    jitOptimizationTimeUs: Type.Integer({ description: 'JIT optimization time, in microseconds.' }),
    jitEmissionTimeUs: Type.Integer({ description: 'JIT emission time, in microseconds.' }),
    jitDeformTimeUs: Type.Integer({ description: 'JIT deform time, in microseconds.' }),
    parallelWorkersPlanned: Type.Integer({
      description: 'Parallel workers planned for this execution.',
    }),
    parallelWorkersLaunched: Type.Integer({
      description: 'Parallel workers actually launched for this execution.',
    }),
    errMessage: Type.Optional(
      Type.String({ description: 'Error message if the execution raised an error.' }),
    ),
    errSqlstate: Type.Optional(
      Type.String({ description: 'Postgres SQLSTATE code if the execution raised an error.' }),
    ),
    errElevel: Type.Optional(
      Type.Integer({
        description: 'Postgres error severity level if the execution raised an error.',
      }),
    ),
    serverRole: Type.String({
      description: 'Role of the server that executed the query (for example, primary or standby).',
    }),
    traceId: Type.Optional(
      Type.String({ description: 'OpenTelemetry trace ID associated with the execution.' }),
    ),
    spanId: Type.Optional(
      Type.String({ description: 'OpenTelemetry span ID associated with the execution.' }),
    ),
  },
  { ref: 'PostgresQueryExecution' },
)

export type PostgresQueryExecution = Static<typeof PostgresQueryExecutionSchema>

export const PostgresSlowQueryPatternDetailSchema = Type.Object(
  {
    aggregate: Type.Optional(PostgresSlowQueryPatternSchema),
    recentExecutions: Type.Array(PostgresQueryExecutionSchema, {
      description: 'Recent individual executions matching the pattern.',
    }),
  },
  { ref: 'PostgresSlowQueryPatternDetail' },
)

export type PostgresSlowQueryPatternDetail = Static<typeof PostgresSlowQueryPatternDetailSchema>

export const PostgresLogEntrySchema = Type.Object(
  {
    timestamp: Type.String({
      format: 'date-time',
      description: 'Time the entry was logged (RFC 3339).',
    }),
    severity: Type.String({
      description:
        'PostgreSQL severity of the entry (for example, LOG, WARNING, ERROR, FATAL, PANIC).',
    }),
    body: Type.String({
      description:
        'Raw log entry body as emitted by PostgreSQL. Structured bodies are returned as a JSON-encoded string.',
    }),
  },
  { ref: 'PostgresLogEntry' },
)

export type PostgresLogEntry = Static<typeof PostgresLogEntrySchema>

export const PostgresBlockingQuerySchema = Type.Object(
  {
    database: Type.String({ description: 'Database of the waiting sessions.' }),
    blockedQueryId: Type.String({
      description:
        'Query ID of the waiting statement, as in slow query patterns. Empty when Postgres had none yet; the group is then a single waiting session.',
    }),
    blockedQuery: Type.String({
      description:
        'Normalized text of the waiting statement from Query Insights. Empty when no text is available.',
    }),
    blockedUsers: Type.Array(Type.String(), {
      description: 'Database users of the waiting sessions (up to 10).',
    }),
    blockedApps: Type.Array(Type.String(), {
      description: 'Non-empty `application_name` values of the waiting sessions (up to 10).',
    }),
    blockedPids: Type.Array(Type.Integer(), {
      description: 'Process IDs of the waiting sessions, most recently seen first (up to 10).',
    }),
    lockType: Type.String({
      description:
        'Postgres lock type waited on at the latest sample (for example, relation, tuple, transactionid, advisory).',
      examples: ['transactionid'],
    }),
    blockedMode: Type.String({
      description:
        'Lock mode requested by the waiting session at the latest sample (for example, ShareLock).',
      examples: ['ShareLock'],
    }),
    blockingDatabase: Type.String({
      description: 'Database of the blocking session. Empty for a prepared transaction.',
    }),
    blockingQueryId: Type.String({
      description:
        'Query ID of the blocking statement. Empty when the blocker had none; the group is then a single blocking session.',
    }),
    blockingQuery: Type.String({
      description:
        'Normalized text of the blocking statement from Query Insights. Empty when no text is available.',
    }),
    blockingUsers: Type.Array(Type.String(), {
      description: 'Database users of the blocking sessions (up to 10).',
    }),
    blockingApps: Type.Array(Type.String(), {
      description: 'Non-empty `application_name` values of the blocking sessions (up to 10).',
    }),
    blockingPids: Type.Array(Type.Integer(), {
      description:
        'Process IDs of the blocking sessions, most recently seen first (up to 10). A prepared transaction reports 0.',
    }),
    blockingPrepared: Type.Boolean({
      description: 'True when the blocker is a prepared transaction, which has no session.',
    }),
    blockingInternal: Type.Boolean({
      description:
        'True when the blocker is a session the service uses internally, for example for monitoring or replication. Its query text is not returned.',
    }),
    latestBlockingState: Type.String({
      description:
        'State of the blocking session at the latest sample (for example, active, idle in transaction).',
      examples: ['idle in transaction'],
    }),
    latestBlockingXactSeconds: Type.Union([
      Type.Number({
        description:
          'Age of the blocking transaction at the latest sample, in seconds. `null` when not reported, as for a prepared transaction.',
      }),
      Type.Null(),
    ]),
    latestBlockingBackendType: Type.String({
      description:
        'Postgres backend type of the blocker at the latest sample (for example, client backend, autovacuum worker).',
      examples: ['client backend'],
    }),
    blockingSeenWaiting: Type.Boolean({
      description: 'True when the blocker was itself waiting on a lock in at least one sample.',
    }),
    sessions: Type.Integer({ description: 'Number of distinct waiting sessions in the group.' }),
    samples: Type.Integer({ description: 'Number of samples in which the group was seen.' }),
    longestWaitSeconds: Type.Union([
      Type.Number({
        description:
          'Longest observed wait of a waiting session, in seconds. `null` when no sample reported how long the session had waited.',
      }),
      Type.Null(),
    ]),
    lastSeen: Type.String({
      format: 'date-time',
      description: 'Time of the latest sample (RFC 3339).',
      examples: ['2026-04-22T14:06:00Z'],
    }),
  },
  { ref: 'PostgresBlockingQuery' },
)

export type PostgresBlockingQuery = Static<typeof PostgresBlockingQuerySchema>

export const UpgradeWindowSchema = Type.Object(
  {
    weekday: Type.Integer({
      minimum: 0,
      maximum: 6,
      description:
        'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
      examples: [3],
    }),
    startHourUtc: Type.Union(
      [Type.Literal(0), Type.Literal(6), Type.Literal(12), Type.Literal(18)],
      {
        description: 'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18.',
        examples: [12],
      },
    ),
    duration: Type.Literal(6, {
      description:
        'Length of the upgrade window in hours. Currently only a 6-hour window is supported.',
      examples: [6],
    }),
  },
  { ref: 'UpgradeWindow' },
)

export type UpgradeWindow = Static<typeof UpgradeWindowSchema>

export const UpgradeWindowPutRequestSchema = Type.Object(
  {
    weekday: Type.Integer({
      minimum: 0,
      maximum: 6,
      description:
        'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
      examples: [3],
    }),
    startHourUtc: Type.Union(
      [Type.Literal(0), Type.Literal(6), Type.Literal(12), Type.Literal(18)],
      {
        description:
          'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18. The upgrade window currently lasts 6 hours from this start time.',
        examples: [12],
      },
    ),
  },
  { ref: 'UpgradeWindowPutRequest' },
)

export type UpgradeWindowPutRequest = Static<typeof UpgradeWindowPutRequestSchema>

export const JwtProviderSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[a-z0-9-]{1,59}$',
      maxLength: 59,
      description:
        'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
      examples: ['my-oidc-provider'],
    }),
    issuer: Type.String({
      maxLength: 256,
      description:
        'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
      examples: ['https://auth.example.com'],
    }),
    audience: Type.String({
      maxLength: 256,
      description:
        'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
      examples: ['my-clickhouse-service'],
    }),
    jwksUrl: Type.String({
      maxLength: 256,
      description:
        'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
      examples: ['https://auth.example.com/.well-known/jwks.json'],
    }),
    rolesClaim: Type.Optional(
      Type.String({
        description:
          'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Absent when no roles claim is configured.',
        examples: ['clickhouse:roles'],
      }),
    ),
  },
  { ref: 'JwtProvider' },
)

export type JwtProvider = Static<typeof JwtProviderSchema>

export const JwtProviderPostRequestSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[a-z0-9-]{1,59}$',
      maxLength: 59,
      description:
        'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
      examples: ['my-oidc-provider'],
    }),
    issuer: Type.String({
      maxLength: 256,
      description:
        'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
      examples: ['https://auth.example.com'],
    }),
    audience: Type.String({
      maxLength: 256,
      description:
        'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
      examples: ['my-clickhouse-service'],
    }),
    jwksUrl: Type.String({
      maxLength: 256,
      description:
        'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
      examples: ['https://auth.example.com/.well-known/jwks.json'],
    }),
    rolesClaim: Type.Optional(
      Type.String({
        description:
          'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Omit to configure no roles claim.',
        examples: ['clickhouse:roles'],
      }),
    ),
  },
  { ref: 'JwtProviderPostRequest' },
)

export type JwtProviderPostRequest = Static<typeof JwtProviderPostRequestSchema>

export const JwtProviderPutRequestSchema = Type.Object(
  {
    issuer: Type.String({
      maxLength: 256,
      description:
        'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
      examples: ['https://auth.example.com'],
    }),
    audience: Type.String({
      maxLength: 256,
      description:
        'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
      examples: ['my-clickhouse-service'],
    }),
    jwksUrl: Type.String({
      maxLength: 256,
      description:
        'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
      examples: ['https://auth.example.com/.well-known/jwks.json'],
    }),
    rolesClaim: Type.Optional(
      Type.String({
        description:
          'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). The request replaces the whole provider configuration, so omitting this field removes an existing roles claim.',
        examples: ['clickhouse:roles'],
      }),
    ),
  },
  { ref: 'JwtProviderPutRequest' },
)

export type JwtProviderPutRequest = Static<typeof JwtProviderPutRequestSchema>

export const OrganizationPatchRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the organization.' })),
    privateEndpoints: Type.Optional(OrganizationPrivateEndpointsPatchSchema),
    enableCoreDumps: Type.Optional(
      Type.Boolean({
        description:
          'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
      }),
    ),
  },
  { ref: 'OrganizationPatchRequest' },
)

export type OrganizationPatchRequest = Static<typeof OrganizationPatchRequestSchema>

export const PublicPreviewPatchRequestSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Whether the preview feature should be on.' }) },
  { ref: 'PublicPreviewPatchRequest' },
)

export type PublicPreviewPatchRequest = Static<typeof PublicPreviewPatchRequestSchema>

export const InstanceServiceQueryApiEndpointsPostRequestSchema = Type.Object(
  {
    roles: Type.Array(
      Type.Union([Type.Literal('sql_console_read_only'), Type.Literal('sql_console_admin')]),
      { description: 'The roles' },
    ),
    openApiKeys: Type.Array(Type.String(), {
      description: 'The version of the service query endpoint',
    }),
    allowedOrigins: Type.Optional(
      Type.String({ description: 'The allowed origins as comma separated list of domains' }),
    ),
  },
  { ref: 'InstanceServiceQueryApiEndpointsPostRequest' },
)

export type InstanceServiceQueryApiEndpointsPostRequest = Static<
  typeof InstanceServiceQueryApiEndpointsPostRequestSchema
>

export const ServicePostResponseSchema = Type.Object(
  {
    service: Type.Optional(ServiceSchema),
    password: Type.Optional(
      Type.String({ description: 'Password for the newly created service.' }),
    ),
  },
  { ref: 'ServicePostResponse' },
)

export type ServicePostResponse = Static<typeof ServicePostResponseSchema>

export const ServicePostRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 50,
      description:
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
    }),
    provider: Type.Union([Type.Literal('aws'), Type.Literal('gcp'), Type.Literal('azure')], {
      description: 'Cloud provider',
    }),
    region: Type.Union(
      [
        Type.Literal('ap-northeast-1'),
        Type.Literal('ap-northeast-2'),
        Type.Literal('ap-south-1'),
        Type.Literal('ap-southeast-1'),
        Type.Literal('ap-southeast-2'),
        Type.Literal('ca-central-1'),
        Type.Literal('eu-central-1'),
        Type.Literal('eu-west-1'),
        Type.Literal('eu-west-2'),
        Type.Literal('il-central-1'),
        Type.Literal('us-east-1'),
        Type.Literal('us-east-2'),
        Type.Literal('us-west-2'),
        Type.Literal('us-east1'),
        Type.Literal('us-central1'),
        Type.Literal('europe-west2'),
        Type.Literal('europe-west4'),
        Type.Literal('asia-southeast1'),
        Type.Literal('asia-northeast1'),
        Type.Literal('eastus'),
        Type.Literal('eastus2'),
        Type.Literal('westus3'),
        Type.Literal('germanywestcentral'),
        Type.Literal('centralus'),
      ],
      { description: 'Service region.' },
    ),
    tier: Type.Optional(
      Type.Union([Type.Literal('development'), Type.Literal('production')], {
        description:
          "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production'. Production services scale, Development are fixed size. Azure services don't support Development tier",
        deprecated: true,
      }),
    ),
    ipAccessList: Type.Array(IpAccessListEntrySchema, {
      description: 'List of IP addresses allowed to access the service',
    }),
    minTotalMemoryGb: Type.Optional(
      Type.Number({
        minimum: 24,
        maximum: 1068,
        multipleOf: 12,
        description:
          "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
        examples: [48],
        deprecated: true,
      }),
    ),
    maxTotalMemoryGb: Type.Optional(
      Type.Number({
        minimum: 24,
        maximum: 1068,
        multipleOf: 12,
        description:
          "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
        examples: [360],
        deprecated: true,
      }),
    ),
    autoscalingMode: Type.Optional(
      Type.Union([Type.Literal('vertical'), Type.Literal('horizontal')], {
        description:
          'Autoscaling mode. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
        examples: ['vertical'],
      }),
    ),
    minReplicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 8,
        maximum: 356,
        multipleOf: 4,
        description:
          'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
        examples: [16],
      }),
    ),
    maxReplicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 8,
        maximum: 356,
        multipleOf: 4,
        description:
          'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
        examples: [120],
      }),
    ),
    numReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Fixed replica count for vertical autoscaling (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas.',
        examples: [3],
      }),
    ),
    minReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
        examples: [1],
      }),
    ),
    maxReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
        examples: [5],
      }),
    ),
    idleScaling: Type.Optional(
      Type.Boolean({
        description:
          'When set to true the service is allowed to scale down to zero when idle. True by default.',
      }),
    ),
    idleTimeoutMinutes: Type.Optional(
      Type.Number({
        description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
      }),
    ),
    isReadonly: Type.Optional(
      Type.Boolean({
        description:
          'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
      }),
    ),
    dataWarehouseId: Type.Optional(
      Type.String({ description: 'Data warehouse containing this service' }),
    ),
    backupId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Optional backup ID used as an initial state for the new service. When used the region and the tier of the new instance must be the same as the values of the original instance. If the backup is stored in your organization's own bucket, `backupEncryptionConfig` is required; it must be omitted otherwise.",
      }),
    ),
    backupEncryptionConfig: Type.Optional(BackupEncryptionConfigSchema),
    privateEndpointIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'DEPRECATED. To associate the service with private endpoints, first create the service, then use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field to modify private endpoints.',
        deprecated: true,
      }),
    ),
    privatePreviewTermsChecked: Type.Optional(
      Type.Boolean({
        description:
          'Accept the private preview terms and conditions. It is only needed when creating the first service in the organization in case of a private preview',
      }),
    ),
    releaseChannel: Type.Optional(
      Type.Union([Type.Literal('slow'), Type.Literal('default'), Type.Literal('fast')], {
        description:
          "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
      }),
    ),
    byocId: Type.Optional(
      Type.String({
        description:
          "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
      }),
    ),
    hasTransparentDataEncryption: Type.Optional(
      Type.Boolean({
        description:
          'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
      }),
    ),
    endpoints: Type.Optional(
      Type.Array(ServiceEndpointChangeSchema, {
        description: 'List of service endpoints to enable or disable',
      }),
    ),
    profile: Type.Optional(
      Type.String({
        description:
          "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization. Creating a 'v2-default' service needs Gen 2 enabled for the organization and included in its plan (SCALE or ENTERPRISE) or settings, an AWS region where Gen 2 is available, and no byocId (BYOC infrastructure is not supported). Gen 2 services use a fixed size: minReplicaMemoryGb must equal maxReplicaMemoryGb and the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas). Gen 2 services cannot idle: send idleScaling as false, since it defaults to true.",
      }),
    ),
    complianceType: Type.Optional(
      Type.Union([Type.Literal('hipaa'), Type.Literal('pci')], {
        description: 'Type of regulatory compliance for service.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(ResourceTagsV1Schema, {
        maxItems: 50,
        description: 'Tags associated with the service.',
      }),
    ),
    enableCoreDumps: Type.Optional(
      Type.Boolean({
        description: 'Enables the underlying infra for collecting core dumps. Default is enabled.',
      }),
    ),
    deletionProtection: Type.Optional(
      Type.Boolean({
        description:
          'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Default is false. Setting it to true requires the `control-plane:service:delete` permission granted for all services in the organization (not service by service), in addition to `control-plane:organization:create-service`.',
      }),
    ),
  },
  { ref: 'ServicePostRequest' },
)

export type ServicePostRequest = Static<typeof ServicePostRequestSchema>

export const ServicePatchRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
      }),
    ),
    ipAccessList: Type.Optional(IpAccessListPatchSchema),
    privateEndpointIds: Type.Optional(InstancePrivateEndpointsPatchSchema),
    releaseChannel: Type.Optional(
      Type.Union([Type.Literal('slow'), Type.Literal('default'), Type.Literal('fast')], {
        description:
          "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel. All services in a warehouse share one release channel, so changing it on one service changes it for all of them. Changing it through a secondary service also requires the `control-plane:service:manage` permission on the warehouse's primary service.",
      }),
    ),
    endpoints: Type.Optional(
      Type.Array(ServiceEndpointChangeSchema, {
        description: 'List of service endpoints to change',
      }),
    ),
    transparentDataEncryptionKeyId: Type.Optional(
      Type.String({ description: 'The id of the key to rotate' }),
    ),
    tags: Type.Optional(InstanceTagsPatchSchema),
    enableCoreDumps: Type.Optional(
      Type.Boolean({
        description: 'If true, the underlying infra is enabled for collecting core dumps.',
      }),
    ),
    deletionProtection: Type.Optional(
      Type.Boolean({
        description:
          "When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Changing it in either direction requires the `control-plane:service:delete` permission on the service, in addition to `control-plane:service:manage`; sending the current value changes nothing and needs no extra permission. ClickStack services can't be updated through the API; manage their deletion protection in the console.",
      }),
    ),
  },
  { ref: 'ServicePatchRequest' },
)

export type ServicePatchRequest = Static<typeof ServicePatchRequestSchema>

export const ServiceStatePatchRequestSchema = Type.Object(
  {
    command: Type.Union([Type.Literal('start'), Type.Literal('stop'), Type.Literal('awake')], {
      description: "Command to change the state: 'start', 'stop', 'awake'.",
    }),
  },
  { ref: 'ServiceStatePatchRequest' },
)

export type ServiceStatePatchRequest = Static<typeof ServiceStatePatchRequestSchema>

export const ServiceScalingPatchRequestSchema = Type.Object(
  {
    minTotalMemoryGb: Type.Optional(
      Type.Number({
        minimum: 24,
        maximum: 1068,
        multipleOf: 12,
        description:
          "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
        examples: [48],
        deprecated: true,
      }),
    ),
    maxTotalMemoryGb: Type.Optional(
      Type.Number({
        minimum: 24,
        maximum: 1068,
        multipleOf: 12,
        description:
          "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
        examples: [360],
        deprecated: true,
      }),
    ),
    numReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers.",
        examples: [3],
      }),
    ),
    idleScaling: Type.Optional(
      Type.Boolean({
        description:
          'When set to true the service is allowed to scale down to zero when idle. True by default.',
      }),
    ),
    idleTimeoutMinutes: Type.Optional(
      Type.Number({
        description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
      }),
    ),
  },
  { ref: 'ServiceScalingPatchRequest' },
)

export type ServiceScalingPatchRequest = Static<typeof ServiceScalingPatchRequestSchema>

export const ServiceScalingPatchResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique service ID.' })),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
      }),
    ),
    provider: Type.Optional(
      Type.Union([Type.Literal('aws'), Type.Literal('gcp'), Type.Literal('azure')], {
        description: 'Cloud provider',
      }),
    ),
    region: Type.Optional(
      Type.Union(
        [
          Type.Literal('ap-northeast-1'),
          Type.Literal('ap-northeast-2'),
          Type.Literal('ap-south-1'),
          Type.Literal('ap-southeast-1'),
          Type.Literal('ap-southeast-2'),
          Type.Literal('ca-central-1'),
          Type.Literal('eu-central-1'),
          Type.Literal('eu-west-1'),
          Type.Literal('eu-west-2'),
          Type.Literal('il-central-1'),
          Type.Literal('us-east-1'),
          Type.Literal('us-east-2'),
          Type.Literal('us-west-2'),
          Type.Literal('us-east1'),
          Type.Literal('us-central1'),
          Type.Literal('europe-west2'),
          Type.Literal('europe-west4'),
          Type.Literal('asia-southeast1'),
          Type.Literal('asia-northeast1'),
          Type.Literal('eastus'),
          Type.Literal('eastus2'),
          Type.Literal('westus3'),
          Type.Literal('germanywestcentral'),
          Type.Literal('centralus'),
        ],
        { description: 'Service region.' },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('starting'),
          Type.Literal('stopping'),
          Type.Literal('terminating'),
          Type.Literal('softdeleting'),
          Type.Literal('awaking'),
          Type.Literal('partially_running'),
          Type.Literal('provisioning'),
          Type.Literal('running'),
          Type.Literal('stopped'),
          Type.Literal('terminated'),
          Type.Literal('softdeleted'),
          Type.Literal('degraded'),
          Type.Literal('failed'),
          Type.Literal('idle'),
        ],
        { description: 'Current state of the service.' },
      ),
    ),
    clickhouseVersion: Type.Optional(
      Type.String({ description: 'ClickHouse version of the service.' }),
    ),
    endpoints: Type.Optional(
      Type.Array(ServiceEndpointSchema, { description: 'List of all service endpoints.' }),
    ),
    tier: Type.Optional(
      Type.Union(
        [
          Type.Literal('development'),
          Type.Literal('production'),
          Type.Literal('dedicated_high_mem'),
          Type.Literal('dedicated_high_cpu'),
          Type.Literal('dedicated_standard'),
          Type.Literal('dedicated_standard_n2d_standard_4'),
          Type.Literal('dedicated_standard_n2d_standard_8'),
          Type.Literal('dedicated_standard_n2d_standard_32'),
          Type.Literal('dedicated_standard_n2d_standard_128'),
          Type.Literal('dedicated_standard_n2d_standard_32_16SSD'),
          Type.Literal('dedicated_standard_n2d_standard_64_24SSD'),
        ],
        {
          description:
            "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production', 'dedicated_high_mem', 'dedicated_high_cpu', 'dedicated_standard', 'dedicated_standard_n2d_standard_4', 'dedicated_standard_n2d_standard_8', 'dedicated_standard_n2d_standard_32', 'dedicated_standard_n2d_standard_128', 'dedicated_standard_n2d_standard_32_16SSD', 'dedicated_standard_n2d_standard_64_24SSD'. Production services scale, Development are fixed size. Azure services don't support Development tier",
          deprecated: true,
        },
      ),
    ),
    minTotalMemoryGb: Type.Optional(
      Type.Number({
        minimum: 24,
        maximum: 1068,
        multipleOf: 12,
        description:
          "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
        examples: [48],
        deprecated: true,
      }),
    ),
    maxTotalMemoryGb: Type.Optional(
      Type.Number({
        minimum: 24,
        maximum: 1068,
        multipleOf: 12,
        description:
          "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
        examples: [360],
        deprecated: true,
      }),
    ),
    minReplicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 8,
        maximum: 356,
        multipleOf: 4,
        description:
          "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales).",
        examples: [16],
      }),
    ),
    maxReplicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 8,
        maximum: 356,
        multipleOf: 4,
        description:
          "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales).",
        examples: [120],
      }),
    ),
    numReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers. Present only when the service uses vertical autoscaling. For horizontal autoscaling, use minReplicas and maxReplicas instead.",
        examples: [3],
      }),
    ),
    minReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Minimum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
        examples: [1],
      }),
    ),
    maxReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Maximum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
        examples: [5],
      }),
    ),
    autoscalingMode: Type.Union([Type.Literal('vertical'), Type.Literal('horizontal')], {
      description:
        'Configured autoscaling mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory. This is the baseline configuration; the mode currently applied (which may differ while a schedule entry is active) is currentScaling.effectiveAutoscalingMode.',
      examples: ['vertical'],
    }),
    replicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 8,
        maximum: 356,
        multipleOf: 4,
        description:
          'Fixed memory per replica in Gb for horizontal autoscaling. Present only when the service uses horizontal autoscaling. Must be a multiple of 4, at least 8 Gb, and at most 120 Gb for non paid services or 356 Gb for paid services.',
        examples: [32],
      }),
    ),
    idleScaling: Type.Optional(
      Type.Boolean({
        description:
          'When set to true the service is allowed to scale down to zero when idle. True by default.',
      }),
    ),
    idleTimeoutMinutes: Type.Optional(
      Type.Number({
        description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
      }),
    ),
    ipAccessList: Type.Optional(
      Type.Array(IpAccessListEntrySchema, {
        description: 'List of IP addresses allowed to access the service',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Service creation timestamp. ISO-8601.' }),
    ),
    encryptionKey: Type.Optional(
      Type.String({ description: 'Optional customer provided disk encryption key' }),
    ),
    encryptionAssumedRoleIdentifier: Type.Optional(
      Type.String({ description: 'Optional role to use for disk encryption' }),
    ),
    iamRole: Type.Optional(
      Type.String({ description: 'IAM role used for accessing objects in s3' }),
    ),
    privateEndpointIds: Type.Optional(
      Type.Array(Type.String(), { description: 'List of private endpoints' }),
    ),
    availablePrivateEndpointIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of available private endpoints ids that can be attached to the service',
      }),
    ),
    dataWarehouseId: Type.Optional(
      Type.String({ description: 'Data warehouse containing this service' }),
    ),
    isPrimary: Type.Optional(
      Type.Boolean({
        description: 'True if this service is the primary service in the data warehouse',
      }),
    ),
    isReadonly: Type.Optional(
      Type.Boolean({
        description:
          'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
      }),
    ),
    releaseChannel: Type.Optional(
      Type.Union([Type.Literal('slow'), Type.Literal('default'), Type.Literal('fast')], {
        description:
          "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
      }),
    ),
    byocId: Type.Optional(
      Type.String({
        description:
          "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
      }),
    ),
    hasTransparentDataEncryption: Type.Optional(
      Type.Boolean({
        description:
          'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
      }),
    ),
    profile: Type.Optional(
      Type.String({
        description:
          "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization.",
      }),
    ),
    transparentDataEncryptionKeyId: Type.Optional(
      Type.String({
        description:
          'The ID of the Transparent Data Encryption key used for the service. This is only available if hasTransparentDataEncryption is true.',
      }),
    ),
    encryptionRoleId: Type.Optional(
      Type.String({
        description:
          'The ID of the IAM role used for encryption. This is only available if hasTransparentDataEncryption is true.',
      }),
    ),
    complianceType: Type.Optional(
      Type.Union([Type.Literal('hipaa'), Type.Literal('pci')], {
        description: 'Type of regulatory compliance for service.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(ResourceTagsV1Schema, {
        maxItems: 50,
        description: 'Tags associated with the service.',
      }),
    ),
    enableCoreDumps: Type.Optional(
      Type.Boolean({
        description:
          "True if the service's underline infra is enabled for collecting core dumps. This is an experimental feature",
      }),
    ),
    deletionProtection: Type.Optional(
      Type.Boolean({
        description:
          'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off.',
      }),
    ),
    scalingSchedule: Type.Optional(ScalingScheduleSchema),
    currentScaling: CurrentScalingSchema,
  },
  { ref: 'ServiceScalingPatchResponse' },
)

export type ServiceScalingPatchResponse = Static<typeof ServiceScalingPatchResponseSchema>

export const ServiceReplicaScalingPatchRequestSchema = Type.Object(
  {
    minReplicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 8,
        maximum: 356,
        multipleOf: 4,
        description:
          "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal.",
        examples: [16],
      }),
    ),
    maxReplicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 8,
        maximum: 356,
        multipleOf: 4,
        description:
          "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal.",
        examples: [120],
      }),
    ),
    autoscalingMode: Type.Optional(
      Type.Union([Type.Literal('vertical'), Type.Literal('horizontal')], {
        description:
          'Target autoscaling mode. Omit to keep the service on its current mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Switching to horizontal requires the feature to be enabled for the organization.',
        examples: ['vertical'],
      }),
    ),
    numReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Fixed replica count for vertical autoscaling (autoscalingMode "vertical"). Mutually exclusive with minReplicas/maxReplicas. When switching to vertical (autoscalingMode "vertical") with numReplicas and no memory, the service\'s stored baseline per-replica memory is kept as the new vertical range.',
        examples: [3],
      }),
    ),
    minReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
        examples: [1],
      }),
    ),
    maxReplicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
        examples: [5],
      }),
    ),
    idleScaling: Type.Optional(
      Type.Boolean({
        description:
          'When set to true the service is allowed to scale down to zero when idle. True by default.',
      }),
    ),
    idleTimeoutMinutes: Type.Optional(
      Type.Number({
        description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
      }),
    ),
    profile: Type.Optional(
      Type.String({
        description:
          "Custom instance profile. Omit to leave the current profile unchanged. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. A BYOC profile (e.g. 'v1-standard-byoc-16') is a pin: minReplicaMemoryGb and maxReplicaMemoryGb must both be sent and equal that profile's memory size, and a memory range cannot be combined with it. To move a pinned BYOC service to a memory range, send the range without a profile, or with 'v1-default'. A non-BYOC custom profile other than v2-default cannot be combined with a memory change; send the profile alone to change only the name. The profile cannot switch a service between Gen 1 and Gen 2 hardware (to or from 'v2-default'): the request is rejected with a 400 error; contact support to move it. While a schedule entry is active the new profile is stored on the schedule base config and the running service keeps the entry profile until the window ends. Use the serviceProfiles endpoint to list the profiles available to the organization.",
      }),
    ),
  },
  { ref: 'ServiceReplicaScalingPatchRequest' },
)

export type ServiceReplicaScalingPatchRequest = Static<
  typeof ServiceReplicaScalingPatchRequestSchema
>

export const ServicePasswordPatchResponseSchema = Type.Object(
  {
    password: Type.Optional(
      Type.String({
        description:
          "New service password. Provided only if there was no 'newPasswordHash' in the request",
      }),
    ),
  },
  { ref: 'ServicePasswordPatchResponse' },
)

export type ServicePasswordPatchResponse = Static<typeof ServicePasswordPatchResponseSchema>

export const ServicePasswordPatchRequestSchema = Type.Object(
  {
    newPasswordHash: Type.Optional(
      Type.String({
        description:
          'Optional password hash. Used to avoid password transmission over network. If not provided a new password is generated and is provided in the response. Otherwise this hash is used. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
      }),
    ),
    newDoubleSha1Hash: Type.Optional(
      Type.String({
        description:
          "Optional double SHA1 password hash for MySQL protocol. If newPasswordHash is not provided this key will be ignored and the generated password will be used. Algorithm: echo -n \"yourpassword\" | sha1sum | tr -d '-' | xxd -r -p | sha1sum | tr -d '-'",
      }),
    ),
  },
  { ref: 'ServicePasswordPatchRequest' },
)

export type ServicePasswordPatchRequest = Static<typeof ServicePasswordPatchRequestSchema>

export const ServicPrivateEndpointePostRequestSchema = Type.Object(
  {
    id: Type.String({ description: 'Private endpoint identifier' }),
    description: Type.Optional(Type.String({ description: 'Description of private endpoint' })),
  },
  { ref: 'ServicPrivateEndpointePostRequest' },
)

export type ServicPrivateEndpointePostRequest = Static<
  typeof ServicPrivateEndpointePostRequestSchema
>

export const ServiceClickhouseSettingsPatchRequestSchema = Type.Object(
  { settings: ServiceClickhouseSettingsMapSchema },
  { ref: 'ServiceClickhouseSettingsPatchRequest' },
)

export type ServiceClickhouseSettingsPatchRequest = Static<
  typeof ServiceClickhouseSettingsPatchRequestSchema
>

export const BackupConfigurationPatchRequestSchema = Type.Object(
  {
    backupPeriodInHours: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The interval in hours between each backup.' }),
        Type.Null(),
      ]),
    ),
    backupRetentionPeriodInHours: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
        }),
        Type.Null(),
      ]),
    ),
    backupStartTime: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'BackupConfigurationPatchRequest' },
)

export type BackupConfigurationPatchRequest = Static<typeof BackupConfigurationPatchRequestSchema>

export const SnapshotConfigurationPatchRequestSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether scheduled snapshots are enabled for the service.' }),
    ),
    gap: Type.Optional(
      Type.Number({
        description:
          'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
      }),
    ),
    timeFrame: Type.Optional(
      Type.Number({
        description:
          'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
      }),
    ),
  },
  { ref: 'SnapshotConfigurationPatchRequest' },
)

export type SnapshotConfigurationPatchRequest = Static<
  typeof SnapshotConfigurationPatchRequestSchema
>

export const ApiKeyPostResponseSchema = Type.Object(
  {
    key: Type.Optional(ApiKeySchema),
    keyId: Type.Optional(
      Type.String({
        description: "Generated key ID. Provided only if there was no 'hashData' in the request.",
      }),
    ),
    keySecret: Type.Optional(
      Type.String({
        description:
          "Generated key secret. Provided only if there was no 'hashData' in the request.",
      }),
    ),
  },
  { ref: 'ApiKeyPostResponse' },
)

export type ApiKeyPostResponse = Static<typeof ApiKeyPostResponseSchema>

export const ApiKeyPostRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the key.' }),
    expireAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          "Initial state of the key: 'enabled', 'disabled'. If not provided the new key will be 'enabled'.",
      }),
    ),
    hashData: Type.Optional(ApiKeyHashDataSchema),
    roles: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('admin'),
          Type.Literal('developer'),
          Type.Literal('query_endpoints'),
        ]),
        {
          description:
            'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key. Contains at least 1 element.',
          deprecated: true,
        },
      ),
    ),
    assignedRoleIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Array of role UUIDs to assign to the API key',
      }),
    ),
    ipAccessList: Type.Optional(
      Type.Array(IpAccessListEntrySchema, {
        description: 'List of IP addresses allowed to access the API using this key',
      }),
    ),
  },
  { ref: 'ApiKeyPostRequest' },
)

export type ApiKeyPostRequest = Static<typeof ApiKeyPostRequestSchema>

export const ApiKeyPatchRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the key' })),
    roles: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('admin'),
          Type.Literal('developer'),
          Type.Literal('query_endpoints'),
        ]),
        {
          description:
            'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key.',
          deprecated: true,
        },
      ),
    ),
    assignedRoleIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Array of role UUIDs to assign to the API key',
      }),
    ),
    expireAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Timestamp the key expires. If `null` or is empty the key never expires. ISO-8601.',
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: "State of the key: 'enabled', 'disabled'.",
      }),
    ),
    ipAccessList: Type.Optional(
      Type.Array(IpAccessListEntrySchema, {
        description: 'List of IP addresses allowed to access the API using this key',
      }),
    ),
  },
  { ref: 'ApiKeyPatchRequest' },
)

export type ApiKeyPatchRequest = Static<typeof ApiKeyPatchRequestSchema>

export const MemberPatchRequestSchema = Type.Object(
  {
    role: Type.Optional(
      Type.Union([Type.Literal('admin'), Type.Literal('developer')], {
        description:
          'DEPRECATED. Use `assignedRoleIds` instead. Role of the member in the organization.',
        deprecated: true,
      }),
    ),
    assignedRoleIds: Type.Optional(
      Type.Array(Type.String(), { description: 'List of role IDs to assign to the member' }),
    ),
  },
  { ref: 'MemberPatchRequest' },
)

export type MemberPatchRequest = Static<typeof MemberPatchRequestSchema>

export const InvitationPostRequestSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description:
        'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
    }),
    role: Type.Optional(
      Type.Union([Type.Literal('admin'), Type.Literal('developer')], {
        description:
          'DEPRECATED. Use `assignedRoleIds` instead. Role to assign to the invited user in the organization.',
        deprecated: true,
      }),
    ),
    assignedRoleIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of role IDs to assign to the invited user when they accept the invitation',
      }),
    ),
  },
  { ref: 'InvitationPostRequest' },
)

export type InvitationPostRequest = Static<typeof InvitationPostRequestSchema>

export const MemberNotificationSettingsPatchRequestSchema = Type.Object(
  {
    rules: Type.Array(NotificationSettingRuleSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'Rules to apply. Every rule is applied, in the order given.',
    }),
  },
  { ref: 'MemberNotificationSettingsPatchRequest' },
)

export type MemberNotificationSettingsPatchRequest = Static<
  typeof MemberNotificationSettingsPatchRequestSchema
>

export const ClickPipePostRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the ClickPipe.' }),
    source: ClickPipePostSourceSchema,
    destination: ClickPipeMutateDestinationSchema,
    fieldMappings: Type.Optional(
      Type.Array(ClickPipeFieldMappingSchema, {
        description:
          'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
      }),
    ),
    scaling: Type.Optional(ClickPipeScalingSchema),
    settings: Type.Optional(ClickPipeSettingsPutRequestSchema),
    startPaused: Type.Optional(
      Type.Boolean({
        description:
          'Create the ClickPipe in the Stopped state instead of starting ingestion immediately. Start it later with the state endpoint. Not supported for database ClickPipes.',
      }),
    ),
  },
  { ref: 'ClickPipePostRequest' },
)

export type ClickPipePostRequest = Static<typeof ClickPipePostRequestSchema>

export const ClickPipeSchemaDiscoveryRequestSchema = Type.Object(
  { source: ClickPipeSchemaDiscoverySourceSchema },
  { ref: 'ClickPipeSchemaDiscoveryRequest' },
)

export type ClickPipeSchemaDiscoveryRequest = Static<typeof ClickPipeSchemaDiscoveryRequestSchema>

export const ClickPipePatchRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the ClickPipe.' })),
    source: Type.Optional(ClickPipePatchSourceSchema),
    destination: Type.Optional(ClickPipePatchDestinationSchema),
    fieldMappings: Type.Optional(
      Type.Array(ClickPipeFieldMappingSchema, {
        description:
          'Field mappings of the ClickPipe. This will not update the table schema, only the ClickPipe configuration.',
      }),
    ),
    settings: Type.Optional(ClickPipeSettingsPutRequestSchema),
  },
  { ref: 'ClickPipePatchRequest' },
)

export type ClickPipePatchRequest = Static<typeof ClickPipePatchRequestSchema>

export const ClickPipeScalingPatchRequestSchema = Type.Object(
  {
    replicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 40,
        description: 'Number of replicas to scale to. Use to scale Kafka pipes.',
      }),
    ),
    concurrency: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 34,
        description: 'Number of concurrency to scale to. Use to scale S3 pipes.',
        deprecated: true,
      }),
    ),
    replicaCpuMillicores: Type.Optional(
      Type.Integer({
        minimum: 125,
        maximum: 2000,
        description: 'CPU in millicores for each replica. Use to scale streaming pipes.',
      }),
    ),
    replicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 0.5,
        maximum: 8,
        description: 'Memory in GB for each replica. Use to scale streaming pipes.',
      }),
    ),
  },
  { ref: 'ClickPipeScalingPatchRequest' },
)

export type ClickPipeScalingPatchRequest = Static<typeof ClickPipeScalingPatchRequestSchema>

export const ClickPipeStatePatchRequestSchema = Type.Object(
  {
    command: Type.Union([Type.Literal('start'), Type.Literal('stop'), Type.Literal('resync')], {
      description: "Command to change the state: 'start', 'stop', 'resync'.",
    }),
  },
  { ref: 'ClickPipeStatePatchRequest' },
)

export type ClickPipeStatePatchRequest = Static<typeof ClickPipeStatePatchRequestSchema>

export const ClickPipesCdcScalingPatchRequestSchema = Type.Object(
  {
    replicaCpuMillicores: Type.Optional(
      Type.Integer({
        minimum: 1000,
        maximum: 32000,
        multipleOf: 1000,
        description: 'CPU in millicores for DB ClickPipes.',
        examples: [2000],
      }),
    ),
    replicaMemoryGb: Type.Optional(
      Type.Number({
        minimum: 4,
        maximum: 128,
        multipleOf: 4,
        description: 'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
        examples: [8],
      }),
    ),
  },
  { ref: 'ClickPipesCdcScalingPatchRequest' },
)

export type ClickPipesCdcScalingPatchRequest = Static<typeof ClickPipesCdcScalingPatchRequestSchema>

export const ByocInfrastructurePostRequestSchema = Type.Object(
  {
    regionId: Type.Union(
      [
        Type.Literal('ap-northeast-1'),
        Type.Literal('ap-northeast-2'),
        Type.Literal('ap-south-1'),
        Type.Literal('ap-southeast-1'),
        Type.Literal('ap-southeast-2'),
        Type.Literal('ca-central-1'),
        Type.Literal('eu-central-1'),
        Type.Literal('eu-west-1'),
        Type.Literal('eu-west-2'),
        Type.Literal('il-central-1'),
        Type.Literal('us-east-1'),
        Type.Literal('us-east-2'),
        Type.Literal('us-west-2'),
        Type.Literal('us-east1'),
        Type.Literal('us-central1'),
        Type.Literal('europe-west2'),
        Type.Literal('europe-west4'),
        Type.Literal('asia-southeast1'),
        Type.Literal('asia-northeast1'),
        Type.Literal('eastus'),
        Type.Literal('eastus2'),
        Type.Literal('westus3'),
        Type.Literal('germanywestcentral'),
        Type.Literal('centralus'),
      ],
      { description: 'Region in which the BYOC infrastructure will be located' },
    ),
    accountId: Type.String({
      description:
        'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
      examples: ['123456789012'],
    }),
    availabilityZoneSuffixes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('a'),
          Type.Literal('b'),
          Type.Literal('c'),
          Type.Literal('d'),
          Type.Literal('e'),
          Type.Literal('f'),
        ]),
        { description: 'List of availability zone suffixes' },
      ),
    ),
    vpcCidrRange: Type.Optional(
      Type.String({
        description:
          'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
        examples: ['10.0.0.0/16'],
      }),
    ),
    externalId: Type.Optional(
      Type.String({
        description:
          'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
        examples: ['ch-0a1b2c3d4e5f6789'],
      }),
    ),
    tenantId: Type.Optional(
      Type.String({
        description: 'Azure only (required for Azure regions): Entra tenant ID of the subscription',
      }),
    ),
    servicePrincipalClientId: Type.Optional(
      Type.String({
        description:
          'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
      }),
    ),
    vpcId: Type.Optional(
      Type.String({
        description:
          'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
        examples: ['vpc-0abc1234def567890'],
      }),
    ),
    privateSubnetIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
      }),
    ),
    publicSubnetIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'AWS BYO-VPC only: public subnet IDs (at most 6 entries)',
      }),
    ),
    gcpPodCidrRangeNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
      }),
    ),
    gcpSharedVpcHostProjectId: Type.Optional(
      Type.String({
        description:
          'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
      }),
    ),
    tags: Type.Optional(ByocInfrastructureTagsSchema),
    accessModel: Type.Optional(
      Type.String({
        description:
          'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
      }),
    ),
    restrictedFacts: Type.Optional(ByocRestrictedFactsSchema),
    displayName: Type.Optional(
      Type.String({ description: 'Human readable name for infrastructure' }),
    ),
  },
  { ref: 'ByocInfrastructurePostRequest' },
)

export type ByocInfrastructurePostRequest = Static<typeof ByocInfrastructurePostRequestSchema>

export const ByocInfrastructureValidatePostRequestSchema = Type.Object(
  {
    regionId: Type.Union(
      [
        Type.Literal('ap-northeast-1'),
        Type.Literal('ap-northeast-2'),
        Type.Literal('ap-south-1'),
        Type.Literal('ap-southeast-1'),
        Type.Literal('ap-southeast-2'),
        Type.Literal('ca-central-1'),
        Type.Literal('eu-central-1'),
        Type.Literal('eu-west-1'),
        Type.Literal('eu-west-2'),
        Type.Literal('il-central-1'),
        Type.Literal('us-east-1'),
        Type.Literal('us-east-2'),
        Type.Literal('us-west-2'),
        Type.Literal('us-east1'),
        Type.Literal('us-central1'),
        Type.Literal('europe-west2'),
        Type.Literal('europe-west4'),
        Type.Literal('asia-southeast1'),
        Type.Literal('asia-northeast1'),
        Type.Literal('eastus'),
        Type.Literal('eastus2'),
        Type.Literal('westus3'),
        Type.Literal('germanywestcentral'),
        Type.Literal('centralus'),
      ],
      { description: 'Region in which the BYOC infrastructure will be located' },
    ),
    accountId: Type.String({
      description:
        'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
      examples: ['123456789012'],
    }),
    availabilityZoneSuffixes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('a'),
          Type.Literal('b'),
          Type.Literal('c'),
          Type.Literal('d'),
          Type.Literal('e'),
          Type.Literal('f'),
        ]),
        { description: 'List of availability zone suffixes' },
      ),
    ),
    vpcCidrRange: Type.Optional(
      Type.String({
        description:
          'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
        examples: ['10.0.0.0/16'],
      }),
    ),
    externalId: Type.Optional(
      Type.String({
        description:
          'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
        examples: ['ch-0a1b2c3d4e5f6789'],
      }),
    ),
    tenantId: Type.Optional(
      Type.String({
        description: 'Azure only (required for Azure regions): Entra tenant ID of the subscription',
      }),
    ),
    servicePrincipalClientId: Type.Optional(
      Type.String({
        description:
          'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
      }),
    ),
    vpcId: Type.Optional(
      Type.String({
        description:
          'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
        examples: ['vpc-0abc1234def567890'],
      }),
    ),
    privateSubnetIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
      }),
    ),
    publicSubnetIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'AWS BYO-VPC only: public subnet IDs (at most 6 entries)',
      }),
    ),
    gcpPodCidrRangeNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
      }),
    ),
    gcpSharedVpcHostProjectId: Type.Optional(
      Type.String({
        description:
          'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
      }),
    ),
    tags: Type.Optional(ByocInfrastructureTagsSchema),
    accessModel: Type.Optional(
      Type.String({
        description:
          'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
      }),
    ),
    restrictedFacts: Type.Optional(ByocRestrictedFactsSchema),
  },
  { ref: 'ByocInfrastructureValidatePostRequest' },
)

export type ByocInfrastructureValidatePostRequest = Static<
  typeof ByocInfrastructureValidatePostRequestSchema
>

export const ByocInfrastructureEnrollmentTokenPostRequestSchema = Type.Object(
  {
    ttlSeconds: Type.Optional(
      Type.Integer({
        minimum: 3600,
        maximum: 86400,
        description:
          'Lifetime of the token in seconds: whole minutes between 3600 and 86400. Omitted: four hours',
      }),
    ),
  },
  { ref: 'ByocInfrastructureEnrollmentTokenPostRequest' },
)

export type ByocInfrastructureEnrollmentTokenPostRequest = Static<
  typeof ByocInfrastructureEnrollmentTokenPostRequestSchema
>

export const ByocInfrastructurePatchRequestSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Human readable name for infrastructure object' }),
    ),
    enablePrivateLink: Type.Optional(
      Type.Boolean({
        description:
          'Enable or disable private link connectivity on the infrastructure. Disabling is rejected while any service in the organization has active private endpoints',
      }),
    ),
    gcpPscSubnetId: Type.Optional(
      Type.String({
        description:
          'GCP BYO-VPC only: customer-provided Private Service Connect NAT subnet name required to enable private link. Only accepted together with `enablePrivateLink: true`',
      }),
    ),
    enablePrivateLoadBalancer: Type.Optional(
      Type.Boolean({
        description: 'Enable or disable the private (internal) load balancer of the infrastructure',
      }),
    ),
    enablePublicLoadBalancer: Type.Optional(
      Type.Boolean({
        description:
          'Enable or disable the public (internet-facing) load balancer of the infrastructure',
      }),
    ),
    tags: Type.Optional(ByocInfrastructureTagsSchema),
  },
  { ref: 'ByocInfrastructurePatchRequest' },
)

export type ByocInfrastructurePatchRequest = Static<typeof ByocInfrastructurePatchRequestSchema>

export const PublicQueryApiEndpointRequestSchema = Type.Object(
  {
    name: Type.String({
      pattern: '\\S',
      minLength: 1,
      description: 'Name of the Query API endpoint.',
    }),
    sql: Type.String({
      pattern: '\\S',
      maxLength: 4194304,
      description: 'SQL executed by the endpoint.',
    }),
    database: Type.String({
      pattern: '\\S',
      description: 'Database used by the Query API endpoint.',
    }),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description: 'Default query parameters.',
        default: {},
      }),
    ),
    apiKeyIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      }),
      { minItems: 1, description: 'API key IDs allowed to call the endpoint.' },
    ),
    roles: Type.Array(Type.String({ minLength: 1 }), {
      minItems: 1,
      description: 'Database roles used by the endpoint.',
    }),
    allowedOrigins: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Origins allowed by the endpoint CORS policy.',
        default: [],
      }),
    ),
  },
  { ref: 'PublicQueryApiEndpointRequest' },
)

export type PublicQueryApiEndpointRequest = Static<typeof PublicQueryApiEndpointRequestSchema>

export const PublicSavedQueryRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: 'Name of the saved query.' }),
    sql: Type.String({ maxLength: 4194304, description: 'Saved SQL query.' }),
    database: Type.String({ description: 'Database used by the saved query.' }),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description: 'Default query parameters.',
        default: {},
      }),
    ),
  },
  { ref: 'PublicSavedQueryRequest' },
)

export type PublicSavedQueryRequest = Static<typeof PublicSavedQueryRequestSchema>

export const UdfArgumentSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[A-Za-z][A-Za-z0-9_]*$',
      description: 'Name of the argument. Required for Native and JSONEachRow formats.',
    }),
    type: Type.String({ description: 'ClickHouse data type of the argument.' }),
  },
  { ref: 'UdfArgument' },
)

export type UdfArgument = Static<typeof UdfArgumentSchema>

export const UdfCreateRequestSchema = Type.Union(
  [
    Type.Object({
      uploadId: Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Identifier of the uploaded source archive.',
      }),
      runtime: Type.Union([Type.Literal('python3.11'), Type.Literal('native')]),
      arguments: Type.Array(UdfArgumentSchema),
      returnType: Type.String(),
      returnName: Type.Optional(
        Type.Union([Type.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$' }), Type.Null()], {
          default: null,
        }),
      ),
      commandReadTimeout: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 10000 })),
      commandWriteTimeout: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 10000 })),
      memoryLimitMib: Type.Optional(
        Type.Union([Type.Integer({ minimum: 1, maximum: 1048576 }), Type.Null()], {
          default: null,
        }),
      ),
      sendChunkHeader: Type.Optional(Type.Boolean({ default: false })),
      deterministic: Type.Optional(
        Type.Boolean({
          description:
            'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
          default: false,
        }),
      ),
      format: Type.Optional(Type.String({ default: 'TabSeparated' })),
      sandboxType: Type.Optional(
        Type.Union([Type.Literal('basic'), Type.Literal('netenable')], { default: 'basic' }),
      ),
      type: Type.Literal('executable'),
      poolSize: Type.Optional(
        Type.Union([Type.Null()], {
          description: 'Always null — an executable UDF has no command pool.',
          default: null,
        }),
      ),
      maxCommandExecutionTime: Type.Optional(
        Type.Union([Type.Integer({ exclusiveMinimum: 0 }), Type.Null()], { default: 10 }),
      ),
      functionName: Type.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', maxLength: 64 }),
    }),
    Type.Object({
      uploadId: Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Identifier of the uploaded source archive.',
      }),
      runtime: Type.Union([Type.Literal('python3.11'), Type.Literal('native')]),
      arguments: Type.Array(UdfArgumentSchema),
      returnType: Type.String(),
      returnName: Type.Optional(
        Type.Union([Type.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$' }), Type.Null()], {
          default: null,
        }),
      ),
      commandReadTimeout: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 10000 })),
      commandWriteTimeout: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 10000 })),
      memoryLimitMib: Type.Optional(
        Type.Union([Type.Integer({ minimum: 1, maximum: 1048576 }), Type.Null()], {
          default: null,
        }),
      ),
      sendChunkHeader: Type.Optional(Type.Boolean({ default: false })),
      deterministic: Type.Optional(
        Type.Boolean({
          description:
            'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
          default: false,
        }),
      ),
      format: Type.Optional(Type.String({ default: 'TabSeparated' })),
      sandboxType: Type.Optional(
        Type.Union([Type.Literal('basic'), Type.Literal('netenable')], { default: 'basic' }),
      ),
      type: Type.Literal('executable_pool'),
      poolSize: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 3 })),
      maxCommandExecutionTime: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 10 })),
      functionName: Type.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', maxLength: 64 }),
    }),
  ],
  { ref: 'UdfCreateRequest' },
)

export type UdfCreateRequest = Static<typeof UdfCreateRequestSchema>

export const UdfVersionCreateRequestSchema = Type.Union(
  [
    Type.Object({
      uploadId: Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Identifier of the uploaded source archive.',
      }),
      runtime: Type.Union([Type.Literal('python3.11'), Type.Literal('native')]),
      arguments: Type.Array(UdfArgumentSchema),
      returnType: Type.String(),
      returnName: Type.Optional(
        Type.Union([Type.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$' }), Type.Null()], {
          default: null,
        }),
      ),
      commandReadTimeout: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 10000 })),
      commandWriteTimeout: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 10000 })),
      memoryLimitMib: Type.Optional(
        Type.Union([Type.Integer({ minimum: 1, maximum: 1048576 }), Type.Null()], {
          default: null,
        }),
      ),
      sendChunkHeader: Type.Optional(Type.Boolean({ default: false })),
      deterministic: Type.Optional(
        Type.Boolean({
          description:
            'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
          default: false,
        }),
      ),
      format: Type.Optional(Type.String({ default: 'TabSeparated' })),
      sandboxType: Type.Optional(
        Type.Union([Type.Literal('basic'), Type.Literal('netenable')], { default: 'basic' }),
      ),
      type: Type.Literal('executable'),
      poolSize: Type.Optional(
        Type.Union([Type.Null()], {
          description: 'Always null — an executable UDF has no command pool.',
          default: null,
        }),
      ),
      maxCommandExecutionTime: Type.Optional(
        Type.Union([Type.Integer({ exclusiveMinimum: 0 }), Type.Null()], { default: 10 }),
      ),
    }),
    Type.Object({
      uploadId: Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Identifier of the uploaded source archive.',
      }),
      runtime: Type.Union([Type.Literal('python3.11'), Type.Literal('native')]),
      arguments: Type.Array(UdfArgumentSchema),
      returnType: Type.String(),
      returnName: Type.Optional(
        Type.Union([Type.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$' }), Type.Null()], {
          default: null,
        }),
      ),
      commandReadTimeout: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 10000 })),
      commandWriteTimeout: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 10000 })),
      memoryLimitMib: Type.Optional(
        Type.Union([Type.Integer({ minimum: 1, maximum: 1048576 }), Type.Null()], {
          default: null,
        }),
      ),
      sendChunkHeader: Type.Optional(Type.Boolean({ default: false })),
      deterministic: Type.Optional(
        Type.Boolean({
          description:
            'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
          default: false,
        }),
      ),
      format: Type.Optional(Type.String({ default: 'TabSeparated' })),
      sandboxType: Type.Optional(
        Type.Union([Type.Literal('basic'), Type.Literal('netenable')], { default: 'basic' }),
      ),
      type: Type.Literal('executable_pool'),
      poolSize: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 3 })),
      maxCommandExecutionTime: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 10 })),
    }),
  ],
  { ref: 'UdfVersionCreateRequest' },
)

export type UdfVersionCreateRequest = Static<typeof UdfVersionCreateRequestSchema>

export const PublicQueryApiEndpointListItemSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Unique ID of the Query API endpoint.',
    }),
    name: Type.String({ description: 'Name of the Query API endpoint.' }),
    database: Type.String({ description: 'Database used by the Query API endpoint.' }),
    apiKeyIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      }),
      { description: 'API key IDs allowed to call the endpoint.' },
    ),
    roles: Type.Array(Type.String(), { description: 'Database roles used by the endpoint.' }),
    allowedOrigins: Type.Array(Type.String(), {
      description: 'Origins allowed by the endpoint CORS policy.',
    }),
    url: Type.String({
      format: 'uri',
      description: 'Public URL used to execute the endpoint.',
      examples: ['https://queries.clickhouse.cloud/run/00000000-0000-0000-0000-000000000000'],
    }),
    ownerType: Type.Union([Type.Literal('user'), Type.Literal('queryApiEndpoint')], {
      description:
        'Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API.',
    }),
  },
  { ref: 'PublicQueryApiEndpointListItem', additionalProperties: false },
)

export type PublicQueryApiEndpointListItem = Static<typeof PublicQueryApiEndpointListItemSchema>

export const PublicQueryApiEndpointSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Unique ID of the Query API endpoint.',
    }),
    name: Type.String({ description: 'Name of the Query API endpoint.' }),
    sql: Type.String({ maxLength: 4194304, description: 'SQL executed by the endpoint.' }),
    database: Type.String({ description: 'Database used by the Query API endpoint.' }),
    parameters: Type.Record(Type.String(), Type.String(), {
      propertyNames: Type.String(),
      description: 'Query parameters.',
    }),
    apiKeyIds: Type.Array(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      }),
      { description: 'API key IDs allowed to call the endpoint.' },
    ),
    roles: Type.Array(Type.String(), { description: 'Database roles used by the endpoint.' }),
    allowedOrigins: Type.Array(Type.String(), {
      description: 'Origins allowed by the endpoint CORS policy.',
    }),
    url: Type.String({
      format: 'uri',
      description: 'Public URL used to execute the endpoint.',
      examples: ['https://queries.clickhouse.cloud/run/00000000-0000-0000-0000-000000000000'],
    }),
    ownerType: Type.Union([Type.Literal('user'), Type.Literal('queryApiEndpoint')], {
      description:
        'Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API.',
    }),
  },
  { ref: 'PublicQueryApiEndpoint', additionalProperties: false },
)

export type PublicQueryApiEndpoint = Static<typeof PublicQueryApiEndpointSchema>

export const PublicSavedQueryListItemSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Unique ID of the saved query.',
    }),
    name: Type.String({ description: 'Name of the saved query.' }),
    database: Type.String({ description: 'Database used by the saved query.' }),
  },
  { ref: 'PublicSavedQueryListItem', additionalProperties: false },
)

export type PublicSavedQueryListItem = Static<typeof PublicSavedQueryListItemSchema>

export const PublicSavedQuerySchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Unique ID of the saved query.',
    }),
    name: Type.String({ description: 'Name of the saved query.' }),
    sql: Type.String({ maxLength: 4194304, description: 'Saved SQL query.' }),
    database: Type.String({ description: 'Database used by the saved query.' }),
    parameters: Type.Record(Type.String(), Type.String(), {
      propertyNames: Type.String(),
      description: 'Query parameters.',
    }),
  },
  { ref: 'PublicSavedQuery', additionalProperties: false },
)

export type PublicSavedQuery = Static<typeof PublicSavedQuerySchema>

export const UdfUploadSessionSchema = Type.Object(
  {
    uploadId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'Identifier of the uploaded source archive.',
    }),
    uploadUrl: Type.String({
      format: 'uri',
      description: 'Presigned URL for uploading the source archive.',
    }),
    expiresAt: Type.String({ format: 'date-time', description: 'Presigned-URL expiry timestamp.' }),
  },
  { ref: 'UdfUploadSession', additionalProperties: false },
)

export type UdfUploadSession = Static<typeof UdfUploadSessionSchema>

export const UdfArgumentOutputSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[A-Za-z][A-Za-z0-9_]*$',
      description: 'Name of the argument. Required for Native and JSONEachRow formats.',
    }),
    type: Type.String({ description: 'ClickHouse data type of the argument.' }),
  },
  { ref: 'UdfArgumentOutput', additionalProperties: false },
)

export type UdfArgumentOutput = Static<typeof UdfArgumentOutputSchema>

export const UdfSchema = Type.Object(
  {
    functionName: Type.String({ description: 'Name of the UDF. Unique within the organization.' }),
    version: Type.Integer({
      exclusiveMinimum: 0,
      description: 'Version number of the UDF.',
      examples: [1],
    }),
    status: Type.Union([Type.Literal('building'), Type.Literal('error'), Type.Literal('ready')], {
      description: 'Build state of this UDF version.',
    }),
    runtime: Type.Union([Type.Literal('python3.11'), Type.Literal('native')], {
      description: 'Runtime used to execute the UDF command.',
    }),
    type: Type.Union([Type.Literal('executable'), Type.Literal('executable_pool')], {
      description: 'Executable UDF type.',
    }),
    arguments: Type.Array(UdfArgumentOutputSchema, {
      description: 'Arguments passed to the UDF command.',
    }),
    returnType: Type.String({ description: 'ClickHouse data type of the returned value.' }),
    returnName: Type.Union([Type.String(), Type.Null()], {
      description: 'Name of the returned value, or null when unnamed.',
    }),
    poolSize: Type.Union([Type.Integer({ exclusiveMinimum: 0 }), Type.Null()], {
      description: 'Command pool size for executable_pool UDFs.',
    }),
    commandReadTimeout: Type.Integer({
      exclusiveMinimum: 0,
      description: 'Command stdout read timeout in milliseconds.',
    }),
    commandWriteTimeout: Type.Integer({
      exclusiveMinimum: 0,
      description: 'Command stdin write timeout in milliseconds.',
    }),
    maxCommandExecutionTime: Type.Union([Type.Integer({ exclusiveMinimum: 0 }), Type.Null()], {
      description: 'Maximum command execution time in seconds for executable_pool UDFs.',
    }),
    memoryLimitMib: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 1048576 }), Type.Null()], {
        description:
          'Maximum memory, in MiB, available to each UDF sandbox process. Null uses the sandbox default.',
        default: null,
      }),
    ),
    sendChunkHeader: Type.Boolean({
      description: 'Whether ClickHouse sends a row-count chunk header.',
    }),
    deterministic: Type.Boolean({
      description: 'Whether ClickHouse may reuse cached query results for this UDF.',
    }),
    format: Type.String({ description: 'Input and output format used by the UDF command.' }),
    sandboxType: Type.Union([Type.Literal('basic'), Type.Literal('netenable')], {
      description: 'Sandbox isolation level.',
    }),
    sandboxVersion: Type.Union([Type.Literal('v1'), Type.Literal('v2'), Type.Literal('v3')], {
      description: 'Sandbox runtime version.',
    }),
    error: Type.Union([Type.String(), Type.Null()], {
      description: 'Build error, or null when no build error is present.',
    }),
    createdAt: Type.String({ format: 'date-time', description: 'Creation timestamp.' }),
    updatedAt: Type.String({ format: 'date-time', description: 'Last-update timestamp.' }),
  },
  { ref: 'Udf', additionalProperties: false },
)

export type Udf = Static<typeof UdfSchema>

export const UdfAttachmentSchema = Type.Object(
  {
    functionName: Type.String({ description: 'Name of the UDF.' }),
    serviceId: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the attached service.',
    }),
    status: Type.Union(
      [
        Type.Literal('deployed'),
        Type.Literal('deprovisioning'),
        Type.Literal('error'),
        Type.Literal('provisioning'),
        Type.Literal('standby'),
      ],
      { description: 'Current attachment lifecycle state.' },
    ),
    version: Type.Integer({
      exclusiveMinimum: 0,
      description: 'Attached UDF version.',
      examples: [1],
    }),
  },
  { ref: 'UdfAttachment', additionalProperties: false },
)

export type UdfAttachment = Static<typeof UdfAttachmentSchema>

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
