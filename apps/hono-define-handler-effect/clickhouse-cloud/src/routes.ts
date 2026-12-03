import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ResourceTagsV1Schema = Schema.Struct({
  key: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'Tag key. Must be alphanumeric with dashes, underscores and dots.' }),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._-]+$/),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'Tag value. Must be alphanumeric with dashes, underscores and dots.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ key: 'Environment', value: 'staging' }] })

export type ResourceTagsV1 = Schema.Schema.Type<typeof ResourceTagsV1Schema>

export const ScalingScheduleEntrySchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for this schedule entry.',
  }),
  name: Schema.String.annotate({ description: 'Human-readable label for this schedule entry.' }),
  weekdays: Schema.Array(Schema.Number.check(Schema.isInt()))
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Days of the week this entry applies to. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
    }),
  startHourUtc: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(23),
  ).annotate({ description: 'UTC hour (0–23) when this entry becomes active (inclusive).' }),
  endHourUtc: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(24),
  ).annotate({
    description:
      'UTC hour (1–24) when this entry deactivates (exclusive). Must differ from startHourUtc. Set to 24 to end at midnight. Values less than startHourUtc create an overnight window spanning midnight.',
  }),
  autoscalingMode: Schema.Literals(['vertical', 'horizontal']).annotate({
    description:
      'Autoscaling mode for this entry. "vertical" runs a fixed replica count while memory scales; "horizontal" scales the replica count at a fixed per-replica memory. Defaults to "vertical" for entries persisted before the mode was exposed.',
  }),
  minReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Minimum memory per replica (Gb) during this window. A range in vertical; in horizontal it equals maxReplicaMemoryGb (memory is fixed while the replica count scales).',
    }),
  ),
  maxReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Maximum memory per replica (Gb) during this window. A range in vertical; in horizontal it equals minReplicaMemoryGb (memory is fixed while the replica count scales).',
    }),
  ),
  minReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minimum number of replicas during this window. For a horizontal entry the replica count scales between minReplicas and maxReplicas; for a vertical entry minReplicas and maxReplicas are equal and report the fixed replica count (both omitted when the entry stored no count).',
    }),
  ),
  maxReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of replicas during this window. For a horizontal entry the replica count scales between minReplicas and maxReplicas; for a vertical entry minReplicas and maxReplicas are equal and report the fixed replica count (both omitted when the entry stored no count).',
    }),
  ),
  idleScaling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether idle scaling is enabled during this window. Never true on a Gen 2 (v2-default) service.',
    }),
  ),
  idleTimeoutMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Idle timeout in minutes during this window.',
    }),
  ),
  isActiveNow: Schema.Boolean.annotate({
    description:
      'Whether this entry is currently active. Scheduled times are indicative — actions are applied on a best-effort basis and may be delayed by a few minutes.',
  }),
})

export type ScalingScheduleEntry = Schema.Schema.Type<typeof ScalingScheduleEntrySchema>

export const ScalingScheduleBaseConfigSchema = Schema.Struct({
  autoscalingMode: Schema.optionalKey(
    Schema.Literals(['vertical', 'horizontal']).annotate({
      description:
        'Autoscaling mode applied when no schedule entry is active. "vertical" runs a fixed replica count while memory scales; "horizontal" scales the replica count at a fixed per-replica memory.',
    }),
  ),
  minReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Minimum memory per replica (Gb) when no schedule entry is active. Absent for services that do not autoscale memory.',
    }),
  ),
  maxReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Maximum memory per replica (Gb) when no schedule entry is active. Absent for services that do not autoscale memory.',
    }),
  ),
  minReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Minimum number of replicas when no schedule entry is active.',
    }),
  ),
  maxReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of replicas when no schedule entry is active.',
    }),
  ),
  idleScaling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether idle scaling is enabled when no schedule entry is active.',
    }),
  ),
  idleTimeoutMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Idle timeout in minutes when no schedule entry is active.',
    }),
  ),
})

export type ScalingScheduleBaseConfig = Schema.Schema.Type<typeof ScalingScheduleBaseConfigSchema>

export const ScalingScheduleSchema = Schema.Struct({
  entries: Schema.Array(ScalingScheduleEntrySchema).annotate({
    description: 'List of schedule entries.',
  }),
  baseConfig: ScalingScheduleBaseConfigSchema,
  activeEntryId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'ID of the currently-active schedule entry. Absent when no entry is active and the base config is in effect.',
    }),
  ),
})

export type ScalingSchedule = Schema.Schema.Type<typeof ScalingScheduleSchema>

export const ScalingScheduleEntryRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Human-readable label for this schedule entry.',
    jsonSchemaExamples: ['Business hours'],
  }),
  weekdays: Schema.Array(Schema.Number.check(Schema.isInt()))
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Days of the week this entry applies to. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
      jsonSchemaExamples: [[1, 2, 3, 4, 5]],
    }),
  startHourUtc: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(23),
  ).annotate({
    description: 'UTC hour (0–23) when this entry becomes active (inclusive).',
    jsonSchemaExamples: [9],
  }),
  endHourUtc: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(24),
  ).annotate({
    description:
      'UTC hour (1–24) when this entry deactivates (exclusive). Must differ from startHourUtc. Set to 24 to end at midnight. Values less than startHourUtc create an overnight window spanning midnight.',
    jsonSchemaExamples: [17],
  }),
  autoscalingMode: Schema.optionalKey(
    Schema.Literals(['vertical', 'horizontal']).annotate({
      description:
        'Autoscaling mode for this entry. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
      jsonSchemaExamples: ['vertical'],
    }),
  ),
  minReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(356),
      Schema.isMultipleOf(4),
    ).annotate({
      description:
        'Minimum memory per replica (Gb). Optional for vertical entries — provide both bounds for a memory range, or omit both to inherit memory from the base scaling config. Required for horizontal (both bounds, equal to maxReplicaMemoryGb — memory is fixed while the replica count scales). The upper bound is tier-dependent (lower for non-paid organizations) and enforced when the entry is applied.',
      jsonSchemaExamples: [16],
    }),
  ),
  maxReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(356),
      Schema.isMultipleOf(4),
    ).annotate({
      description:
        'Maximum memory per replica (Gb). Optional for vertical entries — provide both bounds for a memory range, or omit both to inherit memory from the base scaling config. Required for horizontal (both bounds, equal to minReplicaMemoryGb — memory is fixed while the replica count scales). The upper bound is tier-dependent (lower for non-paid organizations) and enforced when the entry is applied.',
      jsonSchemaExamples: [16],
    }),
  ),
  numReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Fixed replica count for a vertical entry (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
      jsonSchemaExamples: [3],
    }),
  ),
  minReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in a horizontal entry (autoscalingMode "horizontal"); when autoscalingMode is omitted or "vertical", an equal band (minReplicas === maxReplicas) is instead an accepted vertical fixed count and needs no horizontal entitlement. Must be provided together with maxReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
      jsonSchemaExamples: [2],
    }),
  ),
  maxReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in a horizontal entry (autoscalingMode "horizontal"); when autoscalingMode is omitted or "vertical", an equal band (minReplicas === maxReplicas) is instead an accepted vertical fixed count and needs no horizontal entitlement. Must be provided together with minReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
      jsonSchemaExamples: [3],
    }),
  ),
  idleScaling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether idle scaling is enabled during this window. Cannot be true on a Gen 2 (v2-default) service.',
    }),
  ),
  idleTimeoutMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Idle timeout in minutes during this window.',
    }),
  ),
})

export type ScalingScheduleEntryRequest = Schema.Schema.Type<
  typeof ScalingScheduleEntryRequestSchema
>

export const ScalingSchedulePostRequestSchema = Schema.Struct({
  entries: Schema.Array(ScalingScheduleEntryRequestSchema).annotate({
    description: 'List of schedule entries. Pass an empty array to clear the schedule.',
  }),
})

export type ScalingSchedulePostRequest = Schema.Schema.Type<typeof ScalingSchedulePostRequestSchema>

export const CurrentScalingSchema = Schema.Struct({
  effectiveAutoscalingMode: Schema.optionalKey(
    Schema.Literals(['vertical', 'horizontal']).annotate({
      description:
        'Autoscaling mode currently in effect on the running service. May diverge from the configured baseline mode while a schedule entry is active.',
    }),
  ),
  effectiveMinReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Minimum memory per replica (Gb) currently applied to the running service. May diverge from the top-level `minReplicaMemoryGb` baseline while a schedule entry is active.',
    }),
  ),
  effectiveMaxReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Maximum memory per replica (Gb) currently applied to the running service. May diverge from the top-level `maxReplicaMemoryGb` baseline while a schedule entry is active. Reflects the stored value: normally equal to `effectiveMinReplicaMemoryGb` in horizontal mode, but a legacy service stored with an unequal memory range reports the stored bounds as-is.',
    }),
  ),
  effectiveMinReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minimum number of replicas currently applied to the running service. May diverge from the baseline while a schedule entry is active. Reflects the stored value: normally equal to `effectiveMaxReplicas` in vertical mode (a fixed replica count), but a legacy service stored with an unequal replica range reports the stored bounds as-is.',
    }),
  ),
  effectiveMaxReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of replicas currently applied to the running service. May diverge from the baseline while a schedule entry is active.',
    }),
  ),
  effectiveIdleScaling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether idle scaling is currently in effect on the service. May diverge from the top-level `idleScaling` baseline while a schedule entry is active.',
    }),
  ),
  effectiveIdleTimeoutMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Idle timeout in minutes currently in effect on the service. May diverge from the top-level `idleTimeoutMinutes` baseline while a schedule entry is active.',
    }),
  ),
  activeEntryId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'ID of the schedule entry whose values are currently applied to the service. Absent when no entry is active.',
    }),
  ),
})

export type CurrentScaling = Schema.Schema.Type<typeof CurrentScalingSchema>

export const ServiceEndpointSchema = Schema.Struct({
  protocol: Schema.optionalKey(
    Schema.Literals(['https', 'nativesecure', 'mysql']).annotate({
      description: "Endpoint protocol: 'https', 'nativesecure', 'mysql'.",
      jsonSchemaExamples: ['mysql'],
    }),
  ),
  host: Schema.optionalKey(Schema.String.annotate({ description: 'Service host name' })),
  port: Schema.optionalKey(Schema.Number.annotate({ description: 'Numeric port' })),
  username: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional username for the endpoint' }),
  ),
})

export type ServiceEndpoint = Schema.Schema.Type<typeof ServiceEndpointSchema>

export const IpAccessListEntrySchema = Schema.Struct({
  source: Schema.optionalKey(Schema.String.annotate({ description: 'IP or CIDR' })),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of IPv4 address or IPv4 CIDR to allow access from',
    }),
  ),
})

export type IpAccessListEntry = Schema.Schema.Type<typeof IpAccessListEntrySchema>

export const ServiceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique service ID.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
    }),
  ),
  provider: Schema.optionalKey(
    Schema.Literals(['aws', 'gcp', 'azure']).annotate({ description: 'Cloud provider' }),
  ),
  region: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Service region.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Current state of the service.' }),
  ),
  clickhouseVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'ClickHouse version of the service.' }),
  ),
  endpoints: Schema.optionalKey(
    Schema.Array(ServiceEndpointSchema).annotate({ description: 'List of all service endpoints.' }),
  ),
  tier: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production', 'dedicated_high_mem', 'dedicated_high_cpu', 'dedicated_standard', 'dedicated_standard_n2d_standard_4', 'dedicated_standard_n2d_standard_8', 'dedicated_standard_n2d_standard_32', 'dedicated_standard_n2d_standard_128', 'dedicated_standard_n2d_standard_32_16SSD', 'dedicated_standard_n2d_standard_64_24SSD'. Production services scale, Development are fixed size. Azure services don't support Development tier",
      jsonSchemaDeprecated: true,
    }),
  ),
  minTotalMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(24),
      Schema.isLessThanOrEqualTo(1068),
      Schema.isMultipleOf(12),
    ).annotate({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      jsonSchemaExamples: [48],
      jsonSchemaDeprecated: true,
    }),
  ),
  maxTotalMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(24),
      Schema.isLessThanOrEqualTo(1068),
      Schema.isMultipleOf(12),
    ).annotate({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      jsonSchemaExamples: [360],
      jsonSchemaDeprecated: true,
    }),
  ),
  minReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(356),
      Schema.isMultipleOf(4),
    ).annotate({
      description:
        'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
      jsonSchemaExamples: [16],
    }),
  ),
  maxReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(356),
      Schema.isMultipleOf(4),
    ).annotate({
      description:
        'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
      jsonSchemaExamples: [120],
    }),
  ),
  numReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers. Present only when the service uses vertical autoscaling. For horizontal autoscaling, use minReplicas and maxReplicas instead.",
      jsonSchemaExamples: [3],
    }),
  ),
  minReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        'Minimum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
      jsonSchemaExamples: [1],
    }),
  ),
  maxReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        'Maximum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
      jsonSchemaExamples: [5],
    }),
  ),
  autoscalingMode: Schema.Literals(['vertical', 'horizontal']).annotate({
    description:
      'Configured autoscaling mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory. This is the baseline configuration; the mode currently applied (which may differ while a schedule entry is active) is currentScaling.effectiveAutoscalingMode.',
    jsonSchemaExamples: ['vertical'],
  }),
  replicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(356),
      Schema.isMultipleOf(4),
    ).annotate({
      description:
        'Fixed memory per replica in Gb for horizontal autoscaling. Present only when the service uses horizontal autoscaling. Must be a multiple of 4, at least 8 Gb, and at most 120 Gb for non paid services or 356 Gb for paid services.',
      jsonSchemaExamples: [32],
    }),
  ),
  idleScaling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    }),
  ),
  idleTimeoutMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
    }),
  ),
  ipAccessList: Schema.optionalKey(
    Schema.Array(IpAccessListEntrySchema).annotate({
      description: 'List of IP addresses allowed to access the service',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service creation timestamp. ISO-8601.' }),
  ),
  encryptionKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional customer provided disk encryption key' }),
  ),
  encryptionAssumedRoleIdentifier: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional role to use for disk encryption' }),
  ),
  iamRole: Schema.optionalKey(
    Schema.String.annotate({ description: 'IAM role used for accessing objects in s3' }),
  ),
  privateEndpointIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of private endpoints' }),
  ),
  availablePrivateEndpointIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of available private endpoints ids that can be attached to the service',
    }),
  ),
  dataWarehouseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Data warehouse containing this service' }),
  ),
  isPrimary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if this service is the primary service in the data warehouse',
    }),
  ),
  isReadonly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
    }),
  ),
  releaseChannel: Schema.optionalKey(
    Schema.Literals(['slow', 'default', 'fast']).annotate({
      description:
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
    }),
  ),
  byocId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
    }),
  ),
  hasTransparentDataEncryption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
    }),
  ),
  profile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization.",
    }),
  ),
  transparentDataEncryptionKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Transparent Data Encryption key used for the service. This is only available if hasTransparentDataEncryption is true.',
    }),
  ),
  encryptionRoleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the IAM role used for encryption. This is only available if hasTransparentDataEncryption is true.',
    }),
  ),
  complianceType: Schema.optionalKey(
    Schema.Literals(['hipaa', 'pci']).annotate({
      description: 'Type of regulatory compliance for service.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(ResourceTagsV1Schema)
      .check(Schema.isMaxLength(50))
      .annotate({ description: 'Tags associated with the service.' }),
  ),
  enableCoreDumps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if the service's underline infra is enabled for collecting core dumps. This is an experimental feature",
    }),
  ),
  deletionProtection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off.',
    }),
  ),
  scalingSchedule: Schema.optionalKey(ScalingScheduleSchema),
  currentScaling: CurrentScalingSchema,
})

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const PrivateEndpointConfigSchema = Schema.Struct({
  endpointServiceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of the interface endpoint you created in your VPC with the AWS(Service Name), GCP(Target Service) or AZURE (Private Link Service) resource',
    }),
  ),
  privateDnsHostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Private DNS Hostname of the VPC you created' }),
  ),
})

export type PrivateEndpointConfig = Schema.Schema.Type<typeof PrivateEndpointConfigSchema>

export const ServiceQueryAPIEndpointSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the service query endpoint' }),
  ),
  openApiKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of OpenAPI keys that can access the service query endpoint',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(Schema.Literals(['sql_console_read_only', 'sql_console_admin'])).annotate({
      description: 'List of roles that can access the service query endpoint',
    }),
  ),
  allowedOrigins: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The allowed origins as comma separated list of domains',
    }),
  ),
})

export type ServiceQueryAPIEndpoint = Schema.Schema.Type<typeof ServiceQueryAPIEndpointSchema>

export const ServiceEndpointChangeSchema = Schema.Struct({
  protocol: Schema.optionalKey(
    Schema.Literal('mysql').annotate({
      description: 'Endpoint protocol',
      jsonSchemaExamples: ['mysql'],
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable or disable the endpoint' }),
  ),
})

export type ServiceEndpointChange = Schema.Schema.Type<typeof ServiceEndpointChangeSchema>

export const BackupEncryptionConfigSchema = Schema.Unknown.annotate({
  description:
    'The `encryption_config.json` stored alongside this backup in your bucket, passed through unchanged. Supply the file contents verbatim rather than constructing this object — its shape is versioned and depends on your cloud provider. See [Export backups to your own cloud account](https://clickhouse.com/docs/cloud/manage/backups/export-backups-to-own-cloud-account) for what it contains.\n\nAccepted only for organizations enrolled in the private preview, and only when the backup is of a service that has transparent data encryption enabled. Such a restore always produces a service with transparent data encryption enabled, inherited from the source service.',
  jsonSchemaExamples: [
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

export type BackupEncryptionConfig = Schema.Schema.Type<typeof BackupEncryptionConfigSchema>

export const IpAccessListPatchSchema = Schema.Struct({
  add: Schema.optionalKey(
    Schema.Array(IpAccessListEntrySchema).annotate({
      description: 'Elements to add. Executed after "remove" part is processed.',
    }),
  ),
  remove: Schema.optionalKey(
    Schema.Array(IpAccessListEntrySchema).annotate({
      description: 'Elements to remove. Executed before "add" part is processed.',
    }),
  ),
})

export type IpAccessListPatch = Schema.Schema.Type<typeof IpAccessListPatchSchema>

export const InstanceTagsPatchSchema = Schema.Struct({
  add: Schema.optionalKey(
    Schema.Array(ResourceTagsV1Schema)
      .check(Schema.isMaxLength(50))
      .annotate({ description: 'Elements to add. Executed after "remove" part is processed.' }),
  ),
  remove: Schema.optionalKey(
    Schema.Array(ResourceTagsV1Schema)
      .check(Schema.isMaxLength(50))
      .annotate({ description: 'Elements to remove. Executed before "add" part is processed.' }),
  ),
})

export type InstanceTagsPatch = Schema.Schema.Type<typeof InstanceTagsPatchSchema>

export const InstancePrivateEndpointsPatchSchema = Schema.Struct({
  add: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Elements to add. Executed after "remove" part is processed.',
    }),
  ),
  remove: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Elements to remove. Executed before "add" part is processed.',
    }),
  ),
})

export type InstancePrivateEndpointsPatch = Schema.Schema.Type<
  typeof InstancePrivateEndpointsPatchSchema
>

export const InstancePrivateEndpointSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Private endpoint identifier' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of private endpoint' }),
  ),
  cloudProvider: Schema.optionalKey(
    Schema.Literals(['gcp', 'aws', 'azure']).annotate({
      description: 'Cloud provider in which the private endpoint is lcoated',
    }),
  ),
  region: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Region in which the private endpoint is located' }),
  ),
})

export type InstancePrivateEndpoint = Schema.Schema.Type<typeof InstancePrivateEndpointSchema>

export const OrganizationPrivateEndpointSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Private endpoint identifier' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of private endpoint' }),
  ),
  cloudProvider: Schema.optionalKey(
    Schema.Literals(['gcp', 'aws', 'azure']).annotate({
      description: 'Cloud provider in which the private endpoint is lcoated',
    }),
  ),
  region: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Region in which the private endpoint is located' }),
  ),
})

export type OrganizationPrivateEndpoint = Schema.Schema.Type<
  typeof OrganizationPrivateEndpointSchema
>

export const ByocConfigSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the BYOC configuration' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready",
      jsonSchemaExamples: ['infra-ready'],
    }),
  ),
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID',
      jsonSchemaExamples: ['123456789012'],
    }),
  ),
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'DEPRECATED. Use `accountId` instead. Cloud account ID the BYOC infrastructure is bound to',
      jsonSchemaDeprecated: true,
    }),
  ),
  regionId: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Region for which the BYOC has been configured and where it is possible to create services',
    }),
  ),
  cloudProvider: Schema.optionalKey(
    Schema.Literals(['gcp', 'aws', 'azure']).annotate({
      description: 'Cloud provider of the region',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human readable name for infrastructure' }),
  ),
  accessModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How ClickHouse reaches the infrastructure: `standard` through a management role in your account, or `restricted` through a connector you install in a cluster you own',
      jsonSchemaExamples: ['standard'],
    }),
  ),
})

export type ByocConfig = Schema.Schema.Type<typeof ByocConfigSchema>

export const ByocRestrictedFactsSchema = Schema.Struct({
  clusterName: Schema.String.annotate({
    description: 'Name of the EKS cluster the connector runs in',
  }),
  platformNodeGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Node group the platform components run on. Omitted: `system`',
    }),
  ),
  availabilityZones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'At least three distinct availability zones of the region. Omitted: the region default',
    }),
  ),
  namespacePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix of the namespace each service runs in. Must match the executor configuration. Omitted: `ns-`',
    }),
  ),
  executorRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Direct image mode only (required there): IAM role of the connector executor, in `accountId`',
    }),
  ),
  nodeRoleArns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Direct image mode only (required there): IAM roles of the cluster nodes, in `accountId`',
    }),
  ),
  imageMode: Schema.String.annotate({
    description:
      'How the connector pulls platform images: `direct` from the ClickHouse registry, or `bundle` from `imageRegistry`',
    jsonSchemaExamples: ['bundle'],
  }),
  imageRegistry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Bundle image mode only (required there): OCI repository root holding the platform images',
    }),
  ),
  dataBucket: Schema.String.annotate({ description: 'S3 bucket services store data in' }),
  backupBucket: Schema.String.annotate({ description: 'S3 bucket services store backups in' }),
  storageRoleArn: Schema.String.annotate({
    description: 'IAM role services assume to reach the buckets, in `accountId`',
  }),
  scraperEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Remote-write URL of the connector scraper. Required unless `enableMonitoring` is false',
      jsonSchemaExamples: [
        'http://clicklink-connector-scraper.clicklink.svc.cluster.local:9093/api/v1/write',
      ],
    }),
  ),
  enableMonitoring: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Install the monitoring components. Default true' }),
  ),
  enableSnapshotController: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Install the volume snapshot controller. Default true',
    }),
  ),
  enableAutoscaler: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Install the ClickHouse autoscaler. Default false' }),
  ),
})

export type ByocRestrictedFacts = Schema.Schema.Type<typeof ByocRestrictedFactsSchema>

export const ByocConnectorComponentSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Connector component, e.g. scraper, executor or troubleshooter',
      jsonSchemaExamples: ['scraper'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'State the component last reported' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version the component last reported' }),
  ),
  lastHeartbeatAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last heartbeat of the component. ISO-8601' }),
  ),
})

export type ByocConnectorComponent = Schema.Schema.Type<typeof ByocConnectorComponentSchema>

export const ByocConnectorSchema = Schema.Struct({
  lastHeartbeatAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Last heartbeat of the connector. ISO-8601. Absent until the connector first reports',
    }),
  ),
  components: Schema.optionalKey(
    Schema.Array(ByocConnectorComponentSchema).annotate({
      description: 'Components the connector reports on',
    }),
  ),
  platformState: Schema.optionalKey(
    Schema.String.annotate({ description: 'State of the platform layer the connector installs' }),
  ),
  platformDetail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'What you need to do when the platform layer waits on you',
    }),
  ),
})

export type ByocConnector = Schema.Schema.Type<typeof ByocConnectorSchema>

export const ByocInfrastructureEnrollmentTokenSchema = Schema.Struct({
  token: Schema.String.annotate({
    description:
      'One-time token the connector enrolls with. It cannot be read again after this response',
  }),
  expiresAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the token expires. ISO-8601' }),
})

export type ByocInfrastructureEnrollmentToken = Schema.Schema.Type<
  typeof ByocInfrastructureEnrollmentTokenSchema
>

export const OrganizationCapabilitiesSchema = Schema.Struct({
  snapshots: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the organization is eligible to enable snapshots on its primary services.',
    }),
  ),
})

export type OrganizationCapabilities = Schema.Schema.Type<typeof OrganizationCapabilitiesSchema>

export const OrganizationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique organization ID.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp the organization was created. ISO-8601.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the organization.' })),
  privateEndpoints: Schema.optionalKey(
    Schema.Array(OrganizationPrivateEndpointSchema).annotate({
      description: 'List of private endpoints for organization',
    }),
  ),
  byocConfig: Schema.optionalKey(
    Schema.Array(ByocConfigSchema).annotate({
      description: 'BYOC configuration for the organization',
    }),
  ),
  enableCoreDumps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
    }),
  ),
  capabilities: Schema.optionalKey(OrganizationCapabilitiesSchema),
  knowledgeBasedAiSupportEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether knowledge-based AI support, which answers support questions with an AI model trained on public documentation, is turned on in the organization's settings. Read-only.",
      readOnly: true,
    }),
  ),
  aiDataUseForProductImprovementEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the organization's settings allow AI inputs, outputs and related metadata to be used for product improvement and support. Read-only.",
      readOnly: true,
    }),
  ),
})

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const OrganizationCloudRegionPrivateEndpointConfigSchema = Schema.Struct({
  endpointServiceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of the interface endpoint you created in your VPC with the AWS(Service Name) or GCP(Target Service) resource',
    }),
  ),
})

export type OrganizationCloudRegionPrivateEndpointConfig = Schema.Schema.Type<
  typeof OrganizationCloudRegionPrivateEndpointConfigSchema
>

export const PrometheusDiscoveryLabelsSchema = Schema.StructWithRest(
  Schema.Struct({
    __scheme__: Schema.optionalKey(
      Schema.String.annotate({ description: 'URL scheme Prometheus must scrape the target with.' }),
    ),
    __metrics_path__: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Path of the per-service Prometheus metrics endpoint.',
      }),
    ),
    __param_filtered_metrics: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Value passed as the filtered_metrics query parameter on each scrape.',
      }),
    ),
    clickhouse_org_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Organization ID the service belongs to.',
      }),
    ),
    clickhouse_service_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Service ID.' }),
    ),
    clickhouse_discovery_service_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Service name.' }),
    ),
    __meta_clickhouse_region: Schema.optionalKey(
      Schema.String.annotate({ description: 'Service region, for example `us-east-1`.' }),
    ),
    __meta_clickhouse_provider: Schema.optionalKey(
      Schema.String.annotate({ description: 'Cloud provider, for example `aws`.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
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
        ].includes(key) || Schema.is(Schema.toEncoded(Schema.String))(value),
    ),
  ),
)

export type PrometheusDiscoveryLabels = Schema.Schema.Type<typeof PrometheusDiscoveryLabelsSchema>

export const PrometheusDiscoveryTargetGroupSchema = Schema.Struct({
  targets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Host (and port) of the ClickHouse Cloud API.',
    }),
  ),
  labels: Schema.optionalKey(PrometheusDiscoveryLabelsSchema),
})

export type PrometheusDiscoveryTargetGroup = Schema.Schema.Type<
  typeof PrometheusDiscoveryTargetGroupSchema
>

export const OrganizationPatchPrivateEndpointSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Private endpoint identifier' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional description of private endpoint' }),
  ),
  cloudProvider: Schema.optionalKey(
    Schema.Literals(['gcp', 'aws', 'azure']).annotate({
      description: 'Cloud provider in which the private endpoint is lcoated',
    }),
  ),
  region: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Region in which the private endpoint is located' }),
  ),
})

export type OrganizationPatchPrivateEndpoint = Schema.Schema.Type<
  typeof OrganizationPatchPrivateEndpointSchema
>

export const OrganizationPrivateEndpointsPatchSchema = Schema.Struct({
  add: Schema.optionalKey(
    Schema.Array(OrganizationPatchPrivateEndpointSchema).annotate({
      description:
        'DEPRECATED. Elements to add. Executed after "remove" part is processed. Please use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field instead to modify the private endpoints.',
      jsonSchemaDeprecated: true,
    }),
  ),
  remove: Schema.optionalKey(
    Schema.Array(OrganizationPatchPrivateEndpointSchema).annotate({
      description: 'Elements to remove. Executed before "add" part is processed.',
    }),
  ),
})

export type OrganizationPrivateEndpointsPatch = Schema.Schema.Type<
  typeof OrganizationPrivateEndpointsPatchSchema
>

export const ByocInfrastructureTagsSchema = Schema.Record(Schema.String, Schema.String)

export type ByocInfrastructureTags = Schema.Schema.Type<typeof ByocInfrastructureTagsSchema>

export const ByocInfrastructureValidationCheckSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable name of the check',
      jsonSchemaExamples: ['Create EKS cluster'],
    }),
  ),
  action: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud permission or action the check simulated',
      jsonSchemaExamples: ['eks:CreateCluster'],
    }),
  ),
  allowed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the account allowed the simulated action' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud-provider detail for a denied check, e.g. an IAM decision reason',
      jsonSchemaExamples: ['implicitDeny'],
    }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form grouping of related checks, e.g. base or vpc-write. Groupings may change as validations evolve',
    }),
  ),
})

export type ByocInfrastructureValidationCheck = Schema.Schema.Type<
  typeof ByocInfrastructureValidationCheckSchema
>

export const ByocInfrastructureValidationSchema = Schema.Struct({
  cloudProvider: Schema.optionalKey(
    Schema.Literals(['gcp', 'aws', 'azure']).annotate({
      description: 'Cloud provider of the requested region',
    }),
  ),
  allPassed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True when every check passed' }),
  ),
  anyPassed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True when at least one check passed' }),
  ),
  supported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether preflight validation is implemented for the requested cloud and configuration. When false, an empty check list means nothing was verified rather than everything passed',
    }),
  ),
  checks: Schema.optionalKey(
    Schema.Array(ByocInfrastructureValidationCheckSchema).annotate({
      description: 'Individual permission checks with their outcomes',
    }),
  ),
})

export type ByocInfrastructureValidation = Schema.Schema.Type<
  typeof ByocInfrastructureValidationSchema
>

export const ByocInfrastructureTagsResponseSchema = Schema.Struct({
  tags: ByocInfrastructureTagsSchema,
})

export type ByocInfrastructureTagsResponse = Schema.Schema.Type<
  typeof ByocInfrastructureTagsResponseSchema
>

export const ByocInfrastructurePrivateEndpointConfigSchema = Schema.Struct({
  endpointName: Schema.String.annotate({
    description:
      'Cloud-provider identifier of the private link endpoint service of the infrastructure: VPC endpoint service name on AWS, Private Service Connect service attachment on GCP, or Private Link service on Azure',
  }),
  privateDnsHostname: Schema.String.annotate({
    description:
      'Private DNS hostname under which services of the infrastructure are reachable over private link',
  }),
})

export type ByocInfrastructurePrivateEndpointConfig = Schema.Schema.Type<
  typeof ByocInfrastructurePrivateEndpointConfigSchema
>

export const ByocInfrastructureDetailsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the BYOC infrastructure' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready",
      jsonSchemaExamples: ['infra-ready'],
    }),
  ),
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID',
      jsonSchemaExamples: ['123456789012'],
    }),
  ),
  regionId: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Region the BYOC infrastructure is located in' }),
  ),
  cloudProvider: Schema.optionalKey(
    Schema.Literals(['gcp', 'aws', 'azure']).annotate({
      description: 'Cloud provider of the region',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human readable name for infrastructure' }),
  ),
  enablePrivateLink: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether private link connectivity is enabled on the infrastructure',
    }),
  ),
  enablePrivateLoadBalancer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the private load balancer is enabled on the infrastructure',
    }),
  ),
  enablePublicLoadBalancer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the public load balancer is enabled on the infrastructure',
    }),
  ),
  vpcCidrRange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'CIDR range of the ClickHouse-managed VPC. Absent for BYO-VPC infrastructures',
      jsonSchemaExamples: ['10.0.0.0/16'],
    }),
  ),
  vpcAvailabilityZoneList: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Availability zones the infrastructure spans',
      jsonSchemaExamples: [['us-east-1a', 'us-east-1b', 'us-east-1c']],
    }),
  ),
  isByoVpc: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when the infrastructure runs in a customer-provided VPC (BYO-VPC) instead of a ClickHouse-managed one',
    }),
  ),
  byoVpcId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer VPC ID or network name (BYO-VPC only)',
      jsonSchemaExamples: ['vpc-0abc1234def567890'],
    }),
  ),
  byoVpcPrivateSubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Customer private subnet IDs or names (BYO-VPC only; exactly one entry on GCP)',
    }),
  ),
  byoVpcPodCidrRangeNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Secondary IP range names pinned for pod IPs (GCP BYO-VPC only). Absent when all secondary ranges are used',
    }),
  ),
  byoVpcSharedVpcHostProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Shared VPC host project owning the VPC and subnet (GCP BYO-VPC only). Absent when the VPC lives in the service project',
    }),
  ),
  gcpPscSubnetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Customer-provided Private Service Connect NAT subnet name configured for private link (GCP BYO-VPC only)',
    }),
  ),
  accessModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Access model of the infrastructure: `standard` or `restricted`. With `restricted`, private link, load balancer and VPC fields are false or absent',
      jsonSchemaExamples: ['standard'],
    }),
  ),
  restrictedFacts: Schema.optionalKey(ByocRestrictedFactsSchema),
  connector: Schema.optionalKey(ByocConnectorSchema),
})

export type ByocInfrastructureDetails = Schema.Schema.Type<typeof ByocInfrastructureDetailsSchema>

type ByocInfrastructureProgressStageType = {
  name?: string
  status?: 'not_started' | 'pending' | 'waiting' | 'in_progress' | 'ready' | 'failed'
  updatedAt?: string
  message?: string
  subStages?: readonly ByocInfrastructureProgressStageType[]
}

export const ByocInfrastructureProgressStageSchema: Schema.Codec<
  ByocInfrastructureProgressStageType,
  unknown
> = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the provisioning stage or resource',
      jsonSchemaExamples: ['vpc'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'not_started',
      'pending',
      'waiting',
      'in_progress',
      'ready',
      'failed',
    ]).annotate({ description: 'Status of this stage', jsonSchemaExamples: ['ready'] }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp the stage status last changed. ISO-8601' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable detail for the current status, e.g. an error message',
    }),
  ),
  subStages: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ByocInfrastructureProgressStageSchema)).annotate({
      description: 'Nested stages; leaf entries are individual cloud resources',
    }),
  ),
})

export type ByocInfrastructureProgressStage = Schema.Schema.Type<
  typeof ByocInfrastructureProgressStageSchema
>

export const ByocInfrastructureProgressSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the BYOC infrastructure' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'not_started',
      'pending',
      'waiting',
      'in_progress',
      'ready',
      'failed',
    ]).annotate({
      description: 'Overall provisioning status of the infrastructure',
      jsonSchemaExamples: ['in_progress'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp the overall status last changed. ISO-8601' }),
  ),
  stages: Schema.optionalKey(
    Schema.Array(ByocInfrastructureProgressStageSchema).annotate({
      description: 'Top-level provisioning stages with their nested resources',
    }),
  ),
})

export type ByocInfrastructureProgress = Schema.Schema.Type<typeof ByocInfrastructureProgressSchema>

export const RBACPolicyTagsSchema = Schema.Struct({
  grants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional list of database grants (e.g., database names)',
    }),
  ),
  roleV2: Schema.optionalKey(
    Schema.Literals(['sql-console-readonly', 'sql-console-admin']).annotate({
      description: 'Optional SQL console role type',
    }),
  ),
})

export type RBACPolicyTags = Schema.Schema.Type<typeof RBACPolicyTagsSchema>

export const RBACPolicySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique policy identifier' })),
  roleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the role this policy belongs to' }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tenant resource ID (e.g., organization/uuid)' }),
  ),
  allowDeny: Schema.optionalKey(
    Schema.Literals(['ALLOW', 'DENY']).annotate({
      description: 'Whether this policy allows or denies access',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of permissions granted or denied by this policy',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of resource IDs this policy applies to (e.g., instance/uuid, instance/*)',
    }),
  ),
  tags: Schema.optionalKey(RBACPolicyTagsSchema),
})

export type RBACPolicy = Schema.Schema.Type<typeof RBACPolicySchema>

export const RBACRoleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique role identifier' })),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tenant resource ID (e.g., organization/uuid)' }),
  ),
  ownerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Owner resource ID (e.g., organization/uuid)' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the role' })),
  type: Schema.optionalKey(
    Schema.Literals(['system', 'custom']).annotate({
      description: 'Whether this is a system role or a custom role',
    }),
  ),
  actors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of actor resource IDs assigned to this role (e.g., user/uuid, apiKey/uuid)',
    }),
  ),
  policies: Schema.optionalKey(
    Schema.Array(RBACPolicySchema).annotate({
      description: 'List of policies associated with this role',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the role was created. ISO-8601.' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the role was last updated. ISO-8601.' }),
  ),
})

export type RBACRole = Schema.Schema.Type<typeof RBACRoleSchema>

export const RBACPolicyCreateRequestSchema = Schema.Struct({
  allowDeny: Schema.Literals(['ALLOW', 'DENY']).annotate({
    description: 'Whether this policy allows or denies access',
  }),
  permissions: Schema.Array(Schema.String).annotate({
    description: 'List of permissions to grant or deny (e.g., ["control-plane:organization:view"])',
  }),
  resources: Schema.Array(Schema.String).annotate({
    description:
      'List of resource IDs this policy applies to (e.g., ["instance/uuid", "instance/*"])',
  }),
  tags: Schema.optionalKey(RBACPolicyTagsSchema),
})

export type RBACPolicyCreateRequest = Schema.Schema.Type<typeof RBACPolicyCreateRequestSchema>

export const RoleCreateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the role' }),
  actors: Schema.Array(Schema.String).annotate({
    description:
      'List of actor resource IDs to assign to this role (e.g., ["user/uuid", "apiKey/uuid"])',
  }),
  policies: Schema.Array(RBACPolicyCreateRequestSchema).annotate({
    description: 'List of policies to create for this role',
  }),
})

export type RoleCreateRequest = Schema.Schema.Type<typeof RoleCreateRequestSchema>

export const RoleUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'New name for the role' })),
  actors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'New list of actor resource IDs (replaces existing actors)',
    }),
  ),
  policies: Schema.optionalKey(
    Schema.Array(RBACPolicyCreateRequestSchema).annotate({
      description: 'New list of policies (replaces existing policies)',
    }),
  ),
})

export type RoleUpdateRequest = Schema.Schema.Type<typeof RoleUpdateRequestSchema>

export const UsageCostMetricsSchema = Schema.Struct({
  storageCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Cost of storage in ClickHouse Credits (CHCs). Applies to dataWarehouse entities.',
    }),
  ),
  backupCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Cost of backup in ClickHouse Credits (CHCs). Applies to dataWarehouse entities.',
    }),
  ),
  computeCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Cost of compute in ClickHouse Credits (CHCs). Applies to service and clickpipe entities.',
    }),
  ),
  dataTransferCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Cost of data transfer in ClickHouse Credits (CHCs). Applies to clickpipe entities.',
    }),
  ),
  initialLoadCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Cost of initial load and resyncs in ClickHouse Credits (CHCs). Applies to clickpipe entities.',
    }),
  ),
  publicDataTransferCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Cost of data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    }),
  ),
  interRegionTier1DataTransferCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Cost of tier1 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    }),
  ),
  interRegionTier2DataTransferCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Cost of tier2 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    }),
  ),
  interRegionTier3DataTransferCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Cost of tier3 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    }),
  ),
  interRegionTier4DataTransferCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Cost of tier4 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    }),
  ),
})

export type UsageCostMetrics = Schema.Schema.Type<typeof UsageCostMetricsSchema>

export const UsageCostRecordSchema = Schema.Struct({
  dataWarehouseId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'ID of the dataWarehouse this entity belongs to (or is).',
    }),
  ),
  serviceId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'ID of the service this entity belongs to (or is). Set to null for dataWarehouse entities.',
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date of the usage. ISO-8601 date, based on the UTC timezone.' }),
  ),
  entityType: Schema.optionalKey(
    Schema.Literals(['datawarehouse', 'service', 'clickpipe']).annotate({
      description: 'Type of the entity.',
    }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique ID of the entity.' }),
  ),
  entityName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the entity.' })),
  metrics: Schema.optionalKey(UsageCostMetricsSchema),
  totalCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total cost of usage in ClickHouse Credits (CHCs) for this entity.',
    }),
  ),
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, the record is immutable. Unlocked records are subject to change until locked.',
    }),
  ),
})

export type UsageCostRecord = Schema.Schema.Type<typeof UsageCostRecordSchema>

export const UsageCostSchema = Schema.Struct({
  grandTotalCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Grand total cost of usage in ClickHouse Credits (CHCs).',
    }),
  ),
  costs: Schema.optionalKey(
    Schema.Array(UsageCostRecordSchema).annotate({
      description: 'List of daily, per-entity usage cost records.',
    }),
  ),
})

export type UsageCost = Schema.Schema.Type<typeof UsageCostSchema>

export const CustomPrivateDnsMappingSchema = Schema.Struct({
  privateDnsName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
      jsonSchemaExamples: ['*.my-service.example.com'],
    }),
  ),
  targetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional DNS target ID. For VPC_RESOURCE, it is the CHILD resource configuration ID (rcfg-…), or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, it is an AWS availability zone ID (for example use1-az1, not the zone name us-east-1a) that the endpoint service offers and ClickPipes supports in the region; if the endpoint is not in that zone yet, ClickPipes adds the zone to the endpoint. Cross-region VPC endpoint services reject targetId. Not supported for other endpoint types. Set it at create time to route a custom DNS name to that target. If the target is not reported in dnsTargets yet, the mapping is not served until it appears; it does not fall back to the default target. If omitted, the default target is used. For VPC_RESOURCE, once dnsTargets is non-empty, adding or changing a targetId requires an ID in that list; unchanged target IDs are not re-checked.',
      jsonSchemaExamples: ['rcfg-097648d8068504966'],
    }),
  ),
})

export type CustomPrivateDnsMapping = Schema.Schema.Type<typeof CustomPrivateDnsMappingSchema>

export const ReversePrivateEndpointPrivateDnsMappingSchema = Schema.Struct({
  privateDnsName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Provider private DNS name reported by the Reverse Private Endpoint.',
      jsonSchemaExamples: ['my-service.example.com'],
    }),
  ),
  internalDnsName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal DNS target for the provider private DNS name.',
      jsonSchemaExamples: [
        'vpce-0123456789abcdef0-abcdefg.vpce-svc-0123456789abcdef0.us-east-1.vpce.amazonaws.com',
      ],
    }),
  ),
})

export type ReversePrivateEndpointPrivateDnsMapping = Schema.Schema.Type<
  typeof ReversePrivateEndpointPrivateDnsMappingSchema
>

export const ReversePrivateEndpointDnsTargetSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'DNS target ID. For VPC_RESOURCE, the associated CHILD resource configuration ID, or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, the AWS availability zone ID of the zonal endpoint DNS name.',
      jsonSchemaExamples: ['rcfg-097648d8068504966'],
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "DNS target kind. Current values: 'RESOURCE_CONFIGURATION', 'AVAILABILITY_ZONE'. RESOURCE_CONFIGURATION is used for VPC_RESOURCE targets and AVAILABILITY_ZONE for VPC_ENDPOINT_SERVICE zonal targets. New kinds may be added, so clients must accept unknown values.",
      jsonSchemaExamples: ['RESOURCE_CONFIGURATION'],
    }),
  ),
  internalDnsName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Internal DNS name currently reported for this target. To select a target for a custom private DNS mapping, use its id as targetId.',
      jsonSchemaExamples: [
        'vpce-052ef252671124ada.rcfg-097648d8068504966.4232ccc.vpc-lattice-rsc.us-east-1.on.aws',
      ],
    }),
  ),
})

export type ReversePrivateEndpointDnsTarget = Schema.Schema.Type<
  typeof ReversePrivateEndpointDnsTargetSchema
>

export const CreateReversePrivateEndpointSchema = Schema.Struct({
  description: Schema.String.annotate({
    description: 'Reverse private endpoint description. Maximum length is 255 characters.',
    jsonSchemaExamples: ['My reverse private endpoint'],
  }),
  type: Schema.Literals([
    'VPC_ENDPOINT_SERVICE',
    'VPC_RESOURCE',
    'MSK_MULTI_VPC',
    'GCP_PSC_SERVICE_ATTACHMENT',
  ]).annotate({
    description: 'Reverse private endpoint type.',
    jsonSchemaExamples: ['VPC_ENDPOINT_SERVICE'],
  }),
  vpcEndpointServiceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'VPC endpoint service name.',
      jsonSchemaExamples: ['com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567'],
    }),
  ),
  vpcResourceConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'VPC resource configuration ID. Required for VPC_RESOURCE type.',
      jsonSchemaExamples: ['rcfg-12345678901234567'],
    }),
  ),
  vpcResourceShareArn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'VPC resource share ARN. Required for VPC_RESOURCE type.',
      jsonSchemaExamples: [
        'arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567',
      ],
    }),
  ),
  mskClusterArn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'MSK cluster ARN. Required for MSK_MULTI_VPC type.',
      jsonSchemaExamples: [
        'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
      ],
    }),
  ),
  mskAuthentication: Schema.optionalKey(
    Schema.Literals(['SASL_IAM', 'SASL_SCRAM']).annotate({
      description: 'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
      jsonSchemaExamples: ['SASL_IAM'],
    }),
  ),
  gcpServiceAttachment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
      jsonSchemaExamples: ['projects/my-project/regions/us-central1/serviceAttachments/my-service'],
    }),
  ),
  customPrivateDnsMappings: Schema.optionalKey(
    Schema.Array(CustomPrivateDnsMappingSchema).annotate({
      description:
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
      jsonSchemaExamples: [
        [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
      ],
    }),
  ),
})

export type CreateReversePrivateEndpoint = Schema.Schema.Type<
  typeof CreateReversePrivateEndpointSchema
>

export const UpdateReversePrivateEndpointSchema = Schema.Struct({
  customPrivateDnsMappings: Schema.optionalKey(
    Schema.Array(CustomPrivateDnsMappingSchema).annotate({
      description:
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
      jsonSchemaExamples: [
        [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
      ],
    }),
  ),
})

export type UpdateReversePrivateEndpoint = Schema.Schema.Type<
  typeof UpdateReversePrivateEndpointSchema
>

export const ReversePrivateEndpointSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reverse private endpoint description. Maximum length is 255 characters.',
      jsonSchemaExamples: ['My reverse private endpoint'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'VPC_ENDPOINT_SERVICE',
      'VPC_RESOURCE',
      'MSK_MULTI_VPC',
      'GCP_PSC_SERVICE_ATTACHMENT',
    ]).annotate({
      description: 'Reverse private endpoint type.',
      jsonSchemaExamples: ['VPC_ENDPOINT_SERVICE'],
    }),
  ),
  vpcEndpointServiceName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'VPC endpoint service name.',
      jsonSchemaExamples: ['com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567'],
    }),
  ),
  vpcResourceConfigurationId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'VPC resource configuration ID. Required for VPC_RESOURCE type.',
      jsonSchemaExamples: ['rcfg-12345678901234567'],
    }),
  ),
  vpcResourceShareArn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'VPC resource share ARN. Required for VPC_RESOURCE type.',
      jsonSchemaExamples: [
        'arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567',
      ],
    }),
  ),
  mskClusterArn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'MSK cluster ARN. Required for MSK_MULTI_VPC type.',
      jsonSchemaExamples: [
        'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
      ],
    }),
  ),
  mskAuthentication: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['SASL_IAM', 'SASL_SCRAM'])).annotate({
      description: 'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
      jsonSchemaExamples: ['SASL_IAM'],
    }),
  ),
  gcpServiceAttachment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
      jsonSchemaExamples: ['projects/my-project/regions/us-central1/serviceAttachments/my-service'],
    }),
  ),
  customPrivateDnsMappings: Schema.optionalKey(
    Schema.Array(CustomPrivateDnsMappingSchema).annotate({
      description:
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
      jsonSchemaExamples: [
        [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
      ],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Reverse private endpoint ID.',
      jsonSchemaExamples: ['12345678-1234-1234-1234-123456789012'],
    }),
  ),
  serviceId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'ClickHouse service ID reverse private endpoint is associated with.',
      jsonSchemaExamples: ['12345678-1234-1234-1234-123456789012'],
    }),
  ),
  endpointId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reverse private endpoint endpoint ID.',
      jsonSchemaExamples: ['vpce-12345678901234567'],
    }),
  ),
  dnsNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Reverse private endpoint internal DNS names.',
      jsonSchemaExamples: [
        ['vpce-12345678901234567-abcdefg.execute-api.us-east-1.vpce.amazonaws.com'],
      ],
    }),
  ),
  privateDnsNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Reverse private endpoint private DNS names.',
      jsonSchemaExamples: [
        ['vpce-12345678901234567-abcdefg.execute-api.us-east-1.vpce.amazonaws.com'],
      ],
    }),
  ),
  privateDnsMappings: Schema.optionalKey(
    Schema.Array(ReversePrivateEndpointPrivateDnsMappingSchema).annotate({
      description:
        'Read-only provider private DNS names and their internal DNS targets reported by the Reverse Private Endpoint. For VPC_RESOURCE, this list can be empty when CHILD resources have no provider private DNS.',
      jsonSchemaExamples: [
        [{ privateDnsName: 'my-service.example.com', internalDnsName: 'internal.example.com' }],
      ],
    }),
  ),
  dnsTargets: Schema.optionalKey(
    Schema.Array(ReversePrivateEndpointDnsTargetSchema).annotate({
      description:
        'Read-only DNS targets the Reverse Private Endpoint currently reports. For VPC_RESOURCE, there is one RESOURCE_CONFIGURATION target per resource configuration association, identified by its CHILD resource configuration ID, or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, there is one AVAILABILITY_ZONE target per zonal endpoint DNS name, identified by its AWS availability zone ID; the regional DNS name is the default target and is not listed. Cross-region VPC endpoint services report no AVAILABILITY_ZONE targets. Other endpoint types report an empty list. Targets can appear over time; a custom mapping with a targetId that is not reported yet is not served until it appears.',
      jsonSchemaExamples: [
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
  status: Schema.optionalKey(
    Schema.Literals([
      'Unknown',
      'Provisioning',
      'Deleting',
      'Ready',
      'Failed',
      'PendingAcceptance',
      'Rejected',
      'Expired',
    ]).annotate({ description: 'Reverse private endpoint status.', jsonSchemaExamples: ['Ready'] }),
  ),
})

export type ReversePrivateEndpoint = Schema.Schema.Type<typeof ReversePrivateEndpointSchema>

export const PLAINSchema = Schema.Struct({
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Database username.',
      jsonSchemaExamples: ['postgres_user'],
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Database password.',
      jsonSchemaExamples: ['your_secure_password'],
    }),
  ),
})

export type PLAIN = Schema.Schema.Type<typeof PLAINSchema>

export const MskIamUserSchema = Schema.Struct({
  accessKeyId: Schema.optionalKey(Schema.String.annotate({ description: 'IAM access key ID.' })),
  secretKey: Schema.optionalKey(Schema.String.annotate({ description: 'IAM secret key.' })),
})

export type MskIamUser = Schema.Schema.Type<typeof MskIamUserSchema>

export const ServiceAccountSchema = Schema.Struct({
  serviceAccountFile: Schema.String.annotate({
    description: 'Google Cloud service account JSON key file content, base64 encoded.',
  }),
})

export type ServiceAccount = Schema.Schema.Type<typeof ServiceAccountSchema>

export const ClickPipeKafkaOffsetSchema = Schema.Struct({
  strategy: Schema.optionalKey(
    Schema.Literals(['from_beginning', 'from_latest', 'from_timestamp']).annotate({
      description: 'Offset strategy.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A minute precision UTC timestamp to start from. Required for "from_timestamp" strategy.',
      jsonSchemaExamples: ['2021-01-01T00:00'],
    }),
  ),
})

export type ClickPipeKafkaOffset = Schema.Schema.Type<typeof ClickPipeKafkaOffsetSchema>

export const ClickPipeKafkaConfluentSchemaRegistrySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('confluent').annotate({
      description:
        "Type of the schema registry. Defaults to 'confluent' (a Confluent-compatible REST registry).",
    }),
  ),
  url: Schema.String.annotate({
    description: 'Schema URL. HTTPS required.',
    jsonSchemaExamples: ['https://psrc-aa00.us-east-2.aws.confluent.cloud/schemas/ids/100004'],
  }),
  authentication: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Authentication type of the schema registry. One of 'PLAIN', 'CLIENT_CREDENTIALS'. PLAIN uses a username and password. CLIENT_CREDENTIALS uses the OAuth2 client credentials flow.",
      jsonSchemaExamples: ['PLAIN'],
    }),
  ),
  caCertificate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "PEM encoded CA certificates to validate the schema registry's certificate.",
    }),
  ),
  tokenUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'OAuth2 token endpoint. HTTPS required. Required when authentication is CLIENT_CREDENTIALS.',
      jsonSchemaExamples: ['https://auth.example.com/oauth2/v1/token'],
    }),
  ),
  scope: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Space-separated OAuth2 scopes to request. Only used when authentication is CLIENT_CREDENTIALS.',
      jsonSchemaExamples: ['schema_registry'],
    }),
  ),
  audience: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'OAuth2 audience to request. Only used when authentication is CLIENT_CREDENTIALS.',
      jsonSchemaExamples: ['https://schema-registry.example.com'],
    }),
  ),
})

export type ClickPipeKafkaConfluentSchemaRegistry = Schema.Schema.Type<
  typeof ClickPipeKafkaConfluentSchemaRegistrySchema
>

export const ClickPipeKafkaGlueSchemaRegistrySchema = Schema.Struct({
  type: Schema.Literal('glue').annotate({
    description:
      "Type of the schema registry. Use 'glue' for the AWS Glue Schema Registry, which authenticates with IAM instead of credentials.",
  }),
  glueRegion: Schema.String.annotate({
    description: 'AWS region of the Glue Schema Registry.',
    jsonSchemaExamples: ['us-east-1'],
  }),
  glueRegistryName: Schema.String.annotate({
    description: 'Name of the Glue Schema Registry.',
    jsonSchemaExamples: ['my-registry'],
  }),
  glueRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IAM role to assume for Glue Schema Registry access. Defaults to the iamRole of the Kafka source, so it is required when the source does not authenticate with IAM. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyGlueRegistryRole'],
    }),
  ),
})

export type ClickPipeKafkaGlueSchemaRegistry = Schema.Schema.Type<
  typeof ClickPipeKafkaGlueSchemaRegistrySchema
>

export const ClickPipeKafkaSchemaRegistrySchema = Schema.Union([
  ClickPipeKafkaConfluentSchemaRegistrySchema,
  ClickPipeKafkaGlueSchemaRegistrySchema,
])

export type ClickPipeKafkaSchemaRegistry = Schema.Schema.Type<
  typeof ClickPipeKafkaSchemaRegistrySchema
>

export const ClickPipeKafkaSchemaRegistryCredentialsSchema = Schema.Struct({
  username: Schema.String.annotate({ description: 'Username for the schema registry.' }),
  password: Schema.String.annotate({ description: 'Password for the schema registry.' }),
})

export type ClickPipeKafkaSchemaRegistryCredentials = Schema.Schema.Type<
  typeof ClickPipeKafkaSchemaRegistryCredentialsSchema
>

export const ClickPipeKafkaSchemaRegistryClientCredentialsSchema = Schema.Struct({
  clientId: Schema.String.annotate({ description: 'OAuth2 client ID for the schema registry.' }),
  clientSecret: Schema.String.annotate({
    description: 'OAuth2 client secret for the schema registry.',
  }),
})

export type ClickPipeKafkaSchemaRegistryClientCredentials = Schema.Schema.Type<
  typeof ClickPipeKafkaSchemaRegistryClientCredentialsSchema
>

export const ClickPipeMutateKafkaConfluentSchemaRegistrySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('confluent').annotate({
      description:
        "Type of the schema registry. Defaults to 'confluent' (a Confluent-compatible REST registry).",
    }),
  ),
  url: Schema.String.annotate({
    description: 'Schema URL. HTTPS required.',
    jsonSchemaExamples: ['https://psrc-aa00.us-east-2.aws.confluent.cloud/schemas/ids/100004'],
  }),
  authentication: Schema.String.annotate({
    description:
      "Authentication type of the schema registry. One of 'PLAIN', 'CLIENT_CREDENTIALS'. PLAIN uses a username and password. CLIENT_CREDENTIALS uses the OAuth2 client credentials flow.",
    jsonSchemaExamples: ['PLAIN'],
  }),
  caCertificate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "PEM encoded CA certificates to validate the schema registry's certificate.",
    }),
  ),
  tokenUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'OAuth2 token endpoint. HTTPS required. Required when authentication is CLIENT_CREDENTIALS.',
      jsonSchemaExamples: ['https://auth.example.com/oauth2/v1/token'],
    }),
  ),
  scope: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Space-separated OAuth2 scopes to request. Only used when authentication is CLIENT_CREDENTIALS.',
      jsonSchemaExamples: ['schema_registry'],
    }),
  ),
  audience: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'OAuth2 audience to request. Only used when authentication is CLIENT_CREDENTIALS.',
      jsonSchemaExamples: ['https://schema-registry.example.com'],
    }),
  ),
  credentials: Schema.Union([
    ClickPipeKafkaSchemaRegistryCredentialsSchema,
    ClickPipeKafkaSchemaRegistryClientCredentialsSchema,
  ]).annotate({
    description:
      'Credentials for the schema registry. Use a username and password for PLAIN, or a client ID and secret for CLIENT_CREDENTIALS.',
  }),
})

export type ClickPipeMutateKafkaConfluentSchemaRegistry = Schema.Schema.Type<
  typeof ClickPipeMutateKafkaConfluentSchemaRegistrySchema
>

export const ClickPipeMutateKafkaSchemaRegistrySchema = Schema.Union([
  ClickPipeMutateKafkaConfluentSchemaRegistrySchema,
  ClickPipeKafkaGlueSchemaRegistrySchema,
])

export type ClickPipeMutateKafkaSchemaRegistry = Schema.Schema.Type<
  typeof ClickPipeMutateKafkaSchemaRegistrySchema
>

export const AzureEventHubSchema = Schema.Struct({
  connectionString: Schema.optionalKey(
    Schema.String.annotate({ description: 'Connection string for Azure EventHub source.' }),
  ),
})

export type AzureEventHub = Schema.Schema.Type<typeof AzureEventHubSchema>

export const MutualTLSSchema = Schema.Struct({
  certificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PEM encoded client certificate for mTLS authentication.',
    }),
  ),
  privateKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PEM encoded client private key for mTLS authentication.',
    }),
  ),
})

export type MutualTLS = Schema.Schema.Type<typeof MutualTLSSchema>

export const ClickPipeKafkaSourceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'kafka',
      'redpanda',
      'msk',
      'gcmk',
      'confluent',
      'warpstream',
      'azureeventhub',
      'dokafka',
    ]).annotate({ description: 'Type of the Kafka source.' }),
  ),
  format: Schema.optionalKey(
    Schema.Literals(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf']).annotate({
      description: 'Format of the Kafka source.',
    }),
  ),
  brokers: Schema.optionalKey(
    Schema.String.annotate({ description: 'Brokers of the Kafka source.' }),
  ),
  topics: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One or more Kafka topics as a comma-separated string. All topics must have the same schema and are ingested into the same destination table by a single ClickPipe.',
      jsonSchemaExamples: ['topic1,topic2'],
    }),
  ),
  consumerGroup: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Consumer group of the Kafka source. If not provided "clickpipes-<<ID>>" will be used.',
      jsonSchemaExamples: ['my-clickpipe-consumer-group'],
    }),
  ),
  authentication: Schema.optionalKey(
    Schema.Literals([
      'PLAIN',
      'SCRAM-SHA-256',
      'SCRAM-SHA-512',
      'IAM_ROLE',
      'IAM_USER',
      'MUTUAL_TLS',
      'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
    ]).annotate({
      description:
        'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyRole'],
    }),
  ),
  offset: Schema.optionalKey(Schema.Union([ClickPipeKafkaOffsetSchema, Schema.Null])),
  schemaRegistry: Schema.optionalKey(
    Schema.Union([ClickPipeKafkaSchemaRegistrySchema, Schema.Null]),
  ),
  caCertificate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "PEM encoded CA certificates to validate the broker's certificate.",
    }),
  ),
  reversePrivateEndpointIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
    }),
  ),
  exactlyOnce: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enable exactly-once delivery. Guarantees every Kafka record is inserted exactly once across restarts and rebalances. Can only be set at pipe creation.',
    }),
  ),
  tombstoneMode: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['delete', 'soft_delete'])).annotate({
      description:
        'How Kafka tombstone records are handled. Set to "delete" to delete the matching destination row; this requires exactly-once delivery. Set to "soft_delete" to write a row with the _is_deleted virtual column set to true; exactly-once delivery is not required. Can only be set at pipe creation.',
      jsonSchemaExamples: ['soft_delete'],
    }),
  ),
})

export type ClickPipeKafkaSource = Schema.Schema.Type<typeof ClickPipeKafkaSourceSchema>

export const ClickPipePostKafkaSourceSchema = Schema.Struct({
  type: Schema.Literals([
    'kafka',
    'redpanda',
    'msk',
    'gcmk',
    'confluent',
    'warpstream',
    'azureeventhub',
    'dokafka',
  ]).annotate({ description: 'Type of the Kafka source.' }),
  format: Schema.Literals(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf']).annotate({
    description: 'Format of the Kafka source.',
  }),
  brokers: Schema.String.annotate({ description: 'Brokers of the Kafka source.' }),
  topics: Schema.String.annotate({
    description:
      'One or more Kafka topics as a comma-separated string. All topics must have the same schema and are ingested into the same destination table by a single ClickPipe.',
    jsonSchemaExamples: ['topic1,topic2'],
  }),
  consumerGroup: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Consumer group of the Kafka source. If not provided "clickpipes-<<ID>>" will be used.',
      jsonSchemaExamples: ['my-clickpipe-consumer-group'],
    }),
  ),
  authentication: Schema.Literals([
    'PLAIN',
    'SCRAM-SHA-256',
    'SCRAM-SHA-512',
    'IAM_ROLE',
    'IAM_USER',
    'MUTUAL_TLS',
    'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
  ]).annotate({
    description:
      'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
  }),
  iamRole: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyRole'],
    }),
  ),
  offset: Schema.optionalKey(Schema.Union([ClickPipeKafkaOffsetSchema, Schema.Null])),
  schemaRegistry: Schema.optionalKey(
    Schema.Union([ClickPipeMutateKafkaSchemaRegistrySchema, Schema.Null]),
  ),
  caCertificate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "PEM encoded CA certificates to validate the broker's certificate.",
    }),
  ),
  reversePrivateEndpointIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
    }),
  ),
  exactlyOnce: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enable exactly-once delivery. Guarantees every Kafka record is inserted exactly once across restarts and rebalances. Can only be set at pipe creation.',
    }),
  ),
  tombstoneMode: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['delete', 'soft_delete'])).annotate({
      description:
        'How Kafka tombstone records are handled. Set to "delete" to delete the matching destination row; this requires exactly-once delivery. Set to "soft_delete" to write a row with the _is_deleted virtual column set to true; exactly-once delivery is not required. Can only be set at pipe creation.',
      jsonSchemaExamples: ['soft_delete'],
    }),
  ),
  credentials: Schema.optionalKey(
    Schema.Union([PLAINSchema, MskIamUserSchema, AzureEventHubSchema, MutualTLSSchema]).annotate({
      description:
        'Credentials for Kafka source. Choose one that is supported by the authentication method.',
    }),
  ),
  protobufSchema: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1048576, {
        expected: 'a string of at most 1048576 characters',
      }),
    ).annotate({
      description:
        'Base64-encoded .proto source or serialized FileDescriptorSet. Supported only with Protobuf format and cannot be combined with schemaRegistry.',
      jsonSchemaExamples: ['c3ludGF4ID0gInByb3RvMyI7IG1lc3NhZ2UgRXZlbnQge30='],
      writeOnly: true,
    }),
  ),
})

export type ClickPipePostKafkaSource = Schema.Schema.Type<typeof ClickPipePostKafkaSourceSchema>

export const ClickPipePatchKafkaSourceSchema = Schema.Struct({
  authentication: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'PLAIN',
        'SCRAM-SHA-256',
        'SCRAM-SHA-512',
        'IAM_ROLE',
        'IAM_USER',
        'MUTUAL_TLS',
        'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
      ]),
    ).annotate({
      description:
        'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyRole'],
    }),
  ),
  caCertificate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "PEM encoded CA certificates to validate the broker's certificate.",
    }),
  ),
  reversePrivateEndpointIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
    }),
  ),
  credentials: Schema.optionalKey(
    Schema.Union([PLAINSchema, MskIamUserSchema, AzureEventHubSchema, MutualTLSSchema]).annotate({
      description:
        'Credentials for Kafka source. Choose one that is supported by the authentication method.',
    }),
  ),
})

export type ClickPipePatchKafkaSource = Schema.Schema.Type<typeof ClickPipePatchKafkaSourceSchema>

export const ClickPipeKinesisSchemaRegistrySchema = Schema.Struct({
  type: Schema.Literal('glue').annotate({
    description:
      'Type of the schema registry. Kinesis ClickPipes support the AWS Glue Schema Registry, which authenticates with IAM instead of credentials.',
  }),
  glueRegion: Schema.String.annotate({
    description: 'AWS region of the Glue Schema Registry.',
    jsonSchemaExamples: ['us-east-1'],
  }),
  glueRegistryName: Schema.String.annotate({
    description: 'Name of the Glue Schema Registry.',
    jsonSchemaExamples: ['my-registry'],
  }),
  glueRoleArn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'IAM role to assume for Glue Schema Registry access. Defaults to the IAM identity of the Kinesis source.',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyGlueRegistryRole'],
    }),
  ),
})

export type ClickPipeKinesisSchemaRegistry = Schema.Schema.Type<
  typeof ClickPipeKinesisSchemaRegistrySchema
>

export const ClickPipeKinesisSourceSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.Literals(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf']).annotate({
      description: 'Format of the Kinesis stream.',
    }),
  ),
  streamName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the Kinesis stream.',
      jsonSchemaExamples: ['my-stream'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'AWS region of the Kinesis stream.',
      jsonSchemaExamples: ['us-east-1'],
    }),
  ),
  useEnhancedFanOut: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Use enhanced fan-out for the Kinesis stream.',
    }),
  ),
  iteratorType: Schema.optionalKey(
    Schema.Literals(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP']).annotate({
      description:
        'Type of iterator to use when reading from the Kinesis stream. If AT_TIMESTAMP is used, the timestamp field must be provided.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'UNIX timestamp to start reading from the Kinesis stream. Required if iteratorType is AT_TIMESTAMP.',
      jsonSchemaExamples: [1615766400],
    }),
  ),
  authentication: Schema.optionalKey(
    Schema.Literals(['IAM_ROLE', 'IAM_USER']).annotate({
      description: 'Authentication method to use with the Kinesis stream.',
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'IAM role to use for authentication. Required if IAM_ROLE is used.',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyRole'],
    }),
  ),
  schemaRegistry: Schema.optionalKey(
    Schema.Union([ClickPipeKinesisSchemaRegistrySchema, Schema.Null]),
  ),
})

export type ClickPipeKinesisSource = Schema.Schema.Type<typeof ClickPipeKinesisSourceSchema>

export const ClickPipePostKinesisSourceSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.Literals(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf']).annotate({
      description: 'Format of the Kinesis stream.',
    }),
  ),
  streamName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the Kinesis stream.',
      jsonSchemaExamples: ['my-stream'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'AWS region of the Kinesis stream.',
      jsonSchemaExamples: ['us-east-1'],
    }),
  ),
  useEnhancedFanOut: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Use enhanced fan-out for the Kinesis stream.',
    }),
  ),
  iteratorType: Schema.optionalKey(
    Schema.Literals(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP']).annotate({
      description:
        'Type of iterator to use when reading from the Kinesis stream. If AT_TIMESTAMP is used, the timestamp field must be provided.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'UNIX timestamp to start reading from the Kinesis stream. Required if iteratorType is AT_TIMESTAMP.',
      jsonSchemaExamples: [1615766400],
    }),
  ),
  authentication: Schema.optionalKey(
    Schema.Literals(['IAM_ROLE', 'IAM_USER']).annotate({
      description: 'Authentication method to use with the Kinesis stream.',
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'IAM role to use for authentication. Required if IAM_ROLE is used.',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyRole'],
    }),
  ),
  schemaRegistry: Schema.optionalKey(
    Schema.Union([ClickPipeKinesisSchemaRegistrySchema, Schema.Null]),
  ),
  accessKey: Schema.optionalKey(Schema.Union([MskIamUserSchema, Schema.Null])),
  protobufSchema: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1048576, {
        expected: 'a string of at most 1048576 characters',
      }),
    ).annotate({
      description:
        'Base64-encoded .proto source or serialized FileDescriptorSet. Required with Protobuf format unless a schema registry is configured, and not supported with other formats.',
      jsonSchemaExamples: ['c3ludGF4ID0gInByb3RvMyI7IG1lc3NhZ2UgRXZlbnQge30='],
      writeOnly: true,
    }),
  ),
})

export type ClickPipePostKinesisSource = Schema.Schema.Type<typeof ClickPipePostKinesisSourceSchema>

export const ClickPipePatchKinesisSourceSchema = Schema.Struct({
  authentication: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['IAM_ROLE', 'IAM_USER'])).annotate({
      description: 'Authentication method to use with the Kinesis stream.',
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'IAM role to use for authentication. Required if IAM_ROLE is used.',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyRole'],
    }),
  ),
  accessKey: Schema.optionalKey(Schema.Union([MskIamUserSchema, Schema.Null])),
})

export type ClickPipePatchKinesisSource = Schema.Schema.Type<
  typeof ClickPipePatchKinesisSourceSchema
>

export const ClickPipeObjectStorageSourceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      's3',
      'gcs',
      'dospaces',
      'azureblobstorage',
      'cloudflarer2',
      'ovhobjectstorage',
    ]).annotate({ description: 'Type of the ObjectStorage source.' }),
  ),
  format: Schema.optionalKey(
    Schema.Literals([
      'JSONEachRow',
      'JSONAsObject',
      'CSV',
      'CSVWithNames',
      'TabSeparated',
      'TabSeparatedWithNames',
      'Parquet',
      'Avro',
    ]).annotate({ description: 'Format of the files.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide a path to the file(s) you want to ingest. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      jsonSchemaExamples: [
        'https://datasets-documentation.s3.eu-west-3.amazonaws.com/http/**.ndjson.gz',
      ],
    }),
  ),
  delimiter: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Delimiter used in the files.',
      jsonSchemaExamples: [','],
    }),
  ),
  skipFirstLines: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description:
        'Number of lines to skip at the start of each file. Only for TabSeparated and TabSeparatedWithNames formats. Can only be set at pipe creation.',
      jsonSchemaExamples: [1],
    }),
  ),
  compression: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['none', 'gzip', 'gz', 'brotli', 'br', 'xz', 'LZMA', 'zstd', 'auto']),
    ).annotate({
      description: 'Compression algorithm used for the files.',
      jsonSchemaExamples: ['auto'],
    }),
  ),
  isContinuous: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If set to true, the pipe will continuously read new files from the source. If set to false, the pipe will read the files only once. New files have to be uploaded lexically order.',
    }),
  ),
  queueUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Queue URL for event-based continuous ingestion. For S3, provide an SQS queue URL. For GCS, provide a Pub/Sub subscription (e.g. projects/{project}/subscriptions/{name}). When provided, files are ingested based on event notifications rather than lexicographical order. Only applicable when isContinuous is true and authentication is not public.',
      jsonSchemaExamples: ['https://sqs.us-east-1.amazonaws.com/123456789012/MyQueue'],
    }),
  ),
  skipInitialLoad: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
    }),
  ),
  startAfter: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
      jsonSchemaExamples: ['events/2026-06-01/'],
    }),
  ),
  authentication: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'IAM_ROLE',
        'IAM_USER',
        'CONNECTION_STRING',
        'SERVICE_ACCOUNT',
        'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
      ]),
    ).annotate({
      description:
        'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyRole'],
    }),
  ),
  connectionString: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
      jsonSchemaExamples: [
        'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
      ],
    }),
  ),
  path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      jsonSchemaExamples: ['data/logs/*.json'],
    }),
  ),
  azureContainerName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
      jsonSchemaExamples: ['mycontainer'],
    }),
  ),
})

export type ClickPipeObjectStorageSource = Schema.Schema.Type<
  typeof ClickPipeObjectStorageSourceSchema
>

export const ClickPipePostObjectStorageSourceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      's3',
      'gcs',
      'dospaces',
      'azureblobstorage',
      'cloudflarer2',
      'ovhobjectstorage',
    ]).annotate({ description: 'Type of the ObjectStorage source.' }),
  ),
  format: Schema.optionalKey(
    Schema.Literals([
      'JSONEachRow',
      'JSONAsObject',
      'CSV',
      'CSVWithNames',
      'TabSeparated',
      'TabSeparatedWithNames',
      'Parquet',
      'Avro',
    ]).annotate({ description: 'Format of the files.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide a path to the file(s) you want to ingest. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      jsonSchemaExamples: [
        'https://datasets-documentation.s3.eu-west-3.amazonaws.com/http/**.ndjson.gz',
      ],
    }),
  ),
  delimiter: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Delimiter used in the files.',
      jsonSchemaExamples: [','],
    }),
  ),
  skipFirstLines: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description:
        'Number of lines to skip at the start of each file. Only for TabSeparated and TabSeparatedWithNames formats. Can only be set at pipe creation.',
      jsonSchemaExamples: [1],
    }),
  ),
  compression: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['none', 'gzip', 'gz', 'brotli', 'br', 'xz', 'LZMA', 'zstd', 'auto']),
    ).annotate({
      description: 'Compression algorithm used for the files.',
      jsonSchemaExamples: ['auto'],
    }),
  ),
  isContinuous: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If set to true, the pipe will continuously read new files from the source. If set to false, the pipe will read the files only once. New files have to be uploaded lexically order.',
    }),
  ),
  queueUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Queue URL for event-based continuous ingestion. For S3, provide an SQS queue URL. For GCS, provide a Pub/Sub subscription (e.g. projects/{project}/subscriptions/{name}). When provided, files are ingested based on event notifications rather than lexicographical order. Only applicable when isContinuous is true and authentication is not public.',
      jsonSchemaExamples: ['https://sqs.us-east-1.amazonaws.com/123456789012/MyQueue'],
    }),
  ),
  skipInitialLoad: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
    }),
  ),
  startAfter: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
      jsonSchemaExamples: ['events/2026-06-01/'],
    }),
  ),
  authentication: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'IAM_ROLE',
        'IAM_USER',
        'CONNECTION_STRING',
        'SERVICE_ACCOUNT',
        'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
      ]),
    ).annotate({
      description:
        'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyRole'],
    }),
  ),
  connectionString: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
      jsonSchemaExamples: [
        'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
      ],
    }),
  ),
  path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      jsonSchemaExamples: ['data/logs/*.json'],
    }),
  ),
  azureContainerName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
      jsonSchemaExamples: ['mycontainer'],
    }),
  ),
  accessKey: Schema.optionalKey(Schema.Union([MskIamUserSchema, Schema.Null])),
  serviceAccountKey: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Base64-encoded GCP service account JSON key. Required when authentication is SERVICE_ACCOUNT.',
    }),
  ),
})

export type ClickPipePostObjectStorageSource = Schema.Schema.Type<
  typeof ClickPipePostObjectStorageSourceSchema
>

export const ClickPipePatchObjectStorageSourceSchema = Schema.Struct({
  skipInitialLoad: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
    }),
  ),
  startAfter: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
      jsonSchemaExamples: ['events/2026-06-01/'],
    }),
  ),
  authentication: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'IAM_ROLE',
        'IAM_USER',
        'CONNECTION_STRING',
        'SERVICE_ACCOUNT',
        'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
      ]),
    ).annotate({
      description:
        'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyRole'],
    }),
  ),
  connectionString: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
      jsonSchemaExamples: [
        'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
      ],
    }),
  ),
  path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      jsonSchemaExamples: ['data/logs/*.json'],
    }),
  ),
  azureContainerName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
      jsonSchemaExamples: ['mycontainer'],
    }),
  ),
  accessKey: Schema.optionalKey(Schema.Union([MskIamUserSchema, Schema.Null])),
  serviceAccountKey: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Base64-encoded GCP service account JSON key. Required when authentication is SERVICE_ACCOUNT.',
    }),
  ),
})

export type ClickPipePatchObjectStorageSource = Schema.Schema.Type<
  typeof ClickPipePatchObjectStorageSourceSchema
>

export const ClickPipePostgresPipeSettingsSchema = Schema.Struct({
  syncIntervalSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Interval in seconds to sync data from Postgres during CDC replication.',
      jsonSchemaExamples: [60],
    }),
  ),
  pullBatchSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Number of rows to pull in each batch during CDC replication.',
      jsonSchemaExamples: [1000],
    }),
  ),
  publicationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PostgreSQL publication name to use for CDC replication. If not provided, ClickPipes will create one automatically.',
      jsonSchemaExamples: ['clickpipes_publication'],
    }),
  ),
  replicationMode: Schema.optionalKey(
    Schema.Literals(['cdc', 'snapshot', 'cdc_only']).annotate({
      description:
        'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
      jsonSchemaExamples: ['cdc'],
    }),
  ),
  replicationSlotName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PostgreSQL replication slot name. Only valid for "cdc_only" mode. For "cdc" mode, ClickPipes creates the slot automatically.',
      jsonSchemaExamples: ['clickpipes_slot'],
    }),
  ),
  allowNullableColumns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Preserve nullability from Postgres in the destination ClickHouse table. When true, columns without NOT NULL constraints are created as Nullable(...). When false, all columns are non-nullable and NULL values are replaced with the default value for the type. Note: Nullable types have performance overhead in ClickHouse.',
      jsonSchemaExamples: [false],
    }),
  ),
  initialLoadParallelism: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ).annotate({
      description: 'Number of parallel workers to use per table in the initial snapshot phase.',
      jsonSchemaExamples: [4],
    }),
  ),
  snapshotNumRowsPerPartition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1000)).annotate({
      description: 'Number of rows per partition during the snapshot phase.',
      jsonSchemaExamples: [100000],
    }),
  ),
  snapshotNumberOfParallelTables: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ).annotate({
      description: 'Number of tables to snapshot in parallel during the initial load phase.',
      jsonSchemaExamples: [1],
    }),
  ),
  enableFailoverSlots: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable failover support for the replication slot on PG17 and newer. Only applicable when ClickPipes creates the replication slot (i.e., replicationSlotName is NOT provided).',
      jsonSchemaExamples: [false],
    }),
  ),
  deleteOnMerge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable hard delete behavior in ReplacingMergeTree for PostgreSQL DELETE operations.',
      jsonSchemaExamples: [false],
    }),
  ),
  useJsonNativeFormat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Store json and jsonb columns in native ClickHouse JSON format (requires ClickHouse 25.3+). Non-object values are wrapped as {"_value": ...}, and json[]/jsonb[] become Array(JSON). When disabled, JSON data is stored as String. Can only be set at creation. Must be enabled for your organization.',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type ClickPipePostgresPipeSettings = Schema.Schema.Type<
  typeof ClickPipePostgresPipeSettingsSchema
>

export const ClickPipePatchPostgresPipeSettingsSchema = Schema.Struct({
  syncIntervalSeconds: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Interval in seconds to sync data from Postgres during CDC replication.',
      jsonSchemaExamples: [60],
    }),
  ),
  pullBatchSize: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Number of rows to pull in each batch during CDC replication.',
      jsonSchemaExamples: [1000],
    }),
  ),
})

export type ClickPipePatchPostgresPipeSettings = Schema.Schema.Type<
  typeof ClickPipePatchPostgresPipeSettingsSchema
>

export const ClickPipePostgresPipeTableMappingSchema = Schema.Struct({
  sourceSchemaName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PostgreSQL source schema name.',
      jsonSchemaExamples: ['public'],
    }),
  ),
  sourceTable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PostgreSQL source table name.',
      jsonSchemaExamples: ['users'],
    }),
  ),
  targetTable: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_schema_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
      jsonSchemaExamples: ['public_users'],
    }),
  ),
  excludedColumns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'List of column names to exclude from replication. Column names must be unique within this list.',
        jsonSchemaExamples: [['internal_id', 'temp_data']],
      }),
  ),
  useCustomSortingKey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to use a custom sorting key. If true, sortingKeys must be provided. If false or omitted, the default sorting key is the PostgreSQL primary key.',
      jsonSchemaExamples: [false],
    }),
  ),
  sortingKeys: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. Only used when useCustomSortingKey is true. Column names must be unique within this list.',
        jsonSchemaExamples: [['created_at_date', 'event_id']],
      }),
  ),
  tableEngine: Schema.optionalKey(
    Schema.Literals(['MergeTree', 'ReplacingMergeTree', 'Null']).annotate({
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      jsonSchemaExamples: ['ReplacingMergeTree'],
    }),
  ),
  partitionKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Custom partitioning column used for parallel snapshotting. Only beneficial for PostgreSQL 13 (no benefit for PG14+, which supports indexed ctid scans). Must be an indexed column of type: `smallint`, `integer`, `bigint`, `timestamp without time zone`, or `timestamp with time zone`. Unrelated to ClickHouse partitioning.',
      jsonSchemaExamples: ['id'],
    }),
  ),
  partitionByExpr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      jsonSchemaExamples: ['toYYYYMM(created_at)'],
    }),
  ),
})

export type ClickPipePostgresPipeTableMapping = Schema.Schema.Type<
  typeof ClickPipePostgresPipeTableMappingSchema
>

export const ClickPipePatchPostgresPipeRemoveTableMappingSchema = Schema.Struct({
  sourceSchemaName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'PostgreSQL source schema name.',
      jsonSchemaExamples: ['public'],
    }),
  ),
  sourceTable: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'PostgreSQL source table name.',
      jsonSchemaExamples: ['users'],
    }),
  ),
  targetTable: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_schema_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
      jsonSchemaExamples: ['public_users'],
    }),
  ),
  tableEngine: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['MergeTree', 'ReplacingMergeTree', 'Null'])).annotate({
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      jsonSchemaExamples: ['ReplacingMergeTree'],
    }),
  ),
  partitionKey: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Custom partitioning column used for parallel snapshotting. Only beneficial for PostgreSQL 13 (no benefit for PG14+, which supports indexed ctid scans). Must be an indexed column of type: `smallint`, `integer`, `bigint`, `timestamp without time zone`, or `timestamp with time zone`. Unrelated to ClickHouse partitioning.',
      jsonSchemaExamples: ['id'],
    }),
  ),
  partitionByExpr: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      jsonSchemaExamples: ['toYYYYMM(created_at)'],
    }),
  ),
})

export type ClickPipePatchPostgresPipeRemoveTableMapping = Schema.Schema.Type<
  typeof ClickPipePatchPostgresPipeRemoveTableMappingSchema
>

export const ClickPipePostgresSourceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({
      description: 'Type of the Postgres source. Defaults to "postgres" if not specified.',
    }),
  ),
  host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      jsonSchemaExamples: ['my-postgres-server.example.com'],
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ).annotate({ description: 'PostgreSQL server port.', jsonSchemaExamples: [5432] }),
  ),
  database: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PostgreSQL database name to replicate from.',
      jsonSchemaExamples: ['production_db'],
    }),
  ),
  authentication: Schema.optionalKey(
    Schema.Literals(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY']).annotate({
      description:
        'Authentication method for Postgres connection. IAM_ROLE is only available for services on AWS.',
      jsonSchemaExamples: ['IAM_ROLE'],
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
    }),
  ),
  tlsHost: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TLS/SSL host for secure connections.',
      jsonSchemaExamples: ['my-postgres-server.example.com'],
    }),
  ),
  caCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PEM encoded CA certificate to validate the Postgres server certificate.',
      jsonSchemaExamples: ['-----BEGIN CERTIFICATE-----\n...'],
    }),
  ),
  disableTls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable TLS for the Postgres connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  skipCertVerification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  settings: Schema.optionalKey(ClickPipePostgresPipeSettingsSchema),
  tableMappings: Schema.optionalKey(
    Schema.Array(ClickPipePostgresPipeTableMappingSchema).annotate({
      description:
        'List of table mappings defining which PostgreSQL tables to replicate and how they map to ClickHouse tables.',
    }),
  ),
})

export type ClickPipePostgresSource = Schema.Schema.Type<typeof ClickPipePostgresSourceSchema>

export const ClickPipeMutatePostgresSourceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({
      description: 'Type of the Postgres source. Defaults to "postgres" if not specified.',
    }),
  ),
  credentials: Schema.optionalKey(PLAINSchema),
  host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      jsonSchemaExamples: ['my-postgres-server.example.com'],
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ).annotate({ description: 'PostgreSQL server port.', jsonSchemaExamples: [5432] }),
  ),
  database: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PostgreSQL database name to replicate from.',
      jsonSchemaExamples: ['production_db'],
    }),
  ),
  settings: Schema.optionalKey(ClickPipePostgresPipeSettingsSchema),
  authentication: Schema.optionalKey(
    Schema.Literals(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY']).annotate({
      description:
        'Authentication method for Postgres connection. IAM_ROLE is only available for services on AWS.',
      jsonSchemaExamples: ['IAM_ROLE'],
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
    }),
  ),
  tlsHost: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TLS/SSL host for secure connections.',
      jsonSchemaExamples: ['my-postgres-server.example.com'],
    }),
  ),
  caCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PEM encoded CA certificate to validate the Postgres server certificate.',
      jsonSchemaExamples: ['-----BEGIN CERTIFICATE-----\n...'],
    }),
  ),
  disableTls: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Disable TLS for the Postgres connection. Use with caution in production environments. Defaults to false when omitted.',
    jsonSchemaExamples: [false],
  }),
  skipCertVerification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  tableMappings: Schema.optionalKey(
    Schema.Array(ClickPipePostgresPipeTableMappingSchema).annotate({
      description:
        'List of table mappings defining which PostgreSQL tables to replicate and how they map to ClickHouse tables.',
    }),
  ),
})

export type ClickPipeMutatePostgresSource = Schema.Schema.Type<
  typeof ClickPipeMutatePostgresSourceSchema
>

export const ClickPipePatchPostgresSourceSchema = Schema.Struct({
  credentials: Schema.optionalKey(PLAINSchema),
  host: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      jsonSchemaExamples: ['my-postgres-server.example.com'],
    }),
  ),
  port: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ).annotate({ description: 'PostgreSQL server port.', jsonSchemaExamples: [5432] }),
  ),
  database: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'PostgreSQL database name to replicate from.',
      jsonSchemaExamples: ['production_db'],
    }),
  ),
  tlsHost: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'TLS/SSL host for secure connections.',
      jsonSchemaExamples: ['my-postgres-server.example.com'],
    }),
  ),
  caCertificate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'PEM encoded CA certificate to validate the Postgres server certificate.',
      jsonSchemaExamples: ['-----BEGIN CERTIFICATE-----\n...'],
    }),
  ),
  disableTls: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Disable TLS for the Postgres connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  skipCertVerification: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  settings: Schema.optionalKey(ClickPipePatchPostgresPipeSettingsSchema),
  tableMappingsToAdd: Schema.optionalKey(
    Schema.Array(ClickPipePostgresPipeTableMappingSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Table mappings to add to the pipe. Can be an empty array if no tables are being added.',
      }),
  ),
  tableMappingsToRemove: Schema.optionalKey(
    Schema.Array(ClickPipePatchPostgresPipeRemoveTableMappingSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Table mappings to remove from the pipe. Only sourceSchemaName, sourceTable, and targetTable are required for removal.',
      }),
  ),
})

export type ClickPipePatchPostgresSource = Schema.Schema.Type<
  typeof ClickPipePatchPostgresSourceSchema
>

export const ClickPipeMySQLPipeSettingsSchema = Schema.Struct({
  syncIntervalSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Interval in seconds to sync data from MySQL during CDC replication.',
      jsonSchemaExamples: [60],
    }),
  ),
  pullBatchSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Number of rows to pull in each batch during CDC replication.',
      jsonSchemaExamples: [1000],
    }),
  ),
  replicationMode: Schema.Literals(['cdc', 'snapshot', 'cdc_only']).annotate({
    description:
      'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
    jsonSchemaExamples: ['cdc'],
  }),
  replicationMechanism: Schema.optionalKey(
    Schema.Literals(['GTID', 'FILE_POS']).annotate({
      description:
        'MySQL replication mechanism: "GTID" (Global Transaction Identifier) or "FILE_POS" (binary log file and position). Defaults to "GTID" if not specified. MariaDB supports "GTID" only. For "FILE_POS" on MySQL, contact support.',
      jsonSchemaExamples: ['GTID'],
    }),
  ),
  useCompression: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable compression for the MySQL connection.',
      jsonSchemaExamples: [false],
    }),
  ),
  allowNullableColumns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Preserve nullability from MySQL in the destination ClickHouse table. When true, columns without NOT NULL constraints are created as Nullable(...). When false, all columns are non-nullable and NULL values are replaced with the default value for the type. Note: Nullable types have performance overhead in ClickHouse.',
      jsonSchemaExamples: [false],
    }),
  ),
  initialLoadParallelism: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ).annotate({
      description: 'Number of parallel workers to use per table in the initial snapshot phase.',
      jsonSchemaExamples: [4],
    }),
  ),
  snapshotNumRowsPerPartition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1000)).annotate({
      description: 'Number of rows per partition during the snapshot phase.',
      jsonSchemaExamples: [100000],
    }),
  ),
  snapshotNumberOfParallelTables: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ).annotate({
      description: 'Number of tables to snapshot in parallel during the initial load phase.',
      jsonSchemaExamples: [1],
    }),
  ),
  deleteOnMerge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable hard delete behavior in ReplacingMergeTree for MySQL DELETE operations.',
      jsonSchemaExamples: [false],
    }),
  ),
  useJsonNativeFormat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Store JSON columns in native ClickHouse JSON format (requires ClickHouse 25.3+). Non-object values are wrapped as {"_value": ...}. When disabled, JSON data is stored as String. Can only be set at creation. Must be enabled for your organization.',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type ClickPipeMySQLPipeSettings = Schema.Schema.Type<typeof ClickPipeMySQLPipeSettingsSchema>

export const ClickPipePatchMySQLPipeSettingsSchema = Schema.Struct({
  syncIntervalSeconds: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Interval in seconds to sync data from MySQL during CDC replication.',
      jsonSchemaExamples: [60],
    }),
  ),
  pullBatchSize: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Number of rows to pull in each batch during CDC replication.',
      jsonSchemaExamples: [1000],
    }),
  ),
  useCompression: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Enable compression for the MySQL connection.',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type ClickPipePatchMySQLPipeSettings = Schema.Schema.Type<
  typeof ClickPipePatchMySQLPipeSettingsSchema
>

export const ClickPipeMySQLPipeTableMappingSchema = Schema.Struct({
  sourceSchemaName: Schema.String.annotate({
    description: 'MySQL source database name.',
    jsonSchemaExamples: ['my_database'],
  }),
  sourceTable: Schema.String.annotate({
    description: 'MySQL source table name.',
    jsonSchemaExamples: ['users'],
  }),
  targetTable: Schema.String.annotate({
    description:
      'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_database_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
    jsonSchemaExamples: ['my_database_users'],
  }),
  excludedColumns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'List of column names to exclude from replication. Column names must be unique within this list.',
        jsonSchemaExamples: [['internal_id', 'temp_data']],
      }),
  ),
  useCustomSortingKey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to use a custom sorting key. If true, sortingKeys must be provided. If false or omitted, the default sorting key is the MySQL primary key.',
      jsonSchemaExamples: [false],
    }),
  ),
  sortingKeys: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. Only used when useCustomSortingKey is true. Column names must be unique within this list.',
        jsonSchemaExamples: [['created_at_date', 'event_id']],
      }),
  ),
  tableEngine: Schema.optionalKey(
    Schema.Literals(['MergeTree', 'ReplacingMergeTree', 'Null']).annotate({
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      jsonSchemaExamples: ['ReplacingMergeTree'],
    }),
  ),
  partitionKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Custom partitioning column used for parallel snapshotting. Must be an indexed column of an integer, date, datetime or timestamp type. Unrelated to ClickHouse partitioning.',
      jsonSchemaExamples: ['id'],
    }),
  ),
  partitionByExpr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      jsonSchemaExamples: ['toYYYYMM(created_at)'],
    }),
  ),
})

export type ClickPipeMySQLPipeTableMapping = Schema.Schema.Type<
  typeof ClickPipeMySQLPipeTableMappingSchema
>

export const ClickPipePatchMySQLPipeRemoveTableMappingSchema = Schema.Struct({
  sourceSchemaName: Schema.NullOr(Schema.String).annotate({
    description: 'MySQL source database name.',
    jsonSchemaExamples: ['my_database'],
  }),
  sourceTable: Schema.NullOr(Schema.String).annotate({
    description: 'MySQL source table name.',
    jsonSchemaExamples: ['users'],
  }),
  targetTable: Schema.NullOr(Schema.String).annotate({
    description:
      'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_database_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
    jsonSchemaExamples: ['my_database_users'],
  }),
  tableEngine: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['MergeTree', 'ReplacingMergeTree', 'Null'])).annotate({
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      jsonSchemaExamples: ['ReplacingMergeTree'],
    }),
  ),
  partitionKey: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Custom partitioning column used for parallel snapshotting. Must be an indexed column of an integer, date, datetime or timestamp type. Unrelated to ClickHouse partitioning.',
      jsonSchemaExamples: ['id'],
    }),
  ),
  partitionByExpr: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      jsonSchemaExamples: ['toYYYYMM(created_at)'],
    }),
  ),
})

export type ClickPipePatchMySQLPipeRemoveTableMapping = Schema.Schema.Type<
  typeof ClickPipePatchMySQLPipeRemoveTableMappingSchema
>

export const ClickPipeMySQLSourceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'mysql',
        'rdsmysql',
        'auroramysql',
        'cloudsqlmysql',
        'mariadb',
        'rdsmariadb',
      ]),
    ).annotate({ description: 'Type of the MySQL source. Defaults to "mysql" if not specified.' }),
  ),
  host: Schema.String.annotate({
    description:
      'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
    jsonSchemaExamples: ['my-mysql-server.example.com'],
  }),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ).annotate({ description: 'MySQL server port.', jsonSchemaExamples: [3306] }),
  authentication: Schema.optionalKey(
    Schema.Literals(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY']).annotate({
      description:
        'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
      jsonSchemaExamples: ['basic'],
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
    }),
  ),
  tlsHost: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TLS/SSL host for secure connections.',
      jsonSchemaExamples: ['my-mysql-server.example.com'],
    }),
  ),
  caCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PEM encoded CA certificate to validate the MySQL server certificate.',
      jsonSchemaExamples: ['-----BEGIN CERTIFICATE-----\n...'],
    }),
  ),
  disableTls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable TLS for the MySQL connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  skipCertVerification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  serverId: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(4294967295),
    ).annotate({
      description:
        'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
      jsonSchemaExamples: [4242],
    }),
  ),
  settings: ClickPipeMySQLPipeSettingsSchema,
  tableMappings: Schema.Array(ClickPipeMySQLPipeTableMappingSchema).annotate({
    description:
      'List of table mappings defining which MySQL tables to replicate and how they map to ClickHouse tables.',
  }),
})

export type ClickPipeMySQLSource = Schema.Schema.Type<typeof ClickPipeMySQLSourceSchema>

export const ClickPipeMutateMySQLSourceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'mysql',
        'rdsmysql',
        'auroramysql',
        'cloudsqlmysql',
        'mariadb',
        'rdsmariadb',
      ]),
    ).annotate({ description: 'Type of the MySQL source. Defaults to "mysql" if not specified.' }),
  ),
  credentials: Schema.optionalKey(PLAINSchema),
  host: Schema.String.annotate({
    description:
      'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
    jsonSchemaExamples: ['my-mysql-server.example.com'],
  }),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ).annotate({ description: 'MySQL server port.', jsonSchemaExamples: [3306] }),
  settings: ClickPipeMySQLPipeSettingsSchema,
  authentication: Schema.optionalKey(
    Schema.Literals(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY']).annotate({
      description:
        'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
      jsonSchemaExamples: ['basic'],
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
    }),
  ),
  tlsHost: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TLS/SSL host for secure connections.',
      jsonSchemaExamples: ['my-mysql-server.example.com'],
    }),
  ),
  caCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PEM encoded CA certificate to validate the MySQL server certificate.',
      jsonSchemaExamples: ['-----BEGIN CERTIFICATE-----\n...'],
    }),
  ),
  disableTls: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Disable TLS for the MySQL connection. Use with caution in production environments. Defaults to false when omitted.',
    jsonSchemaExamples: [false],
  }),
  skipCertVerification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  serverId: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(4294967295),
    ).annotate({
      description:
        'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
      jsonSchemaExamples: [4242],
    }),
  ),
  tableMappings: Schema.Array(ClickPipeMySQLPipeTableMappingSchema).annotate({
    description:
      'List of table mappings defining which MySQL tables to replicate and how they map to ClickHouse tables.',
  }),
})

export type ClickPipeMutateMySQLSource = Schema.Schema.Type<typeof ClickPipeMutateMySQLSourceSchema>

export const ClickPipePatchMySQLSourceSchema = Schema.Struct({
  credentials: Schema.optionalKey(PLAINSchema),
  host: Schema.NullOr(Schema.String).annotate({
    description:
      'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
    jsonSchemaExamples: ['my-mysql-server.example.com'],
  }),
  port: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ).annotate({ description: 'MySQL server port.', jsonSchemaExamples: [3306] }),
  authentication: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY']),
    ).annotate({
      description:
        'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
      jsonSchemaExamples: ['basic'],
    }),
  ),
  iamRole: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      jsonSchemaExamples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
    }),
  ),
  tlsHost: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'TLS/SSL host for secure connections.',
      jsonSchemaExamples: ['my-mysql-server.example.com'],
    }),
  ),
  caCertificate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'PEM encoded CA certificate to validate the MySQL server certificate.',
      jsonSchemaExamples: ['-----BEGIN CERTIFICATE-----\n...'],
    }),
  ),
  disableTls: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Disable TLS for the MySQL connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  skipCertVerification: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  serverId: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(4294967295),
      ),
    ).annotate({
      description:
        'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
      jsonSchemaExamples: [4242],
    }),
  ),
  settings: Schema.optionalKey(ClickPipePatchMySQLPipeSettingsSchema),
  tableMappingsToAdd: Schema.optionalKey(
    Schema.Array(ClickPipeMySQLPipeTableMappingSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Table mappings to add to the pipe. Can be an empty array if no tables are being added.',
      }),
  ),
  tableMappingsToRemove: Schema.optionalKey(
    Schema.Array(ClickPipePatchMySQLPipeRemoveTableMappingSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Table mappings to remove from the pipe. Only sourceSchemaName, sourceTable, and targetTable are required for removal.',
      }),
  ),
})

export type ClickPipePatchMySQLSource = Schema.Schema.Type<typeof ClickPipePatchMySQLSourceSchema>

export const ClickPipeBigQueryPipeSettingsSchema = Schema.Struct({
  replicationMode: Schema.String.annotate({
    description:
      'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
    jsonSchemaExamples: ['cdc'],
  }),
  replicationMethod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How changes are captured from BigQuery. "query_based" polls each table using a watermark timestamp column, "events_based" reads the BigQuery change history using the APPENDS or CHANGES table function. Required for "cdc" and "cdc_only" replication modes and not allowed for "snapshot".',
      jsonSchemaExamples: ['query_based'],
    }),
  ),
  syncIntervalSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Interval in seconds between CDC syncs. Not allowed for "snapshot" replication mode.',
      jsonSchemaExamples: [60],
    }),
  ),
  queryCdcPullSyncParallelism: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Number of tables pulled in parallel during a CDC sync. Not allowed for "snapshot" replication mode.',
      jsonSchemaExamples: [4],
    }),
  ),
  syncDelaySeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Each CDC sync reads data only up to now minus this delay, giving recently written rows time to become visible in BigQuery. Increase it if your tables are loaded via batch jobs or Google Cloud Dataflow; if set too low, late-visible rows may be skipped. Not allowed for "snapshot" replication mode.',
      jsonSchemaExamples: [60],
    }),
  ),
  pullWindowSizeSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Maximum amount of time one pull (query) can cover. Applies when the pipe has fallen behind, e.g. on the first CDC sync or when resuming after a pause: with a 6 hour limit, a pipe that is 3 days behind catches up in 12 smaller pulls instead of one large query. If a pull fails, only that pull is retried. Not allowed for "snapshot" replication mode.',
      jsonSchemaExamples: [86400],
    }),
  ),
  syncCron: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Standard 5-field cron expression (or a descriptor such as "@hourly") that schedules CDC syncs, e.g. "0 * * * *" to sync every hour sharp. Evaluated in UTC unless prefixed with "CRON_TZ=<zone>". Must not fire more than once a minute. Syncs run on this schedule instead of every syncIntervalSeconds, so the two cannot both be set. Not allowed for "snapshot" replication mode.',
      jsonSchemaExamples: ['0 * * * *'],
    }),
  ),
  allowNullableColumns: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow nullable columns in the destination table.' }),
  ),
  initialLoadParallelism: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ).annotate({ description: 'Number of parallel workers during initial load.' }),
  ),
  snapshotNumRowsPerPartition: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of rows to snapshot per partition.' }),
  ),
  snapshotNumberOfParallelTables: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ).annotate({ description: 'Number of parallel tables to snapshot.' }),
  ),
})

export type ClickPipeBigQueryPipeSettings = Schema.Schema.Type<
  typeof ClickPipeBigQueryPipeSettingsSchema
>

export const ClickPipeBigQueryPipeTableMappingSchema = Schema.Struct({
  sourceDatasetName: Schema.String.annotate({ description: 'Source BigQuery dataset name.' }),
  sourceTable: Schema.String.annotate({ description: 'Source table name.' }),
  targetTable: Schema.String.annotate({ description: 'Target ClickHouse table name.' }),
  excludedColumns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Columns to exclude from the target table.',
    }),
  ),
  useCustomSortingKey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to use a custom sorting key for the target table.',
    }),
  ),
  sortingKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Ordered list of columns to use as sorting key for the target table.',
    }),
  ),
  tableEngine: Schema.optionalKey(
    Schema.Literals(['MergeTree', 'ReplacingMergeTree', 'Null']).annotate({
      description: 'Table engine to use for the target table.',
    }),
  ),
  queryCdcWatermarkColumn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Source column of type TIMESTAMP used as the CDC watermark. Required for every table when replicationMethod is "query_based"; not allowed otherwise.',
    }),
  ),
  eventsFunction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'BigQuery table function used to read changes: "appends" (newly appended rows) or "changes" (all row changes). Required for every table when replicationMethod is "events_based"; not allowed otherwise.',
      jsonSchemaExamples: ['appends'],
    }),
  ),
})

export type ClickPipeBigQueryPipeTableMapping = Schema.Schema.Type<
  typeof ClickPipeBigQueryPipeTableMappingSchema
>

export const ClickPipeBigQueryServiceAccountSourceSchema = Schema.Struct({
  snapshotStagingPath: Schema.String.annotate({
    description:
      'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
  }),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: Schema.Array(ClickPipeBigQueryPipeTableMappingSchema).annotate({
    description: 'Table mappings for BigQuery pipe.',
  }),
  authentication: Schema.Literal('SERVICE_ACCOUNT').annotate({
    description: 'Authenticated with a Google Cloud service account JSON key.',
  }),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'GCP project ID that owns the BigQuery resources.',
      jsonSchemaExamples: ['my-gcp-project'],
    }),
  ),
})

export type ClickPipeBigQueryServiceAccountSource = Schema.Schema.Type<
  typeof ClickPipeBigQueryServiceAccountSourceSchema
>

export const ClickPipeBigQueryWorkloadIdentitySourceSchema = Schema.Struct({
  snapshotStagingPath: Schema.String.annotate({
    description:
      'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
  }),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: Schema.Array(ClickPipeBigQueryPipeTableMappingSchema).annotate({
    description: 'Table mappings for BigQuery pipe.',
  }),
  authentication: Schema.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY').annotate({
    description:
      'Authenticated with the ClickPipes service tenant identity. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
  }),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GCP project ID that owns the BigQuery resources. Older pipes created outside OpenAPI may omit this field.',
      jsonSchemaExamples: ['my-gcp-project'],
    }),
  ),
})

export type ClickPipeBigQueryWorkloadIdentitySource = Schema.Schema.Type<
  typeof ClickPipeBigQueryWorkloadIdentitySourceSchema
>

export const ClickPipeBigQuerySourceSchema = Schema.Union([
  ClickPipeBigQueryServiceAccountSourceSchema,
  ClickPipeBigQueryWorkloadIdentitySourceSchema,
])

export type ClickPipeBigQuerySource = Schema.Schema.Type<typeof ClickPipeBigQuerySourceSchema>

export const ClickPipePostBigQueryServiceAccountSourceSchema = Schema.StructWithRest(
  Schema.Struct({
    snapshotStagingPath: Schema.String.annotate({
      description:
        'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    }),
    settings: ClickPipeBigQueryPipeSettingsSchema,
    tableMappings: Schema.Array(ClickPipeBigQueryPipeTableMappingSchema).annotate({
      description: 'Table mappings for BigQuery pipe.',
    }),
    authentication: Schema.optionalKey(
      Schema.Literal('SERVICE_ACCOUNT').annotate({
        description:
          'Authenticate with a Google Cloud service account JSON key. Defaults to SERVICE_ACCOUNT when omitted.',
      }),
    ),
    projectId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'GCP project ID that owns the BigQuery resources.',
        jsonSchemaExamples: ['my-gcp-project'],
      }),
    ),
    credentials: ServiceAccountSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'snapshotStagingPath',
        'settings',
        'tableMappings',
        'authentication',
        'projectId',
        'credentials',
      ].includes(key),
    ),
  ),
)

export type ClickPipePostBigQueryServiceAccountSource = Schema.Schema.Type<
  typeof ClickPipePostBigQueryServiceAccountSourceSchema
>

export const ClickPipePostBigQueryWorkloadIdentitySourceSchema = Schema.StructWithRest(
  Schema.Struct({
    snapshotStagingPath: Schema.String.annotate({
      description:
        'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    }),
    settings: ClickPipeBigQueryPipeSettingsSchema,
    tableMappings: Schema.Array(ClickPipeBigQueryPipeTableMappingSchema).annotate({
      description: 'Table mappings for BigQuery pipe.',
    }),
    authentication: Schema.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY').annotate({
      description:
        'Authenticate with the ClickPipes service tenant identity. Customer credentials must not be provided. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
      jsonSchemaExamples: ['SERVICE_ACCOUNT_WORKLOAD_IDENTITY'],
    }),
    projectId: Schema.String.annotate({
      description: 'GCP project ID that owns the BigQuery resources.',
      jsonSchemaExamples: ['my-gcp-project'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['snapshotStagingPath', 'settings', 'tableMappings', 'authentication', 'projectId'].includes(
        key,
      ),
    ),
  ),
)

export type ClickPipePostBigQueryWorkloadIdentitySource = Schema.Schema.Type<
  typeof ClickPipePostBigQueryWorkloadIdentitySourceSchema
>

export const ClickPipeMutateBigQuerySourceSchema = Schema.Union([
  ClickPipePostBigQueryServiceAccountSourceSchema,
  ClickPipePostBigQueryWorkloadIdentitySourceSchema,
])

export type ClickPipeMutateBigQuerySource = Schema.Schema.Type<
  typeof ClickPipeMutateBigQuerySourceSchema
>

export const ClickPipeMongoDBPipeSettingsSchema = Schema.Struct({
  syncIntervalSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Interval in seconds to sync data from MongoDB during CDC replication.',
      jsonSchemaExamples: [60],
    }),
  ),
  pullBatchSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Number of rows to pull in each batch during CDC replication.',
      jsonSchemaExamples: [100000],
    }),
  ),
  replicationMode: Schema.Literals(['cdc', 'snapshot', 'cdc_only']).annotate({
    description:
      'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
    jsonSchemaExamples: ['cdc'],
  }),
  initialLoadParallelism: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ).annotate({
      description:
        'Number of parallel workers to use per collection in the initial snapshot phase.',
      jsonSchemaExamples: [4],
    }),
  ),
  snapshotNumRowsPerPartition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1000)).annotate({
      description: 'Number of rows per partition during the snapshot phase.',
      jsonSchemaExamples: [100000],
    }),
  ),
  snapshotNumberOfParallelTables: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ).annotate({
      description: 'Number of collections to snapshot in parallel during the initial load phase.',
      jsonSchemaExamples: [1],
    }),
  ),
  deleteOnMerge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable hard delete behavior in ReplacingMergeTree for MongoDB DELETE operations.',
      jsonSchemaExamples: [false],
    }),
  ),
  useJsonNativeFormat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Store JSON values in native ClickHouse JSON format. When disabled, JSON data is stored as String.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type ClickPipeMongoDBPipeSettings = Schema.Schema.Type<
  typeof ClickPipeMongoDBPipeSettingsSchema
>

export const ClickPipePatchMongoDBPipeSettingsSchema = Schema.Struct({
  syncIntervalSeconds: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Interval in seconds to sync data from MongoDB during CDC replication.',
      jsonSchemaExamples: [60],
    }),
  ),
  pullBatchSize: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Number of rows to pull in each batch during CDC replication.',
      jsonSchemaExamples: [100000],
    }),
  ),
})

export type ClickPipePatchMongoDBPipeSettings = Schema.Schema.Type<
  typeof ClickPipePatchMongoDBPipeSettingsSchema
>

export const ClickPipeMongoDBPipeColumnSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Top-level document field name.',
    jsonSchemaExamples: ['amount'],
  }),
  type: Schema.String.annotate({
    description:
      'ClickHouse type the field is replicated as. Must be a valid ClickHouse column type supported by structured ingestion.',
    jsonSchemaExamples: ['Float64'],
  }),
})

export type ClickPipeMongoDBPipeColumn = Schema.Schema.Type<typeof ClickPipeMongoDBPipeColumnSchema>

export const ClickPipeMongoDBStructuredIngestionSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description:
      'Replicate the collection into typed ClickHouse columns instead of a single JSON document column.',
    jsonSchemaExamples: [true],
  }),
  dropUnexpectedValues: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "When true, values that don't fit their column are reported with only the field name and reason, without the value.",
    jsonSchemaExamples: [false],
  }),
  columns: Schema.optionalKey(
    Schema.Array(ClickPipeMongoDBPipeColumnSchema).annotate({
      description:
        'Typed columns of the collection, taken as provided. When omitted, the columns are inferred from a sample of the collection documents. The _id document is always replicated and uses String type.',
    }),
  ),
  excludedColumns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'Names of columns, provided or inferred, to leave out of replication. Names that match no column are ignored. Column names must be unique within this list.',
        jsonSchemaExamples: [['internal_notes']],
      }),
  ),
  sortingKeys: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. When omitted, the sorting key is the _id document key.',
        jsonSchemaExamples: [['_id', 'created_at']],
      }),
  ),
  partitionByExpr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      jsonSchemaExamples: ['toYYYYMM(created_at)'],
    }),
  ),
})

export type ClickPipeMongoDBStructuredIngestion = Schema.Schema.Type<
  typeof ClickPipeMongoDBStructuredIngestionSchema
>

export const ClickPipeMongoDBTableConfigSchema = Schema.Struct({
  persistDeletedDocuments: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Persist the full document as it was right before it was deleted, instead of only its _id. Requires changeStreamPreAndPostImages to be enabled on the source collection.',
    jsonSchemaExamples: [false],
  }),
})

export type ClickPipeMongoDBTableConfig = Schema.Schema.Type<
  typeof ClickPipeMongoDBTableConfigSchema
>

export const ClickPipeMongoDBPipeTableMappingSchema = Schema.Struct({
  sourceDatabaseName: Schema.String.annotate({
    description: 'MongoDB source database name.',
    jsonSchemaExamples: ['mydb'],
  }),
  sourceCollection: Schema.String.annotate({
    description: 'MongoDB source collection name.',
    jsonSchemaExamples: ['users'],
  }),
  targetTable: Schema.String.annotate({
    description:
      'ClickHouse target table name. The table will be created automatically if it does not exist.',
    jsonSchemaExamples: ['mydb_users'],
  }),
  tableEngine: Schema.optionalKey(
    Schema.Literals(['MergeTree', 'ReplacingMergeTree', 'Null']).annotate({
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      jsonSchemaExamples: ['ReplacingMergeTree'],
    }),
  ),
  structuredIngestion: Schema.optionalKey(ClickPipeMongoDBStructuredIngestionSchema),
  mongoConfig: Schema.optionalKey(ClickPipeMongoDBTableConfigSchema),
})

export type ClickPipeMongoDBPipeTableMapping = Schema.Schema.Type<
  typeof ClickPipeMongoDBPipeTableMappingSchema
>

export const ClickPipePatchMongoDBPipeRemoveTableMappingSchema = Schema.Struct({
  sourceDatabaseName: Schema.NullOr(Schema.String).annotate({
    description: 'MongoDB source database name.',
    jsonSchemaExamples: ['mydb'],
  }),
  sourceCollection: Schema.NullOr(Schema.String).annotate({
    description: 'MongoDB source collection name.',
    jsonSchemaExamples: ['users'],
  }),
  targetTable: Schema.NullOr(Schema.String).annotate({
    description:
      'ClickHouse target table name. The table will be created automatically if it does not exist.',
    jsonSchemaExamples: ['mydb_users'],
  }),
  tableEngine: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['MergeTree', 'ReplacingMergeTree', 'Null'])).annotate({
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      jsonSchemaExamples: ['ReplacingMergeTree'],
    }),
  ),
})

export type ClickPipePatchMongoDBPipeRemoveTableMapping = Schema.Schema.Type<
  typeof ClickPipePatchMongoDBPipeRemoveTableMappingSchema
>

export const ClickPipeMongoDBSourceSchema = Schema.Struct({
  uri: Schema.String.annotate({
    description:
      'MongoDB connection URI. Supports both standard URIs (mongodb://...) and SRV URIs (mongodb+srv://...). Embedded credentials are redacted from API responses, so the returned value can differ from what was submitted.',
    jsonSchemaExamples: ['mongodb+srv://cluster0.example.mongodb.net/mydb'],
  }),
  readPreference: Schema.Literals([
    'primary',
    'primaryPreferred',
    'secondary',
    'secondaryPreferred',
    'nearest',
  ]).annotate({
    description: 'MongoDB read preference for replica set reads.',
    jsonSchemaExamples: ['secondaryPreferred'],
  }),
  tlsHost: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TLS/SSL host for secure connections.',
      jsonSchemaExamples: ['cluster0.example.mongodb.net'],
    }),
  ),
  disableTls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
      jsonSchemaExamples: [false],
    }),
  ),
  skipCertVerification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  caCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PEM encoded CA certificate to validate the MongoDB server certificate.',
      jsonSchemaExamples: ['-----BEGIN CERTIFICATE-----\n...'],
    }),
  ),
  settings: Schema.optionalKey(ClickPipeMongoDBPipeSettingsSchema),
  tableMappings: Schema.optionalKey(
    Schema.Array(ClickPipeMongoDBPipeTableMappingSchema).annotate({
      description:
        'List of collection mappings defining which MongoDB collections to replicate and how they map to ClickHouse tables.',
    }),
  ),
})

export type ClickPipeMongoDBSource = Schema.Schema.Type<typeof ClickPipeMongoDBSourceSchema>

export const ClickPipeMutateMongoDBSourceSchema = Schema.Struct({
  credentials: Schema.optionalKey(PLAINSchema),
  uri: Schema.String.annotate({
    description:
      'MongoDB connection URI. Supports both standard URIs (mongodb://...) and SRV URIs (mongodb+srv://...). Embedded credentials are redacted from API responses, so the returned value can differ from what was submitted.',
    jsonSchemaExamples: ['mongodb+srv://cluster0.example.mongodb.net/mydb'],
  }),
  readPreference: Schema.Literals([
    'primary',
    'primaryPreferred',
    'secondary',
    'secondaryPreferred',
    'nearest',
  ]).annotate({
    description: 'MongoDB read preference for replica set reads.',
    jsonSchemaExamples: ['secondaryPreferred'],
  }),
  tlsHost: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TLS/SSL host for secure connections.',
      jsonSchemaExamples: ['cluster0.example.mongodb.net'],
    }),
  ),
  disableTls: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
    jsonSchemaExamples: [false],
  }),
  skipCertVerification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  caCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PEM encoded CA certificate to validate the MongoDB server certificate.',
      jsonSchemaExamples: ['-----BEGIN CERTIFICATE-----\n...'],
    }),
  ),
  settings: ClickPipeMongoDBPipeSettingsSchema,
  tableMappings: Schema.Array(ClickPipeMongoDBPipeTableMappingSchema).annotate({
    description:
      'List of collection mappings defining which MongoDB collections to replicate and how they map to ClickHouse tables.',
  }),
})

export type ClickPipeMutateMongoDBSource = Schema.Schema.Type<
  typeof ClickPipeMutateMongoDBSourceSchema
>

export const ClickPipePatchMongoDBSourceSchema = Schema.Struct({
  credentials: Schema.optionalKey(PLAINSchema),
  uri: Schema.NullOr(Schema.String).annotate({
    description:
      'MongoDB connection URI (mongodb:// or mongodb+srv://). Credentials are redacted in responses; a masked value is never saved as a credential, so a real credential equal to [REDACTED] cannot be set. To change the connection, send the full URI with real credentials; omit this field or resend the redacted value to leave it unchanged.',
    jsonSchemaExamples: ['mongodb+srv://cluster0.example.mongodb.net/mydb'],
  }),
  readPreference: Schema.NullOr(
    Schema.Literals(['primary', 'primaryPreferred', 'secondary', 'secondaryPreferred', 'nearest']),
  ).annotate({
    description: 'MongoDB read preference for replica set reads.',
    jsonSchemaExamples: ['secondaryPreferred'],
  }),
  tlsHost: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'TLS/SSL host for secure connections.',
      jsonSchemaExamples: ['cluster0.example.mongodb.net'],
    }),
  ),
  disableTls: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
      jsonSchemaExamples: [false],
    }),
  ),
  skipCertVerification: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
      jsonSchemaExamples: [false],
    }),
  ),
  caCertificate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'PEM encoded CA certificate to validate the MongoDB server certificate.',
      jsonSchemaExamples: ['-----BEGIN CERTIFICATE-----\n...'],
    }),
  ),
  settings: Schema.optionalKey(ClickPipePatchMongoDBPipeSettingsSchema),
  tableMappingsToAdd: Schema.optionalKey(
    Schema.Array(ClickPipeMongoDBPipeTableMappingSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Collection mappings to add to the pipe. Can be an empty array if no collections are being added.',
      }),
  ),
  tableMappingsToRemove: Schema.optionalKey(
    Schema.Array(ClickPipePatchMongoDBPipeRemoveTableMappingSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Collection mappings to remove from the pipe. Only sourceDatabaseName, sourceCollection, and targetTable are required for removal.',
      }),
  ),
})

export type ClickPipePatchMongoDBSource = Schema.Schema.Type<
  typeof ClickPipePatchMongoDBSourceSchema
>

export const ClickPipePubSubSourceSchema = Schema.Struct({
  format: Schema.Literals(['JSONEachRow', 'Avro', 'Protobuf']).annotate({
    description:
      'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
    jsonSchemaExamples: ['JSONEachRow'],
  }),
  projectId: Schema.String.annotate({
    description: 'GCP project ID that owns the Pub/Sub topic.',
    jsonSchemaExamples: ['my-gcp-project'],
  }),
  topic: Schema.String.annotate({
    description: 'Pub/Sub topic name (not the fully-qualified path).',
    jsonSchemaExamples: ['my-topic'],
  }),
  authentication: Schema.Literals([
    'SERVICE_ACCOUNT',
    'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
  ]).annotate({
    description:
      'Authentication method to use with GCP Pub/Sub. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
    jsonSchemaExamples: ['SERVICE_ACCOUNT'],
  }),
  seekType: Schema.Literals(['latest', 'earliest', 'timestamp']).annotate({
    description:
      'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
    jsonSchemaExamples: ['earliest'],
  }),
  seekTimestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
      jsonSchemaExamples: ['2026-04-10T12:00:00Z'],
    }),
  ),
  filter: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
    }),
  ),
  enableOrdering: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
    }),
  ),
  ackDeadline: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(600),
      ),
    ).annotate({
      description: 'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
    }),
  ),
})

export type ClickPipePubSubSource = Schema.Schema.Type<typeof ClickPipePubSubSourceSchema>

export const ClickPipePostPubSubServiceAccountSourceSchema = Schema.StructWithRest(
  Schema.Struct({
    format: Schema.Literals(['JSONEachRow', 'Avro', 'Protobuf']).annotate({
      description:
        'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
      jsonSchemaExamples: ['JSONEachRow'],
    }),
    projectId: Schema.String.annotate({
      description: 'GCP project ID that owns the Pub/Sub topic.',
      jsonSchemaExamples: ['my-gcp-project'],
    }),
    topic: Schema.String.annotate({
      description: 'Pub/Sub topic name (not the fully-qualified path).',
      jsonSchemaExamples: ['my-topic'],
    }),
    authentication: Schema.Literal('SERVICE_ACCOUNT').annotate({
      description: 'Authenticate with a GCP service account JSON key.',
      jsonSchemaExamples: ['SERVICE_ACCOUNT'],
    }),
    seekType: Schema.Literals(['latest', 'earliest', 'timestamp']).annotate({
      description:
        'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
      jsonSchemaExamples: ['earliest'],
    }),
    seekTimestamp: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
        jsonSchemaExamples: ['2026-04-10T12:00:00Z'],
      }),
    ),
    filter: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ).annotate({
        description:
          'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
      }),
    ),
    enableOrdering: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
      }),
    ),
    ackDeadline: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(10),
          Schema.isLessThanOrEqualTo(600),
        ),
      ).annotate({
        description:
          'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
      }),
    ),
    serviceAccountKey: ServiceAccountSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'format',
        'projectId',
        'topic',
        'authentication',
        'seekType',
        'seekTimestamp',
        'filter',
        'enableOrdering',
        'ackDeadline',
        'serviceAccountKey',
      ].includes(key),
    ),
  ),
)

export type ClickPipePostPubSubServiceAccountSource = Schema.Schema.Type<
  typeof ClickPipePostPubSubServiceAccountSourceSchema
>

export const ClickPipePostPubSubWorkloadIdentitySourceSchema = Schema.StructWithRest(
  Schema.Struct({
    format: Schema.Literals(['JSONEachRow', 'Avro', 'Protobuf']).annotate({
      description:
        'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
      jsonSchemaExamples: ['JSONEachRow'],
    }),
    projectId: Schema.String.annotate({
      description: 'GCP project ID that owns the Pub/Sub topic.',
      jsonSchemaExamples: ['my-gcp-project'],
    }),
    topic: Schema.String.annotate({
      description: 'Pub/Sub topic name (not the fully-qualified path).',
      jsonSchemaExamples: ['my-topic'],
    }),
    authentication: Schema.Literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY').annotate({
      description:
        'SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
      jsonSchemaExamples: ['SERVICE_ACCOUNT_WORKLOAD_IDENTITY'],
    }),
    seekType: Schema.Literals(['latest', 'earliest', 'timestamp']).annotate({
      description:
        'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
      jsonSchemaExamples: ['earliest'],
    }),
    seekTimestamp: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
        jsonSchemaExamples: ['2026-04-10T12:00:00Z'],
      }),
    ),
    filter: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ).annotate({
        description:
          'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
      }),
    ),
    enableOrdering: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
      }),
    ),
    ackDeadline: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(10),
          Schema.isLessThanOrEqualTo(600),
        ),
      ).annotate({
        description:
          'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'format',
        'projectId',
        'topic',
        'authentication',
        'seekType',
        'seekTimestamp',
        'filter',
        'enableOrdering',
        'ackDeadline',
      ].includes(key),
    ),
  ),
)

export type ClickPipePostPubSubWorkloadIdentitySource = Schema.Schema.Type<
  typeof ClickPipePostPubSubWorkloadIdentitySourceSchema
>

export const ClickPipePostPubSubSourceSchema = Schema.Union([
  ClickPipePostPubSubServiceAccountSourceSchema,
  ClickPipePostPubSubWorkloadIdentitySourceSchema,
])

export type ClickPipePostPubSubSource = Schema.Schema.Type<typeof ClickPipePostPubSubSourceSchema>

export const ClickPipePatchPubSubSourceSchema = Schema.Struct({
  authentication: Schema.NullOr(
    Schema.Literals(['SERVICE_ACCOUNT', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY']),
  ).annotate({
    description:
      'Authentication method to use with GCP Pub/Sub. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
    jsonSchemaExamples: ['SERVICE_ACCOUNT'],
  }),
  ackDeadline: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(600),
      ),
    ).annotate({
      description: 'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
    }),
  ),
  serviceAccountKey: Schema.optionalKey(Schema.Union([ServiceAccountSchema, Schema.Null])),
})

export type ClickPipePatchPubSubSource = Schema.Schema.Type<typeof ClickPipePatchPubSubSourceSchema>

export const ClickPipesGcpWorkloadIdentityContextSchema = Schema.Struct({
  supported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the ClickPipes deployment supports GCP workload identity, which is in Beta. The principal field identifies the GCP service account used for source access.',
    }),
  ),
  ready: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether the service tenant identity is ready for workload identity authentication.',
    }),
  ),
  principal: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'GCP service account used by ClickPipes for workload identity authentication. Grant this service account access to customer source resources.',
      jsonSchemaExamples: ['ch-deadbeef@clickpipes-development.iam.gserviceaccount.com'],
    }),
  ),
})

export type ClickPipesGcpWorkloadIdentityContext = Schema.Schema.Type<
  typeof ClickPipesGcpWorkloadIdentityContextSchema
>

export const ClickPipesServiceContextSchema = Schema.Struct({
  gcpWorkloadIdentity: Schema.optionalKey(ClickPipesGcpWorkloadIdentityContextSchema),
})

export type ClickPipesServiceContext = Schema.Schema.Type<typeof ClickPipesServiceContextSchema>

export const ClickPipeScalingSchema = Schema.Struct({
  replicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(40),
    ).annotate({ description: 'Desired number of replicas. Only for scalable pipes.' }),
  ),
  concurrency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Desired number of concurrency. Only for S3 pipes. If set to 0, concurrency is auto-scaled based on the cluster memory.',
      jsonSchemaDeprecated: true,
    }),
  ),
  replicaCpuMillicores: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(125),
      Schema.isLessThanOrEqualTo(2000),
    ).annotate({ description: 'CPU in millicores for each replica. Only for streaming pipes.' }),
  ),
  replicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.5), Schema.isLessThanOrEqualTo(8)).annotate(
      { description: 'Memory in GB for each replica. Only for streaming pipes.' },
    ),
  ),
})

export type ClickPipeScaling = Schema.Schema.Type<typeof ClickPipeScalingSchema>

export const ClickPipeSourceSchema = Schema.Struct({
  kafka: Schema.optionalKey(Schema.Union([ClickPipeKafkaSourceSchema, Schema.Null])),
  objectStorage: Schema.optionalKey(
    Schema.Union([ClickPipeObjectStorageSourceSchema, Schema.Null]),
  ),
  kinesis: Schema.optionalKey(Schema.Union([ClickPipeKinesisSourceSchema, Schema.Null])),
  pubsub: Schema.optionalKey(Schema.Union([ClickPipePubSubSourceSchema, Schema.Null])),
  postgres: Schema.optionalKey(Schema.Union([ClickPipePostgresSourceSchema, Schema.Null])),
  mysql: Schema.optionalKey(Schema.Union([ClickPipeMySQLSourceSchema, Schema.Null])),
  bigquery: Schema.optionalKey(Schema.Union([ClickPipeBigQuerySourceSchema, Schema.Null])),
  mongodb: Schema.optionalKey(Schema.Union([ClickPipeMongoDBSourceSchema, Schema.Null])),
})

export type ClickPipeSource = Schema.Schema.Type<typeof ClickPipeSourceSchema>

export const ClickPipeDestinationColumnSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the column.' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of the column.' })),
})

export type ClickPipeDestinationColumn = Schema.Schema.Type<typeof ClickPipeDestinationColumnSchema>

export const ClickPipeDestinationTableEngineSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['MergeTree', 'ReplacingMergeTree', 'SummingMergeTree', 'Null']).annotate({
      description: 'Engine type of the destination table.',
    }),
  ),
  versionColumnId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Column name to use as version for ReplacingMergeTree engine.',
    }),
  ),
  columnIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Column names to sum for SummingMergeTree engine.',
    }),
  ),
})

export type ClickPipeDestinationTableEngine = Schema.Schema.Type<
  typeof ClickPipeDestinationTableEngineSchema
>

export const ClickPipeDestinationTableDefinitionSchema = Schema.Struct({
  engine: Schema.optionalKey(ClickPipeDestinationTableEngineSchema),
  sortingKey: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Sorting key of the destination table. An entry that matches the name of a column declared in `columns` is used as that column. Any other entry is used as a SQL expression, for example a JSON sub-path such as `payload.workspace_id`. Entries must not contain commas, and every component must be non-Nullable.',
    }),
  ),
  partitionBy: Schema.optionalKey(
    Schema.String.annotate({ description: 'Partition key SQL expression.' }),
  ),
  primaryKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Primary key of SQL expression.' }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'TTL SQL expression of the destination table.',
      jsonSchemaExamples: ['toDateTime(event_time) + INTERVAL 30 DAY'],
    }),
  ),
})

export type ClickPipeDestinationTableDefinition = Schema.Schema.Type<
  typeof ClickPipeDestinationTableDefinitionSchema
>

export const ClickPipeDestinationSchema = Schema.Struct({
  database: Schema.optionalKey(Schema.String.annotate({ description: 'Destination database.' })),
  table: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    }),
  ),
  managedTable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Is the table managed by ClickPipes? Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    }),
  ),
  tableDefinition: Schema.optionalKey(ClickPipeDestinationTableDefinitionSchema),
  columns: Schema.optionalKey(
    Schema.Array(ClickPipeDestinationColumnSchema).annotate({
      description:
        'Columns of the destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    }),
  ),
})

export type ClickPipeDestination = Schema.Schema.Type<typeof ClickPipeDestinationSchema>

export const ClickPipeFieldMappingSchema = Schema.Struct({
  sourceField: Schema.optionalKey(Schema.String.annotate({ description: 'Source field name.' })),
  destinationField: Schema.optionalKey(
    Schema.String.annotate({ description: 'Destination field name.' }),
  ),
})

export type ClickPipeFieldMapping = Schema.Schema.Type<typeof ClickPipeFieldMappingSchema>

export const ClickPipeSettingsSchema = Schema.Struct({
  streaming_max_insert_wait_ms: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(500),
        Schema.isLessThanOrEqualTo(60000),
      ),
    ).annotate({
      description:
        'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
      jsonSchemaExamples: [5000],
    }),
  ),
  object_storage_concurrency: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(35),
      ),
    ).annotate({
      description: 'Object storage concurrency. Number of concurrent file processing threads',
      jsonSchemaExamples: [1],
    }),
  ),
  object_storage_polling_interval_ms: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(100),
        Schema.isLessThanOrEqualTo(3600000),
      ),
    ).annotate({
      description:
        'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
      jsonSchemaExamples: [30000],
    }),
  ),
  object_storage_max_insert_bytes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(524288000),
        Schema.isLessThanOrEqualTo(10737418240),
      ),
    ).annotate({
      description: 'Max insert bytes. Number of bytes to process in a single insert batch',
      jsonSchemaExamples: [10737418240],
    }),
  ),
  object_storage_max_file_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(10000),
      ),
    ).annotate({
      description: 'Max file count. Maximum number of files to process in a single insert batch',
      jsonSchemaExamples: [100],
    }),
  ),
  object_storage_max_file_size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1048576),
      Schema.isLessThanOrEqualTo(536870912000),
    ).annotate({
      description:
        'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
      jsonSchemaExamples: [10737418240],
    }),
  ),
  clickhouse_max_threads: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(64),
      ),
    ).annotate({
      description: 'Max threads. Maximum number of concurrent threads for file processing',
      jsonSchemaExamples: [8],
    }),
  ),
  clickhouse_max_insert_threads: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(16),
      ),
    ).annotate({
      description: 'Max insert threads. Maximum number of concurrent insert threads',
      jsonSchemaExamples: [1],
    }),
  ),
  clickhouse_min_insert_block_size_bytes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(10737418240),
      ),
    ).annotate({
      description: 'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
      jsonSchemaExamples: [1073741824],
    }),
  ),
  clickhouse_max_download_threads: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32),
      ),
    ).annotate({
      description: 'Max download threads. Maximum number of concurrent download threads',
      jsonSchemaExamples: [4],
    }),
  ),
  clickhouse_parallel_distributed_insert_select: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2),
      ),
    ).annotate({
      description:
        'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
      jsonSchemaExamples: [2],
    }),
  ),
  kafka_read_committed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Kafka Read Committed. Whether Kafka consumers read only committed messages',
      jsonSchemaExamples: [false],
    }),
  ),
  object_storage_use_cluster_function: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
      jsonSchemaExamples: [true],
    }),
  ),
  clickhouse_parallel_view_processing: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type ClickPipeSettings = Schema.Schema.Type<typeof ClickPipeSettingsSchema>

export const ClickPipeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique ClickPipe ID.' }),
  ),
  serviceId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'ID of the service this ClickPipe belongs to.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Name of the ClickPipe.', jsonSchemaExamples: ['my_postgres_pipe'] }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Current lifecycle state of the ClickPipe. For database pipes: "Provisioning" (initial setup), "Setup" (configuring replication), "Snapshot" (initial data load), "Running" (actively replicating), "Pausing" (transitioning to paused state), "Paused" (temporarily paused), "Modifying" (applying configuration updates), "Resync" (swapping resync tables with original tables), "Failed" (error occurred), "Unknown". For streaming/object storage pipes (Kafka, Kinesis, S3): "Unknown" (initial state), "Provisioning" (setting up resources), "Running" (actively ingesting data), "Stopping" (transitioning to stopped state), "Stopped" (manually stopped, can be restarted), "Completed" (batch ingestion finished for object storage), "Failed" (error occurred, pipe stopped), "InternalError" (internal system error).',
      jsonSchemaExamples: ['Running'],
    }),
  ),
  scaling: Schema.optionalKey(ClickPipeScalingSchema),
  source: Schema.optionalKey(ClickPipeSourceSchema),
  destination: Schema.optionalKey(ClickPipeDestinationSchema),
  fieldMappings: Schema.optionalKey(
    Schema.Array(ClickPipeFieldMappingSchema).annotate({
      description:
        'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
    }),
  ),
  settings: Schema.optionalKey(ClickPipeSettingsSchema),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation timestamp of the ClickPipe in ISO 8601 format.' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last update timestamp of the ClickPipe in ISO 8601 format.' }),
  ),
})

export type ClickPipe = Schema.Schema.Type<typeof ClickPipeSchema>

export const ClickPipePostSourceSchema = Schema.Struct({
  kafka: Schema.optionalKey(ClickPipePostKafkaSourceSchema),
  objectStorage: Schema.optionalKey(ClickPipePostObjectStorageSourceSchema),
  kinesis: Schema.optionalKey(ClickPipePostKinesisSourceSchema),
  pubsub: Schema.optionalKey(ClickPipePostPubSubSourceSchema),
  postgres: Schema.optionalKey(ClickPipeMutatePostgresSourceSchema),
  mysql: Schema.optionalKey(ClickPipeMutateMySQLSourceSchema),
  bigquery: Schema.optionalKey(ClickPipeMutateBigQuerySourceSchema),
  mongodb: Schema.optionalKey(ClickPipeMutateMongoDBSourceSchema),
  validateSamples: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Validate data samples received from data source. It will validate the connection and data availability and correctness. If not enabled, only connection will be validated. This has no effect on Postgres or MySQL pipes, they always only validate the connection and table definitions. This is experimental and can be removed in the future.',
    }),
  ),
})

export type ClickPipePostSource = Schema.Schema.Type<typeof ClickPipePostSourceSchema>

export const ClickPipePatchSourceSchema = Schema.Struct({
  kafka: Schema.optionalKey(ClickPipePatchKafkaSourceSchema),
  objectStorage: Schema.optionalKey(ClickPipePatchObjectStorageSourceSchema),
  kinesis: Schema.optionalKey(ClickPipePatchKinesisSourceSchema),
  pubsub: Schema.optionalKey(ClickPipePatchPubSubSourceSchema),
  postgres: Schema.optionalKey(ClickPipePatchPostgresSourceSchema),
  mysql: Schema.optionalKey(ClickPipePatchMySQLSourceSchema),
  mongodb: Schema.optionalKey(ClickPipePatchMongoDBSourceSchema),
  validateSamples: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Validate data samples received from data source. It will validate the connection and data availability and correctness. If not enabled, only connection will be validated. This has no effect on Postgres or MySQL pipes, they always only validate the connection and table definitions. This is experimental and can be removed in the future.',
    }),
  ),
})

export type ClickPipePatchSource = Schema.Schema.Type<typeof ClickPipePatchSourceSchema>

export const ClickPipeMutateDestinationSchema = Schema.Struct({
  database: Schema.String.annotate({ description: 'Destination database.' }),
  table: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    }),
  ),
  managedTable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Is the table managed by ClickPipes? Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    }),
  ),
  tableDefinition: Schema.optionalKey(ClickPipeDestinationTableDefinitionSchema),
  columns: Schema.optionalKey(
    Schema.Array(ClickPipeDestinationColumnSchema).annotate({
      description:
        'Columns of the destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Roles to grant to the ClickHouse user that ClickPipe creates. If omitted, the user is granted the default role (`default_role`). Add your custom roles here if required. The role names `clickpipes` and `clickpipes_system` are reserved for internal use and cannot be assigned.',
    }),
  ),
})

export type ClickPipeMutateDestination = Schema.Schema.Type<typeof ClickPipeMutateDestinationSchema>

export const ClickPipeSettingsPutRequestSchema = Schema.Struct({
  streaming_max_insert_wait_ms: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(500),
      Schema.isLessThanOrEqualTo(60000),
    ).annotate({
      description:
        'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
      jsonSchemaExamples: [5000],
    }),
  ),
  object_storage_concurrency: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(35),
    ).annotate({
      description: 'Object storage concurrency. Number of concurrent file processing threads',
      jsonSchemaExamples: [1],
    }),
  ),
  object_storage_polling_interval_ms: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(100),
      Schema.isLessThanOrEqualTo(3600000),
    ).annotate({
      description:
        'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
      jsonSchemaExamples: [30000],
    }),
  ),
  object_storage_max_insert_bytes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(524288000),
      Schema.isLessThanOrEqualTo(10737418240),
    ).annotate({
      description: 'Max insert bytes. Number of bytes to process in a single insert batch',
      jsonSchemaExamples: [10737418240],
    }),
  ),
  object_storage_max_file_count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ).annotate({
      description: 'Max file count. Maximum number of files to process in a single insert batch',
      jsonSchemaExamples: [100],
    }),
  ),
  object_storage_max_file_size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1048576),
      Schema.isLessThanOrEqualTo(536870912000),
    ).annotate({
      description:
        'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
      jsonSchemaExamples: [10737418240],
    }),
  ),
  clickhouse_max_threads: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(64),
    ).annotate({
      description: 'Max threads. Maximum number of concurrent threads for file processing',
      jsonSchemaExamples: [8],
    }),
  ),
  clickhouse_max_insert_threads: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(16),
    ).annotate({
      description: 'Max insert threads. Maximum number of concurrent insert threads',
      jsonSchemaExamples: [1],
    }),
  ),
  clickhouse_min_insert_block_size_bytes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10737418240),
    ).annotate({
      description: 'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
      jsonSchemaExamples: [1073741824],
    }),
  ),
  clickhouse_max_download_threads: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32),
    ).annotate({
      description: 'Max download threads. Maximum number of concurrent download threads',
      jsonSchemaExamples: [4],
    }),
  ),
  clickhouse_parallel_distributed_insert_select: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2),
    ).annotate({
      description:
        'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
      jsonSchemaExamples: [2],
    }),
  ),
  kafka_read_committed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Kafka Read Committed. Whether Kafka consumers read only committed messages',
      jsonSchemaExamples: [false],
    }),
  ),
  object_storage_use_cluster_function: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
      jsonSchemaExamples: [true],
    }),
  ),
  clickhouse_parallel_view_processing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type ClickPipeSettingsPutRequest = Schema.Schema.Type<
  typeof ClickPipeSettingsPutRequestSchema
>

export const ClickPipePatchDestinationSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(ClickPipeDestinationColumnSchema).annotate({
      description:
        'Columns of the destination table. This will not update the table schema, only the ClickPipe configuration.',
    }),
  ),
})

export type ClickPipePatchDestination = Schema.Schema.Type<typeof ClickPipePatchDestinationSchema>

export const ClickPipesCdcScalingSchema = Schema.Struct({
  replicaCpuMillicores: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1000),
      Schema.isLessThanOrEqualTo(32000),
      Schema.isMultipleOf(1000),
    ).annotate({ description: 'CPU in millicores for DB ClickPipes.', jsonSchemaExamples: [2000] }),
  ),
  replicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(4),
      Schema.isLessThanOrEqualTo(128),
      Schema.isMultipleOf(4),
    ).annotate({
      description: 'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
      jsonSchemaExamples: [8],
    }),
  ),
})

export type ClickPipesCdcScaling = Schema.Schema.Type<typeof ClickPipesCdcScalingSchema>

export const ClickPipeSchemaDiscoverySourceSchema = Schema.Struct({
  kafka: Schema.optionalKey(ClickPipePostKafkaSourceSchema),
  kinesis: Schema.optionalKey(ClickPipePostKinesisSourceSchema),
  pubsub: Schema.optionalKey(ClickPipePostPubSubSourceSchema),
  objectStorage: Schema.optionalKey(ClickPipePostObjectStorageSourceSchema),
})

export type ClickPipeSchemaDiscoverySource = Schema.Schema.Type<
  typeof ClickPipeSchemaDiscoverySourceSchema
>

export const ClickPipeSchemaDiscoveryFieldSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the inferred field.',
      jsonSchemaExamples: ['user_id'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Inferred ClickHouse data type of the field.',
      jsonSchemaExamples: ['Int64'],
    }),
  ),
  optional: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the field is optional (nullable) in the source.',
    }),
  ),
  isVirtual: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether the field is metadata added by ClickPipes (for example `_topic` or `_path`) rather than part of the source data.',
    }),
  ),
  isVirtualDisabledDefault: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether this metadata field is left unselected by default when building destination columns.',
    }),
  ),
})

export type ClickPipeSchemaDiscoveryField = Schema.Schema.Type<
  typeof ClickPipeSchemaDiscoveryFieldSchema
>

export const ClickPipeSchemaDiscoveryMetaSchema = Schema.Record(
  Schema.String,
  Schema.String,
).annotate({ description: 'Source-specific schema discovery metadata.' })

export type ClickPipeSchemaDiscoveryMeta = Schema.Schema.Type<
  typeof ClickPipeSchemaDiscoveryMetaSchema
>

export const ClickPipeSchemaDiscoveryResponseSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(ClickPipeSchemaDiscoveryFieldSchema).annotate({
      description: 'Inferred schema fields with their ClickHouse data types.',
    }),
  ),
  meta: Schema.optionalKey(Schema.Union([ClickPipeSchemaDiscoveryMetaSchema, Schema.Null])),
})

export type ClickPipeSchemaDiscoveryResponse = Schema.Schema.Type<
  typeof ClickPipeSchemaDiscoveryResponseSchema
>

export const ActivitySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique activity ID.' })),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the activity. ISO-8601.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Type of the activity. One of 'create_organization', 'delete_organization', 'organization_update_name', 'transfer_service_in', 'transfer_service_out', 'save_payment_method', 'marketplace_subscription', 'migrate_marketplace_billing_details_in', 'migrate_marketplace_billing_details_out', 'organization_update_tier', 'organization_invite_create', 'organization_invite_delete', 'organization_member_join', 'organization_member_add', 'organization_member_leave', 'organization_member_delete', 'organization_member_update_role', 'organization_member_update_roles', 'organization_member_update_mfa_method', 'organization_saml_connection_create', 'organization_saml_connection_update', 'user_login', 'user_login_failed', 'user_logout', 'key_create', 'key_delete', 'openapi_key_update', 'service_create', 'service_start', 'service_stop', 'service_awaken', 'service_idle', 'service_running', 'service_partially_running', 'service_delete', 'service_update_name', 'service_update_ip_access_list', 'service_update_autoscaling_memory', 'service_update_autoscaling_idling', 'service_update_password', 'service_update_autoscaling_replicas', 'service_update_max_allowable_replicas', 'service_update_backup_configuration', 'service_restore_backup', 'service_update_release_channel', 'service_update_gpt_usage_consent', 'service_update_private_endpoints', 'service_import_to_organization', 'service_export_from_organization', 'service_maintenance_start', 'service_maintenance_end', 'service_update_core_dump', 'service_update_deletion_protection', 'service_update_autoscaling_schedule', 'service_update_query_endpoints', 'service_update_direct_connection', 'service_update_sql_console_jwt_auth', 'service_update_snapshot_configuration', 'service_update_collector_ip_access_list', 'service_update_mysql_interface', 'service_update_upgrade_window', 'service_delete_upgrade_window', 'service_trigger_failover', 'service_trigger_recovery', 'service_mcp_enabled', 'service_mcp_disabled', 'service_upgrade', 'service_scaled_down_for_tier_change', 'service_encryption_key_check_failed', 'service_encryption_key_rotation_failed', 'service_encryption_key_rotated', 'service_stop_encryption_key_inaccessible', 'service_restart_encryption_key_rotation', 'backup_delete', 'backup_bucket_create', 'backup_bucket_update', 'backup_bucket_delete', 'backup_bucket_archive', 'warehouse_update_name', 'warehouse_update_release_channel', 'role_create', 'role_update', 'role_delete', 'role_resources_delete', 'organization_member_remove_roles', 'scim_user_profile_update', 'scim_group_create', 'scim_group_update', 'scim_group_delete', 'organization_saml_connection_delete', 'organization_update_saml_query_ownership_migration', 'organization_approved_domain_verify', 'organization_approved_domain_update', 'organization_approved_domain_delete', 'organization_approved_domain_auto_join', 'organization_approved_domain_auto_invite', 'datadog_integration_create', 'datadog_integration_delete', 'organization_update_spend_alert', 'organization_update_core_dumps', 'organization_update_ai_support', 'organization_update_ai_data_sharing', 'organization_update_private_endpoints', 'organization_update_pci_compliance', 'organization_update_hipaa_status', 'organization_security_contact_add', 'organization_security_contact_remove', 'organization_security_contact_replace', 'organization_update_public_preview', 'byoc_infrastructure_update_customer_authorized_access', 'transfer_credits_in', 'transfer_credits_out', 'promo_code_claim', 'schema_advisor_seed', 'schema_advisor_generate_plan', 'schema_advisor_approve_plan', 'schema_advisor_start_deployment', 'schema_advisor_start_benchmark', 'schema_advisor_run_benchmark', 'schema_advisor_start_promotion', 'schema_advisor_exchange_tables', 'schema_advisor_drop_sandbox', 'udf_create', 'udf_update', 'udf_delete', 'udf_version_create', 'udf_version_delete', 'udf_attach', 'udf_detach', 'udf_update_services', 'udf_redeploy', 'udf_rebuild', 'postgres_action'. New values may be added; treat unknown values as valid.",
      jsonSchemaExamples: ['service_create'],
    }),
  ),
  actorType: Schema.optionalKey(
    Schema.Literals(['user', 'support', 'system', 'api']).annotate({
      description: "Type of the actor: 'user', 'support', 'system', 'api'.",
    }),
  ),
  actorId: Schema.optionalKey(Schema.String.annotate({ description: 'Unique actor ID.' })),
  actorDetails: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information about the actor.' }),
  ),
  actorIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "IP address of the actor. Defined for 'user' and 'api' actor types.",
    }),
  ),
  organizationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scope of the activity: organization ID this activity is related to.',
    }),
  ),
  serviceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scope of the activity: service ID this activity is related to.',
    }),
  ),
  userAgent: Schema.optionalKey(Schema.String.annotate({ description: 'User agent of the actor' })),
  targetKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "For 'openapi_key_update' activities: the ID of the API key that was updated.",
    }),
  ),
  keyUpdateType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: "For 'openapi_key_update' activities: the type of update that was performed.",
    }),
  ),
  targetRoleIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'For role and actor-role activities: IDs of the affected roles.',
    }),
  ),
  targetRoleNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'For role and actor-role activities: names of the affected roles, when recorded.',
    }),
  ),
  targetActorIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "For 'organization_member_update_roles' and 'organization_member_remove_roles' activities: IDs of the affected actors (e.g. 'user/<id>').",
    }),
  ),
  targetResourceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "For 'role_resources_delete' activities: IDs of the deleted resources the roles referenced.",
    }),
  ),
  deletionProtectionBypassed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "For 'service_delete' activities: true when a deletion protection override was recorded for the delete. Omitted when none was recorded.",
    }),
  ),
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const AwsBackupBucketSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique backup bucket ID' }),
  ),
  bucketProvider: Schema.optionalKey(
    Schema.Literal('AWS').annotate({ description: 'Bucket provider' }),
  ),
  bucketPath: Schema.optionalKey(Schema.String.annotate({ description: 'Bucket path' })),
  iamRoleArn: Schema.optionalKey(Schema.String.annotate({ description: 'AWS Role ARN' })),
  iamRoleSessionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'AWS  Role session name' }),
  ),
  iamRoleExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'External ID the IAM role trust policy requires when the data plane assumes the role',
    }),
  ),
})

export type AwsBackupBucket = Schema.Schema.Type<typeof AwsBackupBucketSchema>

export const GcpBackupBucketSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique backup bucket ID' }),
  ),
  bucketProvider: Schema.optionalKey(
    Schema.Literal('GCP').annotate({ description: 'Bucket provider' }),
  ),
  bucketPath: Schema.optionalKey(Schema.String.annotate({ description: 'Bucket path' })),
  accessKeyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Access Key ID (HMAC key)' }),
  ),
})

export type GcpBackupBucket = Schema.Schema.Type<typeof GcpBackupBucketSchema>

export const AzureBackupBucketSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique backup bucket ID.' }),
  ),
  bucketProvider: Schema.optionalKey(
    Schema.Literal('AZURE').annotate({ description: 'Bucket provider' }),
  ),
  containerName: Schema.optionalKey(Schema.String.annotate({ description: 'Container Name' })),
})

export type AzureBackupBucket = Schema.Schema.Type<typeof AzureBackupBucketSchema>

export const BackupBucketSchema = Schema.Union([
  AwsBackupBucketSchema,
  GcpBackupBucketSchema,
  AzureBackupBucketSchema,
])

export type BackupBucket = Schema.Schema.Type<typeof BackupBucketSchema>

export const AwsBackupBucketPropertiesSchema = Schema.Struct({
  bucketProvider: Schema.optionalKey(
    Schema.Literal('AWS').annotate({ description: 'Bucket provider' }),
  ),
  bucketPath: Schema.optionalKey(Schema.String.annotate({ description: 'Bucket path' })),
  iamRoleArn: Schema.optionalKey(Schema.String.annotate({ description: 'AWS IAM Role' })),
  iamRoleSessionName: Schema.optionalKey(Schema.String.annotate({ description: 'AWS IAM Role' })),
  iamRoleExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'External ID the IAM role trust policy requires when the data plane assumes the role',
    }),
  ),
})

export type AwsBackupBucketProperties = Schema.Schema.Type<typeof AwsBackupBucketPropertiesSchema>

export const GcpBackupBucketPropertiesSchema = Schema.Struct({
  bucketProvider: Schema.optionalKey(
    Schema.Literal('GCP').annotate({ description: 'Bucket provider' }),
  ),
  bucketPath: Schema.optionalKey(Schema.String.annotate({ description: 'Bucket path' })),
  accessKeyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Access Key ID (HMAC key)' }),
  ),
})

export type GcpBackupBucketProperties = Schema.Schema.Type<typeof GcpBackupBucketPropertiesSchema>

export const AzureBackupBucketPropertiesSchema = Schema.Struct({
  bucketProvider: Schema.optionalKey(
    Schema.Literal('AZURE').annotate({ description: 'Bucket provider' }),
  ),
  containerName: Schema.optionalKey(Schema.String.annotate({ description: 'Container Name' })),
})

export type AzureBackupBucketProperties = Schema.Schema.Type<
  typeof AzureBackupBucketPropertiesSchema
>

export const BackupBucketPropertiesSchema = Schema.Union([
  AwsBackupBucketPropertiesSchema,
  GcpBackupBucketPropertiesSchema,
  AzureBackupBucketPropertiesSchema,
])

export type BackupBucketProperties = Schema.Schema.Type<typeof BackupBucketPropertiesSchema>

export const AwsBackupBucketPostRequestV1Schema = Schema.Struct({
  bucketProvider: Schema.optionalKey(
    Schema.Literal('AWS').annotate({ description: 'Bucket provider' }),
  ),
  bucketPath: Schema.optionalKey(Schema.String.annotate({ description: 'Bucket path' })),
  iamRoleArn: Schema.optionalKey(Schema.String.annotate({ description: 'AWS Role ARN' })),
  iamRoleSessionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'AWS Role session name' }),
  ),
  iamRoleExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'External ID the IAM role trust policy requires when the data plane assumes the role',
    }),
  ),
})

export type AwsBackupBucketPostRequestV1 = Schema.Schema.Type<
  typeof AwsBackupBucketPostRequestV1Schema
>

export const GcpBackupBucketPostRequestV1Schema = Schema.Struct({
  bucketProvider: Schema.optionalKey(
    Schema.Literal('GCP').annotate({ description: 'Bucket provider' }),
  ),
  bucketPath: Schema.optionalKey(Schema.String.annotate({ description: 'Bucket path' })),
  accessKeyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Access Key ID (HMAC key)' }),
  ),
  secretAccessKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret Access Key (HMAC secret key)' }),
  ),
})

export type GcpBackupBucketPostRequestV1 = Schema.Schema.Type<
  typeof GcpBackupBucketPostRequestV1Schema
>

export const AzureBackupBucketPostRequestV1Schema = Schema.Struct({
  bucketProvider: Schema.optionalKey(
    Schema.Literal('AZURE').annotate({ description: 'Bucket provider' }),
  ),
  containerName: Schema.optionalKey(Schema.String.annotate({ description: 'Container Name' })),
  connectionString: Schema.optionalKey(
    Schema.String.annotate({ description: 'Connection String' }),
  ),
})

export type AzureBackupBucketPostRequestV1 = Schema.Schema.Type<
  typeof AzureBackupBucketPostRequestV1Schema
>

export const BackupBucketPostRequestSchema = Schema.Union([
  AwsBackupBucketPostRequestV1Schema,
  GcpBackupBucketPostRequestV1Schema,
  AzureBackupBucketPostRequestV1Schema,
])

export type BackupBucketPostRequest = Schema.Schema.Type<typeof BackupBucketPostRequestSchema>

export const AwsBackupBucketPatchRequestV1Schema = Schema.Struct({
  bucketProvider: Schema.optionalKey(
    Schema.Literal('AWS').annotate({ description: 'Bucket provider' }),
  ),
  bucketPath: Schema.optionalKey(Schema.String.annotate({ description: 'Bucket path' })),
  iamRoleArn: Schema.optionalKey(Schema.String.annotate({ description: 'AWS Role ARN' })),
  iamRoleSessionName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'AWS IAM Role session name' }),
  ),
  iamRoleExternalId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'External ID the IAM role trust policy requires when the data plane assumes the role. Set to `null` to clear it.',
    }),
  ),
})

export type AwsBackupBucketPatchRequestV1 = Schema.Schema.Type<
  typeof AwsBackupBucketPatchRequestV1Schema
>

export const GcpBackupBucketPatchRequestV1Schema = Schema.Struct({
  bucketProvider: Schema.optionalKey(
    Schema.Literal('GCP').annotate({ description: 'Bucket provider' }),
  ),
  bucketPath: Schema.optionalKey(Schema.String.annotate({ description: 'Bucket path' })),
  accessKeyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Access Key ID (HMAC key)' }),
  ),
  secretAccessKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret Access Key (HMAC secret key)' }),
  ),
})

export type GcpBackupBucketPatchRequestV1 = Schema.Schema.Type<
  typeof GcpBackupBucketPatchRequestV1Schema
>

export const AzureBackupBucketPatchRequestV1Schema = Schema.Struct({
  bucketProvider: Schema.optionalKey(
    Schema.Literal('AZURE').annotate({ description: 'Bucket provider' }),
  ),
  containerName: Schema.optionalKey(Schema.String.annotate({ description: 'Container Name' })),
  connectionString: Schema.optionalKey(
    Schema.String.annotate({ description: 'Connection String' }),
  ),
})

export type AzureBackupBucketPatchRequestV1 = Schema.Schema.Type<
  typeof AzureBackupBucketPatchRequestV1Schema
>

export const BackupBucketPatchRequestSchema = Schema.Union([
  AwsBackupBucketPatchRequestV1Schema,
  GcpBackupBucketPatchRequestV1Schema,
  AzureBackupBucketPatchRequestV1Schema,
])

export type BackupBucketPatchRequest = Schema.Schema.Type<typeof BackupBucketPatchRequestSchema>

export const BackupConfigurationSchema = Schema.Struct({
  backupPeriodInHours: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The interval in hours between each backup.' }),
  ),
  backupRetentionPeriodInHours: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
    }),
  ),
  backupStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
    }),
  ),
})

export type BackupConfiguration = Schema.Schema.Type<typeof BackupConfigurationSchema>

export const BackupSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique backup ID.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['done', 'error', 'in_progress']).annotate({
      description: "Status of the backup: 'done', 'error', 'in_progress'.",
    }),
  ),
  serviceId: Schema.optionalKey(Schema.String.annotate({ description: 'Name ' })),
  startedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Backup start timestamp. ISO-8601.' }),
  ),
  finishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Backup finish timestamp. ISO-8601. Available only for finished backups',
    }),
  ),
  sizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Size of the backup in bytes.' }),
  ),
  durationInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Time in seconds it took to perform the backup. If the status still in_progress, this is the time in seconds since the backup started until now.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['full', 'incremental']).annotate({
      description: 'Backup type ("full" or "incremental").',
    }),
  ),
  backupName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Backup name on the external backup bucket.' }),
  ),
  bucket: Schema.optionalKey(
    Schema.Union([
      AwsBackupBucketPropertiesSchema,
      GcpBackupBucketPropertiesSchema,
      AzureBackupBucketPropertiesSchema,
    ]).annotate({ description: 'Backup bucket where the backup is stored.' }),
  ),
})

export type Backup = Schema.Schema.Type<typeof BackupSchema>

export const SnapshotSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique snapshot ID.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['done', 'error', 'in_progress', 'throttled']).annotate({
      description:
        "Status of the snapshot: 'done', 'error', 'in_progress', 'throttled'. 'throttled' means snapshot creation was rate-limited and will be retried.",
    }),
  ),
  serviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the service the snapshot was created from.' }),
  ),
  startedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Snapshot start timestamp. ISO-8601.' }),
  ),
  finishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Snapshot finish timestamp. ISO-8601. Available only for finished snapshots',
    }),
  ),
  sizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Size of the snapshot in bytes.' }),
  ),
  durationInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Time in seconds it took to perform the snapshot. If the status is in_progress or throttled, this is the time in seconds since the snapshot started until now.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('full').annotate({
      description: 'Snapshot type. Always "full" — snapshots never chain off a parent.',
    }),
  ),
  backupName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Snapshot name on the external backup bucket.' }),
  ),
  bucket: Schema.optionalKey(
    Schema.Union([
      AwsBackupBucketPropertiesSchema,
      GcpBackupBucketPropertiesSchema,
      AzureBackupBucketPropertiesSchema,
    ]).annotate({ description: 'Backup bucket where the snapshot is stored.' }),
  ),
})

export type Snapshot = Schema.Schema.Type<typeof SnapshotSchema>

export const NotificationSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique notification ID.',
    jsonSchemaExamples: ['1b7e0a94-2d0f-4c3a-8f1e-6c9b2d5a4e7f'],
  }),
  type: Schema.String.annotate({
    description: 'Notification type. New types are added over time, so treat this as an open set.',
    jsonSchemaExamples: ['service_backup_failed'],
  }),
  severity: Schema.String.annotate({
    description: "Severity of the notification. One of 'info', 'warning', 'critical'.",
    jsonSchemaExamples: ['warning'],
  }),
  resourceType: Schema.String.annotate({
    description:
      "Kind of resource the notification is about. One of 'service', 'organization', 'clickpipe', 'postgres'.",
    jsonSchemaExamples: ['service'],
  }),
  resourceId: Schema.String.annotate({
    description: 'ID of the resource the notification is about.',
  }),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name the resource had when the notification was created. Absent for most notification types; use `resourceId` to identify the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the notification was created. ISO-8601.',
    jsonSchemaExamples: ['2026-10-07T09:30:00Z'],
  }),
  title: Schema.String.annotate({
    description: 'Short human-readable summary.',
    jsonSchemaExamples: ['Backup failed for analytics-prod'],
  }),
  description: Schema.String.annotate({
    description: 'Human-readable body as plain text, with any links written as "label (url)".',
    jsonSchemaExamples: [
      'A scheduled backup for analytics-prod did not complete. Review the backup settings (https://console.clickhouse.cloud/services/abc/backups).',
    ],
  }),
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const SnapshotConfigurationSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether scheduled snapshots are enabled for the service.',
    }),
  ),
  gap: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
    }),
  ),
  timeFrame: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
    }),
  ),
})

export type SnapshotConfiguration = Schema.Schema.Type<typeof SnapshotConfigurationSchema>

export const ReplicaAwareRoutingSchema = Schema.Struct({
  httpEnabled: Schema.Boolean.annotate({
    description:
      'Whether replica aware routing is enabled for HTTP connections. When enabled, clients must send the X-ClickHouse-Replica-Tag header. Enabling this changes HTTP connection behavior for the service.',
  }),
  nativeEnabled: Schema.Boolean.annotate({
    description: 'Whether replica aware routing is enabled for native protocol connections.',
  }),
})

export type ReplicaAwareRouting = Schema.Schema.Type<typeof ReplicaAwareRoutingSchema>

export const ReplicaAwareRoutingPatchRequestSchema = Schema.Struct({
  httpEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether replica aware routing is enabled for HTTP connections. Omit to leave unchanged.',
    }),
  ),
  nativeEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether replica aware routing is enabled for native protocol connections. Omit to leave unchanged.',
    }),
  ),
})

export type ReplicaAwareRoutingPatchRequest = Schema.Schema.Type<
  typeof ReplicaAwareRoutingPatchRequestSchema
>

export const ClickStackAlertChartConfigOverlaySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display name for the alert query. Used in notification titles and as an alert-name fallback when the alert itself has no name.',
      jsonSchemaExamples: ['Error Rate Query'],
    }),
  ),
  where: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Chart-level filter applied on top of every select item\'s own "where" (combined via AND). Builder variants only; rejected on Raw SQL variants (filter inside the sqlTemplate instead).',
      jsonSchemaExamples: ['ServiceName:api'],
    }),
  ),
  whereLanguage: Schema.optionalKey(
    Schema.Literals(['sql', 'lucene']).annotate({
      description: 'Language of the chart-level "where" filter.',
    }),
  ),
})

export type ClickStackAlertChartConfigOverlay = Schema.Schema.Type<
  typeof ClickStackAlertChartConfigOverlaySchema
>

export const ClickStackNumberFormatSchema = Schema.Struct({
  output: Schema.optionalKey(
    Schema.Literals([
      'currency',
      'percent',
      'byte',
      'time',
      'number',
      'data_rate',
      'throughput',
      'duration',
    ]).annotate({
      description: 'Output format applied to the number.',
      jsonSchemaExamples: ['number'],
    }),
  ),
  mantissa: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of decimal places.',
      jsonSchemaExamples: [2],
    }),
  ),
  thousandSeparated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to use thousand separators.',
      jsonSchemaExamples: [true],
    }),
  ),
  average: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to show as average.',
      jsonSchemaExamples: [false],
    }),
  ),
  decimalBytes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Use decimal bytes (1000) vs binary bytes (1024).',
      jsonSchemaExamples: [false],
    }),
  ),
  factor: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Multiplication factor.', jsonSchemaExamples: [1] }),
  ),
  currencySymbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Currency symbol for currency format.',
      jsonSchemaExamples: ['$'],
    }),
  ),
  numericUnit: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Numeric unit for data, data rate, or throughput formats.',
      jsonSchemaExamples: ['bytes_iec'],
    }),
  ),
  unit: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom unit label.', jsonSchemaExamples: ['ms'] }),
  ),
})

export type ClickStackNumberFormat = Schema.Schema.Type<typeof ClickStackNumberFormatSchema>

export const ClickStackSelectItemSchema = Schema.Struct({
  aggFn: Schema.Literals([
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
  ]).annotate({
    description:
      'Aggregation function to apply. "count" does not require a valueExpression; "quantile" requires a level field indicating the desired percentile (e.g., 0.95).',
    jsonSchemaExamples: ['count'],
  }),
  valueExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Expression for the column or value to aggregate. Must be omitted when aggFn is "count"; required for all other aggFn values.',
      jsonSchemaExamples: ['Duration'],
    }),
  ),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display alias for this select item in chart legends.',
      jsonSchemaExamples: ['Request Duration'],
    }),
  ),
  level: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentile level; only valid when aggFn is "quantile". Allowed values: 0.5, 0.9, 0.95, 0.99.',
    }),
  ),
  where: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SQL or Lucene filter condition applied before aggregation.',
      jsonSchemaExamples: ['service:api'],
    }),
  ),
  whereLanguage: Schema.optionalKey(
    Schema.Literals(['sql', 'lucene']).annotate({
      description: 'Query language for the where clause.',
    }),
  ),
  metricName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the metric to aggregate; only applicable when the source is a metrics source.',
      jsonSchemaExamples: ['http.server.duration'],
    }),
  ),
  metricType: Schema.optionalKey(
    Schema.Literals(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram']).annotate({
      description: 'Metric type; only applicable when the source is a metrics source.',
    }),
  ),
  periodAggFn: Schema.optionalKey(
    Schema.Literal('delta').annotate({
      description:
        'Optional period aggregation function for Gauge metrics (e.g., compute the delta over the period).',
      jsonSchemaExamples: ['delta'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
})

export type ClickStackSelectItem = Schema.Schema.Type<typeof ClickStackSelectItemSchema>

export const ClickStackFormulaSchema = Schema.Struct({
  expression: Schema.String.annotate({
    description:
      'Arithmetic expression over the select items by position, e.g. "A / (A + B) * 100" for a success-rate percentage.',
    jsonSchemaExamples: ['A / (A + B) * 100'],
  }),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display label for the formula series in chart legends and column headers. Falls back to the raw expression text when unset.',
      jsonSchemaExamples: ['Success rate %'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
})

export type ClickStackFormula = Schema.Schema.Type<typeof ClickStackFormulaSchema>

export const ClickStackLineBuilderChartConfigSchema = Schema.Struct({
  displayType: Schema.Literal('line').annotate({
    description: 'Display type discriminator. Must be "line" for line charts.',
    jsonSchemaExamples: ['line'],
  }),
  sourceId: Schema.String.annotate({
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  select: Schema.Array(ClickStackSelectItemSchema).annotate({
    description:
      'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
  }),
  groupBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Field expression to group results by (creates separate lines per group value).',
      jsonSchemaExamples: ['host'],
    }),
  ),
  asRatio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
    }),
  ),
  alignDateRangeToGranularity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Expand date range boundaries to the query granularity interval.',
    }),
  ),
  fillNulls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Fill missing time buckets with zero instead of leaving gaps.',
    }),
  ),
  fitYAxisToData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set the y-axis lower bound to the minimum of the displayed data instead of zero, making small fluctuations between series easier to see.',
    }),
  ),
  lineInterpolation: Schema.optionalKey(
    Schema.Literals(['smooth', 'linear', 'step']).annotate({
      description: 'How points are connected. Defaults to "smooth" when omitted.',
      jsonSchemaExamples: ['step'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  compareToPreviousPeriod: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Overlay the equivalent previous time period for comparison.',
    }),
  ),
  seriesLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      jsonSchemaExamples: [5],
    }),
  ),
  formulas: Schema.optionalKey(
    Schema.Array(ClickStackFormulaSchema).annotate({
      description:
        'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    }),
  ),
  showOperandSeries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
    }),
  ),
})

export type ClickStackLineBuilderChartConfig = Schema.Schema.Type<
  typeof ClickStackLineBuilderChartConfigSchema
>

export const ClickStackLineRawSqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('sql').annotate({
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
    jsonSchemaExamples: ['sql'],
  }),
  connectionId: Schema.String.annotate({
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
  sqlTemplate: Schema.String.annotate({
    description: 'SQL query template to execute. Supports HyperDX template variables.',
    jsonSchemaExamples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
  }),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  displayType: Schema.Literal('line').annotate({
    description: 'Display as a line time-series chart.',
    jsonSchemaExamples: ['line'],
  }),
  compareToPreviousPeriod: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Overlay the equivalent previous time period for comparison.',
    }),
  ),
  fillNulls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Fill missing time buckets with zero instead of leaving gaps.',
    }),
  ),
  alignDateRangeToGranularity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Expand date range boundaries to the query granularity interval.',
    }),
  ),
  fitYAxisToData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set the y-axis lower bound to the minimum of the displayed data instead of zero, making small fluctuations between series easier to see.',
    }),
  ),
  lineInterpolation: Schema.optionalKey(
    Schema.Literals(['smooth', 'linear', 'step']).annotate({
      description: 'How points are connected. Defaults to "smooth" when omitted.',
      jsonSchemaExamples: ['step'],
    }),
  ),
})

export type ClickStackLineRawSqlChartConfig = Schema.Schema.Type<
  typeof ClickStackLineRawSqlChartConfigSchema
>

export const ClickStackPromqlRangeExpressionSchema = Schema.Struct({
  expression: Schema.String.annotate({
    description:
      'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
    jsonSchemaExamples: ['sum by (job) (rate(http_requests_total[$__rate_interval]))'],
  }),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Prefixed to every series name this expression produces.',
      jsonSchemaExamples: ['Requests'],
    }),
  ),
})

export type ClickStackPromqlRangeExpression = Schema.Schema.Type<
  typeof ClickStackPromqlRangeExpressionSchema
>

export const ClickStackLinePromqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('promql').annotate({
    description: 'Must be "promql" to use the PromQL chart config variant.',
    jsonSchemaExamples: ['promql'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a333333'],
  }),
  granularity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      jsonSchemaExamples: ['5 minute'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  expressions: Schema.Array(ClickStackPromqlRangeExpressionSchema).annotate({
    description: 'PromQL expressions to plot.',
  }),
  legendTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Template for series names, using the series' Prometheus labels in double braces.",
      jsonSchemaExamples: ['{{job}} - {{instance}}'],
    }),
  ),
  fillNulls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Fill missing time buckets with zero instead of leaving gaps.',
    }),
  ),
  alignDateRangeToGranularity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Expand date range boundaries to the query granularity interval.',
    }),
  ),
  seriesLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      jsonSchemaExamples: [5],
    }),
  ),
  displayType: Schema.Literal('line').annotate({
    description: 'Display as a line time-series chart.',
    jsonSchemaExamples: ['line'],
  }),
  compareToPreviousPeriod: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Overlay the equivalent previous time period for comparison.',
    }),
  ),
  lineInterpolation: Schema.optionalKey(
    Schema.Literals(['smooth', 'linear', 'step']).annotate({
      description: 'How points are connected. Defaults to "smooth" when omitted.',
      jsonSchemaExamples: ['step'],
    }),
  ),
})

export type ClickStackLinePromqlChartConfig = Schema.Schema.Type<
  typeof ClickStackLinePromqlChartConfigSchema
>

export const ClickStackLineChartConfigSchema = Schema.Union([
  ClickStackLineBuilderChartConfigSchema,
  ClickStackLineRawSqlChartConfigSchema,
  ClickStackLinePromqlChartConfigSchema,
])

export type ClickStackLineChartConfig = Schema.Schema.Type<typeof ClickStackLineChartConfigSchema>

export const ClickStackAlertLineBuilderChartConfigSchema = (() => {
  const M0 = ClickStackLineBuilderChartConfigSchema
  const M1 = ClickStackAlertChartConfigOverlaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAlertLineBuilderChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertLineBuilderChartConfigSchema
>

export const ClickStackAlertLineRawSqlChartConfigSchema = (() => {
  const M0 = ClickStackLineRawSqlChartConfigSchema
  const M1 = ClickStackAlertChartConfigOverlaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAlertLineRawSqlChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertLineRawSqlChartConfigSchema
>

export const ClickStackAlertLinePromqlChartConfigSchema = (() => {
  const M0 = ClickStackLinePromqlChartConfigSchema
  const M1 = ClickStackAlertChartConfigOverlaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAlertLinePromqlChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertLinePromqlChartConfigSchema
>

export const ClickStackAlertLineChartConfigSchema = Schema.Union([
  ClickStackAlertLineBuilderChartConfigSchema,
  ClickStackAlertLineRawSqlChartConfigSchema,
  ClickStackAlertLinePromqlChartConfigSchema,
])

export type ClickStackAlertLineChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertLineChartConfigSchema
>

export const ClickStackBarBuilderChartConfigSchema = Schema.Struct({
  displayType: Schema.Literal('stacked_bar').annotate({
    description: 'Display type discriminator. Must be "stacked_bar" for stacked-bar charts.',
    jsonSchemaExamples: ['stacked_bar'],
  }),
  sourceId: Schema.String.annotate({
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  select: Schema.Array(ClickStackSelectItemSchema).annotate({
    description:
      'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
  }),
  groupBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Field expression to group results by (creates separate bars segments per group value).',
      jsonSchemaExamples: ['service'],
    }),
  ),
  asRatio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
    }),
  ),
  alignDateRangeToGranularity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Align the date range boundaries to the query granularity interval.',
    }),
  ),
  fillNulls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Fill missing time buckets with zero instead of leaving gaps.',
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  seriesLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      jsonSchemaExamples: [5],
    }),
  ),
  formulas: Schema.optionalKey(
    Schema.Array(ClickStackFormulaSchema).annotate({
      description:
        'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    }),
  ),
  showOperandSeries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
    }),
  ),
})

export type ClickStackBarBuilderChartConfig = Schema.Schema.Type<
  typeof ClickStackBarBuilderChartConfigSchema
>

export const ClickStackBarRawSqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('sql').annotate({
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
    jsonSchemaExamples: ['sql'],
  }),
  connectionId: Schema.String.annotate({
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
  sqlTemplate: Schema.String.annotate({
    description: 'SQL query template to execute. Supports HyperDX template variables.',
    jsonSchemaExamples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
  }),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  displayType: Schema.Literal('stacked_bar').annotate({
    description: 'Display as a stacked-bar time-series chart.',
    jsonSchemaExamples: ['stacked_bar'],
  }),
  fillNulls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Fill missing time buckets with zero instead of leaving gaps.',
    }),
  ),
  alignDateRangeToGranularity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Expand date range boundaries to the query granularity interval.',
    }),
  ),
})

export type ClickStackBarRawSqlChartConfig = Schema.Schema.Type<
  typeof ClickStackBarRawSqlChartConfigSchema
>

export const ClickStackBarPromqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('promql').annotate({
    description: 'Must be "promql" to use the PromQL chart config variant.',
    jsonSchemaExamples: ['promql'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a333333'],
  }),
  granularity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      jsonSchemaExamples: ['5 minute'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  expressions: Schema.Array(ClickStackPromqlRangeExpressionSchema).annotate({
    description: 'PromQL expressions to plot.',
  }),
  legendTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Template for series names, using the series' Prometheus labels in double braces.",
      jsonSchemaExamples: ['{{job}} - {{instance}}'],
    }),
  ),
  fillNulls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Fill missing time buckets with zero instead of leaving gaps.',
    }),
  ),
  alignDateRangeToGranularity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Expand date range boundaries to the query granularity interval.',
    }),
  ),
  seriesLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      jsonSchemaExamples: [5],
    }),
  ),
  displayType: Schema.Literal('stacked_bar').annotate({
    description: 'Display as a stacked-bar time-series chart.',
    jsonSchemaExamples: ['stacked_bar'],
  }),
})

export type ClickStackBarPromqlChartConfig = Schema.Schema.Type<
  typeof ClickStackBarPromqlChartConfigSchema
>

export const ClickStackBarChartConfigSchema = Schema.Union([
  ClickStackBarBuilderChartConfigSchema,
  ClickStackBarRawSqlChartConfigSchema,
  ClickStackBarPromqlChartConfigSchema,
])

export type ClickStackBarChartConfig = Schema.Schema.Type<typeof ClickStackBarChartConfigSchema>

export const ClickStackAlertBarBuilderChartConfigSchema = (() => {
  const M0 = ClickStackBarBuilderChartConfigSchema
  const M1 = ClickStackAlertChartConfigOverlaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAlertBarBuilderChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertBarBuilderChartConfigSchema
>

export const ClickStackAlertBarRawSqlChartConfigSchema = (() => {
  const M0 = ClickStackBarRawSqlChartConfigSchema
  const M1 = ClickStackAlertChartConfigOverlaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAlertBarRawSqlChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertBarRawSqlChartConfigSchema
>

export const ClickStackAlertBarPromqlChartConfigSchema = (() => {
  const M0 = ClickStackBarPromqlChartConfigSchema
  const M1 = ClickStackAlertChartConfigOverlaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAlertBarPromqlChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertBarPromqlChartConfigSchema
>

export const ClickStackAlertBarChartConfigSchema = Schema.Union([
  ClickStackAlertBarBuilderChartConfigSchema,
  ClickStackAlertBarRawSqlChartConfigSchema,
  ClickStackAlertBarPromqlChartConfigSchema,
])

export type ClickStackAlertBarChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertBarChartConfigSchema
>

export const ClickStackStackedLineBuilderChartConfigSchema = Schema.Struct({
  displayType: Schema.Literal('stacked_line').annotate({
    description: 'Display type discriminator. Must be "stacked_line" for stacked-line charts.',
    jsonSchemaExamples: ['stacked_line'],
  }),
  sourceId: Schema.String.annotate({
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  select: Schema.Array(ClickStackSelectItemSchema).annotate({
    description:
      'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
  }),
  groupBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Field expression to group results by (creates separate stacked bands per group value).',
      jsonSchemaExamples: ['service'],
    }),
  ),
  asRatio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
    }),
  ),
  alignDateRangeToGranularity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Align the date range boundaries to the query granularity interval.',
    }),
  ),
  fillNulls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Fill missing time buckets with zero instead of leaving gaps.',
    }),
  ),
  lineInterpolation: Schema.optionalKey(
    Schema.Literals(['smooth', 'linear', 'step']).annotate({
      description: 'How points are connected. Defaults to "linear" when omitted.',
      jsonSchemaExamples: ['step'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  seriesLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      jsonSchemaExamples: [5],
    }),
  ),
  formulas: Schema.optionalKey(
    Schema.Array(ClickStackFormulaSchema).annotate({
      description:
        'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    }),
  ),
  showOperandSeries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
    }),
  ),
})

export type ClickStackStackedLineBuilderChartConfig = Schema.Schema.Type<
  typeof ClickStackStackedLineBuilderChartConfigSchema
>

export const ClickStackStackedLineRawSqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('sql').annotate({
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
    jsonSchemaExamples: ['sql'],
  }),
  connectionId: Schema.String.annotate({
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
  sqlTemplate: Schema.String.annotate({
    description: 'SQL query template to execute. Supports HyperDX template variables.',
    jsonSchemaExamples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
  }),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  displayType: Schema.Literal('stacked_line').annotate({
    description: 'Display as a stacked-line time-series chart.',
    jsonSchemaExamples: ['stacked_line'],
  }),
  fillNulls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Fill missing time buckets with zero instead of leaving gaps.',
    }),
  ),
  alignDateRangeToGranularity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Expand date range boundaries to the query granularity interval.',
    }),
  ),
  lineInterpolation: Schema.optionalKey(
    Schema.Literals(['smooth', 'linear', 'step']).annotate({
      description: 'How points are connected. Defaults to "linear" when omitted.',
      jsonSchemaExamples: ['step'],
    }),
  ),
})

export type ClickStackStackedLineRawSqlChartConfig = Schema.Schema.Type<
  typeof ClickStackStackedLineRawSqlChartConfigSchema
>

export const ClickStackStackedLinePromqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('promql').annotate({
    description: 'Must be "promql" to use the PromQL chart config variant.',
    jsonSchemaExamples: ['promql'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a333333'],
  }),
  granularity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      jsonSchemaExamples: ['5 minute'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  expressions: Schema.Array(ClickStackPromqlRangeExpressionSchema).annotate({
    description: 'PromQL expressions to plot.',
  }),
  legendTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Template for series names, using the series' Prometheus labels in double braces.",
      jsonSchemaExamples: ['{{job}} - {{instance}}'],
    }),
  ),
  fillNulls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Fill missing time buckets with zero instead of leaving gaps.',
    }),
  ),
  alignDateRangeToGranularity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Expand date range boundaries to the query granularity interval.',
    }),
  ),
  seriesLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      jsonSchemaExamples: [5],
    }),
  ),
  displayType: Schema.Literal('stacked_line').annotate({
    description: 'Display as a stacked-line time-series chart.',
    jsonSchemaExamples: ['stacked_line'],
  }),
  lineInterpolation: Schema.optionalKey(
    Schema.Literals(['smooth', 'linear', 'step']).annotate({
      description: 'How points are connected. Defaults to "linear" when omitted.',
      jsonSchemaExamples: ['step'],
    }),
  ),
})

export type ClickStackStackedLinePromqlChartConfig = Schema.Schema.Type<
  typeof ClickStackStackedLinePromqlChartConfigSchema
>

export const ClickStackStackedLineChartConfigSchema = Schema.Union([
  ClickStackStackedLineBuilderChartConfigSchema,
  ClickStackStackedLineRawSqlChartConfigSchema,
  ClickStackStackedLinePromqlChartConfigSchema,
])

export type ClickStackStackedLineChartConfig = Schema.Schema.Type<
  typeof ClickStackStackedLineChartConfigSchema
>

export const ClickStackAlertStackedLineBuilderChartConfigSchema = (() => {
  const M0 = ClickStackStackedLineBuilderChartConfigSchema
  const M1 = ClickStackAlertChartConfigOverlaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAlertStackedLineBuilderChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertStackedLineBuilderChartConfigSchema
>

export const ClickStackAlertStackedLineRawSqlChartConfigSchema = (() => {
  const M0 = ClickStackStackedLineRawSqlChartConfigSchema
  const M1 = ClickStackAlertChartConfigOverlaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAlertStackedLineRawSqlChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertStackedLineRawSqlChartConfigSchema
>

export const ClickStackAlertStackedLinePromqlChartConfigSchema = (() => {
  const M0 = ClickStackStackedLinePromqlChartConfigSchema
  const M1 = ClickStackAlertChartConfigOverlaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAlertStackedLinePromqlChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertStackedLinePromqlChartConfigSchema
>

export const ClickStackAlertStackedLineChartConfigSchema = Schema.Union([
  ClickStackAlertStackedLineBuilderChartConfigSchema,
  ClickStackAlertStackedLineRawSqlChartConfigSchema,
  ClickStackAlertStackedLinePromqlChartConfigSchema,
])

export type ClickStackAlertStackedLineChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertStackedLineChartConfigSchema
>

export const ClickStackNumericColorConditionSchema = Schema.Struct({
  operator: Schema.Literals(['gt', 'gte', 'lt', 'lte']).annotate({
    description: 'Numeric comparison operator.',
    jsonSchemaExamples: ['gt'],
  }),
  value: Schema.Number.annotate({
    description:
      'Numeric bound the displayed value is compared against. Only finite numbers are accepted (Infinity and NaN are rejected).',
    jsonSchemaExamples: [100],
  }),
  color: Schema.Literals([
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
  ]).annotate({ description: 'Color applied when the rule matches.' }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional label describing the rule.',
      jsonSchemaExamples: ['High'],
    }),
  ),
})

export type ClickStackNumericColorCondition = Schema.Schema.Type<
  typeof ClickStackNumericColorConditionSchema
>

export const ClickStackBetweenColorConditionSchema = Schema.Struct({
  operator: Schema.Literal('between').annotate({
    description: 'Range comparison operator.',
    jsonSchemaExamples: ['between'],
  }),
  value: Schema.Array(Schema.Number).annotate({
    description: 'Inclusive [min, max] range. Both bounds must be finite numbers.',
    jsonSchemaExamples: [[100, 500]],
  }),
  color: Schema.Literals([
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
  ]).annotate({ description: 'Color applied when the rule matches.' }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional label describing the rule.',
      jsonSchemaExamples: ['Warning'],
    }),
  ),
})

export type ClickStackBetweenColorCondition = Schema.Schema.Type<
  typeof ClickStackBetweenColorConditionSchema
>

export const ClickStackEqualityColorConditionSchema = Schema.Struct({
  operator: Schema.Literals(['eq', 'neq']).annotate({
    description: 'Equality comparison operator.',
    jsonSchemaExamples: ['eq'],
  }),
  value: Schema.Union([Schema.Number, Schema.String]).annotate({
    description: 'A finite number, or a string up to 200 characters, to compare for equality.',
  }),
  color: Schema.Literals([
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
  ]).annotate({ description: 'Color applied when the rule matches.' }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional label describing the rule.',
      jsonSchemaExamples: ['Healthy'],
    }),
  ),
})

export type ClickStackEqualityColorCondition = Schema.Schema.Type<
  typeof ClickStackEqualityColorConditionSchema
>

export const ClickStackNumberTileColorConditionSchema = Schema.Union([
  ClickStackNumericColorConditionSchema,
  ClickStackBetweenColorConditionSchema,
  ClickStackEqualityColorConditionSchema,
])

export type ClickStackNumberTileColorCondition = Schema.Schema.Type<
  typeof ClickStackNumberTileColorConditionSchema
>

export const ClickStackBackgroundChartSchema = Schema.Struct({
  type: Schema.Literals(['line', 'area']).annotate({
    description: 'Sparkline shape.',
    jsonSchemaExamples: ['line'],
  }),
  color: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "Optional palette-token override for the sparkline. When unset the sparkline inherits the tile's static color.",
    }),
  ),
})

export type ClickStackBackgroundChart = Schema.Schema.Type<typeof ClickStackBackgroundChartSchema>

export const ClickStackNumberBuilderChartConfigSchema = Schema.Struct({
  displayType: Schema.Literal('number').annotate({
    description: 'Display type discriminator. Must be "number" for single big-number charts.',
    jsonSchemaExamples: ['number'],
  }),
  sourceId: Schema.String.annotate({
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  select: Schema.Array(ClickStackSelectItemSchema).annotate({
    description:
      'Exactly one aggregated value to display as a single number — unless "formulas" is set, in which case the select items are the formula\'s operands and the (single) formula value is displayed instead.',
  }),
  formulas: Schema.optionalKey(
    Schema.Array(ClickStackFormulaSchema).annotate({
      description:
        'A single derived value computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Number tiles display the formula value and always hide the operand series.',
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  color: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Optional static color applied to the displayed number.' }),
  ),
  colorRules: Schema.optionalKey(
    Schema.Array(ClickStackNumberTileColorConditionSchema).annotate({
      description:
        'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
    }),
  ),
  backgroundChart: Schema.optionalKey(ClickStackBackgroundChartSchema),
})

export type ClickStackNumberBuilderChartConfig = Schema.Schema.Type<
  typeof ClickStackNumberBuilderChartConfigSchema
>

export const ClickStackNumberRawSqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('sql').annotate({
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
    jsonSchemaExamples: ['sql'],
  }),
  connectionId: Schema.String.annotate({
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
  sqlTemplate: Schema.String.annotate({
    description: 'SQL query template to execute. Supports HyperDX template variables.',
    jsonSchemaExamples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
  }),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  displayType: Schema.Literal('number').annotate({
    description: 'Display as a single big-number chart.',
    jsonSchemaExamples: ['number'],
  }),
  color: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Optional static color applied to the displayed number.' }),
  ),
  colorRules: Schema.optionalKey(
    Schema.Array(ClickStackNumberTileColorConditionSchema).annotate({
      description:
        'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
    }),
  ),
})

export type ClickStackNumberRawSqlChartConfig = Schema.Schema.Type<
  typeof ClickStackNumberRawSqlChartConfigSchema
>

export const ClickStackPromqlInstantExpressionSchema = Schema.Struct({
  expression: Schema.String.annotate({
    description:
      'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
    jsonSchemaExamples: ['sum by (job) (rate(http_requests_total[$__rate_interval]))'],
  }),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Prefixed to every series name this expression produces.',
      jsonSchemaExamples: ['Requests'],
    }),
  ),
  queryType: Schema.optionalKey(
    Schema.Literals(['range', 'instant']).annotate({
      description:
        'Whether to evaluate over the time range or at its end. Defaults to "range" when omitted.',
      jsonSchemaExamples: ['instant'],
    }),
  ),
})

export type ClickStackPromqlInstantExpression = Schema.Schema.Type<
  typeof ClickStackPromqlInstantExpressionSchema
>

export const ClickStackPromqlReducibleExpressionSchema = Schema.Struct({
  expression: Schema.String.annotate({
    description:
      'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
    jsonSchemaExamples: ['sum by (job) (rate(http_requests_total[$__rate_interval]))'],
  }),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Prefixed to every series name this expression produces.',
      jsonSchemaExamples: ['Requests'],
    }),
  ),
  queryType: Schema.optionalKey(
    Schema.Literals(['range', 'instant']).annotate({
      description:
        'Whether to evaluate over the time range or at its end. Defaults to "range" when omitted.',
      jsonSchemaExamples: ['instant'],
    }),
  ),
  reducer: Schema.optionalKey(
    Schema.Literals(['lastNotNull', 'min', 'max', 'mean', 'sum', 'count']).annotate({
      description:
        'How each series\' samples are reduced to one value. Defaults to "lastNotNull" when omitted. It also applies to instant queries, where each series has a single sample, so e.g. "count" turns every value into 1.',
      jsonSchemaExamples: ['max'],
    }),
  ),
})

export type ClickStackPromqlReducibleExpression = Schema.Schema.Type<
  typeof ClickStackPromqlReducibleExpressionSchema
>

export const ClickStackNumberPromqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('promql').annotate({
    description: 'Must be "promql" to use the PromQL chart config variant.',
    jsonSchemaExamples: ['promql'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a333333'],
  }),
  granularity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      jsonSchemaExamples: ['5 minute'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  displayType: Schema.Literal('number').annotate({
    description: 'Display as a single big-number chart.',
    jsonSchemaExamples: ['number'],
  }),
  expressions: Schema.Array(ClickStackPromqlReducibleExpressionSchema).annotate({
    description:
      'PromQL expressions. Only the first is queried; the rest are kept but ignored. The tile displays the first value.',
  }),
  color: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Optional static color applied to the displayed number.' }),
  ),
  colorRules: Schema.optionalKey(
    Schema.Array(ClickStackNumberTileColorConditionSchema).annotate({
      description:
        'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
    }),
  ),
  backgroundChart: Schema.optionalKey(ClickStackBackgroundChartSchema),
})

export type ClickStackNumberPromqlChartConfig = Schema.Schema.Type<
  typeof ClickStackNumberPromqlChartConfigSchema
>

export const ClickStackNumberChartConfigSchema = Schema.Union([
  ClickStackNumberBuilderChartConfigSchema,
  ClickStackNumberRawSqlChartConfigSchema,
  ClickStackNumberPromqlChartConfigSchema,
])

export type ClickStackNumberChartConfig = Schema.Schema.Type<
  typeof ClickStackNumberChartConfigSchema
>

export const ClickStackAlertNumberBuilderChartConfigSchema = (() => {
  const M0 = ClickStackNumberBuilderChartConfigSchema
  const M1 = ClickStackAlertChartConfigOverlaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAlertNumberBuilderChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertNumberBuilderChartConfigSchema
>

export const ClickStackAlertNumberRawSqlChartConfigSchema = (() => {
  const M0 = ClickStackNumberRawSqlChartConfigSchema
  const M1 = ClickStackAlertChartConfigOverlaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAlertNumberRawSqlChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertNumberRawSqlChartConfigSchema
>

export const ClickStackAlertNumberPromqlChartConfigSchema = (() => {
  const M0 = ClickStackNumberPromqlChartConfigSchema
  const M1 = ClickStackAlertChartConfigOverlaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAlertNumberPromqlChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertNumberPromqlChartConfigSchema
>

export const ClickStackAlertNumberChartConfigSchema = Schema.Union([
  ClickStackAlertNumberBuilderChartConfigSchema,
  ClickStackAlertNumberRawSqlChartConfigSchema,
  ClickStackAlertNumberPromqlChartConfigSchema,
])

export type ClickStackAlertNumberChartConfig = Schema.Schema.Type<
  typeof ClickStackAlertNumberChartConfigSchema
>

export const ClickStackAlertChartConfigSchema = Schema.Union([
  ClickStackAlertLineChartConfigSchema,
  ClickStackAlertBarChartConfigSchema,
  ClickStackAlertStackedLineChartConfigSchema,
  ClickStackAlertNumberChartConfigSchema,
])

export type ClickStackAlertChartConfig = Schema.Schema.Type<typeof ClickStackAlertChartConfigSchema>

export const ClickStackAlertExecutionErrorSchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the error occurred.',
    jsonSchemaExamples: ['2026-04-17T12:00:00.000Z'],
  }),
  type: Schema.Literals([
    'QUERY_ERROR',
    'QUERY_TIMEOUT',
    'WEBHOOK_ERROR',
    'INVALID_ALERT',
    'UNKNOWN',
  ]).annotate({ description: 'Category of the error.', jsonSchemaExamples: ['QUERY_ERROR'] }),
  message: Schema.String.annotate({
    description: 'Human-readable error message.',
    jsonSchemaExamples: ['Query timed out after 30s'],
  }),
})

export type ClickStackAlertExecutionError = Schema.Schema.Type<
  typeof ClickStackAlertExecutionErrorSchema
>

export const ClickStackAlertSilencedSchema = Schema.Struct({
  by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'User ID who silenced the alert.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a234567'],
    }),
  ),
  at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Silence start timestamp.',
      jsonSchemaExamples: ['2026-03-19T08:00:00.000Z'],
    }),
  ),
  until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Silence end timestamp.',
      jsonSchemaExamples: ['2026-03-20T08:00:00.000Z'],
    }),
  ),
})

export type ClickStackAlertSilenced = Schema.Schema.Type<typeof ClickStackAlertSilencedSchema>

export const ClickStackAlertChannelEmailSchema = Schema.Struct({
  type: Schema.Literals(['webhook', 'email']).annotate({
    description: 'Channel type. Must be "email" for email alerts.',
  }),
  emailRecipients: Schema.Array(Schema.String).annotate({
    description: 'Email recipients for email alerts.',
  }),
})

export type ClickStackAlertChannelEmail = Schema.Schema.Type<
  typeof ClickStackAlertChannelEmailSchema
>

export const ClickStackAlertChannelWebhookSchema = Schema.Struct({
  type: Schema.Literals(['webhook', 'email']).annotate({
    description: 'Channel type. Must be "webhook" for webhook alerts.',
  }),
  webhookId: Schema.String.annotate({
    description: 'Webhook destination ID.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a789012'],
  }),
  webhookService: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Webhook service type (e.g., slack_api).',
      jsonSchemaExamples: ['slack_api'],
    }),
  ),
  slackChannelId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Slack channel ID for Slack webhooks.',
      jsonSchemaExamples: ['C01ABCDEF23'],
    }),
  ),
  severity: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['critical', 'error', 'warning', 'info'])).annotate({
      description: 'Severity label used by PagerDuty API webhooks.',
    }),
  ),
})

export type ClickStackAlertChannelWebhook = Schema.Schema.Type<
  typeof ClickStackAlertChannelWebhookSchema
>

export const ClickStackAlertChannelSchema = Schema.Union([
  ClickStackAlertChannelEmailSchema,
  ClickStackAlertChannelWebhookSchema,
])

export type ClickStackAlertChannel = Schema.Schema.Type<typeof ClickStackAlertChannelSchema>

export const ClickStackAlertChannelsSchema = Schema.Array(ClickStackAlertChannelSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
  .annotate({
    description:
      'Notification channels to trigger when the alert fires or resolves. Between 1 and 10 channels; duplicates are rejected.',
  })

export type ClickStackAlertChannels = Schema.Schema.Type<typeof ClickStackAlertChannelsSchema>

export const ClickStackAlertResponseSchema = Schema.Struct({
  dashboardId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Dashboard ID for tile-based alerts.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
    }),
  ),
  tileId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a901234'],
    }),
  ),
  savedSearchId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Saved search ID for saved_search alerts.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a345678'],
    }),
  ),
  groupBy: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Group-by key for saved search alerts.',
      jsonSchemaExamples: ['ServiceName'],
    }),
  ),
  chartConfig: Schema.optionalKey(ClickStackAlertChartConfigSchema),
  threshold: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
      jsonSchemaExamples: [100],
    }),
  ),
  thresholdMax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
      jsonSchemaExamples: [500],
    }),
  ),
  interval: Schema.optionalKey(
    Schema.Literals(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d']).annotate({
      description:
        'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
      jsonSchemaExamples: ['1h'],
    }),
  ),
  scheduleOffsetMinutes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
      jsonSchemaExamples: [2],
    }),
  ),
  scheduleStartAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
      jsonSchemaExamples: ['2026-02-08T10:00:00.000Z'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['saved_search', 'tile', 'inline']).annotate({
      description: 'Alert source type (tile-based or saved search).',
      jsonSchemaExamples: ['tile'],
    }),
  ),
  thresholdType: Schema.optionalKey(
    Schema.Literals([
      'above',
      'below',
      'above_exclusive',
      'below_or_equal',
      'equal',
      'not_equal',
      'between',
      'not_between',
    ]).annotate({ description: 'Threshold comparison direction.', jsonSchemaExamples: ['above'] }),
  ),
  channel: Schema.optionalKey(ClickStackAlertChannelSchema),
  channels: Schema.optionalKey(ClickStackAlertChannelsSchema),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
      jsonSchemaExamples: ['Errors for {{group}} hit {{value}}'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Alert message template.',
      jsonSchemaExamples: ['Test Alert Message'],
    }),
  ),
  note: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Freeform note for the alert. Supports markdown formatting.',
      jsonSchemaExamples: [
        'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
      ],
    }),
  ),
  numConsecutiveWindows: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
      jsonSchemaExamples: [3],
    }),
  ),
  displayName: Schema.String.annotate({
    description:
      'The display name for the alert in the UI. Derived from the saved search name, dashboard tile name, or inline chartConfig name when not explicitly set.',
    jsonSchemaExamples: ['Checkout error spike'],
  }),
  tags: Schema.Array(Schema.String).annotate({
    description:
      'The tags for the alert. Derived from the tags of the referenced saved search or dashboard when not explicitly set; inline alerts default to an empty list.',
    jsonSchemaExamples: [['checkout', 'p1']],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique alert identifier.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a123456'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING']).annotate({
      description: 'Current alert state.',
      jsonSchemaExamples: ['ALERT'],
    }),
  ),
  teamId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Team identifier.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a345678'],
    }),
  ),
  silenced: Schema.optionalKey(Schema.Union([ClickStackAlertSilencedSchema, Schema.Null])),
  executionErrors: Schema.optionalKey(
    Schema.Array(ClickStackAlertExecutionErrorSchema).annotate({
      description: 'Errors recorded during the most recent alert execution, if any.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Creation timestamp.',
      jsonSchemaExamples: ['2023-01-01T00:00:00.000Z'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Last update timestamp.',
      jsonSchemaExamples: ['2023-01-01T00:00:00.000Z'],
    }),
  ),
})

export type ClickStackAlertResponse = Schema.Schema.Type<typeof ClickStackAlertResponseSchema>

export const ClickStackCreateAlertRequestSchema = Schema.Struct({
  dashboardId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Dashboard ID for tile-based alerts.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
    }),
  ),
  tileId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a901234'],
    }),
  ),
  savedSearchId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Saved search ID for saved_search alerts.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a345678'],
    }),
  ),
  groupBy: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Group-by key for saved search alerts.',
      jsonSchemaExamples: ['ServiceName'],
    }),
  ),
  chartConfig: Schema.optionalKey(ClickStackAlertChartConfigSchema),
  threshold: Schema.Number.annotate({
    description:
      'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
    jsonSchemaExamples: [100],
  }),
  thresholdMax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
      jsonSchemaExamples: [500],
    }),
  ),
  interval: Schema.Literals(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d']).annotate({
    description:
      'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
    jsonSchemaExamples: ['1h'],
  }),
  scheduleOffsetMinutes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
      jsonSchemaExamples: [2],
    }),
  ),
  scheduleStartAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
      jsonSchemaExamples: ['2026-02-08T10:00:00.000Z'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['saved_search', 'tile', 'inline']).annotate({
      description: 'Alert source type (tile-based or saved search).',
      jsonSchemaExamples: ['tile'],
    }),
  ),
  thresholdType: Schema.Literals([
    'above',
    'below',
    'above_exclusive',
    'below_or_equal',
    'equal',
    'not_equal',
    'between',
    'not_between',
  ]).annotate({ description: 'Threshold comparison direction.', jsonSchemaExamples: ['above'] }),
  channel: Schema.optionalKey(ClickStackAlertChannelSchema),
  channels: Schema.optionalKey(ClickStackAlertChannelsSchema),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
      jsonSchemaExamples: ['Errors for {{group}} hit {{value}}'],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
      jsonSchemaExamples: ['Checkout error spike'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
      jsonSchemaExamples: [['checkout', 'p1']],
    }),
  ),
  message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Alert message template.',
      jsonSchemaExamples: ['Test Alert Message'],
    }),
  ),
  note: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Freeform note for the alert. Supports markdown formatting.',
      jsonSchemaExamples: [
        'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
      ],
    }),
  ),
  numConsecutiveWindows: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
      jsonSchemaExamples: [3],
    }),
  ),
})

export type ClickStackCreateAlertRequest = Schema.Schema.Type<
  typeof ClickStackCreateAlertRequestSchema
>

export const ClickStackUpdateAlertRequestSchema = Schema.Struct({
  dashboardId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Dashboard ID for tile-based alerts.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
    }),
  ),
  tileId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a901234'],
    }),
  ),
  savedSearchId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Saved search ID for saved_search alerts.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a345678'],
    }),
  ),
  groupBy: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Group-by key for saved search alerts.',
      jsonSchemaExamples: ['ServiceName'],
    }),
  ),
  chartConfig: Schema.optionalKey(ClickStackAlertChartConfigSchema),
  threshold: Schema.Number.annotate({
    description:
      'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
    jsonSchemaExamples: [100],
  }),
  thresholdMax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
      jsonSchemaExamples: [500],
    }),
  ),
  interval: Schema.Literals(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d']).annotate({
    description:
      'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
    jsonSchemaExamples: ['1h'],
  }),
  scheduleOffsetMinutes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
      jsonSchemaExamples: [2],
    }),
  ),
  scheduleStartAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
      jsonSchemaExamples: ['2026-02-08T10:00:00.000Z'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['saved_search', 'tile', 'inline']).annotate({
      description: 'Alert source type (tile-based or saved search).',
      jsonSchemaExamples: ['tile'],
    }),
  ),
  thresholdType: Schema.Literals([
    'above',
    'below',
    'above_exclusive',
    'below_or_equal',
    'equal',
    'not_equal',
    'between',
    'not_between',
  ]).annotate({ description: 'Threshold comparison direction.', jsonSchemaExamples: ['above'] }),
  channel: Schema.optionalKey(ClickStackAlertChannelSchema),
  channels: Schema.optionalKey(ClickStackAlertChannelsSchema),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
      jsonSchemaExamples: ['Errors for {{group}} hit {{value}}'],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
      jsonSchemaExamples: ['Checkout error spike'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
      jsonSchemaExamples: [['checkout', 'p1']],
    }),
  ),
  message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Alert message template.',
      jsonSchemaExamples: ['Test Alert Message'],
    }),
  ),
  note: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Freeform note for the alert. Supports markdown formatting.',
      jsonSchemaExamples: [
        'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
      ],
    }),
  ),
  numConsecutiveWindows: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
      jsonSchemaExamples: [3],
    }),
  ),
})

export type ClickStackUpdateAlertRequest = Schema.Schema.Type<
  typeof ClickStackUpdateAlertRequestSchema
>

export const ClickStackSqlSavedFilterValueSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('sql').annotate({ description: 'Filter type.', jsonSchemaExamples: ['sql'] }),
  ),
  condition: Schema.String.annotate({
    description:
      'SQL filter condition. For example use expressions in the form "column IN (\'value\')".',
    jsonSchemaExamples: ["ServiceName IN ('hdx-oss-dev-api')"],
  }),
})

export type ClickStackSqlSavedFilterValue = Schema.Schema.Type<
  typeof ClickStackSqlSavedFilterValueSchema
>

export const ClickStackVariableSavedFilterValueSchema = Schema.Struct({
  type: Schema.Literal('variable').annotate({
    description: 'Filter type.',
    jsonSchemaExamples: ['variable'],
  }),
  name: Schema.String.annotate({
    description:
      'The variableName of the dashboard variable this selection belongs to. Only allowed for variable-enabled filters.',
    jsonSchemaExamples: ['service'],
  }),
  values: Schema.Array(Schema.String).annotate({
    description: 'Selected values. Ignored when "all" is true.',
    jsonSchemaExamples: [['hdx-oss-dev-api']],
  }),
  all: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to true to select every available value rather than a fixed list, which only SOURCE_FILTER filters offer (and only for columns their source declares with allowAll). Send an empty "values" alongside it. Allowed values: true.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type ClickStackVariableSavedFilterValue = Schema.Schema.Type<
  typeof ClickStackVariableSavedFilterValueSchema
>

export const ClickStackAdhocFilterConditionSchema = Schema.Struct({
  key: Schema.String.annotate({
    description:
      'A SQL expression (column or map access) for sql filters, or a label name for promql filters.',
    jsonSchemaExamples: ['ServiceName'],
  }),
  operator: Schema.String.annotate({
    description:
      "Comparison operator. =~ and !~ match a regular expression. IN takes one value per condition. LIKE and NOT LIKE apply to sql filters only; a condition its filter's sourceType can't express is not applied. Allowed values: '=', '!=', '=~', '!~', 'LIKE', 'NOT LIKE', 'IN'.",
    jsonSchemaExamples: ['='],
  }),
  value: Schema.String.annotate({
    description: 'Value, pattern, or regular expression to compare against.',
    jsonSchemaExamples: ['api'],
  }),
})

export type ClickStackAdhocFilterCondition = Schema.Schema.Type<
  typeof ClickStackAdhocFilterConditionSchema
>

export const ClickStackAdhocSavedFilterValueSchema = Schema.Struct({
  type: Schema.Literal('adhoc').annotate({
    description: 'Filter type.',
    jsonSchemaExamples: ['adhoc'],
  }),
  name: Schema.String.annotate({
    description: 'The variableName of the ADHOC filter these conditions belong to.',
    jsonSchemaExamples: ['conditions'],
  }),
  conditions: Schema.Array(ClickStackAdhocFilterConditionSchema).annotate({
    description: "The filter's conditions.",
  }),
})

export type ClickStackAdhocSavedFilterValue = Schema.Schema.Type<
  typeof ClickStackAdhocSavedFilterValueSchema
>

export const ClickStackSavedFilterValueSchema = Schema.Union([
  ClickStackSqlSavedFilterValueSchema,
  ClickStackVariableSavedFilterValueSchema,
  ClickStackAdhocSavedFilterValueSchema,
])

export type ClickStackSavedFilterValue = Schema.Schema.Type<typeof ClickStackSavedFilterValueSchema>

export const ClickStackTimeChartSeriesSchema = Schema.Struct({
  type: Schema.Literal('time').annotate({
    description: 'Series type discriminator. Must be "time" for time-series charts.',
    jsonSchemaExamples: ['time'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the data source to query',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
  aggFn: Schema.Literals([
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
  ]).annotate({
    description: 'Aggregation function to apply to the field or metric value',
    jsonSchemaExamples: ['count'],
  }),
  level: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
      jsonSchemaExamples: [0.95],
    }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Column or expression to aggregate (required for most aggregation functions except count)',
      jsonSchemaExamples: ['duration'],
    }),
  ),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name for the series in the chart',
      jsonSchemaExamples: ['Request Duration'],
    }),
  ),
  where: Schema.String.annotate({
    description: 'Filter query for the data (syntax depends on whereLanguage)',
    jsonSchemaExamples: ['service:api'],
  }),
  whereLanguage: Schema.Literals(['sql', 'lucene']).annotate({
    description: 'Query language for the where clause',
    jsonSchemaExamples: ['lucene'],
  }),
  groupBy: Schema.Array(Schema.String).annotate({
    description: 'Fields to group results by (creates separate series for each group)',
    jsonSchemaExamples: [['host']],
  }),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  metricDataType: Schema.optionalKey(
    Schema.Literals(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram']).annotate({
      description: 'Metric data type, only for metrics data sources.',
      jsonSchemaExamples: ['sum'],
    }),
  ),
  metricName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Metric name for metrics data sources',
      jsonSchemaExamples: ['http.server.duration'],
    }),
  ),
  displayType: Schema.optionalKey(
    Schema.Literals(['stacked_bar', 'stacked_line', 'line']).annotate({
      description: 'Visual representation type for the time series',
      jsonSchemaExamples: ['line'],
    }),
  ),
})

export type ClickStackTimeChartSeries = Schema.Schema.Type<typeof ClickStackTimeChartSeriesSchema>

export const ClickStackTableChartSeriesSchema = Schema.Struct({
  type: Schema.Literal('table').annotate({
    description: 'Series type discriminator. Must be "table" for table charts.',
    jsonSchemaExamples: ['table'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the data source to query',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
  aggFn: Schema.Literals([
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
  ]).annotate({
    description: 'Aggregation function to apply to the field or metric value',
    jsonSchemaExamples: ['count'],
  }),
  level: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
      jsonSchemaExamples: [0.95],
    }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Column or expression to aggregate (required for most aggregation functions except count)',
      jsonSchemaExamples: ['duration'],
    }),
  ),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name for the series',
      jsonSchemaExamples: ['Total Count'],
    }),
  ),
  where: Schema.String.annotate({
    description: 'Filter query for the data (syntax depends on whereLanguage)',
    jsonSchemaExamples: ['level:error'],
  }),
  whereLanguage: Schema.Literals(['sql', 'lucene']).annotate({
    description: 'Query language for the where clause',
    jsonSchemaExamples: ['lucene'],
  }),
  groupBy: Schema.Array(Schema.String).annotate({
    description: 'Fields to group results by (creates separate rows for each group)',
    jsonSchemaExamples: [['errorType']],
  }),
  sortOrder: Schema.optionalKey(
    Schema.Literals(['desc', 'asc']).annotate({
      description: 'Sort order for table rows',
      jsonSchemaExamples: ['desc'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  metricDataType: Schema.optionalKey(
    Schema.Literals(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram']).annotate({
      description: 'Metric data type, only for metrics data sources.',
      jsonSchemaExamples: ['sum'],
    }),
  ),
  metricName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Metric name for metrics data sources',
      jsonSchemaExamples: ['http.server.duration'],
    }),
  ),
})

export type ClickStackTableChartSeries = Schema.Schema.Type<typeof ClickStackTableChartSeriesSchema>

export const ClickStackNumberChartSeriesSchema = Schema.Struct({
  type: Schema.Literal('number').annotate({
    description: 'Series type discriminator. Must be "number" for single-value number charts.',
    jsonSchemaExamples: ['number'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the data source to query',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
  aggFn: Schema.Literals([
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
  ]).annotate({
    description: 'Aggregation function to apply to the field or metric value',
    jsonSchemaExamples: ['count'],
  }),
  level: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
      jsonSchemaExamples: [0.95],
    }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Column or expression to aggregate (required for most aggregation functions except count)',
      jsonSchemaExamples: ['duration'],
    }),
  ),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name for the series in the chart',
      jsonSchemaExamples: ['Total Requests'],
    }),
  ),
  where: Schema.String.annotate({
    description: 'Filter query for the data (syntax depends on whereLanguage)',
    jsonSchemaExamples: ['service:api'],
  }),
  whereLanguage: Schema.Literals(['sql', 'lucene']).annotate({
    description: 'Query language for the where clause',
    jsonSchemaExamples: ['lucene'],
  }),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  metricDataType: Schema.optionalKey(
    Schema.Literals(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram']).annotate({
      description: 'Metric data type, only for metrics data sources.',
      jsonSchemaExamples: ['sum'],
    }),
  ),
  metricName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Metric name for metrics data sources.',
      jsonSchemaExamples: ['http.server.duration'],
    }),
  ),
})

export type ClickStackNumberChartSeries = Schema.Schema.Type<
  typeof ClickStackNumberChartSeriesSchema
>

export const ClickStackSearchChartSeriesSchema = Schema.Struct({
  type: Schema.Literal('search').annotate({
    description: 'Series type discriminator. Must be "search" for search/log viewer charts.',
    jsonSchemaExamples: ['search'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the data source to query',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
  fields: Schema.Array(Schema.String).annotate({
    description: 'List of field names to display in the search results table',
    jsonSchemaExamples: [['timestamp', 'level', 'message']],
  }),
  where: Schema.String.annotate({
    description: 'Filter query for the data (syntax depends on whereLanguage)',
    jsonSchemaExamples: ['level:error'],
  }),
  whereLanguage: Schema.Literals(['sql', 'lucene']).annotate({
    description: 'Query language for the where clause',
    jsonSchemaExamples: ['lucene'],
  }),
})

export type ClickStackSearchChartSeries = Schema.Schema.Type<
  typeof ClickStackSearchChartSeriesSchema
>

export const ClickStackMarkdownChartSeriesSchema = Schema.Struct({
  type: Schema.Literal('markdown').annotate({
    description: 'Series type discriminator. Must be "markdown" for markdown text widgets.',
    jsonSchemaExamples: ['markdown'],
  }),
  content: Schema.String.annotate({
    description: 'Markdown content to render inside the widget.',
    jsonSchemaExamples: ['# Dashboard Title\n\nThis is a markdown widget.'],
  }),
})

export type ClickStackMarkdownChartSeries = Schema.Schema.Type<
  typeof ClickStackMarkdownChartSeriesSchema
>

export const ClickStackDashboardChartSeriesSchema = Schema.Union([
  ClickStackTimeChartSeriesSchema,
  ClickStackTableChartSeriesSchema,
  ClickStackNumberChartSeriesSchema,
  ClickStackSearchChartSeriesSchema,
  ClickStackMarkdownChartSeriesSchema,
])

export type ClickStackDashboardChartSeries = Schema.Schema.Type<
  typeof ClickStackDashboardChartSeriesSchema
>

export const ClickStackOnClickTargetIdVariantSchema = Schema.Struct({
  mode: Schema.Literal('id').annotate({
    description: 'Target is a single dashboard or log/trace source',
    jsonSchemaExamples: ['id'],
  }),
  id: Schema.String.annotate({
    description: 'ID of the target source (for search) or dashboard (for dashboard).',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
})

export type ClickStackOnClickTargetIdVariant = Schema.Schema.Type<
  typeof ClickStackOnClickTargetIdVariantSchema
>

export const ClickStackOnClickTargetTemplateVariantSchema = Schema.Struct({
  mode: Schema.Literal('template').annotate({
    description: 'Target is matched by name against the template.',
    jsonSchemaExamples: ['template'],
  }),
  template: Schema.String.annotate({
    description: 'Name template rendered against the clicked row; supports `{{column}}` variables.',
    jsonSchemaExamples: ['{{ServiceName}}'],
  }),
})

export type ClickStackOnClickTargetTemplateVariant = Schema.Schema.Type<
  typeof ClickStackOnClickTargetTemplateVariantSchema
>

export const ClickStackOnClickTargetSchema = Schema.Union([
  ClickStackOnClickTargetIdVariantSchema,
  ClickStackOnClickTargetTemplateVariantSchema,
])

export type ClickStackOnClickTarget = Schema.Schema.Type<typeof ClickStackOnClickTargetSchema>

export const ClickStackOnClickFilterTemplateSchema = Schema.Struct({
  kind: Schema.Literal('expressionTemplate').annotate({
    description: 'Filter template kind. Currently only "expressionTemplate" is supported.',
    jsonSchemaExamples: ['expressionTemplate'],
  }),
  expression: Schema.String.annotate({
    description: 'The column/expression to filter the destination by (e.g. "ServiceName").',
    jsonSchemaExamples: ['ServiceName'],
  }),
  template: Schema.String.annotate({
    description:
      'Value template rendered against the clicked row; supports row column variables in `{{column}}` form (e.g. `{{ServiceName}}`).',
    jsonSchemaExamples: ['{{ServiceName}}'],
  }),
})

export type ClickStackOnClickFilterTemplate = Schema.Schema.Type<
  typeof ClickStackOnClickFilterTemplateSchema
>

export const ClickStackOnClickSearchSchema = Schema.Struct({
  type: Schema.Literal('search').annotate({
    description: 'OnClick variant discriminator. Must be "search" for search link-outs.',
    jsonSchemaExamples: ['search'],
  }),
  target: ClickStackOnClickTargetSchema,
  whereTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional WHERE clause template applied to the destination search.',
      jsonSchemaExamples: ["ServiceName = '{{ServiceName}}'"],
    }),
  ),
  whereLanguage: Schema.optionalKey(
    Schema.Literals(['sql', 'lucene']).annotate({
      description: 'Language of the rendered whereTemplate.',
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(ClickStackOnClickFilterTemplateSchema).annotate({
      description: 'Optional dashboard filter templates rendered against the clicked row.',
    }),
  ),
})

export type ClickStackOnClickSearch = Schema.Schema.Type<typeof ClickStackOnClickSearchSchema>

export const ClickStackOnClickDashboardSchema = Schema.Struct({
  type: Schema.Literal('dashboard').annotate({
    description: 'OnClick variant discriminator. Must be "dashboard" for dashboard link-outs.',
    jsonSchemaExamples: ['dashboard'],
  }),
  target: ClickStackOnClickTargetSchema,
  whereTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional WHERE clause template applied to the destination dashboard.',
      jsonSchemaExamples: ["ServiceName = '{{ServiceName}}'"],
    }),
  ),
  whereLanguage: Schema.optionalKey(
    Schema.Literals(['sql', 'lucene']).annotate({
      description: 'Language of the rendered whereTemplate.',
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(ClickStackOnClickFilterTemplateSchema).annotate({
      description: 'Optional dashboard filter templates rendered against the clicked row.',
    }),
  ),
})

export type ClickStackOnClickDashboard = Schema.Schema.Type<typeof ClickStackOnClickDashboardSchema>

export const ClickStackOnClickExternalSchema = Schema.Struct({
  type: Schema.Literal('external').annotate({
    description: 'OnClick variant discriminator. Must be "external" for external link-outs.',
    jsonSchemaExamples: ['external'],
  }),
  urlTemplate: Schema.String.annotate({
    description:
      'Handlebars template rendered against the clicked row; supports `{{column}}` variables. The rendered value must be an absolute http(s) URL.',
    jsonSchemaExamples: ['https://example.com/d/abc?var-service={{ServiceName}}'],
  }),
})

export type ClickStackOnClickExternal = Schema.Schema.Type<typeof ClickStackOnClickExternalSchema>

export const ClickStackOnClickSchema = Schema.Union([
  ClickStackOnClickSearchSchema,
  ClickStackOnClickDashboardSchema,
  ClickStackOnClickExternalSchema,
])

export type ClickStackOnClick = Schema.Schema.Type<typeof ClickStackOnClickSchema>

export const ClickStackTableBuilderChartConfigSchema = Schema.Struct({
  displayType: Schema.Literal('table').annotate({
    description: 'Display type discriminator. Must be "table" for table charts.',
    jsonSchemaExamples: ['table'],
  }),
  sourceId: Schema.String.annotate({
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  select: Schema.Array(ClickStackSelectItemSchema).annotate({
    description:
      'One or more aggregated values to display as table columns. When asRatio is true, exactly two select items are required.',
  }),
  groupBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Field expression to group results by (one row per group value).',
      jsonSchemaExamples: ['service'],
    }),
  ),
  having: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Post-aggregation SQL HAVING condition.',
      jsonSchemaExamples: ['count > 100'],
    }),
  ),
  orderBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SQL ORDER BY expression for sorting table rows.',
      jsonSchemaExamples: ['count DESC'],
    }),
  ),
  asRatio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Display select[0] / select[1] as a ratio. Requires exactly two select items.',
      jsonSchemaExamples: [false],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  groupByColumnsOnLeft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, render Group By columns to the left of series columns in the table. Defaults to false (Group By columns on the right).',
      jsonSchemaExamples: [false],
    }),
  ),
  onClick: Schema.optionalKey(ClickStackOnClickSchema),
  formulas: Schema.optionalKey(
    Schema.Array(ClickStackFormulaSchema).annotate({
      description:
        'Derived columns computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    }),
  ),
  showOperandSeries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Only meaningful with formulas. When false, only the formula columns are returned; the raw operand columns are hidden.',
    }),
  ),
})

export type ClickStackTableBuilderChartConfig = Schema.Schema.Type<
  typeof ClickStackTableBuilderChartConfigSchema
>

export const ClickStackPieBuilderChartConfigSchema = Schema.Struct({
  displayType: Schema.Literal('pie').annotate({
    description: 'Display type discriminator. Must be "pie" for pie charts.',
    jsonSchemaExamples: ['pie'],
  }),
  sourceId: Schema.String.annotate({
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  select: Schema.Array(ClickStackSelectItemSchema).annotate({
    description: 'Exactly one aggregated value used to size each pie slice.',
  }),
  groupBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Field expression to group results by (one slice per group value).',
      jsonSchemaExamples: ['service'],
    }),
  ),
  orderBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional custom SQL ORDER BY expression (raw SQL). Overrides the default value-descending ordering and, when combined with "limit", controls which slices are kept.',
      jsonSchemaExamples: ['"Count" DESC'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of slices (SQL LIMIT). Without a custom "orderBy" the query keeps the groups with the largest aggregated values; with an "orderBy" it keeps the first slices in that order. Omit or set 0 to fetch all groups.',
      jsonSchemaExamples: [10],
    }),
  ),
})

export type ClickStackPieBuilderChartConfig = Schema.Schema.Type<
  typeof ClickStackPieBuilderChartConfigSchema
>

export const ClickStackCategoricalBarBuilderChartConfigSchema = Schema.Struct({
  displayType: Schema.Literal('bar').annotate({
    description: 'Display type discriminator. Must be "bar" for categorical bar charts.',
    jsonSchemaExamples: ['bar'],
  }),
  sourceId: Schema.String.annotate({
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  select: Schema.Array(ClickStackSelectItemSchema).annotate({
    description: 'Exactly one aggregated value used to size each bar.',
  }),
  groupBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Field expression to group results by (one bar per group value).',
      jsonSchemaExamples: ['service'],
    }),
  ),
  orderBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional custom SQL ORDER BY expression (raw SQL). Overrides the default value-descending ordering and, when combined with "limit", controls which bars are kept.',
      jsonSchemaExamples: ['"Count" DESC'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of bars (SQL LIMIT). Without a custom "orderBy" the query keeps the groups with the largest aggregated values; with an "orderBy" it keeps the first bars in that order. Omit or set 0 to fetch all groups.',
      jsonSchemaExamples: [10],
    }),
  ),
})

export type ClickStackCategoricalBarBuilderChartConfig = Schema.Schema.Type<
  typeof ClickStackCategoricalBarBuilderChartConfigSchema
>

export const ClickStackHeatmapSelectItemSchema = Schema.Struct({
  valueExpression: Schema.String.annotate({
    description: 'SQL expression for the value being bucketed on the y-axis. Must be non-empty.',
    jsonSchemaExamples: ['Duration'],
  }),
  countExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SQL expression for the count contributing to each bucket. Defaults to "count()" in the editor when omitted.',
      jsonSchemaExamples: ['count()'],
    }),
  ),
  heatmapScaleType: Schema.optionalKey(
    Schema.Literals(['log', 'linear']).annotate({
      description: 'Scale type used to bucket values on the y-axis.',
      jsonSchemaExamples: ['log'],
    }),
  ),
})

export type ClickStackHeatmapSelectItem = Schema.Schema.Type<
  typeof ClickStackHeatmapSelectItemSchema
>

export const ClickStackHeatmapDistributionChartConfigSchema = Schema.Struct({
  displayType: Schema.Literal('heatmap').annotate({
    description: 'Display type discriminator. Must be "heatmap" for heatmap tiles.',
    jsonSchemaExamples: ['heatmap'],
  }),
  heatmapMode: Schema.optionalKey(
    Schema.Literal('distribution').annotate({
      description: 'Heatmap mode. "distribution" is the default when omitted.',
      jsonSchemaExamples: ['distribution'],
    }),
  ),
  sourceId: Schema.String.annotate({
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  select: Schema.Array(ClickStackHeatmapSelectItemSchema).annotate({
    description: 'Exactly one heatmap select item.',
  }),
  where: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Row-level filter (syntax depends on whereLanguage).',
      jsonSchemaExamples: ["ServiceName = 'api'"],
    }),
  ),
  whereLanguage: Schema.optionalKey(
    Schema.Literals(['sql', 'lucene']).annotate({
      description: 'Query language for the where clause.',
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
})

export type ClickStackHeatmapDistributionChartConfig = Schema.Schema.Type<
  typeof ClickStackHeatmapDistributionChartConfigSchema
>

export const ClickStackHeatmapSeriesChartConfigSchema = Schema.Struct({
  displayType: Schema.Literal('heatmap').annotate({
    description: 'Display type discriminator. Must be "heatmap" for heatmap tiles.',
    jsonSchemaExamples: ['heatmap'],
  }),
  heatmapMode: Schema.Literal('series').annotate({
    description: 'Heatmap mode. Must be "series" for series heatmaps.',
    jsonSchemaExamples: ['series'],
  }),
  sourceId: Schema.String.annotate({
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  select: Schema.Array(ClickStackSelectItemSchema).annotate({
    description: 'Exactly one aggregated value used to color each cell.',
  }),
  groupBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Field expression to group results by (one row per group value).',
      jsonSchemaExamples: ['ServiceName'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
})

export type ClickStackHeatmapSeriesChartConfig = Schema.Schema.Type<
  typeof ClickStackHeatmapSeriesChartConfigSchema
>

export const ClickStackHeatmapPromqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('promql').annotate({
    description: 'Must be "promql" to use the PromQL chart config variant.',
    jsonSchemaExamples: ['promql'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a333333'],
  }),
  granularity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      jsonSchemaExamples: ['5 minute'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  displayType: Schema.Literal('heatmap').annotate({
    description: 'Display as a heatmap.',
    jsonSchemaExamples: ['heatmap'],
  }),
  expressions: Schema.Array(ClickStackPromqlRangeExpressionSchema).annotate({
    description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
  }),
  heatmapMode: Schema.optionalKey(
    Schema.Literals(['distribution', 'series', 'histogram']).annotate({
      description:
        '"distribution" buckets the values of all series over time, "series" draws one row per series, and "histogram" draws one row per Prometheus histogram bucket (series need an "le" label). Defaults to "distribution" when omitted.',
      jsonSchemaExamples: ['histogram'],
    }),
  ),
  heatmapScaleType: Schema.optionalKey(
    Schema.Literals(['log', 'linear']).annotate({
      description: 'Y-axis scale of a distribution heatmap.',
      jsonSchemaExamples: ['log'],
    }),
  ),
  legendTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Template for row names of a series heatmap, using the series' Prometheus labels in double braces.",
      jsonSchemaExamples: ['{{job}}'],
    }),
  ),
})

export type ClickStackHeatmapPromqlChartConfig = Schema.Schema.Type<
  typeof ClickStackHeatmapPromqlChartConfigSchema
>

export const ClickStackHeatmapChartConfigSchema = Schema.Union([
  ClickStackHeatmapDistributionChartConfigSchema,
  ClickStackHeatmapSeriesChartConfigSchema,
  ClickStackHeatmapPromqlChartConfigSchema,
])

export type ClickStackHeatmapChartConfig = Schema.Schema.Type<
  typeof ClickStackHeatmapChartConfigSchema
>

export const ClickStackSearchChartConfigSchema = Schema.Struct({
  displayType: Schema.Literal('search').annotate({
    description: 'Display type discriminator. Must be "search" for search/log viewer tiles.',
    jsonSchemaExamples: ['search'],
  }),
  sourceId: Schema.String.annotate({
    description:
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  select: Schema.String.annotate({
    description: 'Comma-separated list of expressions to display.',
    jsonSchemaExamples: ['timestamp, level, message'],
  }),
  where: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter condition for the search (syntax depends on whereLanguage).',
      jsonSchemaExamples: ['level:error'],
    }),
  ),
  whereLanguage: Schema.Literals(['sql', 'lucene']).annotate({
    description: 'Query language for the where clause.',
  }),
})

export type ClickStackSearchChartConfig = Schema.Schema.Type<
  typeof ClickStackSearchChartConfigSchema
>

export const ClickStackEventPatternsChartConfigSchema = Schema.Struct({
  displayType: Schema.Literal('event_patterns').annotate({
    description: 'Display type discriminator. Must be "event_patterns" for pattern mining tiles.',
    jsonSchemaExamples: ['event_patterns'],
  }),
  sourceId: Schema.String.annotate({
    description:
      'ID of the data source to mine patterns from, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  select: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Column or expression to mine patterns from. Leave empty to use the source default (Body for logs, SpanName for traces).',
      jsonSchemaExamples: ['Body'],
    }),
  ),
  where: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filter condition for the pattern mining query (syntax depends on whereLanguage).',
      jsonSchemaExamples: ['level:error'],
    }),
  ),
  whereLanguage: Schema.optionalKey(
    Schema.Literals(['sql', 'lucene']).annotate({
      description: 'Query language for the where clause.',
    }),
  ),
})

export type ClickStackEventPatternsChartConfig = Schema.Schema.Type<
  typeof ClickStackEventPatternsChartConfigSchema
>

export const ClickStackMarkdownChartConfigSchema = Schema.Struct({
  displayType: Schema.Literal('markdown').annotate({
    description: 'Display type discriminator. Must be "markdown" for markdown text tiles.',
    jsonSchemaExamples: ['markdown'],
  }),
  markdown: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Markdown content to render inside the tile.',
      jsonSchemaExamples: ['# Dashboard Title\n\nThis is a markdown widget.'],
    }),
  ),
})

export type ClickStackMarkdownChartConfig = Schema.Schema.Type<
  typeof ClickStackMarkdownChartConfigSchema
>

export const ClickStackTableRawSqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('sql').annotate({
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
    jsonSchemaExamples: ['sql'],
  }),
  connectionId: Schema.String.annotate({
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
  sqlTemplate: Schema.String.annotate({
    description: 'SQL query template to execute. Supports HyperDX template variables.',
    jsonSchemaExamples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
  }),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  displayType: Schema.Literal('table').annotate({
    description: 'Display as a table chart.',
    jsonSchemaExamples: ['table'],
  }),
  onClick: Schema.optionalKey(ClickStackOnClickSchema),
})

export type ClickStackTableRawSqlChartConfig = Schema.Schema.Type<
  typeof ClickStackTableRawSqlChartConfigSchema
>

export const ClickStackPieRawSqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('sql').annotate({
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
    jsonSchemaExamples: ['sql'],
  }),
  connectionId: Schema.String.annotate({
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
  sqlTemplate: Schema.String.annotate({
    description: 'SQL query template to execute. Supports HyperDX template variables.',
    jsonSchemaExamples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
  }),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  displayType: Schema.Literal('pie').annotate({
    description: 'Display as a pie chart.',
    jsonSchemaExamples: ['pie'],
  }),
})

export type ClickStackPieRawSqlChartConfig = Schema.Schema.Type<
  typeof ClickStackPieRawSqlChartConfigSchema
>

export const ClickStackCategoricalBarRawSqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('sql').annotate({
    description: 'Must be "sql" to use the Raw SQL chart config variant.',
    jsonSchemaExamples: ['sql'],
  }),
  connectionId: Schema.String.annotate({
    description:
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
  sqlTemplate: Schema.String.annotate({
    description: 'SQL query template to execute. Supports HyperDX template variables.',
    jsonSchemaExamples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
  }),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  displayType: Schema.Literal('bar').annotate({
    description: 'Display as a categorical bar chart.',
    jsonSchemaExamples: ['bar'],
  }),
})

export type ClickStackCategoricalBarRawSqlChartConfig = Schema.Schema.Type<
  typeof ClickStackCategoricalBarRawSqlChartConfigSchema
>

export const ClickStackTablePromqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('promql').annotate({
    description: 'Must be "promql" to use the PromQL chart config variant.',
    jsonSchemaExamples: ['promql'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a333333'],
  }),
  granularity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      jsonSchemaExamples: ['5 minute'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  displayType: Schema.Literal('table').annotate({
    description: 'Display as a table chart.',
    jsonSchemaExamples: ['table'],
  }),
  expressions: Schema.Array(ClickStackPromqlInstantExpressionSchema).annotate({
    description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
  }),
})

export type ClickStackTablePromqlChartConfig = Schema.Schema.Type<
  typeof ClickStackTablePromqlChartConfigSchema
>

export const ClickStackPiePromqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('promql').annotate({
    description: 'Must be "promql" to use the PromQL chart config variant.',
    jsonSchemaExamples: ['promql'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a333333'],
  }),
  granularity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      jsonSchemaExamples: ['5 minute'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  displayType: Schema.Literal('pie').annotate({
    description: 'Display as a pie chart.',
    jsonSchemaExamples: ['pie'],
  }),
  expressions: Schema.Array(ClickStackPromqlReducibleExpressionSchema).annotate({
    description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
  }),
  legendTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Template for slice names, using the series' Prometheus labels in double braces.",
      jsonSchemaExamples: ['{{job}}'],
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of slices (top-N by value), at most 500. Omit or set 0 to show up to 500.',
      jsonSchemaExamples: [10],
    }),
  ),
})

export type ClickStackPiePromqlChartConfig = Schema.Schema.Type<
  typeof ClickStackPiePromqlChartConfigSchema
>

export const ClickStackCategoricalBarPromqlChartConfigSchema = Schema.Struct({
  configType: Schema.Literal('promql').annotate({
    description: 'Must be "promql" to use the PromQL chart config variant.',
    jsonSchemaExamples: ['promql'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a333333'],
  }),
  granularity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      jsonSchemaExamples: ['5 minute'],
    }),
  ),
  numberFormat: Schema.optionalKey(ClickStackNumberFormatSchema),
  displayType: Schema.Literal('bar').annotate({
    description: 'Display as a categorical bar chart.',
    jsonSchemaExamples: ['bar'],
  }),
  expressions: Schema.Array(ClickStackPromqlReducibleExpressionSchema).annotate({
    description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
  }),
  legendTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description: "Template for bar names, using the series' Prometheus labels in double braces.",
      jsonSchemaExamples: ['{{job}}'],
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of bars (top-N by value), at most 500. Omit or set 0 to show up to 500.',
      jsonSchemaExamples: [10],
    }),
  ),
})

export type ClickStackCategoricalBarPromqlChartConfig = Schema.Schema.Type<
  typeof ClickStackCategoricalBarPromqlChartConfigSchema
>

export const ClickStackTableChartConfigSchema = Schema.Union([
  ClickStackTableBuilderChartConfigSchema,
  ClickStackTableRawSqlChartConfigSchema,
  ClickStackTablePromqlChartConfigSchema,
])

export type ClickStackTableChartConfig = Schema.Schema.Type<typeof ClickStackTableChartConfigSchema>

export const ClickStackPieChartConfigSchema = Schema.Union([
  ClickStackPieBuilderChartConfigSchema,
  ClickStackPieRawSqlChartConfigSchema,
  ClickStackPiePromqlChartConfigSchema,
])

export type ClickStackPieChartConfig = Schema.Schema.Type<typeof ClickStackPieChartConfigSchema>

export const ClickStackCategoricalBarChartConfigSchema = Schema.Union([
  ClickStackCategoricalBarBuilderChartConfigSchema,
  ClickStackCategoricalBarRawSqlChartConfigSchema,
  ClickStackCategoricalBarPromqlChartConfigSchema,
])

export type ClickStackCategoricalBarChartConfig = Schema.Schema.Type<
  typeof ClickStackCategoricalBarChartConfigSchema
>

export const ClickStackTileConfigSchema = Schema.Union([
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

export type ClickStackTileConfig = Schema.Schema.Type<typeof ClickStackTileConfigSchema>

export const ClickStackDashboardContainerTabSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the tab within its container.',
    jsonSchemaExamples: ['errors'],
  }),
  title: Schema.String.annotate({
    description: 'Display title for the tab.',
    jsonSchemaExamples: ['Errors'],
  }),
})

export type ClickStackDashboardContainerTab = Schema.Schema.Type<
  typeof ClickStackDashboardContainerTabSchema
>

export const ClickStackDashboardContainerSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the container within the dashboard.',
    jsonSchemaExamples: ['service-health'],
  }),
  title: Schema.String.annotate({
    description: 'Display title for the container.',
    jsonSchemaExamples: ['Service Health'],
  }),
  collapsed: Schema.Boolean.annotate({
    description: 'Persisted default collapse state. Per-viewer state lives in the URL.',
    jsonSchemaExamples: [false],
  }),
  collapsible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user can collapse the group.',
      jsonSchemaExamples: [true],
    }),
  ),
  bordered: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to show a visual border around the group.',
      jsonSchemaExamples: [true],
    }),
  ),
  tabs: Schema.optionalKey(
    Schema.Array(ClickStackDashboardContainerTabSchema).annotate({
      description:
        'Optional tabs. 2+ entries renders a tab bar; 0-1 entries renders a plain group header. Tiles join a tab via tabId.',
    }),
  ),
})

export type ClickStackDashboardContainer = Schema.Schema.Type<
  typeof ClickStackDashboardContainerSchema
>

export const ClickStackTileOutputSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Display name for the tile',
    jsonSchemaExamples: ['Error Rate'],
  }),
  x: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Horizontal position in the grid (0-based)',
    jsonSchemaExamples: [0],
  }),
  y: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Vertical position in the grid (0-based)',
    jsonSchemaExamples: [0],
  }),
  w: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Width in grid units',
    jsonSchemaExamples: [6],
  }),
  h: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Height in grid units',
    jsonSchemaExamples: [3],
  }),
  config: Schema.optionalKey(ClickStackTileConfigSchema),
  containerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'References a DashboardContainer by id. Tiles without containerId render in the default ungrouped area.',
      jsonSchemaExamples: ['service-health'],
    }),
  ),
  tabId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "References a tab inside the tile's container by id. Requires containerId to be set, and the container to declare a matching tab.",
      jsonSchemaExamples: ['errors'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short explanation of the tile, shown as a tooltip next to its name.',
      jsonSchemaExamples: ['Share of API requests that returned a 5xx response.'],
    }),
  ),
  id: Schema.String.annotate({
    description: 'Unique tile ID assigned by the server.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a901234'],
  }),
})

export type ClickStackTileOutput = Schema.Schema.Type<typeof ClickStackTileOutputSchema>

export const ClickStackTileInputSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Display name for the tile',
    jsonSchemaExamples: ['Error Rate'],
  }),
  x: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Horizontal position in the grid (0-based)',
    jsonSchemaExamples: [0],
  }),
  y: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Vertical position in the grid (0-based)',
    jsonSchemaExamples: [0],
  }),
  w: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Width in grid units',
    jsonSchemaExamples: [6],
  }),
  h: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Height in grid units',
    jsonSchemaExamples: [3],
  }),
  config: Schema.optionalKey(ClickStackTileConfigSchema),
  containerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'References a DashboardContainer by id. Tiles without containerId render in the default ungrouped area.',
      jsonSchemaExamples: ['service-health'],
    }),
  ),
  tabId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "References a tab inside the tile's container by id. Requires containerId to be set, and the container to declare a matching tab.",
      jsonSchemaExamples: ['errors'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short explanation of the tile, shown as a tooltip next to its name.',
      jsonSchemaExamples: ['Share of API requests that returned a 5xx response.'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional tile ID. Omit to generate a new ID.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a901234'],
    }),
  ),
  asRatio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Display two series as a ratio (series[0] / series[1]). Only applicable when providing "series". Deprecated in favor of "config.asRatio".',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  series: Schema.optionalKey(
    Schema.Array(ClickStackDashboardChartSeriesSchema).annotate({
      description:
        'Data series to display in this tile (all must be the same type). Deprecated; use "config" instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type ClickStackTileInput = Schema.Schema.Type<typeof ClickStackTileInputSchema>

export const ClickStackQueryExpressionFilterInputSchema = Schema.Struct({
  type: Schema.Literal('QUERY_EXPRESSION').annotate({
    description: 'Filter type discriminator. Must be "QUERY_EXPRESSION".',
    jsonSchemaExamples: ['QUERY_EXPRESSION'],
  }),
  name: Schema.String.annotate({
    description: 'Display name for the dashboard filter key',
    jsonSchemaExamples: ['Environment'],
  }),
  expression: Schema.String.annotate({
    description:
      'SQL expression used when querying values for this filter, and when applying this dashboard filter to tiles.',
    jsonSchemaExamples: ['environment'],
  }),
  sourceId: Schema.String.annotate({
    description:
      'Source ID this dashboard filter key applies to, or `$name` of a DATA_SOURCE filter on the dashboard',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  sourceMetricType: Schema.optionalKey(
    Schema.Literals(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram']).annotate({
      description: 'Metric type when source is metrics',
      jsonSchemaExamples: ['gauge'],
    }),
  ),
  where: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional WHERE condition to scope which rows this filter key reads values from',
      jsonSchemaExamples: ['ServiceName:api'],
    }),
  ),
  whereLanguage: Schema.optionalKey(
    Schema.Literals(['sql', 'lucene']).annotate({
      description: 'Language of the where condition',
      jsonSchemaExamples: ['lucene'],
    }),
  ),
  appliesToSourceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional list of source IDs this filter applies to. Omit or provide an empty array to apply the filter to ALL tiles regardless of source. A non-empty array restricts the filter to only tiles whose source ID is in the list; tiles using other sources are not affected by the selected filter value(s). Scopes the broadcast condition only, so a non-empty array is rejected when isBroadcastEnabled is false, and is omitted from responses for such a filter.',
      jsonSchemaExamples: [['65f5e4a3b9e77c001a111111']],
    }),
  ),
  isBroadcastEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the selected value is applied as a filter condition on every builder tile this filter applies to (see appliesToSourceIds), and every raw sql tile using the $__filters macro. Omitting the field means enabled.',
      jsonSchemaExamples: [false],
    }),
  ),
  isVariableEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the selected value is exposed to tile queries as a dashboard variable named by variableName. Tiles may reference it as `$variableName` or using the (preferred) `$__filter($<variableName>)` and `$__conditionalAll(<condition>, $<variableName>)` macros.',
      jsonSchemaExamples: [true],
    }),
  ),
  variableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Token tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed, so a variable-enabled filter whose name derives nothing usable must send this field explicitly. Variable names must be unique across a dashboard's variable-enabled filters. Names the variable only, so the field is rejected when isVariableEnabled is not true, and is omitted from responses for such a filter.",
      jsonSchemaExamples: ['environment'],
    }),
  ),
  minSelections: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      jsonSchemaExamples: [1],
    }),
  ),
  isGlobalRequirement: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
      jsonSchemaExamples: [true],
    }),
  ),
  maxSelections: Schema.optionalKey(
    Schema.Literal(1).annotate({
      description:
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
      jsonSchemaExamples: [1],
    }),
  ),
})

export type ClickStackQueryExpressionFilterInput = Schema.Schema.Type<
  typeof ClickStackQueryExpressionFilterInputSchema
>

export const ClickStackStaticListFilterInputSchema = Schema.Struct({
  type: Schema.Literal('STATIC_LIST').annotate({
    description: 'Discriminator. Must be "STATIC_LIST".',
    jsonSchemaExamples: ['STATIC_LIST'],
  }),
  name: Schema.String.annotate({
    description: 'Display name for the dashboard filter key',
    jsonSchemaExamples: ['Environment'],
  }),
  options: Schema.Array(Schema.String).annotate({
    description:
      "The values this filter's dropdown offers. Must be non-empty and free of duplicates.",
    jsonSchemaExamples: [['prod', 'staging', 'dev']],
  }),
  isBroadcastEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Must be false — there is no expression to broadcast. Omit it and it is false. Allowed values: false.',
      jsonSchemaExamples: [false],
    }),
  ),
  isVariableEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`, or with the `$__filter(<expression>, $<variableName>)` and `$__conditionalAll(<condition>, $<variableName>)` macros. The one-argument `$__filter($<variableName>)` form renders the filter's own expression, which this kind of filter does not have, so it reports that the expression must be passed explicitly. Allowed values: true.",
      jsonSchemaExamples: [true],
    }),
  ),
  variableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Token tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed, so a variable-enabled filter whose name derives nothing usable must send this field explicitly. Variable names must be unique across a dashboard's variable-enabled filters. Names the variable only, so the field is rejected when isVariableEnabled is not true, and is omitted from responses for such a filter.",
      jsonSchemaExamples: ['environment'],
    }),
  ),
  minSelections: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      jsonSchemaExamples: [1],
    }),
  ),
  isGlobalRequirement: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
      jsonSchemaExamples: [true],
    }),
  ),
  maxSelections: Schema.optionalKey(
    Schema.Literal(1).annotate({
      description:
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
      jsonSchemaExamples: [1],
    }),
  ),
})

export type ClickStackStaticListFilterInput = Schema.Schema.Type<
  typeof ClickStackStaticListFilterInputSchema
>

export const ClickStackPrometheusLabelFilterInputSchema = Schema.Struct({
  type: Schema.Literal('PROMETHEUS_LABEL').annotate({
    description: 'Discriminator. Must be "PROMETHEUS_LABEL".',
    jsonSchemaExamples: ['PROMETHEUS_LABEL'],
  }),
  name: Schema.String.annotate({
    description: 'Display name for the dashboard filter',
    jsonSchemaExamples: ['Pod'],
  }),
  sourceId: Schema.String.annotate({
    description: 'Id of the PromQL source the label values are read from.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a123456'],
  }),
  label: Schema.String.annotate({
    description: 'Label whose values populate the dropdown. Use "__name__" to list metric names.',
    jsonSchemaExamples: ['pod'],
  }),
  match: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional Prometheus series selector narrowing which series the label values are read from.',
      jsonSchemaExamples: ['up{job="api"}'],
    }),
  ),
  isBroadcastEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Must be false or omitted. Allowed values: false.',
      jsonSchemaExamples: [false],
    }),
  ),
  isVariableEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
      jsonSchemaExamples: [true],
    }),
  ),
  variableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Token that tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Variable names must be unique across a dashboard's variable-enabled filters.",
      jsonSchemaExamples: ['pod'],
    }),
  ),
  minSelections: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      jsonSchemaExamples: [1],
    }),
  ),
  isGlobalRequirement: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
      jsonSchemaExamples: [true],
    }),
  ),
  maxSelections: Schema.optionalKey(
    Schema.Literal(1).annotate({
      description:
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
      jsonSchemaExamples: [1],
    }),
  ),
})

export type ClickStackPrometheusLabelFilterInput = Schema.Schema.Type<
  typeof ClickStackPrometheusLabelFilterInputSchema
>

export const ClickStackSourceFilterInputSchema = Schema.Struct({
  type: Schema.Literal('SOURCE_FILTER').annotate({
    description: 'Discriminator. Must be "SOURCE_FILTER".',
    jsonSchemaExamples: ['SOURCE_FILTER'],
  }),
  name: Schema.String.annotate({
    description: 'Display name for the dashboard filter',
    jsonSchemaExamples: ['Cluster'],
  }),
  sourceId: Schema.String.annotate({
    description:
      'Id of the source whose filterSettings declares this column. Read filterSettings from GET /api/v2/sources to see which columns a source declares.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a111111'],
  }),
  expression: Schema.String.annotate({
    description:
      "Column this filter selects values for. Must match one of the source's filterSettings.columns[].name values, and is the expression the selection is broadcast on.",
    jsonSchemaExamples: ['cluster'],
  }),
  appliesToSourceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional list of source IDs this filter broadcasts to. Omit or provide an empty array to apply the selection to ALL tiles regardless of source; a non-empty array restricts it to tiles whose source ID is in the list.',
      jsonSchemaExamples: [['65f5e4a3b9e77c001a111111']],
    }),
  ),
  isBroadcastEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Must be true if provided, and is true when omitted — a source filter should always broadcast to at least its own source. Allowed values: true.',
      jsonSchemaExamples: [true],
    }),
  ),
  isVariableEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
      jsonSchemaExamples: [true],
    }),
  ),
  variableName: Schema.String.annotate({
    description:
      "Token that tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Variable names must be unique across a dashboard's variable-enabled filters.",
    jsonSchemaExamples: ['cluster'],
  }),
  minSelections: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      jsonSchemaExamples: [1],
    }),
  ),
  isGlobalRequirement: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
      jsonSchemaExamples: [true],
    }),
  ),
  maxSelections: Schema.optionalKey(
    Schema.Literal(1).annotate({
      description:
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
      jsonSchemaExamples: [1],
    }),
  ),
})

export type ClickStackSourceFilterInput = Schema.Schema.Type<
  typeof ClickStackSourceFilterInputSchema
>

export const ClickStackDataSourceFilterInputSchema = Schema.Struct({
  type: Schema.Literal('DATA_SOURCE').annotate({
    description: 'Filter type discriminator. Must be "DATA_SOURCE".',
    jsonSchemaExamples: ['DATA_SOURCE'],
  }),
  name: Schema.String.annotate({
    description: "Display name of the variable's dropdown",
    jsonSchemaExamples: ['Logs source'],
  }),
  variableName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token tiles and filters reference the selected source by, as `$variableName`.',
      jsonSchemaExamples: ['logs'],
    }),
  ),
  isGlobalRequirement: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Blocks every tile on the dashboard until a value is selected. False (the default) blocks only the tiles that reference the variable.',
      jsonSchemaExamples: [true],
    }),
  ),
  minSelections: Schema.optionalKey(
    Schema.Literal(1).annotate({
      description: 'Must be 1 if provided. The variable always requires a selection.',
      jsonSchemaExamples: [1],
    }),
  ),
  maxSelections: Schema.optionalKey(
    Schema.Literal(1).annotate({
      description: 'Must be 1 if provided. The variable is always single-select.',
      jsonSchemaExamples: [1],
    }),
  ),
  isBroadcastEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Must be false or omitted. Allowed values: false.',
      jsonSchemaExamples: [false],
    }),
  ),
  isVariableEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Must be true if provided, and is true when omitted. Allowed values: true.',
      jsonSchemaExamples: [true],
    }),
  ),
  allowedSourceKinds: Schema.Array(Schema.String).annotate({
    description:
      'Kinds of sources offered. A field can reference the variable if it accepts at least one listed kind. A tile whose selected source is a kind it cannot use shows an error instead of running.',
    jsonSchemaExamples: [['log']],
  }),
  connectionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional connection the offered sources are limited to: a connection ID, or `$name` of a CONNECTION filter on the dashboard.',
      jsonSchemaExamples: ['$conn'],
    }),
  ),
})

export type ClickStackDataSourceFilterInput = Schema.Schema.Type<
  typeof ClickStackDataSourceFilterInputSchema
>

export const ClickStackConnectionFilterInputSchema = Schema.Struct({
  type: Schema.Literal('CONNECTION').annotate({
    description: 'Filter type discriminator. Must be "CONNECTION".',
    jsonSchemaExamples: ['CONNECTION'],
  }),
  name: Schema.String.annotate({
    description: "Display name of the variable's dropdown",
    jsonSchemaExamples: ['Connection'],
  }),
  variableName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token raw SQL tiles reference the selected connection by, as `$variableName`.',
      jsonSchemaExamples: ['conn'],
    }),
  ),
  isGlobalRequirement: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Blocks every tile on the dashboard until a value is selected. False (the default) blocks only the tiles that reference the variable.',
      jsonSchemaExamples: [true],
    }),
  ),
  minSelections: Schema.optionalKey(
    Schema.Literal(1).annotate({
      description: 'Must be 1 if provided. The variable always requires a selection.',
      jsonSchemaExamples: [1],
    }),
  ),
  maxSelections: Schema.optionalKey(
    Schema.Literal(1).annotate({
      description: 'Must be 1 if provided. The variable is always single-select.',
      jsonSchemaExamples: [1],
    }),
  ),
  isBroadcastEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Must be false or omitted. Allowed values: false.',
      jsonSchemaExamples: [false],
    }),
  ),
  isVariableEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Must be true if provided, and is true when omitted. Allowed values: true.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type ClickStackConnectionFilterInput = Schema.Schema.Type<
  typeof ClickStackConnectionFilterInputSchema
>

export const ClickStackSqlQueryFilterInputSchema = Schema.Struct({
  type: Schema.Literal('SQL_QUERY').annotate({
    description: 'Discriminator. Must be "SQL_QUERY".',
    jsonSchemaExamples: ['SQL_QUERY'],
  }),
  name: Schema.String.annotate({
    description: 'Display name for the dashboard filter',
    jsonSchemaExamples: ['Environment'],
  }),
  connectionId: Schema.String.annotate({
    description:
      'ClickHouse connection the query runs on: a connection ID, or `$name` of a CONNECTION filter on the dashboard.',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
  }),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional Log, Trace, Session, or Metric source on the same connection, or `$name` of a DATA_SOURCE filter on this dashboard. Lets `sqlTemplate` use `$__sourceTable` and `$__filters`.',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a345678'],
    }),
  ),
  sqlTemplate: Schema.String.annotate({
    description:
      "Query whose first column populates the dropdown. May use the time macros and other filters' variables. `$__sourceTable` and `$__filters` need a `sourceId`; `$__filters` expands to the dashboard's broadcast filter selections for that source.",
    jsonSchemaExamples: ['SELECT DISTINCT env FROM default.envs ORDER BY env'],
  }),
  isBroadcastEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Must be false or omitted. Allowed values: false.',
      jsonSchemaExamples: [false],
    }),
  ),
  isVariableEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
      jsonSchemaExamples: [true],
    }),
  ),
  variableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Token that tiles reference this filter's selected value by, as `$variableName`. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Must be unique across a dashboard's variable-enabled filters.",
      jsonSchemaExamples: ['env'],
    }),
  ),
  minSelections: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Set to 1 to make the filter required.',
      jsonSchemaExamples: [1],
    }),
  ),
  isGlobalRequirement: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Widens a required filter's block to every tile on the dashboard. Ignored unless minSelections is 1.",
      jsonSchemaExamples: [true],
    }),
  ),
  maxSelections: Schema.optionalKey(
    Schema.Literal(1).annotate({
      description: 'Set to 1 to make the filter single-select.',
      jsonSchemaExamples: [1],
    }),
  ),
})

export type ClickStackSqlQueryFilterInput = Schema.Schema.Type<
  typeof ClickStackSqlQueryFilterInputSchema
>

export const ClickStackAdhocFilterInputSchema = Schema.Struct({
  type: Schema.Literal('ADHOC').annotate({
    description: 'Discriminator. Must be "ADHOC".',
    jsonSchemaExamples: ['ADHOC'],
  }),
  name: Schema.String.annotate({
    description: 'Display name for the dashboard filter',
    jsonSchemaExamples: ['Conditions'],
  }),
  sourceType: Schema.String.annotate({
    description:
      "The kind of sources the filter reads keys from and applies to: Log, Trace, or Session sources for sql, PromQL sources for promql. Allowed values: 'sql', 'promql'.",
    jsonSchemaExamples: ['sql'],
  }),
  sources: Schema.Array(Schema.String).annotate({
    description:
      'IDs of the sources whose keys and values the filter suggests, all of sourceType, or `$name` of data source variables.',
    jsonSchemaExamples: [['65f5e4a3b9e77c001a111111']],
  }),
  where: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional condition narrowing the rows keys and values are suggested from. Never applied to tiles. May reference the dashboard's variables. sql filters only: rejected when sourceType is promql.",
      jsonSchemaExamples: ['ServiceName:api'],
    }),
  ),
  whereLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Language of the where condition. Rejected when sourceType is promql. Allowed values: 'sql', 'lucene'.",
      jsonSchemaExamples: ['lucene'],
    }),
  ),
  appliesToSourceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "IDs of the sources whose tiles the conditions apply to, all of sourceType, or `$name` of data source variables. Omit or send an empty array to apply to the tiles of the filter's sources.",
      jsonSchemaExamples: [['65f5e4a3b9e77c001a111111']],
    }),
  ),
  isBroadcastEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Must be true or omitted. Allowed values: true.',
      jsonSchemaExamples: [true],
    }),
  ),
  isVariableEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Must be true or omitted. Allowed values: true.',
      jsonSchemaExamples: [true],
    }),
  ),
  variableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Unique name the filter's conditions are saved under, in savedFilterValues and the dashboard URL. Tiles can't reference it as a variable. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Must be unique across a dashboard's variable-enabled filters.",
      jsonSchemaExamples: ['conditions'],
    }),
  ),
})

export type ClickStackAdhocFilterInput = Schema.Schema.Type<typeof ClickStackAdhocFilterInputSchema>

export const ClickStackFilterInputSchema = Schema.Union([
  ClickStackQueryExpressionFilterInputSchema,
  ClickStackStaticListFilterInputSchema,
  ClickStackPrometheusLabelFilterInputSchema,
  ClickStackSourceFilterInputSchema,
  ClickStackDataSourceFilterInputSchema,
  ClickStackConnectionFilterInputSchema,
  ClickStackSqlQueryFilterInputSchema,
  ClickStackAdhocFilterInputSchema,
])

export type ClickStackFilterInput = Schema.Schema.Type<typeof ClickStackFilterInputSchema>

export const ClickStackQueryExpressionFilterSchema = (() => {
  const M0 = ClickStackQueryExpressionFilterInputSchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({ description: 'Unique dashboard filter key ID' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackQueryExpressionFilter = Schema.Schema.Type<
  typeof ClickStackQueryExpressionFilterSchema
>

export const ClickStackStaticListFilterSchema = (() => {
  const M0 = ClickStackStaticListFilterInputSchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({ description: 'Unique dashboard filter key ID' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackStaticListFilter = Schema.Schema.Type<typeof ClickStackStaticListFilterSchema>

export const ClickStackPrometheusLabelFilterSchema = (() => {
  const M0 = ClickStackPrometheusLabelFilterInputSchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({ description: 'Unique dashboard filter key ID' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackPrometheusLabelFilter = Schema.Schema.Type<
  typeof ClickStackPrometheusLabelFilterSchema
>

export const ClickStackSourceFilterSchema = (() => {
  const M0 = ClickStackSourceFilterInputSchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({ description: 'Unique dashboard filter key ID' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackSourceFilter = Schema.Schema.Type<typeof ClickStackSourceFilterSchema>

export const ClickStackDataSourceFilterSchema = (() => {
  const M0 = ClickStackDataSourceFilterInputSchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({ description: 'Unique dashboard filter key ID' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackDataSourceFilter = Schema.Schema.Type<typeof ClickStackDataSourceFilterSchema>

export const ClickStackConnectionFilterSchema = (() => {
  const M0 = ClickStackConnectionFilterInputSchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({ description: 'Unique dashboard filter key ID' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackConnectionFilter = Schema.Schema.Type<typeof ClickStackConnectionFilterSchema>

export const ClickStackSqlQueryFilterSchema = (() => {
  const M0 = ClickStackSqlQueryFilterInputSchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({ description: 'Unique dashboard filter key ID' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackSqlQueryFilter = Schema.Schema.Type<typeof ClickStackSqlQueryFilterSchema>

export const ClickStackAdhocFilterSchema = (() => {
  const M0 = ClickStackAdhocFilterInputSchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({ description: 'Unique dashboard filter key ID' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClickStackAdhocFilter = Schema.Schema.Type<typeof ClickStackAdhocFilterSchema>

export const ClickStackFilterSchema = Schema.Union([
  ClickStackQueryExpressionFilterSchema,
  ClickStackStaticListFilterSchema,
  ClickStackPrometheusLabelFilterSchema,
  ClickStackSourceFilterSchema,
  ClickStackDataSourceFilterSchema,
  ClickStackConnectionFilterSchema,
  ClickStackSqlQueryFilterSchema,
  ClickStackAdhocFilterSchema,
])

export type ClickStackFilter = Schema.Schema.Type<typeof ClickStackFilterSchema>

export const ClickStackCreateDashboardRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Dashboard name.',
    jsonSchemaExamples: ['New Dashboard'],
  }),
  tiles: Schema.Array(ClickStackTileInputSchema).annotate({
    description: 'List of tiles/charts to include in the dashboard.',
  }),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags for organizing and filtering dashboards.',
      jsonSchemaExamples: [['development']],
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(ClickStackFilterInputSchema).annotate({
      description:
        'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
    }),
  ),
  savedQuery: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional default dashboard query to persist on the dashboard.',
      jsonSchemaExamples: ["service.name = 'api'"],
    }),
  ),
  savedQueryLanguage: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['sql', 'lucene'])).annotate({
      description: 'Query language used by savedQuery.',
      jsonSchemaExamples: ['sql'],
    }),
  ),
  savedFilterValues: Schema.optionalKey(
    Schema.Array(ClickStackSavedFilterValueSchema).annotate({
      description: 'Optional default dashboard filter values to persist on the dashboard.',
    }),
  ),
  containers: Schema.optionalKey(
    Schema.Array(ClickStackDashboardContainerSchema).annotate({
      description:
        'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
    }),
  ),
})

export type ClickStackCreateDashboardRequest = Schema.Schema.Type<
  typeof ClickStackCreateDashboardRequestSchema
>

export const ClickStackValidateDashboardErrorSchema = Schema.Struct({
  path: Schema.String.annotate({
    description: 'Dot-separated field path, or empty string for top-level errors.',
    jsonSchemaExamples: ['tiles.0.config'],
  }),
  message: Schema.String.annotate({
    description: 'Human-readable error description.',
    jsonSchemaExamples: ['Required'],
  }),
})

export type ClickStackValidateDashboardError = Schema.Schema.Type<
  typeof ClickStackValidateDashboardErrorSchema
>

export const ClickStackValidateDashboardResponseNormalizedSchema = Schema.Struct({})

export type ClickStackValidateDashboardResponseNormalized = Schema.Schema.Type<
  typeof ClickStackValidateDashboardResponseNormalizedSchema
>

export const ClickStackValidateDashboardResponseSchema = Schema.Struct({
  valid: Schema.Boolean.annotate({
    description: 'True when the body passes all validation rules.',
  }),
  errors: Schema.Array(ClickStackValidateDashboardErrorSchema).annotate({
    description: 'Validation errors. Empty when valid is true.',
  }),
  normalized: Schema.Union([ClickStackValidateDashboardResponseNormalizedSchema, Schema.Null]),
})

export type ClickStackValidateDashboardResponse = Schema.Schema.Type<
  typeof ClickStackValidateDashboardResponseSchema
>

export const ClickStackUpdateDashboardRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Dashboard name.',
    jsonSchemaExamples: ['Updated Dashboard Name'],
  }),
  tiles: Schema.Array(ClickStackTileInputSchema).annotate({
    description:
      'Full list of tiles for the dashboard. Existing tiles are matched by ID; tiles with an ID that does not match an existing tile will be assigned a new generated ID.',
  }),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags for organizing and filtering dashboards.',
      jsonSchemaExamples: [['production', 'updated']],
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(ClickStackFilterSchema).annotate({
      description:
        'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
    }),
  ),
  savedQuery: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional default dashboard query to persist on the dashboard.',
      jsonSchemaExamples: ["service.name = 'api'"],
    }),
  ),
  savedQueryLanguage: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['sql', 'lucene'])).annotate({
      description: 'Query language used by savedQuery.',
      jsonSchemaExamples: ['sql'],
    }),
  ),
  savedFilterValues: Schema.optionalKey(
    Schema.Array(ClickStackSavedFilterValueSchema).annotate({
      description: 'Optional default dashboard filter values to persist on the dashboard.',
    }),
  ),
  containers: Schema.optionalKey(
    Schema.Array(ClickStackDashboardContainerSchema).annotate({
      description:
        'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
    }),
  ),
})

export type ClickStackUpdateDashboardRequest = Schema.Schema.Type<
  typeof ClickStackUpdateDashboardRequestSchema
>

export const ClickStackDashboardResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Dashboard ID',
      jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Dashboard name',
      jsonSchemaExamples: ['Service Overview'],
    }),
  ),
  tiles: Schema.optionalKey(
    Schema.Array(ClickStackTileOutputSchema).annotate({
      description: 'List of tiles/charts in the dashboard',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags for organizing and filtering dashboards',
      jsonSchemaExamples: [['production', 'monitoring']],
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(ClickStackFilterSchema).annotate({
      description:
        'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
    }),
  ),
  savedQuery: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional default dashboard query restored when loading the dashboard.',
      jsonSchemaExamples: ["service.name = 'api'"],
    }),
  ),
  savedQueryLanguage: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['sql', 'lucene'])).annotate({
      description: 'Query language used by savedQuery.',
      jsonSchemaExamples: ['sql'],
    }),
  ),
  savedFilterValues: Schema.optionalKey(
    Schema.Array(ClickStackSavedFilterValueSchema).annotate({
      description: 'Optional default dashboard filter values restored when loading the dashboard.',
    }),
  ),
  containers: Schema.optionalKey(
    Schema.Array(ClickStackDashboardContainerSchema).annotate({
      description:
        'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
    }),
  ),
})

export type ClickStackDashboardResponse = Schema.Schema.Type<
  typeof ClickStackDashboardResponseSchema
>

export const ClickStackMongoDBCASLPermissionConditionsSchema = Schema.StructWithRest(
  Schema.Struct({}),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.values(input).every((value) =>
      Schema.is(
        Schema.toEncoded(
          Schema.Union([
            Schema.String,
            Schema.Struct({ $regex: Schema.String, $options: Schema.optionalKey(Schema.String) }),
          ]),
        ),
      )(value),
    ),
  ),
)

export type ClickStackMongoDBCASLPermissionConditions = Schema.Schema.Type<
  typeof ClickStackMongoDBCASLPermissionConditionsSchema
>

export const ClickStackMongoDBCASLPermissionSchema = Schema.Struct({
  action: Schema.Literals(['create', 'read', 'update', 'delete', 'manage']).annotate({
    description: 'The action this permission grants or denies.',
    jsonSchemaExamples: ['read'],
  }),
  subject: Schema.Literals([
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
  ]).annotate({
    description: 'The resource the action applies to.',
    jsonSchemaExamples: ['Dashboard'],
  }),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional CASL field restriction limiting the rule to specific fields.',
    }),
  ),
  inverted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, the rule denies rather than grants the action.',
      jsonSchemaExamples: [false],
    }),
  ),
  integration: Schema.Literal('mongodb').annotate({
    description: 'Scopes the permission to the application (MongoDB) data plane.',
    jsonSchemaExamples: ['mongodb'],
  }),
  conditions: Schema.optionalKey(ClickStackMongoDBCASLPermissionConditionsSchema),
})

export type ClickStackMongoDBCASLPermission = Schema.Schema.Type<
  typeof ClickStackMongoDBCASLPermissionSchema
>

export const ClickStackClickHouseCASLPermissionConditionsFromSchema = Schema.Struct({
  databaseName: Schema.String.annotate({ description: '', jsonSchemaExamples: ['default'] }),
  tableName: Schema.String.annotate({ description: '', jsonSchemaExamples: ['otel_logs'] }),
})

export type ClickStackClickHouseCASLPermissionConditionsFrom = Schema.Schema.Type<
  typeof ClickStackClickHouseCASLPermissionConditionsFromSchema
>

export const ClickStackClickHouseCASLPermissionConditionsSchema = Schema.Struct({
  connection: Schema.String.annotate({
    description: 'ID of the connection the row policy applies to.',
    jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
  }),
  from: ClickStackClickHouseCASLPermissionConditionsFromSchema,
  where: Schema.String.annotate({
    description: 'The row-policy predicate, expressed in `whereLanguage`.',
    jsonSchemaExamples: ["ServiceName = 'checkout'"],
  }),
  whereLanguage: Schema.Literals(['sql', 'lucene']).annotate({
    description: '',
    jsonSchemaExamples: ['sql'],
  }),
})

export type ClickStackClickHouseCASLPermissionConditions = Schema.Schema.Type<
  typeof ClickStackClickHouseCASLPermissionConditionsSchema
>

export const ClickStackClickHouseCASLPermissionSchema = Schema.Struct({
  action: Schema.Literals(['create', 'read', 'update', 'delete', 'manage']).annotate({
    description: 'The action this permission grants or denies.',
    jsonSchemaExamples: ['read'],
  }),
  subject: Schema.Literals([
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
  ]).annotate({
    description: 'The resource the action applies to.',
    jsonSchemaExamples: ['Dashboard'],
  }),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional CASL field restriction limiting the rule to specific fields.',
    }),
  ),
  inverted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, the rule denies rather than grants the action.',
      jsonSchemaExamples: [false],
    }),
  ),
  integration: Schema.Literal('clickhouse').annotate({
    description: 'Scopes the permission to the ClickHouse data plane (row-level access).',
    jsonSchemaExamples: ['clickhouse'],
  }),
  conditions: Schema.optionalKey(ClickStackClickHouseCASLPermissionConditionsSchema),
})

export type ClickStackClickHouseCASLPermission = Schema.Schema.Type<
  typeof ClickStackClickHouseCASLPermissionSchema
>

export const ClickStackCASLPermissionSchema = Schema.Union([
  ClickStackMongoDBCASLPermissionSchema,
  ClickStackClickHouseCASLPermissionSchema,
])

export type ClickStackCASLPermission = Schema.Schema.Type<typeof ClickStackCASLPermissionSchema>

export const ClickStackRoleSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Role ID.',
    jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
  }),
  name: Schema.String.annotate({ description: 'Role name.', jsonSchemaExamples: ['Read Only'] }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable role description.',
      jsonSchemaExamples: ['Read-only access to all resources'],
    }),
  ),
  permissions: Schema.Array(ClickStackCASLPermissionSchema).annotate({
    description: 'The CASL permissions granted by this role.',
  }),
  isPredefined: Schema.Boolean.annotate({
    description: 'Whether this is an immutable predefined/system role.',
    jsonSchemaExamples: [false],
  }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Creation timestamp.',
      jsonSchemaExamples: ['2025-01-01T00:00:00.000Z'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Last update timestamp.',
      jsonSchemaExamples: ['2025-06-15T10:30:00.000Z'],
    }),
  ),
})

export type ClickStackRole = Schema.Schema.Type<typeof ClickStackRoleSchema>

export const ClickStackCreateRoleRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'Role name. Must be unique within the team and not collide with a predefined role.',
    jsonSchemaExamples: ['Deploy Bot'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable role description.',
      jsonSchemaExamples: ['Manages dashboards via Terraform'],
    }),
  ),
  permissions: Schema.Array(ClickStackCASLPermissionSchema).annotate({
    description: 'The CASL permissions to grant to the role.',
  }),
})

export type ClickStackCreateRoleRequest = Schema.Schema.Type<
  typeof ClickStackCreateRoleRequestSchema
>

export const ClickStackUpdateRoleRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'New role name. Omit to leave the name unchanged.',
      jsonSchemaExamples: ['Deploy Bot'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'New role description.',
      jsonSchemaExamples: ['Manages dashboards via Terraform'],
    }),
  ),
  permissions: Schema.Array(ClickStackCASLPermissionSchema).annotate({
    description: 'The replacement set of CASL permissions for the role.',
  }),
})

export type ClickStackUpdateRoleRequest = Schema.Schema.Type<
  typeof ClickStackUpdateRoleRequestSchema
>

export const ClickStackSavedSearchFilterSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('sql').annotate({
      description: 'Always `sql`. Only SQL predicate filters render in the sidebar.',
      jsonSchemaExamples: ['sql'],
    }),
  ),
  condition: Schema.String.annotate({
    description: 'SQL predicate applied to the search, in `<column> IN (...)` form.',
    jsonSchemaExamples: ["ServiceName IN ('checkout', 'payments')"],
  }),
})

export type ClickStackSavedSearchFilter = Schema.Schema.Type<
  typeof ClickStackSavedSearchFilterSchema
>

export const ClickStackSavedSearchSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique saved search ID. Server-generated.',
    jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
  }),
  name: Schema.String.annotate({
    description: 'Display name for the saved search.',
    jsonSchemaExamples: ['Production Errors'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the source this saved search queries.',
    jsonSchemaExamples: ['507f1f77bcf86cd799439012'],
  }),
  select: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma-separated list of column expressions to display. Empty uses the source default.',
      jsonSchemaExamples: ['Timestamp, ServiceName, Body'],
    }),
  ),
  where: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Row filter expression. The language is controlled by whereLanguage.',
      jsonSchemaExamples: ['SeverityText:ERROR'],
    }),
  ),
  whereLanguage: Schema.optionalKey(
    Schema.Literals(['lucene', 'sql']).annotate({
      description: 'Language used for the where filter.',
      jsonSchemaExamples: ['lucene'],
    }),
  ),
  orderBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ORDER BY expression. Empty uses the source default.',
      jsonSchemaExamples: ['Timestamp DESC'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags used to organize saved searches.',
      jsonSchemaExamples: [['production', 'errors']],
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(ClickStackSavedSearchFilterSchema).annotate({
      description: 'Structured pinned filters applied to the search.',
      jsonSchemaExamples: [
        ['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}'],
      ],
    }),
  ),
  teamId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the team that owns the saved search.',
      jsonSchemaExamples: ['507f1f77bcf86cd799439013'],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Creation timestamp.',
      jsonSchemaExamples: ['2025-01-01T00:00:00.000Z'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Last update timestamp.',
      jsonSchemaExamples: ['2025-06-15T10:30:00.000Z'],
    }),
  ),
})

export type ClickStackSavedSearch = Schema.Schema.Type<typeof ClickStackSavedSearchSchema>

export const ClickStackSavedSearchInputSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Display name for the saved search.',
    jsonSchemaExamples: ['Production Errors'],
  }),
  sourceId: Schema.String.annotate({
    description: 'ID of the source to query. Must belong to the team.',
    jsonSchemaExamples: ['507f1f77bcf86cd799439012'],
  }),
  select: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma-separated list of column expressions to display. Empty uses the source default.',
      jsonSchemaExamples: ['Timestamp, ServiceName, Body'],
    }),
  ),
  where: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Row filter expression. The language is controlled by whereLanguage.',
      jsonSchemaExamples: ['SeverityText:ERROR'],
    }),
  ),
  whereLanguage: Schema.optionalKey(
    Schema.Literals(['lucene', 'sql']).annotate({
      description: 'Language used for the where filter.',
      jsonSchemaExamples: ['lucene'],
    }),
  ),
  orderBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ORDER BY expression. Empty uses the source default.',
      jsonSchemaExamples: ['Timestamp DESC'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags used to organize saved searches.',
      jsonSchemaExamples: [['production', 'errors']],
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(ClickStackSavedSearchFilterSchema).annotate({
      description: 'Structured pinned filters applied to the search.',
      jsonSchemaExamples: [
        ['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}'],
      ],
    }),
  ),
})

export type ClickStackSavedSearchInput = Schema.Schema.Type<typeof ClickStackSavedSearchInputSchema>

export const ClickStackQuerySettingSchema = Schema.Struct({
  setting: Schema.String.annotate({
    description: 'ClickHouse setting name',
    jsonSchemaExamples: ['max_threads'],
  }),
  value: Schema.String.annotate({ description: 'Setting value', jsonSchemaExamples: ['4'] }),
})

export type ClickStackQuerySetting = Schema.Schema.Type<typeof ClickStackQuerySettingSchema>

export const ClickStackFilterSettingsColumnSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      "Column of the source's table that selected filter values are matched against. Also the key the selection is persisted under in links, saved searches, and dashboards.",
    jsonSchemaExamples: ['ServiceName'],
  }),
  label: Schema.String.annotate({
    description: 'Display label for the column',
    jsonSchemaExamples: ['Service Name'],
  }),
  valueExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Optional SQL expression, evaluated against the filter-values table, that produces the available filter options. Use it when the options live in a differently-named column, or must be transformed to match the values stored in the source table. Defaults to reading `name` as a plain column when omitted.',
      jsonSchemaExamples: ['lower(service_name)'],
    }),
  ),
  allowAll: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to offer an "All" option that expands to every available value at query time. Best suited to low-cardinality columns. Defaults to false.',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type ClickStackFilterSettingsColumn = Schema.Schema.Type<
  typeof ClickStackFilterSettingsColumnSchema
>

export const ClickStackSourceFilterSettingsSchema = Schema.Struct({
  databaseName: Schema.String.annotate({
    description: 'ClickHouse database name',
    jsonSchemaExamples: ['default'],
  }),
  tableName: Schema.String.annotate({
    description: 'ClickHouse table name',
    jsonSchemaExamples: ['otel_logs'],
  }),
  columns: Schema.Array(ClickStackFilterSettingsColumnSchema).annotate({
    description: 'Columns to expose as filters (max 10)',
  }),
})

export type ClickStackSourceFilterSettings = Schema.Schema.Type<
  typeof ClickStackSourceFilterSettingsSchema
>

export const ClickStackSourceFromSchema = Schema.Struct({
  databaseName: Schema.String.annotate({
    description: 'ClickHouse database name',
    jsonSchemaExamples: ['otel'],
  }),
  tableName: Schema.String.annotate({
    description: 'ClickHouse table name',
    jsonSchemaExamples: ['otel_logs'],
  }),
})

export type ClickStackSourceFrom = Schema.Schema.Type<typeof ClickStackSourceFromSchema>

export const ClickStackMetricSourceFromSchema = Schema.Struct({
  databaseName: Schema.String.annotate({
    description: 'ClickHouse database name',
    jsonSchemaExamples: ['otel'],
  }),
  tableName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ClickHouse table name',
      jsonSchemaExamples: ['otel_metrics_gauge'],
    }),
  ),
})

export type ClickStackMetricSourceFrom = Schema.Schema.Type<typeof ClickStackMetricSourceFromSchema>

export const ClickStackMetricTablesSchema = Schema.Struct({
  gauge: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Table containing gauge metrics data',
      jsonSchemaExamples: ['otel_metrics_gauge'],
    }),
  ),
  histogram: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Table containing histogram metrics data',
      jsonSchemaExamples: ['otel_metrics_histogram'],
    }),
  ),
  sum: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Table containing sum metrics data',
      jsonSchemaExamples: ['otel_metrics_sum'],
    }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Table containing summary metrics data. Note - not yet fully supported by HyperDX',
      jsonSchemaExamples: ['otel_metrics_summary'],
    }),
  ),
  'exponential histogram': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Table containing exponential histogram metrics data. Note - not yet fully supported by HyperDX',
      jsonSchemaExamples: ['otel_metrics_exponential_histogram'],
    }),
  ),
})

export type ClickStackMetricTables = Schema.Schema.Type<typeof ClickStackMetricTablesSchema>

export const ClickStackHighlightedAttributeExpressionSchema = Schema.Struct({
  sqlExpression: Schema.String.annotate({
    description: 'SQL expression for the attribute',
    jsonSchemaExamples: ["SpanAttributes['http.status_code']"],
  }),
  luceneExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An optional, Lucene version of the sqlExpression expression. If provided, it is used when searching for this attribute value.',
      jsonSchemaExamples: ['http.status_code'],
    }),
  ),
  alias: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional alias for the attribute',
      jsonSchemaExamples: ['HTTP Status Code'],
    }),
  ),
})

export type ClickStackHighlightedAttributeExpression = Schema.Schema.Type<
  typeof ClickStackHighlightedAttributeExpressionSchema
>

export const ClickStackAggregatedColumnSchema = Schema.Struct({
  sourceColumn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Source column name',
      jsonSchemaExamples: ['Duration'],
    }),
  ),
  aggFn: Schema.String.annotate({
    description: 'Aggregation function (e.g., count, sum, avg)',
    jsonSchemaExamples: ['sum'],
  }),
  mvColumn: Schema.String.annotate({
    description: 'Materialized view column name',
    jsonSchemaExamples: ['sum__Duration'],
  }),
})

export type ClickStackAggregatedColumn = Schema.Schema.Type<typeof ClickStackAggregatedColumnSchema>

export const ClickStackMaterializedViewSchema = Schema.Struct({
  databaseName: Schema.String.annotate({
    description: 'Database name for the materialized view',
    jsonSchemaExamples: ['otel'],
  }),
  tableName: Schema.String.annotate({
    description: 'Table name for the materialized view',
    jsonSchemaExamples: ['otel_logs_mv_5m'],
  }),
  dimensionColumns: Schema.String.annotate({
    description:
      'Columns which are not pre-aggregated in the materialized view and can be used for filtering and grouping.',
    jsonSchemaExamples: ['ServiceName, SeverityText'],
  }),
  minGranularity: Schema.String.annotate({
    description:
      'The granularity of the timestamp column: a positive integer followed by a unit (s, m, h, d). Common values: 1s, 15s, 30s, 1m, 5m, 15m, 30m, 1h, 2h, 6h, 12h, 1d, 2d, 7d, 30d.',
    jsonSchemaExamples: ['5m'],
  }),
  minDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        '(Optional) The earliest date and time for which the materialized view contains data. If not provided, then HyperDX will assume that the materialized view contains data for all dates for which the source table contains data.',
      jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
    }),
  ),
  timestampColumn: Schema.String.annotate({
    description: 'Timestamp column name',
    jsonSchemaExamples: ['Timestamp'],
  }),
  aggregatedColumns: Schema.Array(ClickStackAggregatedColumnSchema).annotate({
    description: 'Columns which are pre-aggregated by the materialized view',
  }),
})

export type ClickStackMaterializedView = Schema.Schema.Type<typeof ClickStackMaterializedViewSchema>

export const ClickStackLogSourceMetadataMaterializedViewsSchema = Schema.Struct({
  keyRollupTable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ClickHouse table name for the key rollup (field discovery).',
      jsonSchemaExamples: ['otel_logs_key_rollup_15m'],
    }),
  ),
  kvRollupTable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ClickHouse table name for the key-value rollup (value autocomplete).',
      jsonSchemaExamples: ['otel_logs_kv_rollup_15m'],
    }),
  ),
  granularity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time granularity of the rollup tables.',
      jsonSchemaExamples: ['15m'],
    }),
  ),
})

export type ClickStackLogSourceMetadataMaterializedViews = Schema.Schema.Type<
  typeof ClickStackLogSourceMetadataMaterializedViewsSchema
>

export const ClickStackLogSourceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'Display name for the source.',
    jsonSchemaExamples: ['Logs'],
  }),
  section: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      jsonSchemaExamples: ['Billing'],
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      jsonSchemaExamples: [false],
    }),
  ),
  kind: Schema.Literal('log').annotate({
    description: 'Source kind discriminator. Must be "log" for log sources.',
    jsonSchemaExamples: ['log'],
  }),
  connection: Schema.String.annotate({
    description: 'ID of the ClickHouse connection used by this source.',
    jsonSchemaExamples: ['507f1f77bcf86cd799439012'],
  }),
  from: ClickStackSourceFromSchema,
  querySettings: Schema.optionalKey(
    Schema.Array(ClickStackQuerySettingSchema).annotate({
      description: 'Optional ClickHouse query settings applied when querying this source.',
    }),
  ),
  filterSettings: Schema.optionalKey(
    Schema.Union([ClickStackSourceFilterSettingsSchema, Schema.Null]),
  ),
  defaultTableSelectExpression: Schema.String.annotate({
    description:
      'Default columns selected in search results (this can be customized per search later)',
    jsonSchemaExamples: ['Timestamp, ServiceName, SeverityText, Body'],
  }),
  timestampValueExpression: Schema.String.annotate({
    description: "DateTime column or expression that is part of your table's primary key.",
    jsonSchemaExamples: ['Timestamp'],
  }),
  serviceNameExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression to extract the service name from log rows.',
      jsonSchemaExamples: ['ServiceName'],
    }),
  ),
  serviceVersionExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Expression identifying the running release of a service. Defaults to the OpenTelemetry service.version resource attribute when unset. Where services carry the release on different attributes, fall back across them with coalesce(nullIf(a, ''), nullIf(b, '')).",
      jsonSchemaExamples: ["ResourceAttributes['service.version']"],
    }),
  ),
  severityTextExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression to extract the severity/log level text.',
      jsonSchemaExamples: ['SeverityText'],
    }),
  ),
  severityNumberExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression for the numeric OpenTelemetry SeverityNumber (1-24).',
      jsonSchemaExamples: ['SeverityNumber'],
    }),
  ),
  bodyExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression to extract the log message body.',
      jsonSchemaExamples: ['Body'],
    }),
  ),
  eventNameExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression for the OpenTelemetry log EventName.',
      jsonSchemaExamples: ['EventName'],
    }),
  ),
  eventAttributesExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression to extract event-level attributes.',
      jsonSchemaExamples: ['LogAttributes'],
    }),
  ),
  resourceAttributesExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression to extract resource-level attributes.',
      jsonSchemaExamples: ['ResourceAttributes'],
    }),
  ),
  displayedTimestampValueExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'This DateTime column is used to display and order search results.',
      jsonSchemaExamples: ['TimestampTime'],
    }),
  ),
  orderByExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Custom ORDER BY expression that overrides the default ordering. Leave empty to use the auto-detected default.',
      jsonSchemaExamples: ['Timestamp DESC'],
    }),
  ),
  metricSourceId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'HyperDX Source for metrics associated with logs. Optional',
      jsonSchemaExamples: ['507f1f77bcf86cd799439013'],
    }),
  ),
  traceSourceId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'HyperDX Source for traces associated with logs. Optional',
      jsonSchemaExamples: ['507f1f77bcf86cd799439014'],
    }),
  ),
  traceIdExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression to extract the trace ID for correlating logs with traces.',
      jsonSchemaExamples: ['TraceId'],
    }),
  ),
  spanIdExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression to extract the span ID for correlating logs with traces.',
      jsonSchemaExamples: ['SpanId'],
    }),
  ),
  implicitColumnExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Column used for full text search if no property is specified in a Lucene-based search. Typically the message body of a log.',
      jsonSchemaExamples: ['Body'],
    }),
  ),
  knownColumnsListExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For Distributed table sources whose target tables have non-matching column sets. A list of columns supported across all target tables, used instead of SELECT * when fetching full row data. Leave blank to select all columns.',
      jsonSchemaExamples: ['Timestamp, Body, ServiceName'],
    }),
  ),
  rowKeyExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Comma-separated expressions that together identify one row, e.g. the partition key, primary key, _block_number and _block_offset. When set, row details are looked up by these columns only. Leave blank to detect keys from table metadata.',
      jsonSchemaExamples: [
        'toDate(Timestamp), ServiceName, Timestamp, _block_number, _block_offset',
      ],
    }),
  ),
  useTextIndexForImplicitColumn: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['auto', 'enabled', 'disabled'])).annotate({
      description:
        'Controls whether lucene rendering uses ClickHouse text indices via hasAllTokens() against the implicit column. "auto" detects a covering index at query time, "enabled" forces text index usage, "disabled" forces a LIKE/hasToken fallback.',
      jsonSchemaExamples: ['auto'],
    }),
  ),
  mapKeyIndexMaxParts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'How many data parts are read from text indexes to discover attribute keys and filter values, chosen by mapKeyIndexPartSelection. Raise it if keys or values are missing from filters; lower it if they load slowly. Defaults to 20.',
      jsonSchemaExamples: [20],
    }),
  ),
  mapKeyIndexPartSelection: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Which data parts, by row count, are read from text indexes to discover attribute keys and filter values. "median" (the default) balances coverage and cost, "smallest" reads the newest unmerged parts, "largest" reads the most merged data. Allowed values: \'median\', \'smallest\', \'largest\'.',
      jsonSchemaExamples: ['median'],
    }),
  ),
  highlightedTraceAttributeExpressions: Schema.optionalKey(
    Schema.Array(ClickStackHighlightedAttributeExpressionSchema).annotate({
      description:
        'Expressions defining trace-level attributes which are displayed in the trace view for the selected trace.',
    }),
  ),
  highlightedRowAttributeExpressions: Schema.optionalKey(
    Schema.Array(ClickStackHighlightedAttributeExpressionSchema).annotate({
      description:
        'Expressions defining row-level attributes which are displayed in the row side panel for the selected row.',
    }),
  ),
  materializedViews: Schema.optionalKey(
    Schema.Array(ClickStackMaterializedViewSchema).annotate({
      description:
        'Configure materialized views for query optimization. These pre-aggregated views can significantly improve query performance on aggregation queries.',
    }),
  ),
  metadataMaterializedViews: Schema.optionalKey(
    Schema.Union([ClickStackLogSourceMetadataMaterializedViewsSchema, Schema.Null]),
  ),
})

export type ClickStackLogSource = Schema.Schema.Type<typeof ClickStackLogSourceSchema>

export const ClickStackTraceSourceMetadataMaterializedViewsSchema = Schema.Struct({
  keyRollupTable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ClickHouse table name for the key rollup (field discovery).',
      jsonSchemaExamples: ['otel_traces_key_rollup_15m'],
    }),
  ),
  kvRollupTable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ClickHouse table name for the key-value rollup (value autocomplete).',
      jsonSchemaExamples: ['otel_traces_kv_rollup_15m'],
    }),
  ),
  granularity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time granularity of the rollup tables.',
      jsonSchemaExamples: ['15m'],
    }),
  ),
})

export type ClickStackTraceSourceMetadataMaterializedViews = Schema.Schema.Type<
  typeof ClickStackTraceSourceMetadataMaterializedViewsSchema
>

export const ClickStackTraceSourceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      jsonSchemaExamples: ['507f1f77bcf86cd799439021'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'Display name for the source.',
    jsonSchemaExamples: ['Traces'],
  }),
  section: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      jsonSchemaExamples: ['Billing'],
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      jsonSchemaExamples: [false],
    }),
  ),
  kind: Schema.Literal('trace').annotate({
    description: 'Source kind discriminator. Must be "trace" for trace sources.',
    jsonSchemaExamples: ['trace'],
  }),
  connection: Schema.String.annotate({
    description: 'ID of the ClickHouse connection used by this source.',
    jsonSchemaExamples: ['507f1f77bcf86cd799439012'],
  }),
  from: ClickStackSourceFromSchema,
  querySettings: Schema.optionalKey(
    Schema.Array(ClickStackQuerySettingSchema).annotate({
      description: 'Optional ClickHouse query settings applied when querying this source.',
    }),
  ),
  filterSettings: Schema.optionalKey(
    Schema.Union([ClickStackSourceFilterSettingsSchema, Schema.Null]),
  ),
  defaultTableSelectExpression: Schema.String.annotate({
    description:
      'Default columns selected in search results (this can be customized per search later)',
    jsonSchemaExamples: ['Timestamp, SpanName, ServiceName, Duration'],
  }),
  timestampValueExpression: Schema.String.annotate({
    description: 'DateTime column or expression defines the start of the span',
    jsonSchemaExamples: ['Timestamp'],
  }),
  durationExpression: Schema.String.annotate({
    description: 'Expression to extract span duration.',
    jsonSchemaExamples: ['Duration'],
  }),
  durationPrecision: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of decimal digits in the duration value (e.g., 3 for milliseconds, 6 for microseconds, 9 for nanoseconds).',
  }),
  traceIdExpression: Schema.String.annotate({
    description: 'Expression to extract the trace ID.',
    jsonSchemaExamples: ['TraceId'],
  }),
  spanIdExpression: Schema.String.annotate({
    description: 'Expression to extract the span ID.',
    jsonSchemaExamples: ['SpanId'],
  }),
  parentSpanIdExpression: Schema.String.annotate({
    description: 'Expression to extract the parent span ID.',
    jsonSchemaExamples: ['ParentSpanId'],
  }),
  spanNameExpression: Schema.String.annotate({
    description: 'Expression to extract the span name.',
    jsonSchemaExamples: ['SpanName'],
  }),
  spanKindExpression: Schema.String.annotate({
    description: 'Expression to extract the span kind (e.g., client, server, internal).',
    jsonSchemaExamples: ['SpanKind'],
  }),
  logSourceId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'HyperDX Source for logs associated with traces. Optional',
      jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
    }),
  ),
  sessionSourceId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'HyperDX Source for sessions associated with traces. Optional',
      jsonSchemaExamples: ['507f1f77bcf86cd799439031'],
    }),
  ),
  metricSourceId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'HyperDX Source for metrics associated with traces. Optional',
      jsonSchemaExamples: ['507f1f77bcf86cd799439041'],
    }),
  ),
  statusCodeExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression to extract the span status code.',
      jsonSchemaExamples: ['StatusCode'],
    }),
  ),
  statusMessageExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression to extract the span status message.',
      jsonSchemaExamples: ['StatusMessage'],
    }),
  ),
  serviceNameExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression to extract the service name from trace rows.',
      jsonSchemaExamples: ['ServiceName'],
    }),
  ),
  serviceVersionExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Expression identifying the running release of a service. Defaults to the OpenTelemetry service.version resource attribute when unset. Where services carry the release on different attributes, fall back across them with coalesce(nullIf(a, ''), nullIf(b, '')).",
      jsonSchemaExamples: ["ResourceAttributes['service.version']"],
    }),
  ),
  sampleRateExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Column or expression for upstream sampling weight (1/N). When set, aggregations (count, avg, sum, quantile) are corrected for sampling. Percentiles use quantileTDigestWeighted, which is an approximation. Leave empty if spans are not sampled.',
      jsonSchemaExamples: ['SampleRate'],
    }),
  ),
  resourceAttributesExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression to extract resource-level attributes.',
      jsonSchemaExamples: ['ResourceAttributes'],
    }),
  ),
  eventAttributesExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expression to extract event-level attributes.',
      jsonSchemaExamples: ['SpanAttributes'],
    }),
  ),
  spanEventsValueExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Expression to extract span events. Used to capture events associated with spans. Expected to be Nested ( Timestamp DateTime64(9), Name LowCardinality(String), Attributes Map(LowCardinality(String), String)',
      jsonSchemaExamples: ['Events'],
    }),
  ),
  spanLinksValueExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Expression to extract span links. Used to capture links from a span to spans in other traces. Expected to be Nested ( TraceId String, SpanId String, TraceState String, Attributes Map(LowCardinality(String), String) )',
      jsonSchemaExamples: ['Links'],
    }),
  ),
  implicitColumnExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Column used for full text search if no property is specified in a Lucene-based search. Typically the message body of a log.',
      jsonSchemaExamples: ['SpanName'],
    }),
  ),
  knownColumnsListExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For Distributed table sources whose target tables have non-matching column sets. A list of columns supported across all target tables, used instead of SELECT * when fetching full row data. Leave blank to select all columns.',
      jsonSchemaExamples: ['Timestamp, Body, ServiceName'],
    }),
  ),
  rowKeyExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Comma-separated expressions that together identify one row, e.g. the partition key, primary key, _block_number and _block_offset. When set, row details are looked up by these columns only. Leave blank to detect keys from table metadata.',
      jsonSchemaExamples: ['toDate(Timestamp), SpanName, Timestamp, _block_number, _block_offset'],
    }),
  ),
  useTextIndexForImplicitColumn: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['auto', 'enabled', 'disabled'])).annotate({
      description:
        'Controls whether lucene rendering uses ClickHouse text indices via hasAllTokens() against the implicit column. "auto" detects a covering index at query time, "enabled" forces text index usage, "disabled" forces a LIKE/hasToken fallback.',
      jsonSchemaExamples: ['auto'],
    }),
  ),
  mapKeyIndexMaxParts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'How many data parts are read from text indexes to discover attribute keys and filter values, chosen by mapKeyIndexPartSelection. Raise it if keys or values are missing from filters; lower it if they load slowly. Defaults to 20.',
      jsonSchemaExamples: [20],
    }),
  ),
  mapKeyIndexPartSelection: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Which data parts, by row count, are read from text indexes to discover attribute keys and filter values. "median" (the default) balances coverage and cost, "smallest" reads the newest unmerged parts, "largest" reads the most merged data. Allowed values: \'median\', \'smallest\', \'largest\'.',
      jsonSchemaExamples: ['median'],
    }),
  ),
  highlightedTraceAttributeExpressions: Schema.optionalKey(
    Schema.Array(ClickStackHighlightedAttributeExpressionSchema).annotate({
      description:
        'Expressions defining trace-level attributes which are displayed in the trace view for the selected trace.',
    }),
  ),
  highlightedRowAttributeExpressions: Schema.optionalKey(
    Schema.Array(ClickStackHighlightedAttributeExpressionSchema).annotate({
      description:
        'Expressions defining row-level attributes which are displayed in the row side panel for the selected row',
    }),
  ),
  displayedTimestampValueExpression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This DateTime column is used to display and order search results.',
      jsonSchemaExamples: ['Timestamp'],
    }),
  ),
  orderByExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Custom ORDER BY expression that overrides the default ordering. Leave empty to use the auto-detected default.',
      jsonSchemaExamples: ['Timestamp DESC'],
    }),
  ),
  materializedViews: Schema.optionalKey(
    Schema.Array(ClickStackMaterializedViewSchema).annotate({
      description:
        'Configure materialized views for query optimization. These pre-aggregated views can significantly improve query performance on aggregation queries.',
    }),
  ),
  metadataMaterializedViews: Schema.optionalKey(
    Schema.Union([ClickStackTraceSourceMetadataMaterializedViewsSchema, Schema.Null]),
  ),
})

export type ClickStackTraceSource = Schema.Schema.Type<typeof ClickStackTraceSourceSchema>

export const ClickStackMetricSourceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      jsonSchemaExamples: ['507f1f77bcf86cd799439041'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'Display name for the source.',
    jsonSchemaExamples: ['Metrics'],
  }),
  section: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      jsonSchemaExamples: ['Billing'],
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      jsonSchemaExamples: [false],
    }),
  ),
  kind: Schema.Literal('metric').annotate({
    description: 'Source kind discriminator. Must be "metric" for metric sources.',
    jsonSchemaExamples: ['metric'],
  }),
  connection: Schema.String.annotate({
    description: 'ID of the ClickHouse connection used by this source.',
    jsonSchemaExamples: ['507f1f77bcf86cd799439012'],
  }),
  from: ClickStackMetricSourceFromSchema,
  querySettings: Schema.optionalKey(
    Schema.Array(ClickStackQuerySettingSchema).annotate({
      description: 'Optional ClickHouse query settings applied when querying this source.',
    }),
  ),
  metricTables: ClickStackMetricTablesSchema,
  timestampValueExpression: Schema.String.annotate({
    description: "DateTime column or expression that is part of your table's primary key.",
    jsonSchemaExamples: ['TimeUnix'],
  }),
  resourceAttributesExpression: Schema.String.annotate({
    description: 'Column containing resource attributes for metrics',
    jsonSchemaExamples: ['ResourceAttributes'],
  }),
  logSourceId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'HyperDX Source for logs associated with metrics. Optional',
      jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
    }),
  ),
  minAutoGranularity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Floor for the auto-inferred chart granularity. Set it to the scrape/report interval of the metrics so a short time range does not produce buckets smaller than that interval (sparse, steppy series). Only constrains "Auto" granularity; an explicit granularity picked on a tile is never overridden. Omit for no minimum. Uses the SQL interval format (a positive integer followed by second, minute, hour, or day), not the short form of the materialized view granularity fields.',
      jsonSchemaExamples: ['1 minute'],
    }),
  ),
})

export type ClickStackMetricSource = Schema.Schema.Type<typeof ClickStackMetricSourceSchema>

export const ClickStackSessionSourceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      jsonSchemaExamples: ['507f1f77bcf86cd799439031'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'Display name for the source.',
    jsonSchemaExamples: ['Sessions'],
  }),
  section: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      jsonSchemaExamples: ['Billing'],
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      jsonSchemaExamples: [false],
    }),
  ),
  kind: Schema.Literal('session').annotate({
    description: 'Source kind discriminator. Must be "session" for session sources.',
    jsonSchemaExamples: ['session'],
  }),
  connection: Schema.String.annotate({
    description: 'ID of the ClickHouse connection used by this source.',
    jsonSchemaExamples: ['507f1f77bcf86cd799439012'],
  }),
  from: ClickStackSourceFromSchema,
  querySettings: Schema.optionalKey(
    Schema.Array(ClickStackQuerySettingSchema).annotate({
      description: 'Optional ClickHouse query settings applied when querying this source.',
    }),
  ),
  timestampValueExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "DateTime column or expression that is part of your table's primary key.",
      jsonSchemaExamples: ['TimestampTime'],
    }),
  ),
  traceSourceId: Schema.String.annotate({
    description: 'HyperDX Source for traces associated with sessions.',
    jsonSchemaExamples: ['507f1f77bcf86cd799439021'],
  }),
  resourceAttributesExpression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Expression to extract resource-level attributes.',
      jsonSchemaExamples: ['ResourceAttributes'],
    }),
  ),
})

export type ClickStackSessionSource = Schema.Schema.Type<typeof ClickStackSessionSourceSchema>

export const ClickStackPromqlSourceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      jsonSchemaExamples: ['507f1f77bcf86cd799439051'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'Display name for the source.',
    jsonSchemaExamples: ['Prometheus Metrics'],
  }),
  section: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      jsonSchemaExamples: ['Billing'],
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      jsonSchemaExamples: [false],
    }),
  ),
  kind: Schema.Literal('promql').annotate({
    description: 'Source kind discriminator. Must be "promql" for PromQL sources.',
    jsonSchemaExamples: ['promql'],
  }),
  connection: Schema.String.annotate({
    description:
      'ID of the connection used by this source. Either a ClickHouse connection holding the TimeSeries table, or a Prometheus-compatible connection.',
    jsonSchemaExamples: ['507f1f77bcf86cd799439012'],
  }),
  from: ClickStackSourceFromSchema,
  querySettings: Schema.optionalKey(
    Schema.Array(ClickStackQuerySettingSchema).annotate({
      description: 'Optional ClickHouse query settings applied when querying this source.',
    }),
  ),
  timestampValueExpression: Schema.String.annotate({
    description: 'Required by the API for all source kinds; not used by PromQL queries.',
    jsonSchemaExamples: ['timestamp'],
  }),
  minAutoGranularity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Floor for the auto-inferred chart granularity, and the scrape interval that `$__rate_interval` is computed from. Set it to the Prometheus scrape interval so a short time range does not produce buckets smaller than that interval. Only constrains "Auto" granularity; an explicit granularity picked on a tile is never overridden. Omit for no minimum. Uses the SQL interval format (a positive integer followed by second, minute, hour, or day), not the short form of the materialized view granularity fields.',
      jsonSchemaExamples: ['1 minute'],
    }),
  ),
  promqlBackend: Schema.optionalKey(
    Schema.Literals(['auto', 'clickhouse-http', 'table-function']).annotate({
      description:
        'How PromQL is evaluated on a ClickHouse connection. "clickhouse-http" uses ClickHouse\'s Prometheus HTTP API, which needs ClickHouse 26.6+ with the prometheus_api_v1 handler configured; queries fail with an error when the server does not serve it. "table-function" uses the prometheusQuery table functions. "auto" (the default when omitted) checks the server and prefers the HTTP API. Ignored when the connection is a Prometheus-compatible endpoint.',
      jsonSchemaExamples: ['auto'],
    }),
  ),
})

export type ClickStackPromqlSource = Schema.Schema.Type<typeof ClickStackPromqlSourceSchema>

export const ClickStackSourceSchema = Schema.Union([
  ClickStackLogSourceSchema,
  ClickStackTraceSourceSchema,
  ClickStackMetricSourceSchema,
  ClickStackSessionSourceSchema,
  ClickStackPromqlSourceSchema,
])

export type ClickStackSource = Schema.Schema.Type<typeof ClickStackSourceSchema>

export const ClickStackSlackWebhookSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Webhook ID',
    jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
  }),
  name: Schema.String.annotate({
    description: 'Webhook name',
    jsonSchemaExamples: ['Production Alerts'],
  }),
  service: Schema.Literal('slack').annotate({
    description: 'Webhook service type',
    jsonSchemaExamples: ['slack'],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Slack incoming webhook URL',
      jsonSchemaExamples: [
        'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
      ],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Webhook description, shown in the UI',
      jsonSchemaExamples: ['Sends critical alerts to the #incidents channel'],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Last update timestamp',
    jsonSchemaExamples: ['2025-06-15T10:30:00.000Z'],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Creation timestamp',
    jsonSchemaExamples: ['2025-01-01T00:00:00.000Z'],
  }),
})

export type ClickStackSlackWebhook = Schema.Schema.Type<typeof ClickStackSlackWebhookSchema>

export const ClickStackIncidentIOWebhookSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Webhook ID',
    jsonSchemaExamples: ['507f1f77bcf86cd799439012'],
  }),
  name: Schema.String.annotate({
    description: 'Webhook name',
    jsonSchemaExamples: ['Incident Response'],
  }),
  service: Schema.Literal('incidentio').annotate({
    description: 'Webhook service type',
    jsonSchemaExamples: ['incidentio'],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'incident.io alert event HTTP source URL',
      jsonSchemaExamples: ['https://api.incident.io/v2/alert_events/http/abc123'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Webhook description, shown in the UI',
      jsonSchemaExamples: ['Routes alerts to incident.io for on-call escalation'],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Last update timestamp',
    jsonSchemaExamples: ['2025-06-15T10:30:00.000Z'],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Creation timestamp',
    jsonSchemaExamples: ['2025-01-01T00:00:00.000Z'],
  }),
})

export type ClickStackIncidentIOWebhook = Schema.Schema.Type<
  typeof ClickStackIncidentIOWebhookSchema
>

export const ClickStackGenericWebhookSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Webhook ID',
    jsonSchemaExamples: ['507f1f77bcf86cd799439013'],
  }),
  name: Schema.String.annotate({
    description: 'Webhook name',
    jsonSchemaExamples: ['PagerDuty Integration'],
  }),
  service: Schema.Literal('generic').annotate({
    description: 'Webhook service type',
    jsonSchemaExamples: ['generic'],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Webhook destination URL',
      jsonSchemaExamples: ['https://example.com/webhooks/alerts'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Webhook description, shown in the UI',
      jsonSchemaExamples: ['Forwards alert payloads to an external monitoring service'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional request body template',
      jsonSchemaExamples: ['{"alert": "{{title}}", "severity": "{{level}}"}'],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Last update timestamp',
    jsonSchemaExamples: ['2025-06-15T10:30:00.000Z'],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Creation timestamp',
    jsonSchemaExamples: ['2025-01-01T00:00:00.000Z'],
  }),
})

export type ClickStackGenericWebhook = Schema.Schema.Type<typeof ClickStackGenericWebhookSchema>

export const ClickStackSlackAPIWebhookSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Webhook ID',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a789012'],
  }),
  name: Schema.String.annotate({
    description: 'Webhook name',
    jsonSchemaExamples: ['Slack Alerts'],
  }),
  service: Schema.Literal('slack_api').annotate({
    description: 'Webhook service type',
    jsonSchemaExamples: ['slack_api'],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Slack API endpoint URL',
      jsonSchemaExamples: ['https://hooks.slack.com/services/T00/B00/xxxx'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Webhook description, shown in the UI',
      jsonSchemaExamples: ['Sends alerts to #engineering channel'],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Last update timestamp',
    jsonSchemaExamples: ['2025-01-15T12:00:00.000Z'],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Creation timestamp',
    jsonSchemaExamples: ['2025-01-01T00:00:00.000Z'],
  }),
})

export type ClickStackSlackAPIWebhook = Schema.Schema.Type<typeof ClickStackSlackAPIWebhookSchema>

export const ClickStackPagerDutyAPIWebhookSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Webhook ID',
    jsonSchemaExamples: ['65f5e4a3b9e77c001a789013'],
  }),
  name: Schema.String.annotate({
    description: 'Webhook name',
    jsonSchemaExamples: ['PagerDuty Alerts'],
  }),
  service: Schema.Literal('pagerduty_api').annotate({
    description: 'Webhook service type',
    jsonSchemaExamples: ['pagerduty_api'],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PagerDuty Events API endpoint URL',
      jsonSchemaExamples: ['https://events.pagerduty.com/v2/enqueue'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Webhook description, shown in the UI',
      jsonSchemaExamples: ['Sends critical alerts to PagerDuty'],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Last update timestamp',
    jsonSchemaExamples: ['2025-01-15T12:00:00.000Z'],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Creation timestamp',
    jsonSchemaExamples: ['2025-01-01T00:00:00.000Z'],
  }),
})

export type ClickStackPagerDutyAPIWebhook = Schema.Schema.Type<
  typeof ClickStackPagerDutyAPIWebhookSchema
>

export const ClickStackWebhookSchema = Schema.Union([
  ClickStackSlackWebhookSchema,
  ClickStackIncidentIOWebhookSchema,
  ClickStackGenericWebhookSchema,
  ClickStackSlackAPIWebhookSchema,
  ClickStackPagerDutyAPIWebhookSchema,
])

export type ClickStackWebhook = Schema.Schema.Type<typeof ClickStackWebhookSchema>

export const ClickStackWebhookInputHeadersSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(
  Schema.makeFilter((input) =>
    Object.values(input).every((value) =>
      Schema.is(
        Schema.toEncoded(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
        ),
      )(value),
    ),
  ),
)

export type ClickStackWebhookInputHeaders = Schema.Schema.Type<
  typeof ClickStackWebhookInputHeadersSchema
>

export const ClickStackWebhookInputQueryParamsSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(
  Schema.makeFilter((input) =>
    Object.values(input).every((value) =>
      Schema.is(
        Schema.toEncoded(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
        ),
      )(value),
    ),
  ),
)

export type ClickStackWebhookInputQueryParams = Schema.Schema.Type<
  typeof ClickStackWebhookInputQueryParamsSchema
>

export const ClickStackWebhookInputSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Webhook name. Must be unique per service within the team.',
    jsonSchemaExamples: ['Production Alerts'],
  }),
  service: Schema.Literals(['slack', 'incidentio', 'generic']).annotate({
    description: 'Webhook service type.',
    jsonSchemaExamples: ['slack'],
  }),
  url: Schema.String.annotate({
    description: 'Webhook destination URL.',
    jsonSchemaExamples: [
      'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
    ],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Webhook description, shown in the UI.',
      jsonSchemaExamples: ['Sends critical alerts to the #incidents channel'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
      jsonSchemaExamples: ['{"alert": "{{title}}", "severity": "{{level}}"}'],
    }),
  ),
  headers: Schema.optionalKey(ClickStackWebhookInputHeadersSchema),
  queryParams: Schema.optionalKey(ClickStackWebhookInputQueryParamsSchema),
})

export type ClickStackWebhookInput = Schema.Schema.Type<typeof ClickStackWebhookInputSchema>

export const ClickStackSilenceAlertRequestSchema = Schema.Struct({
  mutedUntil: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'ISO 8601 timestamp, in the future, until which the alert is silenced.',
    jsonSchemaExamples: ['2026-01-01T00:00:00.000Z'],
  }),
})

export type ClickStackSilenceAlertRequest = Schema.Schema.Type<
  typeof ClickStackSilenceAlertRequestSchema
>

export const ClickStackValidateWebhookResponseErrorsItemSchema = Schema.Struct({
  path: Schema.String.annotate({
    description: 'Dot-separated field path, or empty string for top-level errors.',
  }),
  message: Schema.String.annotate({ description: 'Human-readable error description.' }),
})

export type ClickStackValidateWebhookResponseErrorsItem = Schema.Schema.Type<
  typeof ClickStackValidateWebhookResponseErrorsItemSchema
>

export const ClickStackValidateWebhookResponseNormalizedSchema = Schema.Struct({})

export type ClickStackValidateWebhookResponseNormalized = Schema.Schema.Type<
  typeof ClickStackValidateWebhookResponseNormalizedSchema
>

export const ClickStackValidateWebhookResponseSchema = Schema.Struct({
  valid: Schema.Boolean.annotate({
    description: 'True when the body passes all validation rules.',
  }),
  errors: Schema.Array(ClickStackValidateWebhookResponseErrorsItemSchema).annotate({
    description: 'Validation errors. Empty when valid is true.',
  }),
  normalized: Schema.Union([ClickStackValidateWebhookResponseNormalizedSchema, Schema.Null]),
})

export type ClickStackValidateWebhookResponse = Schema.Schema.Type<
  typeof ClickStackValidateWebhookResponseSchema
>

export const AssignedRoleSchema = Schema.Struct({
  roleId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique identifier of the role' }),
  ),
  roleName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable name of the role' }),
  ),
  roleType: Schema.optionalKey(
    Schema.Literals(['system', 'custom']).annotate({
      description: 'Type of role: system (predefined) or custom (organization-defined)',
    }),
  ),
})

export type AssignedRole = Schema.Schema.Type<typeof AssignedRoleSchema>

export const MemberSchema = Schema.Struct({
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique user ID. If a user is a member in multiple organizations this ID will stay the same.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the member as set a personal user profile.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Email of the member as set in personal user profile.' }),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['admin', 'developer']).annotate({
      description:
        'DEPRECATED. Use `assignedRoles` instead. Role of the member in the organization. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.',
      jsonSchemaDeprecated: true,
    }),
  ),
  joinedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp the member joined the organization. ISO-8601.' }),
  ),
  assignedRoles: Schema.optionalKey(
    Schema.Array(AssignedRoleSchema).annotate({
      description: 'Custom roles and System roles assigned to this member',
    }),
  ),
})

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const InvitationSchema = Schema.Struct({
  role: Schema.optionalKey(
    Schema.Literals(['admin', 'developer']).annotate({
      description:
        'DEPRECATED. Use `assignedRoles` instead. Role of the invited user in the organization. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect the role assignment that will be applied.',
      jsonSchemaDeprecated: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique invitation ID.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Invitation creation timestamp. ISO-8601.' }),
  ),
  expireAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp the invitation expires. ISO-8601.' }),
  ),
  assignedRoles: Schema.optionalKey(
    Schema.Array(AssignedRoleSchema).annotate({
      description:
        'Custom roles and System roles that will be assigned to the user when they accept the invitation',
    }),
  ),
})

export type Invitation = Schema.Schema.Type<typeof InvitationSchema>

export const LicenseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique license ID.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided name for the license.' }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Expiration timestamp, inherited from the organization's licensing terms. Absent when the organization has no licensing terms configured. ISO-8601.",
    }),
  ),
  memory: Schema.optionalKey(
    Schema.String.annotate({ description: 'Memory reserved for license.' }),
  ),
  environmentFingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Environment fingerprint generated by private infrastructure.',
    }),
  ),
})

export type License = Schema.Schema.Type<typeof LicenseSchema>

export const ScimEnterpriseManagerSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id of the SCIM resource representing the user's manager.",
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The displayName of the user's manager." }),
  ),
})

export type ScimEnterpriseManager = Schema.Schema.Type<typeof ScimEnterpriseManagerSchema>

export const ScimEnterpriseUserSchema = Schema.Struct({
  employeeNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Numeric or alphanumeric identifier assigned to a person, typically based on order of hire or association with an organization.',
    }),
  ),
  costCenter: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the name of a cost center.' }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the name of an organization.' }),
  ),
  division: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the name of a division.' }),
  ),
  department: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the name of a department.' }),
  ),
  manager: Schema.optionalKey(ScimEnterpriseManagerSchema),
})

export type ScimEnterpriseUser = Schema.Schema.Type<typeof ScimEnterpriseUserSchema>

export const ScimUserNameSchema = Schema.Struct({
  formatted: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full name, including all middle names, titles, and suffixes.',
    }),
  ),
  familyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The family name of the User.' }),
  ),
  givenName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The given name of the User.' }),
  ),
  middleName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The middle name(s) of the User.' }),
  ),
  honorificPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The honorific prefix(es) of the User, or title in some cultures.',
    }),
  ),
  honorificSuffix: Schema.optionalKey(
    Schema.String.annotate({ description: 'The honorific suffix(es) of the User.' }),
  ),
})

export type ScimUserName = Schema.Schema.Type<typeof ScimUserNameSchema>

export const ScimUserEmailSchema = Schema.Struct({
  value: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'Email address value.' }),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of email (e.g., "work", "home").' }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A Boolean value indicating the primary email address.',
    }),
  ),
})

export type ScimUserEmail = Schema.Schema.Type<typeof ScimUserEmailSchema>

export const ScimUserMetaSchema = Schema.Struct({
  resourceType: Schema.String.annotate({
    description: 'The name of the resource type of the resource.',
  }),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The DateTime the Resource was added to the Service Provider.' }),
  lastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The most recent DateTime the details of this Resource were updated.',
  }),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of the resource being returned.' }),
  ),
})

export type ScimUserMeta = Schema.Schema.Type<typeof ScimUserMetaSchema>

export const ScimUserGroupSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier of the group.' }),
  ),
  display: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human-readable name for the group.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A label indicating the attribute\'s function (e.g., "direct" or "indirect").',
    }),
  ),
})

export type ScimUserGroup = Schema.Schema.Type<typeof ScimUserGroupSchema>

export const ScimUserRoleSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of a role; a string or label representing a collection of entitlements. No canonical types.',
    }),
  ),
  display: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable name, primarily used for display purposes.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: "A label indicating the attribute's function." }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A Boolean value indicating the primary or preferred role.',
    }),
  ),
})

export type ScimUserRole = Schema.Schema.Type<typeof ScimUserRoleSchema>

export const ScimUserEntitlementSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of an entitlement.' }),
  ),
  display: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human-readable name for the entitlement.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: "A label indicating the attribute's function." }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'A Boolean value indicating the primary entitlement.' }),
  ),
})

export type ScimUserEntitlement = Schema.Schema.Type<typeof ScimUserEntitlementSchema>

export const ScimUserPhoneNumberSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number value.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of phone number (e.g., "work", "home", "mobile").',
    }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A Boolean value indicating the preferred phone number.',
    }),
  ),
})

export type ScimUserPhoneNumber = Schema.Schema.Type<typeof ScimUserPhoneNumberSchema>

export const ScimUserImSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Instant messaging address.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of IM address (e.g., "aim", "gtalk", "icq", "xmpp", "msn", "skype", "qq").',
    }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A Boolean value indicating the preferred IM address.',
    }),
  ),
})

export type ScimUserIm = Schema.Schema.Type<typeof ScimUserImSchema>

export const ScimUserPhotoSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'URL of a photo of the User.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of photo (e.g., "photo", "thumbnail").' }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'A Boolean value indicating the preferred photo.' }),
  ),
})

export type ScimUserPhoto = Schema.Schema.Type<typeof ScimUserPhotoSchema>

export const ScimUserAddressSchema = Schema.Struct({
  formatted: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full mailing address, formatted for display or use with a mailing label.',
    }),
  ),
  streetAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full street address component.' }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city or locality component.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state or region component.' }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zip code or postal code component.' }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country name component.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of address (e.g., "work", "home", "other").' }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A Boolean value indicating the preferred mailing address.',
    }),
  ),
})

export type ScimUserAddress = Schema.Schema.Type<typeof ScimUserAddressSchema>

export const ScimX509CertificateSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of a X.509 certificate.' }),
  ),
})

export type ScimX509Certificate = Schema.Schema.Type<typeof ScimX509CertificateSchema>

export const ScimUserSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({
    description: 'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
    jsonSchemaExamples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
  }),
  id: Schema.String.annotate({
    description: 'Unique identifier for the SCIM resource. Returned by the server.',
    jsonSchemaExamples: ['samlp|b7a3c2d1-4e5f-6a7b-8c9d-0e1f2a3b4c5d|user@example.com'],
  }),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A String that is an identifier for the resource as defined by the provisioning client.',
      jsonSchemaExamples: ['ext-user-001'],
    }),
  ),
  userName: Schema.String.annotate({
    description:
      'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
    jsonSchemaExamples: ['user@example.com'],
  }),
  name: ScimUserNameSchema,
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the User, suitable for display to end-users.',
    }),
  ),
  nickName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The casual way to address the user in real life.' }),
  ),
  profileUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A fully qualified URL pointing to a page representing the User's online profile.",
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The User\'s title, such as "Vice President".' }),
  ),
  userType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies the relationship between the organization and the user.',
    }),
  ),
  preferredLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
    }),
  ),
  active: Schema.Boolean.annotate({
    description: "A Boolean value indicating the User's administrative status.",
  }),
  emails: Schema.Array(ScimUserEmailSchema).annotate({
    description: 'Email addresses for the user.',
  }),
  phoneNumbers: Schema.optionalKey(
    Schema.Array(ScimUserPhoneNumberSchema).annotate({
      description: 'Phone numbers for the User.',
    }),
  ),
  ims: Schema.optionalKey(
    Schema.Array(ScimUserImSchema).annotate({
      description: 'Instant messaging addresses for the User.',
    }),
  ),
  photos: Schema.optionalKey(
    Schema.Array(ScimUserPhotoSchema).annotate({ description: 'URLs of photos of the User.' }),
  ),
  addresses: Schema.optionalKey(
    Schema.Array(ScimUserAddressSchema).annotate({
      description: 'Physical mailing addresses for the User.',
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(ScimUserGroupSchema).annotate({
      description:
        'A list of groups to which the user belongs, either through direct membership, through nested groups, or dynamically calculated.',
    }),
  ),
  entitlements: Schema.optionalKey(
    Schema.Array(ScimUserEntitlementSchema).annotate({
      description: 'A list of entitlements for the user that represent a thing the user has.',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(ScimUserRoleSchema).annotate({
      description:
        'A list of roles for the user that collectively represent who the user is, e.g. "Student", "Faculty". No vocabulary or syntax is specified; role value is a string or label representing a collection of entitlements. RFC 7643.',
    }),
  ),
  x509Certificates: Schema.optionalKey(
    Schema.Array(ScimX509CertificateSchema).annotate({
      description: 'A list of certificates issued to the User.',
    }),
  ),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
    Schema.optionalKey(ScimEnterpriseUserSchema),
  meta: ScimUserMetaSchema,
})

export type ScimUser = Schema.Schema.Type<typeof ScimUserSchema>

export const ScimUserPostRequestSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({
    description: 'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
    jsonSchemaExamples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
    }),
  ),
  meta: Schema.optionalKey(ScimUserMetaSchema),
  userName: Schema.String.annotate({
    description:
      'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
    jsonSchemaExamples: ['user@example.com'],
  }),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A String that is an identifier for the resource as defined by the provisioning client.',
      jsonSchemaExamples: ['ext-user-001'],
    }),
  ),
  name: Schema.optionalKey(ScimUserNameSchema),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the User, suitable for display to end-users.',
    }),
  ),
  nickName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The casual way to address the user in real life.' }),
  ),
  profileUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A fully qualified URL pointing to a page representing the User's online profile.",
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The User\'s title, such as "Vice President".' }),
  ),
  userType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies the relationship between the organization and the user.',
    }),
  ),
  preferredLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value indicating the User's administrative status. Defaults to true if not specified.",
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: "The User's cleartext password. Write-only; never returned in responses.",
    }),
  ),
  emails: Schema.Array(ScimUserEmailSchema).annotate({
    description: 'Email addresses for the user.',
  }),
  phoneNumbers: Schema.optionalKey(
    Schema.Array(ScimUserPhoneNumberSchema).annotate({
      description: 'Phone numbers for the User.',
    }),
  ),
  ims: Schema.optionalKey(
    Schema.Array(ScimUserImSchema).annotate({
      description: 'Instant messaging addresses for the User.',
    }),
  ),
  photos: Schema.optionalKey(
    Schema.Array(ScimUserPhotoSchema).annotate({ description: 'URLs of photos of the User.' }),
  ),
  addresses: Schema.optionalKey(
    Schema.Array(ScimUserAddressSchema).annotate({
      description: 'Physical mailing addresses for the User.',
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(ScimUserGroupSchema).annotate({
      description:
        'A list of groups to which the user belongs. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    }),
  ),
  entitlements: Schema.optionalKey(
    Schema.Array(ScimUserEntitlementSchema).annotate({
      description: 'A list of entitlements for the user that represent a thing the user has.',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(ScimUserRoleSchema).annotate({
      description:
        'A list of roles for the user. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    }),
  ),
  x509Certificates: Schema.optionalKey(
    Schema.Array(ScimX509CertificateSchema).annotate({
      description: 'A list of certificates issued to the User.',
    }),
  ),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
    Schema.optionalKey(ScimEnterpriseUserSchema),
})

export type ScimUserPostRequest = Schema.Schema.Type<typeof ScimUserPostRequestSchema>

export const ScimListResponseSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({
    description: 'Must be ["urn:ietf:params:scim:api:messages:2.0:ListResponse"].',
  }),
  totalResults: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of results matching the query.',
  }),
  startIndex: Schema.Number.check(Schema.isInt()).annotate({
    description: '1-based index of the first result in the current set.',
  }),
  itemsPerPage: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of resources returned in this response.',
  }),
  Resources: Schema.Array(ScimUserSchema).annotate({
    description: 'Array of SCIM User resources.',
  }),
})

export type ScimListResponse = Schema.Schema.Type<typeof ScimListResponseSchema>

export const ScimPatchOperationSchema = Schema.Struct({
  op: Schema.Literals(['add', 'replace', 'remove']).annotate({
    description: 'The operation to perform.',
    jsonSchemaExamples: ['replace'],
  }),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Target attribute path (e.g. "active", "userName").' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'New value for the attribute.' }),
  ),
})

export type ScimPatchOperation = Schema.Schema.Type<typeof ScimPatchOperationSchema>

export const ScimGroupMetaSchema = Schema.Struct({
  resourceType: Schema.String.annotate({ description: 'Always "Group".' }),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'DateTime the Group was created.' }),
  lastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'DateTime the Group was last modified.' }),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of this Group resource.' }),
  ),
})

export type ScimGroupMeta = Schema.Schema.Type<typeof ScimGroupMetaSchema>

export const ScimPatchOpSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({
    description: 'Must include "urn:ietf:params:scim:api:messages:2.0:PatchOp".',
  }),
  Operations: Schema.Array(ScimPatchOperationSchema).annotate({
    description: 'List of PATCH operations to apply.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
    }),
  ),
  meta: Schema.optionalKey(
    Schema.Union([ScimUserMetaSchema, ScimGroupMetaSchema]).annotate({
      description: 'Server-assigned metadata echoed back by the IdP. Ignored on write.',
    }),
  ),
})

export type ScimPatchOp = Schema.Schema.Type<typeof ScimPatchOpSchema>

export const ScimUserPutRequestSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({
    description: 'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
    jsonSchemaExamples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
    }),
  ),
  meta: Schema.optionalKey(ScimUserMetaSchema),
  userName: Schema.String.annotate({
    description:
      'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
    jsonSchemaExamples: ['user@example.com'],
  }),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A String that is an identifier for the resource as defined by the provisioning client.',
      jsonSchemaExamples: ['ext-user-001'],
    }),
  ),
  name: Schema.optionalKey(ScimUserNameSchema),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the User, suitable for display to end-users.',
    }),
  ),
  nickName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The casual way to address the user in real life.' }),
  ),
  profileUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A fully qualified URL pointing to a page representing the User's online profile.",
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The User\'s title, such as "Vice President".' }),
  ),
  userType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies the relationship between the organization and the user.',
    }),
  ),
  preferredLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value indicating the User's administrative status. Defaults to true if not specified.",
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: "The User's cleartext password. Write-only; never returned in responses.",
    }),
  ),
  emails: Schema.Array(ScimUserEmailSchema).annotate({
    description: 'Email addresses for the user.',
  }),
  phoneNumbers: Schema.optionalKey(
    Schema.Array(ScimUserPhoneNumberSchema).annotate({
      description: 'Phone numbers for the User.',
    }),
  ),
  ims: Schema.optionalKey(
    Schema.Array(ScimUserImSchema).annotate({
      description: 'Instant messaging addresses for the User.',
    }),
  ),
  photos: Schema.optionalKey(
    Schema.Array(ScimUserPhotoSchema).annotate({ description: 'URLs of photos of the User.' }),
  ),
  addresses: Schema.optionalKey(
    Schema.Array(ScimUserAddressSchema).annotate({
      description: 'Physical mailing addresses for the User.',
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(ScimUserGroupSchema).annotate({
      description:
        'A list of groups to which the user belongs. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    }),
  ),
  entitlements: Schema.optionalKey(
    Schema.Array(ScimUserEntitlementSchema).annotate({
      description: 'A list of entitlements for the user that represent a thing the user has.',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(ScimUserRoleSchema).annotate({
      description:
        'A list of roles for the user. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    }),
  ),
  x509Certificates: Schema.optionalKey(
    Schema.Array(ScimX509CertificateSchema).annotate({
      description: 'A list of certificates issued to the User.',
    }),
  ),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
    Schema.optionalKey(ScimEnterpriseUserSchema),
})

export type ScimUserPutRequest = Schema.Schema.Type<typeof ScimUserPutRequestSchema>

export const ScimGroupMemberSchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'The identifier of the member (user ID).' }),
  display: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human-readable name for the member.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates the type of resource, typically "User".' }),
  ),
})

export type ScimGroupMember = Schema.Schema.Type<typeof ScimGroupMemberSchema>

export const ScimGroupSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({
    description: 'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
    jsonSchemaExamples: [['urn:ietf:params:scim:schemas:core:2.0:Group']],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for this Group (corresponds to Role ID).',
  }),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier for the resource as defined by the provisioning client.',
    }),
  ),
  displayName: Schema.String.annotate({
    description: 'Human-readable name for the Group. Maps to Role name.',
  }),
  members: Schema.optionalKey(
    Schema.Array(ScimGroupMemberSchema).annotate({ description: 'Members of the Group.' }),
  ),
  meta: ScimGroupMetaSchema,
})

export type ScimGroup = Schema.Schema.Type<typeof ScimGroupSchema>

export const ScimGroupPostRequestSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({
    description: 'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
    jsonSchemaExamples: [['urn:ietf:params:scim:schemas:core:2.0:Group']],
  }),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier for the resource as defined by the provisioning client.',
    }),
  ),
  displayName: Schema.String.annotate({
    description: 'Human-readable name for the Group. Maps to Role name.',
  }),
  members: Schema.optionalKey(
    Schema.Array(ScimGroupMemberSchema).annotate({ description: 'Members of the Group.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
    }),
  ),
  meta: Schema.optionalKey(ScimGroupMetaSchema),
})

export type ScimGroupPostRequest = Schema.Schema.Type<typeof ScimGroupPostRequestSchema>

export const ScimGroupPutRequestSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({
    description: 'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
    jsonSchemaExamples: [['urn:ietf:params:scim:schemas:core:2.0:Group']],
  }),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier for the resource as defined by the provisioning client.',
    }),
  ),
  displayName: Schema.String.annotate({
    description: 'Human-readable name for the Group. Maps to Role name.',
  }),
  members: Schema.optionalKey(
    Schema.Array(ScimGroupMemberSchema).annotate({ description: 'Members of the Group.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.',
    }),
  ),
  meta: Schema.optionalKey(ScimGroupMetaSchema),
})

export type ScimGroupPutRequest = Schema.Schema.Type<typeof ScimGroupPutRequestSchema>

export const ScimGroupListResponseSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({
    description: 'Must be ["urn:ietf:params:scim:api:messages:2.0:ListResponse"].',
  }),
  totalResults: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of Groups matching the query.',
  }),
  startIndex: Schema.Number.check(Schema.isInt()).annotate({
    description: '1-based index of the first result in the current set.',
  }),
  itemsPerPage: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of resources returned in this response.',
  }),
  Resources: Schema.Array(ScimGroupSchema).annotate({
    description: 'Array of SCIM Group resources.',
  }),
})

export type ScimGroupListResponse = Schema.Schema.Type<typeof ScimGroupListResponseSchema>

export const ScimBooleanFeatureSchema = Schema.Struct({
  supported: Schema.Boolean.annotate({ description: 'Whether the feature is supported.' }),
})

export type ScimBooleanFeature = Schema.Schema.Type<typeof ScimBooleanFeatureSchema>

export const ScimServiceProviderConfigPatchSchema = Schema.Struct({
  supported: Schema.Boolean.annotate({ description: 'Whether PATCH is supported.' }),
})

export type ScimServiceProviderConfigPatch = Schema.Schema.Type<
  typeof ScimServiceProviderConfigPatchSchema
>

export const ScimServiceProviderConfigBulkSchema = Schema.Struct({
  supported: Schema.Boolean.annotate({ description: 'Whether bulk operations are supported.' }),
  maxOperations: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Maximum number of bulk operations per request.',
  }),
  maxPayloadSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Maximum payload size for bulk requests in bytes.',
  }),
})

export type ScimServiceProviderConfigBulk = Schema.Schema.Type<
  typeof ScimServiceProviderConfigBulkSchema
>

export const ScimServiceProviderConfigFilterSchema = Schema.Struct({
  supported: Schema.Boolean.annotate({ description: 'Whether filter is supported.' }),
  maxResults: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Maximum number of results per filter query.',
  }),
})

export type ScimServiceProviderConfigFilter = Schema.Schema.Type<
  typeof ScimServiceProviderConfigFilterSchema
>

export const ScimAuthenticationSchemeSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'The authentication scheme type (e.g., "httpbasic", "oauthbearertoken").',
  }),
  name: Schema.String.annotate({ description: 'The common authentication scheme name.' }),
  description: Schema.String.annotate({
    description: 'A description of the authentication scheme.',
  }),
  specUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An HTTP-addressable URL pointing to the scheme specification.',
    }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A Boolean value indicating the primary authentication scheme.',
    }),
  ),
})

export type ScimAuthenticationScheme = Schema.Schema.Type<typeof ScimAuthenticationSchemeSchema>

export const ScimServiceProviderConfigMetaSchema = Schema.Struct({
  resourceType: Schema.String.annotate({ description: 'The resource type of this resource.' }),
  location: Schema.String.annotate({ description: 'The URI of this resource.' }),
})

export type ScimServiceProviderConfigMeta = Schema.Schema.Type<
  typeof ScimServiceProviderConfigMetaSchema
>

export const ScimServiceProviderConfigSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({ description: 'SCIM schema URIs.' }),
  documentationUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of the service documentation.' }),
  ),
  patch: ScimServiceProviderConfigPatchSchema,
  bulk: ScimServiceProviderConfigBulkSchema,
  filter: ScimServiceProviderConfigFilterSchema,
  changePassword: ScimBooleanFeatureSchema,
  sort: ScimBooleanFeatureSchema,
  etag: ScimBooleanFeatureSchema,
  authenticationSchemes: Schema.Array(ScimAuthenticationSchemeSchema).annotate({
    description: 'Supported authentication schemes.',
  }),
  meta: ScimServiceProviderConfigMetaSchema,
})

export type ScimServiceProviderConfig = Schema.Schema.Type<typeof ScimServiceProviderConfigSchema>

export const ScimSchemaExtensionSchema = Schema.Struct({
  schema: Schema.String.annotate({ description: 'The URI of a schema extension.' }),
  required: Schema.Boolean.annotate({ description: 'Whether the schema extension is required.' }),
})

export type ScimSchemaExtension = Schema.Schema.Type<typeof ScimSchemaExtensionSchema>

export const ScimResourceTypeMetaSchema = Schema.Struct({
  resourceType: Schema.String.annotate({ description: 'The resource type.' }),
  location: Schema.String.annotate({ description: 'The URI of this resource.' }),
})

export type ScimResourceTypeMeta = Schema.Schema.Type<typeof ScimResourceTypeMetaSchema>

export const ScimResourceTypeSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({ description: 'SCIM schema URIs.' }),
  id: Schema.String.annotate({ description: 'The resource type ID.' }),
  name: Schema.String.annotate({ description: 'The resource type name.' }),
  endpoint: Schema.String.annotate({ description: 'The endpoint path for this resource type.' }),
  description: Schema.String.annotate({ description: 'A description of the resource type.' }),
  schema: Schema.String.annotate({ description: 'The primary schema URI for this resource type.' }),
  schemaExtensions: Schema.Array(ScimSchemaExtensionSchema).annotate({
    description: 'Optional schema extensions for this resource type.',
  }),
  meta: ScimResourceTypeMetaSchema,
})

export type ScimResourceType = Schema.Schema.Type<typeof ScimResourceTypeSchema>

export const ScimResourceTypeListResponseSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({ description: 'SCIM schema URIs.' }),
  totalResults: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of resource types.',
  }),
  itemsPerPage: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of resources per page.',
  }),
  startIndex: Schema.Number.check(Schema.isInt()).annotate({ description: '1-based start index.' }),
  Resources: Schema.Array(ScimResourceTypeSchema).annotate({
    description: 'Array of resource type definitions.',
  }),
})

export type ScimResourceTypeListResponse = Schema.Schema.Type<
  typeof ScimResourceTypeListResponseSchema
>

export const ScimSchemaMetaSchema = Schema.Struct({
  resourceType: Schema.String.annotate({ description: 'The resource type.' }),
  location: Schema.String.annotate({ description: 'The URI of this schema.' }),
})

export type ScimSchemaMeta = Schema.Schema.Type<typeof ScimSchemaMetaSchema>

type ScimSchemaAttributeType = {
  name: string
  type: string
  subAttributes?: readonly ScimSchemaAttributeType[]
  multiValued: boolean
  description: string
  required: boolean
  caseExact?: boolean
  mutability: string
  returned: string
  uniqueness?: string
  referenceTypes?: readonly string[]
  canonicalValues?: readonly string[]
}

export const ScimSchemaAttributeSchema: Schema.Codec<ScimSchemaAttributeType, unknown> =
  Schema.Struct({
    name: Schema.String.annotate({ description: 'The attribute name.' }),
    type: Schema.String.annotate({
      description: 'The attribute type (e.g., "string", "boolean", "complex").',
    }),
    subAttributes: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => ScimSchemaAttributeSchema)).annotate({
        description: 'Sub-attributes for complex attributes.',
      }),
    ),
    multiValued: Schema.Boolean.annotate({
      description: 'Whether the attribute can have multiple values.',
    }),
    description: Schema.String.annotate({
      description: 'A human-readable description of the attribute.',
    }),
    required: Schema.Boolean.annotate({ description: 'Whether the attribute is required.' }),
    caseExact: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the string attribute is case sensitive.' }),
    ),
    mutability: Schema.String.annotate({
      description: 'The circumstances under which the value of the attribute can be (re)defined.',
    }),
    returned: Schema.String.annotate({
      description: 'The circumstances under which an attribute and associated values are returned.',
    }),
    uniqueness: Schema.optionalKey(
      Schema.String.annotate({
        description: 'How the service provider enforces uniqueness of attribute values.',
      }),
    ),
    referenceTypes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A multi-valued array of JSON strings.',
      }),
    ),
    canonicalValues: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A collection of suggested canonical values that MAY be used.',
      }),
    ),
  })

export type ScimSchemaAttribute = Schema.Schema.Type<typeof ScimSchemaAttributeSchema>

export const ScimSchemaSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({ description: 'SCIM schema URIs.' }),
  id: Schema.String.annotate({ description: 'The unique URI of the schema.' }),
  name: Schema.String.annotate({ description: 'The schema name.' }),
  description: Schema.String.annotate({ description: 'A description of the schema.' }),
  attributes: Schema.Array(ScimSchemaAttributeSchema).annotate({
    description: 'Service provider attributes comprising the schema.',
  }),
  meta: ScimSchemaMetaSchema,
})

export type ScimSchema = Schema.Schema.Type<typeof ScimSchemaSchema>

export const ScimSchemaListResponseSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({ description: 'SCIM schema URIs.' }),
  totalResults: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of schemas.',
  }),
  itemsPerPage: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of schemas per page.',
  }),
  startIndex: Schema.Number.check(Schema.isInt()).annotate({ description: '1-based start index.' }),
  Resources: Schema.Array(ScimSchemaSchema).annotate({
    description: 'Array of schema definitions.',
  }),
})

export type ScimSchemaListResponse = Schema.Schema.Type<typeof ScimSchemaListResponseSchema>

export const ApiKeySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique API key ID.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the key' })),
  state: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: "State of the key: 'enabled', 'disabled'.",
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(Schema.Literals(['admin', 'developer', 'query_endpoints'])).annotate({
      description:
        'DEPRECATED. Use `assignedRoles` instead. List of roles assigned to the key. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.',
      jsonSchemaDeprecated: true,
    }),
  ),
  assignedRoles: Schema.optionalKey(
    Schema.Array(AssignedRoleSchema).annotate({
      description: 'Custom roles and System roles assigned to this API key',
    }),
  ),
  keySuffix: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last 4 letters of the key.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp the key was created. ISO-8601.' }),
  ),
  expireAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
    }),
  ),
  usedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Timestamp the key was used last time, with one-minute precision. If not present the key was never used. ISO-8601.',
    }),
  ),
  ipAccessList: Schema.optionalKey(
    Schema.Array(IpAccessListEntrySchema).annotate({
      description: 'List of IP addresses allowed to access the API using this key',
    }),
  ),
})

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const ApiKeyHashDataSchema = Schema.Struct({
  keyIdHash: Schema.optionalKey(Schema.String.annotate({ description: 'Hash of the key ID. ' })),
  keyIdSuffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last 4 digits of the key ID. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
    }),
  ),
  keySecretHash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Hash of the key secret. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
    }),
  ),
})

export type ApiKeyHashData = Schema.Schema.Type<typeof ApiKeyHashDataSchema>

export const ByocCustomerAuthorizedAccessSchema = Schema.Struct({
  mode: Schema.String.annotate({
    description:
      'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. When the setting has never been configured this is `always`, the data plane default',
    jsonSchemaExamples: ['window'],
  }),
  startTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Start of the access window. ISO-8601. Present only when `mode` is `window`',
    }),
  ),
  durationSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Length of the access window in seconds, counted from `startTimestamp`. Present only when `mode` is `window`',
      jsonSchemaExamples: [14400],
    }),
  ),
  allowed: Schema.Boolean.annotate({
    description:
      'Whether the data plane currently allows ClickHouse personnel access, evaluated at the time of the request',
  }),
  windowEndTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'End of the current access window. ISO-8601. Present only while access is allowed until a deadline',
    }),
  ),
})

export type ByocCustomerAuthorizedAccess = Schema.Schema.Type<
  typeof ByocCustomerAuthorizedAccessSchema
>

export const ByocCustomerAuthorizedAccessPatchRequestSchema = Schema.Struct({
  mode: Schema.String.annotate({
    description:
      'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. `always` allows access, `never` denies it, and `window` allows it during a single time window described by `startTimestamp` and `durationSeconds`',
    jsonSchemaExamples: ['window'],
  }),
  startTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Start of the access window. ISO-8601. Required when `mode` is `window`, not allowed otherwise',
    }),
  ),
  durationSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Length of the access window in seconds, from 1 to 172800 (48 hours). Required when `mode` is `window`, not allowed otherwise',
      jsonSchemaExamples: [14400],
    }),
  ),
})

export type ByocCustomerAuthorizedAccessPatchRequest = Schema.Schema.Type<
  typeof ByocCustomerAuthorizedAccessPatchRequestSchema
>

export const WhoamiOrganizationSchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the organization the user belongs to.',
  }),
  organizationName: Schema.String.annotate({ description: 'Name of the organization.' }),
})

export type WhoamiOrganization = Schema.Schema.Type<typeof WhoamiOrganizationSchema>

export const WhoamiUserSchema = Schema.Struct({
  actorType: Schema.Literal('user').annotate({
    description: 'Discriminator identifying the caller as a user (JWT or clickhousectl token).',
  }),
  userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique ID of the user.' }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'Email address of the user.' }),
  name: Schema.String.annotate({ description: 'Full name of the user.' }),
  organizations: Schema.Array(WhoamiOrganizationSchema).annotate({
    description: 'Organizations the user belongs to.',
  }),
})

export type WhoamiUser = Schema.Schema.Type<typeof WhoamiUserSchema>

export const WhoamiApiKeySchema = Schema.Struct({
  actorType: Schema.Literal('apiKey').annotate({
    description: 'Discriminator identifying the caller as an organization API key.',
  }),
  keyId: Schema.String.annotate({ description: 'Unique ID of the API key.' }),
  name: Schema.String.annotate({ description: 'Name of the API key.' }),
  organizationId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the organization that owns the API key.',
  }),
})

export type WhoamiApiKey = Schema.Schema.Type<typeof WhoamiApiKeySchema>

export const WhoamiSchema = Schema.Union([WhoamiUserSchema, WhoamiApiKeySchema])

export type Whoami = Schema.Schema.Type<typeof WhoamiSchema>

export const NotificationSettingSchema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      'Notification type the setting applies to, named as in [List notification types](#tag/Notifications/operation/notificationTypesGetList). New types are added over time, so treat this as an open set.',
    jsonSchemaExamples: ['service_backup_failed'],
  }),
  resourceType: Schema.String.annotate({
    description:
      'Kind of resource `resourceId` identifies. Current values: service, organization, clickpipe, postgres. New values may be added over time. [List notification types](#tag/Notifications/operation/notificationTypesGetList) reports the same value for every notification of a given type.',
    jsonSchemaExamples: ['service'],
  }),
  resourceId: Schema.String.annotate({
    description:
      'ID of the resource the setting applies to, of the kind `resourceType` gives. Settings that apply to the organization itself, such as billing notifications, carry the organization ID.',
  }),
  channelType: Schema.String.annotate({
    description: "Delivery channel the setting applies to. One of 'ui', 'email'.",
    jsonSchemaExamples: ['email'],
  }),
  effect: Schema.String.annotate({
    description:
      "Whether the member receives this notification on this channel for this resource. One of 'enabled', 'disabled'.",
    jsonSchemaExamples: ['disabled'],
  }),
})

export type NotificationSetting = Schema.Schema.Type<typeof NotificationSettingSchema>

export const NotificationSettingRuleSchema = Schema.Struct({
  effect: Schema.String.annotate({
    description:
      "What the rule does to the settings it names. One of 'enabled', 'disabled', 'inherit'. 'inherit' removes the setting, so the notification follows the platform default for the member's role again, whoever set it.",
    jsonSchemaExamples: ['enabled'],
  }),
  notifications: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Notification types the rule applies to, named as in [List notification types](#tag/Notifications/operation/notificationTypesGetList).',
      jsonSchemaExamples: [['service_backup_failed']],
    }),
  resources: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'IDs of the resources the rule applies to, of the kind each notification type reports as its `resourceType`. Name every ID: there are no wildcards, and a rule covers no resource created afterwards. Notification types that apply to the organization itself, such as billing, take the organization ID.',
    }),
  channels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Delivery channels the rule applies to. One of 'ui', 'email'. Omit to apply the rule to every channel.",
      jsonSchemaExamples: [['ui', 'email']],
    }),
  ),
})

export type NotificationSettingRule = Schema.Schema.Type<typeof NotificationSettingRuleSchema>

export const MemberNotificationSettingsPatchResponseSchema = Schema.Struct({
  settings: Schema.Array(NotificationSettingSchema).annotate({
    description:
      "The member's settings for what the request addressed, after the change. A setting the request set to 'inherit' is absent, because it no longer exists.",
  }),
})

export type MemberNotificationSettingsPatchResponse = Schema.Schema.Type<
  typeof MemberNotificationSettingsPatchResponseSchema
>

export const NotificationTypeSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Stable identifier of the notification type. Never renamed or reused.',
    jsonSchemaExamples: ['service_backup_failed'],
  }),
  title: Schema.String.annotate({
    description: 'Human-readable name of the notification type.',
    jsonSchemaExamples: ['Backup failed'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Longer explanation of what the notification reports. Omitted for types that have none.',
    }),
  ),
  category: Schema.String.annotate({
    description:
      'Broad grouping the notification type belongs to. Current values: billing, service, clickpipe, postgres. New values may be added over time.',
    jsonSchemaExamples: ['service'],
  }),
  severity: Schema.Literals(['info', 'warning', 'critical']).annotate({
    description: 'Relative importance of notifications of this type.',
    jsonSchemaExamples: ['warning'],
  }),
  resourceType: Schema.String.annotate({
    description:
      'Kind of resource a notification of this type is about. Current values: service, organization, clickpipe, postgres. New values may be added over time.',
    jsonSchemaExamples: ['service'],
  }),
  isConfigurable: Schema.Boolean.annotate({
    description:
      'Whether the per-role delivery default can be changed. When false the role default is frozen; this does not mean the notification is always delivered.',
  }),
  isAvailable: Schema.Boolean.annotate({
    description:
      'False when the caller lacks the permission this type requires. The type is still returned, just flagged.',
  }),
})

export type NotificationType = Schema.Schema.Type<typeof NotificationTypeSchema>

export const PublicPreviewSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Stable identifier of the preview feature.',
    jsonSchemaExamples: ['preview-id'],
  }),
  name: Schema.String.annotate({ description: 'Name of the preview feature.' }),
  description: Schema.String.annotate({ description: 'What the preview feature does.' }),
  docsUrl: Schema.String.annotate({
    description: 'Link to the documentation of the preview feature.',
    jsonSchemaExamples: ['https://clickhouse.com/docs'],
  }),
  enabled: Schema.Boolean.annotate({
    description: 'Whether the preview feature is on for the organization.',
  }),
  canToggle: Schema.Boolean.annotate({
    description: 'Whether the caller may switch the preview feature on or off.',
  }),
})

export type PublicPreview = Schema.Schema.Type<typeof PublicPreviewSchema>

export const OrganizationQuotaSchema = Schema.Struct({
  quotaCode: Schema.Literals([
    'services-per-organization',
    'postgres-services-per-organization',
    'replicas-per-warehouse',
    'api-keys-per-organization',
  ]).annotate({
    description: 'Stable identifier of the quota. Use it to request a single quota by code.',
    jsonSchemaExamples: ['services-per-organization'],
  }),
  name: Schema.String.annotate({
    description: 'Human-readable name of the quota.',
    jsonSchemaExamples: ['Services per organization'],
  }),
  description: Schema.String.annotate({
    description: 'Explanation of the resource the quota limits and how the limit is applied.',
  }),
  scope: Schema.Literals(['organization', 'warehouse']).annotate({
    description:
      'Granularity at which the limit is applied. For example, `replicas-per-warehouse` is an organization-wide setting that limits each warehouse individually.',
    jsonSchemaExamples: ['organization'],
  }),
  value: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'Limit currently applied to the organization, including any adjustments made for the organization. The value can change when the billing status of the organization changes.',
    jsonSchemaExamples: [20],
  }),
  usage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Current consumption of the quota. Omitted for quotas that do not report usage. Usage can exceed `value` when a limit was lowered after resources were created; existing resources are not affected.',
      jsonSchemaExamples: [3],
    }),
  ),
  adjustable: Schema.Boolean.annotate({
    description:
      'Whether the limit can be raised for the organization by contacting ClickHouse support.',
  }),
})

export type OrganizationQuota = Schema.Schema.Type<typeof OrganizationQuotaSchema>

export const ServiceProfileSchema = Schema.Struct({
  profile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Profile name to pass as `profile` when creating a service (e.g. 'v1-standard-byoc-4').",
    }),
  ),
  cpuCores: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Number of vCPUs per replica. For v2-default, ignore this value: a Gen 2 service's size is set by the minReplicaMemoryGb and maxReplicaMemoryGb you send when creating or scaling it, not by the profile.",
    }),
  ),
  memoryGi: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Memory per replica in GiB. A BYOC service pinned to this profile must send minReplicaMemoryGb and maxReplicaMemoryGb equal to this value. A BYOC service that scales vertically (no profile, minReplicaMemoryGb lower than maxReplicaMemoryGb) takes both bounds from the memoryGi values in this list. For v2-default, ignore this value: a Gen 2 service's size is set by the minReplicaMemoryGb and maxReplicaMemoryGb you send when creating or scaling it, not by the profile.",
    }),
  ),
})

export type ServiceProfile = Schema.Schema.Type<typeof ServiceProfileSchema>

export const ActiveBalanceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of the prepaid balance.',
    }),
  ),
  remainingPrepaidCredits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Remaining credits available on this balance, in ClickHouse Credits (CHCs).',
    }),
  ),
  totalAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total credits granted on this balance, in ClickHouse Credits (CHCs).',
    }),
  ),
  amountSpent: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Credits spent from this balance, in ClickHouse Credits (CHCs).',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the balance became active. ISO-8601, based on the UTC timezone.',
    }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the balance expires. ISO-8601, based on the UTC timezone.' }),
  ),
})

export type ActiveBalance = Schema.Schema.Type<typeof ActiveBalanceSchema>

export const ActiveBalancesSchema = Schema.Struct({
  totalRemainingPrepaidCredits: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total remaining credits across all active prepaid balances, in ClickHouse Credits (CHCs).',
    }),
  ),
  prepaidBalances: Schema.optionalKey(
    Schema.Array(ActiveBalanceSchema).annotate({
      description: 'List of active prepaid balances for the organization.',
    }),
  ),
})

export type ActiveBalances = Schema.Schema.Type<typeof ActiveBalancesSchema>

export const CreditBalanceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique ID of the balance.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['prepaid', 'trial']).annotate({ description: 'Type of the balance.' }),
  ),
  remainingCredits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Remaining credits available on this balance, in ClickHouse Credits (CHCs).',
    }),
  ),
  totalAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total credits granted on this balance, in ClickHouse Credits (CHCs).',
    }),
  ),
  amountSpent: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Credits spent from this balance, in ClickHouse Credits (CHCs).',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the balance became active. ISO-8601, based on the UTC timezone.',
    }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the balance expires. ISO-8601, based on the UTC timezone.' }),
  ),
})

export type CreditBalance = Schema.Schema.Type<typeof CreditBalanceSchema>

export const CreditBalancesSchema = Schema.Struct({
  totalRemainingCredits: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total remaining credits across all active balances, in ClickHouse Credits (CHCs).',
    }),
  ),
  balances: Schema.optionalKey(
    Schema.Array(CreditBalanceSchema).annotate({
      description:
        'List of active balances for the organization. Empty when the organization has none.',
    }),
  ),
})

export type CreditBalances = Schema.Schema.Type<typeof CreditBalancesSchema>

export const InferenceUsageCostMetricSchema = Schema.Struct({
  metric: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the metric: `input`, `output`, `cache_read`, `cache_write_5m`, `cache_write_30m` or `cache_write_1h`. New values can appear.',
      jsonSchemaExamples: ['cache_write_5m'],
    }),
  ),
  tokensMillions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Number of tokens used, in millions. For example, 1.5 means 1,500,000 tokens.',
    }),
  ),
  pricePerMillionTokensCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Average price per million tokens in ClickHouse Credits (CHCs): `totalCHC` divided by `tokensMillions`. It is an average because one model can have more than one price. Zero when no tokens were used.',
    }),
  ),
  totalCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cost of the tokens used in ClickHouse Credits (CHCs).',
    }),
  ),
})

export type InferenceUsageCostMetric = Schema.Schema.Type<typeof InferenceUsageCostMetricSchema>

export const InferenceUsageCostRecordSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Date of the usage. ISO-8601 date, based on the UTC timezone.',
      jsonSchemaExamples: ['2026-10-01'],
    }),
  ),
  provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Provider of the model.',
      jsonSchemaExamples: ['anthropic'],
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the model. This is the raw model ID; `modelName` has the display name.',
      jsonSchemaExamples: ['claude-opus-4-8'],
    }),
  ),
  modelName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display name of the model, as the usage page and the usage statement CSV show it.',
      jsonSchemaExamples: ['Claude Opus 4.8'],
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(InferenceUsageCostMetricSchema).annotate({
      description: 'Usage and cost for each metric that has usage. The costs add up to `totalCHC`.',
    }),
  ),
  totalCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total cost of usage in ClickHouse Credits (CHCs) for this model on this date.',
    }),
  ),
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, the record is immutable. Unlocked records are subject to change until locked.',
    }),
  ),
})

export type InferenceUsageCostRecord = Schema.Schema.Type<typeof InferenceUsageCostRecordSchema>

export const InferenceUsageCostSchema = Schema.Struct({
  grandTotalCHC: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Grand total cost of AI inference usage in ClickHouse Credits (CHCs).',
    }),
  ),
  costs: Schema.optionalKey(
    Schema.Array(InferenceUsageCostRecordSchema).annotate({
      description:
        'List of AI inference usage cost records, one per day, provider and model. Empty when the organization has no usage.',
    }),
  ),
})

export type InferenceUsageCost = Schema.Schema.Type<typeof InferenceUsageCostSchema>

export const ServiceClickhouseSettingValueSchema = Schema.Union([
  Schema.String,
  Schema.Number.check(Schema.isInt()),
]).annotate({
  description:
    'Setting value in its native JSON type. Use the settings schema endpoint for per-setting constraints.',
  jsonSchemaExamples: ['26.2'],
})

export type ServiceClickhouseSettingValue = Schema.Schema.Type<
  typeof ServiceClickhouseSettingValueSchema
>

export const ServiceClickhouseSettingsMapSchema = Schema.Record(
  Schema.String,
  ServiceClickhouseSettingValueSchema,
).annotate({
  description:
    'Nonempty object mapping configurable setting names to their values. Use DELETE to reset a setting.',
  jsonSchemaExamples: [{ compatibility: '26.2', max_query_size: 262144 }],
})

export type ServiceClickhouseSettingsMap = Schema.Schema.Type<
  typeof ServiceClickhouseSettingsMapSchema
>

export const ServiceClickhouseSettingSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the setting.',
      jsonSchemaExamples: ['compatibility'],
    }),
  ),
  value: Schema.optionalKey(ServiceClickhouseSettingValueSchema),
})

export type ServiceClickhouseSetting = Schema.Schema.Type<typeof ServiceClickhouseSettingSchema>

export const ServiceClickhouseSettingsListSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Array(ServiceClickhouseSettingSchema).annotate({
      description: 'List of ClickHouse settings with their current values.',
    }),
  ),
})

export type ServiceClickhouseSettingsList = Schema.Schema.Type<
  typeof ServiceClickhouseSettingsListSchema
>

export const ServiceClickhouseSettingWarningSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the setting the warning applies to.',
      jsonSchemaExamples: ['compatibility'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Warning message.',
      jsonSchemaExamples: [
        'Changing the compatibility version without comprehensive testing can cause query failures or instability.',
      ],
    }),
  ),
})

export type ServiceClickhouseSettingWarning = Schema.Schema.Type<
  typeof ServiceClickhouseSettingWarningSchema
>

export const ServiceClickhouseSettingsPatchResponseSchema = Schema.Struct({
  settings: Schema.optionalKey(ServiceClickhouseSettingsMapSchema),
  warnings: Schema.optionalKey(
    Schema.Array(ServiceClickhouseSettingWarningSchema).annotate({
      description: 'Warnings for settings that may have disruptive effects.',
    }),
  ),
})

export type ServiceClickhouseSettingsPatchResponse = Schema.Schema.Type<
  typeof ServiceClickhouseSettingsPatchResponseSchema
>

export const ServiceClickhouseSettingDeleteResponseSchema = Schema.Struct({
  warnings: Schema.optionalKey(
    Schema.Array(ServiceClickhouseSettingWarningSchema).annotate({
      description:
        'Warnings about how the reset takes effect, such as a ClickHouse server rollout restart. Omitted when the setting was not configured.',
    }),
  ),
})

export type ServiceClickhouseSettingDeleteResponse = Schema.Schema.Type<
  typeof ServiceClickhouseSettingDeleteResponseSchema
>

export const ServiceClickhouseSettingSchemaEntrySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the setting.',
      jsonSchemaExamples: ['compatibility'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Data type of the setting value.',
      jsonSchemaExamples: ['string'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the setting.',
      jsonSchemaExamples: ['ClickHouse version compatibility setting.'],
    }),
  ),
  enum: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of allowed values, if the setting is an enum.',
      jsonSchemaExamples: [[0, 1]],
    }),
  ),
  warning: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Warning message about potential disruptive effects of changing or resetting this setting.',
      jsonSchemaExamples: [
        'Changing this setting without comprehensive testing can cause instability.',
      ],
    }),
  ),
  deprecationNotice: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecation notice, if applicable.',
      jsonSchemaExamples: ['This setting may become obsolete with Cloud v2 stateless workers.'],
    }),
  ),
  example: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Example value for the setting.',
      jsonSchemaExamples: ['24.8'],
    }),
  ),
})

export type ServiceClickhouseSettingSchemaEntry = Schema.Schema.Type<
  typeof ServiceClickhouseSettingSchemaEntrySchema
>

export const ServiceClickhouseSettingsSchemaSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Array(ServiceClickhouseSettingSchemaEntrySchema).annotate({
      description:
        'List of all configurable ClickHouse settings with their types, descriptions, and constraints.',
    }),
  ),
})

export type ServiceClickhouseSettingsSchema = Schema.Schema.Type<
  typeof ServiceClickhouseSettingsSchemaSchema
>

export const PostgresIpAccessListEntrySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Rule ID returned by the service. Include it when editing an existing rule; omit it when creating a rule.',
    }),
  ),
  source: Schema.String.annotate({
    description: 'IPv4 address or CIDR allowed to connect. Returned as a canonical CIDR.',
    jsonSchemaExamples: ['203.0.113.0/24'],
  }),
  portRange: Schema.String.annotate({
    description:
      'Port or inclusive range, from 1 to 65535. Use "5432" for Postgres, "6432" for PgBouncer, or a range such as "5432..6432".',
    jsonSchemaExamples: ['5432'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional description of the access list entry.' }),
  ),
})

export type PostgresIpAccessListEntry = Schema.Schema.Type<typeof PostgresIpAccessListEntrySchema>

export const PostgresIpAccessListRuleReferenceSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Rule ID returned by the service.' }),
})

export type PostgresIpAccessListRuleReference = Schema.Schema.Type<
  typeof PostgresIpAccessListRuleReferenceSchema
>

export const PostgresIpAccessListPatchSchema = Schema.Struct({
  add: Schema.optionalKey(
    Schema.Array(PostgresIpAccessListEntrySchema).annotate({
      description:
        'Rules to create or edit after removals. Omit id to create a TCP rule, or include the returned id to edit an existing rule. Updates can partially succeed; read the current list before retrying.',
    }),
  ),
  remove: Schema.optionalKey(
    Schema.Array(PostgresIpAccessListRuleReferenceSchema).annotate({
      description: 'Rules to remove by their returned IDs before creating or editing rules.',
    }),
  ),
})

export type PostgresIpAccessListPatch = Schema.Schema.Type<typeof PostgresIpAccessListPatchSchema>

export const PgConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    max_connections: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ]).annotate({
        description: 'Sets the maximum number of concurrent connections to the database server.',
        jsonSchemaExamples: [500],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_connections/' },
      }),
    ),
    default_transaction_isolation: Schema.optionalKey(
      Schema.Literals(['read committed', 'repeatable read', 'serializable']).annotate({
        description: 'Sets the default transaction isolation level for new transactions.',
        jsonSchemaExamples: ['read committed'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/default_transaction_isolation/',
        },
      }),
    ),
    ssl_min_protocol_version: Schema.optionalKey(
      Schema.Literals(['TLSv1', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).annotate({
        description: 'Sets the minimum SSL/TLS protocol version allowed for client connections.',
        jsonSchemaExamples: ['TLSv1.3'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/ssl_min_protocol_version/',
        },
      }),
    ),
    default_toast_compression: Schema.optionalKey(
      Schema.Literals(['pglz', 'lz4']).annotate({
        description:
          'Sets the default compression method for compressible values stored out of line (TOAST).',
        jsonSchemaExamples: ['lz4'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/default_toast_compression/',
        },
      }),
    ),
    maintenance_work_mem: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(64)),
      ]).annotate({
        description: 'Sets the maximum memory to be used for maintenance operations.',
        jsonSchemaExamples: ['64MB'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/maintenance_work_mem/',
        },
      }),
    ),
    work_mem: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(64)),
      ]).annotate({
        description:
          'Sets the amount of memory Postgres will use for internal operations like sorting and hashing as part of executing a query.',
        jsonSchemaExamples: ['4MB'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/work_mem/' },
      }),
    ),
    effective_cache_size: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(8)),
      ]).annotate({
        description: "Sets the planner's assumption about the total size of data caches.",
        jsonSchemaExamples: ['4GB'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/effective_cache_size/',
        },
      }),
    ),
    random_page_cost: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))]).annotate(
        {
          description:
            "Sets the planner's estimate of the cost of a non-sequentially-fetched disk page. Lower values (1.1-1.5) are better for SSDs.",
          jsonSchemaExamples: [1.1],
          jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/random_page_cost/' },
        },
      ),
    ),
    effective_io_concurrency: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Number of concurrent disk I/O operations the planner expects. Higher values (100-200) benefit SSDs.',
        jsonSchemaExamples: [200],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/effective_io_concurrency/',
        },
      }),
    ),
    max_worker_processes: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Maximum number of background processes the system can support. Includes parallel query workers, logical replication, and more.',
        jsonSchemaExamples: [8],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_worker_processes/',
        },
      }),
    ),
    max_parallel_workers: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Maximum number of workers that can be used for parallel operations. Cannot exceed max_worker_processes.',
        jsonSchemaExamples: [4],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_parallel_workers/',
        },
      }),
    ),
    max_parallel_workers_per_gather: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Maximum number of parallel workers per executor node for parallel queries. Use 0 to disable parallel queries.',
        jsonSchemaExamples: [2],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_parallel_workers_per_gather/',
        },
      }),
    ),
    max_parallel_maintenance_workers: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Maximum number of parallel workers for maintenance operations like CREATE INDEX and VACUUM.',
        jsonSchemaExamples: [2],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_parallel_maintenance_workers/',
        },
      }),
    ),
    shared_memory_percent: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(25),
          Schema.isLessThanOrEqualTo(75),
        ),
      ]).annotate({
        description:
          'Percent of VM memory reserved for the shared_memory, from 25% to 75%. shared_buffers sized to fit in it. Limited to 50% on VMs with memory less or equal 16GB',
        jsonSchemaExamples: [25],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/shared_buffers/' },
      }),
    ),
    temp_buffers: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(800)),
      ]).annotate({
        description: 'Sets the maximum memory each session uses for temporary table buffers.',
        jsonSchemaExamples: ['8MB'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/temp_buffers/' },
      }),
    ),
    hash_mem_multiplier: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(1000),
        ),
      ]).annotate({
        description: 'Multiple of work_mem that hash-based operations may use.',
        jsonSchemaExamples: [2],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/hash_mem_multiplier/',
        },
      }),
    ),
    enable_parallel_hash: Schema.optionalKey(
      Schema.Literals(['on', 'off']).annotate({
        description: "Enables the planner's use of parallel hash plans.",
        jsonSchemaExamples: ['on'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/enable_parallel_hash/',
        },
      }),
    ),
    maintenance_io_concurrency: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1000),
        ),
      ]).annotate({
        description:
          'Number of concurrent disk I/O operations used for maintenance work such as vacuum.',
        jsonSchemaExamples: [10],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/maintenance_io_concurrency/',
        },
      }),
    ),
    io_method: Schema.optionalKey(
      Schema.Literals(['sync', 'worker', 'io_uring']).annotate({
        description: 'Selects the method used to perform asynchronous I/O. Postgres 18 and later.',
        jsonSchemaExamples: ['worker'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_method/' },
      }),
    ),
    io_workers: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(32),
        ),
      ]).annotate({
        description:
          'Number of I/O worker processes used when io_method is worker. Postgres 18 only.',
        jsonSchemaExamples: [3],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_workers/' },
      }),
    ),
    io_min_workers: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(32),
        ),
      ]).annotate({
        description:
          'Minimum number of I/O worker processes kept running when io_method is worker. Postgres 19 and later.',
        jsonSchemaExamples: [2],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_min_workers/' },
      }),
    ),
    io_max_workers: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(32),
        ),
      ]).annotate({
        description:
          'Maximum number of I/O worker processes started when io_method is worker. Postgres 19 and later.',
        jsonSchemaExamples: [8],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_max_workers/' },
      }),
    ),
    bgwriter_delay: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(10),
          Schema.isLessThanOrEqualTo(10000),
        ),
      ]).annotate({
        description: 'Sleep time between background writer activity rounds.',
        jsonSchemaExamples: ['200ms'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_delay/' },
      }),
    ),
    bgwriter_flush_after: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(2048),
        ),
      ]).annotate({
        description:
          'Amount of data written by the background writer after which the OS is asked to flush it to disk.',
        jsonSchemaExamples: ['512kB'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/bgwriter_flush_after/',
        },
      }),
    ),
    bgwriter_lru_maxpages: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1073741823),
        ),
      ]).annotate({
        description: 'Maximum number of buffers the background writer writes per round.',
        jsonSchemaExamples: [100],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/bgwriter_lru_maxpages/',
        },
      }),
    ),
    bgwriter_lru_multiplier: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(10),
        ),
      ]).annotate({
        description:
          'Multiple of the average recent buffer demand that the background writer cleans per round.',
        jsonSchemaExamples: [2],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/bgwriter_lru_multiplier/',
        },
      }),
    ),
    statement_timeout: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Abort any statement that runs longer than the specified time. Use 0 to disable.',
        jsonSchemaExamples: ['60s'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/statement_timeout/' },
      }),
    ),
    lock_timeout: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Abort any statement that waits longer than the specified time while attempting to acquire a lock. Use 0 to disable.',
        jsonSchemaExamples: ['10s'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/lock_timeout/' },
      }),
    ),
    idle_session_timeout: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Terminate any session that has been idle for longer than the specified time. Use 0 to disable.',
        jsonSchemaExamples: ['2m'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/idle_session_timeout/',
        },
      }),
    ),
    idle_in_transaction_session_timeout: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Terminate any session that has been idle within an open transaction for longer than the specified time. Use 0 to disable.',
        jsonSchemaExamples: ['2h'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/idle_in_transaction_session_timeout/',
        },
      }),
    ),
    transaction_timeout: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Terminate any statement that takes more than the specified time, even while active. Use 0 to disable.',
        jsonSchemaExamples: ['120s'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/transaction_timeout/',
        },
      }),
    ),
    wal_sender_timeout: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Terminate replication connections that are inactive for longer than this time. Use 0 to disable.',
        jsonSchemaExamples: ['120m'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_sender_timeout/' },
      }),
    ),
    wal_keep_size: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Minimum size of past WAL files kept in pg_wal for standby servers. Use 0 to disable.',
        jsonSchemaExamples: ['1GB'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_keep_size/' },
      }),
    ),
    min_wal_size: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(32768)),
      ]).annotate({
        description:
          'Minimum size to shrink the WAL to. WAL files are recycled rather than removed when below this size.',
        jsonSchemaExamples: ['80MB'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/min_wal_size/' },
      }),
    ),
    max_wal_size: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(32768)),
      ]).annotate({
        description:
          'Maximum size WAL can grow between checkpoints. Larger values improve write performance but increase crash recovery time.',
        jsonSchemaExamples: ['5GB'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_wal_size/' },
      }),
    ),
    checkpoint_timeout: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(30),
          Schema.isLessThanOrEqualTo(3600),
        ),
      ]).annotate({
        description: 'Sets the maximum time between automatic WAL checkpoints.',
        jsonSchemaExamples: ['5min'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/checkpoint_timeout/' },
      }),
    ),
    max_slot_wal_keep_size: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Specifies the maximum size of WAL files that replication slots are allowed to retain. Use -1 for unlimited.',
        jsonSchemaExamples: ['-1'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_slot_wal_keep_size/',
        },
      }),
    ),
    wal_compression: Schema.optionalKey(
      Schema.Literals(['off', 'on', 'lz4', 'zstd']).annotate({
        description:
          'Compress full-page writes in WAL. Reduces I/O at the cost of CPU. Options vary by PostgreSQL version.',
        jsonSchemaExamples: ['lz4'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_compression/' },
      }),
    ),
    wal_buffers: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(32),
          Schema.isLessThanOrEqualTo(262144),
        ),
      ]).annotate({
        description:
          'Sets the number of disk-page buffers in shared memory for WAL. A number without a unit is in 8 kB pages.',
        jsonSchemaExamples: ['16MB'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_buffers/' },
      }),
    ),
    max_replication_slots: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(10),
          Schema.isLessThanOrEqualTo(262143),
        ),
      ]).annotate({
        description:
          'Maximum number of replication slots. Standbys and logical replication each use slots.',
        jsonSchemaExamples: [10],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_replication_slots/',
        },
      }),
    ),
    max_wal_senders: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(10),
          Schema.isLessThanOrEqualTo(262143),
        ),
      ]).annotate({
        description: 'Maximum number of simultaneously running WAL sender processes.',
        jsonSchemaExamples: [10],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_wal_senders/' },
      }),
    ),
    max_logical_replication_workers: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(262143),
        ),
      ]).annotate({
        description:
          'Maximum number of logical replication workers for subscriptions on this server.',
        jsonSchemaExamples: [4],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_logical_replication_workers/',
        },
      }),
    ),
    max_repack_replication_slots: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(262143),
        ),
      ]).annotate({
        description:
          'Replication slots reserved for REPACK CONCURRENTLY, separate from max_replication_slots. Postgres 19 and later.',
        jsonSchemaExamples: [5],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_repack_replication_slots/',
        },
      }),
    ),
    max_sync_workers_per_subscription: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(262143),
        ),
      ]).annotate({
        description: 'Maximum number of table synchronization workers per subscription.',
        jsonSchemaExamples: [2],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_sync_workers_per_subscription/',
        },
      }),
    ),
    logical_decoding_work_mem: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(64)),
      ]).annotate({
        description: 'Maximum memory used for logical decoding before changes spill to disk.',
        jsonSchemaExamples: ['64MB'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/logical_decoding_work_mem/',
        },
      }),
    ),
    autovacuum_max_workers: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ]).annotate({
        description:
          'Maximum number of autovacuum worker processes that can run at the same time. Workers share a single cost-limit budget, so raising this alone may not speed up vacuuming.',
        jsonSchemaExamples: [8],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_max_workers/',
        },
      }),
    ),
    autovacuum_max_parallel_workers: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1024),
        ),
      ]).annotate({
        description:
          'Maximum number of parallel workers a single autovacuum worker can use. 0 (the default) turns parallel autovacuum off. Postgres 19 and later.',
        jsonSchemaExamples: [2],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_max_parallel_workers/',
        },
      }),
    ),
    autovacuum_naptime: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ]).annotate({
        description:
          'Minimum delay between autovacuum runs. Lower values make autovacuum check for work more frequently.',
        jsonSchemaExamples: ['5s'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_naptime/' },
      }),
    ),
    autovacuum_work_mem: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1024)),
      ]).annotate({
        description:
          'Maximum memory each autovacuum worker uses to track dead tuples. Higher values reduce repeated index-vacuum passes on large tables. Use -1 to fall back to maintenance_work_mem.',
        jsonSchemaExamples: ['64000kB'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_work_mem/',
        },
      }),
    ),
    autovacuum_vacuum_scale_factor: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))]).annotate(
        {
          description:
            "Fraction of a table's rows that must change before autovacuum runs. Lower values vacuum large tables more frequently.",
          jsonSchemaExamples: [0.2],
          jsonSchemaExternalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_scale_factor/',
          },
        },
      ),
    ),
    autovacuum_analyze_scale_factor: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))]).annotate(
        {
          description:
            "Fraction of a table's rows that must change before autovacuum runs ANALYZE to refresh planner statistics.",
          jsonSchemaExamples: [0.1],
          jsonSchemaExternalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_analyze_scale_factor/',
          },
        },
      ),
    ),
    autovacuum_vacuum_insert_scale_factor: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))]).annotate(
        {
          description:
            "Fraction of a table's rows that must be inserted before autovacuum runs. Helps vacuum insert-heavy, rarely-updated tables.",
          jsonSchemaExamples: [0.2],
          jsonSchemaExternalDocs: {
            url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_insert_scale_factor/',
          },
        },
      ),
    ),
    autovacuum_vacuum_threshold: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ]).annotate({
        description: 'Minimum number of tuple updates or deletes prior to vacuum.',
        jsonSchemaExamples: [50],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_threshold/',
        },
      }),
    ),
    autovacuum_analyze_threshold: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ]).annotate({
        description: 'Minimum number of tuple inserts, updates, or deletes prior to analyze.',
        jsonSchemaExamples: [50],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_analyze_threshold/',
        },
      }),
    ),
    autovacuum_vacuum_insert_threshold: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ]).annotate({
        description:
          'Minimum number of tuple inserts prior to vacuum, or -1 to disable insert vacuums.',
        jsonSchemaExamples: [1000],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_insert_threshold/',
        },
      }),
    ),
    autovacuum_freeze_max_age: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(100000),
          Schema.isLessThanOrEqualTo(2000000000),
        ),
      ]).annotate({
        description: 'Age at which to autovacuum a table to prevent transaction ID wraparound.',
        jsonSchemaExamples: [200000000],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_freeze_max_age/',
        },
      }),
    ),
    autovacuum_vacuum_cost_limit: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ]).annotate({
        description:
          'Cost-accounting limit shared across all autovacuum workers before they pause. Use -1 to inherit vacuum_cost_limit.',
        jsonSchemaExamples: ['-1'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_cost_limit/',
        },
      }),
    ),
    autovacuum_vacuum_cost_delay: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ]).annotate({
        description:
          'Time autovacuum sleeps when the cost limit is reached. Lower values speed up vacuuming at the cost of more I/O.',
        jsonSchemaExamples: ['2ms'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_cost_delay/',
        },
      }),
    ),
    vacuum_cost_delay: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(100),
        ),
      ]).annotate({
        description:
          'Time in milliseconds a manual VACUUM sleeps when its cost limit is exceeded. 0 disables cost-based delay.',
        jsonSchemaExamples: ['0'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/vacuum_cost_delay/' },
      }),
    ),
    log_min_duration_statement: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ]).annotate({
        description:
          'Logs statements that run at least this many milliseconds. 0 logs all statements; -1 disables.',
        jsonSchemaExamples: [1000],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/log_min_duration_statement/',
        },
      }),
    ),
    log_temp_files: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ]).annotate({
        description:
          'Logs temporary files of at least this size in kilobytes. 0 logs all temporary files; -1 disables.',
        jsonSchemaExamples: ['-1'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_temp_files/' },
      }),
    ),
    log_lock_waits: Schema.optionalKey(
      Schema.Literals(['on', 'off']).annotate({
        description:
          'Logs a message when a session waits longer than deadlock_timeout to acquire a lock.',
        jsonSchemaExamples: ['off'],
        jsonSchemaExternalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_lock_waits/' },
      }),
    ),
    log_parameter_max_length: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-1),
          Schema.isLessThanOrEqualTo(1073741823),
        ),
      ]).annotate({
        description:
          'Maximum bytes of each bind parameter value logged with statements. 0 disables; -1 logs values in full.',
        jsonSchemaExamples: ['-1'],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/log_parameter_max_length/',
        },
      }),
    ),
    track_activity_query_size: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(100),
          Schema.isLessThanOrEqualTo(1048576),
        ),
      ]).annotate({
        description:
          'Bytes reserved to store the text of the currently running command of each session, shown in pg_stat_activity.',
        jsonSchemaExamples: [4096],
        jsonSchemaExternalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/track_activity_query_size/',
        },
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'max_connections',
          'default_transaction_isolation',
          'ssl_min_protocol_version',
          'default_toast_compression',
          'maintenance_work_mem',
          'work_mem',
          'effective_cache_size',
          'random_page_cost',
          'effective_io_concurrency',
          'max_worker_processes',
          'max_parallel_workers',
          'max_parallel_workers_per_gather',
          'max_parallel_maintenance_workers',
          'shared_memory_percent',
          'temp_buffers',
          'hash_mem_multiplier',
          'enable_parallel_hash',
          'maintenance_io_concurrency',
          'io_method',
          'io_workers',
          'io_min_workers',
          'io_max_workers',
          'bgwriter_delay',
          'bgwriter_flush_after',
          'bgwriter_lru_maxpages',
          'bgwriter_lru_multiplier',
          'statement_timeout',
          'lock_timeout',
          'idle_session_timeout',
          'idle_in_transaction_session_timeout',
          'transaction_timeout',
          'wal_sender_timeout',
          'wal_keep_size',
          'min_wal_size',
          'max_wal_size',
          'checkpoint_timeout',
          'max_slot_wal_keep_size',
          'wal_compression',
          'wal_buffers',
          'max_replication_slots',
          'max_wal_senders',
          'max_logical_replication_workers',
          'max_repack_replication_slots',
          'max_sync_workers_per_subscription',
          'logical_decoding_work_mem',
          'autovacuum_max_workers',
          'autovacuum_max_parallel_workers',
          'autovacuum_naptime',
          'autovacuum_work_mem',
          'autovacuum_vacuum_scale_factor',
          'autovacuum_analyze_scale_factor',
          'autovacuum_vacuum_insert_scale_factor',
          'autovacuum_vacuum_threshold',
          'autovacuum_analyze_threshold',
          'autovacuum_vacuum_insert_threshold',
          'autovacuum_freeze_max_age',
          'autovacuum_vacuum_cost_limit',
          'autovacuum_vacuum_cost_delay',
          'vacuum_cost_delay',
          'log_min_duration_statement',
          'log_temp_files',
          'log_lock_waits',
          'log_parameter_max_length',
          'track_activity_query_size',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Postgres [runtime configuration](https://www.postgresql.org/docs/current/runtime-config.html) configuration.',
    jsonSchemaExamples: [{ max_connections: 100 }],
  })

export type PgConfig = Schema.Schema.Type<typeof PgConfigSchema>

export const PgBouncerConfigSchema = Schema.Record(
  Schema.String,
  Schema.String.annotate({ description: 'Any PgBouncer configuration parameter.' }),
).annotate({
  description:
    'PgBouncer [runtime configuration](https://www.pgbouncer.org/config.html) configuration.',
  jsonSchemaExamples: [{ default_pool_size: '16' }],
})

export type PgBouncerConfig = Schema.Schema.Type<typeof PgBouncerConfigSchema>

export const PgStorageSizeSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The storage size, in GiB, which must be supported by the specified `size`.',
})

export type PgStorageSize = Schema.Schema.Type<typeof PgStorageSizeSchema>

export const PgSizeSchema = Schema.Literals([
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
]).annotate({ description: 'The VM size for a Postgres service.' })

export type PgSize = Schema.Schema.Type<typeof PgSizeSchema>

export const PgHaTypeSchema = Schema.Literals(['none', 'async', 'sync']).annotate({
  description:
    'Type of high availability: “none” for no replication, “async” for asynchronous replication to a single standby, and “sync” for synchronous replication to the number of standbys in `standbyCount` (two by default).',
})

export type PgHaType = Schema.Schema.Type<typeof PgHaTypeSchema>

export const PgStandbyCountSchema = Schema.Literals([0, 1, 2]).annotate({
  description:
    'Number of hot standby instances. Accepted values and defaults depend on `haType`:\n- “none”: 0 (default)\n- “async”: 1 (default)\n- “sync”: 1, or 2 (default)\n\nWhen `haType` is updated without `standbyCount`, the default for the new `haType` applies.',
})

export type PgStandbyCount = Schema.Schema.Type<typeof PgStandbyCountSchema>

export const PgProviderSchema = Schema.Literals(['aws', 'gcp']).annotate({
  description: 'The cloud provider for a Postgres service.',
})

export type PgProvider = Schema.Schema.Type<typeof PgProviderSchema>

export const PgRegionSchema = Schema.String.annotate({
  description: 'The cloud region for a Postgres service.',
})

export type PgRegion = Schema.Schema.Type<typeof PgRegionSchema>

export const PgVersionSchema = Schema.Literals(['19', '18', '17'])

export type PgVersion = Schema.Schema.Type<typeof PgVersionSchema>

export const PgTagsSchema = Schema.Array(ResourceTagsV1Schema)
  .check(Schema.isMaxLength(50))
  .annotate({
    description:
      'Tags associated with the Postgres service. Tag keys starting with “chc_” are reserved for internal use.',
  })

export type PgTags = Schema.Schema.Type<typeof PgTagsSchema>

export const PgDeletionProtectionPropertySchema = Schema.Boolean.annotate({
  description:
    'When true, the service cannot be deleted until deletion protection is turned off. Only available for organizations with deletion protection enabled.',
})

export type PgDeletionProtectionProperty = Schema.Schema.Type<
  typeof PgDeletionProtectionPropertySchema
>

export const PgNamePropertySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
).annotate({
  description:
    'Name of the Postgres service. Alphanumerical string with whitespaces up to 50 characters.',
})

export type PgNameProperty = Schema.Schema.Type<typeof PgNamePropertySchema>

export const PgIdPropertySchema = Schema.String.check(Schema.isUUID()).annotate({
  jsonSchemaExamples: ['f71df78e-ddad-82d0-8dfa-abbec741b82e'],
})

export type PgIdProperty = Schema.Schema.Type<typeof PgIdPropertySchema>

export const PgStatePropertySchema = Schema.Literals([
  'creating',
  'restarting',
  'running',
  'replaying_wal',
  'restoring_backup',
  'finalizing_restore',
  'unavailable',
  'stopped',
  'deleting',
]).annotate({ description: 'Current state of the service' })

export type PgStateProperty = Schema.Schema.Type<typeof PgStatePropertySchema>

export const PgIsPrimaryPropertySchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'True if this service is the primary service in the data warehouse' })

export type PgIsPrimaryProperty = Schema.Schema.Type<typeof PgIsPrimaryPropertySchema>

export const PgCreatedAtPropertySchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2026-03-26T20:51:16.384Z'] })

export type PgCreatedAtProperty = Schema.Schema.Type<typeof PgCreatedAtPropertySchema>

export const BasePostgresServiceSchema = Schema.Struct({
  name: Schema.optionalKey(PgNamePropertySchema),
  provider: Schema.optionalKey(PgProviderSchema),
  region: Schema.optionalKey(PgRegionSchema),
  postgresVersion: Schema.optionalKey(PgVersionSchema),
  size: Schema.optionalKey(PgSizeSchema),
  haType: Schema.optionalKey(PgHaTypeSchema),
  standbyCount: Schema.optionalKey(PgStandbyCountSchema),
  tags: Schema.optionalKey(PgTagsSchema),
})

export type BasePostgresService = Schema.Schema.Type<typeof BasePostgresServiceSchema>

export const PostgresServiceSchema = Schema.Struct({
  name: Schema.optionalKey(PgNamePropertySchema),
  provider: Schema.optionalKey(PgProviderSchema),
  region: Schema.optionalKey(PgRegionSchema),
  postgresVersion: Schema.optionalKey(PgVersionSchema),
  size: Schema.optionalKey(PgSizeSchema),
  haType: Schema.optionalKey(PgHaTypeSchema),
  standbyCount: Schema.optionalKey(PgStandbyCountSchema),
  tags: Schema.optionalKey(PgTagsSchema),
  ipAccessList: Schema.optionalKey(
    Schema.Array(PostgresIpAccessListEntrySchema).annotate({
      description:
        'IPv4 access rules shown in the console. IPv6 rules are not included. Returned when reading or configuring access; omitted from other service updates.',
    }),
  ),
  id: Schema.optionalKey(PgIdPropertySchema),
  storageSize: Schema.optionalKey(PgStorageSizeSchema),
  state: Schema.optionalKey(PgStatePropertySchema),
  createdAt: Schema.optionalKey(PgCreatedAtPropertySchema),
  isPrimary: Schema.optionalKey(PgIsPrimaryPropertySchema),
  connectionString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Connection string to the Postgres service. Embeds the service password, so it is only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username for the Postgres service' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Password for the Postgres service. Only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.',
    }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hostname for the Postgres service' }),
  ),
  deletionProtection: Schema.optionalKey(PgDeletionProtectionPropertySchema),
  earliestRestoreTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Earliest point in time the service can be restored to with the restore endpoint. ISO-8601. Only present for a primary service once its first backup has completed.',
    }),
  ),
})

export type PostgresService = Schema.Schema.Type<typeof PostgresServiceSchema>

export const PostgresServicePostRequestSchema = Schema.Struct({
  name: PgNamePropertySchema,
  provider: PgProviderSchema,
  region: PgRegionSchema,
  postgresVersion: Schema.optionalKey(PgVersionSchema),
  size: PgSizeSchema,
  haType: Schema.optionalKey(PgHaTypeSchema),
  standbyCount: Schema.optionalKey(PgStandbyCountSchema),
  tags: Schema.optionalKey(PgTagsSchema),
  ipAccessList: Schema.optionalKey(
    Schema.Array(PostgresIpAccessListEntrySchema).annotate({
      description:
        'IPv4 TCP access rules to apply when creating the service. Omit to allow all IPv4 and IPv6 addresses on Postgres (5432) and PgBouncer (6432). Provide an empty list to block public access. When provided, only these rules are allowed; include separate rules for each required port.',
    }),
  ),
  pgConfig: Schema.optionalKey(PgConfigSchema),
  pgBouncerConfig: Schema.optionalKey(PgBouncerConfigSchema),
})

export type PostgresServicePostRequest = Schema.Schema.Type<typeof PostgresServicePostRequestSchema>

export const PostgresServicePatchRequestSchema = Schema.Struct({
  ipAccessList: Schema.optionalKey(PostgresIpAccessListPatchSchema),
  name: Schema.optionalKey(PgNamePropertySchema),
  size: Schema.optionalKey(PgSizeSchema),
  haType: Schema.optionalKey(PgHaTypeSchema),
  standbyCount: Schema.optionalKey(PgStandbyCountSchema),
  tags: Schema.optionalKey(PgTagsSchema),
  deletionProtection: Schema.optionalKey(PgDeletionProtectionPropertySchema),
})

export type PostgresServicePatchRequest = Schema.Schema.Type<
  typeof PostgresServicePatchRequestSchema
>

export const PgPitrRestoreTargetPropertySchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The point in time at which to recover, as either date/time, named restore point, or a specific transaction ID.',
  jsonSchemaExamples: ['2026-03-31T18:17:37Z'],
})

export type PgPitrRestoreTargetProperty = Schema.Schema.Type<
  typeof PgPitrRestoreTargetPropertySchema
>

export const PgPasswordSchema = Schema.Unknown.check(
  Schema.makeFilter((input) => typeof input !== 'string' || /[a-z]/.test(input)),
)
  .check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Unknown.check(
          Schema.makeFilter((input) => typeof input !== 'string' || /[A-Z]/.test(input)),
        ),
      )(input),
    ),
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Unknown.check(
          Schema.makeFilter((input) => typeof input !== 'string' || /[0-9]/.test(input)),
        ),
      )(input),
    ),
  )
  .annotate({
    description:
      'Optional password. If not provided a new password is generated and provided in the response. Must contain:\n\n* At least one lowercase letter\n* At least one uppercase letter\n* At least one digit\n',
  })

export type PgPassword = Schema.Schema.Type<typeof PgPasswordSchema>

export const PostgresServiceRestoreRequestSchema = Schema.Struct({
  name: PgNamePropertySchema,
  restoreTarget: PgPitrRestoreTargetPropertySchema,
  pgConfig: Schema.optionalKey(PgConfigSchema),
  pgBouncerConfig: Schema.optionalKey(PgBouncerConfigSchema),
  tags: Schema.optionalKey(PgTagsSchema),
})

export type PostgresServiceRestoreRequest = Schema.Schema.Type<
  typeof PostgresServiceRestoreRequestSchema
>

export const PostgresServiceSetPasswordSchema = Schema.Struct({
  password: Schema.optionalKey(PgPasswordSchema),
})

export type PostgresServiceSetPassword = Schema.Schema.Type<typeof PostgresServiceSetPasswordSchema>

export const PostgresServicePasswordResourceSchema = Schema.Struct({
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "New Postgres superuser password. Provided only if there was no 'password' in the request.",
    }),
  ),
})

export type PostgresServicePasswordResource = Schema.Schema.Type<
  typeof PostgresServicePasswordResourceSchema
>

export const PostgresServiceListItemSchema = Schema.Struct({
  name: Schema.optionalKey(PgNamePropertySchema),
  provider: Schema.optionalKey(PgProviderSchema),
  region: Schema.optionalKey(PgRegionSchema),
  postgresVersion: Schema.optionalKey(PgVersionSchema),
  size: Schema.optionalKey(PgSizeSchema),
  haType: Schema.optionalKey(PgHaTypeSchema),
  standbyCount: Schema.optionalKey(PgStandbyCountSchema),
  tags: Schema.optionalKey(PgTagsSchema),
  id: Schema.optionalKey(PgIdPropertySchema),
  state: Schema.optionalKey(PgStatePropertySchema),
  createdAt: Schema.optionalKey(PgCreatedAtPropertySchema),
  isPrimary: Schema.optionalKey(PgIsPrimaryPropertySchema),
  deletionProtection: Schema.optionalKey(PgDeletionProtectionPropertySchema),
})

export type PostgresServiceListItem = Schema.Schema.Type<typeof PostgresServiceListItemSchema>

export const PostgresServiceSetStateSchema = Schema.Struct({
  command: Schema.optionalKey(
    Schema.Literals(['restart', 'promote', 'switchover']).annotate({
      description: 'Postgres status, which initiates a process.',
    }),
  ),
})

export type PostgresServiceSetState = Schema.Schema.Type<typeof PostgresServiceSetStateSchema>

export const PostgresServiceReadReplicaRequestSchema = Schema.Struct({
  name: PgNamePropertySchema,
  pgConfig: Schema.optionalKey(PgConfigSchema),
  pgBouncerConfig: Schema.optionalKey(PgBouncerConfigSchema),
  tags: Schema.optionalKey(PgTagsSchema),
})

export type PostgresServiceReadReplicaRequest = Schema.Schema.Type<
  typeof PostgresServiceReadReplicaRequestSchema
>

export const PostgresInstanceConfigSchema = Schema.Struct({
  pgConfig: PgConfigSchema,
  pgBouncerConfig: PgBouncerConfigSchema,
})

export type PostgresInstanceConfig = Schema.Schema.Type<typeof PostgresInstanceConfigSchema>

export const PostgresInstanceUpdateConfigResponseSchema = Schema.Struct({
  pgConfig: PgConfigSchema,
  pgBouncerConfig: PgBouncerConfigSchema,
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Informational message about the configuration update, such as restart requirements.',
    }),
  ),
})

export type PostgresInstanceUpdateConfigResponse = Schema.Schema.Type<
  typeof PostgresInstanceUpdateConfigResponseSchema
>

export const PostgresPrivateEndpointVpcEndpointSchema = Schema.Struct({
  vpcEndpointId: Schema.String.check(Schema.isPattern(/^vpce-[0-9a-f]{17}$/)).annotate({
    description: 'ID of the AWS VPC endpoint that is allowed to connect.',
    jsonSchemaExamples: ['vpce-0123456789abcdef0'],
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Optional description of the VPC endpoint.',
      jsonSchemaExamples: ['Production VPC'],
    }),
  ),
})

export type PostgresPrivateEndpointVpcEndpoint = Schema.Schema.Type<
  typeof PostgresPrivateEndpointVpcEndpointSchema
>

export const PostgresPrivateEndpointPortSchema = Schema.Struct({
  port: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Port exposed by the endpoint service.',
    jsonSchemaExamples: [5432],
  }),
  targetPort: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Port on the Postgres service it forwards to.',
    jsonSchemaExamples: [5432],
  }),
})

export type PostgresPrivateEndpointPort = Schema.Schema.Type<
  typeof PostgresPrivateEndpointPortSchema
>

export const PostgresPrivateEndpointSchema = Schema.Struct({
  state: Schema.String.annotate({
    description:
      "State of the private endpoint service: one of 'creating', 'available', 'deleting'. More states may be added. It is `creating` for about 5 to 10 minutes after creation, then `available`.",
    jsonSchemaExamples: ['available'],
  }),
  endpointServiceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the AWS endpoint service. Use it as the service name when creating a VPC endpoint. Omitted until the service is created.',
      jsonSchemaExamples: ['com.amazonaws.vpce.us-east-1.vpce-svc-0123456789abcdef0'],
    }),
  ),
  endpointServiceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the AWS endpoint service. Omitted until the service is created.',
      jsonSchemaExamples: ['vpce-svc-0123456789abcdef0'],
    }),
  ),
  privateHostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Hostname that resolves to the Postgres service from an approved VPC endpoint. Omitted until the service is available.',
    }),
  ),
  privateDnsName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Private DNS name of the endpoint service. Omitted until it is assigned.',
    }),
  ),
  privateDnsVerificationState: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Verification state of the private DNS name. Omitted until it is assigned.',
    }),
  ),
  ipAddressType: Schema.String.annotate({
    description: 'IP address type of the endpoint service.',
    jsonSchemaExamples: ['dual'],
  }),
  ports: Schema.Array(PostgresPrivateEndpointPortSchema).annotate({
    description: 'Ports the endpoint service forwards.',
  }),
  supportedRegions: Schema.Array(Schema.String).annotate({
    description:
      'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
    jsonSchemaExamples: [['us-west-2']],
  }),
  allowedVpcEndpoints: Schema.Array(PostgresPrivateEndpointVpcEndpointSchema).annotate({
    description: 'VPC endpoints approved to connect.',
  }),
})

export type PostgresPrivateEndpoint = Schema.Schema.Type<typeof PostgresPrivateEndpointSchema>

export const PostgresPrivateEndpointPostRequestSchema = Schema.Struct({
  supportedRegions: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
        jsonSchemaExamples: [['us-west-2']],
      }),
  ),
})

export type PostgresPrivateEndpointPostRequest = Schema.Schema.Type<
  typeof PostgresPrivateEndpointPostRequestSchema
>

export const PostgresPrivateEndpointPatchRequestSchema = Schema.Struct({
  allowedVpcEndpoints: Schema.optionalKey(
    Schema.Array(PostgresPrivateEndpointVpcEndpointSchema)
      .check(Schema.isMaxLength(50))
      .annotate({
        description:
          'Full replacement of the approved VPC endpoints: endpoints not listed are no longer allowed to connect. Each endpoint ID must be unique.',
        jsonSchemaExamples: [
          [{ vpcEndpointId: 'vpce-0123456789abcdef0', description: 'Production VPC' }],
        ],
      }),
  ),
  supportedRegions: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'Full replacement of the supported regions. AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
        jsonSchemaExamples: [['us-west-2']],
      }),
  ),
})

export type PostgresPrivateEndpointPatchRequest = Schema.Schema.Type<
  typeof PostgresPrivateEndpointPatchRequestSchema
>

export const PostgresBackupSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'Identifier of the base backup.',
    jsonSchemaExamples: ['basebackups_005/000000010000000000000002_backup_stop_sentinel.json'],
  }),
  status: Schema.String.annotate({
    description:
      'Status of the backup. Only completed backups are listed, so this is always `ready`.',
  }),
  lastModified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Time the backup finished. ISO-8601. This is not the earliest point a service can be restored to; use `earliestRestoreTime` on the Postgres service for that.',
    jsonSchemaExamples: ['2026-03-31T18:17:37Z'],
  }),
})

export type PostgresBackup = Schema.Schema.Type<typeof PostgresBackupSchema>

export const PostgresMetricDataPointSchema = Schema.Struct({
  timestamp: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Bucket start time as a Unix timestamp in seconds.',
  }),
  value: Schema.Number.annotate({ description: 'Metric value for the bucket.' }),
})

export type PostgresMetricDataPoint = Schema.Schema.Type<typeof PostgresMetricDataPointSchema>

export const PostgresMetricSeriesSchema = Schema.Struct({
  label: Schema.String.annotate({
    description:
      'Distinguishing label for this series within the metric (for example a CPU mode, a database name, a wait event such as "Lock:relation", or "Reads").',
  }),
  dataPoints: Schema.Array(PostgresMetricDataPointSchema).annotate({
    description: 'Time-ordered data points, one per bucket.',
  }),
})

export type PostgresMetricSeries = Schema.Schema.Type<typeof PostgresMetricSeriesSchema>

export const PostgresMetricSchema = Schema.Struct({
  key: Schema.String.annotate({
    description:
      'Stable metric identifier (for example cpu_usage, connection_count, cache_hit_ratio, active_sessions_by_wait).',
  }),
  name: Schema.String.annotate({ description: 'Human-readable metric name.' }),
  unit: Schema.String.annotate({
    description: 'Unit of the metric values (for example %, IOPS, bytes/s, count).',
  }),
  description: Schema.String.annotate({
    description: 'Human-readable description of what the metric measures.',
  }),
  series: Schema.Array(PostgresMetricSeriesSchema).annotate({
    description: 'One series per label dimension of the metric.',
  }),
})

export type PostgresMetric = Schema.Schema.Type<typeof PostgresMetricSchema>

export const PostgresMetricsSchema = Schema.Struct({
  metrics: Schema.Array(PostgresMetricSchema).annotate({
    description: 'Available metrics, each with its bucketed time series.',
  }),
})

export type PostgresMetrics = Schema.Schema.Type<typeof PostgresMetricsSchema>

export const PostgresSlowQueryPatternSchema = Schema.Struct({
  queryId: Schema.String.annotate({
    description: 'Stable identifier for the query pattern (normalized SQL).',
  }),
  queryText: Schema.String.annotate({
    description: 'Normalized query text with literals replaced by placeholders.',
  }),
  dbName: Schema.String.annotate({ description: 'Database the query ran in.' }),
  dbUser: Schema.String.annotate({ description: 'Database user that executed the query.' }),
  dbOperation: Schema.String.annotate({
    description:
      'Top-level SQL operation type (for example, SELECT, INSERT, UPDATE, DELETE, UTILITY).',
  }),
  app: Schema.String.annotate({
    description: 'Value of the Postgres `application_name` for executions matching this pattern.',
  }),
  callCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of times the pattern executed in the window.',
  }),
  errorCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of executions of the pattern that raised an error.',
  }),
  totalDurationUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total execution time across all calls, in microseconds.',
  }),
  avgDurationUs: Schema.Number.annotate({
    description: 'Average execution time per call, in microseconds.',
  }),
  maxDurationUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Maximum execution time of any call, in microseconds.',
  }),
  p50DurationUs: Schema.Number.annotate({
    description: '50th percentile execution time, in microseconds.',
  }),
  p95DurationUs: Schema.Number.annotate({
    description: '95th percentile execution time, in microseconds.',
  }),
  p99DurationUs: Schema.Number.annotate({
    description: '99th percentile execution time, in microseconds.',
  }),
  totalRows: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of rows returned or affected across all calls.',
  }),
  totalSharedBlksRead: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total shared buffer blocks read from disk (cache misses) across all calls.',
  }),
  totalSharedBlksHit: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total shared buffer blocks hit (cache hits) across all calls.',
  }),
  totalCpuTimeUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total CPU time across all calls, in microseconds.',
  }),
  totalWalBytes: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total WAL (write-ahead log) bytes generated across all calls.',
  }),
})

export type PostgresSlowQueryPattern = Schema.Schema.Type<typeof PostgresSlowQueryPatternSchema>

export const PostgresQueryExecutionSchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Execution timestamp (RFC 3339).' }),
  queryId: Schema.String.annotate({ description: 'Stable identifier for the query pattern.' }),
  dbName: Schema.String.annotate({ description: 'Database the query ran in.' }),
  dbUser: Schema.String.annotate({ description: 'Database user that executed the query.' }),
  dbOperation: Schema.String.annotate({ description: 'Top-level SQL operation type.' }),
  app: Schema.String.annotate({
    description: 'Value of the Postgres `application_name` for this execution.',
  }),
  queryText: Schema.String.annotate({ description: 'Normalized query text for this execution.' }),
  pid: Schema.String.annotate({
    description: 'Postgres backend process ID that executed the query.',
  }),
  durationUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Execution duration in microseconds.',
  }),
  rows: Schema.Number.check(Schema.isInt()).annotate({ description: 'Rows returned or affected.' }),
  sharedBlksHit: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Shared buffer blocks hit.',
  }),
  sharedBlksRead: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Shared buffer blocks read from disk.',
  }),
  sharedBlksWritten: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Shared buffer blocks written.',
  }),
  sharedBlksDirtied: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Shared buffer blocks dirtied.',
  }),
  sharedBlkReadTimeUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Time spent reading shared blocks, in microseconds.',
  }),
  sharedBlkWriteTimeUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Time spent writing shared blocks, in microseconds.',
  }),
  localBlksHit: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Local buffer blocks hit (temp tables).',
  }),
  localBlksRead: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Local buffer blocks read (temp tables).',
  }),
  localBlksWritten: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Local buffer blocks written (temp tables).',
  }),
  localBlksDirtied: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Local buffer blocks dirtied (temp tables).',
  }),
  tempBlksRead: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Temp blocks read (spills to disk).',
  }),
  tempBlksWritten: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Temp blocks written (spills to disk).',
  }),
  tempBlkReadTimeUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Time spent reading temp blocks, in microseconds.',
  }),
  tempBlkWriteTimeUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Time spent writing temp blocks, in microseconds.',
  }),
  walRecords: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of WAL records produced.',
  }),
  walBytes: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of WAL bytes produced.',
  }),
  walFpi: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of WAL full-page images produced.',
  }),
  cpuUserTimeUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'CPU time spent in user mode, in microseconds.',
  }),
  cpuSysTimeUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'CPU time spent in kernel mode, in microseconds.',
  }),
  jitFunctions: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of JIT-compiled functions.',
  }),
  jitGenerationTimeUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'JIT generation time, in microseconds.',
  }),
  jitInliningTimeUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'JIT inlining time, in microseconds.',
  }),
  jitOptimizationTimeUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'JIT optimization time, in microseconds.',
  }),
  jitEmissionTimeUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'JIT emission time, in microseconds.',
  }),
  jitDeformTimeUs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'JIT deform time, in microseconds.',
  }),
  parallelWorkersPlanned: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Parallel workers planned for this execution.',
  }),
  parallelWorkersLaunched: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Parallel workers actually launched for this execution.',
  }),
  errMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message if the execution raised an error.' }),
  ),
  errSqlstate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Postgres SQLSTATE code if the execution raised an error.',
    }),
  ),
  errElevel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Postgres error severity level if the execution raised an error.',
    }),
  ),
  serverRole: Schema.String.annotate({
    description: 'Role of the server that executed the query (for example, primary or standby).',
  }),
  traceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'OpenTelemetry trace ID associated with the execution.',
    }),
  ),
  spanId: Schema.optionalKey(
    Schema.String.annotate({ description: 'OpenTelemetry span ID associated with the execution.' }),
  ),
})

export type PostgresQueryExecution = Schema.Schema.Type<typeof PostgresQueryExecutionSchema>

export const PostgresSlowQueryPatternDetailSchema = Schema.Struct({
  aggregate: Schema.optionalKey(PostgresSlowQueryPatternSchema),
  recentExecutions: Schema.Array(PostgresQueryExecutionSchema).annotate({
    description: 'Recent individual executions matching the pattern.',
  }),
})

export type PostgresSlowQueryPatternDetail = Schema.Schema.Type<
  typeof PostgresSlowQueryPatternDetailSchema
>

export const PostgresLogEntrySchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time the entry was logged (RFC 3339).' }),
  severity: Schema.String.annotate({
    description:
      'PostgreSQL severity of the entry (for example, LOG, WARNING, ERROR, FATAL, PANIC).',
  }),
  body: Schema.String.annotate({
    description:
      'Raw log entry body as emitted by PostgreSQL. Structured bodies are returned as a JSON-encoded string.',
  }),
})

export type PostgresLogEntry = Schema.Schema.Type<typeof PostgresLogEntrySchema>

export const PostgresBlockingQuerySchema = Schema.Struct({
  database: Schema.String.annotate({ description: 'Database of the waiting sessions.' }),
  blockedQueryId: Schema.String.annotate({
    description:
      'Query ID of the waiting statement, as in slow query patterns. Empty when Postgres had none yet; the group is then a single waiting session.',
  }),
  blockedQuery: Schema.String.annotate({
    description:
      'Normalized text of the waiting statement from Query Insights. Empty when no text is available.',
  }),
  blockedUsers: Schema.Array(Schema.String).annotate({
    description: 'Database users of the waiting sessions (up to 10).',
  }),
  blockedApps: Schema.Array(Schema.String).annotate({
    description: 'Non-empty `application_name` values of the waiting sessions (up to 10).',
  }),
  blockedPids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Process IDs of the waiting sessions, most recently seen first (up to 10).',
  }),
  lockType: Schema.String.annotate({
    description:
      'Postgres lock type waited on at the latest sample (for example, relation, tuple, transactionid, advisory).',
    jsonSchemaExamples: ['transactionid'],
  }),
  blockedMode: Schema.String.annotate({
    description:
      'Lock mode requested by the waiting session at the latest sample (for example, ShareLock).',
    jsonSchemaExamples: ['ShareLock'],
  }),
  blockingDatabase: Schema.String.annotate({
    description: 'Database of the blocking session. Empty for a prepared transaction.',
  }),
  blockingQueryId: Schema.String.annotate({
    description:
      'Query ID of the blocking statement. Empty when the blocker had none; the group is then a single blocking session.',
  }),
  blockingQuery: Schema.String.annotate({
    description:
      'Normalized text of the blocking statement from Query Insights. Empty when no text is available.',
  }),
  blockingUsers: Schema.Array(Schema.String).annotate({
    description: 'Database users of the blocking sessions (up to 10).',
  }),
  blockingApps: Schema.Array(Schema.String).annotate({
    description: 'Non-empty `application_name` values of the blocking sessions (up to 10).',
  }),
  blockingPids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Process IDs of the blocking sessions, most recently seen first (up to 10). A prepared transaction reports 0.',
  }),
  blockingPrepared: Schema.Boolean.annotate({
    description: 'True when the blocker is a prepared transaction, which has no session.',
  }),
  blockingInternal: Schema.Boolean.annotate({
    description:
      'True when the blocker is a session the service uses internally, for example for monitoring or replication. Its query text is not returned.',
  }),
  latestBlockingState: Schema.String.annotate({
    description:
      'State of the blocking session at the latest sample (for example, active, idle in transaction).',
    jsonSchemaExamples: ['idle in transaction'],
  }),
  latestBlockingXactSeconds: Schema.NullOr(Schema.Number).annotate({
    description:
      'Age of the blocking transaction at the latest sample, in seconds. `null` when not reported, as for a prepared transaction.',
  }),
  latestBlockingBackendType: Schema.String.annotate({
    description:
      'Postgres backend type of the blocker at the latest sample (for example, client backend, autovacuum worker).',
    jsonSchemaExamples: ['client backend'],
  }),
  blockingSeenWaiting: Schema.Boolean.annotate({
    description: 'True when the blocker was itself waiting on a lock in at least one sample.',
  }),
  sessions: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of distinct waiting sessions in the group.',
  }),
  samples: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of samples in which the group was seen.',
  }),
  longestWaitSeconds: Schema.NullOr(Schema.Number).annotate({
    description:
      'Longest observed wait of a waiting session, in seconds. `null` when no sample reported how long the session had waited.',
  }),
  lastSeen: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Time of the latest sample (RFC 3339).',
    jsonSchemaExamples: ['2026-04-22T14:06:00Z'],
  }),
})

export type PostgresBlockingQuery = Schema.Schema.Type<typeof PostgresBlockingQuerySchema>

export const UpgradeWindowSchema = Schema.Struct({
  weekday: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(6),
  ).annotate({
    description:
      'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
    jsonSchemaExamples: [3],
  }),
  startHourUtc: Schema.Literals([0, 6, 12, 18]).annotate({
    description: 'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18.',
    jsonSchemaExamples: [12],
  }),
  duration: Schema.Literal(6).annotate({
    description:
      'Length of the upgrade window in hours. Currently only a 6-hour window is supported.',
    jsonSchemaExamples: [6],
  }),
})

export type UpgradeWindow = Schema.Schema.Type<typeof UpgradeWindowSchema>

export const UpgradeWindowPutRequestSchema = Schema.Struct({
  weekday: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(6),
  ).annotate({
    description:
      'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
    jsonSchemaExamples: [3],
  }),
  startHourUtc: Schema.Literals([0, 6, 12, 18]).annotate({
    description:
      'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18. The upgrade window currently lasts 6 hours from this start time.',
    jsonSchemaExamples: [12],
  }),
})

export type UpgradeWindowPutRequest = Schema.Schema.Type<typeof UpgradeWindowPutRequestSchema>

export const JwtProviderSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[a-z0-9-]{1,59}$/),
    Schema.makeFilter((input) => [...input].length <= 59, {
      expected: 'a string of at most 59 characters',
    }),
  ).annotate({
    description:
      'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
    jsonSchemaExamples: ['my-oidc-provider'],
  }),
  issuer: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    jsonSchemaExamples: ['https://auth.example.com'],
  }),
  audience: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    jsonSchemaExamples: ['my-clickhouse-service'],
  }),
  jwksUrl: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
    jsonSchemaExamples: ['https://auth.example.com/.well-known/jwks.json'],
  }),
  rolesClaim: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Absent when no roles claim is configured.',
      jsonSchemaExamples: ['clickhouse:roles'],
    }),
  ),
})

export type JwtProvider = Schema.Schema.Type<typeof JwtProviderSchema>

export const JwtProviderPostRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[a-z0-9-]{1,59}$/),
    Schema.makeFilter((input) => [...input].length <= 59, {
      expected: 'a string of at most 59 characters',
    }),
  ).annotate({
    description:
      'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
    jsonSchemaExamples: ['my-oidc-provider'],
  }),
  issuer: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    jsonSchemaExamples: ['https://auth.example.com'],
  }),
  audience: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    jsonSchemaExamples: ['my-clickhouse-service'],
  }),
  jwksUrl: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
    jsonSchemaExamples: ['https://auth.example.com/.well-known/jwks.json'],
  }),
  rolesClaim: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Omit to configure no roles claim.',
      jsonSchemaExamples: ['clickhouse:roles'],
    }),
  ),
})

export type JwtProviderPostRequest = Schema.Schema.Type<typeof JwtProviderPostRequestSchema>

export const JwtProviderPutRequestSchema = Schema.Struct({
  issuer: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    jsonSchemaExamples: ['https://auth.example.com'],
  }),
  audience: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    jsonSchemaExamples: ['my-clickhouse-service'],
  }),
  jwksUrl: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
    jsonSchemaExamples: ['https://auth.example.com/.well-known/jwks.json'],
  }),
  rolesClaim: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). The request replaces the whole provider configuration, so omitting this field removes an existing roles claim.',
      jsonSchemaExamples: ['clickhouse:roles'],
    }),
  ),
})

export type JwtProviderPutRequest = Schema.Schema.Type<typeof JwtProviderPutRequestSchema>

export const OrganizationPatchRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the organization.' })),
  privateEndpoints: Schema.optionalKey(OrganizationPrivateEndpointsPatchSchema),
  enableCoreDumps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
    }),
  ),
})

export type OrganizationPatchRequest = Schema.Schema.Type<typeof OrganizationPatchRequestSchema>

export const PublicPreviewPatchRequestSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether the preview feature should be on.' }),
})

export type PublicPreviewPatchRequest = Schema.Schema.Type<typeof PublicPreviewPatchRequestSchema>

export const InstanceServiceQueryApiEndpointsPostRequestSchema = Schema.Struct({
  roles: Schema.Array(Schema.Literals(['sql_console_read_only', 'sql_console_admin'])).annotate({
    description: 'The roles',
  }),
  openApiKeys: Schema.Array(Schema.String).annotate({
    description: 'The version of the service query endpoint',
  }),
  allowedOrigins: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The allowed origins as comma separated list of domains',
    }),
  ),
})

export type InstanceServiceQueryApiEndpointsPostRequest = Schema.Schema.Type<
  typeof InstanceServiceQueryApiEndpointsPostRequestSchema
>

export const ServicePostResponseSchema = Schema.Struct({
  service: Schema.optionalKey(ServiceSchema),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Password for the newly created service.' }),
  ),
})

export type ServicePostResponse = Schema.Schema.Type<typeof ServicePostResponseSchema>

export const ServicePostRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description: 'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
  }),
  provider: Schema.Literals(['aws', 'gcp', 'azure']).annotate({ description: 'Cloud provider' }),
  region: Schema.Literals([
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
  ]).annotate({ description: 'Service region.' }),
  tier: Schema.optionalKey(
    Schema.Literals(['development', 'production']).annotate({
      description:
        "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production'. Production services scale, Development are fixed size. Azure services don't support Development tier",
      jsonSchemaDeprecated: true,
    }),
  ),
  ipAccessList: Schema.Array(IpAccessListEntrySchema).annotate({
    description: 'List of IP addresses allowed to access the service',
  }),
  minTotalMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(24),
      Schema.isLessThanOrEqualTo(1068),
      Schema.isMultipleOf(12),
    ).annotate({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      jsonSchemaExamples: [48],
      jsonSchemaDeprecated: true,
    }),
  ),
  maxTotalMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(24),
      Schema.isLessThanOrEqualTo(1068),
      Schema.isMultipleOf(12),
    ).annotate({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      jsonSchemaExamples: [360],
      jsonSchemaDeprecated: true,
    }),
  ),
  autoscalingMode: Schema.optionalKey(
    Schema.Literals(['vertical', 'horizontal']).annotate({
      description:
        'Autoscaling mode. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
      jsonSchemaExamples: ['vertical'],
    }),
  ),
  minReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(356),
      Schema.isMultipleOf(4),
    ).annotate({
      description:
        'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
      jsonSchemaExamples: [16],
    }),
  ),
  maxReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(356),
      Schema.isMultipleOf(4),
    ).annotate({
      description:
        'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
      jsonSchemaExamples: [120],
    }),
  ),
  numReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        'Fixed replica count for vertical autoscaling (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas.',
      jsonSchemaExamples: [3],
    }),
  ),
  minReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
      jsonSchemaExamples: [1],
    }),
  ),
  maxReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
      jsonSchemaExamples: [5],
    }),
  ),
  idleScaling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    }),
  ),
  idleTimeoutMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
    }),
  ),
  isReadonly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
    }),
  ),
  dataWarehouseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Data warehouse containing this service' }),
  ),
  backupId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Optional backup ID used as an initial state for the new service. When used the region and the tier of the new instance must be the same as the values of the original instance. If the backup is stored in your organization's own bucket, `backupEncryptionConfig` is required; it must be omitted otherwise.",
    }),
  ),
  backupEncryptionConfig: Schema.optionalKey(BackupEncryptionConfigSchema),
  privateEndpointIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'DEPRECATED. To associate the service with private endpoints, first create the service, then use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field to modify private endpoints.',
      jsonSchemaDeprecated: true,
    }),
  ),
  privatePreviewTermsChecked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Accept the private preview terms and conditions. It is only needed when creating the first service in the organization in case of a private preview',
    }),
  ),
  releaseChannel: Schema.optionalKey(
    Schema.Literals(['slow', 'default', 'fast']).annotate({
      description:
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
    }),
  ),
  byocId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
    }),
  ),
  hasTransparentDataEncryption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
    }),
  ),
  endpoints: Schema.optionalKey(
    Schema.Array(ServiceEndpointChangeSchema).annotate({
      description: 'List of service endpoints to enable or disable',
    }),
  ),
  profile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization. Creating a 'v2-default' service needs Gen 2 enabled for the organization and included in its plan (SCALE or ENTERPRISE) or settings, an AWS region where Gen 2 is available, and no byocId (BYOC infrastructure is not supported). Gen 2 services use a fixed size: minReplicaMemoryGb must equal maxReplicaMemoryGb and the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas). Gen 2 services cannot idle: send idleScaling as false, since it defaults to true.",
    }),
  ),
  complianceType: Schema.optionalKey(
    Schema.Literals(['hipaa', 'pci']).annotate({
      description: 'Type of regulatory compliance for service.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(ResourceTagsV1Schema)
      .check(Schema.isMaxLength(50))
      .annotate({ description: 'Tags associated with the service.' }),
  ),
  enableCoreDumps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enables the underlying infra for collecting core dumps. Default is enabled.',
    }),
  ),
  deletionProtection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Default is false. Setting it to true requires the `control-plane:service:delete` permission granted for all services in the organization (not service by service), in addition to `control-plane:organization:create-service`.',
    }),
  ),
})

export type ServicePostRequest = Schema.Schema.Type<typeof ServicePostRequestSchema>

export const ServicePatchRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
    }),
  ),
  ipAccessList: Schema.optionalKey(IpAccessListPatchSchema),
  privateEndpointIds: Schema.optionalKey(InstancePrivateEndpointsPatchSchema),
  releaseChannel: Schema.optionalKey(
    Schema.Literals(['slow', 'default', 'fast']).annotate({
      description:
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel. All services in a warehouse share one release channel, so changing it on one service changes it for all of them. Changing it through a secondary service also requires the `control-plane:service:manage` permission on the warehouse's primary service.",
    }),
  ),
  endpoints: Schema.optionalKey(
    Schema.Array(ServiceEndpointChangeSchema).annotate({
      description: 'List of service endpoints to change',
    }),
  ),
  transparentDataEncryptionKeyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the key to rotate' }),
  ),
  tags: Schema.optionalKey(InstanceTagsPatchSchema),
  enableCoreDumps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the underlying infra is enabled for collecting core dumps.',
    }),
  ),
  deletionProtection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Changing it in either direction requires the `control-plane:service:delete` permission on the service, in addition to `control-plane:service:manage`; sending the current value changes nothing and needs no extra permission. ClickStack services can't be updated through the API; manage their deletion protection in the console.",
    }),
  ),
})

export type ServicePatchRequest = Schema.Schema.Type<typeof ServicePatchRequestSchema>

export const ServiceStatePatchRequestSchema = Schema.Struct({
  command: Schema.Literals(['start', 'stop', 'awake']).annotate({
    description: "Command to change the state: 'start', 'stop', 'awake'.",
  }),
})

export type ServiceStatePatchRequest = Schema.Schema.Type<typeof ServiceStatePatchRequestSchema>

export const ServiceScalingPatchRequestSchema = Schema.Struct({
  minTotalMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(24),
      Schema.isLessThanOrEqualTo(1068),
      Schema.isMultipleOf(12),
    ).annotate({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      jsonSchemaExamples: [48],
      jsonSchemaDeprecated: true,
    }),
  ),
  maxTotalMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(24),
      Schema.isLessThanOrEqualTo(1068),
      Schema.isMultipleOf(12),
    ).annotate({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      jsonSchemaExamples: [360],
      jsonSchemaDeprecated: true,
    }),
  ),
  numReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers.",
      jsonSchemaExamples: [3],
    }),
  ),
  idleScaling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    }),
  ),
  idleTimeoutMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
    }),
  ),
})

export type ServiceScalingPatchRequest = Schema.Schema.Type<typeof ServiceScalingPatchRequestSchema>

export const ServiceScalingPatchResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique service ID.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
    }),
  ),
  provider: Schema.optionalKey(
    Schema.Literals(['aws', 'gcp', 'azure']).annotate({ description: 'Cloud provider' }),
  ),
  region: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Service region.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Current state of the service.' }),
  ),
  clickhouseVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'ClickHouse version of the service.' }),
  ),
  endpoints: Schema.optionalKey(
    Schema.Array(ServiceEndpointSchema).annotate({ description: 'List of all service endpoints.' }),
  ),
  tier: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production', 'dedicated_high_mem', 'dedicated_high_cpu', 'dedicated_standard', 'dedicated_standard_n2d_standard_4', 'dedicated_standard_n2d_standard_8', 'dedicated_standard_n2d_standard_32', 'dedicated_standard_n2d_standard_128', 'dedicated_standard_n2d_standard_32_16SSD', 'dedicated_standard_n2d_standard_64_24SSD'. Production services scale, Development are fixed size. Azure services don't support Development tier",
      jsonSchemaDeprecated: true,
    }),
  ),
  minTotalMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(24),
      Schema.isLessThanOrEqualTo(1068),
      Schema.isMultipleOf(12),
    ).annotate({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      jsonSchemaExamples: [48],
      jsonSchemaDeprecated: true,
    }),
  ),
  maxTotalMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(24),
      Schema.isLessThanOrEqualTo(1068),
      Schema.isMultipleOf(12),
    ).annotate({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      jsonSchemaExamples: [360],
      jsonSchemaDeprecated: true,
    }),
  ),
  minReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(356),
      Schema.isMultipleOf(4),
    ).annotate({
      description:
        "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales).",
      jsonSchemaExamples: [16],
    }),
  ),
  maxReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(356),
      Schema.isMultipleOf(4),
    ).annotate({
      description:
        "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales).",
      jsonSchemaExamples: [120],
    }),
  ),
  numReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers. Present only when the service uses vertical autoscaling. For horizontal autoscaling, use minReplicas and maxReplicas instead.",
      jsonSchemaExamples: [3],
    }),
  ),
  minReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        'Minimum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
      jsonSchemaExamples: [1],
    }),
  ),
  maxReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        'Maximum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
      jsonSchemaExamples: [5],
    }),
  ),
  autoscalingMode: Schema.Literals(['vertical', 'horizontal']).annotate({
    description:
      'Configured autoscaling mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory. This is the baseline configuration; the mode currently applied (which may differ while a schedule entry is active) is currentScaling.effectiveAutoscalingMode.',
    jsonSchemaExamples: ['vertical'],
  }),
  replicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(356),
      Schema.isMultipleOf(4),
    ).annotate({
      description:
        'Fixed memory per replica in Gb for horizontal autoscaling. Present only when the service uses horizontal autoscaling. Must be a multiple of 4, at least 8 Gb, and at most 120 Gb for non paid services or 356 Gb for paid services.',
      jsonSchemaExamples: [32],
    }),
  ),
  idleScaling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    }),
  ),
  idleTimeoutMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
    }),
  ),
  ipAccessList: Schema.optionalKey(
    Schema.Array(IpAccessListEntrySchema).annotate({
      description: 'List of IP addresses allowed to access the service',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service creation timestamp. ISO-8601.' }),
  ),
  encryptionKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional customer provided disk encryption key' }),
  ),
  encryptionAssumedRoleIdentifier: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional role to use for disk encryption' }),
  ),
  iamRole: Schema.optionalKey(
    Schema.String.annotate({ description: 'IAM role used for accessing objects in s3' }),
  ),
  privateEndpointIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of private endpoints' }),
  ),
  availablePrivateEndpointIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of available private endpoints ids that can be attached to the service',
    }),
  ),
  dataWarehouseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Data warehouse containing this service' }),
  ),
  isPrimary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if this service is the primary service in the data warehouse',
    }),
  ),
  isReadonly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
    }),
  ),
  releaseChannel: Schema.optionalKey(
    Schema.Literals(['slow', 'default', 'fast']).annotate({
      description:
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
    }),
  ),
  byocId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
    }),
  ),
  hasTransparentDataEncryption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
    }),
  ),
  profile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization.",
    }),
  ),
  transparentDataEncryptionKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Transparent Data Encryption key used for the service. This is only available if hasTransparentDataEncryption is true.',
    }),
  ),
  encryptionRoleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the IAM role used for encryption. This is only available if hasTransparentDataEncryption is true.',
    }),
  ),
  complianceType: Schema.optionalKey(
    Schema.Literals(['hipaa', 'pci']).annotate({
      description: 'Type of regulatory compliance for service.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(ResourceTagsV1Schema)
      .check(Schema.isMaxLength(50))
      .annotate({ description: 'Tags associated with the service.' }),
  ),
  enableCoreDumps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if the service's underline infra is enabled for collecting core dumps. This is an experimental feature",
    }),
  ),
  deletionProtection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off.',
    }),
  ),
  scalingSchedule: Schema.optionalKey(ScalingScheduleSchema),
  currentScaling: CurrentScalingSchema,
})

export type ServiceScalingPatchResponse = Schema.Schema.Type<
  typeof ServiceScalingPatchResponseSchema
>

export const ServiceReplicaScalingPatchRequestSchema = Schema.Struct({
  minReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(356),
      Schema.isMultipleOf(4),
    ).annotate({
      description:
        "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal.",
      jsonSchemaExamples: [16],
    }),
  ),
  maxReplicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(356),
      Schema.isMultipleOf(4),
    ).annotate({
      description:
        "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal.",
      jsonSchemaExamples: [120],
    }),
  ),
  autoscalingMode: Schema.optionalKey(
    Schema.Literals(['vertical', 'horizontal']).annotate({
      description:
        'Target autoscaling mode. Omit to keep the service on its current mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Switching to horizontal requires the feature to be enabled for the organization.',
      jsonSchemaExamples: ['vertical'],
    }),
  ),
  numReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        'Fixed replica count for vertical autoscaling (autoscalingMode "vertical"). Mutually exclusive with minReplicas/maxReplicas. When switching to vertical (autoscalingMode "vertical") with numReplicas and no memory, the service\'s stored baseline per-replica memory is kept as the new vertical range.',
      jsonSchemaExamples: [3],
    }),
  ),
  minReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
      jsonSchemaExamples: [1],
    }),
  ),
  maxReplicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
      jsonSchemaExamples: [5],
    }),
  ),
  idleScaling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    }),
  ),
  idleTimeoutMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
    }),
  ),
  profile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Custom instance profile. Omit to leave the current profile unchanged. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. A BYOC profile (e.g. 'v1-standard-byoc-16') is a pin: minReplicaMemoryGb and maxReplicaMemoryGb must both be sent and equal that profile's memory size, and a memory range cannot be combined with it. To move a pinned BYOC service to a memory range, send the range without a profile, or with 'v1-default'. A non-BYOC custom profile other than v2-default cannot be combined with a memory change; send the profile alone to change only the name. The profile cannot switch a service between Gen 1 and Gen 2 hardware (to or from 'v2-default'): the request is rejected with a 400 error; contact support to move it. While a schedule entry is active the new profile is stored on the schedule base config and the running service keeps the entry profile until the window ends. Use the serviceProfiles endpoint to list the profiles available to the organization.",
    }),
  ),
})

export type ServiceReplicaScalingPatchRequest = Schema.Schema.Type<
  typeof ServiceReplicaScalingPatchRequestSchema
>

export const ServicePasswordPatchResponseSchema = Schema.Struct({
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "New service password. Provided only if there was no 'newPasswordHash' in the request",
    }),
  ),
})

export type ServicePasswordPatchResponse = Schema.Schema.Type<
  typeof ServicePasswordPatchResponseSchema
>

export const ServicePasswordPatchRequestSchema = Schema.Struct({
  newPasswordHash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional password hash. Used to avoid password transmission over network. If not provided a new password is generated and is provided in the response. Otherwise this hash is used. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
    }),
  ),
  newDoubleSha1Hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional double SHA1 password hash for MySQL protocol. If newPasswordHash is not provided this key will be ignored and the generated password will be used. Algorithm: echo -n \"yourpassword\" | sha1sum | tr -d '-' | xxd -r -p | sha1sum | tr -d '-'",
    }),
  ),
})

export type ServicePasswordPatchRequest = Schema.Schema.Type<
  typeof ServicePasswordPatchRequestSchema
>

export const ServicPrivateEndpointePostRequestSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Private endpoint identifier' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of private endpoint' }),
  ),
})

export type ServicPrivateEndpointePostRequest = Schema.Schema.Type<
  typeof ServicPrivateEndpointePostRequestSchema
>

export const ServiceClickhouseSettingsPatchRequestSchema = Schema.Struct({
  settings: ServiceClickhouseSettingsMapSchema,
})

export type ServiceClickhouseSettingsPatchRequest = Schema.Schema.Type<
  typeof ServiceClickhouseSettingsPatchRequestSchema
>

export const BackupConfigurationPatchRequestSchema = Schema.Struct({
  backupPeriodInHours: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The interval in hours between each backup.',
    }),
  ),
  backupRetentionPeriodInHours: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
    }),
  ),
  backupStartTime: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
    }),
  ),
})

export type BackupConfigurationPatchRequest = Schema.Schema.Type<
  typeof BackupConfigurationPatchRequestSchema
>

export const SnapshotConfigurationPatchRequestSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether scheduled snapshots are enabled for the service.',
    }),
  ),
  gap: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
    }),
  ),
  timeFrame: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
    }),
  ),
})

export type SnapshotConfigurationPatchRequest = Schema.Schema.Type<
  typeof SnapshotConfigurationPatchRequestSchema
>

export const ApiKeyPostResponseSchema = Schema.Struct({
  key: Schema.optionalKey(ApiKeySchema),
  keyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Generated key ID. Provided only if there was no 'hashData' in the request.",
    }),
  ),
  keySecret: Schema.optionalKey(
    Schema.String.annotate({
      description: "Generated key secret. Provided only if there was no 'hashData' in the request.",
    }),
  ),
})

export type ApiKeyPostResponse = Schema.Schema.Type<typeof ApiKeyPostResponseSchema>

export const ApiKeyPostRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the key.' }),
  expireAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        "Initial state of the key: 'enabled', 'disabled'. If not provided the new key will be 'enabled'.",
    }),
  ),
  hashData: Schema.optionalKey(ApiKeyHashDataSchema),
  roles: Schema.optionalKey(
    Schema.Array(Schema.Literals(['admin', 'developer', 'query_endpoints'])).annotate({
      description:
        'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key. Contains at least 1 element.',
      jsonSchemaDeprecated: true,
    }),
  ),
  assignedRoleIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Array of role UUIDs to assign to the API key',
    }),
  ),
  ipAccessList: Schema.optionalKey(
    Schema.Array(IpAccessListEntrySchema).annotate({
      description: 'List of IP addresses allowed to access the API using this key',
    }),
  ),
})

export type ApiKeyPostRequest = Schema.Schema.Type<typeof ApiKeyPostRequestSchema>

export const ApiKeyPatchRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the key' })),
  roles: Schema.optionalKey(
    Schema.Array(Schema.Literals(['admin', 'developer', 'query_endpoints'])).annotate({
      description: 'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key.',
      jsonSchemaDeprecated: true,
    }),
  ),
  assignedRoleIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Array of role UUIDs to assign to the API key',
    }),
  ),
  expireAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Timestamp the key expires. If `null` or is empty the key never expires. ISO-8601.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: "State of the key: 'enabled', 'disabled'.",
    }),
  ),
  ipAccessList: Schema.optionalKey(
    Schema.Array(IpAccessListEntrySchema).annotate({
      description: 'List of IP addresses allowed to access the API using this key',
    }),
  ),
})

export type ApiKeyPatchRequest = Schema.Schema.Type<typeof ApiKeyPatchRequestSchema>

export const MemberPatchRequestSchema = Schema.Struct({
  role: Schema.optionalKey(
    Schema.Literals(['admin', 'developer']).annotate({
      description:
        'DEPRECATED. Use `assignedRoleIds` instead. Role of the member in the organization.',
      jsonSchemaDeprecated: true,
    }),
  ),
  assignedRoleIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of role IDs to assign to the member',
    }),
  ),
})

export type MemberPatchRequest = Schema.Schema.Type<typeof MemberPatchRequestSchema>

export const InvitationPostRequestSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description:
      'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
  }),
  role: Schema.optionalKey(
    Schema.Literals(['admin', 'developer']).annotate({
      description:
        'DEPRECATED. Use `assignedRoleIds` instead. Role to assign to the invited user in the organization.',
      jsonSchemaDeprecated: true,
    }),
  ),
  assignedRoleIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of role IDs to assign to the invited user when they accept the invitation',
    }),
  ),
})

export type InvitationPostRequest = Schema.Schema.Type<typeof InvitationPostRequestSchema>

export const MemberNotificationSettingsPatchRequestSchema = Schema.Struct({
  rules: Schema.Array(NotificationSettingRuleSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({ description: 'Rules to apply. Every rule is applied, in the order given.' }),
})

export type MemberNotificationSettingsPatchRequest = Schema.Schema.Type<
  typeof MemberNotificationSettingsPatchRequestSchema
>

export const ClickPipePostRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the ClickPipe.' }),
  source: ClickPipePostSourceSchema,
  destination: ClickPipeMutateDestinationSchema,
  fieldMappings: Schema.optionalKey(
    Schema.Array(ClickPipeFieldMappingSchema).annotate({
      description:
        'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
    }),
  ),
  scaling: Schema.optionalKey(ClickPipeScalingSchema),
  settings: Schema.optionalKey(ClickPipeSettingsPutRequestSchema),
  startPaused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Create the ClickPipe in the Stopped state instead of starting ingestion immediately. Start it later with the state endpoint. Not supported for database ClickPipes.',
    }),
  ),
})

export type ClickPipePostRequest = Schema.Schema.Type<typeof ClickPipePostRequestSchema>

export const ClickPipeSchemaDiscoveryRequestSchema = Schema.Struct({
  source: ClickPipeSchemaDiscoverySourceSchema,
})

export type ClickPipeSchemaDiscoveryRequest = Schema.Schema.Type<
  typeof ClickPipeSchemaDiscoveryRequestSchema
>

export const ClickPipePatchRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the ClickPipe.' })),
  source: Schema.optionalKey(ClickPipePatchSourceSchema),
  destination: Schema.optionalKey(ClickPipePatchDestinationSchema),
  fieldMappings: Schema.optionalKey(
    Schema.Array(ClickPipeFieldMappingSchema).annotate({
      description:
        'Field mappings of the ClickPipe. This will not update the table schema, only the ClickPipe configuration.',
    }),
  ),
  settings: Schema.optionalKey(ClickPipeSettingsPutRequestSchema),
})

export type ClickPipePatchRequest = Schema.Schema.Type<typeof ClickPipePatchRequestSchema>

export const ClickPipeScalingPatchRequestSchema = Schema.Struct({
  replicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(40),
    ).annotate({ description: 'Number of replicas to scale to. Use to scale Kafka pipes.' }),
  ),
  concurrency: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(34),
    ).annotate({
      description: 'Number of concurrency to scale to. Use to scale S3 pipes.',
      jsonSchemaDeprecated: true,
    }),
  ),
  replicaCpuMillicores: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(125),
      Schema.isLessThanOrEqualTo(2000),
    ).annotate({
      description: 'CPU in millicores for each replica. Use to scale streaming pipes.',
    }),
  ),
  replicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.5), Schema.isLessThanOrEqualTo(8)).annotate(
      { description: 'Memory in GB for each replica. Use to scale streaming pipes.' },
    ),
  ),
})

export type ClickPipeScalingPatchRequest = Schema.Schema.Type<
  typeof ClickPipeScalingPatchRequestSchema
>

export const ClickPipeStatePatchRequestSchema = Schema.Struct({
  command: Schema.Literals(['start', 'stop', 'resync']).annotate({
    description: "Command to change the state: 'start', 'stop', 'resync'.",
  }),
})

export type ClickPipeStatePatchRequest = Schema.Schema.Type<typeof ClickPipeStatePatchRequestSchema>

export const ClickPipesCdcScalingPatchRequestSchema = Schema.Struct({
  replicaCpuMillicores: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1000),
      Schema.isLessThanOrEqualTo(32000),
      Schema.isMultipleOf(1000),
    ).annotate({ description: 'CPU in millicores for DB ClickPipes.', jsonSchemaExamples: [2000] }),
  ),
  replicaMemoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(4),
      Schema.isLessThanOrEqualTo(128),
      Schema.isMultipleOf(4),
    ).annotate({
      description: 'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
      jsonSchemaExamples: [8],
    }),
  ),
})

export type ClickPipesCdcScalingPatchRequest = Schema.Schema.Type<
  typeof ClickPipesCdcScalingPatchRequestSchema
>

export const ByocInfrastructurePostRequestSchema = Schema.Struct({
  regionId: Schema.Literals([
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
  ]).annotate({ description: 'Region in which the BYOC infrastructure will be located' }),
  accountId: Schema.String.annotate({
    description:
      'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
    jsonSchemaExamples: ['123456789012'],
  }),
  availabilityZoneSuffixes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['a', 'b', 'c', 'd', 'e', 'f'])).annotate({
      description: 'List of availability zone suffixes',
    }),
  ),
  vpcCidrRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
      jsonSchemaExamples: ['10.0.0.0/16'],
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
      jsonSchemaExamples: ['ch-0a1b2c3d4e5f6789'],
    }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Azure only (required for Azure regions): Entra tenant ID of the subscription',
    }),
  ),
  servicePrincipalClientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
    }),
  ),
  vpcId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
      jsonSchemaExamples: ['vpc-0abc1234def567890'],
    }),
  ),
  privateSubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
    }),
  ),
  publicSubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'AWS BYO-VPC only: public subnet IDs (at most 6 entries)',
    }),
  ),
  gcpPodCidrRangeNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
    }),
  ),
  gcpSharedVpcHostProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
    }),
  ),
  tags: Schema.optionalKey(ByocInfrastructureTagsSchema),
  accessModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
    }),
  ),
  restrictedFacts: Schema.optionalKey(ByocRestrictedFactsSchema),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human readable name for infrastructure' }),
  ),
})

export type ByocInfrastructurePostRequest = Schema.Schema.Type<
  typeof ByocInfrastructurePostRequestSchema
>

export const ByocInfrastructureValidatePostRequestSchema = Schema.Struct({
  regionId: Schema.Literals([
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
  ]).annotate({ description: 'Region in which the BYOC infrastructure will be located' }),
  accountId: Schema.String.annotate({
    description:
      'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
    jsonSchemaExamples: ['123456789012'],
  }),
  availabilityZoneSuffixes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['a', 'b', 'c', 'd', 'e', 'f'])).annotate({
      description: 'List of availability zone suffixes',
    }),
  ),
  vpcCidrRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
      jsonSchemaExamples: ['10.0.0.0/16'],
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
      jsonSchemaExamples: ['ch-0a1b2c3d4e5f6789'],
    }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Azure only (required for Azure regions): Entra tenant ID of the subscription',
    }),
  ),
  servicePrincipalClientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
    }),
  ),
  vpcId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
      jsonSchemaExamples: ['vpc-0abc1234def567890'],
    }),
  ),
  privateSubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
    }),
  ),
  publicSubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'AWS BYO-VPC only: public subnet IDs (at most 6 entries)',
    }),
  ),
  gcpPodCidrRangeNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
    }),
  ),
  gcpSharedVpcHostProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
    }),
  ),
  tags: Schema.optionalKey(ByocInfrastructureTagsSchema),
  accessModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
    }),
  ),
  restrictedFacts: Schema.optionalKey(ByocRestrictedFactsSchema),
})

export type ByocInfrastructureValidatePostRequest = Schema.Schema.Type<
  typeof ByocInfrastructureValidatePostRequestSchema
>

export const ByocInfrastructureEnrollmentTokenPostRequestSchema = Schema.Struct({
  ttlSeconds: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(3600),
      Schema.isLessThanOrEqualTo(86400),
    ).annotate({
      description:
        'Lifetime of the token in seconds: whole minutes between 3600 and 86400. Omitted: four hours',
    }),
  ),
})

export type ByocInfrastructureEnrollmentTokenPostRequest = Schema.Schema.Type<
  typeof ByocInfrastructureEnrollmentTokenPostRequestSchema
>

export const ByocInfrastructurePatchRequestSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human readable name for infrastructure object' }),
  ),
  enablePrivateLink: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable or disable private link connectivity on the infrastructure. Disabling is rejected while any service in the organization has active private endpoints',
    }),
  ),
  gcpPscSubnetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GCP BYO-VPC only: customer-provided Private Service Connect NAT subnet name required to enable private link. Only accepted together with `enablePrivateLink: true`',
    }),
  ),
  enablePrivateLoadBalancer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable or disable the private (internal) load balancer of the infrastructure',
    }),
  ),
  enablePublicLoadBalancer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable or disable the public (internet-facing) load balancer of the infrastructure',
    }),
  ),
  tags: Schema.optionalKey(ByocInfrastructureTagsSchema),
})

export type ByocInfrastructurePatchRequest = Schema.Schema.Type<
  typeof ByocInfrastructurePatchRequestSchema
>

export const PublicQueryApiEndpointRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/\S/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Name of the Query API endpoint.' }),
  sql: Schema.String.check(
    Schema.isPattern(/\S/),
    Schema.makeFilter((input) => [...input].length <= 4194304, {
      expected: 'a string of at most 4194304 characters',
    }),
  ).annotate({ description: 'SQL executed by the endpoint.' }),
  database: Schema.String.check(Schema.isPattern(/\S/)).annotate({
    description: 'Database used by the Query API endpoint.',
  }),
  parameters: Schema.Record(Schema.String, Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed({})))
    .annotate({ description: 'Default query parameters.' }),
  apiKeyIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ),
  )
    .check(Schema.isMinLength(1))
    .annotate({ description: 'API key IDs allowed to call the endpoint.' }),
  roles: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  )
    .check(Schema.isMinLength(1))
    .annotate({ description: 'Database roles used by the endpoint.' }),
  allowedOrigins: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Origins allowed by the endpoint CORS policy.' }),
})

export type PublicQueryApiEndpointRequest = Schema.Schema.Type<
  typeof PublicQueryApiEndpointRequestSchema
>

export const PublicSavedQueryRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Name of the saved query.' }),
  sql: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4194304, {
      expected: 'a string of at most 4194304 characters',
    }),
  ).annotate({ description: 'Saved SQL query.' }),
  database: Schema.String.annotate({ description: 'Database used by the saved query.' }),
  parameters: Schema.Record(Schema.String, Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed({})))
    .annotate({ description: 'Default query parameters.' }),
})

export type PublicSavedQueryRequest = Schema.Schema.Type<typeof PublicSavedQueryRequestSchema>

export const UdfArgumentSchema = Schema.Struct({
  name: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
    description: 'Name of the argument. Required for Native and JSONEachRow formats.',
  }),
  type: Schema.String.annotate({ description: 'ClickHouse data type of the argument.' }),
})

export type UdfArgument = Schema.Schema.Type<typeof UdfArgumentSchema>

export const UdfCreateRequestSchema = Schema.Union([
  Schema.Struct({
    uploadId: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ).annotate({ description: 'Identifier of the uploaded source archive.' }),
    runtime: Schema.Literals(['python3.11', 'native']),
    arguments: Schema.Array(UdfArgumentSchema),
    returnType: Schema.String,
    returnName: Schema.Union([
      Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)),
      Schema.Null,
    ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
    commandReadTimeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(10000)),
    ),
    commandWriteTimeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(10000)),
    ),
    memoryLimitMib: Schema.Union([
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(1048576),
      ),
      Schema.Null,
    ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
    sendChunkHeader: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    deterministic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
    }),
    format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('TabSeparated'))),
    sandboxType: Schema.Literals(['basic', 'netenable']).pipe(
      Schema.withDecodingDefault(Effect.succeed('basic')),
    ),
    type: Schema.Literal('executable'),
    poolSize: Schema.Union([Schema.Null])
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({ description: 'Always null — an executable UDF has no command pool.' }),
    maxCommandExecutionTime: Schema.Union([
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
      Schema.Null,
    ]).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
    functionName: Schema.String.check(
      Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  }),
  Schema.Struct({
    uploadId: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ).annotate({ description: 'Identifier of the uploaded source archive.' }),
    runtime: Schema.Literals(['python3.11', 'native']),
    arguments: Schema.Array(UdfArgumentSchema),
    returnType: Schema.String,
    returnName: Schema.Union([
      Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)),
      Schema.Null,
    ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
    commandReadTimeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(10000)),
    ),
    commandWriteTimeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(10000)),
    ),
    memoryLimitMib: Schema.Union([
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(1048576),
      ),
      Schema.Null,
    ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
    sendChunkHeader: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    deterministic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
    }),
    format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('TabSeparated'))),
    sandboxType: Schema.Literals(['basic', 'netenable']).pipe(
      Schema.withDecodingDefault(Effect.succeed('basic')),
    ),
    type: Schema.Literal('executable_pool'),
    poolSize: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(3)),
    ),
    maxCommandExecutionTime: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(10)),
    ),
    functionName: Schema.String.check(
      Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  }),
])

export type UdfCreateRequest = Schema.Schema.Type<typeof UdfCreateRequestSchema>

export const UdfVersionCreateRequestSchema = Schema.Union([
  Schema.Struct({
    uploadId: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ).annotate({ description: 'Identifier of the uploaded source archive.' }),
    runtime: Schema.Literals(['python3.11', 'native']),
    arguments: Schema.Array(UdfArgumentSchema),
    returnType: Schema.String,
    returnName: Schema.Union([
      Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)),
      Schema.Null,
    ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
    commandReadTimeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(10000)),
    ),
    commandWriteTimeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(10000)),
    ),
    memoryLimitMib: Schema.Union([
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(1048576),
      ),
      Schema.Null,
    ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
    sendChunkHeader: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    deterministic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
    }),
    format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('TabSeparated'))),
    sandboxType: Schema.Literals(['basic', 'netenable']).pipe(
      Schema.withDecodingDefault(Effect.succeed('basic')),
    ),
    type: Schema.Literal('executable'),
    poolSize: Schema.Union([Schema.Null])
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({ description: 'Always null — an executable UDF has no command pool.' }),
    maxCommandExecutionTime: Schema.Union([
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
      Schema.Null,
    ]).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
  }),
  Schema.Struct({
    uploadId: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ).annotate({ description: 'Identifier of the uploaded source archive.' }),
    runtime: Schema.Literals(['python3.11', 'native']),
    arguments: Schema.Array(UdfArgumentSchema),
    returnType: Schema.String,
    returnName: Schema.Union([
      Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)),
      Schema.Null,
    ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
    commandReadTimeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(10000)),
    ),
    commandWriteTimeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(10000)),
    ),
    memoryLimitMib: Schema.Union([
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(1048576),
      ),
      Schema.Null,
    ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
    sendChunkHeader: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    deterministic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
    }),
    format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('TabSeparated'))),
    sandboxType: Schema.Literals(['basic', 'netenable']).pipe(
      Schema.withDecodingDefault(Effect.succeed('basic')),
    ),
    type: Schema.Literal('executable_pool'),
    poolSize: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(3)),
    ),
    maxCommandExecutionTime: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(10)),
    ),
  }),
])

export type UdfVersionCreateRequest = Schema.Schema.Type<typeof UdfVersionCreateRequestSchema>

export const PublicQueryApiEndpointListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ).annotate({ description: 'Unique ID of the Query API endpoint.' }),
    name: Schema.String.annotate({ description: 'Name of the Query API endpoint.' }),
    database: Schema.String.annotate({ description: 'Database used by the Query API endpoint.' }),
    apiKeyIds: Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
    ).annotate({ description: 'API key IDs allowed to call the endpoint.' }),
    roles: Schema.Array(Schema.String).annotate({
      description: 'Database roles used by the endpoint.',
    }),
    allowedOrigins: Schema.Array(Schema.String).annotate({
      description: 'Origins allowed by the endpoint CORS policy.',
    }),
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Public URL used to execute the endpoint.',
      jsonSchemaExamples: [
        'https://queries.clickhouse.cloud/run/00000000-0000-0000-0000-000000000000',
      ],
    }),
    ownerType: Schema.Literals(['user', 'queryApiEndpoint']).annotate({
      description:
        'Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'database',
        'apiKeyIds',
        'roles',
        'allowedOrigins',
        'url',
        'ownerType',
      ].includes(key),
    ),
  ),
)

export type PublicQueryApiEndpointListItem = Schema.Schema.Type<
  typeof PublicQueryApiEndpointListItemSchema
>

export const PublicQueryApiEndpointSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ).annotate({ description: 'Unique ID of the Query API endpoint.' }),
    name: Schema.String.annotate({ description: 'Name of the Query API endpoint.' }),
    sql: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4194304, {
        expected: 'a string of at most 4194304 characters',
      }),
    ).annotate({ description: 'SQL executed by the endpoint.' }),
    database: Schema.String.annotate({ description: 'Database used by the Query API endpoint.' }),
    parameters: Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Query parameters.',
    }),
    apiKeyIds: Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
    ).annotate({ description: 'API key IDs allowed to call the endpoint.' }),
    roles: Schema.Array(Schema.String).annotate({
      description: 'Database roles used by the endpoint.',
    }),
    allowedOrigins: Schema.Array(Schema.String).annotate({
      description: 'Origins allowed by the endpoint CORS policy.',
    }),
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Public URL used to execute the endpoint.',
      jsonSchemaExamples: [
        'https://queries.clickhouse.cloud/run/00000000-0000-0000-0000-000000000000',
      ],
    }),
    ownerType: Schema.Literals(['user', 'queryApiEndpoint']).annotate({
      description:
        'Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'sql',
        'database',
        'parameters',
        'apiKeyIds',
        'roles',
        'allowedOrigins',
        'url',
        'ownerType',
      ].includes(key),
    ),
  ),
)

export type PublicQueryApiEndpoint = Schema.Schema.Type<typeof PublicQueryApiEndpointSchema>

export const PublicSavedQueryListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ).annotate({ description: 'Unique ID of the saved query.' }),
    name: Schema.String.annotate({ description: 'Name of the saved query.' }),
    database: Schema.String.annotate({ description: 'Database used by the saved query.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'database'].includes(key)),
  ),
)

export type PublicSavedQueryListItem = Schema.Schema.Type<typeof PublicSavedQueryListItemSchema>

export const PublicSavedQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ).annotate({ description: 'Unique ID of the saved query.' }),
    name: Schema.String.annotate({ description: 'Name of the saved query.' }),
    sql: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4194304, {
        expected: 'a string of at most 4194304 characters',
      }),
    ).annotate({ description: 'Saved SQL query.' }),
    database: Schema.String.annotate({ description: 'Database used by the saved query.' }),
    parameters: Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Query parameters.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'sql', 'database', 'parameters'].includes(key),
    ),
  ),
)

export type PublicSavedQuery = Schema.Schema.Type<typeof PublicSavedQuerySchema>

export const UdfUploadSessionSchema = Schema.StructWithRest(
  Schema.Struct({
    uploadId: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ).annotate({ description: 'Identifier of the uploaded source archive.' }),
    uploadUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Presigned URL for uploading the source archive.',
    }),
    expiresAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Presigned-URL expiry timestamp.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['uploadId', 'uploadUrl', 'expiresAt'].includes(key)),
  ),
)

export type UdfUploadSession = Schema.Schema.Type<typeof UdfUploadSessionSchema>

export const UdfArgumentOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
      description: 'Name of the argument. Required for Native and JSONEachRow formats.',
    }),
    type: Schema.String.annotate({ description: 'ClickHouse data type of the argument.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'type'].includes(key))),
)

export type UdfArgumentOutput = Schema.Schema.Type<typeof UdfArgumentOutputSchema>

export const UdfSchema = Schema.StructWithRest(
  Schema.Struct({
    functionName: Schema.String.annotate({
      description: 'Name of the UDF. Unique within the organization.',
    }),
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
      description: 'Version number of the UDF.',
      jsonSchemaExamples: [1],
    }),
    status: Schema.Literals(['building', 'error', 'ready']).annotate({
      description: 'Build state of this UDF version.',
    }),
    runtime: Schema.Literals(['python3.11', 'native']).annotate({
      description: 'Runtime used to execute the UDF command.',
    }),
    type: Schema.Literals(['executable', 'executable_pool']).annotate({
      description: 'Executable UDF type.',
    }),
    arguments: Schema.Array(UdfArgumentOutputSchema).annotate({
      description: 'Arguments passed to the UDF command.',
    }),
    returnType: Schema.String.annotate({
      description: 'ClickHouse data type of the returned value.',
    }),
    returnName: Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Name of the returned value, or null when unnamed.',
    }),
    poolSize: Schema.Union([
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
      Schema.Null,
    ]).annotate({ description: 'Command pool size for executable_pool UDFs.' }),
    commandReadTimeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
      description: 'Command stdout read timeout in milliseconds.',
    }),
    commandWriteTimeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
      description: 'Command stdin write timeout in milliseconds.',
    }),
    maxCommandExecutionTime: Schema.Union([
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
      Schema.Null,
    ]).annotate({
      description: 'Maximum command execution time in seconds for executable_pool UDFs.',
    }),
    memoryLimitMib: Schema.Union([
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(1048576),
      ),
      Schema.Null,
    ])
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'Maximum memory, in MiB, available to each UDF sandbox process. Null uses the sandbox default.',
      }),
    sendChunkHeader: Schema.Boolean.annotate({
      description: 'Whether ClickHouse sends a row-count chunk header.',
    }),
    deterministic: Schema.Boolean.annotate({
      description: 'Whether ClickHouse may reuse cached query results for this UDF.',
    }),
    format: Schema.String.annotate({
      description: 'Input and output format used by the UDF command.',
    }),
    sandboxType: Schema.Literals(['basic', 'netenable']).annotate({
      description: 'Sandbox isolation level.',
    }),
    sandboxVersion: Schema.Literals(['v1', 'v2', 'v3']).annotate({
      description: 'Sandbox runtime version.',
    }),
    error: Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Build error, or null when no build error is present.',
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation timestamp.' }),
    updatedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last-update timestamp.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'functionName',
        'version',
        'status',
        'runtime',
        'type',
        'arguments',
        'returnType',
        'returnName',
        'poolSize',
        'commandReadTimeout',
        'commandWriteTimeout',
        'maxCommandExecutionTime',
        'memoryLimitMib',
        'sendChunkHeader',
        'deterministic',
        'format',
        'sandboxType',
        'sandboxVersion',
        'error',
        'createdAt',
        'updatedAt',
      ].includes(key),
    ),
  ),
)

export type Udf = Schema.Schema.Type<typeof UdfSchema>

export const UdfAttachmentSchema = Schema.StructWithRest(
  Schema.Struct({
    functionName: Schema.String.annotate({ description: 'Name of the UDF.' }),
    serviceId: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ).annotate({ description: 'ID of the attached service.' }),
    status: Schema.Literals([
      'deployed',
      'deprovisioning',
      'error',
      'provisioning',
      'standby',
    ]).annotate({ description: 'Current attachment lifecycle state.' }),
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
      description: 'Attached UDF version.',
      jsonSchemaExamples: [1],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['functionName', 'serviceId', 'status', 'version'].includes(key),
    ),
  ),
)

export type UdfAttachment = Schema.Schema.Type<typeof UdfAttachmentSchema>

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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(WhoamiSchema),
    }),
  ),
})

export const getV1OrganizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(OrganizationSchema)),
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum number of results returned in this page.',
        }),
      ),
      nextCursor: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
      ),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(OrganizationSchema),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(OrganizationPatchRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(OrganizationSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPrometheusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ filtered_metrics: Schema.optionalKey(Schema.String) }),
  ),
})

export const getV1OrganizationsOrganizationIdPrometheusDiscoveryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ filtered_metrics: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PrometheusDiscoveryTargetGroupSchema)),
})

export const getV1OrganizationsOrganizationIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(RBACRoleSchema)),
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum number of results returned in this page.',
        }),
      ),
      nextCursor: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
      ),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(RoleCreateRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(RBACRoleSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      roleId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(RBACRoleSchema),
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      roleId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      roleId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(RoleUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(RBACRoleSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdQuotasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(OrganizationQuotaSchema)),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdQuotasQuotaCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      quotaCode: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(OrganizationQuotaSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServiceProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region_id: Schema.optionalKey(Schema.String),
      byoc_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(ServiceProfileSchema)),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPreviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(PublicPreviewSchema)),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdPreviewsPreviewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      previewId: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicPreviewPatchRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(PublicPreviewSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(ServiceSchema)),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(ServicePostRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ServicePostResponseSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ServiceSchema),
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ServicePatchRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ServiceSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(PrivateEndpointConfigSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ServiceQueryAPIEndpointSchema),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(InstanceServiceQueryApiEndpointsPostRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ServiceQueryAPIEndpointSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ServiceStatePatchRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ServiceSchema),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdServicesServiceIdScalingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ServiceScalingPatchRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ServiceSchema),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScalingHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ServiceReplicaScalingPatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ServiceScalingPatchResponseSchema),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ServicePasswordPatchRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ServicePasswordPatchResponseSchema),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ServicPrivateEndpointePostRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(InstancePrivateEndpointSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdPrometheusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ filtered_metrics: Schema.optionalKey(Schema.String) }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ScalingScheduleSchema),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ScalingSchedulePostRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ScalingScheduleSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(UpgradeWindowSchema),
    }),
  ),
})

export const putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpgradeWindowPutRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(UpgradeWindowSchema),
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(JwtProviderSchema)),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(JwtProviderPostRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(JwtProviderSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        jwtProviderName: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(JwtProviderSchema),
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        jwtProviderName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(JwtProviderPutRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(JwtProviderSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        jwtProviderName: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ServiceClickhouseSettingsListSchema),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ServiceClickhouseSettingsPatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ServiceClickhouseSettingsPatchResponseSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ServiceClickhouseSettingsSchemaSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        settingName: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ServiceClickhouseSettingSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        settingName: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ServiceClickhouseSettingDeleteResponseSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(BackupSchema)),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        backupId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(BackupSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(SnapshotSchema)),
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum number of results returned in this page.',
        }),
      ),
      totalCount: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
      ),
      nextCursor: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
      ),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        snapshotId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(SnapshotSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(BackupConfigurationSchema),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(BackupConfigurationPatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(BackupConfigurationSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(SnapshotConfigurationSchema),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(SnapshotConfigurationPatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(SnapshotConfigurationSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ReplicaAwareRoutingSchema),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ReplicaAwareRoutingPatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ReplicaAwareRoutingSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(BackupBucketSchema),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(BackupBucketPostRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(BackupBucketSchema),
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(BackupBucketPatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(BackupBucketSchema),
      }),
    ),
  },
)

export const getV1OrganizationsOrganizationIdKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(ApiKeySchema)),
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum number of results returned in this page.',
        }),
      ),
      totalCount: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
      ),
      nextCursor: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
      ),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(ApiKeyPostRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ApiKeyPostResponseSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      keyId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ApiKeySchema),
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      keyId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      keyId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiKeyPatchRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ApiKeySchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(MemberSchema)),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      userId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(MemberSchema),
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      userId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      userId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(MemberPatchRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(MemberSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(InvitationSchema)),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(InvitationPostRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(InvitationSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      invitationId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(InvitationSchema),
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      invitationId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      to_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(ActivitySchema)),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdActivitiesActivityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      activityId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ActivitySchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(250))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      cursor: Schema.optionalKey(Schema.String),
      severity: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['warning'] })),
      type: Schema.optionalKey(Schema.String),
      resource_id: Schema.optionalKey(Schema.String),
      resource_type: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['service'] }),
      ),
      from_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2026-10-01T00:00:00Z'] }),
      ),
      to_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2026-10-08T00:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(NotificationSchema)),
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum number of results returned in this page.',
        }),
      ),
      nextCursor: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
      ),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdNotificationTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(NotificationTypeSchema)),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        userId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(250))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        cursor: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['service_backup_failed'] }),
        ),
        resource_id: Schema.optionalKey(Schema.String),
        resource_type: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['service'] }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(Schema.Array(NotificationSettingSchema)),
        limit: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum number of results returned in this page.',
          }),
        ),
        nextCursor: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          }),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        userId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(MemberNotificationSettingsPatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(MemberNotificationSettingsPatchResponseSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdUsageCostHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      to_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      filter: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(UsageCostSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdInferenceUsageCostHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      to_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(InferenceUsageCostSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdActiveBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ActiveBalancesSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdCreditBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(CreditBalancesSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(ClickPipeSchema)),
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum number of results returned in this page.',
        }),
      ),
      totalCount: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
      ),
      nextCursor: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
      ),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      serviceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClickPipePostRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ClickPipeSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickPipesServiceContextSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickPipeId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickPipeSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickPipeId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickPipeId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickPipePatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickPipeSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickPipeId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickPipeSettingsSchema),
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickPipeId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickPipeSettingsPutRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickPipeSettingsSchema),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscoveryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickPipeSchemaDiscoveryRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickPipeSchemaDiscoveryResponseSchema),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScalingHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickPipeId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickPipeScalingPatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickPipeSchema),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdStateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickPipeId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickPipeStatePatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickPipeSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickPipesCdcScalingSchema),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickPipesCdcScalingPatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickPipesCdcScalingSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(Schema.Array(ClickStackDashboardResponseSchema)),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackCreateDashboardRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackDashboardResponseSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackDashboardId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackDashboardResponseSchema),
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackDashboardId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackUpdateDashboardRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackDashboardResponseSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackDashboardId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackCreateDashboardRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackValidateDashboardResponseSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        tag: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 32, {
                    expected: 'a string of at most 32 characters',
                  }),
                ),
              ).check(Schema.isMaxLength(50)),
            ),
          ),
        ),
        search: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ),
        ),
        source: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['saved_search', 'tile', 'inline']))),
          ),
        ),
        state: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING']),
              ),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(Schema.Array(ClickStackAlertResponseSchema)),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackCreateAlertRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackAlertResponseSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(Schema.Array(ClickStackSourceSchema)),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackSourceSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackSourceSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackSourceId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackSourceSchema),
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackSourceId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackSourceSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackSourceSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackSourceId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackAlertId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackAlertResponseSchema),
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackAlertId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackUpdateAlertRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackAlertResponseSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackAlertId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackAlertId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackSilenceAlertRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackAlertResponseSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackAlertId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(Schema.Array(ClickStackWebhookSchema)),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackWebhookInputSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackWebhookSchema),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackWebhookInputSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackValidateWebhookResponseSchema),
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackWebhookId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackWebhookInputSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackWebhookSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackWebhookId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(Schema.Array(ClickStackRoleSchema)),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackCreateRoleRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackRoleSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackRoleId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackRoleSchema),
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackRoleId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackUpdateRoleRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackRoleSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackRoleId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(Schema.Array(ClickStackSavedSearchSchema)),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackSavedSearchInputSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackSavedSearchSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackSavedSearchId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackSavedSearchSchema),
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackSavedSearchId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ClickStackSavedSearchInputSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ClickStackSavedSearchSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        clickStackSavedSearchId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdPostgresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(PostgresServiceListItemSchema)),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdPostgresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(PostgresServicePostRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(PostgresServiceSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPrometheusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(PostgresServiceSchema),
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdPostgresPostgresIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PostgresServicePatchRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(PostgresServiceSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        postgresId: Schema.String.check(Schema.isUUID()),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredServiceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        postgresId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(PostgresServiceRestoreRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(PostgresServiceSchema),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PostgresServiceSetPasswordSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(PostgresServicePasswordResourceSchema),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PostgresServiceSetStateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(PostgresServiceSchema),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplicaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PostgresServiceReadReplicaRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(PostgresServiceSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(PostgresInstanceConfigSchema),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PostgresInstanceConfigSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(PostgresInstanceUpdateConfigResponseSchema),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PostgresInstanceConfigSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(PostgresInstanceUpdateConfigResponseSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      bucket_size_seconds: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(PostgresMetricsSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        postgresId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(PostgresPrivateEndpointSchema),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        postgresId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(PostgresPrivateEndpointPostRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(PostgresPrivateEndpointSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        postgresId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        postgresId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(PostgresPrivateEndpointPatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(PostgresPrivateEndpointSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(PostgresBackupSchema)),
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum number of results returned in this page.',
        }),
      ),
      totalCount: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
      ),
      nextCursor: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
      ),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        postgresId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        from_date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to_date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        db_name: Schema.optionalKey(Schema.String),
        db_user: Schema.optionalKey(Schema.String),
        db_operation: Schema.optionalKey(Schema.String),
        app: Schema.optionalKey(Schema.String),
        sort_by: Schema.Literals([
          'total_duration',
          'avg_duration',
          'call_count',
          'total_blks_read',
          'total_cpu_time',
          'error_count',
          'max_duration',
          'p50_duration',
          'p95_duration',
          'p99_duration',
          'total_rows',
          'total_shared_blks_hit',
          'total_wal_bytes',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('total_duration'))),
        sort_order: Schema.Literals(['asc', 'desc']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('desc')),
        ),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(Schema.Array(PostgresSlowQueryPatternSchema)),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        postgresId: Schema.String.check(Schema.isUUID()),
        queryId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        db_name: Schema.String,
        db_user: Schema.String,
        db_operation: Schema.String,
        app: Schema.optionalKey(Schema.String),
        timestamp: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(PostgresSlowQueryPatternDetailSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        postgresId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        from_date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to_date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        db_name: Schema.optionalKey(Schema.String),
        db_user: Schema.optionalKey(Schema.String),
        app: Schema.optionalKey(Schema.String),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(2000))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(Schema.Array(PostgresBlockingQuerySchema)),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isUUID()),
      postgresId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      body_contains: Schema.optionalKey(Schema.String),
      severity: Schema.optionalKey(
        Schema.Literals(['DEBUG', 'LOG', 'INFO', 'NOTICE', 'WARNING', 'ERROR', 'FATAL', 'PANIC']),
      ),
      sort_order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(2000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(Schema.Array(PostgresLogEntrySchema)),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPrivateEndpointConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ cloud_provider: Schema.String, region_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(OrganizationCloudRegionPrivateEndpointConfigSchema),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdByocInfrastructureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(ByocInfrastructurePostRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ByocConfigSchema),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdByocInfrastructureValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(ByocInfrastructureValidatePostRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
      ),
      requestId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique id assigned to every request. UUIDv4',
        }),
      ),
      result: Schema.optionalKey(ByocInfrastructureValidationSchema),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentTokenHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        byocInfrastructureId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ByocInfrastructureEnrollmentTokenPostRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ByocInfrastructureEnrollmentTokenSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        byocInfrastructureId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ByocInfrastructureDetailsSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        byocInfrastructureId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        byocInfrastructureId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ByocInfrastructurePatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ByocConfigSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        byocInfrastructureId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ByocInfrastructureProgressSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        byocInfrastructureId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ByocInfrastructureTagsResponseSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        byocInfrastructureId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ByocInfrastructurePrivateEndpointConfigSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        byocInfrastructureId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ByocCustomerAuthorizedAccessSchema),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        byocInfrastructureId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ByocCustomerAuthorizedAccessPatchRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ByocCustomerAuthorizedAccessSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(Schema.Array(ReversePrivateEndpointSchema)),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(CreateReversePrivateEndpointSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ReversePrivateEndpointSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        reversePrivateEndpointId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ReversePrivateEndpointSchema),
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        reversePrivateEndpointId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(Schema.isUUID()),
        serviceId: Schema.String.check(Schema.isUUID()),
        reversePrivateEndpointId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateReversePrivateEndpointSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
        ),
        requestId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique id assigned to every request. UUIDv4',
          }),
        ),
        result: Schema.optionalKey(ReversePrivateEndpointSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested organization.' }),
        serviceId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested service.' }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        cursor: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Cursor returned as `nextCursor` on the previous page.',
          }),
        ),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
          .annotate({
            description:
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          result: Schema.Array(PublicQueryApiEndpointListItemSchema).annotate({
            description: 'Active Query API endpoints for the service.',
          }),
          limit: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum number of results returned in this page.',
          }),
          totalCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
            description:
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          }),
          nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          }),
          status: Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code.',
            jsonSchemaExamples: [200],
          }),
          requestId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['result', 'limit', 'totalCount', 'nextCursor', 'status', 'requestId'].includes(key),
          ),
        ),
      ),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested organization.' }),
        serviceId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested service.' }),
      }),
    ),
    json: Schema.toStandardSchemaV1(PublicQueryApiEndpointRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          status: Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code.',
            jsonSchemaExamples: [201],
          }),
          requestId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          result: PublicQueryApiEndpointSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
        ),
      ),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested organization.' }),
        serviceId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested service.' }),
        endpointId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested Query API endpoint.' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          status: Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code.',
            jsonSchemaExamples: [200],
          }),
          requestId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          result: PublicQueryApiEndpointSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
        ),
      ),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested organization.' }),
        serviceId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested service.' }),
        endpointId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested Query API endpoint.' }),
      }),
    ),
    json: Schema.toStandardSchemaV1(PublicQueryApiEndpointRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          status: Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code.',
            jsonSchemaExamples: [200],
          }),
          requestId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          result: PublicQueryApiEndpointSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
        ),
      ),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested organization.' }),
        serviceId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested service.' }),
        endpointId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested Query API endpoint.' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          status: Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code.',
            jsonSchemaExamples: [200],
          }),
          requestId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
        ),
      ),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ).annotate({ description: 'ID of the requested organization.' }),
      serviceId: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ).annotate({ description: 'ID of the requested service.' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor returned as `nextCursor` on the previous page.',
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({
          description:
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        result: Schema.Array(PublicSavedQueryListItemSchema).annotate({
          description: 'Saved queries for the service.',
        }),
        limit: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum number of results returned in this page.',
        }),
        totalCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
        nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
        status: Schema.Number.check(Schema.isInt()).annotate({
          description: 'HTTP status code.',
          jsonSchemaExamples: [200],
        }),
        requestId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['result', 'limit', 'totalCount', 'nextCursor', 'status', 'requestId'].includes(key),
        ),
      ),
    ),
  ),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ).annotate({ description: 'ID of the requested organization.' }),
      serviceId: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ).annotate({ description: 'ID of the requested service.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicSavedQueryRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        status: Schema.Number.check(Schema.isInt()).annotate({
          description: 'HTTP status code.',
          jsonSchemaExamples: [201],
        }),
        requestId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: PublicSavedQuerySchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
      ),
    ),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested organization.' }),
        serviceId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested service.' }),
        queryId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested saved query.' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          status: Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code.',
            jsonSchemaExamples: [200],
          }),
          requestId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          result: PublicSavedQuerySchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
        ),
      ),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested organization.' }),
        serviceId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested service.' }),
        queryId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested saved query.' }),
      }),
    ),
    json: Schema.toStandardSchemaV1(PublicSavedQueryRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          status: Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code.',
            jsonSchemaExamples: [200],
          }),
          requestId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          result: PublicSavedQuerySchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
        ),
      ),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested organization.' }),
        serviceId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested service.' }),
        queryId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested saved query.' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          status: Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code.',
            jsonSchemaExamples: [200],
          }),
          requestId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
        ),
      ),
    ),
  })

export const postV1OrganizationsOrganizationIdUdfUploadsUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ).annotate({ description: 'ID of the requested organization.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        status: Schema.Number.check(Schema.isInt()).annotate({
          description: 'HTTP status code.',
          jsonSchemaExamples: [201],
        }),
        requestId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: UdfUploadSessionSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
      ),
    ),
  ),
})

export const getV1OrganizationsOrganizationIdUdfsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ).annotate({ description: 'ID of the requested organization.' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor returned as `nextCursor` on the previous page.',
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({
          description:
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        result: Schema.Array(UdfSchema).annotate({
          description: 'Latest version of each UDF in the organization.',
        }),
        limit: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum number of results returned in this page.',
        }),
        totalCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
        nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
        status: Schema.Number.check(Schema.isInt()).annotate({
          description: 'HTTP status code.',
          jsonSchemaExamples: [200],
        }),
        requestId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['result', 'limit', 'totalCount', 'nextCursor', 'status', 'requestId'].includes(key),
        ),
      ),
    ),
  ),
})

export const postV1OrganizationsOrganizationIdUdfsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ).annotate({ description: 'ID of the requested organization.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UdfCreateRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        status: Schema.Number.check(Schema.isInt()).annotate({
          description: 'HTTP status code.',
          jsonSchemaExamples: [201],
        }),
        requestId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: UdfSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
      ),
    ),
  ),
})

export const getV1OrganizationsOrganizationIdUdfsFunctionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ).annotate({ description: 'ID of the requested organization.' }),
      functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
        description: 'Name of the UDF.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        status: Schema.Number.check(Schema.isInt()).annotate({
          description: 'HTTP status code.',
          jsonSchemaExamples: [200],
        }),
        requestId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: UdfSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
      ),
    ),
  ),
})

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ).annotate({ description: 'ID of the requested organization.' }),
      functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
        description: 'Name of the UDF.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        status: Schema.Number.check(Schema.isInt()).annotate({
          description: 'HTTP status code.',
          jsonSchemaExamples: [200],
        }),
        requestId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
      ),
    ),
  ),
})

export const getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ).annotate({ description: 'ID of the requested organization.' }),
      functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
        description: 'Name of the UDF.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor returned as `nextCursor` on the previous page.',
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({
          description:
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        result: Schema.Array(UdfAttachmentSchema).annotate({
          description: 'Current service attachments for the UDF in this page.',
        }),
        limit: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum number of results returned in this page.',
        }),
        totalCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
        nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
        status: Schema.Number.check(Schema.isInt()).annotate({
          description: 'HTTP status code.',
          jsonSchemaExamples: [200],
        }),
        requestId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['result', 'limit', 'totalCount', 'nextCursor', 'status', 'requestId'].includes(key),
        ),
      ),
    ),
  ),
})

export const getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested organization.' }),
        functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
          description: 'Name of the UDF.',
        }),
        serviceId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested service.' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          status: Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code.',
            jsonSchemaExamples: [200],
          }),
          requestId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          result: UdfAttachmentSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
        ),
      ),
    ),
  })

export const putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested organization.' }),
        functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
          description: 'Name of the UDF.',
        }),
        serviceId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested service.' }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        version: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
            description: 'Version to attach. When omitted, the latest ready version is attached.',
            jsonSchemaExamples: [1],
          }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          status: Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code.',
            jsonSchemaExamples: [200],
          }),
          requestId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          result: UdfAttachmentSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
        ),
      ),
    ),
  })

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested organization.' }),
        functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
          description: 'Name of the UDF.',
        }),
        serviceId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested service.' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          status: Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code.',
            jsonSchemaExamples: [200],
          }),
          requestId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
        ),
      ),
    ),
  })

export const getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ).annotate({ description: 'ID of the requested organization.' }),
      functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
        description: 'Name of the UDF.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor returned as `nextCursor` on the previous page.',
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({
          description:
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        result: Schema.Array(UdfSchema).annotate({
          description: 'Versions of the UDF in this page.',
        }),
        limit: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum number of results returned in this page.',
        }),
        totalCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
        nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
        status: Schema.Number.check(Schema.isInt()).annotate({
          description: 'HTTP status code.',
          jsonSchemaExamples: [200],
        }),
        requestId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['result', 'limit', 'totalCount', 'nextCursor', 'status', 'requestId'].includes(key),
        ),
      ),
    ),
  ),
})

export const postV1OrganizationsOrganizationIdUdfsFunctionNameVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ).annotate({ description: 'ID of the requested organization.' }),
      functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
        description: 'Name of the UDF.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UdfVersionCreateRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        status: Schema.Number.check(Schema.isInt()).annotate({
          description: 'HTTP status code.',
          jsonSchemaExamples: [201],
        }),
        requestId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: UdfSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
      ),
    ),
  ),
})

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ).annotate({ description: 'ID of the requested organization.' }),
        functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
          description: 'Name of the UDF.',
        }),
        version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThan(0))
          .annotate({ description: 'Version number of the UDF.', jsonSchemaExamples: [1] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          status: Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code.',
            jsonSchemaExamples: [200],
          }),
          requestId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
        ),
      ),
    ),
  })
