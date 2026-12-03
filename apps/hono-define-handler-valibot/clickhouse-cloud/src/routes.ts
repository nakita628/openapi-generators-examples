import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceTagsV1Schema = v.pipe(
  v.object({
    key: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Tag key. Must be alphanumeric with dashes, underscores and dots.'),
    ),
    value: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]+$/), v.maxCodePoints(256)),
        v.description('Tag value. Must be alphanumeric with dashes, underscores and dots.'),
      ),
    ),
  }),
  v.metadata({ examples: [{ key: 'Environment', value: 'staging' }] }),
)

export type ResourceTagsV1 = v.InferOutput<typeof ResourceTagsV1Schema>

export const ScalingScheduleEntrySchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier for this schedule entry.'),
  ),
  name: v.pipe(v.string(), v.description('Human-readable label for this schedule entry.')),
  weekdays: v.pipe(
    v.pipe(v.array(v.pipe(v.number(), v.integer())), v.minLength(1)),
    v.description(
      'Days of the week this entry applies to. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
    ),
  ),
  startHourUtc: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
    v.description('UTC hour (0–23) when this entry becomes active (inclusive).'),
  ),
  endHourUtc: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
    v.description(
      'UTC hour (1–24) when this entry deactivates (exclusive). Must differ from startHourUtc. Set to 24 to end at midnight. Values less than startHourUtc create an overnight window spanning midnight.',
    ),
  ),
  autoscalingMode: v.pipe(
    v.picklist(['vertical', 'horizontal']),
    v.description(
      'Autoscaling mode for this entry. "vertical" runs a fixed replica count while memory scales; "horizontal" scales the replica count at a fixed per-replica memory. Defaults to "vertical" for entries persisted before the mode was exposed.',
    ),
  ),
  minReplicaMemoryGb: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Minimum memory per replica (Gb) during this window. A range in vertical; in horizontal it equals maxReplicaMemoryGb (memory is fixed while the replica count scales).',
      ),
    ),
  ),
  maxReplicaMemoryGb: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Maximum memory per replica (Gb) during this window. A range in vertical; in horizontal it equals minReplicaMemoryGb (memory is fixed while the replica count scales).',
      ),
    ),
  ),
  minReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Minimum number of replicas during this window. For a horizontal entry the replica count scales between minReplicas and maxReplicas; for a vertical entry minReplicas and maxReplicas are equal and report the fixed replica count (both omitted when the entry stored no count).',
      ),
    ),
  ),
  maxReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of replicas during this window. For a horizontal entry the replica count scales between minReplicas and maxReplicas; for a vertical entry minReplicas and maxReplicas are equal and report the fixed replica count (both omitted when the entry stored no count).',
      ),
    ),
  ),
  idleScaling: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether idle scaling is enabled during this window. Never true on a Gen 2 (v2-default) service.',
      ),
    ),
  ),
  idleTimeoutMinutes: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Idle timeout in minutes during this window.'),
    ),
  ),
  isActiveNow: v.pipe(
    v.boolean(),
    v.description(
      'Whether this entry is currently active. Scheduled times are indicative — actions are applied on a best-effort basis and may be delayed by a few minutes.',
    ),
  ),
})

export type ScalingScheduleEntry = v.InferOutput<typeof ScalingScheduleEntrySchema>

export const ScalingScheduleBaseConfigSchema = v.partial(
  v.object({
    autoscalingMode: v.pipe(
      v.picklist(['vertical', 'horizontal']),
      v.description(
        'Autoscaling mode applied when no schedule entry is active. "vertical" runs a fixed replica count while memory scales; "horizontal" scales the replica count at a fixed per-replica memory.',
      ),
    ),
    minReplicaMemoryGb: v.pipe(
      v.number(),
      v.description(
        'Minimum memory per replica (Gb) when no schedule entry is active. Absent for services that do not autoscale memory.',
      ),
    ),
    maxReplicaMemoryGb: v.pipe(
      v.number(),
      v.description(
        'Maximum memory per replica (Gb) when no schedule entry is active. Absent for services that do not autoscale memory.',
      ),
    ),
    minReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Minimum number of replicas when no schedule entry is active.'),
    ),
    maxReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of replicas when no schedule entry is active.'),
    ),
    idleScaling: v.pipe(
      v.boolean(),
      v.description('Whether idle scaling is enabled when no schedule entry is active.'),
    ),
    idleTimeoutMinutes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Idle timeout in minutes when no schedule entry is active.'),
    ),
  }),
)

export type ScalingScheduleBaseConfig = v.InferOutput<typeof ScalingScheduleBaseConfigSchema>

export const ScalingScheduleSchema = v.object({
  entries: v.pipe(v.array(ScalingScheduleEntrySchema), v.description('List of schedule entries.')),
  baseConfig: ScalingScheduleBaseConfigSchema,
  activeEntryId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'ID of the currently-active schedule entry. Absent when no entry is active and the base config is in effect.',
      ),
    ),
  ),
})

export type ScalingSchedule = v.InferOutput<typeof ScalingScheduleSchema>

export const ScalingScheduleEntryRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Human-readable label for this schedule entry.'),
    v.metadata({ examples: ['Business hours'] }),
  ),
  weekdays: v.pipe(
    v.pipe(v.array(v.pipe(v.number(), v.integer())), v.minLength(1)),
    v.description(
      'Days of the week this entry applies to. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
    ),
    v.metadata({ examples: [[1, 2, 3, 4, 5]] }),
  ),
  startHourUtc: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
    v.description('UTC hour (0–23) when this entry becomes active (inclusive).'),
    v.metadata({ examples: [9] }),
  ),
  endHourUtc: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
    v.description(
      'UTC hour (1–24) when this entry deactivates (exclusive). Must differ from startHourUtc. Set to 24 to end at midnight. Values less than startHourUtc create an overnight window spanning midnight.',
    ),
    v.metadata({ examples: [17] }),
  ),
  autoscalingMode: v.optional(
    v.pipe(
      v.picklist(['vertical', 'horizontal']),
      v.description(
        'Autoscaling mode for this entry. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
      ),
      v.metadata({ examples: ['vertical'] }),
    ),
  ),
  minReplicaMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
      v.description(
        'Minimum memory per replica (Gb). Optional for vertical entries — provide both bounds for a memory range, or omit both to inherit memory from the base scaling config. Required for horizontal (both bounds, equal to maxReplicaMemoryGb — memory is fixed while the replica count scales). The upper bound is tier-dependent (lower for non-paid organizations) and enforced when the entry is applied.',
      ),
      v.metadata({ examples: [16] }),
    ),
  ),
  maxReplicaMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
      v.description(
        'Maximum memory per replica (Gb). Optional for vertical entries — provide both bounds for a memory range, or omit both to inherit memory from the base scaling config. Required for horizontal (both bounds, equal to minReplicaMemoryGb — memory is fixed while the replica count scales). The upper bound is tier-dependent (lower for non-paid organizations) and enforced when the entry is applied.',
      ),
      v.metadata({ examples: [16] }),
    ),
  ),
  numReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'Fixed replica count for a vertical entry (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
  minReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in a horizontal entry (autoscalingMode "horizontal"); when autoscalingMode is omitted or "vertical", an equal band (minReplicas === maxReplicas) is instead an accepted vertical fixed count and needs no horizontal entitlement. Must be provided together with maxReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
      ),
      v.metadata({ examples: [2] }),
    ),
  ),
  maxReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in a horizontal entry (autoscalingMode "horizontal"); when autoscalingMode is omitted or "vertical", an equal band (minReplicas === maxReplicas) is instead an accepted vertical fixed count and needs no horizontal entitlement. Must be provided together with minReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
  idleScaling: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether idle scaling is enabled during this window. Cannot be true on a Gen 2 (v2-default) service.',
      ),
    ),
  ),
  idleTimeoutMinutes: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Idle timeout in minutes during this window.'),
    ),
  ),
})

export type ScalingScheduleEntryRequest = v.InferOutput<typeof ScalingScheduleEntryRequestSchema>

export const ScalingSchedulePostRequestSchema = v.object({
  entries: v.pipe(
    v.array(ScalingScheduleEntryRequestSchema),
    v.description('List of schedule entries. Pass an empty array to clear the schedule.'),
  ),
})

export type ScalingSchedulePostRequest = v.InferOutput<typeof ScalingSchedulePostRequestSchema>

export const CurrentScalingSchema = v.partial(
  v.object({
    effectiveAutoscalingMode: v.pipe(
      v.picklist(['vertical', 'horizontal']),
      v.description(
        'Autoscaling mode currently in effect on the running service. May diverge from the configured baseline mode while a schedule entry is active.',
      ),
    ),
    effectiveMinReplicaMemoryGb: v.pipe(
      v.number(),
      v.description(
        'Minimum memory per replica (Gb) currently applied to the running service. May diverge from the top-level `minReplicaMemoryGb` baseline while a schedule entry is active.',
      ),
    ),
    effectiveMaxReplicaMemoryGb: v.pipe(
      v.number(),
      v.description(
        'Maximum memory per replica (Gb) currently applied to the running service. May diverge from the top-level `maxReplicaMemoryGb` baseline while a schedule entry is active. Reflects the stored value: normally equal to `effectiveMinReplicaMemoryGb` in horizontal mode, but a legacy service stored with an unequal memory range reports the stored bounds as-is.',
      ),
    ),
    effectiveMinReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Minimum number of replicas currently applied to the running service. May diverge from the baseline while a schedule entry is active. Reflects the stored value: normally equal to `effectiveMaxReplicas` in vertical mode (a fixed replica count), but a legacy service stored with an unequal replica range reports the stored bounds as-is.',
      ),
    ),
    effectiveMaxReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of replicas currently applied to the running service. May diverge from the baseline while a schedule entry is active.',
      ),
    ),
    effectiveIdleScaling: v.pipe(
      v.boolean(),
      v.description(
        'Whether idle scaling is currently in effect on the service. May diverge from the top-level `idleScaling` baseline while a schedule entry is active.',
      ),
    ),
    effectiveIdleTimeoutMinutes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Idle timeout in minutes currently in effect on the service. May diverge from the top-level `idleTimeoutMinutes` baseline while a schedule entry is active.',
      ),
    ),
    activeEntryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'ID of the schedule entry whose values are currently applied to the service. Absent when no entry is active.',
      ),
    ),
  }),
)

export type CurrentScaling = v.InferOutput<typeof CurrentScalingSchema>

export const ServiceEndpointSchema = v.partial(
  v.object({
    protocol: v.pipe(
      v.picklist(['https', 'nativesecure', 'mysql']),
      v.description("Endpoint protocol: 'https', 'nativesecure', 'mysql'."),
      v.metadata({ examples: ['mysql'] }),
    ),
    host: v.pipe(v.string(), v.description('Service host name')),
    port: v.pipe(v.number(), v.description('Numeric port')),
    username: v.pipe(v.nullable(v.string()), v.description('Optional username for the endpoint')),
  }),
)

export type ServiceEndpoint = v.InferOutput<typeof ServiceEndpointSchema>

export const IpAccessListEntrySchema = v.partial(
  v.object({
    source: v.pipe(v.string(), v.description('IP or CIDR')),
    description: v.pipe(
      v.string(),
      v.description('Optional description of IPv4 address or IPv4 CIDR to allow access from'),
    ),
  }),
)

export type IpAccessListEntry = v.InferOutput<typeof IpAccessListEntrySchema>

export const ServiceSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique service ID.'),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description(
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
      ),
    ),
  ),
  provider: v.optional(
    v.pipe(v.picklist(['aws', 'gcp', 'azure']), v.description('Cloud provider')),
  ),
  region: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Service region.'),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Current state of the service.'),
    ),
  ),
  clickhouseVersion: v.optional(
    v.pipe(v.string(), v.description('ClickHouse version of the service.')),
  ),
  endpoints: v.optional(
    v.pipe(v.array(ServiceEndpointSchema), v.description('List of all service endpoints.')),
  ),
  tier: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production', 'dedicated_high_mem', 'dedicated_high_cpu', 'dedicated_standard', 'dedicated_standard_n2d_standard_4', 'dedicated_standard_n2d_standard_8', 'dedicated_standard_n2d_standard_32', 'dedicated_standard_n2d_standard_128', 'dedicated_standard_n2d_standard_32_16SSD', 'dedicated_standard_n2d_standard_64_24SSD'. Production services scale, Development are fixed size. Azure services don't support Development tier",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  minTotalMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(24), v.maxValue(1068), v.multipleOf(12)),
      v.description(
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      ),
      v.metadata({ examples: [48], deprecated: true }),
    ),
  ),
  maxTotalMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(24), v.maxValue(1068), v.multipleOf(12)),
      v.description(
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      ),
      v.metadata({ examples: [360], deprecated: true }),
    ),
  ),
  minReplicaMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
      v.description(
        'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
      ),
      v.metadata({ examples: [16] }),
    ),
  ),
  maxReplicaMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
      v.description(
        'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
      ),
      v.metadata({ examples: [120] }),
    ),
  ),
  numReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers. Present only when the service uses vertical autoscaling. For horizontal autoscaling, use minReplicas and maxReplicas instead.",
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
  minReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        'Minimum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  maxReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        'Maximum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
  autoscalingMode: v.pipe(
    v.picklist(['vertical', 'horizontal']),
    v.description(
      'Configured autoscaling mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory. This is the baseline configuration; the mode currently applied (which may differ while a schedule entry is active) is currentScaling.effectiveAutoscalingMode.',
    ),
    v.metadata({ examples: ['vertical'] }),
  ),
  replicaMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
      v.description(
        'Fixed memory per replica in Gb for horizontal autoscaling. Present only when the service uses horizontal autoscaling. Must be a multiple of 4, at least 8 Gb, and at most 120 Gb for non paid services or 356 Gb for paid services.',
      ),
      v.metadata({ examples: [32] }),
    ),
  ),
  idleScaling: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
      ),
    ),
  ),
  idleTimeoutMinutes: v.optional(
    v.pipe(
      v.number(),
      v.description('Set minimum idling timeout (in minutes). Must be >= 5 minutes.'),
    ),
  ),
  ipAccessList: v.optional(
    v.pipe(
      v.array(IpAccessListEntrySchema),
      v.description('List of IP addresses allowed to access the service'),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service creation timestamp. ISO-8601.'),
    ),
  ),
  encryptionKey: v.optional(
    v.pipe(v.string(), v.description('Optional customer provided disk encryption key')),
  ),
  encryptionAssumedRoleIdentifier: v.optional(
    v.pipe(v.string(), v.description('Optional role to use for disk encryption')),
  ),
  iamRole: v.optional(
    v.pipe(v.string(), v.description('IAM role used for accessing objects in s3')),
  ),
  privateEndpointIds: v.optional(
    v.pipe(v.array(v.string()), v.description('List of private endpoints')),
  ),
  availablePrivateEndpointIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('List of available private endpoints ids that can be attached to the service'),
    ),
  ),
  dataWarehouseId: v.optional(
    v.pipe(v.string(), v.description('Data warehouse containing this service')),
  ),
  isPrimary: v.optional(
    v.pipe(
      v.boolean(),
      v.description('True if this service is the primary service in the data warehouse'),
    ),
  ),
  isReadonly: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
      ),
    ),
  ),
  releaseChannel: v.optional(
    v.pipe(
      v.picklist(['slow', 'default', 'fast']),
      v.description(
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
      ),
    ),
  ),
  byocId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
      ),
    ),
  ),
  hasTransparentDataEncryption: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
      ),
    ),
  ),
  profile: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization.",
      ),
    ),
  ),
  transparentDataEncryptionKeyId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the Transparent Data Encryption key used for the service. This is only available if hasTransparentDataEncryption is true.',
      ),
    ),
  ),
  encryptionRoleId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the IAM role used for encryption. This is only available if hasTransparentDataEncryption is true.',
      ),
    ),
  ),
  complianceType: v.optional(
    v.pipe(
      v.picklist(['hipaa', 'pci']),
      v.description('Type of regulatory compliance for service.'),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.pipe(v.array(ResourceTagsV1Schema), v.maxLength(50)),
      v.description('Tags associated with the service.'),
    ),
  ),
  enableCoreDumps: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "True if the service's underline infra is enabled for collecting core dumps. This is an experimental feature",
      ),
    ),
  ),
  deletionProtection: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off.',
      ),
    ),
  ),
  scalingSchedule: v.optional(ScalingScheduleSchema),
  currentScaling: CurrentScalingSchema,
})

export type Service = v.InferOutput<typeof ServiceSchema>

export const PrivateEndpointConfigSchema = v.partial(
  v.object({
    endpointServiceId: v.pipe(
      v.string(),
      v.description(
        'Unique identifier of the interface endpoint you created in your VPC with the AWS(Service Name), GCP(Target Service) or AZURE (Private Link Service) resource',
      ),
    ),
    privateDnsHostname: v.pipe(
      v.string(),
      v.description('Private DNS Hostname of the VPC you created'),
    ),
  }),
)

export type PrivateEndpointConfig = v.InferOutput<typeof PrivateEndpointConfigSchema>

export const ServiceQueryAPIEndpointSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('The id of the service query endpoint')),
    openApiKeys: v.pipe(
      v.array(v.string()),
      v.description('List of OpenAPI keys that can access the service query endpoint'),
    ),
    roles: v.pipe(
      v.array(v.picklist(['sql_console_read_only', 'sql_console_admin'])),
      v.description('List of roles that can access the service query endpoint'),
    ),
    allowedOrigins: v.pipe(
      v.string(),
      v.description('The allowed origins as comma separated list of domains'),
    ),
  }),
)

export type ServiceQueryAPIEndpoint = v.InferOutput<typeof ServiceQueryAPIEndpointSchema>

export const ServiceEndpointChangeSchema = v.partial(
  v.object({
    protocol: v.pipe(
      v.literal('mysql'),
      v.description('Endpoint protocol'),
      v.metadata({ examples: ['mysql'] }),
    ),
    enabled: v.pipe(v.boolean(), v.description('Enable or disable the endpoint')),
  }),
)

export type ServiceEndpointChange = v.InferOutput<typeof ServiceEndpointChangeSchema>

export const BackupEncryptionConfigSchema = v.pipe(
  v.any(),
  v.description(
    'The `encryption_config.json` stored alongside this backup in your bucket, passed through unchanged. Supply the file contents verbatim rather than constructing this object — its shape is versioned and depends on your cloud provider. See [Export backups to your own cloud account](https://clickhouse.com/docs/cloud/manage/backups/export-backups-to-own-cloud-account) for what it contains.\n\nAccepted only for organizations enrolled in the private preview, and only when the backup is of a service that has transparent data encryption enabled. Such a restore always produces a service with transparent data encryption enabled, inherited from the source service.',
  ),
  v.metadata({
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
  }),
)

export type BackupEncryptionConfig = v.InferOutput<typeof BackupEncryptionConfigSchema>

export const IpAccessListPatchSchema = v.partial(
  v.object({
    add: v.pipe(
      v.array(IpAccessListEntrySchema),
      v.description('Elements to add. Executed after "remove" part is processed.'),
    ),
    remove: v.pipe(
      v.array(IpAccessListEntrySchema),
      v.description('Elements to remove. Executed before "add" part is processed.'),
    ),
  }),
)

export type IpAccessListPatch = v.InferOutput<typeof IpAccessListPatchSchema>

export const InstanceTagsPatchSchema = v.partial(
  v.object({
    add: v.pipe(
      v.pipe(v.array(ResourceTagsV1Schema), v.maxLength(50)),
      v.description('Elements to add. Executed after "remove" part is processed.'),
    ),
    remove: v.pipe(
      v.pipe(v.array(ResourceTagsV1Schema), v.maxLength(50)),
      v.description('Elements to remove. Executed before "add" part is processed.'),
    ),
  }),
)

export type InstanceTagsPatch = v.InferOutput<typeof InstanceTagsPatchSchema>

export const InstancePrivateEndpointsPatchSchema = v.partial(
  v.object({
    add: v.pipe(
      v.array(v.string()),
      v.description('Elements to add. Executed after "remove" part is processed.'),
    ),
    remove: v.pipe(
      v.array(v.string()),
      v.description('Elements to remove. Executed before "add" part is processed.'),
    ),
  }),
)

export type InstancePrivateEndpointsPatch = v.InferOutput<
  typeof InstancePrivateEndpointsPatchSchema
>

export const InstancePrivateEndpointSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Private endpoint identifier')),
    description: v.pipe(v.string(), v.description('Description of private endpoint')),
    cloudProvider: v.pipe(
      v.picklist(['gcp', 'aws', 'azure']),
      v.description('Cloud provider in which the private endpoint is lcoated'),
    ),
    region: v.pipe(
      v.picklist([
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
      ]),
      v.description('Region in which the private endpoint is located'),
    ),
  }),
)

export type InstancePrivateEndpoint = v.InferOutput<typeof InstancePrivateEndpointSchema>

export const OrganizationPrivateEndpointSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Private endpoint identifier')),
    description: v.pipe(v.string(), v.description('Description of private endpoint')),
    cloudProvider: v.pipe(
      v.picklist(['gcp', 'aws', 'azure']),
      v.description('Cloud provider in which the private endpoint is lcoated'),
    ),
    region: v.pipe(
      v.picklist([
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
      ]),
      v.description('Region in which the private endpoint is located'),
    ),
  }),
)

export type OrganizationPrivateEndpoint = v.InferOutput<typeof OrganizationPrivateEndpointSchema>

export const ByocConfigSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of the BYOC configuration')),
    state: v.pipe(
      v.string(),
      v.description(
        "State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready",
      ),
      v.metadata({ examples: ['infra-ready'] }),
    ),
    accountId: v.pipe(
      v.string(),
      v.description(
        'Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID',
      ),
      v.metadata({ examples: ['123456789012'] }),
    ),
    accountName: v.pipe(
      v.string(),
      v.description(
        'DEPRECATED. Use `accountId` instead. Cloud account ID the BYOC infrastructure is bound to',
      ),
      v.metadata({ deprecated: true }),
    ),
    regionId: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Region for which the BYOC has been configured and where it is possible to create services',
      ),
    ),
    cloudProvider: v.pipe(
      v.picklist(['gcp', 'aws', 'azure']),
      v.description('Cloud provider of the region'),
    ),
    displayName: v.pipe(v.string(), v.description('Human readable name for infrastructure')),
    accessModel: v.pipe(
      v.string(),
      v.description(
        'How ClickHouse reaches the infrastructure: `standard` through a management role in your account, or `restricted` through a connector you install in a cluster you own',
      ),
      v.metadata({ examples: ['standard'] }),
    ),
  }),
)

export type ByocConfig = v.InferOutput<typeof ByocConfigSchema>

export const ByocRestrictedFactsSchema = v.object({
  clusterName: v.pipe(v.string(), v.description('Name of the EKS cluster the connector runs in')),
  platformNodeGroup: v.optional(
    v.pipe(
      v.string(),
      v.description('Node group the platform components run on. Omitted: `system`'),
    ),
  ),
  availabilityZones: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'At least three distinct availability zones of the region. Omitted: the region default',
      ),
    ),
  ),
  namespacePrefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix of the namespace each service runs in. Must match the executor configuration. Omitted: `ns-`',
      ),
    ),
  ),
  executorRoleArn: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Direct image mode only (required there): IAM role of the connector executor, in `accountId`',
      ),
    ),
  ),
  nodeRoleArns: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Direct image mode only (required there): IAM roles of the cluster nodes, in `accountId`',
      ),
    ),
  ),
  imageMode: v.pipe(
    v.string(),
    v.description(
      'How the connector pulls platform images: `direct` from the ClickHouse registry, or `bundle` from `imageRegistry`',
    ),
    v.metadata({ examples: ['bundle'] }),
  ),
  imageRegistry: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Bundle image mode only (required there): OCI repository root holding the platform images',
      ),
    ),
  ),
  dataBucket: v.pipe(v.string(), v.description('S3 bucket services store data in')),
  backupBucket: v.pipe(v.string(), v.description('S3 bucket services store backups in')),
  storageRoleArn: v.pipe(
    v.string(),
    v.description('IAM role services assume to reach the buckets, in `accountId`'),
  ),
  scraperEndpoint: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Remote-write URL of the connector scraper. Required unless `enableMonitoring` is false',
      ),
      v.metadata({
        examples: [
          'http://clicklink-connector-scraper.clicklink.svc.cluster.local:9093/api/v1/write',
        ],
      }),
    ),
  ),
  enableMonitoring: v.optional(
    v.pipe(v.boolean(), v.description('Install the monitoring components. Default true')),
  ),
  enableSnapshotController: v.optional(
    v.pipe(v.boolean(), v.description('Install the volume snapshot controller. Default true')),
  ),
  enableAutoscaler: v.optional(
    v.pipe(v.boolean(), v.description('Install the ClickHouse autoscaler. Default false')),
  ),
})

export type ByocRestrictedFacts = v.InferOutput<typeof ByocRestrictedFactsSchema>

export const ByocConnectorComponentSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Connector component, e.g. scraper, executor or troubleshooter'),
      v.metadata({ examples: ['scraper'] }),
    ),
    state: v.pipe(v.string(), v.description('State the component last reported')),
    version: v.pipe(v.string(), v.description('Version the component last reported')),
    lastHeartbeatAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last heartbeat of the component. ISO-8601'),
    ),
  }),
)

export type ByocConnectorComponent = v.InferOutput<typeof ByocConnectorComponentSchema>

export const ByocConnectorSchema = v.partial(
  v.object({
    lastHeartbeatAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Last heartbeat of the connector. ISO-8601. Absent until the connector first reports',
      ),
    ),
    components: v.pipe(
      v.array(ByocConnectorComponentSchema),
      v.description('Components the connector reports on'),
    ),
    platformState: v.pipe(
      v.string(),
      v.description('State of the platform layer the connector installs'),
    ),
    platformDetail: v.pipe(
      v.string(),
      v.description('What you need to do when the platform layer waits on you'),
    ),
  }),
)

export type ByocConnector = v.InferOutput<typeof ByocConnectorSchema>

export const ByocInfrastructureEnrollmentTokenSchema = v.object({
  token: v.pipe(
    v.string(),
    v.description(
      'One-time token the connector enrolls with. It cannot be read again after this response',
    ),
  ),
  expiresAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the token expires. ISO-8601'),
  ),
})

export type ByocInfrastructureEnrollmentToken = v.InferOutput<
  typeof ByocInfrastructureEnrollmentTokenSchema
>

export const OrganizationCapabilitiesSchema = v.partial(
  v.object({
    snapshots: v.pipe(
      v.boolean(),
      v.description(
        'Whether the organization is eligible to enable snapshots on its primary services.',
      ),
    ),
  }),
)

export type OrganizationCapabilities = v.InferOutput<typeof OrganizationCapabilitiesSchema>

export const OrganizationSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique organization ID.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp the organization was created. ISO-8601.'),
    ),
    name: v.pipe(v.string(), v.description('Name of the organization.')),
    privateEndpoints: v.pipe(
      v.array(OrganizationPrivateEndpointSchema),
      v.description('List of private endpoints for organization'),
    ),
    byocConfig: v.pipe(
      v.array(ByocConfigSchema),
      v.description('BYOC configuration for the organization'),
    ),
    enableCoreDumps: v.pipe(
      v.boolean(),
      v.description(
        'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
      ),
    ),
    capabilities: OrganizationCapabilitiesSchema,
    knowledgeBasedAiSupportEnabled: v.pipe(
      v.boolean(),
      v.description(
        "Whether knowledge-based AI support, which answers support questions with an AI model trained on public documentation, is turned on in the organization's settings. Read-only.",
      ),
      v.metadata({ readOnly: true }),
    ),
    aiDataUseForProductImprovementEnabled: v.pipe(
      v.boolean(),
      v.description(
        "Whether the organization's settings allow AI inputs, outputs and related metadata to be used for product improvement and support. Read-only.",
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const OrganizationCloudRegionPrivateEndpointConfigSchema = v.partial(
  v.object({
    endpointServiceId: v.pipe(
      v.string(),
      v.description(
        'Unique identifier of the interface endpoint you created in your VPC with the AWS(Service Name) or GCP(Target Service) resource',
      ),
    ),
  }),
)

export type OrganizationCloudRegionPrivateEndpointConfig = v.InferOutput<
  typeof OrganizationCloudRegionPrivateEndpointConfigSchema
>

export const PrometheusDiscoveryLabelsSchema = v.pipe(
  v.partial(
    v.looseObject({
      __scheme__: v.pipe(
        v.string(),
        v.description('URL scheme Prometheus must scrape the target with.'),
      ),
      __metrics_path__: v.pipe(
        v.string(),
        v.description('Path of the per-service Prometheus metrics endpoint.'),
      ),
      __param_filtered_metrics: v.pipe(
        v.string(),
        v.description('Value passed as the filtered_metrics query parameter on each scrape.'),
      ),
      clickhouse_org_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Organization ID the service belongs to.'),
      ),
      clickhouse_service_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Service ID.'),
      ),
      clickhouse_discovery_service_name: v.pipe(v.string(), v.description('Service name.')),
      __meta_clickhouse_region: v.pipe(
        v.string(),
        v.description('Service region, for example `us-east-1`.'),
      ),
      __meta_clickhouse_provider: v.pipe(
        v.string(),
        v.description('Cloud provider, for example `aws`.'),
      ),
    }),
  ),
  v.check((input) =>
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
        ].includes(key) || v.safeParse(v.string(), value).success,
    ),
  ),
)

export type PrometheusDiscoveryLabels = v.InferOutput<typeof PrometheusDiscoveryLabelsSchema>

export const PrometheusDiscoveryTargetGroupSchema = v.partial(
  v.object({
    targets: v.pipe(
      v.array(v.string()),
      v.description('Host (and port) of the ClickHouse Cloud API.'),
    ),
    labels: PrometheusDiscoveryLabelsSchema,
  }),
)

export type PrometheusDiscoveryTargetGroup = v.InferOutput<
  typeof PrometheusDiscoveryTargetGroupSchema
>

export const OrganizationPatchPrivateEndpointSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Private endpoint identifier')),
    description: v.pipe(v.string(), v.description('Optional description of private endpoint')),
    cloudProvider: v.pipe(
      v.picklist(['gcp', 'aws', 'azure']),
      v.description('Cloud provider in which the private endpoint is lcoated'),
    ),
    region: v.pipe(
      v.picklist([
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
      ]),
      v.description('Region in which the private endpoint is located'),
    ),
  }),
)

export type OrganizationPatchPrivateEndpoint = v.InferOutput<
  typeof OrganizationPatchPrivateEndpointSchema
>

export const OrganizationPrivateEndpointsPatchSchema = v.partial(
  v.object({
    add: v.pipe(
      v.array(OrganizationPatchPrivateEndpointSchema),
      v.description(
        'DEPRECATED. Elements to add. Executed after "remove" part is processed. Please use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field instead to modify the private endpoints.',
      ),
      v.metadata({ deprecated: true }),
    ),
    remove: v.pipe(
      v.array(OrganizationPatchPrivateEndpointSchema),
      v.description('Elements to remove. Executed before "add" part is processed.'),
    ),
  }),
)

export type OrganizationPrivateEndpointsPatch = v.InferOutput<
  typeof OrganizationPrivateEndpointsPatchSchema
>

export const ByocInfrastructureTagsSchema = v.record(v.string(), v.string())

export type ByocInfrastructureTags = v.InferOutput<typeof ByocInfrastructureTagsSchema>

export const ByocInfrastructureValidationCheckSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Human readable name of the check'),
      v.metadata({ examples: ['Create EKS cluster'] }),
    ),
    action: v.pipe(
      v.string(),
      v.description('Cloud permission or action the check simulated'),
      v.metadata({ examples: ['eks:CreateCluster'] }),
    ),
    allowed: v.pipe(v.boolean(), v.description('Whether the account allowed the simulated action')),
    reason: v.pipe(
      v.string(),
      v.description('Cloud-provider detail for a denied check, e.g. an IAM decision reason'),
      v.metadata({ examples: ['implicitDeny'] }),
    ),
    group: v.pipe(
      v.string(),
      v.description(
        'Free-form grouping of related checks, e.g. base or vpc-write. Groupings may change as validations evolve',
      ),
    ),
  }),
)

export type ByocInfrastructureValidationCheck = v.InferOutput<
  typeof ByocInfrastructureValidationCheckSchema
>

export const ByocInfrastructureValidationSchema = v.partial(
  v.object({
    cloudProvider: v.pipe(
      v.picklist(['gcp', 'aws', 'azure']),
      v.description('Cloud provider of the requested region'),
    ),
    allPassed: v.pipe(v.boolean(), v.description('True when every check passed')),
    anyPassed: v.pipe(v.boolean(), v.description('True when at least one check passed')),
    supported: v.pipe(
      v.boolean(),
      v.description(
        'Whether preflight validation is implemented for the requested cloud and configuration. When false, an empty check list means nothing was verified rather than everything passed',
      ),
    ),
    checks: v.pipe(
      v.array(ByocInfrastructureValidationCheckSchema),
      v.description('Individual permission checks with their outcomes'),
    ),
  }),
)

export type ByocInfrastructureValidation = v.InferOutput<typeof ByocInfrastructureValidationSchema>

export const ByocInfrastructureTagsResponseSchema = v.object({ tags: ByocInfrastructureTagsSchema })

export type ByocInfrastructureTagsResponse = v.InferOutput<
  typeof ByocInfrastructureTagsResponseSchema
>

export const ByocInfrastructurePrivateEndpointConfigSchema = v.object({
  endpointName: v.pipe(
    v.string(),
    v.description(
      'Cloud-provider identifier of the private link endpoint service of the infrastructure: VPC endpoint service name on AWS, Private Service Connect service attachment on GCP, or Private Link service on Azure',
    ),
  ),
  privateDnsHostname: v.pipe(
    v.string(),
    v.description(
      'Private DNS hostname under which services of the infrastructure are reachable over private link',
    ),
  ),
})

export type ByocInfrastructurePrivateEndpointConfig = v.InferOutput<
  typeof ByocInfrastructurePrivateEndpointConfigSchema
>

export const ByocInfrastructureDetailsSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of the BYOC infrastructure')),
    state: v.pipe(
      v.string(),
      v.description(
        "State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready",
      ),
      v.metadata({ examples: ['infra-ready'] }),
    ),
    accountId: v.pipe(
      v.string(),
      v.description(
        'Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID',
      ),
      v.metadata({ examples: ['123456789012'] }),
    ),
    regionId: v.pipe(
      v.picklist([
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
      ]),
      v.description('Region the BYOC infrastructure is located in'),
    ),
    cloudProvider: v.pipe(
      v.picklist(['gcp', 'aws', 'azure']),
      v.description('Cloud provider of the region'),
    ),
    displayName: v.pipe(v.string(), v.description('Human readable name for infrastructure')),
    enablePrivateLink: v.pipe(
      v.boolean(),
      v.description('Whether private link connectivity is enabled on the infrastructure'),
    ),
    enablePrivateLoadBalancer: v.pipe(
      v.boolean(),
      v.description('Whether the private load balancer is enabled on the infrastructure'),
    ),
    enablePublicLoadBalancer: v.pipe(
      v.boolean(),
      v.description('Whether the public load balancer is enabled on the infrastructure'),
    ),
    vpcCidrRange: v.pipe(
      v.string(),
      v.description('CIDR range of the ClickHouse-managed VPC. Absent for BYO-VPC infrastructures'),
      v.metadata({ examples: ['10.0.0.0/16'] }),
    ),
    vpcAvailabilityZoneList: v.pipe(
      v.array(v.string()),
      v.description('Availability zones the infrastructure spans'),
      v.metadata({ examples: [['us-east-1a', 'us-east-1b', 'us-east-1c']] }),
    ),
    isByoVpc: v.pipe(
      v.boolean(),
      v.description(
        'True when the infrastructure runs in a customer-provided VPC (BYO-VPC) instead of a ClickHouse-managed one',
      ),
    ),
    byoVpcId: v.pipe(
      v.string(),
      v.description('Customer VPC ID or network name (BYO-VPC only)'),
      v.metadata({ examples: ['vpc-0abc1234def567890'] }),
    ),
    byoVpcPrivateSubnetIds: v.pipe(
      v.array(v.string()),
      v.description(
        'Customer private subnet IDs or names (BYO-VPC only; exactly one entry on GCP)',
      ),
    ),
    byoVpcPodCidrRangeNames: v.pipe(
      v.array(v.string()),
      v.description(
        'Secondary IP range names pinned for pod IPs (GCP BYO-VPC only). Absent when all secondary ranges are used',
      ),
    ),
    byoVpcSharedVpcHostProjectId: v.pipe(
      v.string(),
      v.description(
        'Shared VPC host project owning the VPC and subnet (GCP BYO-VPC only). Absent when the VPC lives in the service project',
      ),
    ),
    gcpPscSubnetId: v.pipe(
      v.string(),
      v.description(
        'Customer-provided Private Service Connect NAT subnet name configured for private link (GCP BYO-VPC only)',
      ),
    ),
    accessModel: v.pipe(
      v.string(),
      v.description(
        'Access model of the infrastructure: `standard` or `restricted`. With `restricted`, private link, load balancer and VPC fields are false or absent',
      ),
      v.metadata({ examples: ['standard'] }),
    ),
    restrictedFacts: ByocRestrictedFactsSchema,
    connector: ByocConnectorSchema,
  }),
)

export type ByocInfrastructureDetails = v.InferOutput<typeof ByocInfrastructureDetailsSchema>

type ByocInfrastructureProgressStageType = {
  name?: string | undefined
  status?: 'not_started' | 'pending' | 'waiting' | 'in_progress' | 'ready' | 'failed' | undefined
  updatedAt?: string | undefined
  message?: string | undefined
  subStages?: ByocInfrastructureProgressStageType[] | undefined
}

export const ByocInfrastructureProgressStageSchema: v.GenericSchema<ByocInfrastructureProgressStageType> =
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the provisioning stage or resource'),
        v.metadata({ examples: ['vpc'] }),
      ),
      status: v.pipe(
        v.picklist(['not_started', 'pending', 'waiting', 'in_progress', 'ready', 'failed']),
        v.description('Status of this stage'),
        v.metadata({ examples: ['ready'] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp the stage status last changed. ISO-8601'),
      ),
      message: v.pipe(
        v.string(),
        v.description('Human readable detail for the current status, e.g. an error message'),
      ),
      subStages: v.pipe(
        v.array(v.lazy(() => ByocInfrastructureProgressStageSchema)),
        v.description('Nested stages; leaf entries are individual cloud resources'),
      ),
    }),
  )

export type ByocInfrastructureProgressStage = v.InferOutput<
  typeof ByocInfrastructureProgressStageSchema
>

export const ByocInfrastructureProgressSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of the BYOC infrastructure')),
    status: v.pipe(
      v.picklist(['not_started', 'pending', 'waiting', 'in_progress', 'ready', 'failed']),
      v.description('Overall provisioning status of the infrastructure'),
      v.metadata({ examples: ['in_progress'] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp the overall status last changed. ISO-8601'),
    ),
    stages: v.pipe(
      v.array(ByocInfrastructureProgressStageSchema),
      v.description('Top-level provisioning stages with their nested resources'),
    ),
  }),
)

export type ByocInfrastructureProgress = v.InferOutput<typeof ByocInfrastructureProgressSchema>

export const RBACPolicyTagsSchema = v.partial(
  v.object({
    grants: v.pipe(
      v.array(v.string()),
      v.description('Optional list of database grants (e.g., database names)'),
    ),
    roleV2: v.pipe(
      v.picklist(['sql-console-readonly', 'sql-console-admin']),
      v.description('Optional SQL console role type'),
    ),
  }),
)

export type RBACPolicyTags = v.InferOutput<typeof RBACPolicyTagsSchema>

export const RBACPolicySchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Unique policy identifier')),
    roleId: v.pipe(v.string(), v.description('ID of the role this policy belongs to')),
    tenantId: v.pipe(v.string(), v.description('Tenant resource ID (e.g., organization/uuid)')),
    allowDeny: v.pipe(
      v.picklist(['ALLOW', 'DENY']),
      v.description('Whether this policy allows or denies access'),
    ),
    permissions: v.pipe(
      v.array(v.string()),
      v.description('List of permissions granted or denied by this policy'),
    ),
    resources: v.pipe(
      v.array(v.string()),
      v.description(
        'List of resource IDs this policy applies to (e.g., instance/uuid, instance/*)',
      ),
    ),
    tags: RBACPolicyTagsSchema,
  }),
)

export type RBACPolicy = v.InferOutput<typeof RBACPolicySchema>

export const RBACRoleSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Unique role identifier')),
    tenantId: v.pipe(v.string(), v.description('Tenant resource ID (e.g., organization/uuid)')),
    ownerId: v.pipe(v.string(), v.description('Owner resource ID (e.g., organization/uuid)')),
    name: v.pipe(v.string(), v.description('Name of the role')),
    type: v.pipe(
      v.picklist(['system', 'custom']),
      v.description('Whether this is a system role or a custom role'),
    ),
    actors: v.pipe(
      v.array(v.string()),
      v.description(
        'List of actor resource IDs assigned to this role (e.g., user/uuid, apiKey/uuid)',
      ),
    ),
    policies: v.pipe(
      v.array(RBACPolicySchema),
      v.description('List of policies associated with this role'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the role was created. ISO-8601.'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the role was last updated. ISO-8601.'),
    ),
  }),
)

export type RBACRole = v.InferOutput<typeof RBACRoleSchema>

export const RBACPolicyCreateRequestSchema = v.object({
  allowDeny: v.pipe(
    v.picklist(['ALLOW', 'DENY']),
    v.description('Whether this policy allows or denies access'),
  ),
  permissions: v.pipe(
    v.array(v.string()),
    v.description(
      'List of permissions to grant or deny (e.g., ["control-plane:organization:view"])',
    ),
  ),
  resources: v.pipe(
    v.array(v.string()),
    v.description(
      'List of resource IDs this policy applies to (e.g., ["instance/uuid", "instance/*"])',
    ),
  ),
  tags: v.optional(RBACPolicyTagsSchema),
})

export type RBACPolicyCreateRequest = v.InferOutput<typeof RBACPolicyCreateRequestSchema>

export const RoleCreateRequestSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the role')),
  actors: v.pipe(
    v.array(v.string()),
    v.description(
      'List of actor resource IDs to assign to this role (e.g., ["user/uuid", "apiKey/uuid"])',
    ),
  ),
  policies: v.pipe(
    v.array(RBACPolicyCreateRequestSchema),
    v.description('List of policies to create for this role'),
  ),
})

export type RoleCreateRequest = v.InferOutput<typeof RoleCreateRequestSchema>

export const RoleUpdateRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('New name for the role')),
    actors: v.pipe(
      v.array(v.string()),
      v.description('New list of actor resource IDs (replaces existing actors)'),
    ),
    policies: v.pipe(
      v.array(RBACPolicyCreateRequestSchema),
      v.description('New list of policies (replaces existing policies)'),
    ),
  }),
)

export type RoleUpdateRequest = v.InferOutput<typeof RoleUpdateRequestSchema>

export const UsageCostMetricsSchema = v.partial(
  v.object({
    storageCHC: v.pipe(
      v.number(),
      v.description(
        'Cost of storage in ClickHouse Credits (CHCs). Applies to dataWarehouse entities.',
      ),
    ),
    backupCHC: v.pipe(
      v.number(),
      v.description(
        'Cost of backup in ClickHouse Credits (CHCs). Applies to dataWarehouse entities.',
      ),
    ),
    computeCHC: v.pipe(
      v.number(),
      v.description(
        'Cost of compute in ClickHouse Credits (CHCs). Applies to service and clickpipe entities.',
      ),
    ),
    dataTransferCHC: v.pipe(
      v.number(),
      v.description(
        'Cost of data transfer in ClickHouse Credits (CHCs). Applies to clickpipe entities.',
      ),
    ),
    initialLoadCHC: v.pipe(
      v.number(),
      v.description(
        'Cost of initial load and resyncs in ClickHouse Credits (CHCs). Applies to clickpipe entities.',
      ),
    ),
    publicDataTransferCHC: v.pipe(
      v.number(),
      v.description(
        'Cost of data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
      ),
    ),
    interRegionTier1DataTransferCHC: v.pipe(
      v.number(),
      v.description(
        'Cost of tier1 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
      ),
    ),
    interRegionTier2DataTransferCHC: v.pipe(
      v.number(),
      v.description(
        'Cost of tier2 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
      ),
    ),
    interRegionTier3DataTransferCHC: v.pipe(
      v.number(),
      v.description(
        'Cost of tier3 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
      ),
    ),
    interRegionTier4DataTransferCHC: v.pipe(
      v.number(),
      v.description(
        'Cost of tier4 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
      ),
    ),
  }),
)

export type UsageCostMetrics = v.InferOutput<typeof UsageCostMetricsSchema>

export const UsageCostRecordSchema = v.partial(
  v.object({
    dataWarehouseId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the dataWarehouse this entity belongs to (or is).'),
    ),
    serviceId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'ID of the service this entity belongs to (or is). Set to null for dataWarehouse entities.',
      ),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date of the usage. ISO-8601 date, based on the UTC timezone.'),
    ),
    entityType: v.pipe(
      v.picklist(['datawarehouse', 'service', 'clickpipe']),
      v.description('Type of the entity.'),
    ),
    entityId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique ID of the entity.'),
    ),
    entityName: v.pipe(v.string(), v.description('Name of the entity.')),
    metrics: UsageCostMetricsSchema,
    totalCHC: v.pipe(
      v.number(),
      v.description('Total cost of usage in ClickHouse Credits (CHCs) for this entity.'),
    ),
    locked: v.pipe(
      v.boolean(),
      v.description(
        'When true, the record is immutable. Unlocked records are subject to change until locked.',
      ),
    ),
  }),
)

export type UsageCostRecord = v.InferOutput<typeof UsageCostRecordSchema>

export const UsageCostSchema = v.partial(
  v.object({
    grandTotalCHC: v.pipe(
      v.number(),
      v.description('Grand total cost of usage in ClickHouse Credits (CHCs).'),
    ),
    costs: v.pipe(
      v.array(UsageCostRecordSchema),
      v.description('List of daily, per-entity usage cost records.'),
    ),
  }),
)

export type UsageCost = v.InferOutput<typeof UsageCostSchema>

export const CustomPrivateDnsMappingSchema = v.partial(
  v.object({
    privateDnsName: v.pipe(
      v.string(),
      v.description(
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
      ),
      v.metadata({ examples: ['*.my-service.example.com'] }),
    ),
    targetId: v.pipe(
      v.string(),
      v.description(
        'Optional DNS target ID. For VPC_RESOURCE, it is the CHILD resource configuration ID (rcfg-…), or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, it is an AWS availability zone ID (for example use1-az1, not the zone name us-east-1a) that the endpoint service offers and ClickPipes supports in the region; if the endpoint is not in that zone yet, ClickPipes adds the zone to the endpoint. Cross-region VPC endpoint services reject targetId. Not supported for other endpoint types. Set it at create time to route a custom DNS name to that target. If the target is not reported in dnsTargets yet, the mapping is not served until it appears; it does not fall back to the default target. If omitted, the default target is used. For VPC_RESOURCE, once dnsTargets is non-empty, adding or changing a targetId requires an ID in that list; unchanged target IDs are not re-checked.',
      ),
      v.metadata({ examples: ['rcfg-097648d8068504966'] }),
    ),
  }),
)

export type CustomPrivateDnsMapping = v.InferOutput<typeof CustomPrivateDnsMappingSchema>

export const ReversePrivateEndpointPrivateDnsMappingSchema = v.partial(
  v.object({
    privateDnsName: v.pipe(
      v.string(),
      v.description('Provider private DNS name reported by the Reverse Private Endpoint.'),
      v.metadata({ examples: ['my-service.example.com'] }),
    ),
    internalDnsName: v.pipe(
      v.string(),
      v.description('Internal DNS target for the provider private DNS name.'),
      v.metadata({
        examples: [
          'vpce-0123456789abcdef0-abcdefg.vpce-svc-0123456789abcdef0.us-east-1.vpce.amazonaws.com',
        ],
      }),
    ),
  }),
)

export type ReversePrivateEndpointPrivateDnsMapping = v.InferOutput<
  typeof ReversePrivateEndpointPrivateDnsMappingSchema
>

export const ReversePrivateEndpointDnsTargetSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'DNS target ID. For VPC_RESOURCE, the associated CHILD resource configuration ID, or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, the AWS availability zone ID of the zonal endpoint DNS name.',
      ),
      v.metadata({ examples: ['rcfg-097648d8068504966'] }),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        "DNS target kind. Current values: 'RESOURCE_CONFIGURATION', 'AVAILABILITY_ZONE'. RESOURCE_CONFIGURATION is used for VPC_RESOURCE targets and AVAILABILITY_ZONE for VPC_ENDPOINT_SERVICE zonal targets. New kinds may be added, so clients must accept unknown values.",
      ),
      v.metadata({ examples: ['RESOURCE_CONFIGURATION'] }),
    ),
    internalDnsName: v.pipe(
      v.string(),
      v.description(
        'Internal DNS name currently reported for this target. To select a target for a custom private DNS mapping, use its id as targetId.',
      ),
      v.metadata({
        examples: [
          'vpce-052ef252671124ada.rcfg-097648d8068504966.4232ccc.vpc-lattice-rsc.us-east-1.on.aws',
        ],
      }),
    ),
  }),
)

export type ReversePrivateEndpointDnsTarget = v.InferOutput<
  typeof ReversePrivateEndpointDnsTargetSchema
>

export const CreateReversePrivateEndpointSchema = v.object({
  description: v.pipe(
    v.string(),
    v.description('Reverse private endpoint description. Maximum length is 255 characters.'),
    v.metadata({ examples: ['My reverse private endpoint'] }),
  ),
  type: v.pipe(
    v.picklist([
      'VPC_ENDPOINT_SERVICE',
      'VPC_RESOURCE',
      'MSK_MULTI_VPC',
      'GCP_PSC_SERVICE_ATTACHMENT',
    ]),
    v.description('Reverse private endpoint type.'),
    v.metadata({ examples: ['VPC_ENDPOINT_SERVICE'] }),
  ),
  vpcEndpointServiceName: v.optional(
    v.pipe(
      v.string(),
      v.description('VPC endpoint service name.'),
      v.metadata({ examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567'] }),
    ),
  ),
  vpcResourceConfigurationId: v.optional(
    v.pipe(
      v.string(),
      v.description('VPC resource configuration ID. Required for VPC_RESOURCE type.'),
      v.metadata({ examples: ['rcfg-12345678901234567'] }),
    ),
  ),
  vpcResourceShareArn: v.optional(
    v.pipe(
      v.string(),
      v.description('VPC resource share ARN. Required for VPC_RESOURCE type.'),
      v.metadata({
        examples: ['arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567'],
      }),
    ),
  ),
  mskClusterArn: v.optional(
    v.pipe(
      v.string(),
      v.description('MSK cluster ARN. Required for MSK_MULTI_VPC type.'),
      v.metadata({
        examples: [
          'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
        ],
      }),
    ),
  ),
  mskAuthentication: v.optional(
    v.pipe(
      v.picklist(['SASL_IAM', 'SASL_SCRAM']),
      v.description('MSK cluster authentication type. Required for MSK_MULTI_VPC type.'),
      v.metadata({ examples: ['SASL_IAM'] }),
    ),
  ),
  gcpServiceAttachment: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
      ),
      v.metadata({
        examples: ['projects/my-project/regions/us-central1/serviceAttachments/my-service'],
      }),
    ),
  ),
  customPrivateDnsMappings: v.optional(
    v.pipe(
      v.array(CustomPrivateDnsMappingSchema),
      v.description(
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
      ),
      v.metadata({
        examples: [
          [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
        ],
      }),
    ),
  ),
})

export type CreateReversePrivateEndpoint = v.InferOutput<typeof CreateReversePrivateEndpointSchema>

export const UpdateReversePrivateEndpointSchema = v.partial(
  v.object({
    customPrivateDnsMappings: v.pipe(
      v.array(CustomPrivateDnsMappingSchema),
      v.description(
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
      ),
      v.metadata({
        examples: [
          [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
        ],
      }),
    ),
  }),
)

export type UpdateReversePrivateEndpoint = v.InferOutput<typeof UpdateReversePrivateEndpointSchema>

export const ReversePrivateEndpointSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('Reverse private endpoint description. Maximum length is 255 characters.'),
      v.metadata({ examples: ['My reverse private endpoint'] }),
    ),
    type: v.pipe(
      v.picklist([
        'VPC_ENDPOINT_SERVICE',
        'VPC_RESOURCE',
        'MSK_MULTI_VPC',
        'GCP_PSC_SERVICE_ATTACHMENT',
      ]),
      v.description('Reverse private endpoint type.'),
      v.metadata({ examples: ['VPC_ENDPOINT_SERVICE'] }),
    ),
    vpcEndpointServiceName: v.pipe(
      v.nullable(v.string()),
      v.description('VPC endpoint service name.'),
      v.metadata({ examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567'] }),
    ),
    vpcResourceConfigurationId: v.pipe(
      v.nullable(v.string()),
      v.description('VPC resource configuration ID. Required for VPC_RESOURCE type.'),
      v.metadata({ examples: ['rcfg-12345678901234567'] }),
    ),
    vpcResourceShareArn: v.pipe(
      v.nullable(v.string()),
      v.description('VPC resource share ARN. Required for VPC_RESOURCE type.'),
      v.metadata({
        examples: ['arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567'],
      }),
    ),
    mskClusterArn: v.pipe(
      v.nullable(v.string()),
      v.description('MSK cluster ARN. Required for MSK_MULTI_VPC type.'),
      v.metadata({
        examples: [
          'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
        ],
      }),
    ),
    mskAuthentication: v.pipe(
      v.nullable(v.picklist(['SASL_IAM', 'SASL_SCRAM'])),
      v.description('MSK cluster authentication type. Required for MSK_MULTI_VPC type.'),
      v.metadata({ examples: ['SASL_IAM'] }),
    ),
    gcpServiceAttachment: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
      ),
      v.metadata({
        examples: ['projects/my-project/regions/us-central1/serviceAttachments/my-service'],
      }),
    ),
    customPrivateDnsMappings: v.pipe(
      v.array(CustomPrivateDnsMappingSchema),
      v.description(
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
      ),
      v.metadata({
        examples: [
          [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
        ],
      }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Reverse private endpoint ID.'),
      v.metadata({ examples: ['12345678-1234-1234-1234-123456789012'] }),
    ),
    serviceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ClickHouse service ID reverse private endpoint is associated with.'),
      v.metadata({ examples: ['12345678-1234-1234-1234-123456789012'] }),
    ),
    endpointId: v.pipe(
      v.string(),
      v.description('Reverse private endpoint endpoint ID.'),
      v.metadata({ examples: ['vpce-12345678901234567'] }),
    ),
    dnsNames: v.pipe(
      v.array(v.string()),
      v.description('Reverse private endpoint internal DNS names.'),
      v.metadata({
        examples: [['vpce-12345678901234567-abcdefg.execute-api.us-east-1.vpce.amazonaws.com']],
      }),
    ),
    privateDnsNames: v.pipe(
      v.array(v.string()),
      v.description('Reverse private endpoint private DNS names.'),
      v.metadata({
        examples: [['vpce-12345678901234567-abcdefg.execute-api.us-east-1.vpce.amazonaws.com']],
      }),
    ),
    privateDnsMappings: v.pipe(
      v.array(ReversePrivateEndpointPrivateDnsMappingSchema),
      v.description(
        'Read-only provider private DNS names and their internal DNS targets reported by the Reverse Private Endpoint. For VPC_RESOURCE, this list can be empty when CHILD resources have no provider private DNS.',
      ),
      v.metadata({
        examples: [
          [{ privateDnsName: 'my-service.example.com', internalDnsName: 'internal.example.com' }],
        ],
      }),
    ),
    dnsTargets: v.pipe(
      v.array(ReversePrivateEndpointDnsTargetSchema),
      v.description(
        'Read-only DNS targets the Reverse Private Endpoint currently reports. For VPC_RESOURCE, there is one RESOURCE_CONFIGURATION target per resource configuration association, identified by its CHILD resource configuration ID, or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, there is one AVAILABILITY_ZONE target per zonal endpoint DNS name, identified by its AWS availability zone ID; the regional DNS name is the default target and is not listed. Cross-region VPC endpoint services report no AVAILABILITY_ZONE targets. Other endpoint types report an empty list. Targets can appear over time; a custom mapping with a targetId that is not reported yet is not served until it appears.',
      ),
      v.metadata({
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
    status: v.pipe(
      v.picklist([
        'Unknown',
        'Provisioning',
        'Deleting',
        'Ready',
        'Failed',
        'PendingAcceptance',
        'Rejected',
        'Expired',
      ]),
      v.description('Reverse private endpoint status.'),
      v.metadata({ examples: ['Ready'] }),
    ),
  }),
)

export type ReversePrivateEndpoint = v.InferOutput<typeof ReversePrivateEndpointSchema>

export const PLAINSchema = v.partial(
  v.object({
    username: v.pipe(
      v.string(),
      v.description('Database username.'),
      v.metadata({ examples: ['postgres_user'] }),
    ),
    password: v.pipe(
      v.string(),
      v.description('Database password.'),
      v.metadata({ examples: ['your_secure_password'] }),
    ),
  }),
)

export type PLAIN = v.InferOutput<typeof PLAINSchema>

export const MskIamUserSchema = v.partial(
  v.object({
    accessKeyId: v.pipe(v.string(), v.description('IAM access key ID.')),
    secretKey: v.pipe(v.string(), v.description('IAM secret key.')),
  }),
)

export type MskIamUser = v.InferOutput<typeof MskIamUserSchema>

export const ServiceAccountSchema = v.object({
  serviceAccountFile: v.pipe(
    v.string(),
    v.description('Google Cloud service account JSON key file content, base64 encoded.'),
  ),
})

export type ServiceAccount = v.InferOutput<typeof ServiceAccountSchema>

export const ClickPipeKafkaOffsetSchema = v.partial(
  v.object({
    strategy: v.pipe(
      v.picklist(['from_beginning', 'from_latest', 'from_timestamp']),
      v.description('Offset strategy.'),
    ),
    timestamp: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A minute precision UTC timestamp to start from. Required for "from_timestamp" strategy.',
      ),
      v.metadata({ examples: ['2021-01-01T00:00'] }),
    ),
  }),
)

export type ClickPipeKafkaOffset = v.InferOutput<typeof ClickPipeKafkaOffsetSchema>

export const ClickPipeKafkaConfluentSchemaRegistrySchema = v.object({
  type: v.optional(
    v.pipe(
      v.literal('confluent'),
      v.description(
        "Type of the schema registry. Defaults to 'confluent' (a Confluent-compatible REST registry).",
      ),
    ),
  ),
  url: v.pipe(
    v.string(),
    v.description('Schema URL. HTTPS required.'),
    v.metadata({
      examples: ['https://psrc-aa00.us-east-2.aws.confluent.cloud/schemas/ids/100004'],
    }),
  ),
  authentication: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Authentication type of the schema registry. One of 'PLAIN', 'CLIENT_CREDENTIALS'. PLAIN uses a username and password. CLIENT_CREDENTIALS uses the OAuth2 client credentials flow.",
      ),
      v.metadata({ examples: ['PLAIN'] }),
    ),
  ),
  caCertificate: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description("PEM encoded CA certificates to validate the schema registry's certificate."),
    ),
  ),
  tokenUrl: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'OAuth2 token endpoint. HTTPS required. Required when authentication is CLIENT_CREDENTIALS.',
      ),
      v.metadata({ examples: ['https://auth.example.com/oauth2/v1/token'] }),
    ),
  ),
  scope: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Space-separated OAuth2 scopes to request. Only used when authentication is CLIENT_CREDENTIALS.',
      ),
      v.metadata({ examples: ['schema_registry'] }),
    ),
  ),
  audience: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'OAuth2 audience to request. Only used when authentication is CLIENT_CREDENTIALS.',
      ),
      v.metadata({ examples: ['https://schema-registry.example.com'] }),
    ),
  ),
})

export type ClickPipeKafkaConfluentSchemaRegistry = v.InferOutput<
  typeof ClickPipeKafkaConfluentSchemaRegistrySchema
>

export const ClickPipeKafkaGlueSchemaRegistrySchema = v.object({
  type: v.pipe(
    v.literal('glue'),
    v.description(
      "Type of the schema registry. Use 'glue' for the AWS Glue Schema Registry, which authenticates with IAM instead of credentials.",
    ),
  ),
  glueRegion: v.pipe(
    v.string(),
    v.description('AWS region of the Glue Schema Registry.'),
    v.metadata({ examples: ['us-east-1'] }),
  ),
  glueRegistryName: v.pipe(
    v.string(),
    v.description('Name of the Glue Schema Registry.'),
    v.metadata({ examples: ['my-registry'] }),
  ),
  glueRoleArn: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'IAM role to assume for Glue Schema Registry access. Defaults to the iamRole of the Kafka source, so it is required when the source does not authenticate with IAM. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyGlueRegistryRole'] }),
    ),
  ),
})

export type ClickPipeKafkaGlueSchemaRegistry = v.InferOutput<
  typeof ClickPipeKafkaGlueSchemaRegistrySchema
>

export const ClickPipeKafkaSchemaRegistrySchema = v.union([
  ClickPipeKafkaConfluentSchemaRegistrySchema,
  ClickPipeKafkaGlueSchemaRegistrySchema,
])

export type ClickPipeKafkaSchemaRegistry = v.InferOutput<typeof ClickPipeKafkaSchemaRegistrySchema>

export const ClickPipeKafkaSchemaRegistryCredentialsSchema = v.object({
  username: v.pipe(v.string(), v.description('Username for the schema registry.')),
  password: v.pipe(v.string(), v.description('Password for the schema registry.')),
})

export type ClickPipeKafkaSchemaRegistryCredentials = v.InferOutput<
  typeof ClickPipeKafkaSchemaRegistryCredentialsSchema
>

export const ClickPipeKafkaSchemaRegistryClientCredentialsSchema = v.object({
  clientId: v.pipe(v.string(), v.description('OAuth2 client ID for the schema registry.')),
  clientSecret: v.pipe(v.string(), v.description('OAuth2 client secret for the schema registry.')),
})

export type ClickPipeKafkaSchemaRegistryClientCredentials = v.InferOutput<
  typeof ClickPipeKafkaSchemaRegistryClientCredentialsSchema
>

export const ClickPipeMutateKafkaConfluentSchemaRegistrySchema = v.object({
  type: v.optional(
    v.pipe(
      v.literal('confluent'),
      v.description(
        "Type of the schema registry. Defaults to 'confluent' (a Confluent-compatible REST registry).",
      ),
    ),
  ),
  url: v.pipe(
    v.string(),
    v.description('Schema URL. HTTPS required.'),
    v.metadata({
      examples: ['https://psrc-aa00.us-east-2.aws.confluent.cloud/schemas/ids/100004'],
    }),
  ),
  authentication: v.pipe(
    v.string(),
    v.description(
      "Authentication type of the schema registry. One of 'PLAIN', 'CLIENT_CREDENTIALS'. PLAIN uses a username and password. CLIENT_CREDENTIALS uses the OAuth2 client credentials flow.",
    ),
    v.metadata({ examples: ['PLAIN'] }),
  ),
  caCertificate: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description("PEM encoded CA certificates to validate the schema registry's certificate."),
    ),
  ),
  tokenUrl: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'OAuth2 token endpoint. HTTPS required. Required when authentication is CLIENT_CREDENTIALS.',
      ),
      v.metadata({ examples: ['https://auth.example.com/oauth2/v1/token'] }),
    ),
  ),
  scope: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Space-separated OAuth2 scopes to request. Only used when authentication is CLIENT_CREDENTIALS.',
      ),
      v.metadata({ examples: ['schema_registry'] }),
    ),
  ),
  audience: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'OAuth2 audience to request. Only used when authentication is CLIENT_CREDENTIALS.',
      ),
      v.metadata({ examples: ['https://schema-registry.example.com'] }),
    ),
  ),
  credentials: v.pipe(
    v.union([
      ClickPipeKafkaSchemaRegistryCredentialsSchema,
      ClickPipeKafkaSchemaRegistryClientCredentialsSchema,
    ]),
    v.description(
      'Credentials for the schema registry. Use a username and password for PLAIN, or a client ID and secret for CLIENT_CREDENTIALS.',
    ),
  ),
})

export type ClickPipeMutateKafkaConfluentSchemaRegistry = v.InferOutput<
  typeof ClickPipeMutateKafkaConfluentSchemaRegistrySchema
>

export const ClickPipeMutateKafkaSchemaRegistrySchema = v.union([
  ClickPipeMutateKafkaConfluentSchemaRegistrySchema,
  ClickPipeKafkaGlueSchemaRegistrySchema,
])

export type ClickPipeMutateKafkaSchemaRegistry = v.InferOutput<
  typeof ClickPipeMutateKafkaSchemaRegistrySchema
>

export const AzureEventHubSchema = v.partial(
  v.object({
    connectionString: v.pipe(
      v.string(),
      v.description('Connection string for Azure EventHub source.'),
    ),
  }),
)

export type AzureEventHub = v.InferOutput<typeof AzureEventHubSchema>

export const MutualTLSSchema = v.partial(
  v.object({
    certificate: v.pipe(
      v.string(),
      v.description('PEM encoded client certificate for mTLS authentication.'),
    ),
    privateKey: v.pipe(
      v.string(),
      v.description('PEM encoded client private key for mTLS authentication.'),
    ),
  }),
)

export type MutualTLS = v.InferOutput<typeof MutualTLSSchema>

export const ClickPipeKafkaSourceSchema = v.partial(
  v.object({
    type: v.pipe(
      v.picklist([
        'kafka',
        'redpanda',
        'msk',
        'gcmk',
        'confluent',
        'warpstream',
        'azureeventhub',
        'dokafka',
      ]),
      v.description('Type of the Kafka source.'),
    ),
    format: v.pipe(
      v.picklist(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf']),
      v.description('Format of the Kafka source.'),
    ),
    brokers: v.pipe(v.string(), v.description('Brokers of the Kafka source.')),
    topics: v.pipe(
      v.string(),
      v.description(
        'One or more Kafka topics as a comma-separated string. All topics must have the same schema and are ingested into the same destination table by a single ClickPipe.',
      ),
      v.metadata({ examples: ['topic1,topic2'] }),
    ),
    consumerGroup: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Consumer group of the Kafka source. If not provided "clickpipes-<<ID>>" will be used.',
      ),
      v.metadata({ examples: ['my-clickpipe-consumer-group'] }),
    ),
    authentication: v.pipe(
      v.picklist([
        'PLAIN',
        'SCRAM-SHA-256',
        'SCRAM-SHA-512',
        'IAM_ROLE',
        'IAM_USER',
        'MUTUAL_TLS',
        'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
      ]),
      v.description(
        'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
      ),
    ),
    iamRole: v.pipe(
      v.nullable(v.string()),
      v.description(
        'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyRole'] }),
    ),
    offset: v.union([ClickPipeKafkaOffsetSchema, v.null()]),
    schemaRegistry: v.union([ClickPipeKafkaSchemaRegistrySchema, v.null()]),
    caCertificate: v.pipe(
      v.nullable(v.string()),
      v.description("PEM encoded CA certificates to validate the broker's certificate."),
    ),
    reversePrivateEndpointIds: v.pipe(
      v.array(v.string()),
      v.description(
        'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
      ),
    ),
    exactlyOnce: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Enable exactly-once delivery. Guarantees every Kafka record is inserted exactly once across restarts and rebalances. Can only be set at pipe creation.',
      ),
    ),
    tombstoneMode: v.pipe(
      v.nullable(v.picklist(['delete', 'soft_delete'])),
      v.description(
        'How Kafka tombstone records are handled. Set to "delete" to delete the matching destination row; this requires exactly-once delivery. Set to "soft_delete" to write a row with the _is_deleted virtual column set to true; exactly-once delivery is not required. Can only be set at pipe creation.',
      ),
      v.metadata({ examples: ['soft_delete'] }),
    ),
  }),
)

export type ClickPipeKafkaSource = v.InferOutput<typeof ClickPipeKafkaSourceSchema>

export const ClickPipePostKafkaSourceSchema = v.object({
  type: v.pipe(
    v.picklist([
      'kafka',
      'redpanda',
      'msk',
      'gcmk',
      'confluent',
      'warpstream',
      'azureeventhub',
      'dokafka',
    ]),
    v.description('Type of the Kafka source.'),
  ),
  format: v.pipe(
    v.picklist(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf']),
    v.description('Format of the Kafka source.'),
  ),
  brokers: v.pipe(v.string(), v.description('Brokers of the Kafka source.')),
  topics: v.pipe(
    v.string(),
    v.description(
      'One or more Kafka topics as a comma-separated string. All topics must have the same schema and are ingested into the same destination table by a single ClickPipe.',
    ),
    v.metadata({ examples: ['topic1,topic2'] }),
  ),
  consumerGroup: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Consumer group of the Kafka source. If not provided "clickpipes-<<ID>>" will be used.',
      ),
      v.metadata({ examples: ['my-clickpipe-consumer-group'] }),
    ),
  ),
  authentication: v.pipe(
    v.picklist([
      'PLAIN',
      'SCRAM-SHA-256',
      'SCRAM-SHA-512',
      'IAM_ROLE',
      'IAM_USER',
      'MUTUAL_TLS',
      'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
    ]),
    v.description(
      'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
    ),
  ),
  iamRole: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyRole'] }),
    ),
  ),
  offset: v.optional(v.union([ClickPipeKafkaOffsetSchema, v.null()])),
  schemaRegistry: v.optional(v.union([ClickPipeMutateKafkaSchemaRegistrySchema, v.null()])),
  caCertificate: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description("PEM encoded CA certificates to validate the broker's certificate."),
    ),
  ),
  reversePrivateEndpointIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
      ),
    ),
  ),
  exactlyOnce: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Enable exactly-once delivery. Guarantees every Kafka record is inserted exactly once across restarts and rebalances. Can only be set at pipe creation.',
      ),
    ),
  ),
  tombstoneMode: v.optional(
    v.pipe(
      v.nullable(v.picklist(['delete', 'soft_delete'])),
      v.description(
        'How Kafka tombstone records are handled. Set to "delete" to delete the matching destination row; this requires exactly-once delivery. Set to "soft_delete" to write a row with the _is_deleted virtual column set to true; exactly-once delivery is not required. Can only be set at pipe creation.',
      ),
      v.metadata({ examples: ['soft_delete'] }),
    ),
  ),
  credentials: v.optional(
    v.pipe(
      v.union([PLAINSchema, MskIamUserSchema, AzureEventHubSchema, MutualTLSSchema]),
      v.description(
        'Credentials for Kafka source. Choose one that is supported by the authentication method.',
      ),
    ),
  ),
  protobufSchema: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1048576)),
      v.description(
        'Base64-encoded .proto source or serialized FileDescriptorSet. Supported only with Protobuf format and cannot be combined with schemaRegistry.',
      ),
      v.metadata({
        examples: ['c3ludGF4ID0gInByb3RvMyI7IG1lc3NhZ2UgRXZlbnQge30='],
        writeOnly: true,
      }),
    ),
  ),
})

export type ClickPipePostKafkaSource = v.InferOutput<typeof ClickPipePostKafkaSourceSchema>

export const ClickPipePatchKafkaSourceSchema = v.partial(
  v.object({
    authentication: v.pipe(
      v.nullable(
        v.picklist([
          'PLAIN',
          'SCRAM-SHA-256',
          'SCRAM-SHA-512',
          'IAM_ROLE',
          'IAM_USER',
          'MUTUAL_TLS',
          'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
        ]),
      ),
      v.description(
        'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
      ),
    ),
    iamRole: v.pipe(
      v.nullable(v.string()),
      v.description(
        'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyRole'] }),
    ),
    caCertificate: v.pipe(
      v.nullable(v.string()),
      v.description("PEM encoded CA certificates to validate the broker's certificate."),
    ),
    reversePrivateEndpointIds: v.pipe(
      v.array(v.string()),
      v.description(
        'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
      ),
    ),
    credentials: v.pipe(
      v.union([PLAINSchema, MskIamUserSchema, AzureEventHubSchema, MutualTLSSchema]),
      v.description(
        'Credentials for Kafka source. Choose one that is supported by the authentication method.',
      ),
    ),
  }),
)

export type ClickPipePatchKafkaSource = v.InferOutput<typeof ClickPipePatchKafkaSourceSchema>

export const ClickPipeKinesisSchemaRegistrySchema = v.object({
  type: v.pipe(
    v.literal('glue'),
    v.description(
      'Type of the schema registry. Kinesis ClickPipes support the AWS Glue Schema Registry, which authenticates with IAM instead of credentials.',
    ),
  ),
  glueRegion: v.pipe(
    v.string(),
    v.description('AWS region of the Glue Schema Registry.'),
    v.metadata({ examples: ['us-east-1'] }),
  ),
  glueRegistryName: v.pipe(
    v.string(),
    v.description('Name of the Glue Schema Registry.'),
    v.metadata({ examples: ['my-registry'] }),
  ),
  glueRoleArn: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'IAM role to assume for Glue Schema Registry access. Defaults to the IAM identity of the Kinesis source.',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyGlueRegistryRole'] }),
    ),
  ),
})

export type ClickPipeKinesisSchemaRegistry = v.InferOutput<
  typeof ClickPipeKinesisSchemaRegistrySchema
>

export const ClickPipeKinesisSourceSchema = v.partial(
  v.object({
    format: v.pipe(
      v.picklist(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf']),
      v.description('Format of the Kinesis stream.'),
    ),
    streamName: v.pipe(
      v.string(),
      v.description('Name of the Kinesis stream.'),
      v.metadata({ examples: ['my-stream'] }),
    ),
    region: v.pipe(
      v.string(),
      v.description('AWS region of the Kinesis stream.'),
      v.metadata({ examples: ['us-east-1'] }),
    ),
    useEnhancedFanOut: v.pipe(
      v.nullable(v.boolean()),
      v.description('Use enhanced fan-out for the Kinesis stream.'),
    ),
    iteratorType: v.pipe(
      v.picklist(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP']),
      v.description(
        'Type of iterator to use when reading from the Kinesis stream. If AT_TIMESTAMP is used, the timestamp field must be provided.',
      ),
    ),
    timestamp: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'UNIX timestamp to start reading from the Kinesis stream. Required if iteratorType is AT_TIMESTAMP.',
      ),
      v.metadata({ examples: [1615766400] }),
    ),
    authentication: v.pipe(
      v.picklist(['IAM_ROLE', 'IAM_USER']),
      v.description('Authentication method to use with the Kinesis stream.'),
    ),
    iamRole: v.pipe(
      v.nullable(v.string()),
      v.description('IAM role to use for authentication. Required if IAM_ROLE is used.'),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyRole'] }),
    ),
    schemaRegistry: v.union([ClickPipeKinesisSchemaRegistrySchema, v.null()]),
  }),
)

export type ClickPipeKinesisSource = v.InferOutput<typeof ClickPipeKinesisSourceSchema>

export const ClickPipePostKinesisSourceSchema = v.partial(
  v.object({
    format: v.pipe(
      v.picklist(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf']),
      v.description('Format of the Kinesis stream.'),
    ),
    streamName: v.pipe(
      v.string(),
      v.description('Name of the Kinesis stream.'),
      v.metadata({ examples: ['my-stream'] }),
    ),
    region: v.pipe(
      v.string(),
      v.description('AWS region of the Kinesis stream.'),
      v.metadata({ examples: ['us-east-1'] }),
    ),
    useEnhancedFanOut: v.pipe(
      v.nullable(v.boolean()),
      v.description('Use enhanced fan-out for the Kinesis stream.'),
    ),
    iteratorType: v.pipe(
      v.picklist(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP']),
      v.description(
        'Type of iterator to use when reading from the Kinesis stream. If AT_TIMESTAMP is used, the timestamp field must be provided.',
      ),
    ),
    timestamp: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'UNIX timestamp to start reading from the Kinesis stream. Required if iteratorType is AT_TIMESTAMP.',
      ),
      v.metadata({ examples: [1615766400] }),
    ),
    authentication: v.pipe(
      v.picklist(['IAM_ROLE', 'IAM_USER']),
      v.description('Authentication method to use with the Kinesis stream.'),
    ),
    iamRole: v.pipe(
      v.nullable(v.string()),
      v.description('IAM role to use for authentication. Required if IAM_ROLE is used.'),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyRole'] }),
    ),
    schemaRegistry: v.union([ClickPipeKinesisSchemaRegistrySchema, v.null()]),
    accessKey: v.union([MskIamUserSchema, v.null()]),
    protobufSchema: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1048576)),
      v.description(
        'Base64-encoded .proto source or serialized FileDescriptorSet. Required with Protobuf format unless a schema registry is configured, and not supported with other formats.',
      ),
      v.metadata({
        examples: ['c3ludGF4ID0gInByb3RvMyI7IG1lc3NhZ2UgRXZlbnQge30='],
        writeOnly: true,
      }),
    ),
  }),
)

export type ClickPipePostKinesisSource = v.InferOutput<typeof ClickPipePostKinesisSourceSchema>

export const ClickPipePatchKinesisSourceSchema = v.partial(
  v.object({
    authentication: v.pipe(
      v.nullable(v.picklist(['IAM_ROLE', 'IAM_USER'])),
      v.description('Authentication method to use with the Kinesis stream.'),
    ),
    iamRole: v.pipe(
      v.nullable(v.string()),
      v.description('IAM role to use for authentication. Required if IAM_ROLE is used.'),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyRole'] }),
    ),
    accessKey: v.union([MskIamUserSchema, v.null()]),
  }),
)

export type ClickPipePatchKinesisSource = v.InferOutput<typeof ClickPipePatchKinesisSourceSchema>

export const ClickPipeObjectStorageSourceSchema = v.partial(
  v.object({
    type: v.pipe(
      v.picklist(['s3', 'gcs', 'dospaces', 'azureblobstorage', 'cloudflarer2', 'ovhobjectstorage']),
      v.description('Type of the ObjectStorage source.'),
    ),
    format: v.pipe(
      v.picklist([
        'JSONEachRow',
        'JSONAsObject',
        'CSV',
        'CSVWithNames',
        'TabSeparated',
        'TabSeparatedWithNames',
        'Parquet',
        'Avro',
      ]),
      v.description('Format of the files.'),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'Provide a path to the file(s) you want to ingest. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      ),
      v.metadata({
        examples: ['https://datasets-documentation.s3.eu-west-3.amazonaws.com/http/**.ndjson.gz'],
      }),
    ),
    delimiter: v.pipe(
      v.nullable(v.string()),
      v.description('Delimiter used in the files.'),
      v.metadata({ examples: [','] }),
    ),
    skipFirstLines: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description(
        'Number of lines to skip at the start of each file. Only for TabSeparated and TabSeparatedWithNames formats. Can only be set at pipe creation.',
      ),
      v.metadata({ examples: [1] }),
    ),
    compression: v.pipe(
      v.nullable(v.picklist(['none', 'gzip', 'gz', 'brotli', 'br', 'xz', 'LZMA', 'zstd', 'auto'])),
      v.description('Compression algorithm used for the files.'),
      v.metadata({ examples: ['auto'] }),
    ),
    isContinuous: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'If set to true, the pipe will continuously read new files from the source. If set to false, the pipe will read the files only once. New files have to be uploaded lexically order.',
      ),
    ),
    queueUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Queue URL for event-based continuous ingestion. For S3, provide an SQS queue URL. For GCS, provide a Pub/Sub subscription (e.g. projects/{project}/subscriptions/{name}). When provided, files are ingested based on event notifications rather than lexicographical order. Only applicable when isContinuous is true and authentication is not public.',
      ),
      v.metadata({ examples: ['https://sqs.us-east-1.amazonaws.com/123456789012/MyQueue'] }),
    ),
    skipInitialLoad: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
      ),
    ),
    startAfter: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
      ),
      v.metadata({ examples: ['events/2026-06-01/'] }),
    ),
    authentication: v.pipe(
      v.nullable(
        v.picklist([
          'IAM_ROLE',
          'IAM_USER',
          'CONNECTION_STRING',
          'SERVICE_ACCOUNT',
          'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
        ]),
      ),
      v.description(
        'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
      ),
    ),
    iamRole: v.pipe(
      v.nullable(v.string()),
      v.description(
        'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyRole'] }),
    ),
    connectionString: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
      ),
      v.metadata({
        examples: [
          'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
        ],
      }),
    ),
    path: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      ),
      v.metadata({ examples: ['data/logs/*.json'] }),
    ),
    azureContainerName: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
      ),
      v.metadata({ examples: ['mycontainer'] }),
    ),
  }),
)

export type ClickPipeObjectStorageSource = v.InferOutput<typeof ClickPipeObjectStorageSourceSchema>

export const ClickPipePostObjectStorageSourceSchema = v.partial(
  v.object({
    type: v.pipe(
      v.picklist(['s3', 'gcs', 'dospaces', 'azureblobstorage', 'cloudflarer2', 'ovhobjectstorage']),
      v.description('Type of the ObjectStorage source.'),
    ),
    format: v.pipe(
      v.picklist([
        'JSONEachRow',
        'JSONAsObject',
        'CSV',
        'CSVWithNames',
        'TabSeparated',
        'TabSeparatedWithNames',
        'Parquet',
        'Avro',
      ]),
      v.description('Format of the files.'),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'Provide a path to the file(s) you want to ingest. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      ),
      v.metadata({
        examples: ['https://datasets-documentation.s3.eu-west-3.amazonaws.com/http/**.ndjson.gz'],
      }),
    ),
    delimiter: v.pipe(
      v.nullable(v.string()),
      v.description('Delimiter used in the files.'),
      v.metadata({ examples: [','] }),
    ),
    skipFirstLines: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description(
        'Number of lines to skip at the start of each file. Only for TabSeparated and TabSeparatedWithNames formats. Can only be set at pipe creation.',
      ),
      v.metadata({ examples: [1] }),
    ),
    compression: v.pipe(
      v.nullable(v.picklist(['none', 'gzip', 'gz', 'brotli', 'br', 'xz', 'LZMA', 'zstd', 'auto'])),
      v.description('Compression algorithm used for the files.'),
      v.metadata({ examples: ['auto'] }),
    ),
    isContinuous: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'If set to true, the pipe will continuously read new files from the source. If set to false, the pipe will read the files only once. New files have to be uploaded lexically order.',
      ),
    ),
    queueUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Queue URL for event-based continuous ingestion. For S3, provide an SQS queue URL. For GCS, provide a Pub/Sub subscription (e.g. projects/{project}/subscriptions/{name}). When provided, files are ingested based on event notifications rather than lexicographical order. Only applicable when isContinuous is true and authentication is not public.',
      ),
      v.metadata({ examples: ['https://sqs.us-east-1.amazonaws.com/123456789012/MyQueue'] }),
    ),
    skipInitialLoad: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
      ),
    ),
    startAfter: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
      ),
      v.metadata({ examples: ['events/2026-06-01/'] }),
    ),
    authentication: v.pipe(
      v.nullable(
        v.picklist([
          'IAM_ROLE',
          'IAM_USER',
          'CONNECTION_STRING',
          'SERVICE_ACCOUNT',
          'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
        ]),
      ),
      v.description(
        'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
      ),
    ),
    iamRole: v.pipe(
      v.nullable(v.string()),
      v.description(
        'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyRole'] }),
    ),
    connectionString: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
      ),
      v.metadata({
        examples: [
          'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
        ],
      }),
    ),
    path: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      ),
      v.metadata({ examples: ['data/logs/*.json'] }),
    ),
    azureContainerName: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
      ),
      v.metadata({ examples: ['mycontainer'] }),
    ),
    accessKey: v.union([MskIamUserSchema, v.null()]),
    serviceAccountKey: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Base64-encoded GCP service account JSON key. Required when authentication is SERVICE_ACCOUNT.',
      ),
    ),
  }),
)

export type ClickPipePostObjectStorageSource = v.InferOutput<
  typeof ClickPipePostObjectStorageSourceSchema
>

export const ClickPipePatchObjectStorageSourceSchema = v.partial(
  v.object({
    skipInitialLoad: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
      ),
    ),
    startAfter: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
      ),
      v.metadata({ examples: ['events/2026-06-01/'] }),
    ),
    authentication: v.pipe(
      v.nullable(
        v.picklist([
          'IAM_ROLE',
          'IAM_USER',
          'CONNECTION_STRING',
          'SERVICE_ACCOUNT',
          'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
        ]),
      ),
      v.description(
        'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
      ),
    ),
    iamRole: v.pipe(
      v.nullable(v.string()),
      v.description(
        'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyRole'] }),
    ),
    connectionString: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
      ),
      v.metadata({
        examples: [
          'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
        ],
      }),
    ),
    path: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      ),
      v.metadata({ examples: ['data/logs/*.json'] }),
    ),
    azureContainerName: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
      ),
      v.metadata({ examples: ['mycontainer'] }),
    ),
    accessKey: v.union([MskIamUserSchema, v.null()]),
    serviceAccountKey: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Base64-encoded GCP service account JSON key. Required when authentication is SERVICE_ACCOUNT.',
      ),
    ),
  }),
)

export type ClickPipePatchObjectStorageSource = v.InferOutput<
  typeof ClickPipePatchObjectStorageSourceSchema
>

export const ClickPipePostgresPipeSettingsSchema = v.partial(
  v.object({
    syncIntervalSeconds: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Interval in seconds to sync data from Postgres during CDC replication.'),
      v.metadata({ examples: [60] }),
    ),
    pullBatchSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Number of rows to pull in each batch during CDC replication.'),
      v.metadata({ examples: [1000] }),
    ),
    publicationName: v.pipe(
      v.string(),
      v.description(
        'PostgreSQL publication name to use for CDC replication. If not provided, ClickPipes will create one automatically.',
      ),
      v.metadata({ examples: ['clickpipes_publication'] }),
    ),
    replicationMode: v.pipe(
      v.picklist(['cdc', 'snapshot', 'cdc_only']),
      v.description(
        'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
      ),
      v.metadata({ examples: ['cdc'] }),
    ),
    replicationSlotName: v.pipe(
      v.string(),
      v.description(
        'PostgreSQL replication slot name. Only valid for "cdc_only" mode. For "cdc" mode, ClickPipes creates the slot automatically.',
      ),
      v.metadata({ examples: ['clickpipes_slot'] }),
    ),
    allowNullableColumns: v.pipe(
      v.boolean(),
      v.description(
        'Preserve nullability from Postgres in the destination ClickHouse table. When true, columns without NOT NULL constraints are created as Nullable(...). When false, all columns are non-nullable and NULL values are replaced with the default value for the type. Note: Nullable types have performance overhead in ClickHouse.',
      ),
      v.metadata({ examples: [false] }),
    ),
    initialLoadParallelism: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
      v.description('Number of parallel workers to use per table in the initial snapshot phase.'),
      v.metadata({ examples: [4] }),
    ),
    snapshotNumRowsPerPartition: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1000)),
      v.description('Number of rows per partition during the snapshot phase.'),
      v.metadata({ examples: [100000] }),
    ),
    snapshotNumberOfParallelTables: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
      v.description('Number of tables to snapshot in parallel during the initial load phase.'),
      v.metadata({ examples: [1] }),
    ),
    enableFailoverSlots: v.pipe(
      v.boolean(),
      v.description(
        'Enable failover support for the replication slot on PG17 and newer. Only applicable when ClickPipes creates the replication slot (i.e., replicationSlotName is NOT provided).',
      ),
      v.metadata({ examples: [false] }),
    ),
    deleteOnMerge: v.pipe(
      v.boolean(),
      v.description(
        'Enable hard delete behavior in ReplacingMergeTree for PostgreSQL DELETE operations.',
      ),
      v.metadata({ examples: [false] }),
    ),
    useJsonNativeFormat: v.pipe(
      v.boolean(),
      v.description(
        'Store json and jsonb columns in native ClickHouse JSON format (requires ClickHouse 25.3+). Non-object values are wrapped as {"_value": ...}, and json[]/jsonb[] become Array(JSON). When disabled, JSON data is stored as String. Can only be set at creation. Must be enabled for your organization.',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type ClickPipePostgresPipeSettings = v.InferOutput<
  typeof ClickPipePostgresPipeSettingsSchema
>

export const ClickPipePatchPostgresPipeSettingsSchema = v.partial(
  v.object({
    syncIntervalSeconds: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description('Interval in seconds to sync data from Postgres during CDC replication.'),
      v.metadata({ examples: [60] }),
    ),
    pullBatchSize: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description('Number of rows to pull in each batch during CDC replication.'),
      v.metadata({ examples: [1000] }),
    ),
  }),
)

export type ClickPipePatchPostgresPipeSettings = v.InferOutput<
  typeof ClickPipePatchPostgresPipeSettingsSchema
>

export const ClickPipePostgresPipeTableMappingSchema = v.partial(
  v.object({
    sourceSchemaName: v.pipe(
      v.string(),
      v.description('PostgreSQL source schema name.'),
      v.metadata({ examples: ['public'] }),
    ),
    sourceTable: v.pipe(
      v.string(),
      v.description('PostgreSQL source table name.'),
      v.metadata({ examples: ['users'] }),
    ),
    targetTable: v.pipe(
      v.string(),
      v.description(
        'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_schema_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
      ),
      v.metadata({ examples: ['public_users'] }),
    ),
    excludedColumns: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'List of column names to exclude from replication. Column names must be unique within this list.',
      ),
      v.metadata({ examples: [['internal_id', 'temp_data']] }),
    ),
    useCustomSortingKey: v.pipe(
      v.boolean(),
      v.description(
        'Whether to use a custom sorting key. If true, sortingKeys must be provided. If false or omitted, the default sorting key is the PostgreSQL primary key.',
      ),
      v.metadata({ examples: [false] }),
    ),
    sortingKeys: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. Only used when useCustomSortingKey is true. Column names must be unique within this list.',
      ),
      v.metadata({ examples: [['created_at_date', 'event_id']] }),
    ),
    tableEngine: v.pipe(
      v.picklist(['MergeTree', 'ReplacingMergeTree', 'Null']),
      v.description(
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      ),
      v.metadata({ examples: ['ReplacingMergeTree'] }),
    ),
    partitionKey: v.pipe(
      v.string(),
      v.description(
        'Custom partitioning column used for parallel snapshotting. Only beneficial for PostgreSQL 13 (no benefit for PG14+, which supports indexed ctid scans). Must be an indexed column of type: `smallint`, `integer`, `bigint`, `timestamp without time zone`, or `timestamp with time zone`. Unrelated to ClickHouse partitioning.',
      ),
      v.metadata({ examples: ['id'] }),
    ),
    partitionByExpr: v.pipe(
      v.string(),
      v.description(
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      ),
      v.metadata({ examples: ['toYYYYMM(created_at)'] }),
    ),
  }),
)

export type ClickPipePostgresPipeTableMapping = v.InferOutput<
  typeof ClickPipePostgresPipeTableMappingSchema
>

export const ClickPipePatchPostgresPipeRemoveTableMappingSchema = v.partial(
  v.object({
    sourceSchemaName: v.pipe(
      v.nullable(v.string()),
      v.description('PostgreSQL source schema name.'),
      v.metadata({ examples: ['public'] }),
    ),
    sourceTable: v.pipe(
      v.nullable(v.string()),
      v.description('PostgreSQL source table name.'),
      v.metadata({ examples: ['users'] }),
    ),
    targetTable: v.pipe(
      v.nullable(v.string()),
      v.description(
        'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_schema_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
      ),
      v.metadata({ examples: ['public_users'] }),
    ),
    tableEngine: v.pipe(
      v.nullable(v.picklist(['MergeTree', 'ReplacingMergeTree', 'Null'])),
      v.description(
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      ),
      v.metadata({ examples: ['ReplacingMergeTree'] }),
    ),
    partitionKey: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Custom partitioning column used for parallel snapshotting. Only beneficial for PostgreSQL 13 (no benefit for PG14+, which supports indexed ctid scans). Must be an indexed column of type: `smallint`, `integer`, `bigint`, `timestamp without time zone`, or `timestamp with time zone`. Unrelated to ClickHouse partitioning.',
      ),
      v.metadata({ examples: ['id'] }),
    ),
    partitionByExpr: v.pipe(
      v.nullable(v.string()),
      v.description(
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      ),
      v.metadata({ examples: ['toYYYYMM(created_at)'] }),
    ),
  }),
)

export type ClickPipePatchPostgresPipeRemoveTableMapping = v.InferOutput<
  typeof ClickPipePatchPostgresPipeRemoveTableMappingSchema
>

export const ClickPipePostgresSourceSchema = v.partial(
  v.object({
    type: v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description('Type of the Postgres source. Defaults to "postgres" if not specified.'),
    ),
    host: v.pipe(
      v.string(),
      v.description(
        'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      ),
      v.metadata({ examples: ['my-postgres-server.example.com'] }),
    ),
    port: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
      v.description('PostgreSQL server port.'),
      v.metadata({ examples: [5432] }),
    ),
    database: v.pipe(
      v.string(),
      v.description('PostgreSQL database name to replicate from.'),
      v.metadata({ examples: ['production_db'] }),
    ),
    authentication: v.pipe(
      v.picklist(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY']),
      v.description(
        'Authentication method for Postgres connection. IAM_ROLE is only available for services on AWS.',
      ),
      v.metadata({ examples: ['IAM_ROLE'] }),
    ),
    iamRole: v.pipe(
      v.string(),
      v.description(
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'] }),
    ),
    tlsHost: v.pipe(
      v.string(),
      v.description('TLS/SSL host for secure connections.'),
      v.metadata({ examples: ['my-postgres-server.example.com'] }),
    ),
    caCertificate: v.pipe(
      v.string(),
      v.description('PEM encoded CA certificate to validate the Postgres server certificate.'),
      v.metadata({ examples: ['-----BEGIN CERTIFICATE-----\n...'] }),
    ),
    disableTls: v.pipe(
      v.boolean(),
      v.description(
        'Disable TLS for the Postgres connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
    skipCertVerification: v.pipe(
      v.boolean(),
      v.description(
        'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
    settings: ClickPipePostgresPipeSettingsSchema,
    tableMappings: v.pipe(
      v.array(ClickPipePostgresPipeTableMappingSchema),
      v.description(
        'List of table mappings defining which PostgreSQL tables to replicate and how they map to ClickHouse tables.',
      ),
    ),
  }),
)

export type ClickPipePostgresSource = v.InferOutput<typeof ClickPipePostgresSourceSchema>

export const ClickPipeMutatePostgresSourceSchema = v.object({
  type: v.optional(
    v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description('Type of the Postgres source. Defaults to "postgres" if not specified.'),
    ),
  ),
  credentials: v.optional(PLAINSchema),
  host: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      ),
      v.metadata({ examples: ['my-postgres-server.example.com'] }),
    ),
  ),
  port: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
      v.description('PostgreSQL server port.'),
      v.metadata({ examples: [5432] }),
    ),
  ),
  database: v.optional(
    v.pipe(
      v.string(),
      v.description('PostgreSQL database name to replicate from.'),
      v.metadata({ examples: ['production_db'] }),
    ),
  ),
  settings: v.optional(ClickPipePostgresPipeSettingsSchema),
  authentication: v.optional(
    v.pipe(
      v.picklist(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY']),
      v.description(
        'Authentication method for Postgres connection. IAM_ROLE is only available for services on AWS.',
      ),
      v.metadata({ examples: ['IAM_ROLE'] }),
    ),
  ),
  iamRole: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'] }),
    ),
  ),
  tlsHost: v.optional(
    v.pipe(
      v.string(),
      v.description('TLS/SSL host for secure connections.'),
      v.metadata({ examples: ['my-postgres-server.example.com'] }),
    ),
  ),
  caCertificate: v.optional(
    v.pipe(
      v.string(),
      v.description('PEM encoded CA certificate to validate the Postgres server certificate.'),
      v.metadata({ examples: ['-----BEGIN CERTIFICATE-----\n...'] }),
    ),
  ),
  disableTls: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Disable TLS for the Postgres connection. Use with caution in production environments. Defaults to false when omitted.',
    ),
    v.metadata({ examples: [false] }),
  ),
  skipCertVerification: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  tableMappings: v.optional(
    v.pipe(
      v.array(ClickPipePostgresPipeTableMappingSchema),
      v.description(
        'List of table mappings defining which PostgreSQL tables to replicate and how they map to ClickHouse tables.',
      ),
    ),
  ),
})

export type ClickPipeMutatePostgresSource = v.InferOutput<
  typeof ClickPipeMutatePostgresSourceSchema
>

export const ClickPipePatchPostgresSourceSchema = v.partial(
  v.object({
    credentials: PLAINSchema,
    host: v.pipe(
      v.nullable(v.string()),
      v.description(
        'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      ),
      v.metadata({ examples: ['my-postgres-server.example.com'] }),
    ),
    port: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
      v.description('PostgreSQL server port.'),
      v.metadata({ examples: [5432] }),
    ),
    database: v.pipe(
      v.nullable(v.string()),
      v.description('PostgreSQL database name to replicate from.'),
      v.metadata({ examples: ['production_db'] }),
    ),
    tlsHost: v.pipe(
      v.nullable(v.string()),
      v.description('TLS/SSL host for secure connections.'),
      v.metadata({ examples: ['my-postgres-server.example.com'] }),
    ),
    caCertificate: v.pipe(
      v.nullable(v.string()),
      v.description('PEM encoded CA certificate to validate the Postgres server certificate.'),
      v.metadata({ examples: ['-----BEGIN CERTIFICATE-----\n...'] }),
    ),
    disableTls: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Disable TLS for the Postgres connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
    skipCertVerification: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
    settings: ClickPipePatchPostgresPipeSettingsSchema,
    tableMappingsToAdd: v.pipe(
      v.pipe(v.array(ClickPipePostgresPipeTableMappingSchema), v.minLength(0)),
      v.description(
        'Table mappings to add to the pipe. Can be an empty array if no tables are being added.',
      ),
    ),
    tableMappingsToRemove: v.pipe(
      v.pipe(v.array(ClickPipePatchPostgresPipeRemoveTableMappingSchema), v.minLength(0)),
      v.description(
        'Table mappings to remove from the pipe. Only sourceSchemaName, sourceTable, and targetTable are required for removal.',
      ),
    ),
  }),
)

export type ClickPipePatchPostgresSource = v.InferOutput<typeof ClickPipePatchPostgresSourceSchema>

export const ClickPipeMySQLPipeSettingsSchema = v.object({
  syncIntervalSeconds: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Interval in seconds to sync data from MySQL during CDC replication.'),
      v.metadata({ examples: [60] }),
    ),
  ),
  pullBatchSize: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Number of rows to pull in each batch during CDC replication.'),
      v.metadata({ examples: [1000] }),
    ),
  ),
  replicationMode: v.pipe(
    v.picklist(['cdc', 'snapshot', 'cdc_only']),
    v.description(
      'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
    ),
    v.metadata({ examples: ['cdc'] }),
  ),
  replicationMechanism: v.optional(
    v.pipe(
      v.picklist(['GTID', 'FILE_POS']),
      v.description(
        'MySQL replication mechanism: "GTID" (Global Transaction Identifier) or "FILE_POS" (binary log file and position). Defaults to "GTID" if not specified. MariaDB supports "GTID" only. For "FILE_POS" on MySQL, contact support.',
      ),
      v.metadata({ examples: ['GTID'] }),
    ),
  ),
  useCompression: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Enable compression for the MySQL connection.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  allowNullableColumns: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Preserve nullability from MySQL in the destination ClickHouse table. When true, columns without NOT NULL constraints are created as Nullable(...). When false, all columns are non-nullable and NULL values are replaced with the default value for the type. Note: Nullable types have performance overhead in ClickHouse.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  initialLoadParallelism: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
      v.description('Number of parallel workers to use per table in the initial snapshot phase.'),
      v.metadata({ examples: [4] }),
    ),
  ),
  snapshotNumRowsPerPartition: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1000)),
      v.description('Number of rows per partition during the snapshot phase.'),
      v.metadata({ examples: [100000] }),
    ),
  ),
  snapshotNumberOfParallelTables: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
      v.description('Number of tables to snapshot in parallel during the initial load phase.'),
      v.metadata({ examples: [1] }),
    ),
  ),
  deleteOnMerge: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Enable hard delete behavior in ReplacingMergeTree for MySQL DELETE operations.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  useJsonNativeFormat: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Store JSON columns in native ClickHouse JSON format (requires ClickHouse 25.3+). Non-object values are wrapped as {"_value": ...}. When disabled, JSON data is stored as String. Can only be set at creation. Must be enabled for your organization.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
})

export type ClickPipeMySQLPipeSettings = v.InferOutput<typeof ClickPipeMySQLPipeSettingsSchema>

export const ClickPipePatchMySQLPipeSettingsSchema = v.partial(
  v.object({
    syncIntervalSeconds: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description('Interval in seconds to sync data from MySQL during CDC replication.'),
      v.metadata({ examples: [60] }),
    ),
    pullBatchSize: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description('Number of rows to pull in each batch during CDC replication.'),
      v.metadata({ examples: [1000] }),
    ),
    useCompression: v.pipe(
      v.nullable(v.boolean()),
      v.description('Enable compression for the MySQL connection.'),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type ClickPipePatchMySQLPipeSettings = v.InferOutput<
  typeof ClickPipePatchMySQLPipeSettingsSchema
>

export const ClickPipeMySQLPipeTableMappingSchema = v.object({
  sourceSchemaName: v.pipe(
    v.string(),
    v.description('MySQL source database name.'),
    v.metadata({ examples: ['my_database'] }),
  ),
  sourceTable: v.pipe(
    v.string(),
    v.description('MySQL source table name.'),
    v.metadata({ examples: ['users'] }),
  ),
  targetTable: v.pipe(
    v.string(),
    v.description(
      'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_database_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
    ),
    v.metadata({ examples: ['my_database_users'] }),
  ),
  excludedColumns: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'List of column names to exclude from replication. Column names must be unique within this list.',
      ),
      v.metadata({ examples: [['internal_id', 'temp_data']] }),
    ),
  ),
  useCustomSortingKey: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether to use a custom sorting key. If true, sortingKeys must be provided. If false or omitted, the default sorting key is the MySQL primary key.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  sortingKeys: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. Only used when useCustomSortingKey is true. Column names must be unique within this list.',
      ),
      v.metadata({ examples: [['created_at_date', 'event_id']] }),
    ),
  ),
  tableEngine: v.optional(
    v.pipe(
      v.picklist(['MergeTree', 'ReplacingMergeTree', 'Null']),
      v.description(
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      ),
      v.metadata({ examples: ['ReplacingMergeTree'] }),
    ),
  ),
  partitionKey: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Custom partitioning column used for parallel snapshotting. Must be an indexed column of an integer, date, datetime or timestamp type. Unrelated to ClickHouse partitioning.',
      ),
      v.metadata({ examples: ['id'] }),
    ),
  ),
  partitionByExpr: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      ),
      v.metadata({ examples: ['toYYYYMM(created_at)'] }),
    ),
  ),
})

export type ClickPipeMySQLPipeTableMapping = v.InferOutput<
  typeof ClickPipeMySQLPipeTableMappingSchema
>

export const ClickPipePatchMySQLPipeRemoveTableMappingSchema = v.object({
  sourceSchemaName: v.pipe(
    v.nullable(v.string()),
    v.description('MySQL source database name.'),
    v.metadata({ examples: ['my_database'] }),
  ),
  sourceTable: v.pipe(
    v.nullable(v.string()),
    v.description('MySQL source table name.'),
    v.metadata({ examples: ['users'] }),
  ),
  targetTable: v.pipe(
    v.nullable(v.string()),
    v.description(
      'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_database_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
    ),
    v.metadata({ examples: ['my_database_users'] }),
  ),
  tableEngine: v.optional(
    v.pipe(
      v.nullable(v.picklist(['MergeTree', 'ReplacingMergeTree', 'Null'])),
      v.description(
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      ),
      v.metadata({ examples: ['ReplacingMergeTree'] }),
    ),
  ),
  partitionKey: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Custom partitioning column used for parallel snapshotting. Must be an indexed column of an integer, date, datetime or timestamp type. Unrelated to ClickHouse partitioning.',
      ),
      v.metadata({ examples: ['id'] }),
    ),
  ),
  partitionByExpr: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      ),
      v.metadata({ examples: ['toYYYYMM(created_at)'] }),
    ),
  ),
})

export type ClickPipePatchMySQLPipeRemoveTableMapping = v.InferOutput<
  typeof ClickPipePatchMySQLPipeRemoveTableMappingSchema
>

export const ClickPipeMySQLSourceSchema = v.object({
  type: v.optional(
    v.pipe(
      v.nullable(
        v.picklist(['mysql', 'rdsmysql', 'auroramysql', 'cloudsqlmysql', 'mariadb', 'rdsmariadb']),
      ),
      v.description('Type of the MySQL source. Defaults to "mysql" if not specified.'),
    ),
  ),
  host: v.pipe(
    v.string(),
    v.description(
      'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
    ),
    v.metadata({ examples: ['my-mysql-server.example.com'] }),
  ),
  port: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
    v.description('MySQL server port.'),
    v.metadata({ examples: [3306] }),
  ),
  authentication: v.optional(
    v.pipe(
      v.picklist(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY']),
      v.description(
        'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
      ),
      v.metadata({ examples: ['basic'] }),
    ),
  ),
  iamRole: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'] }),
    ),
  ),
  tlsHost: v.optional(
    v.pipe(
      v.string(),
      v.description('TLS/SSL host for secure connections.'),
      v.metadata({ examples: ['my-mysql-server.example.com'] }),
    ),
  ),
  caCertificate: v.optional(
    v.pipe(
      v.string(),
      v.description('PEM encoded CA certificate to validate the MySQL server certificate.'),
      v.metadata({ examples: ['-----BEGIN CERTIFICATE-----\n...'] }),
    ),
  ),
  disableTls: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Disable TLS for the MySQL connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  skipCertVerification: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  serverId: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)),
      v.description(
        'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
      ),
      v.metadata({ examples: [4242] }),
    ),
  ),
  settings: ClickPipeMySQLPipeSettingsSchema,
  tableMappings: v.pipe(
    v.array(ClickPipeMySQLPipeTableMappingSchema),
    v.description(
      'List of table mappings defining which MySQL tables to replicate and how they map to ClickHouse tables.',
    ),
  ),
})

export type ClickPipeMySQLSource = v.InferOutput<typeof ClickPipeMySQLSourceSchema>

export const ClickPipeMutateMySQLSourceSchema = v.object({
  type: v.optional(
    v.pipe(
      v.nullable(
        v.picklist(['mysql', 'rdsmysql', 'auroramysql', 'cloudsqlmysql', 'mariadb', 'rdsmariadb']),
      ),
      v.description('Type of the MySQL source. Defaults to "mysql" if not specified.'),
    ),
  ),
  credentials: v.optional(PLAINSchema),
  host: v.pipe(
    v.string(),
    v.description(
      'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
    ),
    v.metadata({ examples: ['my-mysql-server.example.com'] }),
  ),
  port: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
    v.description('MySQL server port.'),
    v.metadata({ examples: [3306] }),
  ),
  settings: ClickPipeMySQLPipeSettingsSchema,
  authentication: v.optional(
    v.pipe(
      v.picklist(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY']),
      v.description(
        'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
      ),
      v.metadata({ examples: ['basic'] }),
    ),
  ),
  iamRole: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'] }),
    ),
  ),
  tlsHost: v.optional(
    v.pipe(
      v.string(),
      v.description('TLS/SSL host for secure connections.'),
      v.metadata({ examples: ['my-mysql-server.example.com'] }),
    ),
  ),
  caCertificate: v.optional(
    v.pipe(
      v.string(),
      v.description('PEM encoded CA certificate to validate the MySQL server certificate.'),
      v.metadata({ examples: ['-----BEGIN CERTIFICATE-----\n...'] }),
    ),
  ),
  disableTls: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Disable TLS for the MySQL connection. Use with caution in production environments. Defaults to false when omitted.',
    ),
    v.metadata({ examples: [false] }),
  ),
  skipCertVerification: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  serverId: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)),
      v.description(
        'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
      ),
      v.metadata({ examples: [4242] }),
    ),
  ),
  tableMappings: v.pipe(
    v.array(ClickPipeMySQLPipeTableMappingSchema),
    v.description(
      'List of table mappings defining which MySQL tables to replicate and how they map to ClickHouse tables.',
    ),
  ),
})

export type ClickPipeMutateMySQLSource = v.InferOutput<typeof ClickPipeMutateMySQLSourceSchema>

export const ClickPipePatchMySQLSourceSchema = v.object({
  credentials: v.optional(PLAINSchema),
  host: v.pipe(
    v.nullable(v.string()),
    v.description(
      'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
    ),
    v.metadata({ examples: ['my-mysql-server.example.com'] }),
  ),
  port: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
    v.description('MySQL server port.'),
    v.metadata({ examples: [3306] }),
  ),
  authentication: v.optional(
    v.pipe(
      v.nullable(v.picklist(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'])),
      v.description(
        'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
      ),
      v.metadata({ examples: ['basic'] }),
    ),
  ),
  iamRole: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      ),
      v.metadata({ examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'] }),
    ),
  ),
  tlsHost: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('TLS/SSL host for secure connections.'),
      v.metadata({ examples: ['my-mysql-server.example.com'] }),
    ),
  ),
  caCertificate: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('PEM encoded CA certificate to validate the MySQL server certificate.'),
      v.metadata({ examples: ['-----BEGIN CERTIFICATE-----\n...'] }),
    ),
  ),
  disableTls: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Disable TLS for the MySQL connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  skipCertVerification: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  serverId: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
      v.description(
        'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
      ),
      v.metadata({ examples: [4242] }),
    ),
  ),
  settings: v.optional(ClickPipePatchMySQLPipeSettingsSchema),
  tableMappingsToAdd: v.optional(
    v.pipe(
      v.pipe(v.array(ClickPipeMySQLPipeTableMappingSchema), v.minLength(0)),
      v.description(
        'Table mappings to add to the pipe. Can be an empty array if no tables are being added.',
      ),
    ),
  ),
  tableMappingsToRemove: v.optional(
    v.pipe(
      v.pipe(v.array(ClickPipePatchMySQLPipeRemoveTableMappingSchema), v.minLength(0)),
      v.description(
        'Table mappings to remove from the pipe. Only sourceSchemaName, sourceTable, and targetTable are required for removal.',
      ),
    ),
  ),
})

export type ClickPipePatchMySQLSource = v.InferOutput<typeof ClickPipePatchMySQLSourceSchema>

export const ClickPipeBigQueryPipeSettingsSchema = v.object({
  replicationMode: v.pipe(
    v.string(),
    v.description(
      'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
    ),
    v.metadata({ examples: ['cdc'] }),
  ),
  replicationMethod: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'How changes are captured from BigQuery. "query_based" polls each table using a watermark timestamp column, "events_based" reads the BigQuery change history using the APPENDS or CHANGES table function. Required for "cdc" and "cdc_only" replication modes and not allowed for "snapshot".',
      ),
      v.metadata({ examples: ['query_based'] }),
    ),
  ),
  syncIntervalSeconds: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'Interval in seconds between CDC syncs. Not allowed for "snapshot" replication mode.',
      ),
      v.metadata({ examples: [60] }),
    ),
  ),
  queryCdcPullSyncParallelism: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'Number of tables pulled in parallel during a CDC sync. Not allowed for "snapshot" replication mode.',
      ),
      v.metadata({ examples: [4] }),
    ),
  ),
  syncDelaySeconds: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'Each CDC sync reads data only up to now minus this delay, giving recently written rows time to become visible in BigQuery. Increase it if your tables are loaded via batch jobs or Google Cloud Dataflow; if set too low, late-visible rows may be skipped. Not allowed for "snapshot" replication mode.',
      ),
      v.metadata({ examples: [60] }),
    ),
  ),
  pullWindowSizeSeconds: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'Maximum amount of time one pull (query) can cover. Applies when the pipe has fallen behind, e.g. on the first CDC sync or when resuming after a pause: with a 6 hour limit, a pipe that is 3 days behind catches up in 12 smaller pulls instead of one large query. If a pull fails, only that pull is retried. Not allowed for "snapshot" replication mode.',
      ),
      v.metadata({ examples: [86400] }),
    ),
  ),
  syncCron: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Standard 5-field cron expression (or a descriptor such as "@hourly") that schedules CDC syncs, e.g. "0 * * * *" to sync every hour sharp. Evaluated in UTC unless prefixed with "CRON_TZ=<zone>". Must not fire more than once a minute. Syncs run on this schedule instead of every syncIntervalSeconds, so the two cannot both be set. Not allowed for "snapshot" replication mode.',
      ),
      v.metadata({ examples: ['0 * * * *'] }),
    ),
  ),
  allowNullableColumns: v.optional(
    v.pipe(v.boolean(), v.description('Allow nullable columns in the destination table.')),
  ),
  initialLoadParallelism: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
      v.description('Number of parallel workers during initial load.'),
    ),
  ),
  snapshotNumRowsPerPartition: v.optional(
    v.pipe(v.number(), v.description('Number of rows to snapshot per partition.')),
  ),
  snapshotNumberOfParallelTables: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
      v.description('Number of parallel tables to snapshot.'),
    ),
  ),
})

export type ClickPipeBigQueryPipeSettings = v.InferOutput<
  typeof ClickPipeBigQueryPipeSettingsSchema
>

export const ClickPipeBigQueryPipeTableMappingSchema = v.object({
  sourceDatasetName: v.pipe(v.string(), v.description('Source BigQuery dataset name.')),
  sourceTable: v.pipe(v.string(), v.description('Source table name.')),
  targetTable: v.pipe(v.string(), v.description('Target ClickHouse table name.')),
  excludedColumns: v.optional(
    v.pipe(v.array(v.string()), v.description('Columns to exclude from the target table.')),
  ),
  useCustomSortingKey: v.optional(
    v.pipe(v.boolean(), v.description('Whether to use a custom sorting key for the target table.')),
  ),
  sortingKeys: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Ordered list of columns to use as sorting key for the target table.'),
    ),
  ),
  tableEngine: v.optional(
    v.pipe(
      v.picklist(['MergeTree', 'ReplacingMergeTree', 'Null']),
      v.description('Table engine to use for the target table.'),
    ),
  ),
  queryCdcWatermarkColumn: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Source column of type TIMESTAMP used as the CDC watermark. Required for every table when replicationMethod is "query_based"; not allowed otherwise.',
      ),
    ),
  ),
  eventsFunction: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'BigQuery table function used to read changes: "appends" (newly appended rows) or "changes" (all row changes). Required for every table when replicationMethod is "events_based"; not allowed otherwise.',
      ),
      v.metadata({ examples: ['appends'] }),
    ),
  ),
})

export type ClickPipeBigQueryPipeTableMapping = v.InferOutput<
  typeof ClickPipeBigQueryPipeTableMappingSchema
>

export const ClickPipeBigQueryServiceAccountSourceSchema = v.object({
  snapshotStagingPath: v.pipe(
    v.string(),
    v.description(
      'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    ),
  ),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: v.pipe(
    v.array(ClickPipeBigQueryPipeTableMappingSchema),
    v.description('Table mappings for BigQuery pipe.'),
  ),
  authentication: v.pipe(
    v.literal('SERVICE_ACCOUNT'),
    v.description('Authenticated with a Google Cloud service account JSON key.'),
  ),
  projectId: v.optional(
    v.pipe(
      v.string(),
      v.description('GCP project ID that owns the BigQuery resources.'),
      v.metadata({ examples: ['my-gcp-project'] }),
    ),
  ),
})

export type ClickPipeBigQueryServiceAccountSource = v.InferOutput<
  typeof ClickPipeBigQueryServiceAccountSourceSchema
>

export const ClickPipeBigQueryWorkloadIdentitySourceSchema = v.object({
  snapshotStagingPath: v.pipe(
    v.string(),
    v.description(
      'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    ),
  ),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: v.pipe(
    v.array(ClickPipeBigQueryPipeTableMappingSchema),
    v.description('Table mappings for BigQuery pipe.'),
  ),
  authentication: v.pipe(
    v.literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
    v.description(
      'Authenticated with the ClickPipes service tenant identity. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
    ),
  ),
  projectId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'GCP project ID that owns the BigQuery resources. Older pipes created outside OpenAPI may omit this field.',
      ),
      v.metadata({ examples: ['my-gcp-project'] }),
    ),
  ),
})

export type ClickPipeBigQueryWorkloadIdentitySource = v.InferOutput<
  typeof ClickPipeBigQueryWorkloadIdentitySourceSchema
>

export const ClickPipeBigQuerySourceSchema = v.union([
  ClickPipeBigQueryServiceAccountSourceSchema,
  ClickPipeBigQueryWorkloadIdentitySourceSchema,
])

export type ClickPipeBigQuerySource = v.InferOutput<typeof ClickPipeBigQuerySourceSchema>

export const ClickPipePostBigQueryServiceAccountSourceSchema = v.strictObject({
  snapshotStagingPath: v.pipe(
    v.string(),
    v.description(
      'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    ),
  ),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: v.pipe(
    v.array(ClickPipeBigQueryPipeTableMappingSchema),
    v.description('Table mappings for BigQuery pipe.'),
  ),
  authentication: v.optional(
    v.pipe(
      v.literal('SERVICE_ACCOUNT'),
      v.description(
        'Authenticate with a Google Cloud service account JSON key. Defaults to SERVICE_ACCOUNT when omitted.',
      ),
    ),
  ),
  projectId: v.optional(
    v.pipe(
      v.string(),
      v.description('GCP project ID that owns the BigQuery resources.'),
      v.metadata({ examples: ['my-gcp-project'] }),
    ),
  ),
  credentials: ServiceAccountSchema,
})

export type ClickPipePostBigQueryServiceAccountSource = v.InferOutput<
  typeof ClickPipePostBigQueryServiceAccountSourceSchema
>

export const ClickPipePostBigQueryWorkloadIdentitySourceSchema = v.strictObject({
  snapshotStagingPath: v.pipe(
    v.string(),
    v.description(
      'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    ),
  ),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: v.pipe(
    v.array(ClickPipeBigQueryPipeTableMappingSchema),
    v.description('Table mappings for BigQuery pipe.'),
  ),
  authentication: v.pipe(
    v.literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
    v.description(
      'Authenticate with the ClickPipes service tenant identity. Customer credentials must not be provided. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
    ),
    v.metadata({ examples: ['SERVICE_ACCOUNT_WORKLOAD_IDENTITY'] }),
  ),
  projectId: v.pipe(
    v.string(),
    v.description('GCP project ID that owns the BigQuery resources.'),
    v.metadata({ examples: ['my-gcp-project'] }),
  ),
})

export type ClickPipePostBigQueryWorkloadIdentitySource = v.InferOutput<
  typeof ClickPipePostBigQueryWorkloadIdentitySourceSchema
>

export const ClickPipeMutateBigQuerySourceSchema = v.union([
  ClickPipePostBigQueryServiceAccountSourceSchema,
  ClickPipePostBigQueryWorkloadIdentitySourceSchema,
])

export type ClickPipeMutateBigQuerySource = v.InferOutput<
  typeof ClickPipeMutateBigQuerySourceSchema
>

export const ClickPipeMongoDBPipeSettingsSchema = v.object({
  syncIntervalSeconds: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Interval in seconds to sync data from MongoDB during CDC replication.'),
      v.metadata({ examples: [60] }),
    ),
  ),
  pullBatchSize: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Number of rows to pull in each batch during CDC replication.'),
      v.metadata({ examples: [100000] }),
    ),
  ),
  replicationMode: v.pipe(
    v.picklist(['cdc', 'snapshot', 'cdc_only']),
    v.description(
      'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
    ),
    v.metadata({ examples: ['cdc'] }),
  ),
  initialLoadParallelism: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
      v.description(
        'Number of parallel workers to use per collection in the initial snapshot phase.',
      ),
      v.metadata({ examples: [4] }),
    ),
  ),
  snapshotNumRowsPerPartition: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1000)),
      v.description('Number of rows per partition during the snapshot phase.'),
      v.metadata({ examples: [100000] }),
    ),
  ),
  snapshotNumberOfParallelTables: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
      v.description('Number of collections to snapshot in parallel during the initial load phase.'),
      v.metadata({ examples: [1] }),
    ),
  ),
  deleteOnMerge: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Enable hard delete behavior in ReplacingMergeTree for MongoDB DELETE operations.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  useJsonNativeFormat: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Store JSON values in native ClickHouse JSON format. When disabled, JSON data is stored as String.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type ClickPipeMongoDBPipeSettings = v.InferOutput<typeof ClickPipeMongoDBPipeSettingsSchema>

export const ClickPipePatchMongoDBPipeSettingsSchema = v.partial(
  v.object({
    syncIntervalSeconds: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description('Interval in seconds to sync data from MongoDB during CDC replication.'),
      v.metadata({ examples: [60] }),
    ),
    pullBatchSize: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description('Number of rows to pull in each batch during CDC replication.'),
      v.metadata({ examples: [100000] }),
    ),
  }),
)

export type ClickPipePatchMongoDBPipeSettings = v.InferOutput<
  typeof ClickPipePatchMongoDBPipeSettingsSchema
>

export const ClickPipeMongoDBPipeColumnSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Top-level document field name.'),
    v.metadata({ examples: ['amount'] }),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'ClickHouse type the field is replicated as. Must be a valid ClickHouse column type supported by structured ingestion.',
    ),
    v.metadata({ examples: ['Float64'] }),
  ),
})

export type ClickPipeMongoDBPipeColumn = v.InferOutput<typeof ClickPipeMongoDBPipeColumnSchema>

export const ClickPipeMongoDBStructuredIngestionSchema = v.object({
  enabled: v.pipe(
    v.boolean(),
    v.description(
      'Replicate the collection into typed ClickHouse columns instead of a single JSON document column.',
    ),
    v.metadata({ examples: [true] }),
  ),
  dropUnexpectedValues: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "When true, values that don't fit their column are reported with only the field name and reason, without the value.",
    ),
    v.metadata({ examples: [false] }),
  ),
  columns: v.optional(
    v.pipe(
      v.array(ClickPipeMongoDBPipeColumnSchema),
      v.description(
        'Typed columns of the collection, taken as provided. When omitted, the columns are inferred from a sample of the collection documents. The _id document is always replicated and uses String type.',
      ),
    ),
  ),
  excludedColumns: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Names of columns, provided or inferred, to leave out of replication. Names that match no column are ignored. Column names must be unique within this list.',
      ),
      v.metadata({ examples: [['internal_notes']] }),
    ),
  ),
  sortingKeys: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. When omitted, the sorting key is the _id document key.',
      ),
      v.metadata({ examples: [['_id', 'created_at']] }),
    ),
  ),
  partitionByExpr: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      ),
      v.metadata({ examples: ['toYYYYMM(created_at)'] }),
    ),
  ),
})

export type ClickPipeMongoDBStructuredIngestion = v.InferOutput<
  typeof ClickPipeMongoDBStructuredIngestionSchema
>

export const ClickPipeMongoDBTableConfigSchema = v.object({
  persistDeletedDocuments: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Persist the full document as it was right before it was deleted, instead of only its _id. Requires changeStreamPreAndPostImages to be enabled on the source collection.',
    ),
    v.metadata({ examples: [false] }),
  ),
})

export type ClickPipeMongoDBTableConfig = v.InferOutput<typeof ClickPipeMongoDBTableConfigSchema>

export const ClickPipeMongoDBPipeTableMappingSchema = v.object({
  sourceDatabaseName: v.pipe(
    v.string(),
    v.description('MongoDB source database name.'),
    v.metadata({ examples: ['mydb'] }),
  ),
  sourceCollection: v.pipe(
    v.string(),
    v.description('MongoDB source collection name.'),
    v.metadata({ examples: ['users'] }),
  ),
  targetTable: v.pipe(
    v.string(),
    v.description(
      'ClickHouse target table name. The table will be created automatically if it does not exist.',
    ),
    v.metadata({ examples: ['mydb_users'] }),
  ),
  tableEngine: v.optional(
    v.pipe(
      v.picklist(['MergeTree', 'ReplacingMergeTree', 'Null']),
      v.description(
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      ),
      v.metadata({ examples: ['ReplacingMergeTree'] }),
    ),
  ),
  structuredIngestion: v.optional(ClickPipeMongoDBStructuredIngestionSchema),
  mongoConfig: v.optional(ClickPipeMongoDBTableConfigSchema),
})

export type ClickPipeMongoDBPipeTableMapping = v.InferOutput<
  typeof ClickPipeMongoDBPipeTableMappingSchema
>

export const ClickPipePatchMongoDBPipeRemoveTableMappingSchema = v.object({
  sourceDatabaseName: v.pipe(
    v.nullable(v.string()),
    v.description('MongoDB source database name.'),
    v.metadata({ examples: ['mydb'] }),
  ),
  sourceCollection: v.pipe(
    v.nullable(v.string()),
    v.description('MongoDB source collection name.'),
    v.metadata({ examples: ['users'] }),
  ),
  targetTable: v.pipe(
    v.nullable(v.string()),
    v.description(
      'ClickHouse target table name. The table will be created automatically if it does not exist.',
    ),
    v.metadata({ examples: ['mydb_users'] }),
  ),
  tableEngine: v.optional(
    v.pipe(
      v.nullable(v.picklist(['MergeTree', 'ReplacingMergeTree', 'Null'])),
      v.description(
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      ),
      v.metadata({ examples: ['ReplacingMergeTree'] }),
    ),
  ),
})

export type ClickPipePatchMongoDBPipeRemoveTableMapping = v.InferOutput<
  typeof ClickPipePatchMongoDBPipeRemoveTableMappingSchema
>

export const ClickPipeMongoDBSourceSchema = v.object({
  uri: v.pipe(
    v.string(),
    v.description(
      'MongoDB connection URI. Supports both standard URIs (mongodb://...) and SRV URIs (mongodb+srv://...). Embedded credentials are redacted from API responses, so the returned value can differ from what was submitted.',
    ),
    v.metadata({ examples: ['mongodb+srv://cluster0.example.mongodb.net/mydb'] }),
  ),
  readPreference: v.pipe(
    v.picklist(['primary', 'primaryPreferred', 'secondary', 'secondaryPreferred', 'nearest']),
    v.description('MongoDB read preference for replica set reads.'),
    v.metadata({ examples: ['secondaryPreferred'] }),
  ),
  tlsHost: v.optional(
    v.pipe(
      v.string(),
      v.description('TLS/SSL host for secure connections.'),
      v.metadata({ examples: ['cluster0.example.mongodb.net'] }),
    ),
  ),
  disableTls: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).'),
      v.metadata({ examples: [false] }),
    ),
  ),
  skipCertVerification: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  caCertificate: v.optional(
    v.pipe(
      v.string(),
      v.description('PEM encoded CA certificate to validate the MongoDB server certificate.'),
      v.metadata({ examples: ['-----BEGIN CERTIFICATE-----\n...'] }),
    ),
  ),
  settings: v.optional(ClickPipeMongoDBPipeSettingsSchema),
  tableMappings: v.optional(
    v.pipe(
      v.array(ClickPipeMongoDBPipeTableMappingSchema),
      v.description(
        'List of collection mappings defining which MongoDB collections to replicate and how they map to ClickHouse tables.',
      ),
    ),
  ),
})

export type ClickPipeMongoDBSource = v.InferOutput<typeof ClickPipeMongoDBSourceSchema>

export const ClickPipeMutateMongoDBSourceSchema = v.object({
  credentials: v.optional(PLAINSchema),
  uri: v.pipe(
    v.string(),
    v.description(
      'MongoDB connection URI. Supports both standard URIs (mongodb://...) and SRV URIs (mongodb+srv://...). Embedded credentials are redacted from API responses, so the returned value can differ from what was submitted.',
    ),
    v.metadata({ examples: ['mongodb+srv://cluster0.example.mongodb.net/mydb'] }),
  ),
  readPreference: v.pipe(
    v.picklist(['primary', 'primaryPreferred', 'secondary', 'secondaryPreferred', 'nearest']),
    v.description('MongoDB read preference for replica set reads.'),
    v.metadata({ examples: ['secondaryPreferred'] }),
  ),
  tlsHost: v.optional(
    v.pipe(
      v.string(),
      v.description('TLS/SSL host for secure connections.'),
      v.metadata({ examples: ['cluster0.example.mongodb.net'] }),
    ),
  ),
  disableTls: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).'),
    v.metadata({ examples: [false] }),
  ),
  skipCertVerification: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  caCertificate: v.optional(
    v.pipe(
      v.string(),
      v.description('PEM encoded CA certificate to validate the MongoDB server certificate.'),
      v.metadata({ examples: ['-----BEGIN CERTIFICATE-----\n...'] }),
    ),
  ),
  settings: ClickPipeMongoDBPipeSettingsSchema,
  tableMappings: v.pipe(
    v.array(ClickPipeMongoDBPipeTableMappingSchema),
    v.description(
      'List of collection mappings defining which MongoDB collections to replicate and how they map to ClickHouse tables.',
    ),
  ),
})

export type ClickPipeMutateMongoDBSource = v.InferOutput<typeof ClickPipeMutateMongoDBSourceSchema>

export const ClickPipePatchMongoDBSourceSchema = v.object({
  credentials: v.optional(PLAINSchema),
  uri: v.pipe(
    v.nullable(v.string()),
    v.description(
      'MongoDB connection URI (mongodb:// or mongodb+srv://). Credentials are redacted in responses; a masked value is never saved as a credential, so a real credential equal to [REDACTED] cannot be set. To change the connection, send the full URI with real credentials; omit this field or resend the redacted value to leave it unchanged.',
    ),
    v.metadata({ examples: ['mongodb+srv://cluster0.example.mongodb.net/mydb'] }),
  ),
  readPreference: v.pipe(
    v.nullable(
      v.picklist(['primary', 'primaryPreferred', 'secondary', 'secondaryPreferred', 'nearest']),
    ),
    v.description('MongoDB read preference for replica set reads.'),
    v.metadata({ examples: ['secondaryPreferred'] }),
  ),
  tlsHost: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('TLS/SSL host for secure connections.'),
      v.metadata({ examples: ['cluster0.example.mongodb.net'] }),
    ),
  ),
  disableTls: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).'),
      v.metadata({ examples: [false] }),
    ),
  ),
  skipCertVerification: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  caCertificate: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('PEM encoded CA certificate to validate the MongoDB server certificate.'),
      v.metadata({ examples: ['-----BEGIN CERTIFICATE-----\n...'] }),
    ),
  ),
  settings: v.optional(ClickPipePatchMongoDBPipeSettingsSchema),
  tableMappingsToAdd: v.optional(
    v.pipe(
      v.pipe(v.array(ClickPipeMongoDBPipeTableMappingSchema), v.minLength(0)),
      v.description(
        'Collection mappings to add to the pipe. Can be an empty array if no collections are being added.',
      ),
    ),
  ),
  tableMappingsToRemove: v.optional(
    v.pipe(
      v.pipe(v.array(ClickPipePatchMongoDBPipeRemoveTableMappingSchema), v.minLength(0)),
      v.description(
        'Collection mappings to remove from the pipe. Only sourceDatabaseName, sourceCollection, and targetTable are required for removal.',
      ),
    ),
  ),
})

export type ClickPipePatchMongoDBSource = v.InferOutput<typeof ClickPipePatchMongoDBSourceSchema>

export const ClickPipePubSubSourceSchema = v.object({
  format: v.pipe(
    v.picklist(['JSONEachRow', 'Avro', 'Protobuf']),
    v.description(
      'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
    ),
    v.metadata({ examples: ['JSONEachRow'] }),
  ),
  projectId: v.pipe(
    v.string(),
    v.description('GCP project ID that owns the Pub/Sub topic.'),
    v.metadata({ examples: ['my-gcp-project'] }),
  ),
  topic: v.pipe(
    v.string(),
    v.description('Pub/Sub topic name (not the fully-qualified path).'),
    v.metadata({ examples: ['my-topic'] }),
  ),
  authentication: v.pipe(
    v.picklist(['SERVICE_ACCOUNT', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY']),
    v.description(
      'Authentication method to use with GCP Pub/Sub. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
    ),
    v.metadata({ examples: ['SERVICE_ACCOUNT'] }),
  ),
  seekType: v.pipe(
    v.picklist(['latest', 'earliest', 'timestamp']),
    v.description(
      'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
    ),
    v.metadata({ examples: ['earliest'] }),
  ),
  seekTimestamp: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
      ),
      v.metadata({ examples: ['2026-04-10T12:00:00Z'] }),
    ),
  ),
  filter: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
      v.description(
        'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
      ),
    ),
  ),
  enableOrdering: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
      ),
    ),
  ),
  ackDeadline: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(600))),
      v.description(
        'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
      ),
    ),
  ),
})

export type ClickPipePubSubSource = v.InferOutput<typeof ClickPipePubSubSourceSchema>

export const ClickPipePostPubSubServiceAccountSourceSchema = v.strictObject({
  format: v.pipe(
    v.picklist(['JSONEachRow', 'Avro', 'Protobuf']),
    v.description(
      'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
    ),
    v.metadata({ examples: ['JSONEachRow'] }),
  ),
  projectId: v.pipe(
    v.string(),
    v.description('GCP project ID that owns the Pub/Sub topic.'),
    v.metadata({ examples: ['my-gcp-project'] }),
  ),
  topic: v.pipe(
    v.string(),
    v.description('Pub/Sub topic name (not the fully-qualified path).'),
    v.metadata({ examples: ['my-topic'] }),
  ),
  authentication: v.pipe(
    v.literal('SERVICE_ACCOUNT'),
    v.description('Authenticate with a GCP service account JSON key.'),
    v.metadata({ examples: ['SERVICE_ACCOUNT'] }),
  ),
  seekType: v.pipe(
    v.picklist(['latest', 'earliest', 'timestamp']),
    v.description(
      'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
    ),
    v.metadata({ examples: ['earliest'] }),
  ),
  seekTimestamp: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
      ),
      v.metadata({ examples: ['2026-04-10T12:00:00Z'] }),
    ),
  ),
  filter: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
      v.description(
        'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
      ),
    ),
  ),
  enableOrdering: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
      ),
    ),
  ),
  ackDeadline: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(600))),
      v.description(
        'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
      ),
    ),
  ),
  serviceAccountKey: ServiceAccountSchema,
})

export type ClickPipePostPubSubServiceAccountSource = v.InferOutput<
  typeof ClickPipePostPubSubServiceAccountSourceSchema
>

export const ClickPipePostPubSubWorkloadIdentitySourceSchema = v.strictObject({
  format: v.pipe(
    v.picklist(['JSONEachRow', 'Avro', 'Protobuf']),
    v.description(
      'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
    ),
    v.metadata({ examples: ['JSONEachRow'] }),
  ),
  projectId: v.pipe(
    v.string(),
    v.description('GCP project ID that owns the Pub/Sub topic.'),
    v.metadata({ examples: ['my-gcp-project'] }),
  ),
  topic: v.pipe(
    v.string(),
    v.description('Pub/Sub topic name (not the fully-qualified path).'),
    v.metadata({ examples: ['my-topic'] }),
  ),
  authentication: v.pipe(
    v.literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY'),
    v.description(
      'SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
    ),
    v.metadata({ examples: ['SERVICE_ACCOUNT_WORKLOAD_IDENTITY'] }),
  ),
  seekType: v.pipe(
    v.picklist(['latest', 'earliest', 'timestamp']),
    v.description(
      'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
    ),
    v.metadata({ examples: ['earliest'] }),
  ),
  seekTimestamp: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
      ),
      v.metadata({ examples: ['2026-04-10T12:00:00Z'] }),
    ),
  ),
  filter: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
      v.description(
        'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
      ),
    ),
  ),
  enableOrdering: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
      ),
    ),
  ),
  ackDeadline: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(600))),
      v.description(
        'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
      ),
    ),
  ),
})

export type ClickPipePostPubSubWorkloadIdentitySource = v.InferOutput<
  typeof ClickPipePostPubSubWorkloadIdentitySourceSchema
>

export const ClickPipePostPubSubSourceSchema = v.union([
  ClickPipePostPubSubServiceAccountSourceSchema,
  ClickPipePostPubSubWorkloadIdentitySourceSchema,
])

export type ClickPipePostPubSubSource = v.InferOutput<typeof ClickPipePostPubSubSourceSchema>

export const ClickPipePatchPubSubSourceSchema = v.object({
  authentication: v.pipe(
    v.nullable(v.picklist(['SERVICE_ACCOUNT', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'])),
    v.description(
      'Authentication method to use with GCP Pub/Sub. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
    ),
    v.metadata({ examples: ['SERVICE_ACCOUNT'] }),
  ),
  ackDeadline: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(600))),
      v.description(
        'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
      ),
    ),
  ),
  serviceAccountKey: v.optional(v.union([ServiceAccountSchema, v.null()])),
})

export type ClickPipePatchPubSubSource = v.InferOutput<typeof ClickPipePatchPubSubSourceSchema>

export const ClickPipesGcpWorkloadIdentityContextSchema = v.partial(
  v.object({
    supported: v.pipe(
      v.boolean(),
      v.description(
        'Whether the ClickPipes deployment supports GCP workload identity, which is in Beta. The principal field identifies the GCP service account used for source access.',
      ),
    ),
    ready: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether the service tenant identity is ready for workload identity authentication.',
      ),
    ),
    principal: v.pipe(
      v.nullable(v.string()),
      v.description(
        'GCP service account used by ClickPipes for workload identity authentication. Grant this service account access to customer source resources.',
      ),
      v.metadata({ examples: ['ch-deadbeef@clickpipes-development.iam.gserviceaccount.com'] }),
    ),
  }),
)

export type ClickPipesGcpWorkloadIdentityContext = v.InferOutput<
  typeof ClickPipesGcpWorkloadIdentityContextSchema
>

export const ClickPipesServiceContextSchema = v.partial(
  v.object({ gcpWorkloadIdentity: ClickPipesGcpWorkloadIdentityContextSchema }),
)

export type ClickPipesServiceContext = v.InferOutput<typeof ClickPipesServiceContextSchema>

export const ClickPipeScalingSchema = v.partial(
  v.object({
    replicas: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(40)),
      v.description('Desired number of replicas. Only for scalable pipes.'),
    ),
    concurrency: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Desired number of concurrency. Only for S3 pipes. If set to 0, concurrency is auto-scaled based on the cluster memory.',
      ),
      v.metadata({ deprecated: true }),
    ),
    replicaCpuMillicores: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(125), v.maxValue(2000)),
      v.description('CPU in millicores for each replica. Only for streaming pipes.'),
    ),
    replicaMemoryGb: v.pipe(
      v.pipe(v.number(), v.minValue(0.5), v.maxValue(8)),
      v.description('Memory in GB for each replica. Only for streaming pipes.'),
    ),
  }),
)

export type ClickPipeScaling = v.InferOutput<typeof ClickPipeScalingSchema>

export const ClickPipeSourceSchema = v.partial(
  v.object({
    kafka: v.union([ClickPipeKafkaSourceSchema, v.null()]),
    objectStorage: v.union([ClickPipeObjectStorageSourceSchema, v.null()]),
    kinesis: v.union([ClickPipeKinesisSourceSchema, v.null()]),
    pubsub: v.union([ClickPipePubSubSourceSchema, v.null()]),
    postgres: v.union([ClickPipePostgresSourceSchema, v.null()]),
    mysql: v.union([ClickPipeMySQLSourceSchema, v.null()]),
    bigquery: v.union([ClickPipeBigQuerySourceSchema, v.null()]),
    mongodb: v.union([ClickPipeMongoDBSourceSchema, v.null()]),
  }),
)

export type ClickPipeSource = v.InferOutput<typeof ClickPipeSourceSchema>

export const ClickPipeDestinationColumnSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the column.')),
    type: v.pipe(v.string(), v.description('Type of the column.')),
  }),
)

export type ClickPipeDestinationColumn = v.InferOutput<typeof ClickPipeDestinationColumnSchema>

export const ClickPipeDestinationTableEngineSchema = v.partial(
  v.object({
    type: v.pipe(
      v.picklist(['MergeTree', 'ReplacingMergeTree', 'SummingMergeTree', 'Null']),
      v.description('Engine type of the destination table.'),
    ),
    versionColumnId: v.pipe(
      v.nullable(v.string()),
      v.description('Column name to use as version for ReplacingMergeTree engine.'),
    ),
    columnIds: v.pipe(
      v.array(v.string()),
      v.description('Column names to sum for SummingMergeTree engine.'),
    ),
  }),
)

export type ClickPipeDestinationTableEngine = v.InferOutput<
  typeof ClickPipeDestinationTableEngineSchema
>

export const ClickPipeDestinationTableDefinitionSchema = v.partial(
  v.object({
    engine: ClickPipeDestinationTableEngineSchema,
    sortingKey: v.pipe(
      v.array(v.string()),
      v.description(
        'Sorting key of the destination table. An entry that matches the name of a column declared in `columns` is used as that column. Any other entry is used as a SQL expression, for example a JSON sub-path such as `payload.workspace_id`. Entries must not contain commas, and every component must be non-Nullable.',
      ),
    ),
    partitionBy: v.pipe(v.string(), v.description('Partition key SQL expression.')),
    primaryKey: v.pipe(v.string(), v.description('Primary key of SQL expression.')),
    ttl: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('TTL SQL expression of the destination table.'),
      v.metadata({ examples: ['toDateTime(event_time) + INTERVAL 30 DAY'] }),
    ),
  }),
)

export type ClickPipeDestinationTableDefinition = v.InferOutput<
  typeof ClickPipeDestinationTableDefinitionSchema
>

export const ClickPipeDestinationSchema = v.partial(
  v.object({
    database: v.pipe(v.string(), v.description('Destination database.')),
    table: v.pipe(
      v.string(),
      v.description(
        'Destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
      ),
    ),
    managedTable: v.pipe(
      v.boolean(),
      v.description(
        'Is the table managed by ClickPipes? Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
      ),
    ),
    tableDefinition: ClickPipeDestinationTableDefinitionSchema,
    columns: v.pipe(
      v.array(ClickPipeDestinationColumnSchema),
      v.description(
        'Columns of the destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
      ),
    ),
  }),
)

export type ClickPipeDestination = v.InferOutput<typeof ClickPipeDestinationSchema>

export const ClickPipeFieldMappingSchema = v.partial(
  v.object({
    sourceField: v.pipe(v.string(), v.description('Source field name.')),
    destinationField: v.pipe(v.string(), v.description('Destination field name.')),
  }),
)

export type ClickPipeFieldMapping = v.InferOutput<typeof ClickPipeFieldMappingSchema>

export const ClickPipeSettingsSchema = v.partial(
  v.object({
    streaming_max_insert_wait_ms: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(500), v.maxValue(60000))),
      v.description(
        'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
      ),
      v.metadata({ examples: [5000] }),
    ),
    object_storage_concurrency: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(35))),
      v.description('Object storage concurrency. Number of concurrent file processing threads'),
      v.metadata({ examples: [1] }),
    ),
    object_storage_polling_interval_ms: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(3600000))),
      v.description(
        'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
      ),
      v.metadata({ examples: [30000] }),
    ),
    object_storage_max_insert_bytes: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(524288000), v.maxValue(10737418240))),
      v.description('Max insert bytes. Number of bytes to process in a single insert batch'),
      v.metadata({ examples: [10737418240] }),
    ),
    object_storage_max_file_count: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000))),
      v.description('Max file count. Maximum number of files to process in a single insert batch'),
      v.metadata({ examples: [100] }),
    ),
    object_storage_max_file_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1048576), v.maxValue(536870912000)),
      v.description(
        'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
      ),
      v.metadata({ examples: [10737418240] }),
    ),
    clickhouse_max_threads: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(64))),
      v.description('Max threads. Maximum number of concurrent threads for file processing'),
      v.metadata({ examples: [8] }),
    ),
    clickhouse_max_insert_threads: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16))),
      v.description('Max insert threads. Maximum number of concurrent insert threads'),
      v.metadata({ examples: [1] }),
    ),
    clickhouse_min_insert_block_size_bytes: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10737418240))),
      v.description(
        'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
      ),
      v.metadata({ examples: [1073741824] }),
    ),
    clickhouse_max_download_threads: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32))),
      v.description('Max download threads. Maximum number of concurrent download threads'),
      v.metadata({ examples: [4] }),
    ),
    clickhouse_parallel_distributed_insert_select: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2))),
      v.description(
        'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
      ),
      v.metadata({ examples: [2] }),
    ),
    kafka_read_committed: v.pipe(
      v.boolean(),
      v.description('Kafka Read Committed. Whether Kafka consumers read only committed messages'),
      v.metadata({ examples: [false] }),
    ),
    object_storage_use_cluster_function: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
      ),
      v.metadata({ examples: [true] }),
    ),
    clickhouse_parallel_view_processing: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type ClickPipeSettings = v.InferOutput<typeof ClickPipeSettingsSchema>

export const ClickPipeSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique ClickPipe ID.'),
    ),
    serviceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the service this ClickPipe belongs to.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Name of the ClickPipe.'),
      v.metadata({ examples: ['my_postgres_pipe'] }),
    ),
    state: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Current lifecycle state of the ClickPipe. For database pipes: "Provisioning" (initial setup), "Setup" (configuring replication), "Snapshot" (initial data load), "Running" (actively replicating), "Pausing" (transitioning to paused state), "Paused" (temporarily paused), "Modifying" (applying configuration updates), "Resync" (swapping resync tables with original tables), "Failed" (error occurred), "Unknown". For streaming/object storage pipes (Kafka, Kinesis, S3): "Unknown" (initial state), "Provisioning" (setting up resources), "Running" (actively ingesting data), "Stopping" (transitioning to stopped state), "Stopped" (manually stopped, can be restarted), "Completed" (batch ingestion finished for object storage), "Failed" (error occurred, pipe stopped), "InternalError" (internal system error).',
      ),
      v.metadata({ examples: ['Running'] }),
    ),
    scaling: ClickPipeScalingSchema,
    source: ClickPipeSourceSchema,
    destination: ClickPipeDestinationSchema,
    fieldMappings: v.pipe(
      v.array(ClickPipeFieldMappingSchema),
      v.description(
        'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
      ),
    ),
    settings: ClickPipeSettingsSchema,
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp of the ClickPipe in ISO 8601 format.'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp of the ClickPipe in ISO 8601 format.'),
    ),
  }),
)

export type ClickPipe = v.InferOutput<typeof ClickPipeSchema>

export const ClickPipePostSourceSchema = v.partial(
  v.object({
    kafka: ClickPipePostKafkaSourceSchema,
    objectStorage: ClickPipePostObjectStorageSourceSchema,
    kinesis: ClickPipePostKinesisSourceSchema,
    pubsub: ClickPipePostPubSubSourceSchema,
    postgres: ClickPipeMutatePostgresSourceSchema,
    mysql: ClickPipeMutateMySQLSourceSchema,
    bigquery: ClickPipeMutateBigQuerySourceSchema,
    mongodb: ClickPipeMutateMongoDBSourceSchema,
    validateSamples: v.pipe(
      v.boolean(),
      v.description(
        'Validate data samples received from data source. It will validate the connection and data availability and correctness. If not enabled, only connection will be validated. This has no effect on Postgres or MySQL pipes, they always only validate the connection and table definitions. This is experimental and can be removed in the future.',
      ),
    ),
  }),
)

export type ClickPipePostSource = v.InferOutput<typeof ClickPipePostSourceSchema>

export const ClickPipePatchSourceSchema = v.partial(
  v.object({
    kafka: ClickPipePatchKafkaSourceSchema,
    objectStorage: ClickPipePatchObjectStorageSourceSchema,
    kinesis: ClickPipePatchKinesisSourceSchema,
    pubsub: ClickPipePatchPubSubSourceSchema,
    postgres: ClickPipePatchPostgresSourceSchema,
    mysql: ClickPipePatchMySQLSourceSchema,
    mongodb: ClickPipePatchMongoDBSourceSchema,
    validateSamples: v.pipe(
      v.boolean(),
      v.description(
        'Validate data samples received from data source. It will validate the connection and data availability and correctness. If not enabled, only connection will be validated. This has no effect on Postgres or MySQL pipes, they always only validate the connection and table definitions. This is experimental and can be removed in the future.',
      ),
    ),
  }),
)

export type ClickPipePatchSource = v.InferOutput<typeof ClickPipePatchSourceSchema>

export const ClickPipeMutateDestinationSchema = v.object({
  database: v.pipe(v.string(), v.description('Destination database.')),
  table: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
      ),
    ),
  ),
  managedTable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Is the table managed by ClickPipes? Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
      ),
    ),
  ),
  tableDefinition: v.optional(ClickPipeDestinationTableDefinitionSchema),
  columns: v.optional(
    v.pipe(
      v.array(ClickPipeDestinationColumnSchema),
      v.description(
        'Columns of the destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
      ),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Optional. Roles to grant to the ClickHouse user that ClickPipe creates. If omitted, the user is granted the default role (`default_role`). Add your custom roles here if required. The role names `clickpipes` and `clickpipes_system` are reserved for internal use and cannot be assigned.',
      ),
    ),
  ),
})

export type ClickPipeMutateDestination = v.InferOutput<typeof ClickPipeMutateDestinationSchema>

export const ClickPipeSettingsPutRequestSchema = v.partial(
  v.object({
    streaming_max_insert_wait_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(500), v.maxValue(60000)),
      v.description(
        'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
      ),
      v.metadata({ examples: [5000] }),
    ),
    object_storage_concurrency: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(35)),
      v.description('Object storage concurrency. Number of concurrent file processing threads'),
      v.metadata({ examples: [1] }),
    ),
    object_storage_polling_interval_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(3600000)),
      v.description(
        'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
      ),
      v.metadata({ examples: [30000] }),
    ),
    object_storage_max_insert_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(524288000), v.maxValue(10737418240)),
      v.description('Max insert bytes. Number of bytes to process in a single insert batch'),
      v.metadata({ examples: [10737418240] }),
    ),
    object_storage_max_file_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
      v.description('Max file count. Maximum number of files to process in a single insert batch'),
      v.metadata({ examples: [100] }),
    ),
    object_storage_max_file_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1048576), v.maxValue(536870912000)),
      v.description(
        'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
      ),
      v.metadata({ examples: [10737418240] }),
    ),
    clickhouse_max_threads: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(64)),
      v.description('Max threads. Maximum number of concurrent threads for file processing'),
      v.metadata({ examples: [8] }),
    ),
    clickhouse_max_insert_threads: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16)),
      v.description('Max insert threads. Maximum number of concurrent insert threads'),
      v.metadata({ examples: [1] }),
    ),
    clickhouse_min_insert_block_size_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10737418240)),
      v.description(
        'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
      ),
      v.metadata({ examples: [1073741824] }),
    ),
    clickhouse_max_download_threads: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32)),
      v.description('Max download threads. Maximum number of concurrent download threads'),
      v.metadata({ examples: [4] }),
    ),
    clickhouse_parallel_distributed_insert_select: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2)),
      v.description(
        'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
      ),
      v.metadata({ examples: [2] }),
    ),
    kafka_read_committed: v.pipe(
      v.boolean(),
      v.description('Kafka Read Committed. Whether Kafka consumers read only committed messages'),
      v.metadata({ examples: [false] }),
    ),
    object_storage_use_cluster_function: v.pipe(
      v.boolean(),
      v.description(
        'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
      ),
      v.metadata({ examples: [true] }),
    ),
    clickhouse_parallel_view_processing: v.pipe(
      v.boolean(),
      v.description(
        'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type ClickPipeSettingsPutRequest = v.InferOutput<typeof ClickPipeSettingsPutRequestSchema>

export const ClickPipePatchDestinationSchema = v.partial(
  v.object({
    columns: v.pipe(
      v.array(ClickPipeDestinationColumnSchema),
      v.description(
        'Columns of the destination table. This will not update the table schema, only the ClickPipe configuration.',
      ),
    ),
  }),
)

export type ClickPipePatchDestination = v.InferOutput<typeof ClickPipePatchDestinationSchema>

export const ClickPipesCdcScalingSchema = v.partial(
  v.object({
    replicaCpuMillicores: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1000), v.maxValue(32000), v.multipleOf(1000)),
      v.description('CPU in millicores for DB ClickPipes.'),
      v.metadata({ examples: [2000] }),
    ),
    replicaMemoryGb: v.pipe(
      v.pipe(v.number(), v.minValue(4), v.maxValue(128), v.multipleOf(4)),
      v.description('Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.'),
      v.metadata({ examples: [8] }),
    ),
  }),
)

export type ClickPipesCdcScaling = v.InferOutput<typeof ClickPipesCdcScalingSchema>

export const ClickPipeSchemaDiscoverySourceSchema = v.partial(
  v.object({
    kafka: ClickPipePostKafkaSourceSchema,
    kinesis: ClickPipePostKinesisSourceSchema,
    pubsub: ClickPipePostPubSubSourceSchema,
    objectStorage: ClickPipePostObjectStorageSourceSchema,
  }),
)

export type ClickPipeSchemaDiscoverySource = v.InferOutput<
  typeof ClickPipeSchemaDiscoverySourceSchema
>

export const ClickPipeSchemaDiscoveryFieldSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the inferred field.'),
      v.metadata({ examples: ['user_id'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Inferred ClickHouse data type of the field.'),
      v.metadata({ examples: ['Int64'] }),
    ),
    optional: v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether the field is optional (nullable) in the source.'),
    ),
    isVirtual: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether the field is metadata added by ClickPipes (for example `_topic` or `_path`) rather than part of the source data.',
      ),
    ),
    isVirtualDisabledDefault: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether this metadata field is left unselected by default when building destination columns.',
      ),
    ),
  }),
)

export type ClickPipeSchemaDiscoveryField = v.InferOutput<
  typeof ClickPipeSchemaDiscoveryFieldSchema
>

export const ClickPipeSchemaDiscoveryMetaSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description('Source-specific schema discovery metadata.'),
)

export type ClickPipeSchemaDiscoveryMeta = v.InferOutput<typeof ClickPipeSchemaDiscoveryMetaSchema>

export const ClickPipeSchemaDiscoveryResponseSchema = v.partial(
  v.object({
    fields: v.pipe(
      v.array(ClickPipeSchemaDiscoveryFieldSchema),
      v.description('Inferred schema fields with their ClickHouse data types.'),
    ),
    meta: v.union([ClickPipeSchemaDiscoveryMetaSchema, v.null()]),
  }),
)

export type ClickPipeSchemaDiscoveryResponse = v.InferOutput<
  typeof ClickPipeSchemaDiscoveryResponseSchema
>

export const ActivitySchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Unique activity ID.')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the activity. ISO-8601.'),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        "Type of the activity. One of 'create_organization', 'delete_organization', 'organization_update_name', 'transfer_service_in', 'transfer_service_out', 'save_payment_method', 'marketplace_subscription', 'migrate_marketplace_billing_details_in', 'migrate_marketplace_billing_details_out', 'organization_update_tier', 'organization_invite_create', 'organization_invite_delete', 'organization_member_join', 'organization_member_add', 'organization_member_leave', 'organization_member_delete', 'organization_member_update_role', 'organization_member_update_roles', 'organization_member_update_mfa_method', 'organization_saml_connection_create', 'organization_saml_connection_update', 'user_login', 'user_login_failed', 'user_logout', 'key_create', 'key_delete', 'openapi_key_update', 'service_create', 'service_start', 'service_stop', 'service_awaken', 'service_idle', 'service_running', 'service_partially_running', 'service_delete', 'service_update_name', 'service_update_ip_access_list', 'service_update_autoscaling_memory', 'service_update_autoscaling_idling', 'service_update_password', 'service_update_autoscaling_replicas', 'service_update_max_allowable_replicas', 'service_update_backup_configuration', 'service_restore_backup', 'service_update_release_channel', 'service_update_gpt_usage_consent', 'service_update_private_endpoints', 'service_import_to_organization', 'service_export_from_organization', 'service_maintenance_start', 'service_maintenance_end', 'service_update_core_dump', 'service_update_deletion_protection', 'service_update_autoscaling_schedule', 'service_update_query_endpoints', 'service_update_direct_connection', 'service_update_sql_console_jwt_auth', 'service_update_snapshot_configuration', 'service_update_collector_ip_access_list', 'service_update_mysql_interface', 'service_update_upgrade_window', 'service_delete_upgrade_window', 'service_trigger_failover', 'service_trigger_recovery', 'service_mcp_enabled', 'service_mcp_disabled', 'service_upgrade', 'service_scaled_down_for_tier_change', 'service_encryption_key_check_failed', 'service_encryption_key_rotation_failed', 'service_encryption_key_rotated', 'service_stop_encryption_key_inaccessible', 'service_restart_encryption_key_rotation', 'backup_delete', 'backup_bucket_create', 'backup_bucket_update', 'backup_bucket_delete', 'backup_bucket_archive', 'warehouse_update_name', 'warehouse_update_release_channel', 'role_create', 'role_update', 'role_delete', 'role_resources_delete', 'organization_member_remove_roles', 'scim_user_profile_update', 'scim_group_create', 'scim_group_update', 'scim_group_delete', 'organization_saml_connection_delete', 'organization_update_saml_query_ownership_migration', 'organization_approved_domain_verify', 'organization_approved_domain_update', 'organization_approved_domain_delete', 'organization_approved_domain_auto_join', 'organization_approved_domain_auto_invite', 'datadog_integration_create', 'datadog_integration_delete', 'organization_update_spend_alert', 'organization_update_core_dumps', 'organization_update_ai_support', 'organization_update_ai_data_sharing', 'organization_update_private_endpoints', 'organization_update_pci_compliance', 'organization_update_hipaa_status', 'organization_security_contact_add', 'organization_security_contact_remove', 'organization_security_contact_replace', 'organization_update_public_preview', 'byoc_infrastructure_update_customer_authorized_access', 'transfer_credits_in', 'transfer_credits_out', 'promo_code_claim', 'schema_advisor_seed', 'schema_advisor_generate_plan', 'schema_advisor_approve_plan', 'schema_advisor_start_deployment', 'schema_advisor_start_benchmark', 'schema_advisor_run_benchmark', 'schema_advisor_start_promotion', 'schema_advisor_exchange_tables', 'schema_advisor_drop_sandbox', 'udf_create', 'udf_update', 'udf_delete', 'udf_version_create', 'udf_version_delete', 'udf_attach', 'udf_detach', 'udf_update_services', 'udf_redeploy', 'udf_rebuild', 'postgres_action'. New values may be added; treat unknown values as valid.",
      ),
      v.metadata({ examples: ['service_create'] }),
    ),
    actorType: v.pipe(
      v.picklist(['user', 'support', 'system', 'api']),
      v.description("Type of the actor: 'user', 'support', 'system', 'api'."),
    ),
    actorId: v.pipe(v.string(), v.description('Unique actor ID.')),
    actorDetails: v.pipe(v.string(), v.description('Additional information about the actor.')),
    actorIpAddress: v.pipe(
      v.string(),
      v.description("IP address of the actor. Defined for 'user' and 'api' actor types."),
    ),
    organizationId: v.pipe(
      v.string(),
      v.description('Scope of the activity: organization ID this activity is related to.'),
    ),
    serviceId: v.pipe(
      v.string(),
      v.description('Scope of the activity: service ID this activity is related to.'),
    ),
    userAgent: v.pipe(v.string(), v.description('User agent of the actor')),
    targetKeyId: v.pipe(
      v.string(),
      v.description("For 'openapi_key_update' activities: the ID of the API key that was updated."),
    ),
    keyUpdateType: v.pipe(
      v.picklist([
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
      ]),
      v.description("For 'openapi_key_update' activities: the type of update that was performed."),
    ),
    targetRoleIds: v.pipe(
      v.array(v.string()),
      v.description('For role and actor-role activities: IDs of the affected roles.'),
    ),
    targetRoleNames: v.pipe(
      v.array(v.string()),
      v.description(
        'For role and actor-role activities: names of the affected roles, when recorded.',
      ),
    ),
    targetActorIds: v.pipe(
      v.array(v.string()),
      v.description(
        "For 'organization_member_update_roles' and 'organization_member_remove_roles' activities: IDs of the affected actors (e.g. 'user/<id>').",
      ),
    ),
    targetResourceIds: v.pipe(
      v.array(v.string()),
      v.description(
        "For 'role_resources_delete' activities: IDs of the deleted resources the roles referenced.",
      ),
    ),
    deletionProtectionBypassed: v.pipe(
      v.boolean(),
      v.description(
        "For 'service_delete' activities: true when a deletion protection override was recorded for the delete. Omitted when none was recorded.",
      ),
    ),
  }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const AwsBackupBucketSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique backup bucket ID'),
    ),
    bucketProvider: v.pipe(v.literal('AWS'), v.description('Bucket provider')),
    bucketPath: v.pipe(v.string(), v.description('Bucket path')),
    iamRoleArn: v.pipe(v.string(), v.description('AWS Role ARN')),
    iamRoleSessionName: v.pipe(v.string(), v.description('AWS  Role session name')),
    iamRoleExternalId: v.pipe(
      v.string(),
      v.description(
        'External ID the IAM role trust policy requires when the data plane assumes the role',
      ),
    ),
  }),
)

export type AwsBackupBucket = v.InferOutput<typeof AwsBackupBucketSchema>

export const GcpBackupBucketSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique backup bucket ID'),
    ),
    bucketProvider: v.pipe(v.literal('GCP'), v.description('Bucket provider')),
    bucketPath: v.pipe(v.string(), v.description('Bucket path')),
    accessKeyId: v.pipe(v.string(), v.description('Access Key ID (HMAC key)')),
  }),
)

export type GcpBackupBucket = v.InferOutput<typeof GcpBackupBucketSchema>

export const AzureBackupBucketSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique backup bucket ID.'),
    ),
    bucketProvider: v.pipe(v.literal('AZURE'), v.description('Bucket provider')),
    containerName: v.pipe(v.string(), v.description('Container Name')),
  }),
)

export type AzureBackupBucket = v.InferOutput<typeof AzureBackupBucketSchema>

export const BackupBucketSchema = v.union([
  AwsBackupBucketSchema,
  GcpBackupBucketSchema,
  AzureBackupBucketSchema,
])

export type BackupBucket = v.InferOutput<typeof BackupBucketSchema>

export const AwsBackupBucketPropertiesSchema = v.partial(
  v.object({
    bucketProvider: v.pipe(v.literal('AWS'), v.description('Bucket provider')),
    bucketPath: v.pipe(v.string(), v.description('Bucket path')),
    iamRoleArn: v.pipe(v.string(), v.description('AWS IAM Role')),
    iamRoleSessionName: v.pipe(v.string(), v.description('AWS IAM Role')),
    iamRoleExternalId: v.pipe(
      v.string(),
      v.description(
        'External ID the IAM role trust policy requires when the data plane assumes the role',
      ),
    ),
  }),
)

export type AwsBackupBucketProperties = v.InferOutput<typeof AwsBackupBucketPropertiesSchema>

export const GcpBackupBucketPropertiesSchema = v.partial(
  v.object({
    bucketProvider: v.pipe(v.literal('GCP'), v.description('Bucket provider')),
    bucketPath: v.pipe(v.string(), v.description('Bucket path')),
    accessKeyId: v.pipe(v.string(), v.description('Access Key ID (HMAC key)')),
  }),
)

export type GcpBackupBucketProperties = v.InferOutput<typeof GcpBackupBucketPropertiesSchema>

export const AzureBackupBucketPropertiesSchema = v.partial(
  v.object({
    bucketProvider: v.pipe(v.literal('AZURE'), v.description('Bucket provider')),
    containerName: v.pipe(v.string(), v.description('Container Name')),
  }),
)

export type AzureBackupBucketProperties = v.InferOutput<typeof AzureBackupBucketPropertiesSchema>

export const BackupBucketPropertiesSchema = v.union([
  AwsBackupBucketPropertiesSchema,
  GcpBackupBucketPropertiesSchema,
  AzureBackupBucketPropertiesSchema,
])

export type BackupBucketProperties = v.InferOutput<typeof BackupBucketPropertiesSchema>

export const AwsBackupBucketPostRequestV1Schema = v.partial(
  v.object({
    bucketProvider: v.pipe(v.literal('AWS'), v.description('Bucket provider')),
    bucketPath: v.pipe(v.string(), v.description('Bucket path')),
    iamRoleArn: v.pipe(v.string(), v.description('AWS Role ARN')),
    iamRoleSessionName: v.pipe(v.string(), v.description('AWS Role session name')),
    iamRoleExternalId: v.pipe(
      v.string(),
      v.description(
        'External ID the IAM role trust policy requires when the data plane assumes the role',
      ),
    ),
  }),
)

export type AwsBackupBucketPostRequestV1 = v.InferOutput<typeof AwsBackupBucketPostRequestV1Schema>

export const GcpBackupBucketPostRequestV1Schema = v.partial(
  v.object({
    bucketProvider: v.pipe(v.literal('GCP'), v.description('Bucket provider')),
    bucketPath: v.pipe(v.string(), v.description('Bucket path')),
    accessKeyId: v.pipe(v.string(), v.description('Access Key ID (HMAC key)')),
    secretAccessKey: v.pipe(v.string(), v.description('Secret Access Key (HMAC secret key)')),
  }),
)

export type GcpBackupBucketPostRequestV1 = v.InferOutput<typeof GcpBackupBucketPostRequestV1Schema>

export const AzureBackupBucketPostRequestV1Schema = v.partial(
  v.object({
    bucketProvider: v.pipe(v.literal('AZURE'), v.description('Bucket provider')),
    containerName: v.pipe(v.string(), v.description('Container Name')),
    connectionString: v.pipe(v.string(), v.description('Connection String')),
  }),
)

export type AzureBackupBucketPostRequestV1 = v.InferOutput<
  typeof AzureBackupBucketPostRequestV1Schema
>

export const BackupBucketPostRequestSchema = v.union([
  AwsBackupBucketPostRequestV1Schema,
  GcpBackupBucketPostRequestV1Schema,
  AzureBackupBucketPostRequestV1Schema,
])

export type BackupBucketPostRequest = v.InferOutput<typeof BackupBucketPostRequestSchema>

export const AwsBackupBucketPatchRequestV1Schema = v.partial(
  v.object({
    bucketProvider: v.pipe(v.literal('AWS'), v.description('Bucket provider')),
    bucketPath: v.pipe(v.string(), v.description('Bucket path')),
    iamRoleArn: v.pipe(v.string(), v.description('AWS Role ARN')),
    iamRoleSessionName: v.pipe(v.nullable(v.string()), v.description('AWS IAM Role session name')),
    iamRoleExternalId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'External ID the IAM role trust policy requires when the data plane assumes the role. Set to `null` to clear it.',
      ),
    ),
  }),
)

export type AwsBackupBucketPatchRequestV1 = v.InferOutput<
  typeof AwsBackupBucketPatchRequestV1Schema
>

export const GcpBackupBucketPatchRequestV1Schema = v.partial(
  v.object({
    bucketProvider: v.pipe(v.literal('GCP'), v.description('Bucket provider')),
    bucketPath: v.pipe(v.string(), v.description('Bucket path')),
    accessKeyId: v.pipe(v.string(), v.description('Access Key ID (HMAC key)')),
    secretAccessKey: v.pipe(v.string(), v.description('Secret Access Key (HMAC secret key)')),
  }),
)

export type GcpBackupBucketPatchRequestV1 = v.InferOutput<
  typeof GcpBackupBucketPatchRequestV1Schema
>

export const AzureBackupBucketPatchRequestV1Schema = v.partial(
  v.object({
    bucketProvider: v.pipe(v.literal('AZURE'), v.description('Bucket provider')),
    containerName: v.pipe(v.string(), v.description('Container Name')),
    connectionString: v.pipe(v.string(), v.description('Connection String')),
  }),
)

export type AzureBackupBucketPatchRequestV1 = v.InferOutput<
  typeof AzureBackupBucketPatchRequestV1Schema
>

export const BackupBucketPatchRequestSchema = v.union([
  AwsBackupBucketPatchRequestV1Schema,
  GcpBackupBucketPatchRequestV1Schema,
  AzureBackupBucketPatchRequestV1Schema,
])

export type BackupBucketPatchRequest = v.InferOutput<typeof BackupBucketPatchRequestSchema>

export const BackupConfigurationSchema = v.partial(
  v.object({
    backupPeriodInHours: v.pipe(
      v.number(),
      v.description('The interval in hours between each backup.'),
    ),
    backupRetentionPeriodInHours: v.pipe(
      v.number(),
      v.description(
        'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
      ),
    ),
    backupStartTime: v.pipe(
      v.string(),
      v.description(
        'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
      ),
    ),
  }),
)

export type BackupConfiguration = v.InferOutput<typeof BackupConfigurationSchema>

export const BackupSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique backup ID.'),
    ),
    status: v.pipe(
      v.picklist(['done', 'error', 'in_progress']),
      v.description("Status of the backup: 'done', 'error', 'in_progress'."),
    ),
    serviceId: v.pipe(v.string(), v.description('Name ')),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Backup start timestamp. ISO-8601.'),
    ),
    finishedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Backup finish timestamp. ISO-8601. Available only for finished backups'),
    ),
    sizeInBytes: v.pipe(v.number(), v.description('Size of the backup in bytes.')),
    durationInSeconds: v.pipe(
      v.number(),
      v.description(
        'Time in seconds it took to perform the backup. If the status still in_progress, this is the time in seconds since the backup started until now.',
      ),
    ),
    type: v.pipe(
      v.picklist(['full', 'incremental']),
      v.description('Backup type ("full" or "incremental").'),
    ),
    backupName: v.pipe(v.string(), v.description('Backup name on the external backup bucket.')),
    bucket: v.pipe(
      v.union([
        AwsBackupBucketPropertiesSchema,
        GcpBackupBucketPropertiesSchema,
        AzureBackupBucketPropertiesSchema,
      ]),
      v.description('Backup bucket where the backup is stored.'),
    ),
  }),
)

export type Backup = v.InferOutput<typeof BackupSchema>

export const SnapshotSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique snapshot ID.'),
    ),
    status: v.pipe(
      v.picklist(['done', 'error', 'in_progress', 'throttled']),
      v.description(
        "Status of the snapshot: 'done', 'error', 'in_progress', 'throttled'. 'throttled' means snapshot creation was rate-limited and will be retried.",
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.description('ID of the service the snapshot was created from.'),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Snapshot start timestamp. ISO-8601.'),
    ),
    finishedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Snapshot finish timestamp. ISO-8601. Available only for finished snapshots'),
    ),
    sizeInBytes: v.pipe(v.number(), v.description('Size of the snapshot in bytes.')),
    durationInSeconds: v.pipe(
      v.number(),
      v.description(
        'Time in seconds it took to perform the snapshot. If the status is in_progress or throttled, this is the time in seconds since the snapshot started until now.',
      ),
    ),
    type: v.pipe(
      v.literal('full'),
      v.description('Snapshot type. Always "full" — snapshots never chain off a parent.'),
    ),
    backupName: v.pipe(v.string(), v.description('Snapshot name on the external backup bucket.')),
    bucket: v.pipe(
      v.union([
        AwsBackupBucketPropertiesSchema,
        GcpBackupBucketPropertiesSchema,
        AzureBackupBucketPropertiesSchema,
      ]),
      v.description('Backup bucket where the snapshot is stored.'),
    ),
  }),
)

export type Snapshot = v.InferOutput<typeof SnapshotSchema>

export const NotificationSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique notification ID.'),
    v.metadata({ examples: ['1b7e0a94-2d0f-4c3a-8f1e-6c9b2d5a4e7f'] }),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'Notification type. New types are added over time, so treat this as an open set.',
    ),
    v.metadata({ examples: ['service_backup_failed'] }),
  ),
  severity: v.pipe(
    v.string(),
    v.description("Severity of the notification. One of 'info', 'warning', 'critical'."),
    v.metadata({ examples: ['warning'] }),
  ),
  resourceType: v.pipe(
    v.string(),
    v.description(
      "Kind of resource the notification is about. One of 'service', 'organization', 'clickpipe', 'postgres'.",
    ),
    v.metadata({ examples: ['service'] }),
  ),
  resourceId: v.pipe(v.string(), v.description('ID of the resource the notification is about.')),
  resourceName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name the resource had when the notification was created. Absent for most notification types; use `resourceId` to identify the resource.',
      ),
    ),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the notification was created. ISO-8601.'),
    v.metadata({ examples: ['2026-10-07T09:30:00Z'] }),
  ),
  title: v.pipe(
    v.string(),
    v.description('Short human-readable summary.'),
    v.metadata({ examples: ['Backup failed for analytics-prod'] }),
  ),
  description: v.pipe(
    v.string(),
    v.description('Human-readable body as plain text, with any links written as "label (url)".'),
    v.metadata({
      examples: [
        'A scheduled backup for analytics-prod did not complete. Review the backup settings (https://console.clickhouse.cloud/services/abc/backups).',
      ],
    }),
  ),
})

export type Notification = v.InferOutput<typeof NotificationSchema>

export const SnapshotConfigurationSchema = v.partial(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether scheduled snapshots are enabled for the service.'),
    ),
    gap: v.pipe(
      v.number(),
      v.description(
        'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
      ),
    ),
    timeFrame: v.pipe(
      v.number(),
      v.description(
        'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
      ),
    ),
  }),
)

export type SnapshotConfiguration = v.InferOutput<typeof SnapshotConfigurationSchema>

export const ReplicaAwareRoutingSchema = v.object({
  httpEnabled: v.pipe(
    v.boolean(),
    v.description(
      'Whether replica aware routing is enabled for HTTP connections. When enabled, clients must send the X-ClickHouse-Replica-Tag header. Enabling this changes HTTP connection behavior for the service.',
    ),
  ),
  nativeEnabled: v.pipe(
    v.boolean(),
    v.description('Whether replica aware routing is enabled for native protocol connections.'),
  ),
})

export type ReplicaAwareRouting = v.InferOutput<typeof ReplicaAwareRoutingSchema>

export const ReplicaAwareRoutingPatchRequestSchema = v.partial(
  v.object({
    httpEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether replica aware routing is enabled for HTTP connections. Omit to leave unchanged.',
      ),
    ),
    nativeEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether replica aware routing is enabled for native protocol connections. Omit to leave unchanged.',
      ),
    ),
  }),
)

export type ReplicaAwareRoutingPatchRequest = v.InferOutput<
  typeof ReplicaAwareRoutingPatchRequestSchema
>

export const ClickStackAlertChartConfigOverlaySchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Display name for the alert query. Used in notification titles and as an alert-name fallback when the alert itself has no name.',
      ),
      v.metadata({ examples: ['Error Rate Query'] }),
    ),
    where: v.pipe(
      v.string(),
      v.description(
        'Chart-level filter applied on top of every select item\'s own "where" (combined via AND). Builder variants only; rejected on Raw SQL variants (filter inside the sqlTemplate instead).',
      ),
      v.metadata({ examples: ['ServiceName:api'] }),
    ),
    whereLanguage: v.pipe(
      v.picklist(['sql', 'lucene']),
      v.description('Language of the chart-level "where" filter.'),
    ),
  }),
)

export type ClickStackAlertChartConfigOverlay = v.InferOutput<
  typeof ClickStackAlertChartConfigOverlaySchema
>

export const ClickStackNumberFormatSchema = v.partial(
  v.object({
    output: v.pipe(
      v.picklist([
        'currency',
        'percent',
        'byte',
        'time',
        'number',
        'data_rate',
        'throughput',
        'duration',
      ]),
      v.description('Output format applied to the number.'),
      v.metadata({ examples: ['number'] }),
    ),
    mantissa: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of decimal places.'),
      v.metadata({ examples: [2] }),
    ),
    thousandSeparated: v.pipe(
      v.boolean(),
      v.description('Whether to use thousand separators.'),
      v.metadata({ examples: [true] }),
    ),
    average: v.pipe(
      v.boolean(),
      v.description('Whether to show as average.'),
      v.metadata({ examples: [false] }),
    ),
    decimalBytes: v.pipe(
      v.boolean(),
      v.description('Use decimal bytes (1000) vs binary bytes (1024).'),
      v.metadata({ examples: [false] }),
    ),
    factor: v.pipe(
      v.number(),
      v.description('Multiplication factor.'),
      v.metadata({ examples: [1] }),
    ),
    currencySymbol: v.pipe(
      v.string(),
      v.description('Currency symbol for currency format.'),
      v.metadata({ examples: ['$'] }),
    ),
    numericUnit: v.pipe(
      v.picklist([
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
      ]),
      v.description('Numeric unit for data, data rate, or throughput formats.'),
      v.metadata({ examples: ['bytes_iec'] }),
    ),
    unit: v.pipe(v.string(), v.description('Custom unit label.'), v.metadata({ examples: ['ms'] })),
  }),
)

export type ClickStackNumberFormat = v.InferOutput<typeof ClickStackNumberFormatSchema>

export const ClickStackSelectItemSchema = v.object({
  aggFn: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Aggregation function to apply. "count" does not require a valueExpression; "quantile" requires a level field indicating the desired percentile (e.g., 0.95).',
    ),
    v.metadata({ examples: ['count'] }),
  ),
  valueExpression: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Expression for the column or value to aggregate. Must be omitted when aggFn is "count"; required for all other aggFn values.',
      ),
      v.metadata({ examples: ['Duration'] }),
    ),
  ),
  alias: v.optional(
    v.pipe(
      v.string(),
      v.description('Display alias for this select item in chart legends.'),
      v.metadata({ examples: ['Request Duration'] }),
    ),
  ),
  level: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Percentile level; only valid when aggFn is "quantile". Allowed values: 0.5, 0.9, 0.95, 0.99.',
      ),
    ),
  ),
  where: v.optional(
    v.pipe(
      v.string(),
      v.description('SQL or Lucene filter condition applied before aggregation.'),
      v.metadata({ examples: ['service:api'] }),
    ),
  ),
  whereLanguage: v.optional(
    v.pipe(v.picklist(['sql', 'lucene']), v.description('Query language for the where clause.')),
  ),
  metricName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name of the metric to aggregate; only applicable when the source is a metrics source.',
      ),
      v.metadata({ examples: ['http.server.duration'] }),
    ),
  ),
  metricType: v.optional(
    v.pipe(
      v.picklist(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram']),
      v.description('Metric type; only applicable when the source is a metrics source.'),
    ),
  ),
  periodAggFn: v.optional(
    v.pipe(
      v.literal('delta'),
      v.description(
        'Optional period aggregation function for Gauge metrics (e.g., compute the delta over the period).',
      ),
      v.metadata({ examples: ['delta'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
})

export type ClickStackSelectItem = v.InferOutput<typeof ClickStackSelectItemSchema>

export const ClickStackFormulaSchema = v.object({
  expression: v.pipe(
    v.string(),
    v.description(
      'Arithmetic expression over the select items by position, e.g. "A / (A + B) * 100" for a success-rate percentage.',
    ),
    v.metadata({ examples: ['A / (A + B) * 100'] }),
  ),
  alias: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Display label for the formula series in chart legends and column headers. Falls back to the raw expression text when unset.',
      ),
      v.metadata({ examples: ['Success rate %'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
})

export type ClickStackFormula = v.InferOutput<typeof ClickStackFormulaSchema>

export const ClickStackLineBuilderChartConfigSchema = v.object({
  displayType: v.pipe(
    v.literal('line'),
    v.description('Display type discriminator. Must be "line" for line charts.'),
    v.metadata({ examples: ['line'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  select: v.pipe(
    v.array(ClickStackSelectItemSchema),
    v.description(
      'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
    ),
  ),
  groupBy: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Field expression to group results by (creates separate lines per group value).',
      ),
      v.metadata({ examples: ['host'] }),
    ),
  ),
  asRatio: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Plot select[0] / select[1] as a ratio. Requires exactly two select items.'),
    ),
  ),
  alignDateRangeToGranularity: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Expand date range boundaries to the query granularity interval.'),
    ),
  ),
  fillNulls: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Fill missing time buckets with zero instead of leaving gaps.'),
    ),
  ),
  fitYAxisToData: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Set the y-axis lower bound to the minimum of the displayed data instead of zero, making small fluctuations between series easier to see.',
      ),
    ),
  ),
  lineInterpolation: v.optional(
    v.pipe(
      v.picklist(['smooth', 'linear', 'step']),
      v.description('How points are connected. Defaults to "smooth" when omitted.'),
      v.metadata({ examples: ['step'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  compareToPreviousPeriod: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Overlay the equivalent previous time period for comparison.'),
    ),
  ),
  seriesLimit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
  formulas: v.optional(
    v.pipe(
      v.array(ClickStackFormulaSchema),
      v.description(
        'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
      ),
    ),
  ),
  showOperandSeries: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
      ),
    ),
  ),
})

export type ClickStackLineBuilderChartConfig = v.InferOutput<
  typeof ClickStackLineBuilderChartConfigSchema
>

export const ClickStackLineRawSqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('sql'),
    v.description('Must be "sql" to use the Raw SQL chart config variant.'),
    v.metadata({ examples: ['sql'] }),
  ),
  connectionId: v.pipe(
    v.string(),
    v.description(
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
  sqlTemplate: v.pipe(
    v.string(),
    v.description('SQL query template to execute. Supports HyperDX template variables.'),
    v.metadata({
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  ),
  sourceId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      ),
      v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  displayType: v.pipe(
    v.literal('line'),
    v.description('Display as a line time-series chart.'),
    v.metadata({ examples: ['line'] }),
  ),
  compareToPreviousPeriod: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Overlay the equivalent previous time period for comparison.'),
    ),
  ),
  fillNulls: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Fill missing time buckets with zero instead of leaving gaps.'),
    ),
  ),
  alignDateRangeToGranularity: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Expand date range boundaries to the query granularity interval.'),
    ),
  ),
  fitYAxisToData: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Set the y-axis lower bound to the minimum of the displayed data instead of zero, making small fluctuations between series easier to see.',
      ),
    ),
  ),
  lineInterpolation: v.optional(
    v.pipe(
      v.picklist(['smooth', 'linear', 'step']),
      v.description('How points are connected. Defaults to "smooth" when omitted.'),
      v.metadata({ examples: ['step'] }),
    ),
  ),
})

export type ClickStackLineRawSqlChartConfig = v.InferOutput<
  typeof ClickStackLineRawSqlChartConfigSchema
>

export const ClickStackPromqlRangeExpressionSchema = v.object({
  expression: v.pipe(
    v.string(),
    v.description(
      'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
    ),
    v.metadata({ examples: ['sum by (job) (rate(http_requests_total[$__rate_interval]))'] }),
  ),
  alias: v.optional(
    v.pipe(
      v.string(),
      v.description('Prefixed to every series name this expression produces.'),
      v.metadata({ examples: ['Requests'] }),
    ),
  ),
})

export type ClickStackPromqlRangeExpression = v.InferOutput<
  typeof ClickStackPromqlRangeExpressionSchema
>

export const ClickStackLinePromqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('promql'),
    v.description('Must be "promql" to use the PromQL chart config variant.'),
    v.metadata({ examples: ['promql'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the PromQL source to query. Must be a source of kind "promql".'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a333333'] }),
  ),
  granularity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      ),
      v.metadata({ examples: ['5 minute'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  expressions: v.pipe(
    v.array(ClickStackPromqlRangeExpressionSchema),
    v.description('PromQL expressions to plot.'),
  ),
  legendTemplate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Template for series names, using the series' Prometheus labels in double braces.",
      ),
      v.metadata({ examples: ['{{job}} - {{instance}}'] }),
    ),
  ),
  fillNulls: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Fill missing time buckets with zero instead of leaving gaps.'),
    ),
  ),
  alignDateRangeToGranularity: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Expand date range boundaries to the query granularity interval.'),
    ),
  ),
  seriesLimit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
  displayType: v.pipe(
    v.literal('line'),
    v.description('Display as a line time-series chart.'),
    v.metadata({ examples: ['line'] }),
  ),
  compareToPreviousPeriod: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Overlay the equivalent previous time period for comparison.'),
    ),
  ),
  lineInterpolation: v.optional(
    v.pipe(
      v.picklist(['smooth', 'linear', 'step']),
      v.description('How points are connected. Defaults to "smooth" when omitted.'),
      v.metadata({ examples: ['step'] }),
    ),
  ),
})

export type ClickStackLinePromqlChartConfig = v.InferOutput<
  typeof ClickStackLinePromqlChartConfigSchema
>

export const ClickStackLineChartConfigSchema = v.union([
  ClickStackLineBuilderChartConfigSchema,
  ClickStackLineRawSqlChartConfigSchema,
  ClickStackLinePromqlChartConfigSchema,
])

export type ClickStackLineChartConfig = v.InferOutput<typeof ClickStackLineChartConfigSchema>

export const ClickStackAlertLineBuilderChartConfigSchema = v.intersect([
  ClickStackLineBuilderChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export type ClickStackAlertLineBuilderChartConfig = v.InferOutput<
  typeof ClickStackAlertLineBuilderChartConfigSchema
>

export const ClickStackAlertLineRawSqlChartConfigSchema = v.intersect([
  ClickStackLineRawSqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export type ClickStackAlertLineRawSqlChartConfig = v.InferOutput<
  typeof ClickStackAlertLineRawSqlChartConfigSchema
>

export const ClickStackAlertLinePromqlChartConfigSchema = v.intersect([
  ClickStackLinePromqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export type ClickStackAlertLinePromqlChartConfig = v.InferOutput<
  typeof ClickStackAlertLinePromqlChartConfigSchema
>

export const ClickStackAlertLineChartConfigSchema = v.union([
  ClickStackAlertLineBuilderChartConfigSchema,
  ClickStackAlertLineRawSqlChartConfigSchema,
  ClickStackAlertLinePromqlChartConfigSchema,
])

export type ClickStackAlertLineChartConfig = v.InferOutput<
  typeof ClickStackAlertLineChartConfigSchema
>

export const ClickStackBarBuilderChartConfigSchema = v.object({
  displayType: v.pipe(
    v.literal('stacked_bar'),
    v.description('Display type discriminator. Must be "stacked_bar" for stacked-bar charts.'),
    v.metadata({ examples: ['stacked_bar'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  select: v.pipe(
    v.array(ClickStackSelectItemSchema),
    v.description(
      'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
    ),
  ),
  groupBy: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Field expression to group results by (creates separate bars segments per group value).',
      ),
      v.metadata({ examples: ['service'] }),
    ),
  ),
  asRatio: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Plot select[0] / select[1] as a ratio. Requires exactly two select items.'),
    ),
  ),
  alignDateRangeToGranularity: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Align the date range boundaries to the query granularity interval.'),
    ),
  ),
  fillNulls: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Fill missing time buckets with zero instead of leaving gaps.'),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  seriesLimit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
  formulas: v.optional(
    v.pipe(
      v.array(ClickStackFormulaSchema),
      v.description(
        'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
      ),
    ),
  ),
  showOperandSeries: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
      ),
    ),
  ),
})

export type ClickStackBarBuilderChartConfig = v.InferOutput<
  typeof ClickStackBarBuilderChartConfigSchema
>

export const ClickStackBarRawSqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('sql'),
    v.description('Must be "sql" to use the Raw SQL chart config variant.'),
    v.metadata({ examples: ['sql'] }),
  ),
  connectionId: v.pipe(
    v.string(),
    v.description(
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
  sqlTemplate: v.pipe(
    v.string(),
    v.description('SQL query template to execute. Supports HyperDX template variables.'),
    v.metadata({
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  ),
  sourceId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      ),
      v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  displayType: v.pipe(
    v.literal('stacked_bar'),
    v.description('Display as a stacked-bar time-series chart.'),
    v.metadata({ examples: ['stacked_bar'] }),
  ),
  fillNulls: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Fill missing time buckets with zero instead of leaving gaps.'),
    ),
  ),
  alignDateRangeToGranularity: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Expand date range boundaries to the query granularity interval.'),
    ),
  ),
})

export type ClickStackBarRawSqlChartConfig = v.InferOutput<
  typeof ClickStackBarRawSqlChartConfigSchema
>

export const ClickStackBarPromqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('promql'),
    v.description('Must be "promql" to use the PromQL chart config variant.'),
    v.metadata({ examples: ['promql'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the PromQL source to query. Must be a source of kind "promql".'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a333333'] }),
  ),
  granularity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      ),
      v.metadata({ examples: ['5 minute'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  expressions: v.pipe(
    v.array(ClickStackPromqlRangeExpressionSchema),
    v.description('PromQL expressions to plot.'),
  ),
  legendTemplate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Template for series names, using the series' Prometheus labels in double braces.",
      ),
      v.metadata({ examples: ['{{job}} - {{instance}}'] }),
    ),
  ),
  fillNulls: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Fill missing time buckets with zero instead of leaving gaps.'),
    ),
  ),
  alignDateRangeToGranularity: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Expand date range boundaries to the query granularity interval.'),
    ),
  ),
  seriesLimit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
  displayType: v.pipe(
    v.literal('stacked_bar'),
    v.description('Display as a stacked-bar time-series chart.'),
    v.metadata({ examples: ['stacked_bar'] }),
  ),
})

export type ClickStackBarPromqlChartConfig = v.InferOutput<
  typeof ClickStackBarPromqlChartConfigSchema
>

export const ClickStackBarChartConfigSchema = v.union([
  ClickStackBarBuilderChartConfigSchema,
  ClickStackBarRawSqlChartConfigSchema,
  ClickStackBarPromqlChartConfigSchema,
])

export type ClickStackBarChartConfig = v.InferOutput<typeof ClickStackBarChartConfigSchema>

export const ClickStackAlertBarBuilderChartConfigSchema = v.intersect([
  ClickStackBarBuilderChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export type ClickStackAlertBarBuilderChartConfig = v.InferOutput<
  typeof ClickStackAlertBarBuilderChartConfigSchema
>

export const ClickStackAlertBarRawSqlChartConfigSchema = v.intersect([
  ClickStackBarRawSqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export type ClickStackAlertBarRawSqlChartConfig = v.InferOutput<
  typeof ClickStackAlertBarRawSqlChartConfigSchema
>

export const ClickStackAlertBarPromqlChartConfigSchema = v.intersect([
  ClickStackBarPromqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export type ClickStackAlertBarPromqlChartConfig = v.InferOutput<
  typeof ClickStackAlertBarPromqlChartConfigSchema
>

export const ClickStackAlertBarChartConfigSchema = v.union([
  ClickStackAlertBarBuilderChartConfigSchema,
  ClickStackAlertBarRawSqlChartConfigSchema,
  ClickStackAlertBarPromqlChartConfigSchema,
])

export type ClickStackAlertBarChartConfig = v.InferOutput<
  typeof ClickStackAlertBarChartConfigSchema
>

export const ClickStackStackedLineBuilderChartConfigSchema = v.object({
  displayType: v.pipe(
    v.literal('stacked_line'),
    v.description('Display type discriminator. Must be "stacked_line" for stacked-line charts.'),
    v.metadata({ examples: ['stacked_line'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  select: v.pipe(
    v.array(ClickStackSelectItemSchema),
    v.description(
      'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
    ),
  ),
  groupBy: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Field expression to group results by (creates separate stacked bands per group value).',
      ),
      v.metadata({ examples: ['service'] }),
    ),
  ),
  asRatio: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Plot select[0] / select[1] as a ratio. Requires exactly two select items.'),
    ),
  ),
  alignDateRangeToGranularity: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Align the date range boundaries to the query granularity interval.'),
    ),
  ),
  fillNulls: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Fill missing time buckets with zero instead of leaving gaps.'),
    ),
  ),
  lineInterpolation: v.optional(
    v.pipe(
      v.picklist(['smooth', 'linear', 'step']),
      v.description('How points are connected. Defaults to "linear" when omitted.'),
      v.metadata({ examples: ['step'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  seriesLimit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
  formulas: v.optional(
    v.pipe(
      v.array(ClickStackFormulaSchema),
      v.description(
        'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
      ),
    ),
  ),
  showOperandSeries: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
      ),
    ),
  ),
})

export type ClickStackStackedLineBuilderChartConfig = v.InferOutput<
  typeof ClickStackStackedLineBuilderChartConfigSchema
>

export const ClickStackStackedLineRawSqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('sql'),
    v.description('Must be "sql" to use the Raw SQL chart config variant.'),
    v.metadata({ examples: ['sql'] }),
  ),
  connectionId: v.pipe(
    v.string(),
    v.description(
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
  sqlTemplate: v.pipe(
    v.string(),
    v.description('SQL query template to execute. Supports HyperDX template variables.'),
    v.metadata({
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  ),
  sourceId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      ),
      v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  displayType: v.pipe(
    v.literal('stacked_line'),
    v.description('Display as a stacked-line time-series chart.'),
    v.metadata({ examples: ['stacked_line'] }),
  ),
  fillNulls: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Fill missing time buckets with zero instead of leaving gaps.'),
    ),
  ),
  alignDateRangeToGranularity: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Expand date range boundaries to the query granularity interval.'),
    ),
  ),
  lineInterpolation: v.optional(
    v.pipe(
      v.picklist(['smooth', 'linear', 'step']),
      v.description('How points are connected. Defaults to "linear" when omitted.'),
      v.metadata({ examples: ['step'] }),
    ),
  ),
})

export type ClickStackStackedLineRawSqlChartConfig = v.InferOutput<
  typeof ClickStackStackedLineRawSqlChartConfigSchema
>

export const ClickStackStackedLinePromqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('promql'),
    v.description('Must be "promql" to use the PromQL chart config variant.'),
    v.metadata({ examples: ['promql'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the PromQL source to query. Must be a source of kind "promql".'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a333333'] }),
  ),
  granularity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      ),
      v.metadata({ examples: ['5 minute'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  expressions: v.pipe(
    v.array(ClickStackPromqlRangeExpressionSchema),
    v.description('PromQL expressions to plot.'),
  ),
  legendTemplate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Template for series names, using the series' Prometheus labels in double braces.",
      ),
      v.metadata({ examples: ['{{job}} - {{instance}}'] }),
    ),
  ),
  fillNulls: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Fill missing time buckets with zero instead of leaving gaps.'),
    ),
  ),
  alignDateRangeToGranularity: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Expand date range boundaries to the query granularity interval.'),
    ),
  ),
  seriesLimit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
  displayType: v.pipe(
    v.literal('stacked_line'),
    v.description('Display as a stacked-line time-series chart.'),
    v.metadata({ examples: ['stacked_line'] }),
  ),
  lineInterpolation: v.optional(
    v.pipe(
      v.picklist(['smooth', 'linear', 'step']),
      v.description('How points are connected. Defaults to "linear" when omitted.'),
      v.metadata({ examples: ['step'] }),
    ),
  ),
})

export type ClickStackStackedLinePromqlChartConfig = v.InferOutput<
  typeof ClickStackStackedLinePromqlChartConfigSchema
>

export const ClickStackStackedLineChartConfigSchema = v.union([
  ClickStackStackedLineBuilderChartConfigSchema,
  ClickStackStackedLineRawSqlChartConfigSchema,
  ClickStackStackedLinePromqlChartConfigSchema,
])

export type ClickStackStackedLineChartConfig = v.InferOutput<
  typeof ClickStackStackedLineChartConfigSchema
>

export const ClickStackAlertStackedLineBuilderChartConfigSchema = v.intersect([
  ClickStackStackedLineBuilderChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export type ClickStackAlertStackedLineBuilderChartConfig = v.InferOutput<
  typeof ClickStackAlertStackedLineBuilderChartConfigSchema
>

export const ClickStackAlertStackedLineRawSqlChartConfigSchema = v.intersect([
  ClickStackStackedLineRawSqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export type ClickStackAlertStackedLineRawSqlChartConfig = v.InferOutput<
  typeof ClickStackAlertStackedLineRawSqlChartConfigSchema
>

export const ClickStackAlertStackedLinePromqlChartConfigSchema = v.intersect([
  ClickStackStackedLinePromqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export type ClickStackAlertStackedLinePromqlChartConfig = v.InferOutput<
  typeof ClickStackAlertStackedLinePromqlChartConfigSchema
>

export const ClickStackAlertStackedLineChartConfigSchema = v.union([
  ClickStackAlertStackedLineBuilderChartConfigSchema,
  ClickStackAlertStackedLineRawSqlChartConfigSchema,
  ClickStackAlertStackedLinePromqlChartConfigSchema,
])

export type ClickStackAlertStackedLineChartConfig = v.InferOutput<
  typeof ClickStackAlertStackedLineChartConfigSchema
>

export const ClickStackNumericColorConditionSchema = v.object({
  operator: v.pipe(
    v.picklist(['gt', 'gte', 'lt', 'lte']),
    v.description('Numeric comparison operator.'),
    v.metadata({ examples: ['gt'] }),
  ),
  value: v.pipe(
    v.number(),
    v.description(
      'Numeric bound the displayed value is compared against. Only finite numbers are accepted (Infinity and NaN are rejected).',
    ),
    v.metadata({ examples: [100] }),
  ),
  color: v.pipe(
    v.picklist([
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
    ]),
    v.description('Color applied when the rule matches.'),
  ),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional label describing the rule.'),
      v.metadata({ examples: ['High'] }),
    ),
  ),
})

export type ClickStackNumericColorCondition = v.InferOutput<
  typeof ClickStackNumericColorConditionSchema
>

export const ClickStackBetweenColorConditionSchema = v.object({
  operator: v.pipe(
    v.literal('between'),
    v.description('Range comparison operator.'),
    v.metadata({ examples: ['between'] }),
  ),
  value: v.pipe(
    v.array(v.number()),
    v.description('Inclusive [min, max] range. Both bounds must be finite numbers.'),
    v.metadata({ examples: [[100, 500]] }),
  ),
  color: v.pipe(
    v.picklist([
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
    ]),
    v.description('Color applied when the rule matches.'),
  ),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional label describing the rule.'),
      v.metadata({ examples: ['Warning'] }),
    ),
  ),
})

export type ClickStackBetweenColorCondition = v.InferOutput<
  typeof ClickStackBetweenColorConditionSchema
>

export const ClickStackEqualityColorConditionSchema = v.object({
  operator: v.pipe(
    v.picklist(['eq', 'neq']),
    v.description('Equality comparison operator.'),
    v.metadata({ examples: ['eq'] }),
  ),
  value: v.pipe(
    v.union([v.number(), v.string()]),
    v.description('A finite number, or a string up to 200 characters, to compare for equality.'),
  ),
  color: v.pipe(
    v.picklist([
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
    ]),
    v.description('Color applied when the rule matches.'),
  ),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional label describing the rule.'),
      v.metadata({ examples: ['Healthy'] }),
    ),
  ),
})

export type ClickStackEqualityColorCondition = v.InferOutput<
  typeof ClickStackEqualityColorConditionSchema
>

export const ClickStackNumberTileColorConditionSchema = v.union([
  ClickStackNumericColorConditionSchema,
  ClickStackBetweenColorConditionSchema,
  ClickStackEqualityColorConditionSchema,
])

export type ClickStackNumberTileColorCondition = v.InferOutput<
  typeof ClickStackNumberTileColorConditionSchema
>

export const ClickStackBackgroundChartSchema = v.object({
  type: v.pipe(
    v.picklist(['line', 'area']),
    v.description('Sparkline shape.'),
    v.metadata({ examples: ['line'] }),
  ),
  color: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "Optional palette-token override for the sparkline. When unset the sparkline inherits the tile's static color.",
      ),
    ),
  ),
})

export type ClickStackBackgroundChart = v.InferOutput<typeof ClickStackBackgroundChartSchema>

export const ClickStackNumberBuilderChartConfigSchema = v.object({
  displayType: v.pipe(
    v.literal('number'),
    v.description('Display type discriminator. Must be "number" for single big-number charts.'),
    v.metadata({ examples: ['number'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  select: v.pipe(
    v.array(ClickStackSelectItemSchema),
    v.description(
      'Exactly one aggregated value to display as a single number — unless "formulas" is set, in which case the select items are the formula\'s operands and the (single) formula value is displayed instead.',
    ),
  ),
  formulas: v.optional(
    v.pipe(
      v.array(ClickStackFormulaSchema),
      v.description(
        'A single derived value computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Number tiles display the formula value and always hide the operand series.',
      ),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  color: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Optional static color applied to the displayed number.'),
    ),
  ),
  colorRules: v.optional(
    v.pipe(
      v.array(ClickStackNumberTileColorConditionSchema),
      v.description(
        'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
      ),
    ),
  ),
  backgroundChart: v.optional(ClickStackBackgroundChartSchema),
})

export type ClickStackNumberBuilderChartConfig = v.InferOutput<
  typeof ClickStackNumberBuilderChartConfigSchema
>

export const ClickStackNumberRawSqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('sql'),
    v.description('Must be "sql" to use the Raw SQL chart config variant.'),
    v.metadata({ examples: ['sql'] }),
  ),
  connectionId: v.pipe(
    v.string(),
    v.description(
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
  sqlTemplate: v.pipe(
    v.string(),
    v.description('SQL query template to execute. Supports HyperDX template variables.'),
    v.metadata({
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  ),
  sourceId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      ),
      v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  displayType: v.pipe(
    v.literal('number'),
    v.description('Display as a single big-number chart.'),
    v.metadata({ examples: ['number'] }),
  ),
  color: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Optional static color applied to the displayed number.'),
    ),
  ),
  colorRules: v.optional(
    v.pipe(
      v.array(ClickStackNumberTileColorConditionSchema),
      v.description(
        'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
      ),
    ),
  ),
})

export type ClickStackNumberRawSqlChartConfig = v.InferOutput<
  typeof ClickStackNumberRawSqlChartConfigSchema
>

export const ClickStackPromqlInstantExpressionSchema = v.object({
  expression: v.pipe(
    v.string(),
    v.description(
      'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
    ),
    v.metadata({ examples: ['sum by (job) (rate(http_requests_total[$__rate_interval]))'] }),
  ),
  alias: v.optional(
    v.pipe(
      v.string(),
      v.description('Prefixed to every series name this expression produces.'),
      v.metadata({ examples: ['Requests'] }),
    ),
  ),
  queryType: v.optional(
    v.pipe(
      v.picklist(['range', 'instant']),
      v.description(
        'Whether to evaluate over the time range or at its end. Defaults to "range" when omitted.',
      ),
      v.metadata({ examples: ['instant'] }),
    ),
  ),
})

export type ClickStackPromqlInstantExpression = v.InferOutput<
  typeof ClickStackPromqlInstantExpressionSchema
>

export const ClickStackPromqlReducibleExpressionSchema = v.object({
  expression: v.pipe(
    v.string(),
    v.description(
      'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
    ),
    v.metadata({ examples: ['sum by (job) (rate(http_requests_total[$__rate_interval]))'] }),
  ),
  alias: v.optional(
    v.pipe(
      v.string(),
      v.description('Prefixed to every series name this expression produces.'),
      v.metadata({ examples: ['Requests'] }),
    ),
  ),
  queryType: v.optional(
    v.pipe(
      v.picklist(['range', 'instant']),
      v.description(
        'Whether to evaluate over the time range or at its end. Defaults to "range" when omitted.',
      ),
      v.metadata({ examples: ['instant'] }),
    ),
  ),
  reducer: v.optional(
    v.pipe(
      v.picklist(['lastNotNull', 'min', 'max', 'mean', 'sum', 'count']),
      v.description(
        'How each series\' samples are reduced to one value. Defaults to "lastNotNull" when omitted. It also applies to instant queries, where each series has a single sample, so e.g. "count" turns every value into 1.',
      ),
      v.metadata({ examples: ['max'] }),
    ),
  ),
})

export type ClickStackPromqlReducibleExpression = v.InferOutput<
  typeof ClickStackPromqlReducibleExpressionSchema
>

export const ClickStackNumberPromqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('promql'),
    v.description('Must be "promql" to use the PromQL chart config variant.'),
    v.metadata({ examples: ['promql'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the PromQL source to query. Must be a source of kind "promql".'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a333333'] }),
  ),
  granularity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      ),
      v.metadata({ examples: ['5 minute'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  displayType: v.pipe(
    v.literal('number'),
    v.description('Display as a single big-number chart.'),
    v.metadata({ examples: ['number'] }),
  ),
  expressions: v.pipe(
    v.array(ClickStackPromqlReducibleExpressionSchema),
    v.description(
      'PromQL expressions. Only the first is queried; the rest are kept but ignored. The tile displays the first value.',
    ),
  ),
  color: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Optional static color applied to the displayed number.'),
    ),
  ),
  colorRules: v.optional(
    v.pipe(
      v.array(ClickStackNumberTileColorConditionSchema),
      v.description(
        'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
      ),
    ),
  ),
  backgroundChart: v.optional(ClickStackBackgroundChartSchema),
})

export type ClickStackNumberPromqlChartConfig = v.InferOutput<
  typeof ClickStackNumberPromqlChartConfigSchema
>

export const ClickStackNumberChartConfigSchema = v.union([
  ClickStackNumberBuilderChartConfigSchema,
  ClickStackNumberRawSqlChartConfigSchema,
  ClickStackNumberPromqlChartConfigSchema,
])

export type ClickStackNumberChartConfig = v.InferOutput<typeof ClickStackNumberChartConfigSchema>

export const ClickStackAlertNumberBuilderChartConfigSchema = v.intersect([
  ClickStackNumberBuilderChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export type ClickStackAlertNumberBuilderChartConfig = v.InferOutput<
  typeof ClickStackAlertNumberBuilderChartConfigSchema
>

export const ClickStackAlertNumberRawSqlChartConfigSchema = v.intersect([
  ClickStackNumberRawSqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export type ClickStackAlertNumberRawSqlChartConfig = v.InferOutput<
  typeof ClickStackAlertNumberRawSqlChartConfigSchema
>

export const ClickStackAlertNumberPromqlChartConfigSchema = v.intersect([
  ClickStackNumberPromqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
])

export type ClickStackAlertNumberPromqlChartConfig = v.InferOutput<
  typeof ClickStackAlertNumberPromqlChartConfigSchema
>

export const ClickStackAlertNumberChartConfigSchema = v.union([
  ClickStackAlertNumberBuilderChartConfigSchema,
  ClickStackAlertNumberRawSqlChartConfigSchema,
  ClickStackAlertNumberPromqlChartConfigSchema,
])

export type ClickStackAlertNumberChartConfig = v.InferOutput<
  typeof ClickStackAlertNumberChartConfigSchema
>

export const ClickStackAlertChartConfigSchema = v.union([
  ClickStackAlertLineChartConfigSchema,
  ClickStackAlertBarChartConfigSchema,
  ClickStackAlertStackedLineChartConfigSchema,
  ClickStackAlertNumberChartConfigSchema,
])

export type ClickStackAlertChartConfig = v.InferOutput<typeof ClickStackAlertChartConfigSchema>

export const ClickStackAlertExecutionErrorSchema = v.object({
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the error occurred.'),
    v.metadata({ examples: ['2026-04-17T12:00:00.000Z'] }),
  ),
  type: v.pipe(
    v.picklist(['QUERY_ERROR', 'QUERY_TIMEOUT', 'WEBHOOK_ERROR', 'INVALID_ALERT', 'UNKNOWN']),
    v.description('Category of the error.'),
    v.metadata({ examples: ['QUERY_ERROR'] }),
  ),
  message: v.pipe(
    v.string(),
    v.description('Human-readable error message.'),
    v.metadata({ examples: ['Query timed out after 30s'] }),
  ),
})

export type ClickStackAlertExecutionError = v.InferOutput<
  typeof ClickStackAlertExecutionErrorSchema
>

export const ClickStackAlertSilencedSchema = v.partial(
  v.object({
    by: v.pipe(
      v.nullable(v.string()),
      v.description('User ID who silenced the alert.'),
      v.metadata({ examples: ['65f5e4a3b9e77c001a234567'] }),
    ),
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Silence start timestamp.'),
      v.metadata({ examples: ['2026-03-19T08:00:00.000Z'] }),
    ),
    until: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Silence end timestamp.'),
      v.metadata({ examples: ['2026-03-20T08:00:00.000Z'] }),
    ),
  }),
)

export type ClickStackAlertSilenced = v.InferOutput<typeof ClickStackAlertSilencedSchema>

export const ClickStackAlertChannelEmailSchema = v.object({
  type: v.pipe(
    v.picklist(['webhook', 'email']),
    v.description('Channel type. Must be "email" for email alerts.'),
  ),
  emailRecipients: v.pipe(v.array(v.string()), v.description('Email recipients for email alerts.')),
})

export type ClickStackAlertChannelEmail = v.InferOutput<typeof ClickStackAlertChannelEmailSchema>

export const ClickStackAlertChannelWebhookSchema = v.object({
  type: v.pipe(
    v.picklist(['webhook', 'email']),
    v.description('Channel type. Must be "webhook" for webhook alerts.'),
  ),
  webhookId: v.pipe(
    v.string(),
    v.description('Webhook destination ID.'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a789012'] }),
  ),
  webhookService: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Webhook service type (e.g., slack_api).'),
      v.metadata({ examples: ['slack_api'] }),
    ),
  ),
  slackChannelId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Slack channel ID for Slack webhooks.'),
      v.metadata({ examples: ['C01ABCDEF23'] }),
    ),
  ),
  severity: v.optional(
    v.pipe(
      v.nullable(v.picklist(['critical', 'error', 'warning', 'info'])),
      v.description('Severity label used by PagerDuty API webhooks.'),
    ),
  ),
})

export type ClickStackAlertChannelWebhook = v.InferOutput<
  typeof ClickStackAlertChannelWebhookSchema
>

export const ClickStackAlertChannelSchema = v.union([
  ClickStackAlertChannelEmailSchema,
  ClickStackAlertChannelWebhookSchema,
])

export type ClickStackAlertChannel = v.InferOutput<typeof ClickStackAlertChannelSchema>

export const ClickStackAlertChannelsSchema = v.pipe(
  v.pipe(v.array(ClickStackAlertChannelSchema), v.minLength(1), v.maxLength(10)),
  v.description(
    'Notification channels to trigger when the alert fires or resolves. Between 1 and 10 channels; duplicates are rejected.',
  ),
)

export type ClickStackAlertChannels = v.InferOutput<typeof ClickStackAlertChannelsSchema>

export const ClickStackAlertResponseSchema = v.object({
  dashboardId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Dashboard ID for tile-based alerts.'),
      v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
    ),
  ),
  tileId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
      ),
      v.metadata({ examples: ['65f5e4a3b9e77c001a901234'] }),
    ),
  ),
  savedSearchId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Saved search ID for saved_search alerts.'),
      v.metadata({ examples: ['65f5e4a3b9e77c001a345678'] }),
    ),
  ),
  groupBy: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Group-by key for saved search alerts.'),
      v.metadata({ examples: ['ServiceName'] }),
    ),
  ),
  chartConfig: v.optional(ClickStackAlertChartConfigSchema),
  threshold: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
      ),
      v.metadata({ examples: [100] }),
    ),
  ),
  thresholdMax: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
      ),
      v.metadata({ examples: [500] }),
    ),
  ),
  interval: v.optional(
    v.pipe(
      v.picklist(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d']),
      v.description(
        'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
      ),
      v.metadata({ examples: ['1h'] }),
    ),
  ),
  scheduleOffsetMinutes: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
      ),
      v.metadata({ examples: [2] }),
    ),
  ),
  scheduleStartAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
      ),
      v.metadata({ examples: ['2026-02-08T10:00:00.000Z'] }),
    ),
  ),
  source: v.optional(
    v.pipe(
      v.picklist(['saved_search', 'tile', 'inline']),
      v.description('Alert source type (tile-based or saved search).'),
      v.metadata({ examples: ['tile'] }),
    ),
  ),
  thresholdType: v.optional(
    v.pipe(
      v.picklist([
        'above',
        'below',
        'above_exclusive',
        'below_or_equal',
        'equal',
        'not_equal',
        'between',
        'not_between',
      ]),
      v.description('Threshold comparison direction.'),
      v.metadata({ examples: ['above'] }),
    ),
  ),
  channel: v.optional(ClickStackAlertChannelSchema),
  channels: v.optional(ClickStackAlertChannelsSchema),
  name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
      ),
      v.metadata({ examples: ['Errors for {{group}} hit {{value}}'] }),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Alert message template.'),
      v.metadata({ examples: ['Test Alert Message'] }),
    ),
  ),
  note: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Freeform note for the alert. Supports markdown formatting.'),
      v.metadata({
        examples: [
          'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
        ],
      }),
    ),
  ),
  numConsecutiveWindows: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
  displayName: v.pipe(
    v.string(),
    v.description(
      'The display name for the alert in the UI. Derived from the saved search name, dashboard tile name, or inline chartConfig name when not explicitly set.',
    ),
    v.metadata({ examples: ['Checkout error spike'] }),
  ),
  tags: v.pipe(
    v.array(v.string()),
    v.description(
      'The tags for the alert. Derived from the tags of the referenced saved search or dashboard when not explicitly set; inline alerts default to an empty list.',
    ),
    v.metadata({ examples: [['checkout', 'p1']] }),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Unique alert identifier.'),
      v.metadata({ examples: ['65f5e4a3b9e77c001a123456'] }),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.picklist(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING']),
      v.description('Current alert state.'),
      v.metadata({ examples: ['ALERT'] }),
    ),
  ),
  teamId: v.optional(
    v.pipe(
      v.string(),
      v.description('Team identifier.'),
      v.metadata({ examples: ['65f5e4a3b9e77c001a345678'] }),
    ),
  ),
  silenced: v.optional(v.union([ClickStackAlertSilencedSchema, v.null()])),
  executionErrors: v.optional(
    v.pipe(
      v.array(ClickStackAlertExecutionErrorSchema),
      v.description('Errors recorded during the most recent alert execution, if any.'),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Creation timestamp.'),
      v.metadata({ examples: ['2023-01-01T00:00:00.000Z'] }),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last update timestamp.'),
      v.metadata({ examples: ['2023-01-01T00:00:00.000Z'] }),
    ),
  ),
})

export type ClickStackAlertResponse = v.InferOutput<typeof ClickStackAlertResponseSchema>

export const ClickStackCreateAlertRequestSchema = v.object({
  dashboardId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Dashboard ID for tile-based alerts.'),
      v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
    ),
  ),
  tileId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
      ),
      v.metadata({ examples: ['65f5e4a3b9e77c001a901234'] }),
    ),
  ),
  savedSearchId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Saved search ID for saved_search alerts.'),
      v.metadata({ examples: ['65f5e4a3b9e77c001a345678'] }),
    ),
  ),
  groupBy: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Group-by key for saved search alerts.'),
      v.metadata({ examples: ['ServiceName'] }),
    ),
  ),
  chartConfig: v.optional(ClickStackAlertChartConfigSchema),
  threshold: v.pipe(
    v.number(),
    v.description(
      'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
    ),
    v.metadata({ examples: [100] }),
  ),
  thresholdMax: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
      ),
      v.metadata({ examples: [500] }),
    ),
  ),
  interval: v.pipe(
    v.picklist(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d']),
    v.description(
      'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
    ),
    v.metadata({ examples: ['1h'] }),
  ),
  scheduleOffsetMinutes: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
      ),
      v.metadata({ examples: [2] }),
    ),
  ),
  scheduleStartAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
      ),
      v.metadata({ examples: ['2026-02-08T10:00:00.000Z'] }),
    ),
  ),
  source: v.optional(
    v.pipe(
      v.picklist(['saved_search', 'tile', 'inline']),
      v.description('Alert source type (tile-based or saved search).'),
      v.metadata({ examples: ['tile'] }),
    ),
  ),
  thresholdType: v.pipe(
    v.picklist([
      'above',
      'below',
      'above_exclusive',
      'below_or_equal',
      'equal',
      'not_equal',
      'between',
      'not_between',
    ]),
    v.description('Threshold comparison direction.'),
    v.metadata({ examples: ['above'] }),
  ),
  channel: v.optional(ClickStackAlertChannelSchema),
  channels: v.optional(ClickStackAlertChannelsSchema),
  name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
      ),
      v.metadata({ examples: ['Errors for {{group}} hit {{value}}'] }),
    ),
  ),
  displayName: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
      ),
      v.metadata({ examples: ['Checkout error spike'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
      ),
      v.metadata({ examples: [['checkout', 'p1']] }),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Alert message template.'),
      v.metadata({ examples: ['Test Alert Message'] }),
    ),
  ),
  note: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Freeform note for the alert. Supports markdown formatting.'),
      v.metadata({
        examples: [
          'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
        ],
      }),
    ),
  ),
  numConsecutiveWindows: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
})

export type ClickStackCreateAlertRequest = v.InferOutput<typeof ClickStackCreateAlertRequestSchema>

export const ClickStackUpdateAlertRequestSchema = v.object({
  dashboardId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Dashboard ID for tile-based alerts.'),
      v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
    ),
  ),
  tileId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
      ),
      v.metadata({ examples: ['65f5e4a3b9e77c001a901234'] }),
    ),
  ),
  savedSearchId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Saved search ID for saved_search alerts.'),
      v.metadata({ examples: ['65f5e4a3b9e77c001a345678'] }),
    ),
  ),
  groupBy: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Group-by key for saved search alerts.'),
      v.metadata({ examples: ['ServiceName'] }),
    ),
  ),
  chartConfig: v.optional(ClickStackAlertChartConfigSchema),
  threshold: v.pipe(
    v.number(),
    v.description(
      'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
    ),
    v.metadata({ examples: [100] }),
  ),
  thresholdMax: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
      ),
      v.metadata({ examples: [500] }),
    ),
  ),
  interval: v.pipe(
    v.picklist(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d']),
    v.description(
      'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
    ),
    v.metadata({ examples: ['1h'] }),
  ),
  scheduleOffsetMinutes: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
      ),
      v.metadata({ examples: [2] }),
    ),
  ),
  scheduleStartAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
      ),
      v.metadata({ examples: ['2026-02-08T10:00:00.000Z'] }),
    ),
  ),
  source: v.optional(
    v.pipe(
      v.picklist(['saved_search', 'tile', 'inline']),
      v.description('Alert source type (tile-based or saved search).'),
      v.metadata({ examples: ['tile'] }),
    ),
  ),
  thresholdType: v.pipe(
    v.picklist([
      'above',
      'below',
      'above_exclusive',
      'below_or_equal',
      'equal',
      'not_equal',
      'between',
      'not_between',
    ]),
    v.description('Threshold comparison direction.'),
    v.metadata({ examples: ['above'] }),
  ),
  channel: v.optional(ClickStackAlertChannelSchema),
  channels: v.optional(ClickStackAlertChannelsSchema),
  name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
      ),
      v.metadata({ examples: ['Errors for {{group}} hit {{value}}'] }),
    ),
  ),
  displayName: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
      ),
      v.metadata({ examples: ['Checkout error spike'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
      ),
      v.metadata({ examples: [['checkout', 'p1']] }),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Alert message template.'),
      v.metadata({ examples: ['Test Alert Message'] }),
    ),
  ),
  note: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Freeform note for the alert. Supports markdown formatting.'),
      v.metadata({
        examples: [
          'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
        ],
      }),
    ),
  ),
  numConsecutiveWindows: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
})

export type ClickStackUpdateAlertRequest = v.InferOutput<typeof ClickStackUpdateAlertRequestSchema>

export const ClickStackSqlSavedFilterValueSchema = v.object({
  type: v.optional(
    v.pipe(v.literal('sql'), v.description('Filter type.'), v.metadata({ examples: ['sql'] })),
  ),
  condition: v.pipe(
    v.string(),
    v.description(
      'SQL filter condition. For example use expressions in the form "column IN (\'value\')".',
    ),
    v.metadata({ examples: ["ServiceName IN ('hdx-oss-dev-api')"] }),
  ),
})

export type ClickStackSqlSavedFilterValue = v.InferOutput<
  typeof ClickStackSqlSavedFilterValueSchema
>

export const ClickStackVariableSavedFilterValueSchema = v.object({
  type: v.pipe(
    v.literal('variable'),
    v.description('Filter type.'),
    v.metadata({ examples: ['variable'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'The variableName of the dashboard variable this selection belongs to. Only allowed for variable-enabled filters.',
    ),
    v.metadata({ examples: ['service'] }),
  ),
  values: v.pipe(
    v.array(v.string()),
    v.description('Selected values. Ignored when "all" is true.'),
    v.metadata({ examples: [['hdx-oss-dev-api']] }),
  ),
  all: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Set to true to select every available value rather than a fixed list, which only SOURCE_FILTER filters offer (and only for columns their source declares with allowAll). Send an empty "values" alongside it. Allowed values: true.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type ClickStackVariableSavedFilterValue = v.InferOutput<
  typeof ClickStackVariableSavedFilterValueSchema
>

export const ClickStackAdhocFilterConditionSchema = v.object({
  key: v.pipe(
    v.string(),
    v.description(
      'A SQL expression (column or map access) for sql filters, or a label name for promql filters.',
    ),
    v.metadata({ examples: ['ServiceName'] }),
  ),
  operator: v.pipe(
    v.string(),
    v.description(
      "Comparison operator. =~ and !~ match a regular expression. IN takes one value per condition. LIKE and NOT LIKE apply to sql filters only; a condition its filter's sourceType can't express is not applied. Allowed values: '=', '!=', '=~', '!~', 'LIKE', 'NOT LIKE', 'IN'.",
    ),
    v.metadata({ examples: ['='] }),
  ),
  value: v.pipe(
    v.string(),
    v.description('Value, pattern, or regular expression to compare against.'),
    v.metadata({ examples: ['api'] }),
  ),
})

export type ClickStackAdhocFilterCondition = v.InferOutput<
  typeof ClickStackAdhocFilterConditionSchema
>

export const ClickStackAdhocSavedFilterValueSchema = v.object({
  type: v.pipe(
    v.literal('adhoc'),
    v.description('Filter type.'),
    v.metadata({ examples: ['adhoc'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The variableName of the ADHOC filter these conditions belong to.'),
    v.metadata({ examples: ['conditions'] }),
  ),
  conditions: v.pipe(
    v.array(ClickStackAdhocFilterConditionSchema),
    v.description("The filter's conditions."),
  ),
})

export type ClickStackAdhocSavedFilterValue = v.InferOutput<
  typeof ClickStackAdhocSavedFilterValueSchema
>

export const ClickStackSavedFilterValueSchema = v.union([
  ClickStackSqlSavedFilterValueSchema,
  ClickStackVariableSavedFilterValueSchema,
  ClickStackAdhocSavedFilterValueSchema,
])

export type ClickStackSavedFilterValue = v.InferOutput<typeof ClickStackSavedFilterValueSchema>

export const ClickStackTimeChartSeriesSchema = v.object({
  type: v.pipe(
    v.literal('time'),
    v.description('Series type discriminator. Must be "time" for time-series charts.'),
    v.metadata({ examples: ['time'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the data source to query'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
  aggFn: v.pipe(
    v.picklist([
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
    ]),
    v.description('Aggregation function to apply to the field or metric value'),
    v.metadata({ examples: ['count'] }),
  ),
  level: v.optional(
    v.pipe(
      v.number(),
      v.description('Percentile level for quantile aggregations (e.g., 0.95 for p95)'),
      v.metadata({ examples: [0.95] }),
    ),
  ),
  field: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Column or expression to aggregate (required for most aggregation functions except count)',
      ),
      v.metadata({ examples: ['duration'] }),
    ),
  ),
  alias: v.optional(
    v.pipe(
      v.string(),
      v.description('Display name for the series in the chart'),
      v.metadata({ examples: ['Request Duration'] }),
    ),
  ),
  where: v.pipe(
    v.string(),
    v.description('Filter query for the data (syntax depends on whereLanguage)'),
    v.metadata({ examples: ['service:api'] }),
  ),
  whereLanguage: v.pipe(
    v.picklist(['sql', 'lucene']),
    v.description('Query language for the where clause'),
    v.metadata({ examples: ['lucene'] }),
  ),
  groupBy: v.pipe(
    v.array(v.string()),
    v.description('Fields to group results by (creates separate series for each group)'),
    v.metadata({ examples: [['host']] }),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  metricDataType: v.optional(
    v.pipe(
      v.picklist(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram']),
      v.description('Metric data type, only for metrics data sources.'),
      v.metadata({ examples: ['sum'] }),
    ),
  ),
  metricName: v.optional(
    v.pipe(
      v.string(),
      v.description('Metric name for metrics data sources'),
      v.metadata({ examples: ['http.server.duration'] }),
    ),
  ),
  displayType: v.optional(
    v.pipe(
      v.picklist(['stacked_bar', 'stacked_line', 'line']),
      v.description('Visual representation type for the time series'),
      v.metadata({ examples: ['line'] }),
    ),
  ),
})

export type ClickStackTimeChartSeries = v.InferOutput<typeof ClickStackTimeChartSeriesSchema>

export const ClickStackTableChartSeriesSchema = v.object({
  type: v.pipe(
    v.literal('table'),
    v.description('Series type discriminator. Must be "table" for table charts.'),
    v.metadata({ examples: ['table'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the data source to query'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
  aggFn: v.pipe(
    v.picklist([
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
    ]),
    v.description('Aggregation function to apply to the field or metric value'),
    v.metadata({ examples: ['count'] }),
  ),
  level: v.optional(
    v.pipe(
      v.number(),
      v.description('Percentile level for quantile aggregations (e.g., 0.95 for p95)'),
      v.metadata({ examples: [0.95] }),
    ),
  ),
  field: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Column or expression to aggregate (required for most aggregation functions except count)',
      ),
      v.metadata({ examples: ['duration'] }),
    ),
  ),
  alias: v.optional(
    v.pipe(
      v.string(),
      v.description('Display name for the series'),
      v.metadata({ examples: ['Total Count'] }),
    ),
  ),
  where: v.pipe(
    v.string(),
    v.description('Filter query for the data (syntax depends on whereLanguage)'),
    v.metadata({ examples: ['level:error'] }),
  ),
  whereLanguage: v.pipe(
    v.picklist(['sql', 'lucene']),
    v.description('Query language for the where clause'),
    v.metadata({ examples: ['lucene'] }),
  ),
  groupBy: v.pipe(
    v.array(v.string()),
    v.description('Fields to group results by (creates separate rows for each group)'),
    v.metadata({ examples: [['errorType']] }),
  ),
  sortOrder: v.optional(
    v.pipe(
      v.picklist(['desc', 'asc']),
      v.description('Sort order for table rows'),
      v.metadata({ examples: ['desc'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  metricDataType: v.optional(
    v.pipe(
      v.picklist(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram']),
      v.description('Metric data type, only for metrics data sources.'),
      v.metadata({ examples: ['sum'] }),
    ),
  ),
  metricName: v.optional(
    v.pipe(
      v.string(),
      v.description('Metric name for metrics data sources'),
      v.metadata({ examples: ['http.server.duration'] }),
    ),
  ),
})

export type ClickStackTableChartSeries = v.InferOutput<typeof ClickStackTableChartSeriesSchema>

export const ClickStackNumberChartSeriesSchema = v.object({
  type: v.pipe(
    v.literal('number'),
    v.description('Series type discriminator. Must be "number" for single-value number charts.'),
    v.metadata({ examples: ['number'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the data source to query'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
  aggFn: v.pipe(
    v.picklist([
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
    ]),
    v.description('Aggregation function to apply to the field or metric value'),
    v.metadata({ examples: ['count'] }),
  ),
  level: v.optional(
    v.pipe(
      v.number(),
      v.description('Percentile level for quantile aggregations (e.g., 0.95 for p95)'),
      v.metadata({ examples: [0.95] }),
    ),
  ),
  field: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Column or expression to aggregate (required for most aggregation functions except count)',
      ),
      v.metadata({ examples: ['duration'] }),
    ),
  ),
  alias: v.optional(
    v.pipe(
      v.string(),
      v.description('Display name for the series in the chart'),
      v.metadata({ examples: ['Total Requests'] }),
    ),
  ),
  where: v.pipe(
    v.string(),
    v.description('Filter query for the data (syntax depends on whereLanguage)'),
    v.metadata({ examples: ['service:api'] }),
  ),
  whereLanguage: v.pipe(
    v.picklist(['sql', 'lucene']),
    v.description('Query language for the where clause'),
    v.metadata({ examples: ['lucene'] }),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  metricDataType: v.optional(
    v.pipe(
      v.picklist(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram']),
      v.description('Metric data type, only for metrics data sources.'),
      v.metadata({ examples: ['sum'] }),
    ),
  ),
  metricName: v.optional(
    v.pipe(
      v.string(),
      v.description('Metric name for metrics data sources.'),
      v.metadata({ examples: ['http.server.duration'] }),
    ),
  ),
})

export type ClickStackNumberChartSeries = v.InferOutput<typeof ClickStackNumberChartSeriesSchema>

export const ClickStackSearchChartSeriesSchema = v.object({
  type: v.pipe(
    v.literal('search'),
    v.description('Series type discriminator. Must be "search" for search/log viewer charts.'),
    v.metadata({ examples: ['search'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the data source to query'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
  fields: v.pipe(
    v.array(v.string()),
    v.description('List of field names to display in the search results table'),
    v.metadata({ examples: [['timestamp', 'level', 'message']] }),
  ),
  where: v.pipe(
    v.string(),
    v.description('Filter query for the data (syntax depends on whereLanguage)'),
    v.metadata({ examples: ['level:error'] }),
  ),
  whereLanguage: v.pipe(
    v.picklist(['sql', 'lucene']),
    v.description('Query language for the where clause'),
    v.metadata({ examples: ['lucene'] }),
  ),
})

export type ClickStackSearchChartSeries = v.InferOutput<typeof ClickStackSearchChartSeriesSchema>

export const ClickStackMarkdownChartSeriesSchema = v.object({
  type: v.pipe(
    v.literal('markdown'),
    v.description('Series type discriminator. Must be "markdown" for markdown text widgets.'),
    v.metadata({ examples: ['markdown'] }),
  ),
  content: v.pipe(
    v.string(),
    v.description('Markdown content to render inside the widget.'),
    v.metadata({ examples: ['# Dashboard Title\n\nThis is a markdown widget.'] }),
  ),
})

export type ClickStackMarkdownChartSeries = v.InferOutput<
  typeof ClickStackMarkdownChartSeriesSchema
>

export const ClickStackDashboardChartSeriesSchema = v.union([
  ClickStackTimeChartSeriesSchema,
  ClickStackTableChartSeriesSchema,
  ClickStackNumberChartSeriesSchema,
  ClickStackSearchChartSeriesSchema,
  ClickStackMarkdownChartSeriesSchema,
])

export type ClickStackDashboardChartSeries = v.InferOutput<
  typeof ClickStackDashboardChartSeriesSchema
>

export const ClickStackOnClickTargetIdVariantSchema = v.object({
  mode: v.pipe(
    v.literal('id'),
    v.description('Target is a single dashboard or log/trace source'),
    v.metadata({ examples: ['id'] }),
  ),
  id: v.pipe(
    v.string(),
    v.description('ID of the target source (for search) or dashboard (for dashboard).'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
})

export type ClickStackOnClickTargetIdVariant = v.InferOutput<
  typeof ClickStackOnClickTargetIdVariantSchema
>

export const ClickStackOnClickTargetTemplateVariantSchema = v.object({
  mode: v.pipe(
    v.literal('template'),
    v.description('Target is matched by name against the template.'),
    v.metadata({ examples: ['template'] }),
  ),
  template: v.pipe(
    v.string(),
    v.description(
      'Name template rendered against the clicked row; supports `{{column}}` variables.',
    ),
    v.metadata({ examples: ['{{ServiceName}}'] }),
  ),
})

export type ClickStackOnClickTargetTemplateVariant = v.InferOutput<
  typeof ClickStackOnClickTargetTemplateVariantSchema
>

export const ClickStackOnClickTargetSchema = v.union([
  ClickStackOnClickTargetIdVariantSchema,
  ClickStackOnClickTargetTemplateVariantSchema,
])

export type ClickStackOnClickTarget = v.InferOutput<typeof ClickStackOnClickTargetSchema>

export const ClickStackOnClickFilterTemplateSchema = v.object({
  kind: v.pipe(
    v.literal('expressionTemplate'),
    v.description('Filter template kind. Currently only "expressionTemplate" is supported.'),
    v.metadata({ examples: ['expressionTemplate'] }),
  ),
  expression: v.pipe(
    v.string(),
    v.description('The column/expression to filter the destination by (e.g. "ServiceName").'),
    v.metadata({ examples: ['ServiceName'] }),
  ),
  template: v.pipe(
    v.string(),
    v.description(
      'Value template rendered against the clicked row; supports row column variables in `{{column}}` form (e.g. `{{ServiceName}}`).',
    ),
    v.metadata({ examples: ['{{ServiceName}}'] }),
  ),
})

export type ClickStackOnClickFilterTemplate = v.InferOutput<
  typeof ClickStackOnClickFilterTemplateSchema
>

export const ClickStackOnClickSearchSchema = v.object({
  type: v.pipe(
    v.literal('search'),
    v.description('OnClick variant discriminator. Must be "search" for search link-outs.'),
    v.metadata({ examples: ['search'] }),
  ),
  target: ClickStackOnClickTargetSchema,
  whereTemplate: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional WHERE clause template applied to the destination search.'),
      v.metadata({ examples: ["ServiceName = '{{ServiceName}}'"] }),
    ),
  ),
  whereLanguage: v.optional(
    v.pipe(v.picklist(['sql', 'lucene']), v.description('Language of the rendered whereTemplate.')),
  ),
  filters: v.optional(
    v.pipe(
      v.array(ClickStackOnClickFilterTemplateSchema),
      v.description('Optional dashboard filter templates rendered against the clicked row.'),
    ),
  ),
})

export type ClickStackOnClickSearch = v.InferOutput<typeof ClickStackOnClickSearchSchema>

export const ClickStackOnClickDashboardSchema = v.object({
  type: v.pipe(
    v.literal('dashboard'),
    v.description('OnClick variant discriminator. Must be "dashboard" for dashboard link-outs.'),
    v.metadata({ examples: ['dashboard'] }),
  ),
  target: ClickStackOnClickTargetSchema,
  whereTemplate: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional WHERE clause template applied to the destination dashboard.'),
      v.metadata({ examples: ["ServiceName = '{{ServiceName}}'"] }),
    ),
  ),
  whereLanguage: v.optional(
    v.pipe(v.picklist(['sql', 'lucene']), v.description('Language of the rendered whereTemplate.')),
  ),
  filters: v.optional(
    v.pipe(
      v.array(ClickStackOnClickFilterTemplateSchema),
      v.description('Optional dashboard filter templates rendered against the clicked row.'),
    ),
  ),
})

export type ClickStackOnClickDashboard = v.InferOutput<typeof ClickStackOnClickDashboardSchema>

export const ClickStackOnClickExternalSchema = v.object({
  type: v.pipe(
    v.literal('external'),
    v.description('OnClick variant discriminator. Must be "external" for external link-outs.'),
    v.metadata({ examples: ['external'] }),
  ),
  urlTemplate: v.pipe(
    v.string(),
    v.description(
      'Handlebars template rendered against the clicked row; supports `{{column}}` variables. The rendered value must be an absolute http(s) URL.',
    ),
    v.metadata({ examples: ['https://example.com/d/abc?var-service={{ServiceName}}'] }),
  ),
})

export type ClickStackOnClickExternal = v.InferOutput<typeof ClickStackOnClickExternalSchema>

export const ClickStackOnClickSchema = v.union([
  ClickStackOnClickSearchSchema,
  ClickStackOnClickDashboardSchema,
  ClickStackOnClickExternalSchema,
])

export type ClickStackOnClick = v.InferOutput<typeof ClickStackOnClickSchema>

export const ClickStackTableBuilderChartConfigSchema = v.object({
  displayType: v.pipe(
    v.literal('table'),
    v.description('Display type discriminator. Must be "table" for table charts.'),
    v.metadata({ examples: ['table'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  select: v.pipe(
    v.array(ClickStackSelectItemSchema),
    v.description(
      'One or more aggregated values to display as table columns. When asRatio is true, exactly two select items are required.',
    ),
  ),
  groupBy: v.optional(
    v.pipe(
      v.string(),
      v.description('Field expression to group results by (one row per group value).'),
      v.metadata({ examples: ['service'] }),
    ),
  ),
  having: v.optional(
    v.pipe(
      v.string(),
      v.description('Post-aggregation SQL HAVING condition.'),
      v.metadata({ examples: ['count > 100'] }),
    ),
  ),
  orderBy: v.optional(
    v.pipe(
      v.string(),
      v.description('SQL ORDER BY expression for sorting table rows.'),
      v.metadata({ examples: ['count DESC'] }),
    ),
  ),
  asRatio: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Display select[0] / select[1] as a ratio. Requires exactly two select items.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  groupByColumnsOnLeft: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When true, render Group By columns to the left of series columns in the table. Defaults to false (Group By columns on the right).',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  onClick: v.optional(ClickStackOnClickSchema),
  formulas: v.optional(
    v.pipe(
      v.array(ClickStackFormulaSchema),
      v.description(
        'Derived columns computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
      ),
    ),
  ),
  showOperandSeries: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Only meaningful with formulas. When false, only the formula columns are returned; the raw operand columns are hidden.',
      ),
    ),
  ),
})

export type ClickStackTableBuilderChartConfig = v.InferOutput<
  typeof ClickStackTableBuilderChartConfigSchema
>

export const ClickStackPieBuilderChartConfigSchema = v.object({
  displayType: v.pipe(
    v.literal('pie'),
    v.description('Display type discriminator. Must be "pie" for pie charts.'),
    v.metadata({ examples: ['pie'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  select: v.pipe(
    v.array(ClickStackSelectItemSchema),
    v.description('Exactly one aggregated value used to size each pie slice.'),
  ),
  groupBy: v.optional(
    v.pipe(
      v.string(),
      v.description('Field expression to group results by (one slice per group value).'),
      v.metadata({ examples: ['service'] }),
    ),
  ),
  orderBy: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional custom SQL ORDER BY expression (raw SQL). Overrides the default value-descending ordering and, when combined with "limit", controls which slices are kept.',
      ),
      v.metadata({ examples: ['"Count" DESC'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of slices (SQL LIMIT). Without a custom "orderBy" the query keeps the groups with the largest aggregated values; with an "orderBy" it keeps the first slices in that order. Omit or set 0 to fetch all groups.',
      ),
      v.metadata({ examples: [10] }),
    ),
  ),
})

export type ClickStackPieBuilderChartConfig = v.InferOutput<
  typeof ClickStackPieBuilderChartConfigSchema
>

export const ClickStackCategoricalBarBuilderChartConfigSchema = v.object({
  displayType: v.pipe(
    v.literal('bar'),
    v.description('Display type discriminator. Must be "bar" for categorical bar charts.'),
    v.metadata({ examples: ['bar'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  select: v.pipe(
    v.array(ClickStackSelectItemSchema),
    v.description('Exactly one aggregated value used to size each bar.'),
  ),
  groupBy: v.optional(
    v.pipe(
      v.string(),
      v.description('Field expression to group results by (one bar per group value).'),
      v.metadata({ examples: ['service'] }),
    ),
  ),
  orderBy: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional custom SQL ORDER BY expression (raw SQL). Overrides the default value-descending ordering and, when combined with "limit", controls which bars are kept.',
      ),
      v.metadata({ examples: ['"Count" DESC'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of bars (SQL LIMIT). Without a custom "orderBy" the query keeps the groups with the largest aggregated values; with an "orderBy" it keeps the first bars in that order. Omit or set 0 to fetch all groups.',
      ),
      v.metadata({ examples: [10] }),
    ),
  ),
})

export type ClickStackCategoricalBarBuilderChartConfig = v.InferOutput<
  typeof ClickStackCategoricalBarBuilderChartConfigSchema
>

export const ClickStackHeatmapSelectItemSchema = v.object({
  valueExpression: v.pipe(
    v.string(),
    v.description('SQL expression for the value being bucketed on the y-axis. Must be non-empty.'),
    v.metadata({ examples: ['Duration'] }),
  ),
  countExpression: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'SQL expression for the count contributing to each bucket. Defaults to "count()" in the editor when omitted.',
      ),
      v.metadata({ examples: ['count()'] }),
    ),
  ),
  heatmapScaleType: v.optional(
    v.pipe(
      v.picklist(['log', 'linear']),
      v.description('Scale type used to bucket values on the y-axis.'),
      v.metadata({ examples: ['log'] }),
    ),
  ),
})

export type ClickStackHeatmapSelectItem = v.InferOutput<typeof ClickStackHeatmapSelectItemSchema>

export const ClickStackHeatmapDistributionChartConfigSchema = v.object({
  displayType: v.pipe(
    v.literal('heatmap'),
    v.description('Display type discriminator. Must be "heatmap" for heatmap tiles.'),
    v.metadata({ examples: ['heatmap'] }),
  ),
  heatmapMode: v.optional(
    v.pipe(
      v.literal('distribution'),
      v.description('Heatmap mode. "distribution" is the default when omitted.'),
      v.metadata({ examples: ['distribution'] }),
    ),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  select: v.pipe(
    v.array(ClickStackHeatmapSelectItemSchema),
    v.description('Exactly one heatmap select item.'),
  ),
  where: v.optional(
    v.pipe(
      v.string(),
      v.description('Row-level filter (syntax depends on whereLanguage).'),
      v.metadata({ examples: ["ServiceName = 'api'"] }),
    ),
  ),
  whereLanguage: v.optional(
    v.pipe(v.picklist(['sql', 'lucene']), v.description('Query language for the where clause.')),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
})

export type ClickStackHeatmapDistributionChartConfig = v.InferOutput<
  typeof ClickStackHeatmapDistributionChartConfigSchema
>

export const ClickStackHeatmapSeriesChartConfigSchema = v.object({
  displayType: v.pipe(
    v.literal('heatmap'),
    v.description('Display type discriminator. Must be "heatmap" for heatmap tiles.'),
    v.metadata({ examples: ['heatmap'] }),
  ),
  heatmapMode: v.pipe(
    v.literal('series'),
    v.description('Heatmap mode. Must be "series" for series heatmaps.'),
    v.metadata({ examples: ['series'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  select: v.pipe(
    v.array(ClickStackSelectItemSchema),
    v.description('Exactly one aggregated value used to color each cell.'),
  ),
  groupBy: v.optional(
    v.pipe(
      v.string(),
      v.description('Field expression to group results by (one row per group value).'),
      v.metadata({ examples: ['ServiceName'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
})

export type ClickStackHeatmapSeriesChartConfig = v.InferOutput<
  typeof ClickStackHeatmapSeriesChartConfigSchema
>

export const ClickStackHeatmapPromqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('promql'),
    v.description('Must be "promql" to use the PromQL chart config variant.'),
    v.metadata({ examples: ['promql'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the PromQL source to query. Must be a source of kind "promql".'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a333333'] }),
  ),
  granularity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      ),
      v.metadata({ examples: ['5 minute'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  displayType: v.pipe(
    v.literal('heatmap'),
    v.description('Display as a heatmap.'),
    v.metadata({ examples: ['heatmap'] }),
  ),
  expressions: v.pipe(
    v.array(ClickStackPromqlRangeExpressionSchema),
    v.description('PromQL expressions. Only the first is queried; the rest are kept but ignored.'),
  ),
  heatmapMode: v.optional(
    v.pipe(
      v.picklist(['distribution', 'series', 'histogram']),
      v.description(
        '"distribution" buckets the values of all series over time, "series" draws one row per series, and "histogram" draws one row per Prometheus histogram bucket (series need an "le" label). Defaults to "distribution" when omitted.',
      ),
      v.metadata({ examples: ['histogram'] }),
    ),
  ),
  heatmapScaleType: v.optional(
    v.pipe(
      v.picklist(['log', 'linear']),
      v.description('Y-axis scale of a distribution heatmap.'),
      v.metadata({ examples: ['log'] }),
    ),
  ),
  legendTemplate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Template for row names of a series heatmap, using the series' Prometheus labels in double braces.",
      ),
      v.metadata({ examples: ['{{job}}'] }),
    ),
  ),
})

export type ClickStackHeatmapPromqlChartConfig = v.InferOutput<
  typeof ClickStackHeatmapPromqlChartConfigSchema
>

export const ClickStackHeatmapChartConfigSchema = v.union([
  ClickStackHeatmapDistributionChartConfigSchema,
  ClickStackHeatmapSeriesChartConfigSchema,
  ClickStackHeatmapPromqlChartConfigSchema,
])

export type ClickStackHeatmapChartConfig = v.InferOutput<typeof ClickStackHeatmapChartConfigSchema>

export const ClickStackSearchChartConfigSchema = v.object({
  displayType: v.pipe(
    v.literal('search'),
    v.description('Display type discriminator. Must be "search" for search/log viewer tiles.'),
    v.metadata({ examples: ['search'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  select: v.pipe(
    v.string(),
    v.description('Comma-separated list of expressions to display.'),
    v.metadata({ examples: ['timestamp, level, message'] }),
  ),
  where: v.optional(
    v.pipe(
      v.string(),
      v.description('Filter condition for the search (syntax depends on whereLanguage).'),
      v.metadata({ examples: ['level:error'] }),
    ),
  ),
  whereLanguage: v.pipe(
    v.picklist(['sql', 'lucene']),
    v.description('Query language for the where clause.'),
  ),
})

export type ClickStackSearchChartConfig = v.InferOutput<typeof ClickStackSearchChartConfigSchema>

export const ClickStackEventPatternsChartConfigSchema = v.object({
  displayType: v.pipe(
    v.literal('event_patterns'),
    v.description('Display type discriminator. Must be "event_patterns" for pattern mining tiles.'),
    v.metadata({ examples: ['event_patterns'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'ID of the data source to mine patterns from, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  select: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Column or expression to mine patterns from. Leave empty to use the source default (Body for logs, SpanName for traces).',
      ),
      v.metadata({ examples: ['Body'] }),
    ),
  ),
  where: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Filter condition for the pattern mining query (syntax depends on whereLanguage).',
      ),
      v.metadata({ examples: ['level:error'] }),
    ),
  ),
  whereLanguage: v.optional(
    v.pipe(v.picklist(['sql', 'lucene']), v.description('Query language for the where clause.')),
  ),
})

export type ClickStackEventPatternsChartConfig = v.InferOutput<
  typeof ClickStackEventPatternsChartConfigSchema
>

export const ClickStackMarkdownChartConfigSchema = v.object({
  displayType: v.pipe(
    v.literal('markdown'),
    v.description('Display type discriminator. Must be "markdown" for markdown text tiles.'),
    v.metadata({ examples: ['markdown'] }),
  ),
  markdown: v.optional(
    v.pipe(
      v.string(),
      v.description('Markdown content to render inside the tile.'),
      v.metadata({ examples: ['# Dashboard Title\n\nThis is a markdown widget.'] }),
    ),
  ),
})

export type ClickStackMarkdownChartConfig = v.InferOutput<
  typeof ClickStackMarkdownChartConfigSchema
>

export const ClickStackTableRawSqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('sql'),
    v.description('Must be "sql" to use the Raw SQL chart config variant.'),
    v.metadata({ examples: ['sql'] }),
  ),
  connectionId: v.pipe(
    v.string(),
    v.description(
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
  sqlTemplate: v.pipe(
    v.string(),
    v.description('SQL query template to execute. Supports HyperDX template variables.'),
    v.metadata({
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  ),
  sourceId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      ),
      v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  displayType: v.pipe(
    v.literal('table'),
    v.description('Display as a table chart.'),
    v.metadata({ examples: ['table'] }),
  ),
  onClick: v.optional(ClickStackOnClickSchema),
})

export type ClickStackTableRawSqlChartConfig = v.InferOutput<
  typeof ClickStackTableRawSqlChartConfigSchema
>

export const ClickStackPieRawSqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('sql'),
    v.description('Must be "sql" to use the Raw SQL chart config variant.'),
    v.metadata({ examples: ['sql'] }),
  ),
  connectionId: v.pipe(
    v.string(),
    v.description(
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
  sqlTemplate: v.pipe(
    v.string(),
    v.description('SQL query template to execute. Supports HyperDX template variables.'),
    v.metadata({
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  ),
  sourceId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      ),
      v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  displayType: v.pipe(
    v.literal('pie'),
    v.description('Display as a pie chart.'),
    v.metadata({ examples: ['pie'] }),
  ),
})

export type ClickStackPieRawSqlChartConfig = v.InferOutput<
  typeof ClickStackPieRawSqlChartConfigSchema
>

export const ClickStackCategoricalBarRawSqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('sql'),
    v.description('Must be "sql" to use the Raw SQL chart config variant.'),
    v.metadata({ examples: ['sql'] }),
  ),
  connectionId: v.pipe(
    v.string(),
    v.description(
      'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
  sqlTemplate: v.pipe(
    v.string(),
    v.description('SQL query template to execute. Supports HyperDX template variables.'),
    v.metadata({
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  ),
  sourceId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      ),
      v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  displayType: v.pipe(
    v.literal('bar'),
    v.description('Display as a categorical bar chart.'),
    v.metadata({ examples: ['bar'] }),
  ),
})

export type ClickStackCategoricalBarRawSqlChartConfig = v.InferOutput<
  typeof ClickStackCategoricalBarRawSqlChartConfigSchema
>

export const ClickStackTablePromqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('promql'),
    v.description('Must be "promql" to use the PromQL chart config variant.'),
    v.metadata({ examples: ['promql'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the PromQL source to query. Must be a source of kind "promql".'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a333333'] }),
  ),
  granularity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      ),
      v.metadata({ examples: ['5 minute'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  displayType: v.pipe(
    v.literal('table'),
    v.description('Display as a table chart.'),
    v.metadata({ examples: ['table'] }),
  ),
  expressions: v.pipe(
    v.array(ClickStackPromqlInstantExpressionSchema),
    v.description('PromQL expressions. Only the first is queried; the rest are kept but ignored.'),
  ),
})

export type ClickStackTablePromqlChartConfig = v.InferOutput<
  typeof ClickStackTablePromqlChartConfigSchema
>

export const ClickStackPiePromqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('promql'),
    v.description('Must be "promql" to use the PromQL chart config variant.'),
    v.metadata({ examples: ['promql'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the PromQL source to query. Must be a source of kind "promql".'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a333333'] }),
  ),
  granularity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      ),
      v.metadata({ examples: ['5 minute'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  displayType: v.pipe(
    v.literal('pie'),
    v.description('Display as a pie chart.'),
    v.metadata({ examples: ['pie'] }),
  ),
  expressions: v.pipe(
    v.array(ClickStackPromqlReducibleExpressionSchema),
    v.description('PromQL expressions. Only the first is queried; the rest are kept but ignored.'),
  ),
  legendTemplate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Template for slice names, using the series' Prometheus labels in double braces.",
      ),
      v.metadata({ examples: ['{{job}}'] }),
    ),
  ),
  limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of slices (top-N by value), at most 500. Omit or set 0 to show up to 500.',
      ),
      v.metadata({ examples: [10] }),
    ),
  ),
})

export type ClickStackPiePromqlChartConfig = v.InferOutput<
  typeof ClickStackPiePromqlChartConfigSchema
>

export const ClickStackCategoricalBarPromqlChartConfigSchema = v.object({
  configType: v.pipe(
    v.literal('promql'),
    v.description('Must be "promql" to use the PromQL chart config variant.'),
    v.metadata({ examples: ['promql'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the PromQL source to query. Must be a source of kind "promql".'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a333333'] }),
  ),
  granularity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      ),
      v.metadata({ examples: ['5 minute'] }),
    ),
  ),
  numberFormat: v.optional(ClickStackNumberFormatSchema),
  displayType: v.pipe(
    v.literal('bar'),
    v.description('Display as a categorical bar chart.'),
    v.metadata({ examples: ['bar'] }),
  ),
  expressions: v.pipe(
    v.array(ClickStackPromqlReducibleExpressionSchema),
    v.description('PromQL expressions. Only the first is queried; the rest are kept but ignored.'),
  ),
  legendTemplate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Template for bar names, using the series' Prometheus labels in double braces.",
      ),
      v.metadata({ examples: ['{{job}}'] }),
    ),
  ),
  limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of bars (top-N by value), at most 500. Omit or set 0 to show up to 500.',
      ),
      v.metadata({ examples: [10] }),
    ),
  ),
})

export type ClickStackCategoricalBarPromqlChartConfig = v.InferOutput<
  typeof ClickStackCategoricalBarPromqlChartConfigSchema
>

export const ClickStackTableChartConfigSchema = v.union([
  ClickStackTableBuilderChartConfigSchema,
  ClickStackTableRawSqlChartConfigSchema,
  ClickStackTablePromqlChartConfigSchema,
])

export type ClickStackTableChartConfig = v.InferOutput<typeof ClickStackTableChartConfigSchema>

export const ClickStackPieChartConfigSchema = v.union([
  ClickStackPieBuilderChartConfigSchema,
  ClickStackPieRawSqlChartConfigSchema,
  ClickStackPiePromqlChartConfigSchema,
])

export type ClickStackPieChartConfig = v.InferOutput<typeof ClickStackPieChartConfigSchema>

export const ClickStackCategoricalBarChartConfigSchema = v.union([
  ClickStackCategoricalBarBuilderChartConfigSchema,
  ClickStackCategoricalBarRawSqlChartConfigSchema,
  ClickStackCategoricalBarPromqlChartConfigSchema,
])

export type ClickStackCategoricalBarChartConfig = v.InferOutput<
  typeof ClickStackCategoricalBarChartConfigSchema
>

export const ClickStackTileConfigSchema = v.union([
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

export type ClickStackTileConfig = v.InferOutput<typeof ClickStackTileConfigSchema>

export const ClickStackDashboardContainerTabSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Unique identifier for the tab within its container.'),
    v.metadata({ examples: ['errors'] }),
  ),
  title: v.pipe(
    v.string(),
    v.description('Display title for the tab.'),
    v.metadata({ examples: ['Errors'] }),
  ),
})

export type ClickStackDashboardContainerTab = v.InferOutput<
  typeof ClickStackDashboardContainerTabSchema
>

export const ClickStackDashboardContainerSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Unique identifier for the container within the dashboard.'),
    v.metadata({ examples: ['service-health'] }),
  ),
  title: v.pipe(
    v.string(),
    v.description('Display title for the container.'),
    v.metadata({ examples: ['Service Health'] }),
  ),
  collapsed: v.pipe(
    v.boolean(),
    v.description('Persisted default collapse state. Per-viewer state lives in the URL.'),
    v.metadata({ examples: [false] }),
  ),
  collapsible: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the user can collapse the group.'),
      v.metadata({ examples: [true] }),
    ),
  ),
  bordered: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether to show a visual border around the group.'),
      v.metadata({ examples: [true] }),
    ),
  ),
  tabs: v.optional(
    v.pipe(
      v.array(ClickStackDashboardContainerTabSchema),
      v.description(
        'Optional tabs. 2+ entries renders a tab bar; 0-1 entries renders a plain group header. Tiles join a tab via tabId.',
      ),
    ),
  ),
})

export type ClickStackDashboardContainer = v.InferOutput<typeof ClickStackDashboardContainerSchema>

export const ClickStackTileOutputSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Display name for the tile'),
    v.metadata({ examples: ['Error Rate'] }),
  ),
  x: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Horizontal position in the grid (0-based)'),
    v.metadata({ examples: [0] }),
  ),
  y: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Vertical position in the grid (0-based)'),
    v.metadata({ examples: [0] }),
  ),
  w: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Width in grid units'),
    v.metadata({ examples: [6] }),
  ),
  h: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Height in grid units'),
    v.metadata({ examples: [3] }),
  ),
  config: v.optional(ClickStackTileConfigSchema),
  containerId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'References a DashboardContainer by id. Tiles without containerId render in the default ungrouped area.',
      ),
      v.metadata({ examples: ['service-health'] }),
    ),
  ),
  tabId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "References a tab inside the tile's container by id. Requires containerId to be set, and the container to declare a matching tab.",
      ),
      v.metadata({ examples: ['errors'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Short explanation of the tile, shown as a tooltip next to its name.'),
      v.metadata({ examples: ['Share of API requests that returned a 5xx response.'] }),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description('Unique tile ID assigned by the server.'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a901234'] }),
  ),
})

export type ClickStackTileOutput = v.InferOutput<typeof ClickStackTileOutputSchema>

export const ClickStackTileInputSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Display name for the tile'),
    v.metadata({ examples: ['Error Rate'] }),
  ),
  x: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Horizontal position in the grid (0-based)'),
    v.metadata({ examples: [0] }),
  ),
  y: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Vertical position in the grid (0-based)'),
    v.metadata({ examples: [0] }),
  ),
  w: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Width in grid units'),
    v.metadata({ examples: [6] }),
  ),
  h: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Height in grid units'),
    v.metadata({ examples: [3] }),
  ),
  config: v.optional(ClickStackTileConfigSchema),
  containerId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'References a DashboardContainer by id. Tiles without containerId render in the default ungrouped area.',
      ),
      v.metadata({ examples: ['service-health'] }),
    ),
  ),
  tabId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "References a tab inside the tile's container by id. Requires containerId to be set, and the container to declare a matching tab.",
      ),
      v.metadata({ examples: ['errors'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Short explanation of the tile, shown as a tooltip next to its name.'),
      v.metadata({ examples: ['Share of API requests that returned a 5xx response.'] }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional tile ID. Omit to generate a new ID.'),
      v.metadata({ examples: ['65f5e4a3b9e77c001a901234'] }),
    ),
  ),
  asRatio: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Display two series as a ratio (series[0] / series[1]). Only applicable when providing "series". Deprecated in favor of "config.asRatio".',
      ),
      v.metadata({ examples: [false], deprecated: true }),
    ),
  ),
  series: v.optional(
    v.pipe(
      v.array(ClickStackDashboardChartSeriesSchema),
      v.description(
        'Data series to display in this tile (all must be the same type). Deprecated; use "config" instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type ClickStackTileInput = v.InferOutput<typeof ClickStackTileInputSchema>

export const ClickStackQueryExpressionFilterInputSchema = v.object({
  type: v.pipe(
    v.literal('QUERY_EXPRESSION'),
    v.description('Filter type discriminator. Must be "QUERY_EXPRESSION".'),
    v.metadata({ examples: ['QUERY_EXPRESSION'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Display name for the dashboard filter key'),
    v.metadata({ examples: ['Environment'] }),
  ),
  expression: v.pipe(
    v.string(),
    v.description(
      'SQL expression used when querying values for this filter, and when applying this dashboard filter to tiles.',
    ),
    v.metadata({ examples: ['environment'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'Source ID this dashboard filter key applies to, or `$name` of a DATA_SOURCE filter on the dashboard',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  sourceMetricType: v.optional(
    v.pipe(
      v.picklist(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram']),
      v.description('Metric type when source is metrics'),
      v.metadata({ examples: ['gauge'] }),
    ),
  ),
  where: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional WHERE condition to scope which rows this filter key reads values from',
      ),
      v.metadata({ examples: ['ServiceName:api'] }),
    ),
  ),
  whereLanguage: v.optional(
    v.pipe(
      v.picklist(['sql', 'lucene']),
      v.description('Language of the where condition'),
      v.metadata({ examples: ['lucene'] }),
    ),
  ),
  appliesToSourceIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Optional list of source IDs this filter applies to. Omit or provide an empty array to apply the filter to ALL tiles regardless of source. A non-empty array restricts the filter to only tiles whose source ID is in the list; tiles using other sources are not affected by the selected filter value(s). Scopes the broadcast condition only, so a non-empty array is rejected when isBroadcastEnabled is false, and is omitted from responses for such a filter.',
      ),
      v.metadata({ examples: [['65f5e4a3b9e77c001a111111']] }),
    ),
  ),
  isBroadcastEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the selected value is applied as a filter condition on every builder tile this filter applies to (see appliesToSourceIds), and every raw sql tile using the $__filters macro. Omitting the field means enabled.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  isVariableEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the selected value is exposed to tile queries as a dashboard variable named by variableName. Tiles may reference it as `$variableName` or using the (preferred) `$__filter($<variableName>)` and `$__conditionalAll(<condition>, $<variableName>)` macros.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  variableName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Token tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed, so a variable-enabled filter whose name derives nothing usable must send this field explicitly. Variable names must be unique across a dashboard's variable-enabled filters. Names the variable only, so the field is rejected when isVariableEnabled is not true, and is omitted from responses for such a filter.",
      ),
      v.metadata({ examples: ['environment'] }),
    ),
  ),
  minSelections: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  isGlobalRequirement: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  maxSelections: v.optional(
    v.pipe(
      v.literal(1),
      v.description(
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ClickStackQueryExpressionFilterInput = v.InferOutput<
  typeof ClickStackQueryExpressionFilterInputSchema
>

export const ClickStackStaticListFilterInputSchema = v.object({
  type: v.pipe(
    v.literal('STATIC_LIST'),
    v.description('Discriminator. Must be "STATIC_LIST".'),
    v.metadata({ examples: ['STATIC_LIST'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Display name for the dashboard filter key'),
    v.metadata({ examples: ['Environment'] }),
  ),
  options: v.pipe(
    v.array(v.string()),
    v.description(
      "The values this filter's dropdown offers. Must be non-empty and free of duplicates.",
    ),
    v.metadata({ examples: [['prod', 'staging', 'dev']] }),
  ),
  isBroadcastEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Must be false — there is no expression to broadcast. Omit it and it is false. Allowed values: false.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  isVariableEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`, or with the `$__filter(<expression>, $<variableName>)` and `$__conditionalAll(<condition>, $<variableName>)` macros. The one-argument `$__filter($<variableName>)` form renders the filter's own expression, which this kind of filter does not have, so it reports that the expression must be passed explicitly. Allowed values: true.",
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  variableName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Token tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed, so a variable-enabled filter whose name derives nothing usable must send this field explicitly. Variable names must be unique across a dashboard's variable-enabled filters. Names the variable only, so the field is rejected when isVariableEnabled is not true, and is omitted from responses for such a filter.",
      ),
      v.metadata({ examples: ['environment'] }),
    ),
  ),
  minSelections: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  isGlobalRequirement: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  maxSelections: v.optional(
    v.pipe(
      v.literal(1),
      v.description(
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ClickStackStaticListFilterInput = v.InferOutput<
  typeof ClickStackStaticListFilterInputSchema
>

export const ClickStackPrometheusLabelFilterInputSchema = v.object({
  type: v.pipe(
    v.literal('PROMETHEUS_LABEL'),
    v.description('Discriminator. Must be "PROMETHEUS_LABEL".'),
    v.metadata({ examples: ['PROMETHEUS_LABEL'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Display name for the dashboard filter'),
    v.metadata({ examples: ['Pod'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('Id of the PromQL source the label values are read from.'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a123456'] }),
  ),
  label: v.pipe(
    v.string(),
    v.description('Label whose values populate the dropdown. Use "__name__" to list metric names.'),
    v.metadata({ examples: ['pod'] }),
  ),
  match: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional Prometheus series selector narrowing which series the label values are read from.',
      ),
      v.metadata({ examples: ['up{job="api"}'] }),
    ),
  ),
  isBroadcastEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Must be false or omitted. Allowed values: false.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  isVariableEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  variableName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Token that tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Variable names must be unique across a dashboard's variable-enabled filters.",
      ),
      v.metadata({ examples: ['pod'] }),
    ),
  ),
  minSelections: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  isGlobalRequirement: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  maxSelections: v.optional(
    v.pipe(
      v.literal(1),
      v.description(
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ClickStackPrometheusLabelFilterInput = v.InferOutput<
  typeof ClickStackPrometheusLabelFilterInputSchema
>

export const ClickStackSourceFilterInputSchema = v.object({
  type: v.pipe(
    v.literal('SOURCE_FILTER'),
    v.description('Discriminator. Must be "SOURCE_FILTER".'),
    v.metadata({ examples: ['SOURCE_FILTER'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Display name for the dashboard filter'),
    v.metadata({ examples: ['Cluster'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description(
      'Id of the source whose filterSettings declares this column. Read filterSettings from GET /api/v2/sources to see which columns a source declares.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a111111'] }),
  ),
  expression: v.pipe(
    v.string(),
    v.description(
      "Column this filter selects values for. Must match one of the source's filterSettings.columns[].name values, and is the expression the selection is broadcast on.",
    ),
    v.metadata({ examples: ['cluster'] }),
  ),
  appliesToSourceIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Optional list of source IDs this filter broadcasts to. Omit or provide an empty array to apply the selection to ALL tiles regardless of source; a non-empty array restricts it to tiles whose source ID is in the list.',
      ),
      v.metadata({ examples: [['65f5e4a3b9e77c001a111111']] }),
    ),
  ),
  isBroadcastEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Must be true if provided, and is true when omitted — a source filter should always broadcast to at least its own source. Allowed values: true.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  isVariableEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  variableName: v.pipe(
    v.string(),
    v.description(
      "Token that tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Variable names must be unique across a dashboard's variable-enabled filters.",
    ),
    v.metadata({ examples: ['cluster'] }),
  ),
  minSelections: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  isGlobalRequirement: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  maxSelections: v.optional(
    v.pipe(
      v.literal(1),
      v.description(
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ClickStackSourceFilterInput = v.InferOutput<typeof ClickStackSourceFilterInputSchema>

export const ClickStackDataSourceFilterInputSchema = v.object({
  type: v.pipe(
    v.literal('DATA_SOURCE'),
    v.description('Filter type discriminator. Must be "DATA_SOURCE".'),
    v.metadata({ examples: ['DATA_SOURCE'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description("Display name of the variable's dropdown"),
    v.metadata({ examples: ['Logs source'] }),
  ),
  variableName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Token tiles and filters reference the selected source by, as `$variableName`.',
      ),
      v.metadata({ examples: ['logs'] }),
    ),
  ),
  isGlobalRequirement: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Blocks every tile on the dashboard until a value is selected. False (the default) blocks only the tiles that reference the variable.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  minSelections: v.optional(
    v.pipe(
      v.literal(1),
      v.description('Must be 1 if provided. The variable always requires a selection.'),
      v.metadata({ examples: [1] }),
    ),
  ),
  maxSelections: v.optional(
    v.pipe(
      v.literal(1),
      v.description('Must be 1 if provided. The variable is always single-select.'),
      v.metadata({ examples: [1] }),
    ),
  ),
  isBroadcastEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Must be false or omitted. Allowed values: false.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  isVariableEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Must be true if provided, and is true when omitted. Allowed values: true.'),
      v.metadata({ examples: [true] }),
    ),
  ),
  allowedSourceKinds: v.pipe(
    v.array(v.string()),
    v.description(
      'Kinds of sources offered. A field can reference the variable if it accepts at least one listed kind. A tile whose selected source is a kind it cannot use shows an error instead of running.',
    ),
    v.metadata({ examples: [['log']] }),
  ),
  connectionId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional connection the offered sources are limited to: a connection ID, or `$name` of a CONNECTION filter on the dashboard.',
      ),
      v.metadata({ examples: ['$conn'] }),
    ),
  ),
})

export type ClickStackDataSourceFilterInput = v.InferOutput<
  typeof ClickStackDataSourceFilterInputSchema
>

export const ClickStackConnectionFilterInputSchema = v.object({
  type: v.pipe(
    v.literal('CONNECTION'),
    v.description('Filter type discriminator. Must be "CONNECTION".'),
    v.metadata({ examples: ['CONNECTION'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description("Display name of the variable's dropdown"),
    v.metadata({ examples: ['Connection'] }),
  ),
  variableName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Token raw SQL tiles reference the selected connection by, as `$variableName`.',
      ),
      v.metadata({ examples: ['conn'] }),
    ),
  ),
  isGlobalRequirement: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Blocks every tile on the dashboard until a value is selected. False (the default) blocks only the tiles that reference the variable.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  minSelections: v.optional(
    v.pipe(
      v.literal(1),
      v.description('Must be 1 if provided. The variable always requires a selection.'),
      v.metadata({ examples: [1] }),
    ),
  ),
  maxSelections: v.optional(
    v.pipe(
      v.literal(1),
      v.description('Must be 1 if provided. The variable is always single-select.'),
      v.metadata({ examples: [1] }),
    ),
  ),
  isBroadcastEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Must be false or omitted. Allowed values: false.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  isVariableEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Must be true if provided, and is true when omitted. Allowed values: true.'),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type ClickStackConnectionFilterInput = v.InferOutput<
  typeof ClickStackConnectionFilterInputSchema
>

export const ClickStackSqlQueryFilterInputSchema = v.object({
  type: v.pipe(
    v.literal('SQL_QUERY'),
    v.description('Discriminator. Must be "SQL_QUERY".'),
    v.metadata({ examples: ['SQL_QUERY'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Display name for the dashboard filter'),
    v.metadata({ examples: ['Environment'] }),
  ),
  connectionId: v.pipe(
    v.string(),
    v.description(
      'ClickHouse connection the query runs on: a connection ID, or `$name` of a CONNECTION filter on the dashboard.',
    ),
    v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
  ),
  sourceId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional Log, Trace, Session, or Metric source on the same connection, or `$name` of a DATA_SOURCE filter on this dashboard. Lets `sqlTemplate` use `$__sourceTable` and `$__filters`.',
      ),
      v.metadata({ examples: ['65f5e4a3b9e77c001a345678'] }),
    ),
  ),
  sqlTemplate: v.pipe(
    v.string(),
    v.description(
      "Query whose first column populates the dropdown. May use the time macros and other filters' variables. `$__sourceTable` and `$__filters` need a `sourceId`; `$__filters` expands to the dashboard's broadcast filter selections for that source.",
    ),
    v.metadata({ examples: ['SELECT DISTINCT env FROM default.envs ORDER BY env'] }),
  ),
  isBroadcastEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Must be false or omitted. Allowed values: false.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  isVariableEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  variableName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Token that tiles reference this filter's selected value by, as `$variableName`. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Must be unique across a dashboard's variable-enabled filters.",
      ),
      v.metadata({ examples: ['env'] }),
    ),
  ),
  minSelections: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description('Set to 1 to make the filter required.'),
      v.metadata({ examples: [1] }),
    ),
  ),
  isGlobalRequirement: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Widens a required filter's block to every tile on the dashboard. Ignored unless minSelections is 1.",
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  maxSelections: v.optional(
    v.pipe(
      v.literal(1),
      v.description('Set to 1 to make the filter single-select.'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ClickStackSqlQueryFilterInput = v.InferOutput<
  typeof ClickStackSqlQueryFilterInputSchema
>

export const ClickStackAdhocFilterInputSchema = v.object({
  type: v.pipe(
    v.literal('ADHOC'),
    v.description('Discriminator. Must be "ADHOC".'),
    v.metadata({ examples: ['ADHOC'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Display name for the dashboard filter'),
    v.metadata({ examples: ['Conditions'] }),
  ),
  sourceType: v.pipe(
    v.string(),
    v.description(
      "The kind of sources the filter reads keys from and applies to: Log, Trace, or Session sources for sql, PromQL sources for promql. Allowed values: 'sql', 'promql'.",
    ),
    v.metadata({ examples: ['sql'] }),
  ),
  sources: v.pipe(
    v.array(v.string()),
    v.description(
      'IDs of the sources whose keys and values the filter suggests, all of sourceType, or `$name` of data source variables.',
    ),
    v.metadata({ examples: [['65f5e4a3b9e77c001a111111']] }),
  ),
  where: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Optional condition narrowing the rows keys and values are suggested from. Never applied to tiles. May reference the dashboard's variables. sql filters only: rejected when sourceType is promql.",
      ),
      v.metadata({ examples: ['ServiceName:api'] }),
    ),
  ),
  whereLanguage: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Language of the where condition. Rejected when sourceType is promql. Allowed values: 'sql', 'lucene'.",
      ),
      v.metadata({ examples: ['lucene'] }),
    ),
  ),
  appliesToSourceIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "IDs of the sources whose tiles the conditions apply to, all of sourceType, or `$name` of data source variables. Omit or send an empty array to apply to the tiles of the filter's sources.",
      ),
      v.metadata({ examples: [['65f5e4a3b9e77c001a111111']] }),
    ),
  ),
  isBroadcastEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Must be true or omitted. Allowed values: true.'),
      v.metadata({ examples: [true] }),
    ),
  ),
  isVariableEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Must be true or omitted. Allowed values: true.'),
      v.metadata({ examples: [true] }),
    ),
  ),
  variableName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Unique name the filter's conditions are saved under, in savedFilterValues and the dashboard URL. Tiles can't reference it as a variable. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Must be unique across a dashboard's variable-enabled filters.",
      ),
      v.metadata({ examples: ['conditions'] }),
    ),
  ),
})

export type ClickStackAdhocFilterInput = v.InferOutput<typeof ClickStackAdhocFilterInputSchema>

export const ClickStackFilterInputSchema = v.union([
  ClickStackQueryExpressionFilterInputSchema,
  ClickStackStaticListFilterInputSchema,
  ClickStackPrometheusLabelFilterInputSchema,
  ClickStackSourceFilterInputSchema,
  ClickStackDataSourceFilterInputSchema,
  ClickStackConnectionFilterInputSchema,
  ClickStackSqlQueryFilterInputSchema,
  ClickStackAdhocFilterInputSchema,
])

export type ClickStackFilterInput = v.InferOutput<typeof ClickStackFilterInputSchema>

export const ClickStackQueryExpressionFilterSchema = v.intersect([
  ClickStackQueryExpressionFilterInputSchema,
  v.object({ id: v.pipe(v.string(), v.description('Unique dashboard filter key ID')) }),
])

export type ClickStackQueryExpressionFilter = v.InferOutput<
  typeof ClickStackQueryExpressionFilterSchema
>

export const ClickStackStaticListFilterSchema = v.intersect([
  ClickStackStaticListFilterInputSchema,
  v.object({ id: v.pipe(v.string(), v.description('Unique dashboard filter key ID')) }),
])

export type ClickStackStaticListFilter = v.InferOutput<typeof ClickStackStaticListFilterSchema>

export const ClickStackPrometheusLabelFilterSchema = v.intersect([
  ClickStackPrometheusLabelFilterInputSchema,
  v.object({ id: v.pipe(v.string(), v.description('Unique dashboard filter key ID')) }),
])

export type ClickStackPrometheusLabelFilter = v.InferOutput<
  typeof ClickStackPrometheusLabelFilterSchema
>

export const ClickStackSourceFilterSchema = v.intersect([
  ClickStackSourceFilterInputSchema,
  v.object({ id: v.pipe(v.string(), v.description('Unique dashboard filter key ID')) }),
])

export type ClickStackSourceFilter = v.InferOutput<typeof ClickStackSourceFilterSchema>

export const ClickStackDataSourceFilterSchema = v.intersect([
  ClickStackDataSourceFilterInputSchema,
  v.object({ id: v.pipe(v.string(), v.description('Unique dashboard filter key ID')) }),
])

export type ClickStackDataSourceFilter = v.InferOutput<typeof ClickStackDataSourceFilterSchema>

export const ClickStackConnectionFilterSchema = v.intersect([
  ClickStackConnectionFilterInputSchema,
  v.object({ id: v.pipe(v.string(), v.description('Unique dashboard filter key ID')) }),
])

export type ClickStackConnectionFilter = v.InferOutput<typeof ClickStackConnectionFilterSchema>

export const ClickStackSqlQueryFilterSchema = v.intersect([
  ClickStackSqlQueryFilterInputSchema,
  v.object({ id: v.pipe(v.string(), v.description('Unique dashboard filter key ID')) }),
])

export type ClickStackSqlQueryFilter = v.InferOutput<typeof ClickStackSqlQueryFilterSchema>

export const ClickStackAdhocFilterSchema = v.intersect([
  ClickStackAdhocFilterInputSchema,
  v.object({ id: v.pipe(v.string(), v.description('Unique dashboard filter key ID')) }),
])

export type ClickStackAdhocFilter = v.InferOutput<typeof ClickStackAdhocFilterSchema>

export const ClickStackFilterSchema = v.union([
  ClickStackQueryExpressionFilterSchema,
  ClickStackStaticListFilterSchema,
  ClickStackPrometheusLabelFilterSchema,
  ClickStackSourceFilterSchema,
  ClickStackDataSourceFilterSchema,
  ClickStackConnectionFilterSchema,
  ClickStackSqlQueryFilterSchema,
  ClickStackAdhocFilterSchema,
])

export type ClickStackFilter = v.InferOutput<typeof ClickStackFilterSchema>

export const ClickStackCreateDashboardRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Dashboard name.'),
    v.metadata({ examples: ['New Dashboard'] }),
  ),
  tiles: v.pipe(
    v.array(ClickStackTileInputSchema),
    v.description('List of tiles/charts to include in the dashboard.'),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Tags for organizing and filtering dashboards.'),
      v.metadata({ examples: [['development']] }),
    ),
  ),
  filters: v.optional(
    v.pipe(
      v.array(ClickStackFilterInputSchema),
      v.description(
        'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
      ),
    ),
  ),
  savedQuery: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional default dashboard query to persist on the dashboard.'),
      v.metadata({ examples: ["service.name = 'api'"] }),
    ),
  ),
  savedQueryLanguage: v.optional(
    v.pipe(
      v.nullable(v.picklist(['sql', 'lucene'])),
      v.description('Query language used by savedQuery.'),
      v.metadata({ examples: ['sql'] }),
    ),
  ),
  savedFilterValues: v.optional(
    v.pipe(
      v.array(ClickStackSavedFilterValueSchema),
      v.description('Optional default dashboard filter values to persist on the dashboard.'),
    ),
  ),
  containers: v.optional(
    v.pipe(
      v.array(ClickStackDashboardContainerSchema),
      v.description(
        'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
      ),
    ),
  ),
})

export type ClickStackCreateDashboardRequest = v.InferOutput<
  typeof ClickStackCreateDashboardRequestSchema
>

export const ClickStackValidateDashboardErrorSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description('Dot-separated field path, or empty string for top-level errors.'),
    v.metadata({ examples: ['tiles.0.config'] }),
  ),
  message: v.pipe(
    v.string(),
    v.description('Human-readable error description.'),
    v.metadata({ examples: ['Required'] }),
  ),
})

export type ClickStackValidateDashboardError = v.InferOutput<
  typeof ClickStackValidateDashboardErrorSchema
>

export const ClickStackValidateDashboardResponseNormalizedSchema = v.partial(v.object({}))

export type ClickStackValidateDashboardResponseNormalized = v.InferOutput<
  typeof ClickStackValidateDashboardResponseNormalizedSchema
>

export const ClickStackValidateDashboardResponseSchema = v.object({
  valid: v.pipe(v.boolean(), v.description('True when the body passes all validation rules.')),
  errors: v.pipe(
    v.array(ClickStackValidateDashboardErrorSchema),
    v.description('Validation errors. Empty when valid is true.'),
  ),
  normalized: v.union([ClickStackValidateDashboardResponseNormalizedSchema, v.null()]),
})

export type ClickStackValidateDashboardResponse = v.InferOutput<
  typeof ClickStackValidateDashboardResponseSchema
>

export const ClickStackUpdateDashboardRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Dashboard name.'),
    v.metadata({ examples: ['Updated Dashboard Name'] }),
  ),
  tiles: v.pipe(
    v.array(ClickStackTileInputSchema),
    v.description(
      'Full list of tiles for the dashboard. Existing tiles are matched by ID; tiles with an ID that does not match an existing tile will be assigned a new generated ID.',
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Tags for organizing and filtering dashboards.'),
      v.metadata({ examples: [['production', 'updated']] }),
    ),
  ),
  filters: v.optional(
    v.pipe(
      v.array(ClickStackFilterSchema),
      v.description(
        'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
      ),
    ),
  ),
  savedQuery: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional default dashboard query to persist on the dashboard.'),
      v.metadata({ examples: ["service.name = 'api'"] }),
    ),
  ),
  savedQueryLanguage: v.optional(
    v.pipe(
      v.nullable(v.picklist(['sql', 'lucene'])),
      v.description('Query language used by savedQuery.'),
      v.metadata({ examples: ['sql'] }),
    ),
  ),
  savedFilterValues: v.optional(
    v.pipe(
      v.array(ClickStackSavedFilterValueSchema),
      v.description('Optional default dashboard filter values to persist on the dashboard.'),
    ),
  ),
  containers: v.optional(
    v.pipe(
      v.array(ClickStackDashboardContainerSchema),
      v.description(
        'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
      ),
    ),
  ),
})

export type ClickStackUpdateDashboardRequest = v.InferOutput<
  typeof ClickStackUpdateDashboardRequestSchema
>

export const ClickStackDashboardResponseSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Dashboard ID'),
      v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Dashboard name'),
      v.metadata({ examples: ['Service Overview'] }),
    ),
    tiles: v.pipe(
      v.array(ClickStackTileOutputSchema),
      v.description('List of tiles/charts in the dashboard'),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description('Tags for organizing and filtering dashboards'),
      v.metadata({ examples: [['production', 'monitoring']] }),
    ),
    filters: v.pipe(
      v.array(ClickStackFilterSchema),
      v.description(
        'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
      ),
    ),
    savedQuery: v.pipe(
      v.nullable(v.string()),
      v.description('Optional default dashboard query restored when loading the dashboard.'),
      v.metadata({ examples: ["service.name = 'api'"] }),
    ),
    savedQueryLanguage: v.pipe(
      v.nullable(v.picklist(['sql', 'lucene'])),
      v.description('Query language used by savedQuery.'),
      v.metadata({ examples: ['sql'] }),
    ),
    savedFilterValues: v.pipe(
      v.array(ClickStackSavedFilterValueSchema),
      v.description(
        'Optional default dashboard filter values restored when loading the dashboard.',
      ),
    ),
    containers: v.pipe(
      v.array(ClickStackDashboardContainerSchema),
      v.description(
        'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
      ),
    ),
  }),
)

export type ClickStackDashboardResponse = v.InferOutput<typeof ClickStackDashboardResponseSchema>

export const ClickStackMongoDBCASLPermissionConditionsSchema = v.pipe(
  v.partial(v.looseObject({})),
  v.check((input) =>
    Object.values(input).every(
      (value) =>
        v.safeParse(
          v.union([v.string(), v.object({ $regex: v.string(), $options: v.optional(v.string()) })]),
          value,
        ).success,
    ),
  ),
)

export type ClickStackMongoDBCASLPermissionConditions = v.InferOutput<
  typeof ClickStackMongoDBCASLPermissionConditionsSchema
>

export const ClickStackMongoDBCASLPermissionSchema = v.object({
  action: v.pipe(
    v.picklist(['create', 'read', 'update', 'delete', 'manage']),
    v.description('The action this permission grants or denies.'),
    v.metadata({ examples: ['read'] }),
  ),
  subject: v.pipe(
    v.picklist([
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
    ]),
    v.description('The resource the action applies to.'),
    v.metadata({ examples: ['Dashboard'] }),
  ),
  fields: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Optional CASL field restriction limiting the rule to specific fields.'),
    ),
  ),
  inverted: v.optional(
    v.pipe(
      v.boolean(),
      v.description('When true, the rule denies rather than grants the action.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  integration: v.pipe(
    v.literal('mongodb'),
    v.description('Scopes the permission to the application (MongoDB) data plane.'),
    v.metadata({ examples: ['mongodb'] }),
  ),
  conditions: v.optional(ClickStackMongoDBCASLPermissionConditionsSchema),
})

export type ClickStackMongoDBCASLPermission = v.InferOutput<
  typeof ClickStackMongoDBCASLPermissionSchema
>

export const ClickStackClickHouseCASLPermissionConditionsFromSchema = v.object({
  databaseName: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['default'] })),
  tableName: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['otel_logs'] })),
})

export type ClickStackClickHouseCASLPermissionConditionsFrom = v.InferOutput<
  typeof ClickStackClickHouseCASLPermissionConditionsFromSchema
>

export const ClickStackClickHouseCASLPermissionConditionsSchema = v.object({
  connection: v.pipe(
    v.string(),
    v.description('ID of the connection the row policy applies to.'),
    v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
  ),
  from: ClickStackClickHouseCASLPermissionConditionsFromSchema,
  where: v.pipe(
    v.string(),
    v.description('The row-policy predicate, expressed in `whereLanguage`.'),
    v.metadata({ examples: ["ServiceName = 'checkout'"] }),
  ),
  whereLanguage: v.pipe(
    v.picklist(['sql', 'lucene']),
    v.description(''),
    v.metadata({ examples: ['sql'] }),
  ),
})

export type ClickStackClickHouseCASLPermissionConditions = v.InferOutput<
  typeof ClickStackClickHouseCASLPermissionConditionsSchema
>

export const ClickStackClickHouseCASLPermissionSchema = v.object({
  action: v.pipe(
    v.picklist(['create', 'read', 'update', 'delete', 'manage']),
    v.description('The action this permission grants or denies.'),
    v.metadata({ examples: ['read'] }),
  ),
  subject: v.pipe(
    v.picklist([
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
    ]),
    v.description('The resource the action applies to.'),
    v.metadata({ examples: ['Dashboard'] }),
  ),
  fields: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Optional CASL field restriction limiting the rule to specific fields.'),
    ),
  ),
  inverted: v.optional(
    v.pipe(
      v.boolean(),
      v.description('When true, the rule denies rather than grants the action.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  integration: v.pipe(
    v.literal('clickhouse'),
    v.description('Scopes the permission to the ClickHouse data plane (row-level access).'),
    v.metadata({ examples: ['clickhouse'] }),
  ),
  conditions: v.optional(ClickStackClickHouseCASLPermissionConditionsSchema),
})

export type ClickStackClickHouseCASLPermission = v.InferOutput<
  typeof ClickStackClickHouseCASLPermissionSchema
>

export const ClickStackCASLPermissionSchema = v.union([
  ClickStackMongoDBCASLPermissionSchema,
  ClickStackClickHouseCASLPermissionSchema,
])

export type ClickStackCASLPermission = v.InferOutput<typeof ClickStackCASLPermissionSchema>

export const ClickStackRoleSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Role ID.'),
    v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
  ),
  name: v.pipe(v.string(), v.description('Role name.'), v.metadata({ examples: ['Read Only'] })),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Human-readable role description.'),
      v.metadata({ examples: ['Read-only access to all resources'] }),
    ),
  ),
  permissions: v.pipe(
    v.array(ClickStackCASLPermissionSchema),
    v.description('The CASL permissions granted by this role.'),
  ),
  isPredefined: v.pipe(
    v.boolean(),
    v.description('Whether this is an immutable predefined/system role.'),
    v.metadata({ examples: [false] }),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp.'),
      v.metadata({ examples: ['2025-01-01T00:00:00.000Z'] }),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp.'),
      v.metadata({ examples: ['2025-06-15T10:30:00.000Z'] }),
    ),
  ),
})

export type ClickStackRole = v.InferOutput<typeof ClickStackRoleSchema>

export const ClickStackCreateRoleRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description(
      'Role name. Must be unique within the team and not collide with a predefined role.',
    ),
    v.metadata({ examples: ['Deploy Bot'] }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Human-readable role description.'),
      v.metadata({ examples: ['Manages dashboards via Terraform'] }),
    ),
  ),
  permissions: v.pipe(
    v.array(ClickStackCASLPermissionSchema),
    v.description('The CASL permissions to grant to the role.'),
  ),
})

export type ClickStackCreateRoleRequest = v.InferOutput<typeof ClickStackCreateRoleRequestSchema>

export const ClickStackUpdateRoleRequestSchema = v.object({
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('New role name. Omit to leave the name unchanged.'),
      v.metadata({ examples: ['Deploy Bot'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('New role description.'),
      v.metadata({ examples: ['Manages dashboards via Terraform'] }),
    ),
  ),
  permissions: v.pipe(
    v.array(ClickStackCASLPermissionSchema),
    v.description('The replacement set of CASL permissions for the role.'),
  ),
})

export type ClickStackUpdateRoleRequest = v.InferOutput<typeof ClickStackUpdateRoleRequestSchema>

export const ClickStackSavedSearchFilterSchema = v.object({
  type: v.optional(
    v.pipe(
      v.literal('sql'),
      v.description('Always `sql`. Only SQL predicate filters render in the sidebar.'),
      v.metadata({ examples: ['sql'] }),
    ),
  ),
  condition: v.pipe(
    v.string(),
    v.description('SQL predicate applied to the search, in `<column> IN (...)` form.'),
    v.metadata({ examples: ["ServiceName IN ('checkout', 'payments')"] }),
  ),
})

export type ClickStackSavedSearchFilter = v.InferOutput<typeof ClickStackSavedSearchFilterSchema>

export const ClickStackSavedSearchSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Unique saved search ID. Server-generated.'),
    v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Display name for the saved search.'),
    v.metadata({ examples: ['Production Errors'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the source this saved search queries.'),
    v.metadata({ examples: ['507f1f77bcf86cd799439012'] }),
  ),
  select: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Comma-separated list of column expressions to display. Empty uses the source default.',
      ),
      v.metadata({ examples: ['Timestamp, ServiceName, Body'] }),
    ),
  ),
  where: v.optional(
    v.pipe(
      v.string(),
      v.description('Row filter expression. The language is controlled by whereLanguage.'),
      v.metadata({ examples: ['SeverityText:ERROR'] }),
    ),
  ),
  whereLanguage: v.optional(
    v.pipe(
      v.picklist(['lucene', 'sql']),
      v.description('Language used for the where filter.'),
      v.metadata({ examples: ['lucene'] }),
    ),
  ),
  orderBy: v.optional(
    v.pipe(
      v.string(),
      v.description('ORDER BY expression. Empty uses the source default.'),
      v.metadata({ examples: ['Timestamp DESC'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Tags used to organize saved searches.'),
      v.metadata({ examples: [['production', 'errors']] }),
    ),
  ),
  filters: v.optional(
    v.pipe(
      v.array(ClickStackSavedSearchFilterSchema),
      v.description('Structured pinned filters applied to the search.'),
      v.metadata({
        examples: [['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}']],
      }),
    ),
  ),
  teamId: v.optional(
    v.pipe(
      v.string(),
      v.description('ID of the team that owns the saved search.'),
      v.metadata({ examples: ['507f1f77bcf86cd799439013'] }),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp.'),
      v.metadata({ examples: ['2025-01-01T00:00:00.000Z'] }),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp.'),
      v.metadata({ examples: ['2025-06-15T10:30:00.000Z'] }),
    ),
  ),
})

export type ClickStackSavedSearch = v.InferOutput<typeof ClickStackSavedSearchSchema>

export const ClickStackSavedSearchInputSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Display name for the saved search.'),
    v.metadata({ examples: ['Production Errors'] }),
  ),
  sourceId: v.pipe(
    v.string(),
    v.description('ID of the source to query. Must belong to the team.'),
    v.metadata({ examples: ['507f1f77bcf86cd799439012'] }),
  ),
  select: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Comma-separated list of column expressions to display. Empty uses the source default.',
      ),
      v.metadata({ examples: ['Timestamp, ServiceName, Body'] }),
    ),
  ),
  where: v.optional(
    v.pipe(
      v.string(),
      v.description('Row filter expression. The language is controlled by whereLanguage.'),
      v.metadata({ examples: ['SeverityText:ERROR'] }),
    ),
  ),
  whereLanguage: v.optional(
    v.pipe(
      v.picklist(['lucene', 'sql']),
      v.description('Language used for the where filter.'),
      v.metadata({ examples: ['lucene'] }),
    ),
  ),
  orderBy: v.optional(
    v.pipe(
      v.string(),
      v.description('ORDER BY expression. Empty uses the source default.'),
      v.metadata({ examples: ['Timestamp DESC'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Tags used to organize saved searches.'),
      v.metadata({ examples: [['production', 'errors']] }),
    ),
  ),
  filters: v.optional(
    v.pipe(
      v.array(ClickStackSavedSearchFilterSchema),
      v.description('Structured pinned filters applied to the search.'),
      v.metadata({
        examples: [['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}']],
      }),
    ),
  ),
})

export type ClickStackSavedSearchInput = v.InferOutput<typeof ClickStackSavedSearchInputSchema>

export const ClickStackQuerySettingSchema = v.object({
  setting: v.pipe(
    v.string(),
    v.description('ClickHouse setting name'),
    v.metadata({ examples: ['max_threads'] }),
  ),
  value: v.pipe(v.string(), v.description('Setting value'), v.metadata({ examples: ['4'] })),
})

export type ClickStackQuerySetting = v.InferOutput<typeof ClickStackQuerySettingSchema>

export const ClickStackFilterSettingsColumnSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description(
      "Column of the source's table that selected filter values are matched against. Also the key the selection is persisted under in links, saved searches, and dashboards.",
    ),
    v.metadata({ examples: ['ServiceName'] }),
  ),
  label: v.pipe(
    v.string(),
    v.description('Display label for the column'),
    v.metadata({ examples: ['Service Name'] }),
  ),
  valueExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Optional SQL expression, evaluated against the filter-values table, that produces the available filter options. Use it when the options live in a differently-named column, or must be transformed to match the values stored in the source table. Defaults to reading `name` as a plain column when omitted.',
      ),
      v.metadata({ examples: ['lower(service_name)'] }),
    ),
  ),
  allowAll: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether to offer an "All" option that expands to every available value at query time. Best suited to low-cardinality columns. Defaults to false.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
})

export type ClickStackFilterSettingsColumn = v.InferOutput<
  typeof ClickStackFilterSettingsColumnSchema
>

export const ClickStackSourceFilterSettingsSchema = v.object({
  databaseName: v.pipe(
    v.string(),
    v.description('ClickHouse database name'),
    v.metadata({ examples: ['default'] }),
  ),
  tableName: v.pipe(
    v.string(),
    v.description('ClickHouse table name'),
    v.metadata({ examples: ['otel_logs'] }),
  ),
  columns: v.pipe(
    v.array(ClickStackFilterSettingsColumnSchema),
    v.description('Columns to expose as filters (max 10)'),
  ),
})

export type ClickStackSourceFilterSettings = v.InferOutput<
  typeof ClickStackSourceFilterSettingsSchema
>

export const ClickStackSourceFromSchema = v.object({
  databaseName: v.pipe(
    v.string(),
    v.description('ClickHouse database name'),
    v.metadata({ examples: ['otel'] }),
  ),
  tableName: v.pipe(
    v.string(),
    v.description('ClickHouse table name'),
    v.metadata({ examples: ['otel_logs'] }),
  ),
})

export type ClickStackSourceFrom = v.InferOutput<typeof ClickStackSourceFromSchema>

export const ClickStackMetricSourceFromSchema = v.object({
  databaseName: v.pipe(
    v.string(),
    v.description('ClickHouse database name'),
    v.metadata({ examples: ['otel'] }),
  ),
  tableName: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('ClickHouse table name'),
      v.metadata({ examples: ['otel_metrics_gauge'] }),
    ),
  ),
})

export type ClickStackMetricSourceFrom = v.InferOutput<typeof ClickStackMetricSourceFromSchema>

export const ClickStackMetricTablesSchema = v.partial(
  v.object({
    gauge: v.pipe(
      v.string(),
      v.description('Table containing gauge metrics data'),
      v.metadata({ examples: ['otel_metrics_gauge'] }),
    ),
    histogram: v.pipe(
      v.string(),
      v.description('Table containing histogram metrics data'),
      v.metadata({ examples: ['otel_metrics_histogram'] }),
    ),
    sum: v.pipe(
      v.string(),
      v.description('Table containing sum metrics data'),
      v.metadata({ examples: ['otel_metrics_sum'] }),
    ),
    summary: v.pipe(
      v.string(),
      v.description(
        'Table containing summary metrics data. Note - not yet fully supported by HyperDX',
      ),
      v.metadata({ examples: ['otel_metrics_summary'] }),
    ),
    'exponential histogram': v.pipe(
      v.string(),
      v.description(
        'Table containing exponential histogram metrics data. Note - not yet fully supported by HyperDX',
      ),
      v.metadata({ examples: ['otel_metrics_exponential_histogram'] }),
    ),
  }),
)

export type ClickStackMetricTables = v.InferOutput<typeof ClickStackMetricTablesSchema>

export const ClickStackHighlightedAttributeExpressionSchema = v.object({
  sqlExpression: v.pipe(
    v.string(),
    v.description('SQL expression for the attribute'),
    v.metadata({ examples: ["SpanAttributes['http.status_code']"] }),
  ),
  luceneExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'An optional, Lucene version of the sqlExpression expression. If provided, it is used when searching for this attribute value.',
      ),
      v.metadata({ examples: ['http.status_code'] }),
    ),
  ),
  alias: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional alias for the attribute'),
      v.metadata({ examples: ['HTTP Status Code'] }),
    ),
  ),
})

export type ClickStackHighlightedAttributeExpression = v.InferOutput<
  typeof ClickStackHighlightedAttributeExpressionSchema
>

export const ClickStackAggregatedColumnSchema = v.object({
  sourceColumn: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Source column name'),
      v.metadata({ examples: ['Duration'] }),
    ),
  ),
  aggFn: v.pipe(
    v.string(),
    v.description('Aggregation function (e.g., count, sum, avg)'),
    v.metadata({ examples: ['sum'] }),
  ),
  mvColumn: v.pipe(
    v.string(),
    v.description('Materialized view column name'),
    v.metadata({ examples: ['sum__Duration'] }),
  ),
})

export type ClickStackAggregatedColumn = v.InferOutput<typeof ClickStackAggregatedColumnSchema>

export const ClickStackMaterializedViewSchema = v.object({
  databaseName: v.pipe(
    v.string(),
    v.description('Database name for the materialized view'),
    v.metadata({ examples: ['otel'] }),
  ),
  tableName: v.pipe(
    v.string(),
    v.description('Table name for the materialized view'),
    v.metadata({ examples: ['otel_logs_mv_5m'] }),
  ),
  dimensionColumns: v.pipe(
    v.string(),
    v.description(
      'Columns which are not pre-aggregated in the materialized view and can be used for filtering and grouping.',
    ),
    v.metadata({ examples: ['ServiceName, SeverityText'] }),
  ),
  minGranularity: v.pipe(
    v.string(),
    v.description(
      'The granularity of the timestamp column: a positive integer followed by a unit (s, m, h, d). Common values: 1s, 15s, 30s, 1m, 5m, 15m, 30m, 1h, 2h, 6h, 12h, 1d, 2d, 7d, 30d.',
    ),
    v.metadata({ examples: ['5m'] }),
  ),
  minDate: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        '(Optional) The earliest date and time for which the materialized view contains data. If not provided, then HyperDX will assume that the materialized view contains data for all dates for which the source table contains data.',
      ),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
  ),
  timestampColumn: v.pipe(
    v.string(),
    v.description('Timestamp column name'),
    v.metadata({ examples: ['Timestamp'] }),
  ),
  aggregatedColumns: v.pipe(
    v.array(ClickStackAggregatedColumnSchema),
    v.description('Columns which are pre-aggregated by the materialized view'),
  ),
})

export type ClickStackMaterializedView = v.InferOutput<typeof ClickStackMaterializedViewSchema>

export const ClickStackLogSourceMetadataMaterializedViewsSchema = v.partial(
  v.object({
    keyRollupTable: v.pipe(
      v.string(),
      v.description('ClickHouse table name for the key rollup (field discovery).'),
      v.metadata({ examples: ['otel_logs_key_rollup_15m'] }),
    ),
    kvRollupTable: v.pipe(
      v.string(),
      v.description('ClickHouse table name for the key-value rollup (value autocomplete).'),
      v.metadata({ examples: ['otel_logs_kv_rollup_15m'] }),
    ),
    granularity: v.pipe(
      v.string(),
      v.description('The time granularity of the rollup tables.'),
      v.metadata({ examples: ['15m'] }),
    ),
  }),
)

export type ClickStackLogSourceMetadataMaterializedViews = v.InferOutput<
  typeof ClickStackLogSourceMetadataMaterializedViewsSchema
>

export const ClickStackLogSourceSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      ),
      v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('Display name for the source.'),
    v.metadata({ examples: ['Logs'] }),
  ),
  section: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      ),
      v.metadata({ examples: ['Billing'] }),
    ),
  ),
  disabled: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  kind: v.pipe(
    v.literal('log'),
    v.description('Source kind discriminator. Must be "log" for log sources.'),
    v.metadata({ examples: ['log'] }),
  ),
  connection: v.pipe(
    v.string(),
    v.description('ID of the ClickHouse connection used by this source.'),
    v.metadata({ examples: ['507f1f77bcf86cd799439012'] }),
  ),
  from: ClickStackSourceFromSchema,
  querySettings: v.optional(
    v.pipe(
      v.array(ClickStackQuerySettingSchema),
      v.description('Optional ClickHouse query settings applied when querying this source.'),
    ),
  ),
  filterSettings: v.optional(v.union([ClickStackSourceFilterSettingsSchema, v.null()])),
  defaultTableSelectExpression: v.pipe(
    v.string(),
    v.description(
      'Default columns selected in search results (this can be customized per search later)',
    ),
    v.metadata({ examples: ['Timestamp, ServiceName, SeverityText, Body'] }),
  ),
  timestampValueExpression: v.pipe(
    v.string(),
    v.description("DateTime column or expression that is part of your table's primary key."),
    v.metadata({ examples: ['Timestamp'] }),
  ),
  serviceNameExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression to extract the service name from log rows.'),
      v.metadata({ examples: ['ServiceName'] }),
    ),
  ),
  serviceVersionExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "Expression identifying the running release of a service. Defaults to the OpenTelemetry service.version resource attribute when unset. Where services carry the release on different attributes, fall back across them with coalesce(nullIf(a, ''), nullIf(b, '')).",
      ),
      v.metadata({ examples: ["ResourceAttributes['service.version']"] }),
    ),
  ),
  severityTextExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression to extract the severity/log level text.'),
      v.metadata({ examples: ['SeverityText'] }),
    ),
  ),
  severityNumberExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression for the numeric OpenTelemetry SeverityNumber (1-24).'),
      v.metadata({ examples: ['SeverityNumber'] }),
    ),
  ),
  bodyExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression to extract the log message body.'),
      v.metadata({ examples: ['Body'] }),
    ),
  ),
  eventNameExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression for the OpenTelemetry log EventName.'),
      v.metadata({ examples: ['EventName'] }),
    ),
  ),
  eventAttributesExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression to extract event-level attributes.'),
      v.metadata({ examples: ['LogAttributes'] }),
    ),
  ),
  resourceAttributesExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression to extract resource-level attributes.'),
      v.metadata({ examples: ['ResourceAttributes'] }),
    ),
  ),
  displayedTimestampValueExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('This DateTime column is used to display and order search results.'),
      v.metadata({ examples: ['TimestampTime'] }),
    ),
  ),
  orderByExpression: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Custom ORDER BY expression that overrides the default ordering. Leave empty to use the auto-detected default.',
      ),
      v.metadata({ examples: ['Timestamp DESC'] }),
    ),
  ),
  metricSourceId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('HyperDX Source for metrics associated with logs. Optional'),
      v.metadata({ examples: ['507f1f77bcf86cd799439013'] }),
    ),
  ),
  traceSourceId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('HyperDX Source for traces associated with logs. Optional'),
      v.metadata({ examples: ['507f1f77bcf86cd799439014'] }),
    ),
  ),
  traceIdExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression to extract the trace ID for correlating logs with traces.'),
      v.metadata({ examples: ['TraceId'] }),
    ),
  ),
  spanIdExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression to extract the span ID for correlating logs with traces.'),
      v.metadata({ examples: ['SpanId'] }),
    ),
  ),
  implicitColumnExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Column used for full text search if no property is specified in a Lucene-based search. Typically the message body of a log.',
      ),
      v.metadata({ examples: ['Body'] }),
    ),
  ),
  knownColumnsListExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'For Distributed table sources whose target tables have non-matching column sets. A list of columns supported across all target tables, used instead of SELECT * when fetching full row data. Leave blank to select all columns.',
      ),
      v.metadata({ examples: ['Timestamp, Body, ServiceName'] }),
    ),
  ),
  rowKeyExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Comma-separated expressions that together identify one row, e.g. the partition key, primary key, _block_number and _block_offset. When set, row details are looked up by these columns only. Leave blank to detect keys from table metadata.',
      ),
      v.metadata({
        examples: ['toDate(Timestamp), ServiceName, Timestamp, _block_number, _block_offset'],
      }),
    ),
  ),
  useTextIndexForImplicitColumn: v.optional(
    v.pipe(
      v.nullable(v.picklist(['auto', 'enabled', 'disabled'])),
      v.description(
        'Controls whether lucene rendering uses ClickHouse text indices via hasAllTokens() against the implicit column. "auto" detects a covering index at query time, "enabled" forces text index usage, "disabled" forces a LIKE/hasToken fallback.',
      ),
      v.metadata({ examples: ['auto'] }),
    ),
  ),
  mapKeyIndexMaxParts: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'How many data parts are read from text indexes to discover attribute keys and filter values, chosen by mapKeyIndexPartSelection. Raise it if keys or values are missing from filters; lower it if they load slowly. Defaults to 20.',
      ),
      v.metadata({ examples: [20] }),
    ),
  ),
  mapKeyIndexPartSelection: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Which data parts, by row count, are read from text indexes to discover attribute keys and filter values. "median" (the default) balances coverage and cost, "smallest" reads the newest unmerged parts, "largest" reads the most merged data. Allowed values: \'median\', \'smallest\', \'largest\'.',
      ),
      v.metadata({ examples: ['median'] }),
    ),
  ),
  highlightedTraceAttributeExpressions: v.optional(
    v.pipe(
      v.array(ClickStackHighlightedAttributeExpressionSchema),
      v.description(
        'Expressions defining trace-level attributes which are displayed in the trace view for the selected trace.',
      ),
    ),
  ),
  highlightedRowAttributeExpressions: v.optional(
    v.pipe(
      v.array(ClickStackHighlightedAttributeExpressionSchema),
      v.description(
        'Expressions defining row-level attributes which are displayed in the row side panel for the selected row.',
      ),
    ),
  ),
  materializedViews: v.optional(
    v.pipe(
      v.array(ClickStackMaterializedViewSchema),
      v.description(
        'Configure materialized views for query optimization. These pre-aggregated views can significantly improve query performance on aggregation queries.',
      ),
    ),
  ),
  metadataMaterializedViews: v.optional(
    v.union([ClickStackLogSourceMetadataMaterializedViewsSchema, v.null()]),
  ),
})

export type ClickStackLogSource = v.InferOutput<typeof ClickStackLogSourceSchema>

export const ClickStackTraceSourceMetadataMaterializedViewsSchema = v.partial(
  v.object({
    keyRollupTable: v.pipe(
      v.string(),
      v.description('ClickHouse table name for the key rollup (field discovery).'),
      v.metadata({ examples: ['otel_traces_key_rollup_15m'] }),
    ),
    kvRollupTable: v.pipe(
      v.string(),
      v.description('ClickHouse table name for the key-value rollup (value autocomplete).'),
      v.metadata({ examples: ['otel_traces_kv_rollup_15m'] }),
    ),
    granularity: v.pipe(
      v.string(),
      v.description('The time granularity of the rollup tables.'),
      v.metadata({ examples: ['15m'] }),
    ),
  }),
)

export type ClickStackTraceSourceMetadataMaterializedViews = v.InferOutput<
  typeof ClickStackTraceSourceMetadataMaterializedViewsSchema
>

export const ClickStackTraceSourceSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      ),
      v.metadata({ examples: ['507f1f77bcf86cd799439021'] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('Display name for the source.'),
    v.metadata({ examples: ['Traces'] }),
  ),
  section: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      ),
      v.metadata({ examples: ['Billing'] }),
    ),
  ),
  disabled: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  kind: v.pipe(
    v.literal('trace'),
    v.description('Source kind discriminator. Must be "trace" for trace sources.'),
    v.metadata({ examples: ['trace'] }),
  ),
  connection: v.pipe(
    v.string(),
    v.description('ID of the ClickHouse connection used by this source.'),
    v.metadata({ examples: ['507f1f77bcf86cd799439012'] }),
  ),
  from: ClickStackSourceFromSchema,
  querySettings: v.optional(
    v.pipe(
      v.array(ClickStackQuerySettingSchema),
      v.description('Optional ClickHouse query settings applied when querying this source.'),
    ),
  ),
  filterSettings: v.optional(v.union([ClickStackSourceFilterSettingsSchema, v.null()])),
  defaultTableSelectExpression: v.pipe(
    v.string(),
    v.description(
      'Default columns selected in search results (this can be customized per search later)',
    ),
    v.metadata({ examples: ['Timestamp, SpanName, ServiceName, Duration'] }),
  ),
  timestampValueExpression: v.pipe(
    v.string(),
    v.description('DateTime column or expression defines the start of the span'),
    v.metadata({ examples: ['Timestamp'] }),
  ),
  durationExpression: v.pipe(
    v.string(),
    v.description('Expression to extract span duration.'),
    v.metadata({ examples: ['Duration'] }),
  ),
  durationPrecision: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Number of decimal digits in the duration value (e.g., 3 for milliseconds, 6 for microseconds, 9 for nanoseconds).',
    ),
  ),
  traceIdExpression: v.pipe(
    v.string(),
    v.description('Expression to extract the trace ID.'),
    v.metadata({ examples: ['TraceId'] }),
  ),
  spanIdExpression: v.pipe(
    v.string(),
    v.description('Expression to extract the span ID.'),
    v.metadata({ examples: ['SpanId'] }),
  ),
  parentSpanIdExpression: v.pipe(
    v.string(),
    v.description('Expression to extract the parent span ID.'),
    v.metadata({ examples: ['ParentSpanId'] }),
  ),
  spanNameExpression: v.pipe(
    v.string(),
    v.description('Expression to extract the span name.'),
    v.metadata({ examples: ['SpanName'] }),
  ),
  spanKindExpression: v.pipe(
    v.string(),
    v.description('Expression to extract the span kind (e.g., client, server, internal).'),
    v.metadata({ examples: ['SpanKind'] }),
  ),
  logSourceId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('HyperDX Source for logs associated with traces. Optional'),
      v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
    ),
  ),
  sessionSourceId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('HyperDX Source for sessions associated with traces. Optional'),
      v.metadata({ examples: ['507f1f77bcf86cd799439031'] }),
    ),
  ),
  metricSourceId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('HyperDX Source for metrics associated with traces. Optional'),
      v.metadata({ examples: ['507f1f77bcf86cd799439041'] }),
    ),
  ),
  statusCodeExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression to extract the span status code.'),
      v.metadata({ examples: ['StatusCode'] }),
    ),
  ),
  statusMessageExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression to extract the span status message.'),
      v.metadata({ examples: ['StatusMessage'] }),
    ),
  ),
  serviceNameExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression to extract the service name from trace rows.'),
      v.metadata({ examples: ['ServiceName'] }),
    ),
  ),
  serviceVersionExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "Expression identifying the running release of a service. Defaults to the OpenTelemetry service.version resource attribute when unset. Where services carry the release on different attributes, fall back across them with coalesce(nullIf(a, ''), nullIf(b, '')).",
      ),
      v.metadata({ examples: ["ResourceAttributes['service.version']"] }),
    ),
  ),
  sampleRateExpression: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Column or expression for upstream sampling weight (1/N). When set, aggregations (count, avg, sum, quantile) are corrected for sampling. Percentiles use quantileTDigestWeighted, which is an approximation. Leave empty if spans are not sampled.',
      ),
      v.metadata({ examples: ['SampleRate'] }),
    ),
  ),
  resourceAttributesExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression to extract resource-level attributes.'),
      v.metadata({ examples: ['ResourceAttributes'] }),
    ),
  ),
  eventAttributesExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Expression to extract event-level attributes.'),
      v.metadata({ examples: ['SpanAttributes'] }),
    ),
  ),
  spanEventsValueExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Expression to extract span events. Used to capture events associated with spans. Expected to be Nested ( Timestamp DateTime64(9), Name LowCardinality(String), Attributes Map(LowCardinality(String), String)',
      ),
      v.metadata({ examples: ['Events'] }),
    ),
  ),
  spanLinksValueExpression: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Expression to extract span links. Used to capture links from a span to spans in other traces. Expected to be Nested ( TraceId String, SpanId String, TraceState String, Attributes Map(LowCardinality(String), String) )',
      ),
      v.metadata({ examples: ['Links'] }),
    ),
  ),
  implicitColumnExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Column used for full text search if no property is specified in a Lucene-based search. Typically the message body of a log.',
      ),
      v.metadata({ examples: ['SpanName'] }),
    ),
  ),
  knownColumnsListExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'For Distributed table sources whose target tables have non-matching column sets. A list of columns supported across all target tables, used instead of SELECT * when fetching full row data. Leave blank to select all columns.',
      ),
      v.metadata({ examples: ['Timestamp, Body, ServiceName'] }),
    ),
  ),
  rowKeyExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Comma-separated expressions that together identify one row, e.g. the partition key, primary key, _block_number and _block_offset. When set, row details are looked up by these columns only. Leave blank to detect keys from table metadata.',
      ),
      v.metadata({
        examples: ['toDate(Timestamp), SpanName, Timestamp, _block_number, _block_offset'],
      }),
    ),
  ),
  useTextIndexForImplicitColumn: v.optional(
    v.pipe(
      v.nullable(v.picklist(['auto', 'enabled', 'disabled'])),
      v.description(
        'Controls whether lucene rendering uses ClickHouse text indices via hasAllTokens() against the implicit column. "auto" detects a covering index at query time, "enabled" forces text index usage, "disabled" forces a LIKE/hasToken fallback.',
      ),
      v.metadata({ examples: ['auto'] }),
    ),
  ),
  mapKeyIndexMaxParts: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'How many data parts are read from text indexes to discover attribute keys and filter values, chosen by mapKeyIndexPartSelection. Raise it if keys or values are missing from filters; lower it if they load slowly. Defaults to 20.',
      ),
      v.metadata({ examples: [20] }),
    ),
  ),
  mapKeyIndexPartSelection: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Which data parts, by row count, are read from text indexes to discover attribute keys and filter values. "median" (the default) balances coverage and cost, "smallest" reads the newest unmerged parts, "largest" reads the most merged data. Allowed values: \'median\', \'smallest\', \'largest\'.',
      ),
      v.metadata({ examples: ['median'] }),
    ),
  ),
  highlightedTraceAttributeExpressions: v.optional(
    v.pipe(
      v.array(ClickStackHighlightedAttributeExpressionSchema),
      v.description(
        'Expressions defining trace-level attributes which are displayed in the trace view for the selected trace.',
      ),
    ),
  ),
  highlightedRowAttributeExpressions: v.optional(
    v.pipe(
      v.array(ClickStackHighlightedAttributeExpressionSchema),
      v.description(
        'Expressions defining row-level attributes which are displayed in the row side panel for the selected row',
      ),
    ),
  ),
  displayedTimestampValueExpression: v.optional(
    v.pipe(
      v.string(),
      v.description('This DateTime column is used to display and order search results.'),
      v.metadata({ examples: ['Timestamp'] }),
    ),
  ),
  orderByExpression: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Custom ORDER BY expression that overrides the default ordering. Leave empty to use the auto-detected default.',
      ),
      v.metadata({ examples: ['Timestamp DESC'] }),
    ),
  ),
  materializedViews: v.optional(
    v.pipe(
      v.array(ClickStackMaterializedViewSchema),
      v.description(
        'Configure materialized views for query optimization. These pre-aggregated views can significantly improve query performance on aggregation queries.',
      ),
    ),
  ),
  metadataMaterializedViews: v.optional(
    v.union([ClickStackTraceSourceMetadataMaterializedViewsSchema, v.null()]),
  ),
})

export type ClickStackTraceSource = v.InferOutput<typeof ClickStackTraceSourceSchema>

export const ClickStackMetricSourceSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      ),
      v.metadata({ examples: ['507f1f77bcf86cd799439041'] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('Display name for the source.'),
    v.metadata({ examples: ['Metrics'] }),
  ),
  section: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      ),
      v.metadata({ examples: ['Billing'] }),
    ),
  ),
  disabled: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  kind: v.pipe(
    v.literal('metric'),
    v.description('Source kind discriminator. Must be "metric" for metric sources.'),
    v.metadata({ examples: ['metric'] }),
  ),
  connection: v.pipe(
    v.string(),
    v.description('ID of the ClickHouse connection used by this source.'),
    v.metadata({ examples: ['507f1f77bcf86cd799439012'] }),
  ),
  from: ClickStackMetricSourceFromSchema,
  querySettings: v.optional(
    v.pipe(
      v.array(ClickStackQuerySettingSchema),
      v.description('Optional ClickHouse query settings applied when querying this source.'),
    ),
  ),
  metricTables: ClickStackMetricTablesSchema,
  timestampValueExpression: v.pipe(
    v.string(),
    v.description("DateTime column or expression that is part of your table's primary key."),
    v.metadata({ examples: ['TimeUnix'] }),
  ),
  resourceAttributesExpression: v.pipe(
    v.string(),
    v.description('Column containing resource attributes for metrics'),
    v.metadata({ examples: ['ResourceAttributes'] }),
  ),
  logSourceId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('HyperDX Source for logs associated with metrics. Optional'),
      v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
    ),
  ),
  minAutoGranularity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Floor for the auto-inferred chart granularity. Set it to the scrape/report interval of the metrics so a short time range does not produce buckets smaller than that interval (sparse, steppy series). Only constrains "Auto" granularity; an explicit granularity picked on a tile is never overridden. Omit for no minimum. Uses the SQL interval format (a positive integer followed by second, minute, hour, or day), not the short form of the materialized view granularity fields.',
      ),
      v.metadata({ examples: ['1 minute'] }),
    ),
  ),
})

export type ClickStackMetricSource = v.InferOutput<typeof ClickStackMetricSourceSchema>

export const ClickStackSessionSourceSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      ),
      v.metadata({ examples: ['507f1f77bcf86cd799439031'] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('Display name for the source.'),
    v.metadata({ examples: ['Sessions'] }),
  ),
  section: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      ),
      v.metadata({ examples: ['Billing'] }),
    ),
  ),
  disabled: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  kind: v.pipe(
    v.literal('session'),
    v.description('Source kind discriminator. Must be "session" for session sources.'),
    v.metadata({ examples: ['session'] }),
  ),
  connection: v.pipe(
    v.string(),
    v.description('ID of the ClickHouse connection used by this source.'),
    v.metadata({ examples: ['507f1f77bcf86cd799439012'] }),
  ),
  from: ClickStackSourceFromSchema,
  querySettings: v.optional(
    v.pipe(
      v.array(ClickStackQuerySettingSchema),
      v.description('Optional ClickHouse query settings applied when querying this source.'),
    ),
  ),
  timestampValueExpression: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description("DateTime column or expression that is part of your table's primary key."),
      v.metadata({ examples: ['TimestampTime'] }),
    ),
  ),
  traceSourceId: v.pipe(
    v.string(),
    v.description('HyperDX Source for traces associated with sessions.'),
    v.metadata({ examples: ['507f1f77bcf86cd799439021'] }),
  ),
  resourceAttributesExpression: v.optional(
    v.pipe(
      v.string(),
      v.description('Expression to extract resource-level attributes.'),
      v.metadata({ examples: ['ResourceAttributes'] }),
    ),
  ),
})

export type ClickStackSessionSource = v.InferOutput<typeof ClickStackSessionSourceSchema>

export const ClickStackPromqlSourceSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      ),
      v.metadata({ examples: ['507f1f77bcf86cd799439051'] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('Display name for the source.'),
    v.metadata({ examples: ['Prometheus Metrics'] }),
  ),
  section: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      ),
      v.metadata({ examples: ['Billing'] }),
    ),
  ),
  disabled: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  kind: v.pipe(
    v.literal('promql'),
    v.description('Source kind discriminator. Must be "promql" for PromQL sources.'),
    v.metadata({ examples: ['promql'] }),
  ),
  connection: v.pipe(
    v.string(),
    v.description(
      'ID of the connection used by this source. Either a ClickHouse connection holding the TimeSeries table, or a Prometheus-compatible connection.',
    ),
    v.metadata({ examples: ['507f1f77bcf86cd799439012'] }),
  ),
  from: ClickStackSourceFromSchema,
  querySettings: v.optional(
    v.pipe(
      v.array(ClickStackQuerySettingSchema),
      v.description('Optional ClickHouse query settings applied when querying this source.'),
    ),
  ),
  timestampValueExpression: v.pipe(
    v.string(),
    v.description('Required by the API for all source kinds; not used by PromQL queries.'),
    v.metadata({ examples: ['timestamp'] }),
  ),
  minAutoGranularity: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Floor for the auto-inferred chart granularity, and the scrape interval that `$__rate_interval` is computed from. Set it to the Prometheus scrape interval so a short time range does not produce buckets smaller than that interval. Only constrains "Auto" granularity; an explicit granularity picked on a tile is never overridden. Omit for no minimum. Uses the SQL interval format (a positive integer followed by second, minute, hour, or day), not the short form of the materialized view granularity fields.',
      ),
      v.metadata({ examples: ['1 minute'] }),
    ),
  ),
  promqlBackend: v.optional(
    v.pipe(
      v.picklist(['auto', 'clickhouse-http', 'table-function']),
      v.description(
        'How PromQL is evaluated on a ClickHouse connection. "clickhouse-http" uses ClickHouse\'s Prometheus HTTP API, which needs ClickHouse 26.6+ with the prometheus_api_v1 handler configured; queries fail with an error when the server does not serve it. "table-function" uses the prometheusQuery table functions. "auto" (the default when omitted) checks the server and prefers the HTTP API. Ignored when the connection is a Prometheus-compatible endpoint.',
      ),
      v.metadata({ examples: ['auto'] }),
    ),
  ),
})

export type ClickStackPromqlSource = v.InferOutput<typeof ClickStackPromqlSourceSchema>

export const ClickStackSourceSchema = v.union([
  ClickStackLogSourceSchema,
  ClickStackTraceSourceSchema,
  ClickStackMetricSourceSchema,
  ClickStackSessionSourceSchema,
  ClickStackPromqlSourceSchema,
])

export type ClickStackSource = v.InferOutput<typeof ClickStackSourceSchema>

export const ClickStackSlackWebhookSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Webhook ID'),
    v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Webhook name'),
    v.metadata({ examples: ['Production Alerts'] }),
  ),
  service: v.pipe(
    v.literal('slack'),
    v.description('Webhook service type'),
    v.metadata({ examples: ['slack'] }),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('Slack incoming webhook URL'),
      v.metadata({
        examples: ['https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX'],
      }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Webhook description, shown in the UI'),
      v.metadata({ examples: ['Sends critical alerts to the #incidents channel'] }),
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update timestamp'),
    v.metadata({ examples: ['2025-06-15T10:30:00.000Z'] }),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation timestamp'),
    v.metadata({ examples: ['2025-01-01T00:00:00.000Z'] }),
  ),
})

export type ClickStackSlackWebhook = v.InferOutput<typeof ClickStackSlackWebhookSchema>

export const ClickStackIncidentIOWebhookSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Webhook ID'),
    v.metadata({ examples: ['507f1f77bcf86cd799439012'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Webhook name'),
    v.metadata({ examples: ['Incident Response'] }),
  ),
  service: v.pipe(
    v.literal('incidentio'),
    v.description('Webhook service type'),
    v.metadata({ examples: ['incidentio'] }),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('incident.io alert event HTTP source URL'),
      v.metadata({ examples: ['https://api.incident.io/v2/alert_events/http/abc123'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Webhook description, shown in the UI'),
      v.metadata({ examples: ['Routes alerts to incident.io for on-call escalation'] }),
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update timestamp'),
    v.metadata({ examples: ['2025-06-15T10:30:00.000Z'] }),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation timestamp'),
    v.metadata({ examples: ['2025-01-01T00:00:00.000Z'] }),
  ),
})

export type ClickStackIncidentIOWebhook = v.InferOutput<typeof ClickStackIncidentIOWebhookSchema>

export const ClickStackGenericWebhookSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Webhook ID'),
    v.metadata({ examples: ['507f1f77bcf86cd799439013'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Webhook name'),
    v.metadata({ examples: ['PagerDuty Integration'] }),
  ),
  service: v.pipe(
    v.literal('generic'),
    v.description('Webhook service type'),
    v.metadata({ examples: ['generic'] }),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('Webhook destination URL'),
      v.metadata({ examples: ['https://example.com/webhooks/alerts'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Webhook description, shown in the UI'),
      v.metadata({ examples: ['Forwards alert payloads to an external monitoring service'] }),
    ),
  ),
  body: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional request body template'),
      v.metadata({ examples: ['{"alert": "{{title}}", "severity": "{{level}}"}'] }),
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update timestamp'),
    v.metadata({ examples: ['2025-06-15T10:30:00.000Z'] }),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation timestamp'),
    v.metadata({ examples: ['2025-01-01T00:00:00.000Z'] }),
  ),
})

export type ClickStackGenericWebhook = v.InferOutput<typeof ClickStackGenericWebhookSchema>

export const ClickStackSlackAPIWebhookSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Webhook ID'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a789012'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Webhook name'),
    v.metadata({ examples: ['Slack Alerts'] }),
  ),
  service: v.pipe(
    v.literal('slack_api'),
    v.description('Webhook service type'),
    v.metadata({ examples: ['slack_api'] }),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('Slack API endpoint URL'),
      v.metadata({ examples: ['https://hooks.slack.com/services/T00/B00/xxxx'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Webhook description, shown in the UI'),
      v.metadata({ examples: ['Sends alerts to #engineering channel'] }),
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update timestamp'),
    v.metadata({ examples: ['2025-01-15T12:00:00.000Z'] }),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation timestamp'),
    v.metadata({ examples: ['2025-01-01T00:00:00.000Z'] }),
  ),
})

export type ClickStackSlackAPIWebhook = v.InferOutput<typeof ClickStackSlackAPIWebhookSchema>

export const ClickStackPagerDutyAPIWebhookSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Webhook ID'),
    v.metadata({ examples: ['65f5e4a3b9e77c001a789013'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Webhook name'),
    v.metadata({ examples: ['PagerDuty Alerts'] }),
  ),
  service: v.pipe(
    v.literal('pagerduty_api'),
    v.description('Webhook service type'),
    v.metadata({ examples: ['pagerduty_api'] }),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('PagerDuty Events API endpoint URL'),
      v.metadata({ examples: ['https://events.pagerduty.com/v2/enqueue'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Webhook description, shown in the UI'),
      v.metadata({ examples: ['Sends critical alerts to PagerDuty'] }),
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last update timestamp'),
    v.metadata({ examples: ['2025-01-15T12:00:00.000Z'] }),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation timestamp'),
    v.metadata({ examples: ['2025-01-01T00:00:00.000Z'] }),
  ),
})

export type ClickStackPagerDutyAPIWebhook = v.InferOutput<
  typeof ClickStackPagerDutyAPIWebhookSchema
>

export const ClickStackWebhookSchema = v.union([
  ClickStackSlackWebhookSchema,
  ClickStackIncidentIOWebhookSchema,
  ClickStackGenericWebhookSchema,
  ClickStackSlackAPIWebhookSchema,
  ClickStackPagerDutyAPIWebhookSchema,
])

export type ClickStackWebhook = v.InferOutput<typeof ClickStackWebhookSchema>

export const ClickStackWebhookInputHeadersSchema = v.pipe(
  v.partial(v.looseObject({})),
  v.check((input) =>
    Object.values(input).every(
      (value) => v.safeParse(v.pipe(v.string(), v.maxCodePoints(4096)), value).success,
    ),
  ),
)

export type ClickStackWebhookInputHeaders = v.InferOutput<
  typeof ClickStackWebhookInputHeadersSchema
>

export const ClickStackWebhookInputQueryParamsSchema = v.pipe(
  v.partial(v.looseObject({})),
  v.check((input) =>
    Object.values(input).every(
      (value) => v.safeParse(v.pipe(v.string(), v.maxCodePoints(4096)), value).success,
    ),
  ),
)

export type ClickStackWebhookInputQueryParams = v.InferOutput<
  typeof ClickStackWebhookInputQueryParamsSchema
>

export const ClickStackWebhookInputSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Webhook name. Must be unique per service within the team.'),
    v.metadata({ examples: ['Production Alerts'] }),
  ),
  service: v.pipe(
    v.picklist(['slack', 'incidentio', 'generic']),
    v.description('Webhook service type.'),
    v.metadata({ examples: ['slack'] }),
  ),
  url: v.pipe(
    v.string(),
    v.description('Webhook destination URL.'),
    v.metadata({
      examples: ['https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX'],
    }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Webhook description, shown in the UI.'),
      v.metadata({ examples: ['Sends critical alerts to the #incidents channel'] }),
    ),
  ),
  body: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
      ),
      v.metadata({ examples: ['{"alert": "{{title}}", "severity": "{{level}}"}'] }),
    ),
  ),
  headers: v.optional(ClickStackWebhookInputHeadersSchema),
  queryParams: v.optional(ClickStackWebhookInputQueryParamsSchema),
})

export type ClickStackWebhookInput = v.InferOutput<typeof ClickStackWebhookInputSchema>

export const ClickStackSilenceAlertRequestSchema = v.object({
  mutedUntil: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('ISO 8601 timestamp, in the future, until which the alert is silenced.'),
    v.metadata({ examples: ['2026-01-01T00:00:00.000Z'] }),
  ),
})

export type ClickStackSilenceAlertRequest = v.InferOutput<
  typeof ClickStackSilenceAlertRequestSchema
>

export const ClickStackValidateWebhookResponseErrorsItemSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description('Dot-separated field path, or empty string for top-level errors.'),
  ),
  message: v.pipe(v.string(), v.description('Human-readable error description.')),
})

export type ClickStackValidateWebhookResponseErrorsItem = v.InferOutput<
  typeof ClickStackValidateWebhookResponseErrorsItemSchema
>

export const ClickStackValidateWebhookResponseNormalizedSchema = v.partial(v.object({}))

export type ClickStackValidateWebhookResponseNormalized = v.InferOutput<
  typeof ClickStackValidateWebhookResponseNormalizedSchema
>

export const ClickStackValidateWebhookResponseSchema = v.object({
  valid: v.pipe(v.boolean(), v.description('True when the body passes all validation rules.')),
  errors: v.pipe(
    v.array(ClickStackValidateWebhookResponseErrorsItemSchema),
    v.description('Validation errors. Empty when valid is true.'),
  ),
  normalized: v.union([ClickStackValidateWebhookResponseNormalizedSchema, v.null()]),
})

export type ClickStackValidateWebhookResponse = v.InferOutput<
  typeof ClickStackValidateWebhookResponseSchema
>

export const AssignedRoleSchema = v.partial(
  v.object({
    roleId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the role'),
    ),
    roleName: v.pipe(v.string(), v.description('Human-readable name of the role')),
    roleType: v.pipe(
      v.picklist(['system', 'custom']),
      v.description('Type of role: system (predefined) or custom (organization-defined)'),
    ),
  }),
)

export type AssignedRole = v.InferOutput<typeof AssignedRoleSchema>

export const MemberSchema = v.partial(
  v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        'Unique user ID. If a user is a member in multiple organizations this ID will stay the same.',
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the member as set a personal user profile.')),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('Email of the member as set in personal user profile.'),
    ),
    role: v.pipe(
      v.picklist(['admin', 'developer']),
      v.description(
        'DEPRECATED. Use `assignedRoles` instead. Role of the member in the organization. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.',
      ),
      v.metadata({ deprecated: true }),
    ),
    joinedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp the member joined the organization. ISO-8601.'),
    ),
    assignedRoles: v.pipe(
      v.array(AssignedRoleSchema),
      v.description('Custom roles and System roles assigned to this member'),
    ),
  }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const InvitationSchema = v.partial(
  v.object({
    role: v.pipe(
      v.picklist(['admin', 'developer']),
      v.description(
        'DEPRECATED. Use `assignedRoles` instead. Role of the invited user in the organization. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect the role assignment that will be applied.',
      ),
      v.metadata({ deprecated: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique invitation ID.'),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Invitation creation timestamp. ISO-8601.'),
    ),
    expireAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp the invitation expires. ISO-8601.'),
    ),
    assignedRoles: v.pipe(
      v.array(AssignedRoleSchema),
      v.description(
        'Custom roles and System roles that will be assigned to the user when they accept the invitation',
      ),
    ),
  }),
)

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const LicenseSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique license ID.'),
    ),
    name: v.pipe(v.string(), v.description('User-provided name for the license.')),
    expiration: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "Expiration timestamp, inherited from the organization's licensing terms. Absent when the organization has no licensing terms configured. ISO-8601.",
      ),
    ),
    memory: v.pipe(v.string(), v.description('Memory reserved for license.')),
    environmentFingerprint: v.pipe(
      v.string(),
      v.description('Environment fingerprint generated by private infrastructure.'),
    ),
  }),
)

export type License = v.InferOutput<typeof LicenseSchema>

export const ScimEnterpriseManagerSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description("The id of the SCIM resource representing the user's manager."),
    ),
    displayName: v.pipe(v.string(), v.description("The displayName of the user's manager.")),
  }),
)

export type ScimEnterpriseManager = v.InferOutput<typeof ScimEnterpriseManagerSchema>

export const ScimEnterpriseUserSchema = v.partial(
  v.object({
    employeeNumber: v.pipe(
      v.string(),
      v.description(
        'Numeric or alphanumeric identifier assigned to a person, typically based on order of hire or association with an organization.',
      ),
    ),
    costCenter: v.pipe(v.string(), v.description('Identifies the name of a cost center.')),
    organization: v.pipe(v.string(), v.description('Identifies the name of an organization.')),
    division: v.pipe(v.string(), v.description('Identifies the name of a division.')),
    department: v.pipe(v.string(), v.description('Identifies the name of a department.')),
    manager: ScimEnterpriseManagerSchema,
  }),
)

export type ScimEnterpriseUser = v.InferOutput<typeof ScimEnterpriseUserSchema>

export const ScimUserNameSchema = v.partial(
  v.object({
    formatted: v.pipe(
      v.string(),
      v.description('The full name, including all middle names, titles, and suffixes.'),
    ),
    familyName: v.pipe(v.string(), v.description('The family name of the User.')),
    givenName: v.pipe(v.string(), v.description('The given name of the User.')),
    middleName: v.pipe(v.string(), v.description('The middle name(s) of the User.')),
    honorificPrefix: v.pipe(
      v.string(),
      v.description('The honorific prefix(es) of the User, or title in some cultures.'),
    ),
    honorificSuffix: v.pipe(v.string(), v.description('The honorific suffix(es) of the User.')),
  }),
)

export type ScimUserName = v.InferOutput<typeof ScimUserNameSchema>

export const ScimUserEmailSchema = v.object({
  value: v.pipe(v.pipe(v.string(), v.email()), v.description('Email address value.')),
  type: v.optional(v.pipe(v.string(), v.description('Type of email (e.g., "work", "home").'))),
  primary: v.optional(
    v.pipe(v.boolean(), v.description('A Boolean value indicating the primary email address.')),
  ),
})

export type ScimUserEmail = v.InferOutput<typeof ScimUserEmailSchema>

export const ScimUserMetaSchema = v.object({
  resourceType: v.pipe(v.string(), v.description('The name of the resource type of the resource.')),
  created: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The DateTime the Resource was added to the Service Provider.'),
  ),
  lastModified: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The most recent DateTime the details of this Resource were updated.'),
  ),
  location: v.optional(
    v.pipe(v.string(), v.description('The URI of the resource being returned.')),
  ),
})

export type ScimUserMeta = v.InferOutput<typeof ScimUserMetaSchema>

export const ScimUserGroupSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('The identifier of the group.')),
    display: v.pipe(v.string(), v.description('A human-readable name for the group.')),
    type: v.pipe(
      v.string(),
      v.description('A label indicating the attribute\'s function (e.g., "direct" or "indirect").'),
    ),
  }),
)

export type ScimUserGroup = v.InferOutput<typeof ScimUserGroupSchema>

export const ScimUserRoleSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description(
        'The value of a role; a string or label representing a collection of entitlements. No canonical types.',
      ),
    ),
    display: v.pipe(
      v.string(),
      v.description('A human-readable name, primarily used for display purposes.'),
    ),
    type: v.pipe(v.string(), v.description("A label indicating the attribute's function.")),
    primary: v.pipe(
      v.boolean(),
      v.description('A Boolean value indicating the primary or preferred role.'),
    ),
  }),
)

export type ScimUserRole = v.InferOutput<typeof ScimUserRoleSchema>

export const ScimUserEntitlementSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('The value of an entitlement.')),
    display: v.pipe(v.string(), v.description('A human-readable name for the entitlement.')),
    type: v.pipe(v.string(), v.description("A label indicating the attribute's function.")),
    primary: v.pipe(
      v.boolean(),
      v.description('A Boolean value indicating the primary entitlement.'),
    ),
  }),
)

export type ScimUserEntitlement = v.InferOutput<typeof ScimUserEntitlementSchema>

export const ScimUserPhoneNumberSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('Phone number value.')),
    type: v.pipe(
      v.string(),
      v.description('Type of phone number (e.g., "work", "home", "mobile").'),
    ),
    primary: v.pipe(
      v.boolean(),
      v.description('A Boolean value indicating the preferred phone number.'),
    ),
  }),
)

export type ScimUserPhoneNumber = v.InferOutput<typeof ScimUserPhoneNumberSchema>

export const ScimUserImSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('Instant messaging address.')),
    type: v.pipe(
      v.string(),
      v.description(
        'Type of IM address (e.g., "aim", "gtalk", "icq", "xmpp", "msn", "skype", "qq").',
      ),
    ),
    primary: v.pipe(
      v.boolean(),
      v.description('A Boolean value indicating the preferred IM address.'),
    ),
  }),
)

export type ScimUserIm = v.InferOutput<typeof ScimUserImSchema>

export const ScimUserPhotoSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('URL of a photo of the User.')),
    type: v.pipe(v.string(), v.description('Type of photo (e.g., "photo", "thumbnail").')),
    primary: v.pipe(v.boolean(), v.description('A Boolean value indicating the preferred photo.')),
  }),
)

export type ScimUserPhoto = v.InferOutput<typeof ScimUserPhotoSchema>

export const ScimUserAddressSchema = v.partial(
  v.object({
    formatted: v.pipe(
      v.string(),
      v.description('The full mailing address, formatted for display or use with a mailing label.'),
    ),
    streetAddress: v.pipe(v.string(), v.description('The full street address component.')),
    locality: v.pipe(v.string(), v.description('The city or locality component.')),
    region: v.pipe(v.string(), v.description('The state or region component.')),
    postalCode: v.pipe(v.string(), v.description('The zip code or postal code component.')),
    country: v.pipe(v.string(), v.description('The country name component.')),
    type: v.pipe(v.string(), v.description('Type of address (e.g., "work", "home", "other").')),
    primary: v.pipe(
      v.boolean(),
      v.description('A Boolean value indicating the preferred mailing address.'),
    ),
  }),
)

export type ScimUserAddress = v.InferOutput<typeof ScimUserAddressSchema>

export const ScimX509CertificateSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('The value of a X.509 certificate.')) }),
)

export type ScimX509Certificate = v.InferOutput<typeof ScimX509CertificateSchema>

export const ScimUserSchema = v.object({
  schemas: v.pipe(
    v.array(v.string()),
    v.description(
      'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
    ),
    v.metadata({ examples: [['urn:ietf:params:scim:schemas:core:2.0:User']] }),
  ),
  id: v.pipe(
    v.string(),
    v.description('Unique identifier for the SCIM resource. Returned by the server.'),
    v.metadata({ examples: ['samlp|b7a3c2d1-4e5f-6a7b-8c9d-0e1f2a3b4c5d|user@example.com'] }),
  ),
  externalId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A String that is an identifier for the resource as defined by the provisioning client.',
      ),
      v.metadata({ examples: ['ext-user-001'] }),
    ),
  ),
  userName: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
    ),
    v.metadata({ examples: ['user@example.com'] }),
  ),
  name: ScimUserNameSchema,
  displayName: v.optional(
    v.pipe(v.string(), v.description('The name of the User, suitable for display to end-users.')),
  ),
  nickName: v.optional(
    v.pipe(v.string(), v.description('The casual way to address the user in real life.')),
  ),
  profileUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "A fully qualified URL pointing to a page representing the User's online profile.",
      ),
    ),
  ),
  title: v.optional(
    v.pipe(v.string(), v.description('The User\'s title, such as "Vice President".')),
  ),
  userType: v.optional(
    v.pipe(
      v.string(),
      v.description('Identifies the relationship between the organization and the user.'),
    ),
  ),
  preferredLanguage: v.optional(
    v.pipe(
      v.string(),
      v.description('Indicates the User\'s preferred written or spoken language (e.g., "en-US").'),
    ),
  ),
  locale: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
      ),
    ),
  ),
  timezone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
      ),
    ),
  ),
  active: v.pipe(
    v.boolean(),
    v.description("A Boolean value indicating the User's administrative status."),
  ),
  emails: v.pipe(v.array(ScimUserEmailSchema), v.description('Email addresses for the user.')),
  phoneNumbers: v.optional(
    v.pipe(v.array(ScimUserPhoneNumberSchema), v.description('Phone numbers for the User.')),
  ),
  ims: v.optional(
    v.pipe(v.array(ScimUserImSchema), v.description('Instant messaging addresses for the User.')),
  ),
  photos: v.optional(
    v.pipe(v.array(ScimUserPhotoSchema), v.description('URLs of photos of the User.')),
  ),
  addresses: v.optional(
    v.pipe(
      v.array(ScimUserAddressSchema),
      v.description('Physical mailing addresses for the User.'),
    ),
  ),
  groups: v.optional(
    v.pipe(
      v.array(ScimUserGroupSchema),
      v.description(
        'A list of groups to which the user belongs, either through direct membership, through nested groups, or dynamically calculated.',
      ),
    ),
  ),
  entitlements: v.optional(
    v.pipe(
      v.array(ScimUserEntitlementSchema),
      v.description('A list of entitlements for the user that represent a thing the user has.'),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.array(ScimUserRoleSchema),
      v.description(
        'A list of roles for the user that collectively represent who the user is, e.g. "Student", "Faculty". No vocabulary or syntax is specified; role value is a string or label representing a collection of entitlements. RFC 7643.',
      ),
    ),
  ),
  x509Certificates: v.optional(
    v.pipe(
      v.array(ScimX509CertificateSchema),
      v.description('A list of certificates issued to the User.'),
    ),
  ),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
    v.optional(ScimEnterpriseUserSchema),
  meta: ScimUserMetaSchema,
})

export type ScimUser = v.InferOutput<typeof ScimUserSchema>

export const ScimUserPostRequestSchema = v.object({
  schemas: v.pipe(
    v.array(v.string()),
    v.description(
      'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
    ),
    v.metadata({ examples: [['urn:ietf:params:scim:schemas:core:2.0:User']] }),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Server-assigned resource ID echoed back by the IdP. Ignored on write.'),
    ),
  ),
  meta: v.optional(ScimUserMetaSchema),
  userName: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
    ),
    v.metadata({ examples: ['user@example.com'] }),
  ),
  externalId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A String that is an identifier for the resource as defined by the provisioning client.',
      ),
      v.metadata({ examples: ['ext-user-001'] }),
    ),
  ),
  name: v.optional(ScimUserNameSchema),
  displayName: v.optional(
    v.pipe(v.string(), v.description('The name of the User, suitable for display to end-users.')),
  ),
  nickName: v.optional(
    v.pipe(v.string(), v.description('The casual way to address the user in real life.')),
  ),
  profileUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "A fully qualified URL pointing to a page representing the User's online profile.",
      ),
    ),
  ),
  title: v.optional(
    v.pipe(v.string(), v.description('The User\'s title, such as "Vice President".')),
  ),
  userType: v.optional(
    v.pipe(
      v.string(),
      v.description('Identifies the relationship between the organization and the user.'),
    ),
  ),
  preferredLanguage: v.optional(
    v.pipe(
      v.string(),
      v.description('Indicates the User\'s preferred written or spoken language (e.g., "en-US").'),
    ),
  ),
  locale: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
      ),
    ),
  ),
  timezone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
      ),
    ),
  ),
  active: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "A Boolean value indicating the User's administrative status. Defaults to true if not specified.",
      ),
    ),
  ),
  password: v.optional(
    v.pipe(
      v.string(),
      v.description("The User's cleartext password. Write-only; never returned in responses."),
    ),
  ),
  emails: v.pipe(v.array(ScimUserEmailSchema), v.description('Email addresses for the user.')),
  phoneNumbers: v.optional(
    v.pipe(v.array(ScimUserPhoneNumberSchema), v.description('Phone numbers for the User.')),
  ),
  ims: v.optional(
    v.pipe(v.array(ScimUserImSchema), v.description('Instant messaging addresses for the User.')),
  ),
  photos: v.optional(
    v.pipe(v.array(ScimUserPhotoSchema), v.description('URLs of photos of the User.')),
  ),
  addresses: v.optional(
    v.pipe(
      v.array(ScimUserAddressSchema),
      v.description('Physical mailing addresses for the User.'),
    ),
  ),
  groups: v.optional(
    v.pipe(
      v.array(ScimUserGroupSchema),
      v.description(
        'A list of groups to which the user belongs. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
      ),
    ),
  ),
  entitlements: v.optional(
    v.pipe(
      v.array(ScimUserEntitlementSchema),
      v.description('A list of entitlements for the user that represent a thing the user has.'),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.array(ScimUserRoleSchema),
      v.description(
        'A list of roles for the user. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
      ),
    ),
  ),
  x509Certificates: v.optional(
    v.pipe(
      v.array(ScimX509CertificateSchema),
      v.description('A list of certificates issued to the User.'),
    ),
  ),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
    v.optional(ScimEnterpriseUserSchema),
})

export type ScimUserPostRequest = v.InferOutput<typeof ScimUserPostRequestSchema>

export const ScimListResponseSchema = v.object({
  schemas: v.pipe(
    v.array(v.string()),
    v.description('Must be ["urn:ietf:params:scim:api:messages:2.0:ListResponse"].'),
  ),
  totalResults: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of results matching the query.'),
  ),
  startIndex: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('1-based index of the first result in the current set.'),
  ),
  itemsPerPage: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of resources returned in this response.'),
  ),
  Resources: v.pipe(v.array(ScimUserSchema), v.description('Array of SCIM User resources.')),
})

export type ScimListResponse = v.InferOutput<typeof ScimListResponseSchema>

export const ScimPatchOperationSchema = v.object({
  op: v.pipe(
    v.picklist(['add', 'replace', 'remove']),
    v.description('The operation to perform.'),
    v.metadata({ examples: ['replace'] }),
  ),
  path: v.optional(
    v.pipe(v.string(), v.description('Target attribute path (e.g. "active", "userName").')),
  ),
  value: v.optional(v.pipe(v.string(), v.description('New value for the attribute.'))),
})

export type ScimPatchOperation = v.InferOutput<typeof ScimPatchOperationSchema>

export const ScimGroupMetaSchema = v.object({
  resourceType: v.pipe(v.string(), v.description('Always "Group".')),
  created: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('DateTime the Group was created.'),
  ),
  lastModified: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('DateTime the Group was last modified.'),
  ),
  location: v.optional(v.pipe(v.string(), v.description('The URI of this Group resource.'))),
})

export type ScimGroupMeta = v.InferOutput<typeof ScimGroupMetaSchema>

export const ScimPatchOpSchema = v.object({
  schemas: v.pipe(
    v.array(v.string()),
    v.description('Must include "urn:ietf:params:scim:api:messages:2.0:PatchOp".'),
  ),
  Operations: v.pipe(
    v.array(ScimPatchOperationSchema),
    v.description('List of PATCH operations to apply.'),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Server-assigned resource ID echoed back by the IdP. Ignored on write.'),
    ),
  ),
  meta: v.optional(
    v.pipe(
      v.union([ScimUserMetaSchema, ScimGroupMetaSchema]),
      v.description('Server-assigned metadata echoed back by the IdP. Ignored on write.'),
    ),
  ),
})

export type ScimPatchOp = v.InferOutput<typeof ScimPatchOpSchema>

export const ScimUserPutRequestSchema = v.object({
  schemas: v.pipe(
    v.array(v.string()),
    v.description(
      'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
    ),
    v.metadata({ examples: [['urn:ietf:params:scim:schemas:core:2.0:User']] }),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Server-assigned resource ID echoed back by the IdP. Ignored on write.'),
    ),
  ),
  meta: v.optional(ScimUserMetaSchema),
  userName: v.pipe(
    v.string(),
    v.description(
      'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
    ),
    v.metadata({ examples: ['user@example.com'] }),
  ),
  externalId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A String that is an identifier for the resource as defined by the provisioning client.',
      ),
      v.metadata({ examples: ['ext-user-001'] }),
    ),
  ),
  name: v.optional(ScimUserNameSchema),
  displayName: v.optional(
    v.pipe(v.string(), v.description('The name of the User, suitable for display to end-users.')),
  ),
  nickName: v.optional(
    v.pipe(v.string(), v.description('The casual way to address the user in real life.')),
  ),
  profileUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "A fully qualified URL pointing to a page representing the User's online profile.",
      ),
    ),
  ),
  title: v.optional(
    v.pipe(v.string(), v.description('The User\'s title, such as "Vice President".')),
  ),
  userType: v.optional(
    v.pipe(
      v.string(),
      v.description('Identifies the relationship between the organization and the user.'),
    ),
  ),
  preferredLanguage: v.optional(
    v.pipe(
      v.string(),
      v.description('Indicates the User\'s preferred written or spoken language (e.g., "en-US").'),
    ),
  ),
  locale: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
      ),
    ),
  ),
  timezone: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
      ),
    ),
  ),
  active: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "A Boolean value indicating the User's administrative status. Defaults to true if not specified.",
      ),
    ),
  ),
  password: v.optional(
    v.pipe(
      v.string(),
      v.description("The User's cleartext password. Write-only; never returned in responses."),
    ),
  ),
  emails: v.pipe(v.array(ScimUserEmailSchema), v.description('Email addresses for the user.')),
  phoneNumbers: v.optional(
    v.pipe(v.array(ScimUserPhoneNumberSchema), v.description('Phone numbers for the User.')),
  ),
  ims: v.optional(
    v.pipe(v.array(ScimUserImSchema), v.description('Instant messaging addresses for the User.')),
  ),
  photos: v.optional(
    v.pipe(v.array(ScimUserPhotoSchema), v.description('URLs of photos of the User.')),
  ),
  addresses: v.optional(
    v.pipe(
      v.array(ScimUserAddressSchema),
      v.description('Physical mailing addresses for the User.'),
    ),
  ),
  groups: v.optional(
    v.pipe(
      v.array(ScimUserGroupSchema),
      v.description(
        'A list of groups to which the user belongs. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
      ),
    ),
  ),
  entitlements: v.optional(
    v.pipe(
      v.array(ScimUserEntitlementSchema),
      v.description('A list of entitlements for the user that represent a thing the user has.'),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.array(ScimUserRoleSchema),
      v.description(
        'A list of roles for the user. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
      ),
    ),
  ),
  x509Certificates: v.optional(
    v.pipe(
      v.array(ScimX509CertificateSchema),
      v.description('A list of certificates issued to the User.'),
    ),
  ),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
    v.optional(ScimEnterpriseUserSchema),
})

export type ScimUserPutRequest = v.InferOutput<typeof ScimUserPutRequestSchema>

export const ScimGroupMemberSchema = v.object({
  value: v.pipe(v.string(), v.description('The identifier of the member (user ID).')),
  display: v.optional(v.pipe(v.string(), v.description('A human-readable name for the member.'))),
  type: v.optional(
    v.pipe(v.string(), v.description('Indicates the type of resource, typically "User".')),
  ),
})

export type ScimGroupMember = v.InferOutput<typeof ScimGroupMemberSchema>

export const ScimGroupSchema = v.object({
  schemas: v.pipe(
    v.array(v.string()),
    v.description('SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".'),
    v.metadata({ examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier for this Group (corresponds to Role ID).'),
  ),
  externalId: v.optional(
    v.pipe(
      v.string(),
      v.description('Identifier for the resource as defined by the provisioning client.'),
    ),
  ),
  displayName: v.pipe(
    v.string(),
    v.description('Human-readable name for the Group. Maps to Role name.'),
  ),
  members: v.optional(
    v.pipe(v.array(ScimGroupMemberSchema), v.description('Members of the Group.')),
  ),
  meta: ScimGroupMetaSchema,
})

export type ScimGroup = v.InferOutput<typeof ScimGroupSchema>

export const ScimGroupPostRequestSchema = v.object({
  schemas: v.pipe(
    v.array(v.string()),
    v.description('SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".'),
    v.metadata({ examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']] }),
  ),
  externalId: v.optional(
    v.pipe(
      v.string(),
      v.description('Identifier for the resource as defined by the provisioning client.'),
    ),
  ),
  displayName: v.pipe(
    v.string(),
    v.description('Human-readable name for the Group. Maps to Role name.'),
  ),
  members: v.optional(
    v.pipe(v.array(ScimGroupMemberSchema), v.description('Members of the Group.')),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Server-assigned resource ID echoed back by the IdP. Ignored on write.'),
    ),
  ),
  meta: v.optional(ScimGroupMetaSchema),
})

export type ScimGroupPostRequest = v.InferOutput<typeof ScimGroupPostRequestSchema>

export const ScimGroupPutRequestSchema = v.object({
  schemas: v.pipe(
    v.array(v.string()),
    v.description('SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".'),
    v.metadata({ examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']] }),
  ),
  externalId: v.optional(
    v.pipe(
      v.string(),
      v.description('Identifier for the resource as defined by the provisioning client.'),
    ),
  ),
  displayName: v.pipe(
    v.string(),
    v.description('Human-readable name for the Group. Maps to Role name.'),
  ),
  members: v.optional(
    v.pipe(v.array(ScimGroupMemberSchema), v.description('Members of the Group.')),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Server-assigned resource ID echoed back by the IdP. Ignored on write.'),
    ),
  ),
  meta: v.optional(ScimGroupMetaSchema),
})

export type ScimGroupPutRequest = v.InferOutput<typeof ScimGroupPutRequestSchema>

export const ScimGroupListResponseSchema = v.object({
  schemas: v.pipe(
    v.array(v.string()),
    v.description('Must be ["urn:ietf:params:scim:api:messages:2.0:ListResponse"].'),
  ),
  totalResults: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of Groups matching the query.'),
  ),
  startIndex: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('1-based index of the first result in the current set.'),
  ),
  itemsPerPage: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of resources returned in this response.'),
  ),
  Resources: v.pipe(v.array(ScimGroupSchema), v.description('Array of SCIM Group resources.')),
})

export type ScimGroupListResponse = v.InferOutput<typeof ScimGroupListResponseSchema>

export const ScimBooleanFeatureSchema = v.object({
  supported: v.pipe(v.boolean(), v.description('Whether the feature is supported.')),
})

export type ScimBooleanFeature = v.InferOutput<typeof ScimBooleanFeatureSchema>

export const ScimServiceProviderConfigPatchSchema = v.object({
  supported: v.pipe(v.boolean(), v.description('Whether PATCH is supported.')),
})

export type ScimServiceProviderConfigPatch = v.InferOutput<
  typeof ScimServiceProviderConfigPatchSchema
>

export const ScimServiceProviderConfigBulkSchema = v.object({
  supported: v.pipe(v.boolean(), v.description('Whether bulk operations are supported.')),
  maxOperations: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum number of bulk operations per request.'),
  ),
  maxPayloadSize: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum payload size for bulk requests in bytes.'),
  ),
})

export type ScimServiceProviderConfigBulk = v.InferOutput<
  typeof ScimServiceProviderConfigBulkSchema
>

export const ScimServiceProviderConfigFilterSchema = v.object({
  supported: v.pipe(v.boolean(), v.description('Whether filter is supported.')),
  maxResults: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum number of results per filter query.'),
  ),
})

export type ScimServiceProviderConfigFilter = v.InferOutput<
  typeof ScimServiceProviderConfigFilterSchema
>

export const ScimAuthenticationSchemeSchema = v.object({
  type: v.pipe(
    v.string(),
    v.description('The authentication scheme type (e.g., "httpbasic", "oauthbearertoken").'),
  ),
  name: v.pipe(v.string(), v.description('The common authentication scheme name.')),
  description: v.pipe(v.string(), v.description('A description of the authentication scheme.')),
  specUri: v.optional(
    v.pipe(
      v.string(),
      v.description('An HTTP-addressable URL pointing to the scheme specification.'),
    ),
  ),
  primary: v.optional(
    v.pipe(
      v.boolean(),
      v.description('A Boolean value indicating the primary authentication scheme.'),
    ),
  ),
})

export type ScimAuthenticationScheme = v.InferOutput<typeof ScimAuthenticationSchemeSchema>

export const ScimServiceProviderConfigMetaSchema = v.object({
  resourceType: v.pipe(v.string(), v.description('The resource type of this resource.')),
  location: v.pipe(v.string(), v.description('The URI of this resource.')),
})

export type ScimServiceProviderConfigMeta = v.InferOutput<
  typeof ScimServiceProviderConfigMetaSchema
>

export const ScimServiceProviderConfigSchema = v.object({
  schemas: v.pipe(v.array(v.string()), v.description('SCIM schema URIs.')),
  documentationUri: v.optional(
    v.pipe(v.string(), v.description('URI of the service documentation.')),
  ),
  patch: ScimServiceProviderConfigPatchSchema,
  bulk: ScimServiceProviderConfigBulkSchema,
  filter: ScimServiceProviderConfigFilterSchema,
  changePassword: ScimBooleanFeatureSchema,
  sort: ScimBooleanFeatureSchema,
  etag: ScimBooleanFeatureSchema,
  authenticationSchemes: v.pipe(
    v.array(ScimAuthenticationSchemeSchema),
    v.description('Supported authentication schemes.'),
  ),
  meta: ScimServiceProviderConfigMetaSchema,
})

export type ScimServiceProviderConfig = v.InferOutput<typeof ScimServiceProviderConfigSchema>

export const ScimSchemaExtensionSchema = v.object({
  schema: v.pipe(v.string(), v.description('The URI of a schema extension.')),
  required: v.pipe(v.boolean(), v.description('Whether the schema extension is required.')),
})

export type ScimSchemaExtension = v.InferOutput<typeof ScimSchemaExtensionSchema>

export const ScimResourceTypeMetaSchema = v.object({
  resourceType: v.pipe(v.string(), v.description('The resource type.')),
  location: v.pipe(v.string(), v.description('The URI of this resource.')),
})

export type ScimResourceTypeMeta = v.InferOutput<typeof ScimResourceTypeMetaSchema>

export const ScimResourceTypeSchema = v.object({
  schemas: v.pipe(v.array(v.string()), v.description('SCIM schema URIs.')),
  id: v.pipe(v.string(), v.description('The resource type ID.')),
  name: v.pipe(v.string(), v.description('The resource type name.')),
  endpoint: v.pipe(v.string(), v.description('The endpoint path for this resource type.')),
  description: v.pipe(v.string(), v.description('A description of the resource type.')),
  schema: v.pipe(v.string(), v.description('The primary schema URI for this resource type.')),
  schemaExtensions: v.pipe(
    v.array(ScimSchemaExtensionSchema),
    v.description('Optional schema extensions for this resource type.'),
  ),
  meta: ScimResourceTypeMetaSchema,
})

export type ScimResourceType = v.InferOutput<typeof ScimResourceTypeSchema>

export const ScimResourceTypeListResponseSchema = v.object({
  schemas: v.pipe(v.array(v.string()), v.description('SCIM schema URIs.')),
  totalResults: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of resource types.'),
  ),
  itemsPerPage: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of resources per page.'),
  ),
  startIndex: v.pipe(v.pipe(v.number(), v.integer()), v.description('1-based start index.')),
  Resources: v.pipe(
    v.array(ScimResourceTypeSchema),
    v.description('Array of resource type definitions.'),
  ),
})

export type ScimResourceTypeListResponse = v.InferOutput<typeof ScimResourceTypeListResponseSchema>

export const ScimSchemaMetaSchema = v.object({
  resourceType: v.pipe(v.string(), v.description('The resource type.')),
  location: v.pipe(v.string(), v.description('The URI of this schema.')),
})

export type ScimSchemaMeta = v.InferOutput<typeof ScimSchemaMetaSchema>

type ScimSchemaAttributeType = {
  name: string
  type: string
  subAttributes?: ScimSchemaAttributeType[] | undefined
  multiValued: boolean
  description: string
  required: boolean
  caseExact?: boolean | undefined
  mutability: string
  returned: string
  uniqueness?: string | undefined
  referenceTypes?: string[] | undefined
  canonicalValues?: string[] | undefined
}

export const ScimSchemaAttributeSchema: v.GenericSchema<ScimSchemaAttributeType> = v.object({
  name: v.pipe(v.string(), v.description('The attribute name.')),
  type: v.pipe(
    v.string(),
    v.description('The attribute type (e.g., "string", "boolean", "complex").'),
  ),
  subAttributes: v.optional(
    v.pipe(
      v.array(v.lazy(() => ScimSchemaAttributeSchema)),
      v.description('Sub-attributes for complex attributes.'),
    ),
  ),
  multiValued: v.pipe(
    v.boolean(),
    v.description('Whether the attribute can have multiple values.'),
  ),
  description: v.pipe(v.string(), v.description('A human-readable description of the attribute.')),
  required: v.pipe(v.boolean(), v.description('Whether the attribute is required.')),
  caseExact: v.optional(
    v.pipe(v.boolean(), v.description('Whether the string attribute is case sensitive.')),
  ),
  mutability: v.pipe(
    v.string(),
    v.description('The circumstances under which the value of the attribute can be (re)defined.'),
  ),
  returned: v.pipe(
    v.string(),
    v.description('The circumstances under which an attribute and associated values are returned.'),
  ),
  uniqueness: v.optional(
    v.pipe(
      v.string(),
      v.description('How the service provider enforces uniqueness of attribute values.'),
    ),
  ),
  referenceTypes: v.optional(
    v.pipe(v.array(v.string()), v.description('A multi-valued array of JSON strings.')),
  ),
  canonicalValues: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('A collection of suggested canonical values that MAY be used.'),
    ),
  ),
})

export type ScimSchemaAttribute = v.InferOutput<typeof ScimSchemaAttributeSchema>

export const ScimSchemaSchema = v.object({
  schemas: v.pipe(v.array(v.string()), v.description('SCIM schema URIs.')),
  id: v.pipe(v.string(), v.description('The unique URI of the schema.')),
  name: v.pipe(v.string(), v.description('The schema name.')),
  description: v.pipe(v.string(), v.description('A description of the schema.')),
  attributes: v.pipe(
    v.array(ScimSchemaAttributeSchema),
    v.description('Service provider attributes comprising the schema.'),
  ),
  meta: ScimSchemaMetaSchema,
})

export type ScimSchema = v.InferOutput<typeof ScimSchemaSchema>

export const ScimSchemaListResponseSchema = v.object({
  schemas: v.pipe(v.array(v.string()), v.description('SCIM schema URIs.')),
  totalResults: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of schemas.')),
  itemsPerPage: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of schemas per page.'),
  ),
  startIndex: v.pipe(v.pipe(v.number(), v.integer()), v.description('1-based start index.')),
  Resources: v.pipe(v.array(ScimSchemaSchema), v.description('Array of schema definitions.')),
})

export type ScimSchemaListResponse = v.InferOutput<typeof ScimSchemaListResponseSchema>

export const ApiKeySchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique API key ID.'),
    ),
    name: v.pipe(v.string(), v.description('Name of the key')),
    state: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description("State of the key: 'enabled', 'disabled'."),
    ),
    roles: v.pipe(
      v.array(v.picklist(['admin', 'developer', 'query_endpoints'])),
      v.description(
        'DEPRECATED. Use `assignedRoles` instead. List of roles assigned to the key. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.',
      ),
      v.metadata({ deprecated: true }),
    ),
    assignedRoles: v.pipe(
      v.array(AssignedRoleSchema),
      v.description('Custom roles and System roles assigned to this API key'),
    ),
    keySuffix: v.pipe(v.string(), v.description('Last 4 letters of the key.')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp the key was created. ISO-8601.'),
    ),
    expireAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
      ),
    ),
    usedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Timestamp the key was used last time, with one-minute precision. If not present the key was never used. ISO-8601.',
      ),
    ),
    ipAccessList: v.pipe(
      v.array(IpAccessListEntrySchema),
      v.description('List of IP addresses allowed to access the API using this key'),
    ),
  }),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const ApiKeyHashDataSchema = v.partial(
  v.object({
    keyIdHash: v.pipe(v.string(), v.description('Hash of the key ID. ')),
    keyIdSuffix: v.pipe(
      v.string(),
      v.description(
        'Last 4 digits of the key ID. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
      ),
    ),
    keySecretHash: v.pipe(
      v.string(),
      v.description(
        'Hash of the key secret. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
      ),
    ),
  }),
)

export type ApiKeyHashData = v.InferOutput<typeof ApiKeyHashDataSchema>

export const ByocCustomerAuthorizedAccessSchema = v.object({
  mode: v.pipe(
    v.string(),
    v.description(
      'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. When the setting has never been configured this is `always`, the data plane default',
    ),
    v.metadata({ examples: ['window'] }),
  ),
  startTimestamp: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Start of the access window. ISO-8601. Present only when `mode` is `window`'),
    ),
  ),
  durationSeconds: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Length of the access window in seconds, counted from `startTimestamp`. Present only when `mode` is `window`',
      ),
      v.metadata({ examples: [14400] }),
    ),
  ),
  allowed: v.pipe(
    v.boolean(),
    v.description(
      'Whether the data plane currently allows ClickHouse personnel access, evaluated at the time of the request',
    ),
  ),
  windowEndTimestamp: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'End of the current access window. ISO-8601. Present only while access is allowed until a deadline',
      ),
    ),
  ),
})

export type ByocCustomerAuthorizedAccess = v.InferOutput<typeof ByocCustomerAuthorizedAccessSchema>

export const ByocCustomerAuthorizedAccessPatchRequestSchema = v.object({
  mode: v.pipe(
    v.string(),
    v.description(
      'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. `always` allows access, `never` denies it, and `window` allows it during a single time window described by `startTimestamp` and `durationSeconds`',
    ),
    v.metadata({ examples: ['window'] }),
  ),
  startTimestamp: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Start of the access window. ISO-8601. Required when `mode` is `window`, not allowed otherwise',
      ),
    ),
  ),
  durationSeconds: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Length of the access window in seconds, from 1 to 172800 (48 hours). Required when `mode` is `window`, not allowed otherwise',
      ),
      v.metadata({ examples: [14400] }),
    ),
  ),
})

export type ByocCustomerAuthorizedAccessPatchRequest = v.InferOutput<
  typeof ByocCustomerAuthorizedAccessPatchRequestSchema
>

export const WhoamiOrganizationSchema = v.object({
  organizationId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of the organization the user belongs to.'),
  ),
  organizationName: v.pipe(v.string(), v.description('Name of the organization.')),
})

export type WhoamiOrganization = v.InferOutput<typeof WhoamiOrganizationSchema>

export const WhoamiUserSchema = v.object({
  actorType: v.pipe(
    v.literal('user'),
    v.description('Discriminator identifying the caller as a user (JWT or clickhousectl token).'),
  ),
  userId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique ID of the user.'),
  ),
  email: v.pipe(v.pipe(v.string(), v.email()), v.description('Email address of the user.')),
  name: v.pipe(v.string(), v.description('Full name of the user.')),
  organizations: v.pipe(
    v.array(WhoamiOrganizationSchema),
    v.description('Organizations the user belongs to.'),
  ),
})

export type WhoamiUser = v.InferOutput<typeof WhoamiUserSchema>

export const WhoamiApiKeySchema = v.object({
  actorType: v.pipe(
    v.literal('apiKey'),
    v.description('Discriminator identifying the caller as an organization API key.'),
  ),
  keyId: v.pipe(v.string(), v.description('Unique ID of the API key.')),
  name: v.pipe(v.string(), v.description('Name of the API key.')),
  organizationId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of the organization that owns the API key.'),
  ),
})

export type WhoamiApiKey = v.InferOutput<typeof WhoamiApiKeySchema>

export const WhoamiSchema = v.union([WhoamiUserSchema, WhoamiApiKeySchema])

export type Whoami = v.InferOutput<typeof WhoamiSchema>

export const NotificationSettingSchema = v.object({
  type: v.pipe(
    v.string(),
    v.description(
      'Notification type the setting applies to, named as in [List notification types](#tag/Notifications/operation/notificationTypesGetList). New types are added over time, so treat this as an open set.',
    ),
    v.metadata({ examples: ['service_backup_failed'] }),
  ),
  resourceType: v.pipe(
    v.string(),
    v.description(
      'Kind of resource `resourceId` identifies. Current values: service, organization, clickpipe, postgres. New values may be added over time. [List notification types](#tag/Notifications/operation/notificationTypesGetList) reports the same value for every notification of a given type.',
    ),
    v.metadata({ examples: ['service'] }),
  ),
  resourceId: v.pipe(
    v.string(),
    v.description(
      'ID of the resource the setting applies to, of the kind `resourceType` gives. Settings that apply to the organization itself, such as billing notifications, carry the organization ID.',
    ),
  ),
  channelType: v.pipe(
    v.string(),
    v.description("Delivery channel the setting applies to. One of 'ui', 'email'."),
    v.metadata({ examples: ['email'] }),
  ),
  effect: v.pipe(
    v.string(),
    v.description(
      "Whether the member receives this notification on this channel for this resource. One of 'enabled', 'disabled'.",
    ),
    v.metadata({ examples: ['disabled'] }),
  ),
})

export type NotificationSetting = v.InferOutput<typeof NotificationSettingSchema>

export const NotificationSettingRuleSchema = v.object({
  effect: v.pipe(
    v.string(),
    v.description(
      "What the rule does to the settings it names. One of 'enabled', 'disabled', 'inherit'. 'inherit' removes the setting, so the notification follows the platform default for the member's role again, whoever set it.",
    ),
    v.metadata({ examples: ['enabled'] }),
  ),
  notifications: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1)),
    v.description(
      'Notification types the rule applies to, named as in [List notification types](#tag/Notifications/operation/notificationTypesGetList).',
    ),
    v.metadata({ examples: [['service_backup_failed']] }),
  ),
  resources: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1)),
    v.description(
      'IDs of the resources the rule applies to, of the kind each notification type reports as its `resourceType`. Name every ID: there are no wildcards, and a rule covers no resource created afterwards. Notification types that apply to the organization itself, such as billing, take the organization ID.',
    ),
  ),
  channels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "Delivery channels the rule applies to. One of 'ui', 'email'. Omit to apply the rule to every channel.",
      ),
      v.metadata({ examples: [['ui', 'email']] }),
    ),
  ),
})

export type NotificationSettingRule = v.InferOutput<typeof NotificationSettingRuleSchema>

export const MemberNotificationSettingsPatchResponseSchema = v.object({
  settings: v.pipe(
    v.array(NotificationSettingSchema),
    v.description(
      "The member's settings for what the request addressed, after the change. A setting the request set to 'inherit' is absent, because it no longer exists.",
    ),
  ),
})

export type MemberNotificationSettingsPatchResponse = v.InferOutput<
  typeof MemberNotificationSettingsPatchResponseSchema
>

export const NotificationTypeSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Stable identifier of the notification type. Never renamed or reused.'),
    v.metadata({ examples: ['service_backup_failed'] }),
  ),
  title: v.pipe(
    v.string(),
    v.description('Human-readable name of the notification type.'),
    v.metadata({ examples: ['Backup failed'] }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Longer explanation of what the notification reports. Omitted for types that have none.',
      ),
    ),
  ),
  category: v.pipe(
    v.string(),
    v.description(
      'Broad grouping the notification type belongs to. Current values: billing, service, clickpipe, postgres. New values may be added over time.',
    ),
    v.metadata({ examples: ['service'] }),
  ),
  severity: v.pipe(
    v.picklist(['info', 'warning', 'critical']),
    v.description('Relative importance of notifications of this type.'),
    v.metadata({ examples: ['warning'] }),
  ),
  resourceType: v.pipe(
    v.string(),
    v.description(
      'Kind of resource a notification of this type is about. Current values: service, organization, clickpipe, postgres. New values may be added over time.',
    ),
    v.metadata({ examples: ['service'] }),
  ),
  isConfigurable: v.pipe(
    v.boolean(),
    v.description(
      'Whether the per-role delivery default can be changed. When false the role default is frozen; this does not mean the notification is always delivered.',
    ),
  ),
  isAvailable: v.pipe(
    v.boolean(),
    v.description(
      'False when the caller lacks the permission this type requires. The type is still returned, just flagged.',
    ),
  ),
})

export type NotificationType = v.InferOutput<typeof NotificationTypeSchema>

export const PublicPreviewSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Stable identifier of the preview feature.'),
    v.metadata({ examples: ['preview-id'] }),
  ),
  name: v.pipe(v.string(), v.description('Name of the preview feature.')),
  description: v.pipe(v.string(), v.description('What the preview feature does.')),
  docsUrl: v.pipe(
    v.string(),
    v.description('Link to the documentation of the preview feature.'),
    v.metadata({ examples: ['https://clickhouse.com/docs'] }),
  ),
  enabled: v.pipe(
    v.boolean(),
    v.description('Whether the preview feature is on for the organization.'),
  ),
  canToggle: v.pipe(
    v.boolean(),
    v.description('Whether the caller may switch the preview feature on or off.'),
  ),
})

export type PublicPreview = v.InferOutput<typeof PublicPreviewSchema>

export const OrganizationQuotaSchema = v.object({
  quotaCode: v.pipe(
    v.picklist([
      'services-per-organization',
      'postgres-services-per-organization',
      'replicas-per-warehouse',
      'api-keys-per-organization',
    ]),
    v.description('Stable identifier of the quota. Use it to request a single quota by code.'),
    v.metadata({ examples: ['services-per-organization'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Human-readable name of the quota.'),
    v.metadata({ examples: ['Services per organization'] }),
  ),
  description: v.pipe(
    v.string(),
    v.description('Explanation of the resource the quota limits and how the limit is applied.'),
  ),
  scope: v.pipe(
    v.picklist(['organization', 'warehouse']),
    v.description(
      'Granularity at which the limit is applied. For example, `replicas-per-warehouse` is an organization-wide setting that limits each warehouse individually.',
    ),
    v.metadata({ examples: ['organization'] }),
  ),
  value: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description(
      'Limit currently applied to the organization, including any adjustments made for the organization. The value can change when the billing status of the organization changes.',
    ),
    v.metadata({ examples: [20] }),
  ),
  usage: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'Current consumption of the quota. Omitted for quotas that do not report usage. Usage can exceed `value` when a limit was lowered after resources were created; existing resources are not affected.',
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
  adjustable: v.pipe(
    v.boolean(),
    v.description(
      'Whether the limit can be raised for the organization by contacting ClickHouse support.',
    ),
  ),
})

export type OrganizationQuota = v.InferOutput<typeof OrganizationQuotaSchema>

export const ServiceProfileSchema = v.partial(
  v.object({
    profile: v.pipe(
      v.string(),
      v.description(
        "Profile name to pass as `profile` when creating a service (e.g. 'v1-standard-byoc-4').",
      ),
    ),
    cpuCores: v.pipe(
      v.number(),
      v.description(
        "Number of vCPUs per replica. For v2-default, ignore this value: a Gen 2 service's size is set by the minReplicaMemoryGb and maxReplicaMemoryGb you send when creating or scaling it, not by the profile.",
      ),
    ),
    memoryGi: v.pipe(
      v.number(),
      v.description(
        "Memory per replica in GiB. A BYOC service pinned to this profile must send minReplicaMemoryGb and maxReplicaMemoryGb equal to this value. A BYOC service that scales vertically (no profile, minReplicaMemoryGb lower than maxReplicaMemoryGb) takes both bounds from the memoryGi values in this list. For v2-default, ignore this value: a Gen 2 service's size is set by the minReplicaMemoryGb and maxReplicaMemoryGb you send when creating or scaling it, not by the profile.",
      ),
    ),
  }),
)

export type ServiceProfile = v.InferOutput<typeof ServiceProfileSchema>

export const ActiveBalanceSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique ID of the prepaid balance.'),
    ),
    remainingPrepaidCredits: v.pipe(
      v.number(),
      v.description('Remaining credits available on this balance, in ClickHouse Credits (CHCs).'),
    ),
    totalAmount: v.pipe(
      v.number(),
      v.description('Total credits granted on this balance, in ClickHouse Credits (CHCs).'),
    ),
    amountSpent: v.pipe(
      v.number(),
      v.description('Credits spent from this balance, in ClickHouse Credits (CHCs).'),
    ),
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the balance became active. ISO-8601, based on the UTC timezone.'),
    ),
    expirationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the balance expires. ISO-8601, based on the UTC timezone.'),
    ),
  }),
)

export type ActiveBalance = v.InferOutput<typeof ActiveBalanceSchema>

export const ActiveBalancesSchema = v.partial(
  v.object({
    totalRemainingPrepaidCredits: v.pipe(
      v.number(),
      v.description(
        'Total remaining credits across all active prepaid balances, in ClickHouse Credits (CHCs).',
      ),
    ),
    prepaidBalances: v.pipe(
      v.array(ActiveBalanceSchema),
      v.description('List of active prepaid balances for the organization.'),
    ),
  }),
)

export type ActiveBalances = v.InferOutput<typeof ActiveBalancesSchema>

export const CreditBalanceSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique ID of the balance.'),
    ),
    type: v.pipe(v.picklist(['prepaid', 'trial']), v.description('Type of the balance.')),
    remainingCredits: v.pipe(
      v.number(),
      v.description('Remaining credits available on this balance, in ClickHouse Credits (CHCs).'),
    ),
    totalAmount: v.pipe(
      v.number(),
      v.description('Total credits granted on this balance, in ClickHouse Credits (CHCs).'),
    ),
    amountSpent: v.pipe(
      v.number(),
      v.description('Credits spent from this balance, in ClickHouse Credits (CHCs).'),
    ),
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the balance became active. ISO-8601, based on the UTC timezone.'),
    ),
    expirationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the balance expires. ISO-8601, based on the UTC timezone.'),
    ),
  }),
)

export type CreditBalance = v.InferOutput<typeof CreditBalanceSchema>

export const CreditBalancesSchema = v.partial(
  v.object({
    totalRemainingCredits: v.pipe(
      v.number(),
      v.description(
        'Total remaining credits across all active balances, in ClickHouse Credits (CHCs).',
      ),
    ),
    balances: v.pipe(
      v.array(CreditBalanceSchema),
      v.description(
        'List of active balances for the organization. Empty when the organization has none.',
      ),
    ),
  }),
)

export type CreditBalances = v.InferOutput<typeof CreditBalancesSchema>

export const InferenceUsageCostMetricSchema = v.partial(
  v.object({
    metric: v.pipe(
      v.string(),
      v.description(
        'Name of the metric: `input`, `output`, `cache_read`, `cache_write_5m`, `cache_write_30m` or `cache_write_1h`. New values can appear.',
      ),
      v.metadata({ examples: ['cache_write_5m'] }),
    ),
    tokensMillions: v.pipe(
      v.number(),
      v.description('Number of tokens used, in millions. For example, 1.5 means 1,500,000 tokens.'),
    ),
    pricePerMillionTokensCHC: v.pipe(
      v.number(),
      v.description(
        'Average price per million tokens in ClickHouse Credits (CHCs): `totalCHC` divided by `tokensMillions`. It is an average because one model can have more than one price. Zero when no tokens were used.',
      ),
    ),
    totalCHC: v.pipe(
      v.number(),
      v.description('Cost of the tokens used in ClickHouse Credits (CHCs).'),
    ),
  }),
)

export type InferenceUsageCostMetric = v.InferOutput<typeof InferenceUsageCostMetricSchema>

export const InferenceUsageCostRecordSchema = v.partial(
  v.object({
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date of the usage. ISO-8601 date, based on the UTC timezone.'),
      v.metadata({ examples: ['2026-10-01'] }),
    ),
    provider: v.pipe(
      v.string(),
      v.description('Provider of the model.'),
      v.metadata({ examples: ['anthropic'] }),
    ),
    model: v.pipe(
      v.string(),
      v.description('ID of the model. This is the raw model ID; `modelName` has the display name.'),
      v.metadata({ examples: ['claude-opus-4-8'] }),
    ),
    modelName: v.pipe(
      v.string(),
      v.description(
        'Display name of the model, as the usage page and the usage statement CSV show it.',
      ),
      v.metadata({ examples: ['Claude Opus 4.8'] }),
    ),
    metrics: v.pipe(
      v.array(InferenceUsageCostMetricSchema),
      v.description(
        'Usage and cost for each metric that has usage. The costs add up to `totalCHC`.',
      ),
    ),
    totalCHC: v.pipe(
      v.number(),
      v.description(
        'Total cost of usage in ClickHouse Credits (CHCs) for this model on this date.',
      ),
    ),
    locked: v.pipe(
      v.boolean(),
      v.description(
        'When true, the record is immutable. Unlocked records are subject to change until locked.',
      ),
    ),
  }),
)

export type InferenceUsageCostRecord = v.InferOutput<typeof InferenceUsageCostRecordSchema>

export const InferenceUsageCostSchema = v.partial(
  v.object({
    grandTotalCHC: v.pipe(
      v.number(),
      v.description('Grand total cost of AI inference usage in ClickHouse Credits (CHCs).'),
    ),
    costs: v.pipe(
      v.array(InferenceUsageCostRecordSchema),
      v.description(
        'List of AI inference usage cost records, one per day, provider and model. Empty when the organization has no usage.',
      ),
    ),
  }),
)

export type InferenceUsageCost = v.InferOutput<typeof InferenceUsageCostSchema>

export const ServiceClickhouseSettingValueSchema = v.pipe(
  v.union([v.string(), v.pipe(v.number(), v.integer())]),
  v.description(
    'Setting value in its native JSON type. Use the settings schema endpoint for per-setting constraints.',
  ),
  v.metadata({ examples: ['26.2'] }),
)

export type ServiceClickhouseSettingValue = v.InferOutput<
  typeof ServiceClickhouseSettingValueSchema
>

export const ServiceClickhouseSettingsMapSchema = v.pipe(
  v.record(v.string(), ServiceClickhouseSettingValueSchema),
  v.description(
    'Nonempty object mapping configurable setting names to their values. Use DELETE to reset a setting.',
  ),
  v.metadata({ examples: [{ compatibility: '26.2', max_query_size: 262144 }] }),
)

export type ServiceClickhouseSettingsMap = v.InferOutput<typeof ServiceClickhouseSettingsMapSchema>

export const ServiceClickhouseSettingSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the setting.'),
      v.metadata({ examples: ['compatibility'] }),
    ),
    value: ServiceClickhouseSettingValueSchema,
  }),
)

export type ServiceClickhouseSetting = v.InferOutput<typeof ServiceClickhouseSettingSchema>

export const ServiceClickhouseSettingsListSchema = v.partial(
  v.object({
    settings: v.pipe(
      v.array(ServiceClickhouseSettingSchema),
      v.description('List of ClickHouse settings with their current values.'),
    ),
  }),
)

export type ServiceClickhouseSettingsList = v.InferOutput<
  typeof ServiceClickhouseSettingsListSchema
>

export const ServiceClickhouseSettingWarningSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the setting the warning applies to.'),
      v.metadata({ examples: ['compatibility'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Warning message.'),
      v.metadata({
        examples: [
          'Changing the compatibility version without comprehensive testing can cause query failures or instability.',
        ],
      }),
    ),
  }),
)

export type ServiceClickhouseSettingWarning = v.InferOutput<
  typeof ServiceClickhouseSettingWarningSchema
>

export const ServiceClickhouseSettingsPatchResponseSchema = v.partial(
  v.object({
    settings: ServiceClickhouseSettingsMapSchema,
    warnings: v.pipe(
      v.array(ServiceClickhouseSettingWarningSchema),
      v.description('Warnings for settings that may have disruptive effects.'),
    ),
  }),
)

export type ServiceClickhouseSettingsPatchResponse = v.InferOutput<
  typeof ServiceClickhouseSettingsPatchResponseSchema
>

export const ServiceClickhouseSettingDeleteResponseSchema = v.partial(
  v.object({
    warnings: v.pipe(
      v.array(ServiceClickhouseSettingWarningSchema),
      v.description(
        'Warnings about how the reset takes effect, such as a ClickHouse server rollout restart. Omitted when the setting was not configured.',
      ),
    ),
  }),
)

export type ServiceClickhouseSettingDeleteResponse = v.InferOutput<
  typeof ServiceClickhouseSettingDeleteResponseSchema
>

export const ServiceClickhouseSettingSchemaEntrySchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the setting.'),
      v.metadata({ examples: ['compatibility'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Data type of the setting value.'),
      v.metadata({ examples: ['string'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Description of the setting.'),
      v.metadata({ examples: ['ClickHouse version compatibility setting.'] }),
    ),
    enum: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of allowed values, if the setting is an enum.'),
      v.metadata({ examples: [[0, 1]] }),
    ),
    warning: v.pipe(
      v.string(),
      v.description(
        'Warning message about potential disruptive effects of changing or resetting this setting.',
      ),
      v.metadata({
        examples: ['Changing this setting without comprehensive testing can cause instability.'],
      }),
    ),
    deprecationNotice: v.pipe(
      v.string(),
      v.description('Deprecation notice, if applicable.'),
      v.metadata({
        examples: ['This setting may become obsolete with Cloud v2 stateless workers.'],
      }),
    ),
    example: v.pipe(
      v.string(),
      v.description('Example value for the setting.'),
      v.metadata({ examples: ['24.8'] }),
    ),
  }),
)

export type ServiceClickhouseSettingSchemaEntry = v.InferOutput<
  typeof ServiceClickhouseSettingSchemaEntrySchema
>

export const ServiceClickhouseSettingsSchemaSchema = v.partial(
  v.object({
    settings: v.pipe(
      v.array(ServiceClickhouseSettingSchemaEntrySchema),
      v.description(
        'List of all configurable ClickHouse settings with their types, descriptions, and constraints.',
      ),
    ),
  }),
)

export type ServiceClickhouseSettingsSchema = v.InferOutput<
  typeof ServiceClickhouseSettingsSchemaSchema
>

export const PostgresIpAccessListEntrySchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Rule ID returned by the service. Include it when editing an existing rule; omit it when creating a rule.',
      ),
    ),
  ),
  source: v.pipe(
    v.string(),
    v.description('IPv4 address or CIDR allowed to connect. Returned as a canonical CIDR.'),
    v.metadata({ examples: ['203.0.113.0/24'] }),
  ),
  portRange: v.pipe(
    v.string(),
    v.description(
      'Port or inclusive range, from 1 to 65535. Use "5432" for Postgres, "6432" for PgBouncer, or a range such as "5432..6432".',
    ),
    v.metadata({ examples: ['5432'] }),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('Optional description of the access list entry.')),
  ),
})

export type PostgresIpAccessListEntry = v.InferOutput<typeof PostgresIpAccessListEntrySchema>

export const PostgresIpAccessListRuleReferenceSchema = v.object({
  id: v.pipe(v.string(), v.description('Rule ID returned by the service.')),
})

export type PostgresIpAccessListRuleReference = v.InferOutput<
  typeof PostgresIpAccessListRuleReferenceSchema
>

export const PostgresIpAccessListPatchSchema = v.partial(
  v.object({
    add: v.pipe(
      v.array(PostgresIpAccessListEntrySchema),
      v.description(
        'Rules to create or edit after removals. Omit id to create a TCP rule, or include the returned id to edit an existing rule. Updates can partially succeed; read the current list before retrying.',
      ),
    ),
    remove: v.pipe(
      v.array(PostgresIpAccessListRuleReferenceSchema),
      v.description('Rules to remove by their returned IDs before creating or editing rules.'),
    ),
  }),
)

export type PostgresIpAccessListPatch = v.InferOutput<typeof PostgresIpAccessListPatchSchema>

export const PgConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        max_connections: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))]),
          v.description(
            'Sets the maximum number of concurrent connections to the database server.',
          ),
          v.metadata({
            examples: [500],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_connections/' },
          }),
        ),
        default_transaction_isolation: v.pipe(
          v.picklist(['read committed', 'repeatable read', 'serializable']),
          v.description('Sets the default transaction isolation level for new transactions.'),
          v.metadata({
            examples: ['read committed'],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/default_transaction_isolation/',
            },
          }),
        ),
        ssl_min_protocol_version: v.pipe(
          v.picklist(['TLSv1', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
          v.description(
            'Sets the minimum SSL/TLS protocol version allowed for client connections.',
          ),
          v.metadata({
            examples: ['TLSv1.3'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/ssl_min_protocol_version/' },
          }),
        ),
        default_toast_compression: v.pipe(
          v.picklist(['pglz', 'lz4']),
          v.description(
            'Sets the default compression method for compressible values stored out of line (TOAST).',
          ),
          v.metadata({
            examples: ['lz4'],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/default_toast_compression/',
            },
          }),
        ),
        maintenance_work_mem: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(64))]),
          v.description('Sets the maximum memory to be used for maintenance operations.'),
          v.metadata({
            examples: ['64MB'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/maintenance_work_mem/' },
          }),
        ),
        work_mem: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(64))]),
          v.description(
            'Sets the amount of memory Postgres will use for internal operations like sorting and hashing as part of executing a query.',
          ),
          v.metadata({
            examples: ['4MB'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/work_mem/' },
          }),
        ),
        effective_cache_size: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(8))]),
          v.description("Sets the planner's assumption about the total size of data caches."),
          v.metadata({
            examples: ['4GB'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/effective_cache_size/' },
          }),
        ),
        random_page_cost: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.minValue(0))]),
          v.description(
            "Sets the planner's estimate of the cost of a non-sequentially-fetched disk page. Lower values (1.1-1.5) are better for SSDs.",
          ),
          v.metadata({
            examples: [1.1],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/random_page_cost/' },
          }),
        ),
        effective_io_concurrency: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Number of concurrent disk I/O operations the planner expects. Higher values (100-200) benefit SSDs.',
          ),
          v.metadata({
            examples: [200],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/effective_io_concurrency/' },
          }),
        ),
        max_worker_processes: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Maximum number of background processes the system can support. Includes parallel query workers, logical replication, and more.',
          ),
          v.metadata({
            examples: [8],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_worker_processes/' },
          }),
        ),
        max_parallel_workers: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Maximum number of workers that can be used for parallel operations. Cannot exceed max_worker_processes.',
          ),
          v.metadata({
            examples: [4],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_parallel_workers/' },
          }),
        ),
        max_parallel_workers_per_gather: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Maximum number of parallel workers per executor node for parallel queries. Use 0 to disable parallel queries.',
          ),
          v.metadata({
            examples: [2],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/max_parallel_workers_per_gather/',
            },
          }),
        ),
        max_parallel_maintenance_workers: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Maximum number of parallel workers for maintenance operations like CREATE INDEX and VACUUM.',
          ),
          v.metadata({
            examples: [2],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/max_parallel_maintenance_workers/',
            },
          }),
        ),
        shared_memory_percent: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(25), v.maxValue(75))]),
          v.description(
            'Percent of VM memory reserved for the shared_memory, from 25% to 75%. shared_buffers sized to fit in it. Limited to 50% on VMs with memory less or equal 16GB',
          ),
          v.metadata({
            examples: [25],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/shared_buffers/' },
          }),
        ),
        temp_buffers: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(800))]),
          v.description('Sets the maximum memory each session uses for temporary table buffers.'),
          v.metadata({
            examples: ['8MB'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/temp_buffers/' },
          }),
        ),
        hash_mem_multiplier: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))]),
          v.description('Multiple of work_mem that hash-based operations may use.'),
          v.metadata({
            examples: [2],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/hash_mem_multiplier/' },
          }),
        ),
        enable_parallel_hash: v.pipe(
          v.picklist(['on', 'off']),
          v.description("Enables the planner's use of parallel hash plans."),
          v.metadata({
            examples: ['on'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/enable_parallel_hash/' },
          }),
        ),
        maintenance_io_concurrency: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))]),
          v.description(
            'Number of concurrent disk I/O operations used for maintenance work such as vacuum.',
          ),
          v.metadata({
            examples: [10],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/maintenance_io_concurrency/',
            },
          }),
        ),
        io_method: v.pipe(
          v.picklist(['sync', 'worker', 'io_uring']),
          v.description(
            'Selects the method used to perform asynchronous I/O. Postgres 18 and later.',
          ),
          v.metadata({
            examples: ['worker'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_method/' },
          }),
        ),
        io_workers: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32))]),
          v.description(
            'Number of I/O worker processes used when io_method is worker. Postgres 18 only.',
          ),
          v.metadata({
            examples: [3],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_workers/' },
          }),
        ),
        io_min_workers: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32))]),
          v.description(
            'Minimum number of I/O worker processes kept running when io_method is worker. Postgres 19 and later.',
          ),
          v.metadata({
            examples: [2],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_min_workers/' },
          }),
        ),
        io_max_workers: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32))]),
          v.description(
            'Maximum number of I/O worker processes started when io_method is worker. Postgres 19 and later.',
          ),
          v.metadata({
            examples: [8],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_max_workers/' },
          }),
        ),
        bgwriter_delay: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(10000))]),
          v.description('Sleep time between background writer activity rounds.'),
          v.metadata({
            examples: ['200ms'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_delay/' },
          }),
        ),
        bgwriter_flush_after: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2048))]),
          v.description(
            'Amount of data written by the background writer after which the OS is asked to flush it to disk.',
          ),
          v.metadata({
            examples: ['512kB'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_flush_after/' },
          }),
        ),
        bgwriter_lru_maxpages: v.pipe(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1073741823)),
          ]),
          v.description('Maximum number of buffers the background writer writes per round.'),
          v.metadata({
            examples: [100],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_lru_maxpages/' },
          }),
        ),
        bgwriter_lru_multiplier: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10))]),
          v.description(
            'Multiple of the average recent buffer demand that the background writer cleans per round.',
          ),
          v.metadata({
            examples: [2],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_lru_multiplier/' },
          }),
        ),
        statement_timeout: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Abort any statement that runs longer than the specified time. Use 0 to disable.',
          ),
          v.metadata({
            examples: ['60s'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/statement_timeout/' },
          }),
        ),
        lock_timeout: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Abort any statement that waits longer than the specified time while attempting to acquire a lock. Use 0 to disable.',
          ),
          v.metadata({
            examples: ['10s'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/lock_timeout/' },
          }),
        ),
        idle_session_timeout: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Terminate any session that has been idle for longer than the specified time. Use 0 to disable.',
          ),
          v.metadata({
            examples: ['2m'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/idle_session_timeout/' },
          }),
        ),
        idle_in_transaction_session_timeout: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Terminate any session that has been idle within an open transaction for longer than the specified time. Use 0 to disable.',
          ),
          v.metadata({
            examples: ['2h'],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/idle_in_transaction_session_timeout/',
            },
          }),
        ),
        transaction_timeout: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Terminate any statement that takes more than the specified time, even while active. Use 0 to disable.',
          ),
          v.metadata({
            examples: ['120s'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/transaction_timeout/' },
          }),
        ),
        wal_sender_timeout: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Terminate replication connections that are inactive for longer than this time. Use 0 to disable.',
          ),
          v.metadata({
            examples: ['120m'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_sender_timeout/' },
          }),
        ),
        wal_keep_size: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Minimum size of past WAL files kept in pg_wal for standby servers. Use 0 to disable.',
          ),
          v.metadata({
            examples: ['1GB'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_keep_size/' },
          }),
        ),
        min_wal_size: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(32768))]),
          v.description(
            'Minimum size to shrink the WAL to. WAL files are recycled rather than removed when below this size.',
          ),
          v.metadata({
            examples: ['80MB'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/min_wal_size/' },
          }),
        ),
        max_wal_size: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(32768))]),
          v.description(
            'Maximum size WAL can grow between checkpoints. Larger values improve write performance but increase crash recovery time.',
          ),
          v.metadata({
            examples: ['5GB'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_wal_size/' },
          }),
        ),
        checkpoint_timeout: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(3600))]),
          v.description('Sets the maximum time between automatic WAL checkpoints.'),
          v.metadata({
            examples: ['5min'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/checkpoint_timeout/' },
          }),
        ),
        max_slot_wal_keep_size: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Specifies the maximum size of WAL files that replication slots are allowed to retain. Use -1 for unlimited.',
          ),
          v.metadata({
            examples: ['-1'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_slot_wal_keep_size/' },
          }),
        ),
        wal_compression: v.pipe(
          v.picklist(['off', 'on', 'lz4', 'zstd']),
          v.description(
            'Compress full-page writes in WAL. Reduces I/O at the cost of CPU. Options vary by PostgreSQL version.',
          ),
          v.metadata({
            examples: ['lz4'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_compression/' },
          }),
        ),
        wal_buffers: v.pipe(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(32), v.maxValue(262144)),
          ]),
          v.description(
            'Sets the number of disk-page buffers in shared memory for WAL. A number without a unit is in 8 kB pages.',
          ),
          v.metadata({
            examples: ['16MB'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_buffers/' },
          }),
        ),
        max_replication_slots: v.pipe(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(262143)),
          ]),
          v.description(
            'Maximum number of replication slots. Standbys and logical replication each use slots.',
          ),
          v.metadata({
            examples: [10],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_replication_slots/' },
          }),
        ),
        max_wal_senders: v.pipe(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(262143)),
          ]),
          v.description('Maximum number of simultaneously running WAL sender processes.'),
          v.metadata({
            examples: [10],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_wal_senders/' },
          }),
        ),
        max_logical_replication_workers: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143))]),
          v.description(
            'Maximum number of logical replication workers for subscriptions on this server.',
          ),
          v.metadata({
            examples: [4],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/max_logical_replication_workers/',
            },
          }),
        ),
        max_repack_replication_slots: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143))]),
          v.description(
            'Replication slots reserved for REPACK CONCURRENTLY, separate from max_replication_slots. Postgres 19 and later.',
          ),
          v.metadata({
            examples: [5],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/max_repack_replication_slots/',
            },
          }),
        ),
        max_sync_workers_per_subscription: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143))]),
          v.description('Maximum number of table synchronization workers per subscription.'),
          v.metadata({
            examples: [2],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/max_sync_workers_per_subscription/',
            },
          }),
        ),
        logical_decoding_work_mem: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(64))]),
          v.description('Maximum memory used for logical decoding before changes spill to disk.'),
          v.metadata({
            examples: ['64MB'],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/logical_decoding_work_mem/',
            },
          }),
        ),
        autovacuum_max_workers: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))]),
          v.description(
            'Maximum number of autovacuum worker processes that can run at the same time. Workers share a single cost-limit budget, so raising this alone may not speed up vacuuming.',
          ),
          v.metadata({
            examples: [8],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_max_workers/' },
          }),
        ),
        autovacuum_max_parallel_workers: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1024))]),
          v.description(
            'Maximum number of parallel workers a single autovacuum worker can use. 0 (the default) turns parallel autovacuum off. Postgres 19 and later.',
          ),
          v.metadata({
            examples: [2],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/autovacuum_max_parallel_workers/',
            },
          }),
        ),
        autovacuum_naptime: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))]),
          v.description(
            'Minimum delay between autovacuum runs. Lower values make autovacuum check for work more frequently.',
          ),
          v.metadata({
            examples: ['5s'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_naptime/' },
          }),
        ),
        autovacuum_work_mem: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(1024))]),
          v.description(
            'Maximum memory each autovacuum worker uses to track dead tuples. Higher values reduce repeated index-vacuum passes on large tables. Use -1 to fall back to maintenance_work_mem.',
          ),
          v.metadata({
            examples: ['64000kB'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_work_mem/' },
          }),
        ),
        autovacuum_vacuum_scale_factor: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.minValue(0))]),
          v.description(
            "Fraction of a table's rows that must change before autovacuum runs. Lower values vacuum large tables more frequently.",
          ),
          v.metadata({
            examples: [0.2],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_scale_factor/',
            },
          }),
        ),
        autovacuum_analyze_scale_factor: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.minValue(0))]),
          v.description(
            "Fraction of a table's rows that must change before autovacuum runs ANALYZE to refresh planner statistics.",
          ),
          v.metadata({
            examples: [0.1],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/autovacuum_analyze_scale_factor/',
            },
          }),
        ),
        autovacuum_vacuum_insert_scale_factor: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.minValue(0))]),
          v.description(
            "Fraction of a table's rows that must be inserted before autovacuum runs. Helps vacuum insert-heavy, rarely-updated tables.",
          ),
          v.metadata({
            examples: [0.2],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_insert_scale_factor/',
            },
          }),
        ),
        autovacuum_vacuum_threshold: v.pipe(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          ]),
          v.description('Minimum number of tuple updates or deletes prior to vacuum.'),
          v.metadata({
            examples: [50],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_threshold/',
            },
          }),
        ),
        autovacuum_analyze_threshold: v.pipe(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          ]),
          v.description('Minimum number of tuple inserts, updates, or deletes prior to analyze.'),
          v.metadata({
            examples: [50],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/autovacuum_analyze_threshold/',
            },
          }),
        ),
        autovacuum_vacuum_insert_threshold: v.pipe(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(2147483647)),
          ]),
          v.description(
            'Minimum number of tuple inserts prior to vacuum, or -1 to disable insert vacuums.',
          ),
          v.metadata({
            examples: [1000],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_insert_threshold/',
            },
          }),
        ),
        autovacuum_freeze_max_age: v.pipe(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(100000), v.maxValue(2000000000)),
          ]),
          v.description('Age at which to autovacuum a table to prevent transaction ID wraparound.'),
          v.metadata({
            examples: [200000000],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/autovacuum_freeze_max_age/',
            },
          }),
        ),
        autovacuum_vacuum_cost_limit: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))]),
          v.description(
            'Cost-accounting limit shared across all autovacuum workers before they pause. Use -1 to inherit vacuum_cost_limit.',
          ),
          v.metadata({
            examples: ['-1'],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_cost_limit/',
            },
          }),
        ),
        autovacuum_vacuum_cost_delay: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))]),
          v.description(
            'Time autovacuum sleeps when the cost limit is reached. Lower values speed up vacuuming at the cost of more I/O.',
          ),
          v.metadata({
            examples: ['2ms'],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_cost_delay/',
            },
          }),
        ),
        vacuum_cost_delay: v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))]),
          v.description(
            'Time in milliseconds a manual VACUUM sleeps when its cost limit is exceeded. 0 disables cost-based delay.',
          ),
          v.metadata({
            examples: ['0'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/vacuum_cost_delay/' },
          }),
        ),
        log_min_duration_statement: v.pipe(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(2147483647)),
          ]),
          v.description(
            'Logs statements that run at least this many milliseconds. 0 logs all statements; -1 disables.',
          ),
          v.metadata({
            examples: [1000],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/log_min_duration_statement/',
            },
          }),
        ),
        log_temp_files: v.pipe(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(2147483647)),
          ]),
          v.description(
            'Logs temporary files of at least this size in kilobytes. 0 logs all temporary files; -1 disables.',
          ),
          v.metadata({
            examples: ['-1'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_temp_files/' },
          }),
        ),
        log_lock_waits: v.pipe(
          v.picklist(['on', 'off']),
          v.description(
            'Logs a message when a session waits longer than deadlock_timeout to acquire a lock.',
          ),
          v.metadata({
            examples: ['off'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_lock_waits/' },
          }),
        ),
        log_parameter_max_length: v.pipe(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1073741823)),
          ]),
          v.description(
            'Maximum bytes of each bind parameter value logged with statements. 0 disables; -1 logs values in full.',
          ),
          v.metadata({
            examples: ['-1'],
            externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_parameter_max_length/' },
          }),
        ),
        track_activity_query_size: v.pipe(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(1048576)),
          ]),
          v.description(
            'Bytes reserved to store the text of the currently running command of each session, shown in pg_stat_activity.',
          ),
          v.metadata({
            examples: [4096],
            externalDocs: {
              url: 'https://postgresqlco.nf/doc/en/param/track_activity_query_size/',
            },
          }),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description(
    'Postgres [runtime configuration](https://www.postgresql.org/docs/current/runtime-config.html) configuration.',
  ),
  v.metadata({ examples: [{ max_connections: 100 }] }),
)

export type PgConfig = v.InferOutput<typeof PgConfigSchema>

export const PgBouncerConfigSchema = v.pipe(
  v.record(v.string(), v.pipe(v.string(), v.description('Any PgBouncer configuration parameter.'))),
  v.description(
    'PgBouncer [runtime configuration](https://www.pgbouncer.org/config.html) configuration.',
  ),
  v.metadata({ examples: [{ default_pool_size: '16' }] }),
)

export type PgBouncerConfig = v.InferOutput<typeof PgBouncerConfigSchema>

export const PgStorageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The storage size, in GiB, which must be supported by the specified `size`.'),
)

export type PgStorageSize = v.InferOutput<typeof PgStorageSizeSchema>

export const PgSizeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The VM size for a Postgres service.'),
)

export type PgSize = v.InferOutput<typeof PgSizeSchema>

export const PgHaTypeSchema = v.pipe(
  v.picklist(['none', 'async', 'sync']),
  v.description(
    'Type of high availability: “none” for no replication, “async” for asynchronous replication to a single standby, and “sync” for synchronous replication to the number of standbys in `standbyCount` (two by default).',
  ),
)

export type PgHaType = v.InferOutput<typeof PgHaTypeSchema>

export const PgStandbyCountSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description(
    'Number of hot standby instances. Accepted values and defaults depend on `haType`:\n- “none”: 0 (default)\n- “async”: 1 (default)\n- “sync”: 1, or 2 (default)\n\nWhen `haType` is updated without `standbyCount`, the default for the new `haType` applies.',
  ),
)

export type PgStandbyCount = v.InferOutput<typeof PgStandbyCountSchema>

export const PgProviderSchema = v.pipe(
  v.picklist(['aws', 'gcp']),
  v.description('The cloud provider for a Postgres service.'),
)

export type PgProvider = v.InferOutput<typeof PgProviderSchema>

export const PgRegionSchema = v.pipe(
  v.string(),
  v.description('The cloud region for a Postgres service.'),
)

export type PgRegion = v.InferOutput<typeof PgRegionSchema>

export const PgVersionSchema = v.picklist(['19', '18', '17'])

export type PgVersion = v.InferOutput<typeof PgVersionSchema>

export const PgTagsSchema = v.pipe(
  v.pipe(v.array(ResourceTagsV1Schema), v.maxLength(50)),
  v.description(
    'Tags associated with the Postgres service. Tag keys starting with “chc_” are reserved for internal use.',
  ),
)

export type PgTags = v.InferOutput<typeof PgTagsSchema>

export const PgDeletionProtectionPropertySchema = v.pipe(
  v.boolean(),
  v.description(
    'When true, the service cannot be deleted until deletion protection is turned off. Only available for organizations with deletion protection enabled.',
  ),
)

export type PgDeletionProtectionProperty = v.InferOutput<typeof PgDeletionProtectionPropertySchema>

export const PgNamePropertySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.description(
    'Name of the Postgres service. Alphanumerical string with whitespaces up to 50 characters.',
  ),
)

export type PgNameProperty = v.InferOutput<typeof PgNamePropertySchema>

export const PgIdPropertySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['f71df78e-ddad-82d0-8dfa-abbec741b82e'] }),
)

export type PgIdProperty = v.InferOutput<typeof PgIdPropertySchema>

export const PgStatePropertySchema = v.pipe(
  v.picklist([
    'creating',
    'restarting',
    'running',
    'replaying_wal',
    'restoring_backup',
    'finalizing_restore',
    'unavailable',
    'stopped',
    'deleting',
  ]),
  v.description('Current state of the service'),
)

export type PgStateProperty = v.InferOutput<typeof PgStatePropertySchema>

export const PgIsPrimaryPropertySchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('True if this service is the primary service in the data warehouse'),
)

export type PgIsPrimaryProperty = v.InferOutput<typeof PgIsPrimaryPropertySchema>

export const PgCreatedAtPropertySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2026-03-26T20:51:16.384Z'] }),
)

export type PgCreatedAtProperty = v.InferOutput<typeof PgCreatedAtPropertySchema>

export const BasePostgresServiceSchema = v.partial(
  v.object({
    name: PgNamePropertySchema,
    provider: PgProviderSchema,
    region: PgRegionSchema,
    postgresVersion: PgVersionSchema,
    size: PgSizeSchema,
    haType: PgHaTypeSchema,
    standbyCount: PgStandbyCountSchema,
    tags: PgTagsSchema,
  }),
)

export type BasePostgresService = v.InferOutput<typeof BasePostgresServiceSchema>

export const PostgresServiceSchema = v.partial(
  v.object({
    name: PgNamePropertySchema,
    provider: PgProviderSchema,
    region: PgRegionSchema,
    postgresVersion: PgVersionSchema,
    size: PgSizeSchema,
    haType: PgHaTypeSchema,
    standbyCount: PgStandbyCountSchema,
    tags: PgTagsSchema,
    ipAccessList: v.pipe(
      v.array(PostgresIpAccessListEntrySchema),
      v.description(
        'IPv4 access rules shown in the console. IPv6 rules are not included. Returned when reading or configuring access; omitted from other service updates.',
      ),
    ),
    id: PgIdPropertySchema,
    storageSize: PgStorageSizeSchema,
    state: PgStatePropertySchema,
    createdAt: PgCreatedAtPropertySchema,
    isPrimary: PgIsPrimaryPropertySchema,
    connectionString: v.pipe(
      v.string(),
      v.description(
        'Connection string to the Postgres service. Embeds the service password, so it is only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.',
      ),
    ),
    username: v.pipe(v.string(), v.description('Username for the Postgres service')),
    password: v.pipe(
      v.string(),
      v.description(
        'Password for the Postgres service. Only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.',
      ),
    ),
    hostname: v.pipe(v.string(), v.description('Hostname for the Postgres service')),
    deletionProtection: PgDeletionProtectionPropertySchema,
    earliestRestoreTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Earliest point in time the service can be restored to with the restore endpoint. ISO-8601. Only present for a primary service once its first backup has completed.',
      ),
    ),
  }),
)

export type PostgresService = v.InferOutput<typeof PostgresServiceSchema>

export const PostgresServicePostRequestSchema = v.object({
  name: PgNamePropertySchema,
  provider: PgProviderSchema,
  region: PgRegionSchema,
  postgresVersion: v.optional(PgVersionSchema),
  size: PgSizeSchema,
  haType: v.optional(PgHaTypeSchema),
  standbyCount: v.optional(PgStandbyCountSchema),
  tags: v.optional(PgTagsSchema),
  ipAccessList: v.optional(
    v.pipe(
      v.array(PostgresIpAccessListEntrySchema),
      v.description(
        'IPv4 TCP access rules to apply when creating the service. Omit to allow all IPv4 and IPv6 addresses on Postgres (5432) and PgBouncer (6432). Provide an empty list to block public access. When provided, only these rules are allowed; include separate rules for each required port.',
      ),
    ),
  ),
  pgConfig: v.optional(PgConfigSchema),
  pgBouncerConfig: v.optional(PgBouncerConfigSchema),
})

export type PostgresServicePostRequest = v.InferOutput<typeof PostgresServicePostRequestSchema>

export const PostgresServicePatchRequestSchema = v.partial(
  v.object({
    ipAccessList: PostgresIpAccessListPatchSchema,
    name: PgNamePropertySchema,
    size: PgSizeSchema,
    haType: PgHaTypeSchema,
    standbyCount: PgStandbyCountSchema,
    tags: PgTagsSchema,
    deletionProtection: PgDeletionProtectionPropertySchema,
  }),
)

export type PostgresServicePatchRequest = v.InferOutput<typeof PostgresServicePatchRequestSchema>

export const PgPitrRestoreTargetPropertySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'The point in time at which to recover, as either date/time, named restore point, or a specific transaction ID.',
  ),
  v.metadata({ examples: ['2026-03-31T18:17:37Z'] }),
)

export type PgPitrRestoreTargetProperty = v.InferOutput<typeof PgPitrRestoreTargetPropertySchema>

export const PgPasswordSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.any(),
      v.check((input) => typeof input !== 'string' || /[a-z]/.test(input)),
    ),
    v.pipe(
      v.any(),
      v.check((input) => typeof input !== 'string' || /[A-Z]/.test(input)),
    ),
    v.pipe(
      v.any(),
      v.check((input) => typeof input !== 'string' || /[0-9]/.test(input)),
    ),
  ]),
  v.description(
    'Optional password. If not provided a new password is generated and provided in the response. Must contain:\n\n* At least one lowercase letter\n* At least one uppercase letter\n* At least one digit\n',
  ),
)

export type PgPassword = v.InferOutput<typeof PgPasswordSchema>

export const PostgresServiceRestoreRequestSchema = v.object({
  name: PgNamePropertySchema,
  restoreTarget: PgPitrRestoreTargetPropertySchema,
  pgConfig: v.optional(PgConfigSchema),
  pgBouncerConfig: v.optional(PgBouncerConfigSchema),
  tags: v.optional(PgTagsSchema),
})

export type PostgresServiceRestoreRequest = v.InferOutput<
  typeof PostgresServiceRestoreRequestSchema
>

export const PostgresServiceSetPasswordSchema = v.partial(v.object({ password: PgPasswordSchema }))

export type PostgresServiceSetPassword = v.InferOutput<typeof PostgresServiceSetPasswordSchema>

export const PostgresServicePasswordResourceSchema = v.partial(
  v.object({
    password: v.pipe(
      v.string(),
      v.description(
        "New Postgres superuser password. Provided only if there was no 'password' in the request.",
      ),
    ),
  }),
)

export type PostgresServicePasswordResource = v.InferOutput<
  typeof PostgresServicePasswordResourceSchema
>

export const PostgresServiceListItemSchema = v.partial(
  v.object({
    name: PgNamePropertySchema,
    provider: PgProviderSchema,
    region: PgRegionSchema,
    postgresVersion: PgVersionSchema,
    size: PgSizeSchema,
    haType: PgHaTypeSchema,
    standbyCount: PgStandbyCountSchema,
    tags: PgTagsSchema,
    id: PgIdPropertySchema,
    state: PgStatePropertySchema,
    createdAt: PgCreatedAtPropertySchema,
    isPrimary: PgIsPrimaryPropertySchema,
    deletionProtection: PgDeletionProtectionPropertySchema,
  }),
)

export type PostgresServiceListItem = v.InferOutput<typeof PostgresServiceListItemSchema>

export const PostgresServiceSetStateSchema = v.partial(
  v.object({
    command: v.pipe(
      v.picklist(['restart', 'promote', 'switchover']),
      v.description('Postgres status, which initiates a process.'),
    ),
  }),
)

export type PostgresServiceSetState = v.InferOutput<typeof PostgresServiceSetStateSchema>

export const PostgresServiceReadReplicaRequestSchema = v.object({
  name: PgNamePropertySchema,
  pgConfig: v.optional(PgConfigSchema),
  pgBouncerConfig: v.optional(PgBouncerConfigSchema),
  tags: v.optional(PgTagsSchema),
})

export type PostgresServiceReadReplicaRequest = v.InferOutput<
  typeof PostgresServiceReadReplicaRequestSchema
>

export const PostgresInstanceConfigSchema = v.object({
  pgConfig: PgConfigSchema,
  pgBouncerConfig: PgBouncerConfigSchema,
})

export type PostgresInstanceConfig = v.InferOutput<typeof PostgresInstanceConfigSchema>

export const PostgresInstanceUpdateConfigResponseSchema = v.object({
  pgConfig: PgConfigSchema,
  pgBouncerConfig: PgBouncerConfigSchema,
  message: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Informational message about the configuration update, such as restart requirements.',
      ),
    ),
  ),
})

export type PostgresInstanceUpdateConfigResponse = v.InferOutput<
  typeof PostgresInstanceUpdateConfigResponseSchema
>

export const PostgresPrivateEndpointVpcEndpointSchema = v.object({
  vpcEndpointId: v.pipe(
    v.pipe(v.string(), v.regex(/^vpce-[0-9a-f]{17}$/)),
    v.description('ID of the AWS VPC endpoint that is allowed to connect.'),
    v.metadata({ examples: ['vpce-0123456789abcdef0'] }),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Optional description of the VPC endpoint.'),
      v.metadata({ examples: ['Production VPC'] }),
    ),
  ),
})

export type PostgresPrivateEndpointVpcEndpoint = v.InferOutput<
  typeof PostgresPrivateEndpointVpcEndpointSchema
>

export const PostgresPrivateEndpointPortSchema = v.object({
  port: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Port exposed by the endpoint service.'),
    v.metadata({ examples: [5432] }),
  ),
  targetPort: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Port on the Postgres service it forwards to.'),
    v.metadata({ examples: [5432] }),
  ),
})

export type PostgresPrivateEndpointPort = v.InferOutput<typeof PostgresPrivateEndpointPortSchema>

export const PostgresPrivateEndpointSchema = v.object({
  state: v.pipe(
    v.string(),
    v.description(
      "State of the private endpoint service: one of 'creating', 'available', 'deleting'. More states may be added. It is `creating` for about 5 to 10 minutes after creation, then `available`.",
    ),
    v.metadata({ examples: ['available'] }),
  ),
  endpointServiceName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name of the AWS endpoint service. Use it as the service name when creating a VPC endpoint. Omitted until the service is created.',
      ),
      v.metadata({ examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-0123456789abcdef0'] }),
    ),
  ),
  endpointServiceId: v.optional(
    v.pipe(
      v.string(),
      v.description('ID of the AWS endpoint service. Omitted until the service is created.'),
      v.metadata({ examples: ['vpce-svc-0123456789abcdef0'] }),
    ),
  ),
  privateHostname: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Hostname that resolves to the Postgres service from an approved VPC endpoint. Omitted until the service is available.',
      ),
    ),
  ),
  privateDnsName: v.optional(
    v.pipe(
      v.string(),
      v.description('Private DNS name of the endpoint service. Omitted until it is assigned.'),
    ),
  ),
  privateDnsVerificationState: v.optional(
    v.pipe(
      v.string(),
      v.description('Verification state of the private DNS name. Omitted until it is assigned.'),
    ),
  ),
  ipAddressType: v.pipe(
    v.string(),
    v.description('IP address type of the endpoint service.'),
    v.metadata({ examples: ['dual'] }),
  ),
  ports: v.pipe(
    v.array(PostgresPrivateEndpointPortSchema),
    v.description('Ports the endpoint service forwards.'),
  ),
  supportedRegions: v.pipe(
    v.array(v.string()),
    v.description(
      'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
    ),
    v.metadata({ examples: [['us-west-2']] }),
  ),
  allowedVpcEndpoints: v.pipe(
    v.array(PostgresPrivateEndpointVpcEndpointSchema),
    v.description('VPC endpoints approved to connect.'),
  ),
})

export type PostgresPrivateEndpoint = v.InferOutput<typeof PostgresPrivateEndpointSchema>

export const PostgresPrivateEndpointPostRequestSchema = v.partial(
  v.object({
    supportedRegions: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
      ),
      v.metadata({ examples: [['us-west-2']] }),
    ),
  }),
)

export type PostgresPrivateEndpointPostRequest = v.InferOutput<
  typeof PostgresPrivateEndpointPostRequestSchema
>

export const PostgresPrivateEndpointPatchRequestSchema = v.partial(
  v.object({
    allowedVpcEndpoints: v.pipe(
      v.pipe(v.array(PostgresPrivateEndpointVpcEndpointSchema), v.maxLength(50)),
      v.description(
        'Full replacement of the approved VPC endpoints: endpoints not listed are no longer allowed to connect. Each endpoint ID must be unique.',
      ),
      v.metadata({
        examples: [[{ vpcEndpointId: 'vpce-0123456789abcdef0', description: 'Production VPC' }]],
      }),
    ),
    supportedRegions: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Full replacement of the supported regions. AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
      ),
      v.metadata({ examples: [['us-west-2']] }),
    ),
  }),
)

export type PostgresPrivateEndpointPatchRequest = v.InferOutput<
  typeof PostgresPrivateEndpointPatchRequestSchema
>

export const PostgresBackupSchema = v.object({
  key: v.pipe(
    v.string(),
    v.description('Identifier of the base backup.'),
    v.metadata({
      examples: ['basebackups_005/000000010000000000000002_backup_stop_sentinel.json'],
    }),
  ),
  status: v.pipe(
    v.string(),
    v.description(
      'Status of the backup. Only completed backups are listed, so this is always `ready`.',
    ),
  ),
  lastModified: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Time the backup finished. ISO-8601. This is not the earliest point a service can be restored to; use `earliestRestoreTime` on the Postgres service for that.',
    ),
    v.metadata({ examples: ['2026-03-31T18:17:37Z'] }),
  ),
})

export type PostgresBackup = v.InferOutput<typeof PostgresBackupSchema>

export const PostgresMetricDataPointSchema = v.object({
  timestamp: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Bucket start time as a Unix timestamp in seconds.'),
  ),
  value: v.pipe(v.number(), v.description('Metric value for the bucket.')),
})

export type PostgresMetricDataPoint = v.InferOutput<typeof PostgresMetricDataPointSchema>

export const PostgresMetricSeriesSchema = v.object({
  label: v.pipe(
    v.string(),
    v.description(
      'Distinguishing label for this series within the metric (for example a CPU mode, a database name, a wait event such as "Lock:relation", or "Reads").',
    ),
  ),
  dataPoints: v.pipe(
    v.array(PostgresMetricDataPointSchema),
    v.description('Time-ordered data points, one per bucket.'),
  ),
})

export type PostgresMetricSeries = v.InferOutput<typeof PostgresMetricSeriesSchema>

export const PostgresMetricSchema = v.object({
  key: v.pipe(
    v.string(),
    v.description(
      'Stable metric identifier (for example cpu_usage, connection_count, cache_hit_ratio, active_sessions_by_wait).',
    ),
  ),
  name: v.pipe(v.string(), v.description('Human-readable metric name.')),
  unit: v.pipe(
    v.string(),
    v.description('Unit of the metric values (for example %, IOPS, bytes/s, count).'),
  ),
  description: v.pipe(
    v.string(),
    v.description('Human-readable description of what the metric measures.'),
  ),
  series: v.pipe(
    v.array(PostgresMetricSeriesSchema),
    v.description('One series per label dimension of the metric.'),
  ),
})

export type PostgresMetric = v.InferOutput<typeof PostgresMetricSchema>

export const PostgresMetricsSchema = v.object({
  metrics: v.pipe(
    v.array(PostgresMetricSchema),
    v.description('Available metrics, each with its bucketed time series.'),
  ),
})

export type PostgresMetrics = v.InferOutput<typeof PostgresMetricsSchema>

export const PostgresSlowQueryPatternSchema = v.object({
  queryId: v.pipe(
    v.string(),
    v.description('Stable identifier for the query pattern (normalized SQL).'),
  ),
  queryText: v.pipe(
    v.string(),
    v.description('Normalized query text with literals replaced by placeholders.'),
  ),
  dbName: v.pipe(v.string(), v.description('Database the query ran in.')),
  dbUser: v.pipe(v.string(), v.description('Database user that executed the query.')),
  dbOperation: v.pipe(
    v.string(),
    v.description(
      'Top-level SQL operation type (for example, SELECT, INSERT, UPDATE, DELETE, UTILITY).',
    ),
  ),
  app: v.pipe(
    v.string(),
    v.description('Value of the Postgres `application_name` for executions matching this pattern.'),
  ),
  callCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of times the pattern executed in the window.'),
  ),
  errorCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of executions of the pattern that raised an error.'),
  ),
  totalDurationUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total execution time across all calls, in microseconds.'),
  ),
  avgDurationUs: v.pipe(
    v.number(),
    v.description('Average execution time per call, in microseconds.'),
  ),
  maxDurationUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum execution time of any call, in microseconds.'),
  ),
  p50DurationUs: v.pipe(
    v.number(),
    v.description('50th percentile execution time, in microseconds.'),
  ),
  p95DurationUs: v.pipe(
    v.number(),
    v.description('95th percentile execution time, in microseconds.'),
  ),
  p99DurationUs: v.pipe(
    v.number(),
    v.description('99th percentile execution time, in microseconds.'),
  ),
  totalRows: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of rows returned or affected across all calls.'),
  ),
  totalSharedBlksRead: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total shared buffer blocks read from disk (cache misses) across all calls.'),
  ),
  totalSharedBlksHit: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total shared buffer blocks hit (cache hits) across all calls.'),
  ),
  totalCpuTimeUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total CPU time across all calls, in microseconds.'),
  ),
  totalWalBytes: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total WAL (write-ahead log) bytes generated across all calls.'),
  ),
})

export type PostgresSlowQueryPattern = v.InferOutput<typeof PostgresSlowQueryPatternSchema>

export const PostgresQueryExecutionSchema = v.object({
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Execution timestamp (RFC 3339).'),
  ),
  queryId: v.pipe(v.string(), v.description('Stable identifier for the query pattern.')),
  dbName: v.pipe(v.string(), v.description('Database the query ran in.')),
  dbUser: v.pipe(v.string(), v.description('Database user that executed the query.')),
  dbOperation: v.pipe(v.string(), v.description('Top-level SQL operation type.')),
  app: v.pipe(
    v.string(),
    v.description('Value of the Postgres `application_name` for this execution.'),
  ),
  queryText: v.pipe(v.string(), v.description('Normalized query text for this execution.')),
  pid: v.pipe(v.string(), v.description('Postgres backend process ID that executed the query.')),
  durationUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Execution duration in microseconds.'),
  ),
  rows: v.pipe(v.pipe(v.number(), v.integer()), v.description('Rows returned or affected.')),
  sharedBlksHit: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Shared buffer blocks hit.'),
  ),
  sharedBlksRead: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Shared buffer blocks read from disk.'),
  ),
  sharedBlksWritten: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Shared buffer blocks written.'),
  ),
  sharedBlksDirtied: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Shared buffer blocks dirtied.'),
  ),
  sharedBlkReadTimeUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Time spent reading shared blocks, in microseconds.'),
  ),
  sharedBlkWriteTimeUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Time spent writing shared blocks, in microseconds.'),
  ),
  localBlksHit: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Local buffer blocks hit (temp tables).'),
  ),
  localBlksRead: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Local buffer blocks read (temp tables).'),
  ),
  localBlksWritten: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Local buffer blocks written (temp tables).'),
  ),
  localBlksDirtied: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Local buffer blocks dirtied (temp tables).'),
  ),
  tempBlksRead: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Temp blocks read (spills to disk).'),
  ),
  tempBlksWritten: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Temp blocks written (spills to disk).'),
  ),
  tempBlkReadTimeUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Time spent reading temp blocks, in microseconds.'),
  ),
  tempBlkWriteTimeUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Time spent writing temp blocks, in microseconds.'),
  ),
  walRecords: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of WAL records produced.'),
  ),
  walBytes: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of WAL bytes produced.')),
  walFpi: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of WAL full-page images produced.'),
  ),
  cpuUserTimeUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('CPU time spent in user mode, in microseconds.'),
  ),
  cpuSysTimeUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('CPU time spent in kernel mode, in microseconds.'),
  ),
  jitFunctions: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of JIT-compiled functions.'),
  ),
  jitGenerationTimeUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('JIT generation time, in microseconds.'),
  ),
  jitInliningTimeUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('JIT inlining time, in microseconds.'),
  ),
  jitOptimizationTimeUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('JIT optimization time, in microseconds.'),
  ),
  jitEmissionTimeUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('JIT emission time, in microseconds.'),
  ),
  jitDeformTimeUs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('JIT deform time, in microseconds.'),
  ),
  parallelWorkersPlanned: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Parallel workers planned for this execution.'),
  ),
  parallelWorkersLaunched: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Parallel workers actually launched for this execution.'),
  ),
  errMessage: v.optional(
    v.pipe(v.string(), v.description('Error message if the execution raised an error.')),
  ),
  errSqlstate: v.optional(
    v.pipe(v.string(), v.description('Postgres SQLSTATE code if the execution raised an error.')),
  ),
  errElevel: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Postgres error severity level if the execution raised an error.'),
    ),
  ),
  serverRole: v.pipe(
    v.string(),
    v.description('Role of the server that executed the query (for example, primary or standby).'),
  ),
  traceId: v.optional(
    v.pipe(v.string(), v.description('OpenTelemetry trace ID associated with the execution.')),
  ),
  spanId: v.optional(
    v.pipe(v.string(), v.description('OpenTelemetry span ID associated with the execution.')),
  ),
})

export type PostgresQueryExecution = v.InferOutput<typeof PostgresQueryExecutionSchema>

export const PostgresSlowQueryPatternDetailSchema = v.object({
  aggregate: v.optional(PostgresSlowQueryPatternSchema),
  recentExecutions: v.pipe(
    v.array(PostgresQueryExecutionSchema),
    v.description('Recent individual executions matching the pattern.'),
  ),
})

export type PostgresSlowQueryPatternDetail = v.InferOutput<
  typeof PostgresSlowQueryPatternDetailSchema
>

export const PostgresLogEntrySchema = v.object({
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time the entry was logged (RFC 3339).'),
  ),
  severity: v.pipe(
    v.string(),
    v.description(
      'PostgreSQL severity of the entry (for example, LOG, WARNING, ERROR, FATAL, PANIC).',
    ),
  ),
  body: v.pipe(
    v.string(),
    v.description(
      'Raw log entry body as emitted by PostgreSQL. Structured bodies are returned as a JSON-encoded string.',
    ),
  ),
})

export type PostgresLogEntry = v.InferOutput<typeof PostgresLogEntrySchema>

export const PostgresBlockingQuerySchema = v.object({
  database: v.pipe(v.string(), v.description('Database of the waiting sessions.')),
  blockedQueryId: v.pipe(
    v.string(),
    v.description(
      'Query ID of the waiting statement, as in slow query patterns. Empty when Postgres had none yet; the group is then a single waiting session.',
    ),
  ),
  blockedQuery: v.pipe(
    v.string(),
    v.description(
      'Normalized text of the waiting statement from Query Insights. Empty when no text is available.',
    ),
  ),
  blockedUsers: v.pipe(
    v.array(v.string()),
    v.description('Database users of the waiting sessions (up to 10).'),
  ),
  blockedApps: v.pipe(
    v.array(v.string()),
    v.description('Non-empty `application_name` values of the waiting sessions (up to 10).'),
  ),
  blockedPids: v.pipe(
    v.array(v.pipe(v.number(), v.integer())),
    v.description('Process IDs of the waiting sessions, most recently seen first (up to 10).'),
  ),
  lockType: v.pipe(
    v.string(),
    v.description(
      'Postgres lock type waited on at the latest sample (for example, relation, tuple, transactionid, advisory).',
    ),
    v.metadata({ examples: ['transactionid'] }),
  ),
  blockedMode: v.pipe(
    v.string(),
    v.description(
      'Lock mode requested by the waiting session at the latest sample (for example, ShareLock).',
    ),
    v.metadata({ examples: ['ShareLock'] }),
  ),
  blockingDatabase: v.pipe(
    v.string(),
    v.description('Database of the blocking session. Empty for a prepared transaction.'),
  ),
  blockingQueryId: v.pipe(
    v.string(),
    v.description(
      'Query ID of the blocking statement. Empty when the blocker had none; the group is then a single blocking session.',
    ),
  ),
  blockingQuery: v.pipe(
    v.string(),
    v.description(
      'Normalized text of the blocking statement from Query Insights. Empty when no text is available.',
    ),
  ),
  blockingUsers: v.pipe(
    v.array(v.string()),
    v.description('Database users of the blocking sessions (up to 10).'),
  ),
  blockingApps: v.pipe(
    v.array(v.string()),
    v.description('Non-empty `application_name` values of the blocking sessions (up to 10).'),
  ),
  blockingPids: v.pipe(
    v.array(v.pipe(v.number(), v.integer())),
    v.description(
      'Process IDs of the blocking sessions, most recently seen first (up to 10). A prepared transaction reports 0.',
    ),
  ),
  blockingPrepared: v.pipe(
    v.boolean(),
    v.description('True when the blocker is a prepared transaction, which has no session.'),
  ),
  blockingInternal: v.pipe(
    v.boolean(),
    v.description(
      'True when the blocker is a session the service uses internally, for example for monitoring or replication. Its query text is not returned.',
    ),
  ),
  latestBlockingState: v.pipe(
    v.string(),
    v.description(
      'State of the blocking session at the latest sample (for example, active, idle in transaction).',
    ),
    v.metadata({ examples: ['idle in transaction'] }),
  ),
  latestBlockingXactSeconds: v.pipe(
    v.nullable(v.number()),
    v.description(
      'Age of the blocking transaction at the latest sample, in seconds. `null` when not reported, as for a prepared transaction.',
    ),
  ),
  latestBlockingBackendType: v.pipe(
    v.string(),
    v.description(
      'Postgres backend type of the blocker at the latest sample (for example, client backend, autovacuum worker).',
    ),
    v.metadata({ examples: ['client backend'] }),
  ),
  blockingSeenWaiting: v.pipe(
    v.boolean(),
    v.description('True when the blocker was itself waiting on a lock in at least one sample.'),
  ),
  sessions: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of distinct waiting sessions in the group.'),
  ),
  samples: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of samples in which the group was seen.'),
  ),
  longestWaitSeconds: v.pipe(
    v.nullable(v.number()),
    v.description(
      'Longest observed wait of a waiting session, in seconds. `null` when no sample reported how long the session had waited.',
    ),
  ),
  lastSeen: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time of the latest sample (RFC 3339).'),
    v.metadata({ examples: ['2026-04-22T14:06:00Z'] }),
  ),
})

export type PostgresBlockingQuery = v.InferOutput<typeof PostgresBlockingQuerySchema>

export const UpgradeWindowSchema = v.object({
  weekday: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(6)),
    v.description(
      'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
    ),
    v.metadata({ examples: [3] }),
  ),
  startHourUtc: v.pipe(
    v.union([v.literal(0), v.literal(6), v.literal(12), v.literal(18)]),
    v.description('UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18.'),
    v.metadata({ examples: [12] }),
  ),
  duration: v.pipe(
    v.literal(6),
    v.description(
      'Length of the upgrade window in hours. Currently only a 6-hour window is supported.',
    ),
    v.metadata({ examples: [6] }),
  ),
})

export type UpgradeWindow = v.InferOutput<typeof UpgradeWindowSchema>

export const UpgradeWindowPutRequestSchema = v.object({
  weekday: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(6)),
    v.description(
      'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
    ),
    v.metadata({ examples: [3] }),
  ),
  startHourUtc: v.pipe(
    v.union([v.literal(0), v.literal(6), v.literal(12), v.literal(18)]),
    v.description(
      'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18. The upgrade window currently lasts 6 hours from this start time.',
    ),
    v.metadata({ examples: [12] }),
  ),
})

export type UpgradeWindowPutRequest = v.InferOutput<typeof UpgradeWindowPutRequestSchema>

export const JwtProviderSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,59}$/), v.maxCodePoints(59)),
    v.description(
      'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
    ),
    v.metadata({ examples: ['my-oidc-provider'] }),
  ),
  issuer: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    ),
    v.metadata({ examples: ['https://auth.example.com'] }),
  ),
  audience: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    ),
    v.metadata({ examples: ['my-clickhouse-service'] }),
  ),
  jwksUrl: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
    ),
    v.metadata({ examples: ['https://auth.example.com/.well-known/jwks.json'] }),
  ),
  rolesClaim: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Absent when no roles claim is configured.',
      ),
      v.metadata({ examples: ['clickhouse:roles'] }),
    ),
  ),
})

export type JwtProvider = v.InferOutput<typeof JwtProviderSchema>

export const JwtProviderPostRequestSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,59}$/), v.maxCodePoints(59)),
    v.description(
      'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
    ),
    v.metadata({ examples: ['my-oidc-provider'] }),
  ),
  issuer: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    ),
    v.metadata({ examples: ['https://auth.example.com'] }),
  ),
  audience: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    ),
    v.metadata({ examples: ['my-clickhouse-service'] }),
  ),
  jwksUrl: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
    ),
    v.metadata({ examples: ['https://auth.example.com/.well-known/jwks.json'] }),
  ),
  rolesClaim: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Omit to configure no roles claim.',
      ),
      v.metadata({ examples: ['clickhouse:roles'] }),
    ),
  ),
})

export type JwtProviderPostRequest = v.InferOutput<typeof JwtProviderPostRequestSchema>

export const JwtProviderPutRequestSchema = v.object({
  issuer: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    ),
    v.metadata({ examples: ['https://auth.example.com'] }),
  ),
  audience: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
    ),
    v.metadata({ examples: ['my-clickhouse-service'] }),
  ),
  jwksUrl: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
    ),
    v.metadata({ examples: ['https://auth.example.com/.well-known/jwks.json'] }),
  ),
  rolesClaim: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). The request replaces the whole provider configuration, so omitting this field removes an existing roles claim.',
      ),
      v.metadata({ examples: ['clickhouse:roles'] }),
    ),
  ),
})

export type JwtProviderPutRequest = v.InferOutput<typeof JwtProviderPutRequestSchema>

export const OrganizationPatchRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the organization.')),
    privateEndpoints: OrganizationPrivateEndpointsPatchSchema,
    enableCoreDumps: v.pipe(
      v.boolean(),
      v.description(
        'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
      ),
    ),
  }),
)

export type OrganizationPatchRequest = v.InferOutput<typeof OrganizationPatchRequestSchema>

export const PublicPreviewPatchRequestSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether the preview feature should be on.')),
})

export type PublicPreviewPatchRequest = v.InferOutput<typeof PublicPreviewPatchRequestSchema>

export const InstanceServiceQueryApiEndpointsPostRequestSchema = v.object({
  roles: v.pipe(
    v.array(v.picklist(['sql_console_read_only', 'sql_console_admin'])),
    v.description('The roles'),
  ),
  openApiKeys: v.pipe(
    v.array(v.string()),
    v.description('The version of the service query endpoint'),
  ),
  allowedOrigins: v.optional(
    v.pipe(v.string(), v.description('The allowed origins as comma separated list of domains')),
  ),
})

export type InstanceServiceQueryApiEndpointsPostRequest = v.InferOutput<
  typeof InstanceServiceQueryApiEndpointsPostRequestSchema
>

export const ServicePostResponseSchema = v.partial(
  v.object({
    service: ServiceSchema,
    password: v.pipe(v.string(), v.description('Password for the newly created service.')),
  }),
)

export type ServicePostResponse = v.InferOutput<typeof ServicePostResponseSchema>

export const ServicePostRequestSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description(
      'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
    ),
  ),
  provider: v.pipe(v.picklist(['aws', 'gcp', 'azure']), v.description('Cloud provider')),
  region: v.pipe(
    v.picklist([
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
    ]),
    v.description('Service region.'),
  ),
  tier: v.optional(
    v.pipe(
      v.picklist(['development', 'production']),
      v.description(
        "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production'. Production services scale, Development are fixed size. Azure services don't support Development tier",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  ipAccessList: v.pipe(
    v.array(IpAccessListEntrySchema),
    v.description('List of IP addresses allowed to access the service'),
  ),
  minTotalMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(24), v.maxValue(1068), v.multipleOf(12)),
      v.description(
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      ),
      v.metadata({ examples: [48], deprecated: true }),
    ),
  ),
  maxTotalMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(24), v.maxValue(1068), v.multipleOf(12)),
      v.description(
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      ),
      v.metadata({ examples: [360], deprecated: true }),
    ),
  ),
  autoscalingMode: v.optional(
    v.pipe(
      v.picklist(['vertical', 'horizontal']),
      v.description(
        'Autoscaling mode. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
      ),
      v.metadata({ examples: ['vertical'] }),
    ),
  ),
  minReplicaMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
      v.description(
        'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
      ),
      v.metadata({ examples: [16] }),
    ),
  ),
  maxReplicaMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
      v.description(
        'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
      ),
      v.metadata({ examples: [120] }),
    ),
  ),
  numReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        'Fixed replica count for vertical autoscaling (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas.',
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
  minReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  maxReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
  idleScaling: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
      ),
    ),
  ),
  idleTimeoutMinutes: v.optional(
    v.pipe(
      v.number(),
      v.description('Set minimum idling timeout (in minutes). Must be >= 5 minutes.'),
    ),
  ),
  isReadonly: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
      ),
    ),
  ),
  dataWarehouseId: v.optional(
    v.pipe(v.string(), v.description('Data warehouse containing this service')),
  ),
  backupId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Optional backup ID used as an initial state for the new service. When used the region and the tier of the new instance must be the same as the values of the original instance. If the backup is stored in your organization's own bucket, `backupEncryptionConfig` is required; it must be omitted otherwise.",
      ),
    ),
  ),
  backupEncryptionConfig: v.optional(BackupEncryptionConfigSchema),
  privateEndpointIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'DEPRECATED. To associate the service with private endpoints, first create the service, then use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field to modify private endpoints.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  privatePreviewTermsChecked: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Accept the private preview terms and conditions. It is only needed when creating the first service in the organization in case of a private preview',
      ),
    ),
  ),
  releaseChannel: v.optional(
    v.pipe(
      v.picklist(['slow', 'default', 'fast']),
      v.description(
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
      ),
    ),
  ),
  byocId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
      ),
    ),
  ),
  hasTransparentDataEncryption: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
      ),
    ),
  ),
  endpoints: v.optional(
    v.pipe(
      v.array(ServiceEndpointChangeSchema),
      v.description('List of service endpoints to enable or disable'),
    ),
  ),
  profile: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization. Creating a 'v2-default' service needs Gen 2 enabled for the organization and included in its plan (SCALE or ENTERPRISE) or settings, an AWS region where Gen 2 is available, and no byocId (BYOC infrastructure is not supported). Gen 2 services use a fixed size: minReplicaMemoryGb must equal maxReplicaMemoryGb and the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas). Gen 2 services cannot idle: send idleScaling as false, since it defaults to true.",
      ),
    ),
  ),
  complianceType: v.optional(
    v.pipe(
      v.picklist(['hipaa', 'pci']),
      v.description('Type of regulatory compliance for service.'),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.pipe(v.array(ResourceTagsV1Schema), v.maxLength(50)),
      v.description('Tags associated with the service.'),
    ),
  ),
  enableCoreDumps: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Enables the underlying infra for collecting core dumps. Default is enabled.'),
    ),
  ),
  deletionProtection: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Default is false. Setting it to true requires the `control-plane:service:delete` permission granted for all services in the organization (not service by service), in addition to `control-plane:organization:create-service`.',
      ),
    ),
  ),
})

export type ServicePostRequest = v.InferOutput<typeof ServicePostRequestSchema>

export const ServicePatchRequestSchema = v.partial(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description(
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
      ),
    ),
    ipAccessList: IpAccessListPatchSchema,
    privateEndpointIds: InstancePrivateEndpointsPatchSchema,
    releaseChannel: v.pipe(
      v.picklist(['slow', 'default', 'fast']),
      v.description(
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel. All services in a warehouse share one release channel, so changing it on one service changes it for all of them. Changing it through a secondary service also requires the `control-plane:service:manage` permission on the warehouse's primary service.",
      ),
    ),
    endpoints: v.pipe(
      v.array(ServiceEndpointChangeSchema),
      v.description('List of service endpoints to change'),
    ),
    transparentDataEncryptionKeyId: v.pipe(
      v.string(),
      v.description('The id of the key to rotate'),
    ),
    tags: InstanceTagsPatchSchema,
    enableCoreDumps: v.pipe(
      v.boolean(),
      v.description('If true, the underlying infra is enabled for collecting core dumps.'),
    ),
    deletionProtection: v.pipe(
      v.boolean(),
      v.description(
        "When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Changing it in either direction requires the `control-plane:service:delete` permission on the service, in addition to `control-plane:service:manage`; sending the current value changes nothing and needs no extra permission. ClickStack services can't be updated through the API; manage their deletion protection in the console.",
      ),
    ),
  }),
)

export type ServicePatchRequest = v.InferOutput<typeof ServicePatchRequestSchema>

export const ServiceStatePatchRequestSchema = v.object({
  command: v.pipe(
    v.picklist(['start', 'stop', 'awake']),
    v.description("Command to change the state: 'start', 'stop', 'awake'."),
  ),
})

export type ServiceStatePatchRequest = v.InferOutput<typeof ServiceStatePatchRequestSchema>

export const ServiceScalingPatchRequestSchema = v.partial(
  v.object({
    minTotalMemoryGb: v.pipe(
      v.pipe(v.number(), v.minValue(24), v.maxValue(1068), v.multipleOf(12)),
      v.description(
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      ),
      v.metadata({ examples: [48], deprecated: true }),
    ),
    maxTotalMemoryGb: v.pipe(
      v.pipe(v.number(), v.minValue(24), v.maxValue(1068), v.multipleOf(12)),
      v.description(
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      ),
      v.metadata({ examples: [360], deprecated: true }),
    ),
    numReplicas: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers.",
      ),
      v.metadata({ examples: [3] }),
    ),
    idleScaling: v.pipe(
      v.boolean(),
      v.description(
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
      ),
    ),
    idleTimeoutMinutes: v.pipe(
      v.number(),
      v.description('Set minimum idling timeout (in minutes). Must be >= 5 minutes.'),
    ),
  }),
)

export type ServiceScalingPatchRequest = v.InferOutput<typeof ServiceScalingPatchRequestSchema>

export const ServiceScalingPatchResponseSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique service ID.'),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description(
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
      ),
    ),
  ),
  provider: v.optional(
    v.pipe(v.picklist(['aws', 'gcp', 'azure']), v.description('Cloud provider')),
  ),
  region: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Service region.'),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Current state of the service.'),
    ),
  ),
  clickhouseVersion: v.optional(
    v.pipe(v.string(), v.description('ClickHouse version of the service.')),
  ),
  endpoints: v.optional(
    v.pipe(v.array(ServiceEndpointSchema), v.description('List of all service endpoints.')),
  ),
  tier: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production', 'dedicated_high_mem', 'dedicated_high_cpu', 'dedicated_standard', 'dedicated_standard_n2d_standard_4', 'dedicated_standard_n2d_standard_8', 'dedicated_standard_n2d_standard_32', 'dedicated_standard_n2d_standard_128', 'dedicated_standard_n2d_standard_32_16SSD', 'dedicated_standard_n2d_standard_64_24SSD'. Production services scale, Development are fixed size. Azure services don't support Development tier",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  minTotalMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(24), v.maxValue(1068), v.multipleOf(12)),
      v.description(
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      ),
      v.metadata({ examples: [48], deprecated: true }),
    ),
  ),
  maxTotalMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(24), v.maxValue(1068), v.multipleOf(12)),
      v.description(
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      ),
      v.metadata({ examples: [360], deprecated: true }),
    ),
  ),
  minReplicaMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
      v.description(
        "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales).",
      ),
      v.metadata({ examples: [16] }),
    ),
  ),
  maxReplicaMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
      v.description(
        "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales).",
      ),
      v.metadata({ examples: [120] }),
    ),
  ),
  numReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers. Present only when the service uses vertical autoscaling. For horizontal autoscaling, use minReplicas and maxReplicas instead.",
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
  minReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        'Minimum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  maxReplicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        'Maximum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
  autoscalingMode: v.pipe(
    v.picklist(['vertical', 'horizontal']),
    v.description(
      'Configured autoscaling mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory. This is the baseline configuration; the mode currently applied (which may differ while a schedule entry is active) is currentScaling.effectiveAutoscalingMode.',
    ),
    v.metadata({ examples: ['vertical'] }),
  ),
  replicaMemoryGb: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
      v.description(
        'Fixed memory per replica in Gb for horizontal autoscaling. Present only when the service uses horizontal autoscaling. Must be a multiple of 4, at least 8 Gb, and at most 120 Gb for non paid services or 356 Gb for paid services.',
      ),
      v.metadata({ examples: [32] }),
    ),
  ),
  idleScaling: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
      ),
    ),
  ),
  idleTimeoutMinutes: v.optional(
    v.pipe(
      v.number(),
      v.description('Set minimum idling timeout (in minutes). Must be >= 5 minutes.'),
    ),
  ),
  ipAccessList: v.optional(
    v.pipe(
      v.array(IpAccessListEntrySchema),
      v.description('List of IP addresses allowed to access the service'),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service creation timestamp. ISO-8601.'),
    ),
  ),
  encryptionKey: v.optional(
    v.pipe(v.string(), v.description('Optional customer provided disk encryption key')),
  ),
  encryptionAssumedRoleIdentifier: v.optional(
    v.pipe(v.string(), v.description('Optional role to use for disk encryption')),
  ),
  iamRole: v.optional(
    v.pipe(v.string(), v.description('IAM role used for accessing objects in s3')),
  ),
  privateEndpointIds: v.optional(
    v.pipe(v.array(v.string()), v.description('List of private endpoints')),
  ),
  availablePrivateEndpointIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('List of available private endpoints ids that can be attached to the service'),
    ),
  ),
  dataWarehouseId: v.optional(
    v.pipe(v.string(), v.description('Data warehouse containing this service')),
  ),
  isPrimary: v.optional(
    v.pipe(
      v.boolean(),
      v.description('True if this service is the primary service in the data warehouse'),
    ),
  ),
  isReadonly: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
      ),
    ),
  ),
  releaseChannel: v.optional(
    v.pipe(
      v.picklist(['slow', 'default', 'fast']),
      v.description(
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
      ),
    ),
  ),
  byocId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
      ),
    ),
  ),
  hasTransparentDataEncryption: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
      ),
    ),
  ),
  profile: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization.",
      ),
    ),
  ),
  transparentDataEncryptionKeyId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the Transparent Data Encryption key used for the service. This is only available if hasTransparentDataEncryption is true.',
      ),
    ),
  ),
  encryptionRoleId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the IAM role used for encryption. This is only available if hasTransparentDataEncryption is true.',
      ),
    ),
  ),
  complianceType: v.optional(
    v.pipe(
      v.picklist(['hipaa', 'pci']),
      v.description('Type of regulatory compliance for service.'),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.pipe(v.array(ResourceTagsV1Schema), v.maxLength(50)),
      v.description('Tags associated with the service.'),
    ),
  ),
  enableCoreDumps: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "True if the service's underline infra is enabled for collecting core dumps. This is an experimental feature",
      ),
    ),
  ),
  deletionProtection: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off.',
      ),
    ),
  ),
  scalingSchedule: v.optional(ScalingScheduleSchema),
  currentScaling: CurrentScalingSchema,
})

export type ServiceScalingPatchResponse = v.InferOutput<typeof ServiceScalingPatchResponseSchema>

export const ServiceReplicaScalingPatchRequestSchema = v.partial(
  v.object({
    minReplicaMemoryGb: v.pipe(
      v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
      v.description(
        "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal.",
      ),
      v.metadata({ examples: [16] }),
    ),
    maxReplicaMemoryGb: v.pipe(
      v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
      v.description(
        "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal.",
      ),
      v.metadata({ examples: [120] }),
    ),
    autoscalingMode: v.pipe(
      v.picklist(['vertical', 'horizontal']),
      v.description(
        'Target autoscaling mode. Omit to keep the service on its current mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Switching to horizontal requires the feature to be enabled for the organization.',
      ),
      v.metadata({ examples: ['vertical'] }),
    ),
    numReplicas: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        'Fixed replica count for vertical autoscaling (autoscalingMode "vertical"). Mutually exclusive with minReplicas/maxReplicas. When switching to vertical (autoscalingMode "vertical") with numReplicas and no memory, the service\'s stored baseline per-replica memory is kept as the new vertical range.',
      ),
      v.metadata({ examples: [3] }),
    ),
    minReplicas: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
      ),
      v.metadata({ examples: [1] }),
    ),
    maxReplicas: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
      v.description(
        'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
      ),
      v.metadata({ examples: [5] }),
    ),
    idleScaling: v.pipe(
      v.boolean(),
      v.description(
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
      ),
    ),
    idleTimeoutMinutes: v.pipe(
      v.number(),
      v.description('Set minimum idling timeout (in minutes). Must be >= 5 minutes.'),
    ),
    profile: v.pipe(
      v.string(),
      v.description(
        "Custom instance profile. Omit to leave the current profile unchanged. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. A BYOC profile (e.g. 'v1-standard-byoc-16') is a pin: minReplicaMemoryGb and maxReplicaMemoryGb must both be sent and equal that profile's memory size, and a memory range cannot be combined with it. To move a pinned BYOC service to a memory range, send the range without a profile, or with 'v1-default'. A non-BYOC custom profile other than v2-default cannot be combined with a memory change; send the profile alone to change only the name. The profile cannot switch a service between Gen 1 and Gen 2 hardware (to or from 'v2-default'): the request is rejected with a 400 error; contact support to move it. While a schedule entry is active the new profile is stored on the schedule base config and the running service keeps the entry profile until the window ends. Use the serviceProfiles endpoint to list the profiles available to the organization.",
      ),
    ),
  }),
)

export type ServiceReplicaScalingPatchRequest = v.InferOutput<
  typeof ServiceReplicaScalingPatchRequestSchema
>

export const ServicePasswordPatchResponseSchema = v.partial(
  v.object({
    password: v.pipe(
      v.string(),
      v.description(
        "New service password. Provided only if there was no 'newPasswordHash' in the request",
      ),
    ),
  }),
)

export type ServicePasswordPatchResponse = v.InferOutput<typeof ServicePasswordPatchResponseSchema>

export const ServicePasswordPatchRequestSchema = v.partial(
  v.object({
    newPasswordHash: v.pipe(
      v.string(),
      v.description(
        'Optional password hash. Used to avoid password transmission over network. If not provided a new password is generated and is provided in the response. Otherwise this hash is used. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
      ),
    ),
    newDoubleSha1Hash: v.pipe(
      v.string(),
      v.description(
        "Optional double SHA1 password hash for MySQL protocol. If newPasswordHash is not provided this key will be ignored and the generated password will be used. Algorithm: echo -n \"yourpassword\" | sha1sum | tr -d '-' | xxd -r -p | sha1sum | tr -d '-'",
      ),
    ),
  }),
)

export type ServicePasswordPatchRequest = v.InferOutput<typeof ServicePasswordPatchRequestSchema>

export const ServicPrivateEndpointePostRequestSchema = v.object({
  id: v.pipe(v.string(), v.description('Private endpoint identifier')),
  description: v.optional(v.pipe(v.string(), v.description('Description of private endpoint'))),
})

export type ServicPrivateEndpointePostRequest = v.InferOutput<
  typeof ServicPrivateEndpointePostRequestSchema
>

export const ServiceClickhouseSettingsPatchRequestSchema = v.object({
  settings: ServiceClickhouseSettingsMapSchema,
})

export type ServiceClickhouseSettingsPatchRequest = v.InferOutput<
  typeof ServiceClickhouseSettingsPatchRequestSchema
>

export const BackupConfigurationPatchRequestSchema = v.partial(
  v.object({
    backupPeriodInHours: v.pipe(
      v.nullable(v.number()),
      v.description('The interval in hours between each backup.'),
    ),
    backupRetentionPeriodInHours: v.pipe(
      v.nullable(v.number()),
      v.description(
        'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
      ),
    ),
    backupStartTime: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
      ),
    ),
  }),
)

export type BackupConfigurationPatchRequest = v.InferOutput<
  typeof BackupConfigurationPatchRequestSchema
>

export const SnapshotConfigurationPatchRequestSchema = v.partial(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether scheduled snapshots are enabled for the service.'),
    ),
    gap: v.pipe(
      v.number(),
      v.description(
        'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
      ),
    ),
    timeFrame: v.pipe(
      v.number(),
      v.description(
        'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
      ),
    ),
  }),
)

export type SnapshotConfigurationPatchRequest = v.InferOutput<
  typeof SnapshotConfigurationPatchRequestSchema
>

export const ApiKeyPostResponseSchema = v.partial(
  v.object({
    key: ApiKeySchema,
    keyId: v.pipe(
      v.string(),
      v.description("Generated key ID. Provided only if there was no 'hashData' in the request."),
    ),
    keySecret: v.pipe(
      v.string(),
      v.description(
        "Generated key secret. Provided only if there was no 'hashData' in the request.",
      ),
    ),
  }),
)

export type ApiKeyPostResponse = v.InferOutput<typeof ApiKeyPostResponseSchema>

export const ApiKeyPostRequestSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the key.')),
  expireAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
      ),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        "Initial state of the key: 'enabled', 'disabled'. If not provided the new key will be 'enabled'.",
      ),
    ),
  ),
  hashData: v.optional(ApiKeyHashDataSchema),
  roles: v.optional(
    v.pipe(
      v.array(v.picklist(['admin', 'developer', 'query_endpoints'])),
      v.description(
        'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key. Contains at least 1 element.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  assignedRoleIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Array of role UUIDs to assign to the API key'),
    ),
  ),
  ipAccessList: v.optional(
    v.pipe(
      v.array(IpAccessListEntrySchema),
      v.description('List of IP addresses allowed to access the API using this key'),
    ),
  ),
})

export type ApiKeyPostRequest = v.InferOutput<typeof ApiKeyPostRequestSchema>

export const ApiKeyPatchRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the key')),
    roles: v.pipe(
      v.array(v.picklist(['admin', 'developer', 'query_endpoints'])),
      v.description(
        'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key.',
      ),
      v.metadata({ deprecated: true }),
    ),
    assignedRoleIds: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Array of role UUIDs to assign to the API key'),
    ),
    expireAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Timestamp the key expires. If `null` or is empty the key never expires. ISO-8601.',
      ),
    ),
    state: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description("State of the key: 'enabled', 'disabled'."),
    ),
    ipAccessList: v.pipe(
      v.array(IpAccessListEntrySchema),
      v.description('List of IP addresses allowed to access the API using this key'),
    ),
  }),
)

export type ApiKeyPatchRequest = v.InferOutput<typeof ApiKeyPatchRequestSchema>

export const MemberPatchRequestSchema = v.partial(
  v.object({
    role: v.pipe(
      v.picklist(['admin', 'developer']),
      v.description(
        'DEPRECATED. Use `assignedRoleIds` instead. Role of the member in the organization.',
      ),
      v.metadata({ deprecated: true }),
    ),
    assignedRoleIds: v.pipe(
      v.array(v.string()),
      v.description('List of role IDs to assign to the member'),
    ),
  }),
)

export type MemberPatchRequest = v.InferOutput<typeof MemberPatchRequestSchema>

export const InvitationPostRequestSchema = v.object({
  email: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description(
      'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
    ),
  ),
  role: v.optional(
    v.pipe(
      v.picklist(['admin', 'developer']),
      v.description(
        'DEPRECATED. Use `assignedRoleIds` instead. Role to assign to the invited user in the organization.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  assignedRoleIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'List of role IDs to assign to the invited user when they accept the invitation',
      ),
    ),
  ),
})

export type InvitationPostRequest = v.InferOutput<typeof InvitationPostRequestSchema>

export const MemberNotificationSettingsPatchRequestSchema = v.object({
  rules: v.pipe(
    v.pipe(v.array(NotificationSettingRuleSchema), v.minLength(1), v.maxLength(100)),
    v.description('Rules to apply. Every rule is applied, in the order given.'),
  ),
})

export type MemberNotificationSettingsPatchRequest = v.InferOutput<
  typeof MemberNotificationSettingsPatchRequestSchema
>

export const ClickPipePostRequestSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the ClickPipe.')),
  source: ClickPipePostSourceSchema,
  destination: ClickPipeMutateDestinationSchema,
  fieldMappings: v.optional(
    v.pipe(
      v.array(ClickPipeFieldMappingSchema),
      v.description(
        'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
      ),
    ),
  ),
  scaling: v.optional(ClickPipeScalingSchema),
  settings: v.optional(ClickPipeSettingsPutRequestSchema),
  startPaused: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Create the ClickPipe in the Stopped state instead of starting ingestion immediately. Start it later with the state endpoint. Not supported for database ClickPipes.',
      ),
    ),
  ),
})

export type ClickPipePostRequest = v.InferOutput<typeof ClickPipePostRequestSchema>

export const ClickPipeSchemaDiscoveryRequestSchema = v.object({
  source: ClickPipeSchemaDiscoverySourceSchema,
})

export type ClickPipeSchemaDiscoveryRequest = v.InferOutput<
  typeof ClickPipeSchemaDiscoveryRequestSchema
>

export const ClickPipePatchRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the ClickPipe.')),
    source: ClickPipePatchSourceSchema,
    destination: ClickPipePatchDestinationSchema,
    fieldMappings: v.pipe(
      v.array(ClickPipeFieldMappingSchema),
      v.description(
        'Field mappings of the ClickPipe. This will not update the table schema, only the ClickPipe configuration.',
      ),
    ),
    settings: ClickPipeSettingsPutRequestSchema,
  }),
)

export type ClickPipePatchRequest = v.InferOutput<typeof ClickPipePatchRequestSchema>

export const ClickPipeScalingPatchRequestSchema = v.partial(
  v.object({
    replicas: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(40)),
      v.description('Number of replicas to scale to. Use to scale Kafka pipes.'),
    ),
    concurrency: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(34)),
      v.description('Number of concurrency to scale to. Use to scale S3 pipes.'),
      v.metadata({ deprecated: true }),
    ),
    replicaCpuMillicores: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(125), v.maxValue(2000)),
      v.description('CPU in millicores for each replica. Use to scale streaming pipes.'),
    ),
    replicaMemoryGb: v.pipe(
      v.pipe(v.number(), v.minValue(0.5), v.maxValue(8)),
      v.description('Memory in GB for each replica. Use to scale streaming pipes.'),
    ),
  }),
)

export type ClickPipeScalingPatchRequest = v.InferOutput<typeof ClickPipeScalingPatchRequestSchema>

export const ClickPipeStatePatchRequestSchema = v.object({
  command: v.pipe(
    v.picklist(['start', 'stop', 'resync']),
    v.description("Command to change the state: 'start', 'stop', 'resync'."),
  ),
})

export type ClickPipeStatePatchRequest = v.InferOutput<typeof ClickPipeStatePatchRequestSchema>

export const ClickPipesCdcScalingPatchRequestSchema = v.partial(
  v.object({
    replicaCpuMillicores: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1000), v.maxValue(32000), v.multipleOf(1000)),
      v.description('CPU in millicores for DB ClickPipes.'),
      v.metadata({ examples: [2000] }),
    ),
    replicaMemoryGb: v.pipe(
      v.pipe(v.number(), v.minValue(4), v.maxValue(128), v.multipleOf(4)),
      v.description('Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.'),
      v.metadata({ examples: [8] }),
    ),
  }),
)

export type ClickPipesCdcScalingPatchRequest = v.InferOutput<
  typeof ClickPipesCdcScalingPatchRequestSchema
>

export const ByocInfrastructurePostRequestSchema = v.object({
  regionId: v.pipe(
    v.picklist([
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
    ]),
    v.description('Region in which the BYOC infrastructure will be located'),
  ),
  accountId: v.pipe(
    v.string(),
    v.description(
      'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
    ),
    v.metadata({ examples: ['123456789012'] }),
  ),
  availabilityZoneSuffixes: v.optional(
    v.pipe(
      v.array(v.picklist(['a', 'b', 'c', 'd', 'e', 'f'])),
      v.description('List of availability zone suffixes'),
    ),
  ),
  vpcCidrRange: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
      ),
      v.metadata({ examples: ['10.0.0.0/16'] }),
    ),
  ),
  externalId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
      ),
      v.metadata({ examples: ['ch-0a1b2c3d4e5f6789'] }),
    ),
  ),
  tenantId: v.optional(
    v.pipe(
      v.string(),
      v.description('Azure only (required for Azure regions): Entra tenant ID of the subscription'),
    ),
  ),
  servicePrincipalClientId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
      ),
    ),
  ),
  vpcId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
      ),
      v.metadata({ examples: ['vpc-0abc1234def567890'] }),
    ),
  ),
  privateSubnetIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
      ),
    ),
  ),
  publicSubnetIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('AWS BYO-VPC only: public subnet IDs (at most 6 entries)'),
    ),
  ),
  gcpPodCidrRangeNames: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
      ),
    ),
  ),
  gcpSharedVpcHostProjectId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
      ),
    ),
  ),
  tags: v.optional(ByocInfrastructureTagsSchema),
  accessModel: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
      ),
    ),
  ),
  restrictedFacts: v.optional(ByocRestrictedFactsSchema),
  displayName: v.optional(
    v.pipe(v.string(), v.description('Human readable name for infrastructure')),
  ),
})

export type ByocInfrastructurePostRequest = v.InferOutput<
  typeof ByocInfrastructurePostRequestSchema
>

export const ByocInfrastructureValidatePostRequestSchema = v.object({
  regionId: v.pipe(
    v.picklist([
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
    ]),
    v.description('Region in which the BYOC infrastructure will be located'),
  ),
  accountId: v.pipe(
    v.string(),
    v.description(
      'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
    ),
    v.metadata({ examples: ['123456789012'] }),
  ),
  availabilityZoneSuffixes: v.optional(
    v.pipe(
      v.array(v.picklist(['a', 'b', 'c', 'd', 'e', 'f'])),
      v.description('List of availability zone suffixes'),
    ),
  ),
  vpcCidrRange: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
      ),
      v.metadata({ examples: ['10.0.0.0/16'] }),
    ),
  ),
  externalId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
      ),
      v.metadata({ examples: ['ch-0a1b2c3d4e5f6789'] }),
    ),
  ),
  tenantId: v.optional(
    v.pipe(
      v.string(),
      v.description('Azure only (required for Azure regions): Entra tenant ID of the subscription'),
    ),
  ),
  servicePrincipalClientId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
      ),
    ),
  ),
  vpcId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
      ),
      v.metadata({ examples: ['vpc-0abc1234def567890'] }),
    ),
  ),
  privateSubnetIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
      ),
    ),
  ),
  publicSubnetIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('AWS BYO-VPC only: public subnet IDs (at most 6 entries)'),
    ),
  ),
  gcpPodCidrRangeNames: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
      ),
    ),
  ),
  gcpSharedVpcHostProjectId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
      ),
    ),
  ),
  tags: v.optional(ByocInfrastructureTagsSchema),
  accessModel: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
      ),
    ),
  ),
  restrictedFacts: v.optional(ByocRestrictedFactsSchema),
})

export type ByocInfrastructureValidatePostRequest = v.InferOutput<
  typeof ByocInfrastructureValidatePostRequestSchema
>

export const ByocInfrastructureEnrollmentTokenPostRequestSchema = v.partial(
  v.object({
    ttlSeconds: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(3600), v.maxValue(86400)),
      v.description(
        'Lifetime of the token in seconds: whole minutes between 3600 and 86400. Omitted: four hours',
      ),
    ),
  }),
)

export type ByocInfrastructureEnrollmentTokenPostRequest = v.InferOutput<
  typeof ByocInfrastructureEnrollmentTokenPostRequestSchema
>

export const ByocInfrastructurePatchRequestSchema = v.partial(
  v.object({
    displayName: v.pipe(v.string(), v.description('Human readable name for infrastructure object')),
    enablePrivateLink: v.pipe(
      v.boolean(),
      v.description(
        'Enable or disable private link connectivity on the infrastructure. Disabling is rejected while any service in the organization has active private endpoints',
      ),
    ),
    gcpPscSubnetId: v.pipe(
      v.string(),
      v.description(
        'GCP BYO-VPC only: customer-provided Private Service Connect NAT subnet name required to enable private link. Only accepted together with `enablePrivateLink: true`',
      ),
    ),
    enablePrivateLoadBalancer: v.pipe(
      v.boolean(),
      v.description('Enable or disable the private (internal) load balancer of the infrastructure'),
    ),
    enablePublicLoadBalancer: v.pipe(
      v.boolean(),
      v.description(
        'Enable or disable the public (internet-facing) load balancer of the infrastructure',
      ),
    ),
    tags: ByocInfrastructureTagsSchema,
  }),
)

export type ByocInfrastructurePatchRequest = v.InferOutput<
  typeof ByocInfrastructurePatchRequestSchema
>

export const PublicQueryApiEndpointRequestSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.regex(/\S/), v.minCodePoints(1)),
    v.description('Name of the Query API endpoint.'),
  ),
  sql: v.pipe(
    v.pipe(v.string(), v.regex(/\S/), v.maxCodePoints(4194304)),
    v.description('SQL executed by the endpoint.'),
  ),
  database: v.pipe(
    v.pipe(v.string(), v.regex(/\S/)),
    v.description('Database used by the Query API endpoint.'),
  ),
  parameters: v.pipe(
    v.optional(v.record(v.string(), v.string()), {}),
    v.description('Default query parameters.'),
  ),
  apiKeyIds: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
      ),
      v.minLength(1),
    ),
    v.description('API key IDs allowed to call the endpoint.'),
  ),
  roles: v.pipe(
    v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
    v.description('Database roles used by the endpoint.'),
  ),
  allowedOrigins: v.pipe(
    v.optional(v.array(v.string()), []),
    v.description('Origins allowed by the endpoint CORS policy.'),
  ),
})

export type PublicQueryApiEndpointRequest = v.InferOutput<
  typeof PublicQueryApiEndpointRequestSchema
>

export const PublicSavedQueryRequestSchema = v.object({
  name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Name of the saved query.')),
  sql: v.pipe(v.pipe(v.string(), v.maxCodePoints(4194304)), v.description('Saved SQL query.')),
  database: v.pipe(v.string(), v.description('Database used by the saved query.')),
  parameters: v.pipe(
    v.optional(v.record(v.string(), v.string()), {}),
    v.description('Default query parameters.'),
  ),
})

export type PublicSavedQueryRequest = v.InferOutput<typeof PublicSavedQueryRequestSchema>

export const UdfArgumentSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
    v.description('Name of the argument. Required for Native and JSONEachRow formats.'),
  ),
  type: v.pipe(v.string(), v.description('ClickHouse data type of the argument.')),
})

export type UdfArgument = v.InferOutput<typeof UdfArgumentSchema>

export const UdfCreateRequestSchema = v.union([
  v.object({
    uploadId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Identifier of the uploaded source archive.'),
    ),
    runtime: v.picklist(['python3.11', 'native']),
    arguments: v.array(UdfArgumentSchema),
    returnType: v.string(),
    returnName: v.optional(
      v.union([v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)), v.null()]),
      null,
    ),
    commandReadTimeout: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10000),
    commandWriteTimeout: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10000),
    memoryLimitMib: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1048576)), v.null()]),
      null,
    ),
    sendChunkHeader: v.optional(v.boolean(), false),
    deterministic: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
      ),
    ),
    format: v.optional(v.string(), 'TabSeparated'),
    sandboxType: v.optional(v.picklist(['basic', 'netenable']), 'basic'),
    type: v.literal('executable'),
    poolSize: v.pipe(
      v.optional(v.union([v.null()]), null),
      v.description('Always null — an executable UDF has no command pool.'),
    ),
    maxCommandExecutionTime: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()]),
      10,
    ),
    functionName: v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/), v.maxCodePoints(64)),
  }),
  v.object({
    uploadId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Identifier of the uploaded source archive.'),
    ),
    runtime: v.picklist(['python3.11', 'native']),
    arguments: v.array(UdfArgumentSchema),
    returnType: v.string(),
    returnName: v.optional(
      v.union([v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)), v.null()]),
      null,
    ),
    commandReadTimeout: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10000),
    commandWriteTimeout: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10000),
    memoryLimitMib: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1048576)), v.null()]),
      null,
    ),
    sendChunkHeader: v.optional(v.boolean(), false),
    deterministic: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
      ),
    ),
    format: v.optional(v.string(), 'TabSeparated'),
    sandboxType: v.optional(v.picklist(['basic', 'netenable']), 'basic'),
    type: v.literal('executable_pool'),
    poolSize: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 3),
    maxCommandExecutionTime: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10),
    functionName: v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/), v.maxCodePoints(64)),
  }),
])

export type UdfCreateRequest = v.InferOutput<typeof UdfCreateRequestSchema>

export const UdfVersionCreateRequestSchema = v.union([
  v.object({
    uploadId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Identifier of the uploaded source archive.'),
    ),
    runtime: v.picklist(['python3.11', 'native']),
    arguments: v.array(UdfArgumentSchema),
    returnType: v.string(),
    returnName: v.optional(
      v.union([v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)), v.null()]),
      null,
    ),
    commandReadTimeout: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10000),
    commandWriteTimeout: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10000),
    memoryLimitMib: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1048576)), v.null()]),
      null,
    ),
    sendChunkHeader: v.optional(v.boolean(), false),
    deterministic: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
      ),
    ),
    format: v.optional(v.string(), 'TabSeparated'),
    sandboxType: v.optional(v.picklist(['basic', 'netenable']), 'basic'),
    type: v.literal('executable'),
    poolSize: v.pipe(
      v.optional(v.union([v.null()]), null),
      v.description('Always null — an executable UDF has no command pool.'),
    ),
    maxCommandExecutionTime: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()]),
      10,
    ),
  }),
  v.object({
    uploadId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Identifier of the uploaded source archive.'),
    ),
    runtime: v.picklist(['python3.11', 'native']),
    arguments: v.array(UdfArgumentSchema),
    returnType: v.string(),
    returnName: v.optional(
      v.union([v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)), v.null()]),
      null,
    ),
    commandReadTimeout: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10000),
    commandWriteTimeout: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10000),
    memoryLimitMib: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1048576)), v.null()]),
      null,
    ),
    sendChunkHeader: v.optional(v.boolean(), false),
    deterministic: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
      ),
    ),
    format: v.optional(v.string(), 'TabSeparated'),
    sandboxType: v.optional(v.picklist(['basic', 'netenable']), 'basic'),
    type: v.literal('executable_pool'),
    poolSize: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 3),
    maxCommandExecutionTime: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10),
  }),
])

export type UdfVersionCreateRequest = v.InferOutput<typeof UdfVersionCreateRequestSchema>

export const PublicQueryApiEndpointListItemSchema = v.strictObject({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ),
    v.description('Unique ID of the Query API endpoint.'),
  ),
  name: v.pipe(v.string(), v.description('Name of the Query API endpoint.')),
  database: v.pipe(v.string(), v.description('Database used by the Query API endpoint.')),
  apiKeyIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
    ),
    v.description('API key IDs allowed to call the endpoint.'),
  ),
  roles: v.pipe(v.array(v.string()), v.description('Database roles used by the endpoint.')),
  allowedOrigins: v.pipe(
    v.array(v.string()),
    v.description('Origins allowed by the endpoint CORS policy.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('Public URL used to execute the endpoint.'),
    v.metadata({
      examples: ['https://queries.clickhouse.cloud/run/00000000-0000-0000-0000-000000000000'],
    }),
  ),
  ownerType: v.pipe(
    v.picklist(['user', 'queryApiEndpoint']),
    v.description(
      'Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API.',
    ),
  ),
})

export type PublicQueryApiEndpointListItem = v.InferOutput<
  typeof PublicQueryApiEndpointListItemSchema
>

export const PublicQueryApiEndpointSchema = v.strictObject({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ),
    v.description('Unique ID of the Query API endpoint.'),
  ),
  name: v.pipe(v.string(), v.description('Name of the Query API endpoint.')),
  sql: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(4194304)),
    v.description('SQL executed by the endpoint.'),
  ),
  database: v.pipe(v.string(), v.description('Database used by the Query API endpoint.')),
  parameters: v.pipe(v.record(v.string(), v.string()), v.description('Query parameters.')),
  apiKeyIds: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
    ),
    v.description('API key IDs allowed to call the endpoint.'),
  ),
  roles: v.pipe(v.array(v.string()), v.description('Database roles used by the endpoint.')),
  allowedOrigins: v.pipe(
    v.array(v.string()),
    v.description('Origins allowed by the endpoint CORS policy.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('Public URL used to execute the endpoint.'),
    v.metadata({
      examples: ['https://queries.clickhouse.cloud/run/00000000-0000-0000-0000-000000000000'],
    }),
  ),
  ownerType: v.pipe(
    v.picklist(['user', 'queryApiEndpoint']),
    v.description(
      'Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API.',
    ),
  ),
})

export type PublicQueryApiEndpoint = v.InferOutput<typeof PublicQueryApiEndpointSchema>

export const PublicSavedQueryListItemSchema = v.strictObject({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ),
    v.description('Unique ID of the saved query.'),
  ),
  name: v.pipe(v.string(), v.description('Name of the saved query.')),
  database: v.pipe(v.string(), v.description('Database used by the saved query.')),
})

export type PublicSavedQueryListItem = v.InferOutput<typeof PublicSavedQueryListItemSchema>

export const PublicSavedQuerySchema = v.strictObject({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ),
    v.description('Unique ID of the saved query.'),
  ),
  name: v.pipe(v.string(), v.description('Name of the saved query.')),
  sql: v.pipe(v.pipe(v.string(), v.maxCodePoints(4194304)), v.description('Saved SQL query.')),
  database: v.pipe(v.string(), v.description('Database used by the saved query.')),
  parameters: v.pipe(v.record(v.string(), v.string()), v.description('Query parameters.')),
})

export type PublicSavedQuery = v.InferOutput<typeof PublicSavedQuerySchema>

export const UdfUploadSessionSchema = v.strictObject({
  uploadId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ),
    v.description('Identifier of the uploaded source archive.'),
  ),
  uploadUrl: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('Presigned URL for uploading the source archive.'),
  ),
  expiresAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Presigned-URL expiry timestamp.'),
  ),
})

export type UdfUploadSession = v.InferOutput<typeof UdfUploadSessionSchema>

export const UdfArgumentOutputSchema = v.strictObject({
  name: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
    v.description('Name of the argument. Required for Native and JSONEachRow formats.'),
  ),
  type: v.pipe(v.string(), v.description('ClickHouse data type of the argument.')),
})

export type UdfArgumentOutput = v.InferOutput<typeof UdfArgumentOutputSchema>

export const UdfSchema = v.strictObject({
  functionName: v.pipe(
    v.string(),
    v.description('Name of the UDF. Unique within the organization.'),
  ),
  version: v.pipe(
    v.pipe(v.number(), v.integer(), v.gtValue(0)),
    v.description('Version number of the UDF.'),
    v.metadata({ examples: [1] }),
  ),
  status: v.pipe(
    v.picklist(['building', 'error', 'ready']),
    v.description('Build state of this UDF version.'),
  ),
  runtime: v.pipe(
    v.picklist(['python3.11', 'native']),
    v.description('Runtime used to execute the UDF command.'),
  ),
  type: v.pipe(
    v.picklist(['executable', 'executable_pool']),
    v.description('Executable UDF type.'),
  ),
  arguments: v.pipe(
    v.array(UdfArgumentOutputSchema),
    v.description('Arguments passed to the UDF command.'),
  ),
  returnType: v.pipe(v.string(), v.description('ClickHouse data type of the returned value.')),
  returnName: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Name of the returned value, or null when unnamed.'),
  ),
  poolSize: v.pipe(
    v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()]),
    v.description('Command pool size for executable_pool UDFs.'),
  ),
  commandReadTimeout: v.pipe(
    v.pipe(v.number(), v.integer(), v.gtValue(0)),
    v.description('Command stdout read timeout in milliseconds.'),
  ),
  commandWriteTimeout: v.pipe(
    v.pipe(v.number(), v.integer(), v.gtValue(0)),
    v.description('Command stdin write timeout in milliseconds.'),
  ),
  maxCommandExecutionTime: v.pipe(
    v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()]),
    v.description('Maximum command execution time in seconds for executable_pool UDFs.'),
  ),
  memoryLimitMib: v.pipe(
    v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1048576)), v.null()]),
      null,
    ),
    v.description(
      'Maximum memory, in MiB, available to each UDF sandbox process. Null uses the sandbox default.',
    ),
  ),
  sendChunkHeader: v.pipe(
    v.boolean(),
    v.description('Whether ClickHouse sends a row-count chunk header.'),
  ),
  deterministic: v.pipe(
    v.boolean(),
    v.description('Whether ClickHouse may reuse cached query results for this UDF.'),
  ),
  format: v.pipe(v.string(), v.description('Input and output format used by the UDF command.')),
  sandboxType: v.pipe(
    v.picklist(['basic', 'netenable']),
    v.description('Sandbox isolation level.'),
  ),
  sandboxVersion: v.pipe(v.picklist(['v1', 'v2', 'v3']), v.description('Sandbox runtime version.')),
  error: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Build error, or null when no build error is present.'),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation timestamp.'),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last-update timestamp.'),
  ),
})

export type Udf = v.InferOutput<typeof UdfSchema>

export const UdfAttachmentSchema = v.strictObject({
  functionName: v.pipe(v.string(), v.description('Name of the UDF.')),
  serviceId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      ),
    ),
    v.description('ID of the attached service.'),
  ),
  status: v.pipe(
    v.picklist(['deployed', 'deprovisioning', 'error', 'provisioning', 'standby']),
    v.description('Current attachment lifecycle state.'),
  ),
  version: v.pipe(
    v.pipe(v.number(), v.integer(), v.gtValue(0)),
    v.description('Attached UDF version.'),
    v.metadata({ examples: [1] }),
  ),
})

export type UdfAttachment = v.InferOutput<typeof UdfAttachmentSchema>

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
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: WhoamiSchema,
    }),
  ),
})

export const getV1OrganizationsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '250',
      ),
      v.metadata({ default: 250 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(OrganizationSchema),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of results returned in this page.'),
      ),
      nextCursor: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      ),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: OrganizationSchema,
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: OrganizationPatchRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: OrganizationSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPrometheusHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ filtered_metrics: v.string() })),
})

export const getV1OrganizationsOrganizationIdPrometheusDiscoveryHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ filtered_metrics: v.string() })),
  response: v.array(PrometheusDiscoveryTargetGroupSchema),
})

export const getV1OrganizationsOrganizationIdRolesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '250',
      ),
      v.metadata({ default: 250 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(RBACRoleSchema),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of results returned in this page.'),
      ),
      nextCursor: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      ),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdRolesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: RoleCreateRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: RBACRoleSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    roleId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: RBACRoleSchema,
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    roleId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    roleId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: RoleUpdateRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: RBACRoleSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdQuotasHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(OrganizationQuotaSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdQuotasQuotaCodeHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    quotaCode: v.string(),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: OrganizationQuotaSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServiceProfilesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      region_id: v.string(),
      byoc_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(ServiceProfileSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPreviewsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(PublicPreviewSchema),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdPreviewsPreviewIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    previewId: v.string(),
  }),
  json: PublicPreviewPatchRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PublicPreviewSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      filter: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(ServiceSchema),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdServicesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ServicePostRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ServicePostResponseSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ServiceSchema,
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdServicesServiceIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdServicesServiceIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ServicePatchRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ServiceSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: PrivateEndpointConfigSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ServiceQueryAPIEndpointSchema,
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: InstanceServiceQueryApiEndpointsPostRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ServiceQueryAPIEndpointSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdStateHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ServiceStatePatchRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ServiceSchema,
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdServicesServiceIdScalingHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ServiceScalingPatchRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ServiceSchema,
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScalingHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ServiceReplicaScalingPatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ServiceScalingPatchResponseSchema,
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdPasswordHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ServicePasswordPatchRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ServicePasswordPatchResponseSchema,
    }),
  ),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ServicPrivateEndpointePostRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: InstancePrivateEndpointSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdPrometheusHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ filtered_metrics: v.string() })),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ScalingScheduleSchema,
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ScalingSchedulePostRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ScalingScheduleSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: UpgradeWindowSchema,
    }),
  ),
})

export const putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpgradeWindowPutRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: UpgradeWindowSchema,
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(JwtProviderSchema),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: JwtProviderPostRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: JwtProviderSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      jwtProviderName: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: JwtProviderSchema,
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      jwtProviderName: v.string(),
    }),
    json: JwtProviderPutRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: JwtProviderSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      jwtProviderName: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ServiceClickhouseSettingsListSchema,
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ServiceClickhouseSettingsPatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ServiceClickhouseSettingsPatchResponseSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ServiceClickhouseSettingsSchemaSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settingName: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ServiceClickhouseSettingSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settingName: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ServiceClickhouseSettingDeleteResponseSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(BackupSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      backupId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: BackupSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '250',
      ),
      v.metadata({ default: 250 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(SnapshotSchema),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of results returned in this page.'),
      ),
      totalCount: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
      ),
      nextCursor: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      ),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      snapshotId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: SnapshotSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: BackupConfigurationSchema,
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: BackupConfigurationPatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: BackupConfigurationSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: SnapshotConfigurationSchema,
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: SnapshotConfigurationPatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: SnapshotConfigurationSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ReplicaAwareRoutingSchema,
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ReplicaAwareRoutingPatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ReplicaAwareRoutingSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: BackupBucketSchema,
    }),
  ),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: BackupBucketPostRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: BackupBucketSchema,
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler = defineHandler(
  {
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: BackupBucketPatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: BackupBucketSchema,
      }),
    ),
  },
)

export const getV1OrganizationsOrganizationIdKeysHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '250',
      ),
      v.metadata({ default: 250 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(ApiKeySchema),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of results returned in this page.'),
      ),
      totalCount: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
      ),
      nextCursor: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      ),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdKeysHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ApiKeyPostRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ApiKeyPostResponseSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdKeysKeyIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    keyId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ApiKeySchema,
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdKeysKeyIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    keyId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdKeysKeyIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    keyId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ApiKeyPatchRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ApiKeySchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdMembersHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(MemberSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: MemberSchema,
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: MemberPatchRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: MemberSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(InvitationSchema),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: InvitationPostRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: InvitationSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    invitationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: InvitationSchema,
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    invitationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdActivitiesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      from_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(ActivitySchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdActivitiesActivityIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    activityId: v.string(),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ActivitySchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdNotificationsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    cursor: v.optional(v.string()),
    severity: v.optional(v.pipe(v.string(), v.metadata({ examples: ['warning'] }))),
    type: v.optional(v.string()),
    resource_id: v.optional(v.string()),
    resource_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['service'] }))),
    from_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2026-10-01T00:00:00Z'] }),
      ),
    ),
    to_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2026-10-08T00:00:00Z'] }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(NotificationSchema),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of results returned in this page.'),
      ),
      nextCursor: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      ),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdNotificationTypesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(NotificationTypeSchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    query: v.object({
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      cursor: v.optional(v.string()),
      type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['service_backup_failed'] }))),
      resource_id: v.optional(v.string()),
      resource_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['service'] }))),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: v.array(NotificationSettingSchema),
        limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum number of results returned in this page.'),
        ),
        nextCursor: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          ),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: MemberNotificationSettingsPatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: MemberNotificationSettingsPatchResponseSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdUsageCostHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    from_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    to_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    filter: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: UsageCostSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdInferenceUsageCostHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    from_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    to_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: InferenceUsageCostSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdActiveBalancesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ActiveBalancesSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdCreditBalancesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: CreditBalancesSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      cursor: v.string(),
    }),
  ),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(ClickPipeSchema),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of results returned in this page.'),
      ),
      totalCount: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
      ),
      nextCursor: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      ),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    serviceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ClickPipePostRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ClickPipeSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickPipesServiceContextSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickPipeId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickPipeSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickPipeId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickPipeId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickPipePatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickPipeSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickPipeId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickPipeSettingsSchema,
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickPipeId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickPipeSettingsPutRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickPipeSettingsSchema,
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscoveryHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickPipeSchemaDiscoveryRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickPipeSchemaDiscoveryResponseSchema,
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScalingHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickPipeId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickPipeScalingPatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickPipeSchema,
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdStateHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickPipeId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickPipeStatePatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickPipeSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickPipesCdcScalingSchema,
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickPipesCdcScalingPatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickPipesCdcScalingSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: v.array(ClickStackDashboardResponseSchema),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickStackCreateDashboardRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackDashboardResponseSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackDashboardId: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackDashboardResponseSchema,
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackDashboardId: v.string(),
    }),
    json: ClickStackUpdateDashboardRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackDashboardResponseSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackDashboardId: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidateHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickStackCreateDashboardRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackValidateDashboardResponseSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    query: v.object({
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          '1000',
        ),
        v.metadata({ default: 1000 }),
      ),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      tag: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(32))),
          v.maxLength(50),
        ),
      ),
      search: v.optional(v.pipe(v.string(), v.maxCodePoints(512))),
      source: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['saved_search', 'tile', 'inline'])),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING'])),
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: v.array(ClickStackAlertResponseSchema),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickStackCreateAlertRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackAlertResponseSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: v.array(ClickStackSourceSchema),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickStackSourceSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackSourceSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackSourceId: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackSourceSchema,
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackSourceId: v.string(),
    }),
    json: ClickStackSourceSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackSourceSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackSourceId: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackAlertId: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackAlertResponseSchema,
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackAlertId: v.string(),
    }),
    json: ClickStackUpdateAlertRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackAlertResponseSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackAlertId: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackAlertId: v.string(),
    }),
    json: ClickStackSilenceAlertRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackAlertResponseSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackAlertId: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    query: v.object({
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          '1000',
        ),
        v.metadata({ default: 1000 }),
      ),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: v.array(ClickStackWebhookSchema),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickStackWebhookInputSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackWebhookSchema,
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidateHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickStackWebhookInputSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackValidateWebhookResponseSchema,
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackWebhookId: v.string(),
    }),
    json: ClickStackWebhookInputSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackWebhookSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackWebhookId: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: v.array(ClickStackRoleSchema),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickStackCreateRoleRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackRoleSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackRoleId: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackRoleSchema,
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackRoleId: v.string(),
    }),
    json: ClickStackUpdateRoleRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackRoleSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackRoleId: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    query: v.object({
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          '1000',
        ),
        v.metadata({ default: 1000 }),
      ),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: v.array(ClickStackSavedSearchSchema),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ClickStackSavedSearchInputSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackSavedSearchSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackSavedSearchId: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackSavedSearchSchema,
      }),
    ),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackSavedSearchId: v.string(),
    }),
    json: ClickStackSavedSearchInputSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ClickStackSavedSearchSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clickStackSavedSearchId: v.string(),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdPostgresHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(PostgresServiceListItemSchema),
    }),
  ),
})

export const postV1OrganizationsOrganizationIdPostgresHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PostgresServicePostRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PostgresServiceSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPrometheusHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PostgresServiceSchema,
    }),
  ),
})

export const deleteV1OrganizationsOrganizationIdPostgresPostgresIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PostgresServicePatchRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PostgresServiceSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      postgresId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  })

export const postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredServiceHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      postgresId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: PostgresServiceRestoreRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: PostgresServiceSchema,
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdPasswordHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PostgresServiceSetPasswordSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PostgresServicePasswordResourceSchema,
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdStateHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PostgresServiceSetStateSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PostgresServiceSchema,
    }),
  ),
})

export const postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplicaHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PostgresServiceReadReplicaRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PostgresServiceSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PostgresInstanceConfigSchema,
    }),
  ),
})

export const postV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PostgresInstanceConfigSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PostgresInstanceUpdateConfigResponseSchema,
    }),
  ),
})

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PostgresInstanceConfigSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PostgresInstanceUpdateConfigResponseSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    from_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    bucket_size_seconds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PostgresMetricsSchema,
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      postgresId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: PostgresPrivateEndpointSchema,
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      postgresId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: PostgresPrivateEndpointPostRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: PostgresPrivateEndpointSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      postgresId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      postgresId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: PostgresPrivateEndpointPatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: PostgresPrivateEndpointSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(PostgresBackupSchema),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of results returned in this page.'),
      ),
      totalCount: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
      ),
      nextCursor: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      ),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      postgresId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    query: v.object({
      from_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      db_name: v.optional(v.string()),
      db_user: v.optional(v.string()),
      db_operation: v.optional(v.string()),
      app: v.optional(v.string()),
      sort_by: v.optional(
        v.picklist([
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
        ]),
        'total_duration',
      ),
      sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: v.array(PostgresSlowQueryPatternSchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      postgresId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      queryId: v.string(),
    }),
    query: v.object({
      db_name: v.string(),
      db_user: v.string(),
      db_operation: v.string(),
      app: v.optional(v.string()),
      timestamp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: PostgresSlowQueryPatternDetailSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      postgresId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    query: v.object({
      from_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      db_name: v.optional(v.string()),
      db_user: v.optional(v.string()),
      app: v.optional(v.string()),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(2000),
          ),
          '50',
        ),
        v.metadata({ default: 50 }),
      ),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: v.array(PostgresBlockingQuerySchema),
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdLogsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    postgresId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    from_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    body_contains: v.optional(v.string()),
    severity: v.optional(
      v.picklist(['DEBUG', 'LOG', 'INFO', 'NOTICE', 'WARNING', 'ERROR', 'FATAL', 'PANIC']),
    ),
    sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2000),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: v.array(PostgresLogEntrySchema),
    }),
  ),
})

export const getV1OrganizationsOrganizationIdPrivateEndpointConfigHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ cloud_provider: v.string(), region_id: v.string() }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: OrganizationCloudRegionPrivateEndpointConfigSchema,
    }),
  ),
})

export const postV1OrganizationsOrganizationIdByocInfrastructureHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ByocInfrastructurePostRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ByocConfigSchema,
    }),
  ),
})

export const postV1OrganizationsOrganizationIdByocInfrastructureValidateHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ByocInfrastructureValidatePostRequestSchema,
  response: v.partial(
    v.object({
      status: v.pipe(
        v.number(),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: ByocInfrastructureValidationSchema,
    }),
  ),
})

export const postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentTokenHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      byocInfrastructureId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ByocInfrastructureEnrollmentTokenPostRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ByocInfrastructureEnrollmentTokenSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      byocInfrastructureId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ByocInfrastructureDetailsSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      byocInfrastructureId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      byocInfrastructureId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ByocInfrastructurePatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ByocConfigSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      byocInfrastructureId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ByocInfrastructureProgressSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      byocInfrastructureId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ByocInfrastructureTagsResponseSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      byocInfrastructureId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ByocInfrastructurePrivateEndpointConfigSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      byocInfrastructureId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ByocCustomerAuthorizedAccessSchema,
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      byocInfrastructureId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ByocCustomerAuthorizedAccessPatchRequestSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ByocCustomerAuthorizedAccessSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: v.array(ReversePrivateEndpointSchema),
      }),
    ),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: CreateReversePrivateEndpointSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ReversePrivateEndpointSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      reversePrivateEndpointId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ReversePrivateEndpointSchema,
      }),
    ),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      reversePrivateEndpointId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    ),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      reversePrivateEndpointId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: UpdateReversePrivateEndpointSchema,
    response: v.partial(
      v.object({
        status: v.pipe(
          v.number(),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: ReversePrivateEndpointSchema,
      }),
    ),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested organization.'),
      ),
      serviceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested service.'),
      ),
    }),
    query: v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Cursor returned as `nextCursor` on the previous page.')),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.gtValue(0),
            v.maxValue(100),
          ),
          '100',
        ),
        v.description(
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        ),
        v.metadata({ default: 100 }),
      ),
    }),
    response: v.strictObject({
      result: v.pipe(
        v.array(PublicQueryApiEndpointListItemSchema),
        v.description('Active Query API endpoints for the service.'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of results returned in this page.'),
      ),
      totalCount: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
      ),
      nextCursor: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested organization.'),
      ),
      serviceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested service.'),
      ),
    }),
    json: PublicQueryApiEndpointRequestSchema,
    response: v.strictObject({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code.'),
        v.metadata({ examples: [201] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PublicQueryApiEndpointSchema,
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested organization.'),
      ),
      serviceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested service.'),
      ),
      endpointId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested Query API endpoint.'),
      ),
    }),
    response: v.strictObject({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PublicQueryApiEndpointSchema,
    }),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested organization.'),
      ),
      serviceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested service.'),
      ),
      endpointId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested Query API endpoint.'),
      ),
    }),
    json: PublicQueryApiEndpointRequestSchema,
    response: v.strictObject({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PublicQueryApiEndpointSchema,
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested organization.'),
      ),
      serviceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested service.'),
      ),
      endpointId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested Query API endpoint.'),
      ),
    }),
    response: v.strictObject({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('ID of the requested organization.'),
    ),
    serviceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('ID of the requested service.'),
    ),
  }),
  query: v.object({
    cursor: v.optional(
      v.pipe(v.string(), v.description('Cursor returned as `nextCursor` on the previous page.')),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.gtValue(0),
          v.maxValue(100),
        ),
        '100',
      ),
      v.description(
        'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.strictObject({
    result: v.pipe(
      v.array(PublicSavedQueryListItemSchema),
      v.description('Saved queries for the service.'),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of results returned in this page.'),
    ),
    totalCount: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      ),
    ),
    nextCursor: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code.'),
      v.metadata({ examples: [200] }),
    ),
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Unique id assigned to every request. UUIDv4'),
    ),
  }),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('ID of the requested organization.'),
    ),
    serviceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('ID of the requested service.'),
    ),
  }),
  json: PublicSavedQueryRequestSchema,
  response: v.strictObject({
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code.'),
      v.metadata({ examples: [201] }),
    ),
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Unique id assigned to every request. UUIDv4'),
    ),
    result: PublicSavedQuerySchema,
  }),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested organization.'),
      ),
      serviceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested service.'),
      ),
      queryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested saved query.'),
      ),
    }),
    response: v.strictObject({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PublicSavedQuerySchema,
    }),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested organization.'),
      ),
      serviceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested service.'),
      ),
      queryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested saved query.'),
      ),
    }),
    json: PublicSavedQueryRequestSchema,
    response: v.strictObject({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: PublicSavedQuerySchema,
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested organization.'),
      ),
      serviceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested service.'),
      ),
      queryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested saved query.'),
      ),
    }),
    response: v.strictObject({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
    }),
  })

export const postV1OrganizationsOrganizationIdUdfUploadsUrlHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('ID of the requested organization.'),
    ),
  }),
  response: v.strictObject({
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code.'),
      v.metadata({ examples: [201] }),
    ),
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Unique id assigned to every request. UUIDv4'),
    ),
    result: UdfUploadSessionSchema,
  }),
})

export const getV1OrganizationsOrganizationIdUdfsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('ID of the requested organization.'),
    ),
  }),
  query: v.object({
    cursor: v.optional(
      v.pipe(v.string(), v.description('Cursor returned as `nextCursor` on the previous page.')),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.gtValue(0),
          v.maxValue(100),
        ),
        '100',
      ),
      v.description(
        'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.strictObject({
    result: v.pipe(
      v.array(UdfSchema),
      v.description('Latest version of each UDF in the organization.'),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of results returned in this page.'),
    ),
    totalCount: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      ),
    ),
    nextCursor: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code.'),
      v.metadata({ examples: [200] }),
    ),
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Unique id assigned to every request. UUIDv4'),
    ),
  }),
})

export const postV1OrganizationsOrganizationIdUdfsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('ID of the requested organization.'),
    ),
  }),
  json: UdfCreateRequestSchema,
  response: v.strictObject({
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code.'),
      v.metadata({ examples: [201] }),
    ),
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Unique id assigned to every request. UUIDv4'),
    ),
    result: UdfSchema,
  }),
})

export const getV1OrganizationsOrganizationIdUdfsFunctionNameHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('ID of the requested organization.'),
    ),
    functionName: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
      v.description('Name of the UDF.'),
    ),
  }),
  response: v.strictObject({
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code.'),
      v.metadata({ examples: [200] }),
    ),
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Unique id assigned to every request. UUIDv4'),
    ),
    result: UdfSchema,
  }),
})

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('ID of the requested organization.'),
    ),
    functionName: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
      v.description('Name of the UDF.'),
    ),
  }),
  response: v.strictObject({
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code.'),
      v.metadata({ examples: [200] }),
    ),
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Unique id assigned to every request. UUIDv4'),
    ),
  }),
})

export const getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('ID of the requested organization.'),
    ),
    functionName: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
      v.description('Name of the UDF.'),
    ),
  }),
  query: v.object({
    cursor: v.optional(
      v.pipe(v.string(), v.description('Cursor returned as `nextCursor` on the previous page.')),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.gtValue(0),
          v.maxValue(100),
        ),
        '100',
      ),
      v.description(
        'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.strictObject({
    result: v.pipe(
      v.array(UdfAttachmentSchema),
      v.description('Current service attachments for the UDF in this page.'),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of results returned in this page.'),
    ),
    totalCount: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      ),
    ),
    nextCursor: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code.'),
      v.metadata({ examples: [200] }),
    ),
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Unique id assigned to every request. UUIDv4'),
    ),
  }),
})

export const getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested organization.'),
      ),
      functionName: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
        v.description('Name of the UDF.'),
      ),
      serviceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested service.'),
      ),
    }),
    response: v.strictObject({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: UdfAttachmentSchema,
    }),
  })

export const putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested organization.'),
      ),
      functionName: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
        v.description('Name of the UDF.'),
      ),
      serviceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested service.'),
      ),
    }),
    json: v.partial(
      v.object({
        version: v.pipe(
          v.pipe(v.number(), v.integer(), v.gtValue(0)),
          v.description('Version to attach. When omitted, the latest ready version is attached.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    response: v.strictObject({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
      result: UdfAttachmentSchema,
    }),
  })

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested organization.'),
      ),
      functionName: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
        v.description('Name of the UDF.'),
      ),
      serviceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested service.'),
      ),
    }),
    response: v.strictObject({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
    }),
  })

export const getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('ID of the requested organization.'),
    ),
    functionName: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
      v.description('Name of the UDF.'),
    ),
  }),
  query: v.object({
    cursor: v.optional(
      v.pipe(v.string(), v.description('Cursor returned as `nextCursor` on the previous page.')),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.gtValue(0),
          v.maxValue(100),
        ),
        '100',
      ),
      v.description(
        'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.strictObject({
    result: v.pipe(v.array(UdfSchema), v.description('Versions of the UDF in this page.')),
    limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of results returned in this page.'),
    ),
    totalCount: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      ),
    ),
    nextCursor: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      ),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code.'),
      v.metadata({ examples: [200] }),
    ),
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Unique id assigned to every request. UUIDv4'),
    ),
  }),
})

export const postV1OrganizationsOrganizationIdUdfsFunctionNameVersionsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('ID of the requested organization.'),
    ),
    functionName: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
      v.description('Name of the UDF.'),
    ),
  }),
  json: UdfVersionCreateRequestSchema,
  response: v.strictObject({
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code.'),
      v.metadata({ examples: [201] }),
    ),
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
      ),
      v.description('Unique id assigned to every request. UUIDv4'),
    ),
    result: UdfSchema,
  }),
})

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersionHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('ID of the requested organization.'),
      ),
      functionName: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
        v.description('Name of the UDF.'),
      ),
      version: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.gtValue(0),
        ),
        v.description('Version number of the UDF.'),
        v.metadata({ examples: [1] }),
      ),
    }),
    response: v.strictObject({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code.'),
        v.metadata({ examples: [200] }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          ),
        ),
        v.description('Unique id assigned to every request. UUIDv4'),
      ),
    }),
  })
