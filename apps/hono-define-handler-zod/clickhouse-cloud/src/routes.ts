import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceTagsV1Schema = z
  .object({
    key: z
      .string()
      .regex(/^[a-zA-Z0-9._-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'Tag key. Must be alphanumeric with dashes, underscores and dots.' }),
    value: z
      .string()
      .regex(/^[a-zA-Z0-9._-]+$/)
      .max(256)
      .meta({ description: 'Tag value. Must be alphanumeric with dashes, underscores and dots.' })
      .exactOptional(),
  })
  .meta({ examples: [{ key: 'Environment', value: 'staging' }] })

export type ResourceTagsV1 = z.infer<typeof ResourceTagsV1Schema>

export const ScalingScheduleEntrySchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier for this schedule entry.' }),
  name: z.string().meta({ description: 'Human-readable label for this schedule entry.' }),
  weekdays: z
    .array(z.int())
    .min(1)
    .meta({
      description:
        'Days of the week this entry applies to. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
    }),
  startHourUtc: z
    .int()
    .min(0)
    .max(23)
    .meta({ description: 'UTC hour (0–23) when this entry becomes active (inclusive).' }),
  endHourUtc: z
    .int()
    .min(1)
    .max(24)
    .meta({
      description:
        'UTC hour (1–24) when this entry deactivates (exclusive). Must differ from startHourUtc. Set to 24 to end at midnight. Values less than startHourUtc create an overnight window spanning midnight.',
    }),
  autoscalingMode: z
    .enum(['vertical', 'horizontal'])
    .meta({
      description:
        'Autoscaling mode for this entry. "vertical" runs a fixed replica count while memory scales; "horizontal" scales the replica count at a fixed per-replica memory. Defaults to "vertical" for entries persisted before the mode was exposed.',
    }),
  minReplicaMemoryGb: z
    .number()
    .meta({
      description:
        'Minimum memory per replica (Gb) during this window. A range in vertical; in horizontal it equals maxReplicaMemoryGb (memory is fixed while the replica count scales).',
    })
    .exactOptional(),
  maxReplicaMemoryGb: z
    .number()
    .meta({
      description:
        'Maximum memory per replica (Gb) during this window. A range in vertical; in horizontal it equals minReplicaMemoryGb (memory is fixed while the replica count scales).',
    })
    .exactOptional(),
  minReplicas: z
    .int()
    .meta({
      description:
        'Minimum number of replicas during this window. For a horizontal entry the replica count scales between minReplicas and maxReplicas; for a vertical entry minReplicas and maxReplicas are equal and report the fixed replica count (both omitted when the entry stored no count).',
    })
    .exactOptional(),
  maxReplicas: z
    .int()
    .meta({
      description:
        'Maximum number of replicas during this window. For a horizontal entry the replica count scales between minReplicas and maxReplicas; for a vertical entry minReplicas and maxReplicas are equal and report the fixed replica count (both omitted when the entry stored no count).',
    })
    .exactOptional(),
  idleScaling: z
    .boolean()
    .meta({
      description:
        'Whether idle scaling is enabled during this window. Never true on a Gen 2 (v2-default) service.',
    })
    .exactOptional(),
  idleTimeoutMinutes: z
    .int()
    .meta({ description: 'Idle timeout in minutes during this window.' })
    .exactOptional(),
  isActiveNow: z
    .boolean()
    .meta({
      description:
        'Whether this entry is currently active. Scheduled times are indicative — actions are applied on a best-effort basis and may be delayed by a few minutes.',
    }),
})

export type ScalingScheduleEntry = z.infer<typeof ScalingScheduleEntrySchema>

export const ScalingScheduleBaseConfigSchema = z.object({
  autoscalingMode: z
    .enum(['vertical', 'horizontal'])
    .meta({
      description:
        'Autoscaling mode applied when no schedule entry is active. "vertical" runs a fixed replica count while memory scales; "horizontal" scales the replica count at a fixed per-replica memory.',
    })
    .exactOptional(),
  minReplicaMemoryGb: z
    .number()
    .meta({
      description:
        'Minimum memory per replica (Gb) when no schedule entry is active. Absent for services that do not autoscale memory.',
    })
    .exactOptional(),
  maxReplicaMemoryGb: z
    .number()
    .meta({
      description:
        'Maximum memory per replica (Gb) when no schedule entry is active. Absent for services that do not autoscale memory.',
    })
    .exactOptional(),
  minReplicas: z
    .int()
    .meta({ description: 'Minimum number of replicas when no schedule entry is active.' })
    .exactOptional(),
  maxReplicas: z
    .int()
    .meta({ description: 'Maximum number of replicas when no schedule entry is active.' })
    .exactOptional(),
  idleScaling: z
    .boolean()
    .meta({ description: 'Whether idle scaling is enabled when no schedule entry is active.' })
    .exactOptional(),
  idleTimeoutMinutes: z
    .int()
    .meta({ description: 'Idle timeout in minutes when no schedule entry is active.' })
    .exactOptional(),
})

export type ScalingScheduleBaseConfig = z.infer<typeof ScalingScheduleBaseConfigSchema>

export const ScalingScheduleSchema = z.object({
  entries: z.array(ScalingScheduleEntrySchema).meta({ description: 'List of schedule entries.' }),
  baseConfig: ScalingScheduleBaseConfigSchema,
  activeEntryId: z
    .uuid()
    .meta({
      description:
        'ID of the currently-active schedule entry. Absent when no entry is active and the base config is in effect.',
    })
    .exactOptional(),
})

export type ScalingSchedule = z.infer<typeof ScalingScheduleSchema>

export const ScalingScheduleEntryRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'Human-readable label for this schedule entry.',
      examples: ['Business hours'],
    }),
  weekdays: z
    .array(z.int())
    .min(1)
    .meta({
      description:
        'Days of the week this entry applies to. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
      examples: [[1, 2, 3, 4, 5]],
    }),
  startHourUtc: z
    .int()
    .min(0)
    .max(23)
    .meta({
      description: 'UTC hour (0–23) when this entry becomes active (inclusive).',
      examples: [9],
    }),
  endHourUtc: z
    .int()
    .min(1)
    .max(24)
    .meta({
      description:
        'UTC hour (1–24) when this entry deactivates (exclusive). Must differ from startHourUtc. Set to 24 to end at midnight. Values less than startHourUtc create an overnight window spanning midnight.',
      examples: [17],
    }),
  autoscalingMode: z
    .enum(['vertical', 'horizontal'])
    .meta({
      description:
        'Autoscaling mode for this entry. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
      examples: ['vertical'],
    })
    .exactOptional(),
  minReplicaMemoryGb: z
    .number()
    .min(8)
    .max(356)
    .multipleOf(4)
    .meta({
      description:
        'Minimum memory per replica (Gb). Optional for vertical entries — provide both bounds for a memory range, or omit both to inherit memory from the base scaling config. Required for horizontal (both bounds, equal to maxReplicaMemoryGb — memory is fixed while the replica count scales). The upper bound is tier-dependent (lower for non-paid organizations) and enforced when the entry is applied.',
      examples: [16],
    })
    .exactOptional(),
  maxReplicaMemoryGb: z
    .number()
    .min(8)
    .max(356)
    .multipleOf(4)
    .meta({
      description:
        'Maximum memory per replica (Gb). Optional for vertical entries — provide both bounds for a memory range, or omit both to inherit memory from the base scaling config. Required for horizontal (both bounds, equal to minReplicaMemoryGb — memory is fixed while the replica count scales). The upper bound is tier-dependent (lower for non-paid organizations) and enforced when the entry is applied.',
      examples: [16],
    })
    .exactOptional(),
  numReplicas: z
    .int()
    .min(1)
    .meta({
      description:
        'Fixed replica count for a vertical entry (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
      examples: [3],
    })
    .exactOptional(),
  minReplicas: z
    .int()
    .min(1)
    .meta({
      description:
        'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in a horizontal entry (autoscalingMode "horizontal"); when autoscalingMode is omitted or "vertical", an equal band (minReplicas === maxReplicas) is instead an accepted vertical fixed count and needs no horizontal entitlement. Must be provided together with maxReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
      examples: [2],
    })
    .exactOptional(),
  maxReplicas: z
    .int()
    .min(1)
    .meta({
      description:
        'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in a horizontal entry (autoscalingMode "horizontal"); when autoscalingMode is omitted or "vertical", an equal band (minReplicas === maxReplicas) is instead an accepted vertical fixed count and needs no horizontal entitlement. Must be provided together with minReplicas. The per-service replica maximum is variable (tier-dependent, configurable per service) and enforced when the entry is applied, not at request time.',
      examples: [3],
    })
    .exactOptional(),
  idleScaling: z
    .boolean()
    .meta({
      description:
        'Whether idle scaling is enabled during this window. Cannot be true on a Gen 2 (v2-default) service.',
    })
    .exactOptional(),
  idleTimeoutMinutes: z
    .int()
    .meta({ description: 'Idle timeout in minutes during this window.' })
    .exactOptional(),
})

export type ScalingScheduleEntryRequest = z.infer<typeof ScalingScheduleEntryRequestSchema>

export const ScalingSchedulePostRequestSchema = z.object({
  entries: z
    .array(ScalingScheduleEntryRequestSchema)
    .meta({ description: 'List of schedule entries. Pass an empty array to clear the schedule.' }),
})

export type ScalingSchedulePostRequest = z.infer<typeof ScalingSchedulePostRequestSchema>

export const CurrentScalingSchema = z.object({
  effectiveAutoscalingMode: z
    .enum(['vertical', 'horizontal'])
    .meta({
      description:
        'Autoscaling mode currently in effect on the running service. May diverge from the configured baseline mode while a schedule entry is active.',
    })
    .exactOptional(),
  effectiveMinReplicaMemoryGb: z
    .number()
    .meta({
      description:
        'Minimum memory per replica (Gb) currently applied to the running service. May diverge from the top-level `minReplicaMemoryGb` baseline while a schedule entry is active.',
    })
    .exactOptional(),
  effectiveMaxReplicaMemoryGb: z
    .number()
    .meta({
      description:
        'Maximum memory per replica (Gb) currently applied to the running service. May diverge from the top-level `maxReplicaMemoryGb` baseline while a schedule entry is active. Reflects the stored value: normally equal to `effectiveMinReplicaMemoryGb` in horizontal mode, but a legacy service stored with an unequal memory range reports the stored bounds as-is.',
    })
    .exactOptional(),
  effectiveMinReplicas: z
    .int()
    .meta({
      description:
        'Minimum number of replicas currently applied to the running service. May diverge from the baseline while a schedule entry is active. Reflects the stored value: normally equal to `effectiveMaxReplicas` in vertical mode (a fixed replica count), but a legacy service stored with an unequal replica range reports the stored bounds as-is.',
    })
    .exactOptional(),
  effectiveMaxReplicas: z
    .int()
    .meta({
      description:
        'Maximum number of replicas currently applied to the running service. May diverge from the baseline while a schedule entry is active.',
    })
    .exactOptional(),
  effectiveIdleScaling: z
    .boolean()
    .meta({
      description:
        'Whether idle scaling is currently in effect on the service. May diverge from the top-level `idleScaling` baseline while a schedule entry is active.',
    })
    .exactOptional(),
  effectiveIdleTimeoutMinutes: z
    .int()
    .meta({
      description:
        'Idle timeout in minutes currently in effect on the service. May diverge from the top-level `idleTimeoutMinutes` baseline while a schedule entry is active.',
    })
    .exactOptional(),
  activeEntryId: z
    .uuid()
    .meta({
      description:
        'ID of the schedule entry whose values are currently applied to the service. Absent when no entry is active.',
    })
    .exactOptional(),
})

export type CurrentScaling = z.infer<typeof CurrentScalingSchema>

export const ServiceEndpointSchema = z.object({
  protocol: z
    .enum(['https', 'nativesecure', 'mysql'])
    .meta({
      description: "Endpoint protocol: 'https', 'nativesecure', 'mysql'.",
      examples: ['mysql'],
    })
    .exactOptional(),
  host: z.string().meta({ description: 'Service host name' }).exactOptional(),
  port: z.number().meta({ description: 'Numeric port' }).exactOptional(),
  username: z
    .string()
    .nullable()
    .meta({ description: 'Optional username for the endpoint' })
    .exactOptional(),
})

export type ServiceEndpoint = z.infer<typeof ServiceEndpointSchema>

export const IpAccessListEntrySchema = z.object({
  source: z.string().meta({ description: 'IP or CIDR' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'Optional description of IPv4 address or IPv4 CIDR to allow access from' })
    .exactOptional(),
})

export type IpAccessListEntry = z.infer<typeof IpAccessListEntrySchema>

export const ServiceSchema = z.object({
  id: z.uuid().meta({ description: 'Unique service ID.' }).exactOptional(),
  name: z
    .string()
    .min(1)
    .max(50)
    .meta({
      description:
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
    })
    .exactOptional(),
  provider: z.enum(['aws', 'gcp', 'azure']).meta({ description: 'Cloud provider' }).exactOptional(),
  region: z
    .enum([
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
    ])
    .meta({ description: 'Service region.' })
    .exactOptional(),
  state: z
    .enum([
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
    ])
    .meta({ description: 'Current state of the service.' })
    .exactOptional(),
  clickhouseVersion: z
    .string()
    .meta({ description: 'ClickHouse version of the service.' })
    .exactOptional(),
  endpoints: z
    .array(ServiceEndpointSchema)
    .meta({ description: 'List of all service endpoints.' })
    .exactOptional(),
  tier: z
    .enum([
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
    ])
    .meta({
      description:
        "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production', 'dedicated_high_mem', 'dedicated_high_cpu', 'dedicated_standard', 'dedicated_standard_n2d_standard_4', 'dedicated_standard_n2d_standard_8', 'dedicated_standard_n2d_standard_32', 'dedicated_standard_n2d_standard_128', 'dedicated_standard_n2d_standard_32_16SSD', 'dedicated_standard_n2d_standard_64_24SSD'. Production services scale, Development are fixed size. Azure services don't support Development tier",
      deprecated: true,
    })
    .exactOptional(),
  minTotalMemoryGb: z
    .number()
    .min(24)
    .max(1068)
    .multipleOf(12)
    .meta({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      examples: [48],
      deprecated: true,
    })
    .exactOptional(),
  maxTotalMemoryGb: z
    .number()
    .min(24)
    .max(1068)
    .multipleOf(12)
    .meta({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      examples: [360],
      deprecated: true,
    })
    .exactOptional(),
  minReplicaMemoryGb: z
    .number()
    .min(8)
    .max(356)
    .multipleOf(4)
    .meta({
      description:
        'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
      examples: [16],
    })
    .exactOptional(),
  maxReplicaMemoryGb: z
    .number()
    .min(8)
    .max(356)
    .multipleOf(4)
    .meta({
      description:
        'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
      examples: [120],
    })
    .exactOptional(),
  numReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers. Present only when the service uses vertical autoscaling. For horizontal autoscaling, use minReplicas and maxReplicas instead.",
      examples: [3],
    })
    .exactOptional(),
  minReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        'Minimum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
      examples: [1],
    })
    .exactOptional(),
  maxReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        'Maximum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
      examples: [5],
    })
    .exactOptional(),
  autoscalingMode: z
    .enum(['vertical', 'horizontal'])
    .meta({
      description:
        'Configured autoscaling mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory. This is the baseline configuration; the mode currently applied (which may differ while a schedule entry is active) is currentScaling.effectiveAutoscalingMode.',
      examples: ['vertical'],
    }),
  replicaMemoryGb: z
    .number()
    .min(8)
    .max(356)
    .multipleOf(4)
    .meta({
      description:
        'Fixed memory per replica in Gb for horizontal autoscaling. Present only when the service uses horizontal autoscaling. Must be a multiple of 4, at least 8 Gb, and at most 120 Gb for non paid services or 356 Gb for paid services.',
      examples: [32],
    })
    .exactOptional(),
  idleScaling: z
    .boolean()
    .meta({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    })
    .exactOptional(),
  idleTimeoutMinutes: z
    .number()
    .meta({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' })
    .exactOptional(),
  ipAccessList: z
    .array(IpAccessListEntrySchema)
    .meta({ description: 'List of IP addresses allowed to access the service' })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service creation timestamp. ISO-8601.' })
    .exactOptional(),
  encryptionKey: z
    .string()
    .meta({ description: 'Optional customer provided disk encryption key' })
    .exactOptional(),
  encryptionAssumedRoleIdentifier: z
    .string()
    .meta({ description: 'Optional role to use for disk encryption' })
    .exactOptional(),
  iamRole: z
    .string()
    .meta({ description: 'IAM role used for accessing objects in s3' })
    .exactOptional(),
  privateEndpointIds: z
    .array(z.string())
    .meta({ description: 'List of private endpoints' })
    .exactOptional(),
  availablePrivateEndpointIds: z
    .array(z.string())
    .meta({
      description: 'List of available private endpoints ids that can be attached to the service',
    })
    .exactOptional(),
  dataWarehouseId: z
    .string()
    .meta({ description: 'Data warehouse containing this service' })
    .exactOptional(),
  isPrimary: z
    .boolean()
    .meta({ description: 'True if this service is the primary service in the data warehouse' })
    .exactOptional(),
  isReadonly: z
    .boolean()
    .meta({
      description:
        'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
    })
    .exactOptional(),
  releaseChannel: z
    .enum(['slow', 'default', 'fast'])
    .meta({
      description:
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
    })
    .exactOptional(),
  byocId: z
    .string()
    .meta({
      description:
        "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
    })
    .exactOptional(),
  hasTransparentDataEncryption: z
    .boolean()
    .meta({
      description:
        'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
    })
    .exactOptional(),
  profile: z
    .string()
    .meta({
      description:
        "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization.",
    })
    .exactOptional(),
  transparentDataEncryptionKeyId: z
    .string()
    .meta({
      description:
        'The ID of the Transparent Data Encryption key used for the service. This is only available if hasTransparentDataEncryption is true.',
    })
    .exactOptional(),
  encryptionRoleId: z
    .string()
    .meta({
      description:
        'The ID of the IAM role used for encryption. This is only available if hasTransparentDataEncryption is true.',
    })
    .exactOptional(),
  complianceType: z
    .enum(['hipaa', 'pci'])
    .meta({ description: 'Type of regulatory compliance for service.' })
    .exactOptional(),
  tags: z
    .array(ResourceTagsV1Schema)
    .max(50)
    .meta({ description: 'Tags associated with the service.' })
    .exactOptional(),
  enableCoreDumps: z
    .boolean()
    .meta({
      description:
        "True if the service's underline infra is enabled for collecting core dumps. This is an experimental feature",
    })
    .exactOptional(),
  deletionProtection: z
    .boolean()
    .meta({
      description:
        'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off.',
    })
    .exactOptional(),
  scalingSchedule: ScalingScheduleSchema.exactOptional(),
  currentScaling: CurrentScalingSchema,
})

export type Service = z.infer<typeof ServiceSchema>

export const PrivateEndpointConfigSchema = z.object({
  endpointServiceId: z
    .string()
    .meta({
      description:
        'Unique identifier of the interface endpoint you created in your VPC with the AWS(Service Name), GCP(Target Service) or AZURE (Private Link Service) resource',
    })
    .exactOptional(),
  privateDnsHostname: z
    .string()
    .meta({ description: 'Private DNS Hostname of the VPC you created' })
    .exactOptional(),
})

export type PrivateEndpointConfig = z.infer<typeof PrivateEndpointConfigSchema>

export const ServiceQueryAPIEndpointSchema = z.object({
  id: z.string().meta({ description: 'The id of the service query endpoint' }).exactOptional(),
  openApiKeys: z
    .array(z.string())
    .meta({ description: 'List of OpenAPI keys that can access the service query endpoint' })
    .exactOptional(),
  roles: z
    .array(z.enum(['sql_console_read_only', 'sql_console_admin']))
    .meta({ description: 'List of roles that can access the service query endpoint' })
    .exactOptional(),
  allowedOrigins: z
    .string()
    .meta({ description: 'The allowed origins as comma separated list of domains' })
    .exactOptional(),
})

export type ServiceQueryAPIEndpoint = z.infer<typeof ServiceQueryAPIEndpointSchema>

export const ServiceEndpointChangeSchema = z.object({
  protocol: z
    .literal('mysql')
    .meta({ description: 'Endpoint protocol', examples: ['mysql'] })
    .exactOptional(),
  enabled: z.boolean().meta({ description: 'Enable or disable the endpoint' }).exactOptional(),
})

export type ServiceEndpointChange = z.infer<typeof ServiceEndpointChangeSchema>

export const BackupEncryptionConfigSchema = z
  .any()
  .meta({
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

export type BackupEncryptionConfig = z.infer<typeof BackupEncryptionConfigSchema>

export const IpAccessListPatchSchema = z.object({
  add: z
    .array(IpAccessListEntrySchema)
    .meta({ description: 'Elements to add. Executed after "remove" part is processed.' })
    .exactOptional(),
  remove: z
    .array(IpAccessListEntrySchema)
    .meta({ description: 'Elements to remove. Executed before "add" part is processed.' })
    .exactOptional(),
})

export type IpAccessListPatch = z.infer<typeof IpAccessListPatchSchema>

export const InstanceTagsPatchSchema = z.object({
  add: z
    .array(ResourceTagsV1Schema)
    .max(50)
    .meta({ description: 'Elements to add. Executed after "remove" part is processed.' })
    .exactOptional(),
  remove: z
    .array(ResourceTagsV1Schema)
    .max(50)
    .meta({ description: 'Elements to remove. Executed before "add" part is processed.' })
    .exactOptional(),
})

export type InstanceTagsPatch = z.infer<typeof InstanceTagsPatchSchema>

export const InstancePrivateEndpointsPatchSchema = z.object({
  add: z
    .array(z.string())
    .meta({ description: 'Elements to add. Executed after "remove" part is processed.' })
    .exactOptional(),
  remove: z
    .array(z.string())
    .meta({ description: 'Elements to remove. Executed before "add" part is processed.' })
    .exactOptional(),
})

export type InstancePrivateEndpointsPatch = z.infer<typeof InstancePrivateEndpointsPatchSchema>

export const InstancePrivateEndpointSchema = z.object({
  id: z.string().meta({ description: 'Private endpoint identifier' }).exactOptional(),
  description: z.string().meta({ description: 'Description of private endpoint' }).exactOptional(),
  cloudProvider: z
    .enum(['gcp', 'aws', 'azure'])
    .meta({ description: 'Cloud provider in which the private endpoint is lcoated' })
    .exactOptional(),
  region: z
    .enum([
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
    ])
    .meta({ description: 'Region in which the private endpoint is located' })
    .exactOptional(),
})

export type InstancePrivateEndpoint = z.infer<typeof InstancePrivateEndpointSchema>

export const OrganizationPrivateEndpointSchema = z.object({
  id: z.string().meta({ description: 'Private endpoint identifier' }).exactOptional(),
  description: z.string().meta({ description: 'Description of private endpoint' }).exactOptional(),
  cloudProvider: z
    .enum(['gcp', 'aws', 'azure'])
    .meta({ description: 'Cloud provider in which the private endpoint is lcoated' })
    .exactOptional(),
  region: z
    .enum([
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
    ])
    .meta({ description: 'Region in which the private endpoint is located' })
    .exactOptional(),
})

export type OrganizationPrivateEndpoint = z.infer<typeof OrganizationPrivateEndpointSchema>

export const ByocConfigSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Unique identifier of the BYOC configuration' })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description:
        "State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready",
      examples: ['infra-ready'],
    })
    .exactOptional(),
  accountId: z
    .string()
    .meta({
      description:
        'Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID',
      examples: ['123456789012'],
    })
    .exactOptional(),
  accountName: z
    .string()
    .meta({
      description:
        'DEPRECATED. Use `accountId` instead. Cloud account ID the BYOC infrastructure is bound to',
      deprecated: true,
    })
    .exactOptional(),
  regionId: z
    .enum([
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
    ])
    .meta({
      description:
        'Region for which the BYOC has been configured and where it is possible to create services',
    })
    .exactOptional(),
  cloudProvider: z
    .enum(['gcp', 'aws', 'azure'])
    .meta({ description: 'Cloud provider of the region' })
    .exactOptional(),
  displayName: z
    .string()
    .meta({ description: 'Human readable name for infrastructure' })
    .exactOptional(),
  accessModel: z
    .string()
    .meta({
      description:
        'How ClickHouse reaches the infrastructure: `standard` through a management role in your account, or `restricted` through a connector you install in a cluster you own',
      examples: ['standard'],
    })
    .exactOptional(),
})

export type ByocConfig = z.infer<typeof ByocConfigSchema>

export const ByocRestrictedFactsSchema = z.object({
  clusterName: z.string().meta({ description: 'Name of the EKS cluster the connector runs in' }),
  platformNodeGroup: z
    .string()
    .meta({ description: 'Node group the platform components run on. Omitted: `system`' })
    .exactOptional(),
  availabilityZones: z
    .array(z.string())
    .meta({
      description:
        'At least three distinct availability zones of the region. Omitted: the region default',
    })
    .exactOptional(),
  namespacePrefix: z
    .string()
    .meta({
      description:
        'Prefix of the namespace each service runs in. Must match the executor configuration. Omitted: `ns-`',
    })
    .exactOptional(),
  executorRoleArn: z
    .string()
    .meta({
      description:
        'Direct image mode only (required there): IAM role of the connector executor, in `accountId`',
    })
    .exactOptional(),
  nodeRoleArns: z
    .array(z.string())
    .meta({
      description:
        'Direct image mode only (required there): IAM roles of the cluster nodes, in `accountId`',
    })
    .exactOptional(),
  imageMode: z
    .string()
    .meta({
      description:
        'How the connector pulls platform images: `direct` from the ClickHouse registry, or `bundle` from `imageRegistry`',
      examples: ['bundle'],
    }),
  imageRegistry: z
    .string()
    .meta({
      description:
        'Bundle image mode only (required there): OCI repository root holding the platform images',
    })
    .exactOptional(),
  dataBucket: z.string().meta({ description: 'S3 bucket services store data in' }),
  backupBucket: z.string().meta({ description: 'S3 bucket services store backups in' }),
  storageRoleArn: z
    .string()
    .meta({ description: 'IAM role services assume to reach the buckets, in `accountId`' }),
  scraperEndpoint: z
    .string()
    .meta({
      description:
        'Remote-write URL of the connector scraper. Required unless `enableMonitoring` is false',
      examples: [
        'http://clicklink-connector-scraper.clicklink.svc.cluster.local:9093/api/v1/write',
      ],
    })
    .exactOptional(),
  enableMonitoring: z
    .boolean()
    .meta({ description: 'Install the monitoring components. Default true' })
    .exactOptional(),
  enableSnapshotController: z
    .boolean()
    .meta({ description: 'Install the volume snapshot controller. Default true' })
    .exactOptional(),
  enableAutoscaler: z
    .boolean()
    .meta({ description: 'Install the ClickHouse autoscaler. Default false' })
    .exactOptional(),
})

export type ByocRestrictedFacts = z.infer<typeof ByocRestrictedFactsSchema>

export const ByocConnectorComponentSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'Connector component, e.g. scraper, executor or troubleshooter',
      examples: ['scraper'],
    })
    .exactOptional(),
  state: z.string().meta({ description: 'State the component last reported' }).exactOptional(),
  version: z.string().meta({ description: 'Version the component last reported' }).exactOptional(),
  lastHeartbeatAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last heartbeat of the component. ISO-8601' })
    .exactOptional(),
})

export type ByocConnectorComponent = z.infer<typeof ByocConnectorComponentSchema>

export const ByocConnectorSchema = z.object({
  lastHeartbeatAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Last heartbeat of the connector. ISO-8601. Absent until the connector first reports',
    })
    .exactOptional(),
  components: z
    .array(ByocConnectorComponentSchema)
    .meta({ description: 'Components the connector reports on' })
    .exactOptional(),
  platformState: z
    .string()
    .meta({ description: 'State of the platform layer the connector installs' })
    .exactOptional(),
  platformDetail: z
    .string()
    .meta({ description: 'What you need to do when the platform layer waits on you' })
    .exactOptional(),
})

export type ByocConnector = z.infer<typeof ByocConnectorSchema>

export const ByocInfrastructureEnrollmentTokenSchema = z.object({
  token: z
    .string()
    .meta({
      description:
        'One-time token the connector enrolls with. It cannot be read again after this response',
    }),
  expiresAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the token expires. ISO-8601' }),
})

export type ByocInfrastructureEnrollmentToken = z.infer<
  typeof ByocInfrastructureEnrollmentTokenSchema
>

export const OrganizationCapabilitiesSchema = z.object({
  snapshots: z
    .boolean()
    .meta({
      description:
        'Whether the organization is eligible to enable snapshots on its primary services.',
    })
    .exactOptional(),
})

export type OrganizationCapabilities = z.infer<typeof OrganizationCapabilitiesSchema>

export const OrganizationSchema = z.object({
  id: z.uuid().meta({ description: 'Unique organization ID.' }).exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp the organization was created. ISO-8601.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the organization.' }).exactOptional(),
  privateEndpoints: z
    .array(OrganizationPrivateEndpointSchema)
    .meta({ description: 'List of private endpoints for organization' })
    .exactOptional(),
  byocConfig: z
    .array(ByocConfigSchema)
    .meta({ description: 'BYOC configuration for the organization' })
    .exactOptional(),
  enableCoreDumps: z
    .boolean()
    .meta({
      description:
        'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
    })
    .exactOptional(),
  capabilities: OrganizationCapabilitiesSchema.exactOptional(),
  knowledgeBasedAiSupportEnabled: z
    .boolean()
    .meta({
      description:
        "Whether knowledge-based AI support, which answers support questions with an AI model trained on public documentation, is turned on in the organization's settings. Read-only.",
      readOnly: true,
    })
    .exactOptional(),
  aiDataUseForProductImprovementEnabled: z
    .boolean()
    .meta({
      description:
        "Whether the organization's settings allow AI inputs, outputs and related metadata to be used for product improvement and support. Read-only.",
      readOnly: true,
    })
    .exactOptional(),
})

export type Organization = z.infer<typeof OrganizationSchema>

export const OrganizationCloudRegionPrivateEndpointConfigSchema = z.object({
  endpointServiceId: z
    .string()
    .meta({
      description:
        'Unique identifier of the interface endpoint you created in your VPC with the AWS(Service Name) or GCP(Target Service) resource',
    })
    .exactOptional(),
})

export type OrganizationCloudRegionPrivateEndpointConfig = z.infer<
  typeof OrganizationCloudRegionPrivateEndpointConfigSchema
>

export const PrometheusDiscoveryLabelsSchema = z
  .looseObject({
    __scheme__: z
      .string()
      .meta({ description: 'URL scheme Prometheus must scrape the target with.' })
      .exactOptional(),
    __metrics_path__: z
      .string()
      .meta({ description: 'Path of the per-service Prometheus metrics endpoint.' })
      .exactOptional(),
    __param_filtered_metrics: z
      .string()
      .meta({ description: 'Value passed as the filtered_metrics query parameter on each scrape.' })
      .exactOptional(),
    clickhouse_org_id: z
      .uuid()
      .meta({ description: 'Organization ID the service belongs to.' })
      .exactOptional(),
    clickhouse_service_id: z.uuid().meta({ description: 'Service ID.' }).exactOptional(),
    clickhouse_discovery_service_name: z
      .string()
      .meta({ description: 'Service name.' })
      .exactOptional(),
    __meta_clickhouse_region: z
      .string()
      .meta({ description: 'Service region, for example `us-east-1`.' })
      .exactOptional(),
    __meta_clickhouse_provider: z
      .string()
      .meta({ description: 'Cloud provider, for example `aws`.' })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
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
        ].includes(key) || z.string().safeParse(value).success,
    ),
  )

export type PrometheusDiscoveryLabels = z.infer<typeof PrometheusDiscoveryLabelsSchema>

export const PrometheusDiscoveryTargetGroupSchema = z.object({
  targets: z
    .array(z.string())
    .meta({ description: 'Host (and port) of the ClickHouse Cloud API.' })
    .exactOptional(),
  labels: PrometheusDiscoveryLabelsSchema.exactOptional(),
})

export type PrometheusDiscoveryTargetGroup = z.infer<typeof PrometheusDiscoveryTargetGroupSchema>

export const OrganizationPatchPrivateEndpointSchema = z.object({
  id: z.string().meta({ description: 'Private endpoint identifier' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'Optional description of private endpoint' })
    .exactOptional(),
  cloudProvider: z
    .enum(['gcp', 'aws', 'azure'])
    .meta({ description: 'Cloud provider in which the private endpoint is lcoated' })
    .exactOptional(),
  region: z
    .enum([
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
    ])
    .meta({ description: 'Region in which the private endpoint is located' })
    .exactOptional(),
})

export type OrganizationPatchPrivateEndpoint = z.infer<
  typeof OrganizationPatchPrivateEndpointSchema
>

export const OrganizationPrivateEndpointsPatchSchema = z.object({
  add: z
    .array(OrganizationPatchPrivateEndpointSchema)
    .meta({
      description:
        'DEPRECATED. Elements to add. Executed after "remove" part is processed. Please use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field instead to modify the private endpoints.',
      deprecated: true,
    })
    .exactOptional(),
  remove: z
    .array(OrganizationPatchPrivateEndpointSchema)
    .meta({ description: 'Elements to remove. Executed before "add" part is processed.' })
    .exactOptional(),
})

export type OrganizationPrivateEndpointsPatch = z.infer<
  typeof OrganizationPrivateEndpointsPatchSchema
>

export const ByocInfrastructureTagsSchema = z.record(z.string(), z.string())

export type ByocInfrastructureTags = z.infer<typeof ByocInfrastructureTagsSchema>

export const ByocInfrastructureValidationCheckSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Human readable name of the check', examples: ['Create EKS cluster'] })
    .exactOptional(),
  action: z
    .string()
    .meta({
      description: 'Cloud permission or action the check simulated',
      examples: ['eks:CreateCluster'],
    })
    .exactOptional(),
  allowed: z
    .boolean()
    .meta({ description: 'Whether the account allowed the simulated action' })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description: 'Cloud-provider detail for a denied check, e.g. an IAM decision reason',
      examples: ['implicitDeny'],
    })
    .exactOptional(),
  group: z
    .string()
    .meta({
      description:
        'Free-form grouping of related checks, e.g. base or vpc-write. Groupings may change as validations evolve',
    })
    .exactOptional(),
})

export type ByocInfrastructureValidationCheck = z.infer<
  typeof ByocInfrastructureValidationCheckSchema
>

export const ByocInfrastructureValidationSchema = z.object({
  cloudProvider: z
    .enum(['gcp', 'aws', 'azure'])
    .meta({ description: 'Cloud provider of the requested region' })
    .exactOptional(),
  allPassed: z.boolean().meta({ description: 'True when every check passed' }).exactOptional(),
  anyPassed: z
    .boolean()
    .meta({ description: 'True when at least one check passed' })
    .exactOptional(),
  supported: z
    .boolean()
    .meta({
      description:
        'Whether preflight validation is implemented for the requested cloud and configuration. When false, an empty check list means nothing was verified rather than everything passed',
    })
    .exactOptional(),
  checks: z
    .array(ByocInfrastructureValidationCheckSchema)
    .meta({ description: 'Individual permission checks with their outcomes' })
    .exactOptional(),
})

export type ByocInfrastructureValidation = z.infer<typeof ByocInfrastructureValidationSchema>

export const ByocInfrastructureTagsResponseSchema = z.object({ tags: ByocInfrastructureTagsSchema })

export type ByocInfrastructureTagsResponse = z.infer<typeof ByocInfrastructureTagsResponseSchema>

export const ByocInfrastructurePrivateEndpointConfigSchema = z.object({
  endpointName: z
    .string()
    .meta({
      description:
        'Cloud-provider identifier of the private link endpoint service of the infrastructure: VPC endpoint service name on AWS, Private Service Connect service attachment on GCP, or Private Link service on Azure',
    }),
  privateDnsHostname: z
    .string()
    .meta({
      description:
        'Private DNS hostname under which services of the infrastructure are reachable over private link',
    }),
})

export type ByocInfrastructurePrivateEndpointConfig = z.infer<
  typeof ByocInfrastructurePrivateEndpointConfigSchema
>

export const ByocInfrastructureDetailsSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Unique identifier of the BYOC infrastructure' })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description:
        "State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready",
      examples: ['infra-ready'],
    })
    .exactOptional(),
  accountId: z
    .string()
    .meta({
      description:
        'Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID',
      examples: ['123456789012'],
    })
    .exactOptional(),
  regionId: z
    .enum([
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
    ])
    .meta({ description: 'Region the BYOC infrastructure is located in' })
    .exactOptional(),
  cloudProvider: z
    .enum(['gcp', 'aws', 'azure'])
    .meta({ description: 'Cloud provider of the region' })
    .exactOptional(),
  displayName: z
    .string()
    .meta({ description: 'Human readable name for infrastructure' })
    .exactOptional(),
  enablePrivateLink: z
    .boolean()
    .meta({ description: 'Whether private link connectivity is enabled on the infrastructure' })
    .exactOptional(),
  enablePrivateLoadBalancer: z
    .boolean()
    .meta({ description: 'Whether the private load balancer is enabled on the infrastructure' })
    .exactOptional(),
  enablePublicLoadBalancer: z
    .boolean()
    .meta({ description: 'Whether the public load balancer is enabled on the infrastructure' })
    .exactOptional(),
  vpcCidrRange: z
    .string()
    .meta({
      description: 'CIDR range of the ClickHouse-managed VPC. Absent for BYO-VPC infrastructures',
      examples: ['10.0.0.0/16'],
    })
    .exactOptional(),
  vpcAvailabilityZoneList: z
    .array(z.string())
    .meta({
      description: 'Availability zones the infrastructure spans',
      examples: [['us-east-1a', 'us-east-1b', 'us-east-1c']],
    })
    .exactOptional(),
  isByoVpc: z
    .boolean()
    .meta({
      description:
        'True when the infrastructure runs in a customer-provided VPC (BYO-VPC) instead of a ClickHouse-managed one',
    })
    .exactOptional(),
  byoVpcId: z
    .string()
    .meta({
      description: 'Customer VPC ID or network name (BYO-VPC only)',
      examples: ['vpc-0abc1234def567890'],
    })
    .exactOptional(),
  byoVpcPrivateSubnetIds: z
    .array(z.string())
    .meta({
      description: 'Customer private subnet IDs or names (BYO-VPC only; exactly one entry on GCP)',
    })
    .exactOptional(),
  byoVpcPodCidrRangeNames: z
    .array(z.string())
    .meta({
      description:
        'Secondary IP range names pinned for pod IPs (GCP BYO-VPC only). Absent when all secondary ranges are used',
    })
    .exactOptional(),
  byoVpcSharedVpcHostProjectId: z
    .string()
    .meta({
      description:
        'Shared VPC host project owning the VPC and subnet (GCP BYO-VPC only). Absent when the VPC lives in the service project',
    })
    .exactOptional(),
  gcpPscSubnetId: z
    .string()
    .meta({
      description:
        'Customer-provided Private Service Connect NAT subnet name configured for private link (GCP BYO-VPC only)',
    })
    .exactOptional(),
  accessModel: z
    .string()
    .meta({
      description:
        'Access model of the infrastructure: `standard` or `restricted`. With `restricted`, private link, load balancer and VPC fields are false or absent',
      examples: ['standard'],
    })
    .exactOptional(),
  restrictedFacts: ByocRestrictedFactsSchema.exactOptional(),
  connector: ByocConnectorSchema.exactOptional(),
})

export type ByocInfrastructureDetails = z.infer<typeof ByocInfrastructureDetailsSchema>

type ByocInfrastructureProgressStageType = {
  name?: string
  status?: 'not_started' | 'pending' | 'waiting' | 'in_progress' | 'ready' | 'failed'
  updatedAt?: string
  message?: string
  subStages?: ByocInfrastructureProgressStageType[]
}

export const ByocInfrastructureProgressStageSchema: z.ZodType<ByocInfrastructureProgressStageType> =
  z.object({
    name: z
      .string()
      .meta({ description: 'Name of the provisioning stage or resource', examples: ['vpc'] })
      .exactOptional(),
    status: z
      .enum(['not_started', 'pending', 'waiting', 'in_progress', 'ready', 'failed'])
      .meta({ description: 'Status of this stage', examples: ['ready'] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp the stage status last changed. ISO-8601' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Human readable detail for the current status, e.g. an error message' })
      .exactOptional(),
    subStages: z
      .array(z.lazy(() => ByocInfrastructureProgressStageSchema))
      .meta({ description: 'Nested stages; leaf entries are individual cloud resources' })
      .exactOptional(),
  })

export type ByocInfrastructureProgressStage = z.infer<typeof ByocInfrastructureProgressStageSchema>

export const ByocInfrastructureProgressSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Unique identifier of the BYOC infrastructure' })
    .exactOptional(),
  status: z
    .enum(['not_started', 'pending', 'waiting', 'in_progress', 'ready', 'failed'])
    .meta({
      description: 'Overall provisioning status of the infrastructure',
      examples: ['in_progress'],
    })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp the overall status last changed. ISO-8601' })
    .exactOptional(),
  stages: z
    .array(ByocInfrastructureProgressStageSchema)
    .meta({ description: 'Top-level provisioning stages with their nested resources' })
    .exactOptional(),
})

export type ByocInfrastructureProgress = z.infer<typeof ByocInfrastructureProgressSchema>

export const RBACPolicyTagsSchema = z.object({
  grants: z
    .array(z.string())
    .meta({ description: 'Optional list of database grants (e.g., database names)' })
    .exactOptional(),
  roleV2: z
    .enum(['sql-console-readonly', 'sql-console-admin'])
    .meta({ description: 'Optional SQL console role type' })
    .exactOptional(),
})

export type RBACPolicyTags = z.infer<typeof RBACPolicyTagsSchema>

export const RBACPolicySchema = z.object({
  id: z.string().meta({ description: 'Unique policy identifier' }).exactOptional(),
  roleId: z.string().meta({ description: 'ID of the role this policy belongs to' }).exactOptional(),
  tenantId: z
    .string()
    .meta({ description: 'Tenant resource ID (e.g., organization/uuid)' })
    .exactOptional(),
  allowDeny: z
    .enum(['ALLOW', 'DENY'])
    .meta({ description: 'Whether this policy allows or denies access' })
    .exactOptional(),
  permissions: z
    .array(z.string())
    .meta({ description: 'List of permissions granted or denied by this policy' })
    .exactOptional(),
  resources: z
    .array(z.string())
    .meta({
      description: 'List of resource IDs this policy applies to (e.g., instance/uuid, instance/*)',
    })
    .exactOptional(),
  tags: RBACPolicyTagsSchema.exactOptional(),
})

export type RBACPolicy = z.infer<typeof RBACPolicySchema>

export const RBACRoleSchema = z.object({
  id: z.string().meta({ description: 'Unique role identifier' }).exactOptional(),
  tenantId: z
    .string()
    .meta({ description: 'Tenant resource ID (e.g., organization/uuid)' })
    .exactOptional(),
  ownerId: z
    .string()
    .meta({ description: 'Owner resource ID (e.g., organization/uuid)' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the role' }).exactOptional(),
  type: z
    .enum(['system', 'custom'])
    .meta({ description: 'Whether this is a system role or a custom role' })
    .exactOptional(),
  actors: z
    .array(z.string())
    .meta({
      description:
        'List of actor resource IDs assigned to this role (e.g., user/uuid, apiKey/uuid)',
    })
    .exactOptional(),
  policies: z
    .array(RBACPolicySchema)
    .meta({ description: 'List of policies associated with this role' })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when the role was created. ISO-8601.' })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when the role was last updated. ISO-8601.' })
    .exactOptional(),
})

export type RBACRole = z.infer<typeof RBACRoleSchema>

export const RBACPolicyCreateRequestSchema = z.object({
  allowDeny: z
    .enum(['ALLOW', 'DENY'])
    .meta({ description: 'Whether this policy allows or denies access' }),
  permissions: z
    .array(z.string())
    .meta({
      description:
        'List of permissions to grant or deny (e.g., ["control-plane:organization:view"])',
    }),
  resources: z
    .array(z.string())
    .meta({
      description:
        'List of resource IDs this policy applies to (e.g., ["instance/uuid", "instance/*"])',
    }),
  tags: RBACPolicyTagsSchema.exactOptional(),
})

export type RBACPolicyCreateRequest = z.infer<typeof RBACPolicyCreateRequestSchema>

export const RoleCreateRequestSchema = z.object({
  name: z.string().meta({ description: 'Name of the role' }),
  actors: z
    .array(z.string())
    .meta({
      description:
        'List of actor resource IDs to assign to this role (e.g., ["user/uuid", "apiKey/uuid"])',
    }),
  policies: z
    .array(RBACPolicyCreateRequestSchema)
    .meta({ description: 'List of policies to create for this role' }),
})

export type RoleCreateRequest = z.infer<typeof RoleCreateRequestSchema>

export const RoleUpdateRequestSchema = z.object({
  name: z.string().meta({ description: 'New name for the role' }).exactOptional(),
  actors: z
    .array(z.string())
    .meta({ description: 'New list of actor resource IDs (replaces existing actors)' })
    .exactOptional(),
  policies: z
    .array(RBACPolicyCreateRequestSchema)
    .meta({ description: 'New list of policies (replaces existing policies)' })
    .exactOptional(),
})

export type RoleUpdateRequest = z.infer<typeof RoleUpdateRequestSchema>

export const UsageCostMetricsSchema = z.object({
  storageCHC: z
    .number()
    .meta({
      description:
        'Cost of storage in ClickHouse Credits (CHCs). Applies to dataWarehouse entities.',
    })
    .exactOptional(),
  backupCHC: z
    .number()
    .meta({
      description:
        'Cost of backup in ClickHouse Credits (CHCs). Applies to dataWarehouse entities.',
    })
    .exactOptional(),
  computeCHC: z
    .number()
    .meta({
      description:
        'Cost of compute in ClickHouse Credits (CHCs). Applies to service and clickpipe entities.',
    })
    .exactOptional(),
  dataTransferCHC: z
    .number()
    .meta({
      description:
        'Cost of data transfer in ClickHouse Credits (CHCs). Applies to clickpipe entities.',
    })
    .exactOptional(),
  initialLoadCHC: z
    .number()
    .meta({
      description:
        'Cost of initial load and resyncs in ClickHouse Credits (CHCs). Applies to clickpipe entities.',
    })
    .exactOptional(),
  publicDataTransferCHC: z
    .number()
    .meta({
      description:
        'Cost of data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    })
    .exactOptional(),
  interRegionTier1DataTransferCHC: z
    .number()
    .meta({
      description:
        'Cost of tier1 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    })
    .exactOptional(),
  interRegionTier2DataTransferCHC: z
    .number()
    .meta({
      description:
        'Cost of tier2 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    })
    .exactOptional(),
  interRegionTier3DataTransferCHC: z
    .number()
    .meta({
      description:
        'Cost of tier3 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    })
    .exactOptional(),
  interRegionTier4DataTransferCHC: z
    .number()
    .meta({
      description:
        'Cost of tier4 inter-region data transfer in ClickHouse Credits (CHCs). Applies to service entities.',
    })
    .exactOptional(),
})

export type UsageCostMetrics = z.infer<typeof UsageCostMetricsSchema>

export const UsageCostRecordSchema = z.object({
  dataWarehouseId: z
    .uuid()
    .meta({ description: 'ID of the dataWarehouse this entity belongs to (or is).' })
    .exactOptional(),
  serviceId: z
    .uuid()
    .nullable()
    .meta({
      description:
        'ID of the service this entity belongs to (or is). Set to null for dataWarehouse entities.',
    })
    .exactOptional(),
  date: z.iso
    .date()
    .meta({ description: 'Date of the usage. ISO-8601 date, based on the UTC timezone.' })
    .exactOptional(),
  entityType: z
    .enum(['datawarehouse', 'service', 'clickpipe'])
    .meta({ description: 'Type of the entity.' })
    .exactOptional(),
  entityId: z.uuid().meta({ description: 'Unique ID of the entity.' }).exactOptional(),
  entityName: z.string().meta({ description: 'Name of the entity.' }).exactOptional(),
  metrics: UsageCostMetricsSchema.exactOptional(),
  totalCHC: z
    .number()
    .meta({ description: 'Total cost of usage in ClickHouse Credits (CHCs) for this entity.' })
    .exactOptional(),
  locked: z
    .boolean()
    .meta({
      description:
        'When true, the record is immutable. Unlocked records are subject to change until locked.',
    })
    .exactOptional(),
})

export type UsageCostRecord = z.infer<typeof UsageCostRecordSchema>

export const UsageCostSchema = z.object({
  grandTotalCHC: z
    .number()
    .meta({ description: 'Grand total cost of usage in ClickHouse Credits (CHCs).' })
    .exactOptional(),
  costs: z
    .array(UsageCostRecordSchema)
    .meta({ description: 'List of daily, per-entity usage cost records.' })
    .exactOptional(),
})

export type UsageCost = z.infer<typeof UsageCostSchema>

export const CustomPrivateDnsMappingSchema = z.object({
  privateDnsName: z
    .string()
    .meta({
      description:
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
      examples: ['*.my-service.example.com'],
    })
    .exactOptional(),
  targetId: z
    .string()
    .meta({
      description:
        'Optional DNS target ID. For VPC_RESOURCE, it is the CHILD resource configuration ID (rcfg-…), or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, it is an AWS availability zone ID (for example use1-az1, not the zone name us-east-1a) that the endpoint service offers and ClickPipes supports in the region; if the endpoint is not in that zone yet, ClickPipes adds the zone to the endpoint. Cross-region VPC endpoint services reject targetId. Not supported for other endpoint types. Set it at create time to route a custom DNS name to that target. If the target is not reported in dnsTargets yet, the mapping is not served until it appears; it does not fall back to the default target. If omitted, the default target is used. For VPC_RESOURCE, once dnsTargets is non-empty, adding or changing a targetId requires an ID in that list; unchanged target IDs are not re-checked.',
      examples: ['rcfg-097648d8068504966'],
    })
    .exactOptional(),
})

export type CustomPrivateDnsMapping = z.infer<typeof CustomPrivateDnsMappingSchema>

export const ReversePrivateEndpointPrivateDnsMappingSchema = z.object({
  privateDnsName: z
    .string()
    .meta({
      description: 'Provider private DNS name reported by the Reverse Private Endpoint.',
      examples: ['my-service.example.com'],
    })
    .exactOptional(),
  internalDnsName: z
    .string()
    .meta({
      description: 'Internal DNS target for the provider private DNS name.',
      examples: [
        'vpce-0123456789abcdef0-abcdefg.vpce-svc-0123456789abcdef0.us-east-1.vpce.amazonaws.com',
      ],
    })
    .exactOptional(),
})

export type ReversePrivateEndpointPrivateDnsMapping = z.infer<
  typeof ReversePrivateEndpointPrivateDnsMappingSchema
>

export const ReversePrivateEndpointDnsTargetSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'DNS target ID. For VPC_RESOURCE, the associated CHILD resource configuration ID, or the configuration ID for a single resource. For VPC_ENDPOINT_SERVICE, the AWS availability zone ID of the zonal endpoint DNS name.',
      examples: ['rcfg-097648d8068504966'],
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        "DNS target kind. Current values: 'RESOURCE_CONFIGURATION', 'AVAILABILITY_ZONE'. RESOURCE_CONFIGURATION is used for VPC_RESOURCE targets and AVAILABILITY_ZONE for VPC_ENDPOINT_SERVICE zonal targets. New kinds may be added, so clients must accept unknown values.",
      examples: ['RESOURCE_CONFIGURATION'],
    })
    .exactOptional(),
  internalDnsName: z
    .string()
    .meta({
      description:
        'Internal DNS name currently reported for this target. To select a target for a custom private DNS mapping, use its id as targetId.',
      examples: [
        'vpce-052ef252671124ada.rcfg-097648d8068504966.4232ccc.vpc-lattice-rsc.us-east-1.on.aws',
      ],
    })
    .exactOptional(),
})

export type ReversePrivateEndpointDnsTarget = z.infer<typeof ReversePrivateEndpointDnsTargetSchema>

export const CreateReversePrivateEndpointSchema = z.object({
  description: z
    .string()
    .meta({
      description: 'Reverse private endpoint description. Maximum length is 255 characters.',
      examples: ['My reverse private endpoint'],
    }),
  type: z
    .enum(['VPC_ENDPOINT_SERVICE', 'VPC_RESOURCE', 'MSK_MULTI_VPC', 'GCP_PSC_SERVICE_ATTACHMENT'])
    .meta({ description: 'Reverse private endpoint type.', examples: ['VPC_ENDPOINT_SERVICE'] }),
  vpcEndpointServiceName: z
    .string()
    .meta({
      description: 'VPC endpoint service name.',
      examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567'],
    })
    .exactOptional(),
  vpcResourceConfigurationId: z
    .string()
    .meta({
      description: 'VPC resource configuration ID. Required for VPC_RESOURCE type.',
      examples: ['rcfg-12345678901234567'],
    })
    .exactOptional(),
  vpcResourceShareArn: z
    .string()
    .meta({
      description: 'VPC resource share ARN. Required for VPC_RESOURCE type.',
      examples: ['arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567'],
    })
    .exactOptional(),
  mskClusterArn: z
    .string()
    .meta({
      description: 'MSK cluster ARN. Required for MSK_MULTI_VPC type.',
      examples: [
        'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
      ],
    })
    .exactOptional(),
  mskAuthentication: z
    .enum(['SASL_IAM', 'SASL_SCRAM'])
    .meta({
      description: 'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
      examples: ['SASL_IAM'],
    })
    .exactOptional(),
  gcpServiceAttachment: z
    .string()
    .meta({
      description:
        'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
      examples: ['projects/my-project/regions/us-central1/serviceAttachments/my-service'],
    })
    .exactOptional(),
  customPrivateDnsMappings: z
    .array(CustomPrivateDnsMappingSchema)
    .meta({
      description:
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
      examples: [
        [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
      ],
    })
    .exactOptional(),
})

export type CreateReversePrivateEndpoint = z.infer<typeof CreateReversePrivateEndpointSchema>

export const UpdateReversePrivateEndpointSchema = z.object({
  customPrivateDnsMappings: z
    .array(CustomPrivateDnsMappingSchema)
    .meta({
      description:
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
      examples: [
        [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
      ],
    })
    .exactOptional(),
})

export type UpdateReversePrivateEndpoint = z.infer<typeof UpdateReversePrivateEndpointSchema>

export const ReversePrivateEndpointSchema = z.object({
  description: z
    .string()
    .meta({
      description: 'Reverse private endpoint description. Maximum length is 255 characters.',
      examples: ['My reverse private endpoint'],
    })
    .exactOptional(),
  type: z
    .enum(['VPC_ENDPOINT_SERVICE', 'VPC_RESOURCE', 'MSK_MULTI_VPC', 'GCP_PSC_SERVICE_ATTACHMENT'])
    .meta({ description: 'Reverse private endpoint type.', examples: ['VPC_ENDPOINT_SERVICE'] })
    .exactOptional(),
  vpcEndpointServiceName: z
    .string()
    .nullable()
    .meta({
      description: 'VPC endpoint service name.',
      examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567'],
    })
    .exactOptional(),
  vpcResourceConfigurationId: z
    .string()
    .nullable()
    .meta({
      description: 'VPC resource configuration ID. Required for VPC_RESOURCE type.',
      examples: ['rcfg-12345678901234567'],
    })
    .exactOptional(),
  vpcResourceShareArn: z
    .string()
    .nullable()
    .meta({
      description: 'VPC resource share ARN. Required for VPC_RESOURCE type.',
      examples: ['arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567'],
    })
    .exactOptional(),
  mskClusterArn: z
    .string()
    .nullable()
    .meta({
      description: 'MSK cluster ARN. Required for MSK_MULTI_VPC type.',
      examples: [
        'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
      ],
    })
    .exactOptional(),
  mskAuthentication: z
    .enum(['SASL_IAM', 'SASL_SCRAM'])
    .nullable()
    .meta({
      description: 'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
      examples: ['SASL_IAM'],
    })
    .exactOptional(),
  gcpServiceAttachment: z
    .string()
    .nullable()
    .meta({
      description:
        'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
      examples: ['projects/my-project/regions/us-central1/serviceAttachments/my-service'],
    })
    .exactOptional(),
  customPrivateDnsMappings: z
    .array(CustomPrivateDnsMappingSchema)
    .meta({
      description:
        'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
      examples: [
        [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
      ],
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'Reverse private endpoint ID.',
      examples: ['12345678-1234-1234-1234-123456789012'],
    })
    .exactOptional(),
  serviceId: z
    .uuid()
    .meta({
      description: 'ClickHouse service ID reverse private endpoint is associated with.',
      examples: ['12345678-1234-1234-1234-123456789012'],
    })
    .exactOptional(),
  endpointId: z
    .string()
    .meta({
      description: 'Reverse private endpoint endpoint ID.',
      examples: ['vpce-12345678901234567'],
    })
    .exactOptional(),
  dnsNames: z
    .array(z.string())
    .meta({
      description: 'Reverse private endpoint internal DNS names.',
      examples: [['vpce-12345678901234567-abcdefg.execute-api.us-east-1.vpce.amazonaws.com']],
    })
    .exactOptional(),
  privateDnsNames: z
    .array(z.string())
    .meta({
      description: 'Reverse private endpoint private DNS names.',
      examples: [['vpce-12345678901234567-abcdefg.execute-api.us-east-1.vpce.amazonaws.com']],
    })
    .exactOptional(),
  privateDnsMappings: z
    .array(ReversePrivateEndpointPrivateDnsMappingSchema)
    .meta({
      description:
        'Read-only provider private DNS names and their internal DNS targets reported by the Reverse Private Endpoint. For VPC_RESOURCE, this list can be empty when CHILD resources have no provider private DNS.',
      examples: [
        [{ privateDnsName: 'my-service.example.com', internalDnsName: 'internal.example.com' }],
      ],
    })
    .exactOptional(),
  dnsTargets: z
    .array(ReversePrivateEndpointDnsTargetSchema)
    .meta({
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
    })
    .exactOptional(),
  status: z
    .enum([
      'Unknown',
      'Provisioning',
      'Deleting',
      'Ready',
      'Failed',
      'PendingAcceptance',
      'Rejected',
      'Expired',
    ])
    .meta({ description: 'Reverse private endpoint status.', examples: ['Ready'] })
    .exactOptional(),
})

export type ReversePrivateEndpoint = z.infer<typeof ReversePrivateEndpointSchema>

export const PLAINSchema = z.object({
  username: z
    .string()
    .meta({ description: 'Database username.', examples: ['postgres_user'] })
    .exactOptional(),
  password: z
    .string()
    .meta({ description: 'Database password.', examples: ['your_secure_password'] })
    .exactOptional(),
})

export type PLAIN = z.infer<typeof PLAINSchema>

export const MskIamUserSchema = z.object({
  accessKeyId: z.string().meta({ description: 'IAM access key ID.' }).exactOptional(),
  secretKey: z.string().meta({ description: 'IAM secret key.' }).exactOptional(),
})

export type MskIamUser = z.infer<typeof MskIamUserSchema>

export const ServiceAccountSchema = z.object({
  serviceAccountFile: z
    .string()
    .meta({ description: 'Google Cloud service account JSON key file content, base64 encoded.' }),
})

export type ServiceAccount = z.infer<typeof ServiceAccountSchema>

export const ClickPipeKafkaOffsetSchema = z.object({
  strategy: z
    .enum(['from_beginning', 'from_latest', 'from_timestamp'])
    .meta({ description: 'Offset strategy.' })
    .exactOptional(),
  timestamp: z
    .string()
    .nullable()
    .meta({
      description:
        'A minute precision UTC timestamp to start from. Required for "from_timestamp" strategy.',
      examples: ['2021-01-01T00:00'],
    })
    .exactOptional(),
})

export type ClickPipeKafkaOffset = z.infer<typeof ClickPipeKafkaOffsetSchema>

export const ClickPipeKafkaConfluentSchemaRegistrySchema = z.object({
  type: z
    .literal('confluent')
    .meta({
      description:
        "Type of the schema registry. Defaults to 'confluent' (a Confluent-compatible REST registry).",
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Schema URL. HTTPS required.',
      examples: ['https://psrc-aa00.us-east-2.aws.confluent.cloud/schemas/ids/100004'],
    }),
  authentication: z
    .string()
    .meta({
      description:
        "Authentication type of the schema registry. One of 'PLAIN', 'CLIENT_CREDENTIALS'. PLAIN uses a username and password. CLIENT_CREDENTIALS uses the OAuth2 client credentials flow.",
      examples: ['PLAIN'],
    })
    .exactOptional(),
  caCertificate: z
    .string()
    .nullable()
    .meta({
      description: "PEM encoded CA certificates to validate the schema registry's certificate.",
    })
    .exactOptional(),
  tokenUrl: z
    .string()
    .nullable()
    .meta({
      description:
        'OAuth2 token endpoint. HTTPS required. Required when authentication is CLIENT_CREDENTIALS.',
      examples: ['https://auth.example.com/oauth2/v1/token'],
    })
    .exactOptional(),
  scope: z
    .string()
    .nullable()
    .meta({
      description:
        'Space-separated OAuth2 scopes to request. Only used when authentication is CLIENT_CREDENTIALS.',
      examples: ['schema_registry'],
    })
    .exactOptional(),
  audience: z
    .string()
    .nullable()
    .meta({
      description:
        'OAuth2 audience to request. Only used when authentication is CLIENT_CREDENTIALS.',
      examples: ['https://schema-registry.example.com'],
    })
    .exactOptional(),
})

export type ClickPipeKafkaConfluentSchemaRegistry = z.infer<
  typeof ClickPipeKafkaConfluentSchemaRegistrySchema
>

export const ClickPipeKafkaGlueSchemaRegistrySchema = z.object({
  type: z
    .literal('glue')
    .meta({
      description:
        "Type of the schema registry. Use 'glue' for the AWS Glue Schema Registry, which authenticates with IAM instead of credentials.",
    }),
  glueRegion: z
    .string()
    .meta({ description: 'AWS region of the Glue Schema Registry.', examples: ['us-east-1'] }),
  glueRegistryName: z
    .string()
    .meta({ description: 'Name of the Glue Schema Registry.', examples: ['my-registry'] }),
  glueRoleArn: z
    .string()
    .meta({
      description:
        'IAM role to assume for Glue Schema Registry access. Defaults to the iamRole of the Kafka source, so it is required when the source does not authenticate with IAM. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      examples: ['arn:aws:iam::123456789012:role/MyGlueRegistryRole'],
    })
    .exactOptional(),
})

export type ClickPipeKafkaGlueSchemaRegistry = z.infer<
  typeof ClickPipeKafkaGlueSchemaRegistrySchema
>

export const ClickPipeKafkaSchemaRegistrySchema = z.xor([
  ClickPipeKafkaConfluentSchemaRegistrySchema,
  ClickPipeKafkaGlueSchemaRegistrySchema,
])

export type ClickPipeKafkaSchemaRegistry = z.infer<typeof ClickPipeKafkaSchemaRegistrySchema>

export const ClickPipeKafkaSchemaRegistryCredentialsSchema = z.object({
  username: z.string().meta({ description: 'Username for the schema registry.' }),
  password: z.string().meta({ description: 'Password for the schema registry.' }),
})

export type ClickPipeKafkaSchemaRegistryCredentials = z.infer<
  typeof ClickPipeKafkaSchemaRegistryCredentialsSchema
>

export const ClickPipeKafkaSchemaRegistryClientCredentialsSchema = z.object({
  clientId: z.string().meta({ description: 'OAuth2 client ID for the schema registry.' }),
  clientSecret: z.string().meta({ description: 'OAuth2 client secret for the schema registry.' }),
})

export type ClickPipeKafkaSchemaRegistryClientCredentials = z.infer<
  typeof ClickPipeKafkaSchemaRegistryClientCredentialsSchema
>

export const ClickPipeMutateKafkaConfluentSchemaRegistrySchema = z.object({
  type: z
    .literal('confluent')
    .meta({
      description:
        "Type of the schema registry. Defaults to 'confluent' (a Confluent-compatible REST registry).",
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Schema URL. HTTPS required.',
      examples: ['https://psrc-aa00.us-east-2.aws.confluent.cloud/schemas/ids/100004'],
    }),
  authentication: z
    .string()
    .meta({
      description:
        "Authentication type of the schema registry. One of 'PLAIN', 'CLIENT_CREDENTIALS'. PLAIN uses a username and password. CLIENT_CREDENTIALS uses the OAuth2 client credentials flow.",
      examples: ['PLAIN'],
    }),
  caCertificate: z
    .string()
    .nullable()
    .meta({
      description: "PEM encoded CA certificates to validate the schema registry's certificate.",
    })
    .exactOptional(),
  tokenUrl: z
    .string()
    .nullable()
    .meta({
      description:
        'OAuth2 token endpoint. HTTPS required. Required when authentication is CLIENT_CREDENTIALS.',
      examples: ['https://auth.example.com/oauth2/v1/token'],
    })
    .exactOptional(),
  scope: z
    .string()
    .nullable()
    .meta({
      description:
        'Space-separated OAuth2 scopes to request. Only used when authentication is CLIENT_CREDENTIALS.',
      examples: ['schema_registry'],
    })
    .exactOptional(),
  audience: z
    .string()
    .nullable()
    .meta({
      description:
        'OAuth2 audience to request. Only used when authentication is CLIENT_CREDENTIALS.',
      examples: ['https://schema-registry.example.com'],
    })
    .exactOptional(),
  credentials: z
    .xor([
      ClickPipeKafkaSchemaRegistryCredentialsSchema,
      ClickPipeKafkaSchemaRegistryClientCredentialsSchema,
    ])
    .meta({
      description:
        'Credentials for the schema registry. Use a username and password for PLAIN, or a client ID and secret for CLIENT_CREDENTIALS.',
    }),
})

export type ClickPipeMutateKafkaConfluentSchemaRegistry = z.infer<
  typeof ClickPipeMutateKafkaConfluentSchemaRegistrySchema
>

export const ClickPipeMutateKafkaSchemaRegistrySchema = z.xor([
  ClickPipeMutateKafkaConfluentSchemaRegistrySchema,
  ClickPipeKafkaGlueSchemaRegistrySchema,
])

export type ClickPipeMutateKafkaSchemaRegistry = z.infer<
  typeof ClickPipeMutateKafkaSchemaRegistrySchema
>

export const AzureEventHubSchema = z.object({
  connectionString: z
    .string()
    .meta({ description: 'Connection string for Azure EventHub source.' })
    .exactOptional(),
})

export type AzureEventHub = z.infer<typeof AzureEventHubSchema>

export const MutualTLSSchema = z.object({
  certificate: z
    .string()
    .meta({ description: 'PEM encoded client certificate for mTLS authentication.' })
    .exactOptional(),
  privateKey: z
    .string()
    .meta({ description: 'PEM encoded client private key for mTLS authentication.' })
    .exactOptional(),
})

export type MutualTLS = z.infer<typeof MutualTLSSchema>

export const ClickPipeKafkaSourceSchema = z.object({
  type: z
    .enum([
      'kafka',
      'redpanda',
      'msk',
      'gcmk',
      'confluent',
      'warpstream',
      'azureeventhub',
      'dokafka',
    ])
    .meta({ description: 'Type of the Kafka source.' })
    .exactOptional(),
  format: z
    .enum(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf'])
    .meta({ description: 'Format of the Kafka source.' })
    .exactOptional(),
  brokers: z.string().meta({ description: 'Brokers of the Kafka source.' }).exactOptional(),
  topics: z
    .string()
    .meta({
      description:
        'One or more Kafka topics as a comma-separated string. All topics must have the same schema and are ingested into the same destination table by a single ClickPipe.',
      examples: ['topic1,topic2'],
    })
    .exactOptional(),
  consumerGroup: z
    .string()
    .nullable()
    .meta({
      description:
        'Consumer group of the Kafka source. If not provided "clickpipes-<<ID>>" will be used.',
      examples: ['my-clickpipe-consumer-group'],
    })
    .exactOptional(),
  authentication: z
    .enum([
      'PLAIN',
      'SCRAM-SHA-256',
      'SCRAM-SHA-512',
      'IAM_ROLE',
      'IAM_USER',
      'MUTUAL_TLS',
      'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
    ])
    .meta({
      description:
        'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
    })
    .exactOptional(),
  iamRole: z
    .string()
    .nullable()
    .meta({
      description:
        'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      examples: ['arn:aws:iam::123456789012:role/MyRole'],
    })
    .exactOptional(),
  offset: z.xor([ClickPipeKafkaOffsetSchema, z.null()]).exactOptional(),
  schemaRegistry: z.xor([ClickPipeKafkaSchemaRegistrySchema, z.null()]).exactOptional(),
  caCertificate: z
    .string()
    .nullable()
    .meta({ description: "PEM encoded CA certificates to validate the broker's certificate." })
    .exactOptional(),
  reversePrivateEndpointIds: z
    .array(z.string())
    .meta({
      description:
        'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
    })
    .exactOptional(),
  exactlyOnce: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enable exactly-once delivery. Guarantees every Kafka record is inserted exactly once across restarts and rebalances. Can only be set at pipe creation.',
    })
    .exactOptional(),
  tombstoneMode: z
    .enum(['delete', 'soft_delete'])
    .nullable()
    .meta({
      description:
        'How Kafka tombstone records are handled. Set to "delete" to delete the matching destination row; this requires exactly-once delivery. Set to "soft_delete" to write a row with the _is_deleted virtual column set to true; exactly-once delivery is not required. Can only be set at pipe creation.',
      examples: ['soft_delete'],
    })
    .exactOptional(),
})

export type ClickPipeKafkaSource = z.infer<typeof ClickPipeKafkaSourceSchema>

export const ClickPipePostKafkaSourceSchema = z.object({
  type: z
    .enum([
      'kafka',
      'redpanda',
      'msk',
      'gcmk',
      'confluent',
      'warpstream',
      'azureeventhub',
      'dokafka',
    ])
    .meta({ description: 'Type of the Kafka source.' }),
  format: z
    .enum(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf'])
    .meta({ description: 'Format of the Kafka source.' }),
  brokers: z.string().meta({ description: 'Brokers of the Kafka source.' }),
  topics: z
    .string()
    .meta({
      description:
        'One or more Kafka topics as a comma-separated string. All topics must have the same schema and are ingested into the same destination table by a single ClickPipe.',
      examples: ['topic1,topic2'],
    }),
  consumerGroup: z
    .string()
    .nullable()
    .meta({
      description:
        'Consumer group of the Kafka source. If not provided "clickpipes-<<ID>>" will be used.',
      examples: ['my-clickpipe-consumer-group'],
    })
    .exactOptional(),
  authentication: z
    .enum([
      'PLAIN',
      'SCRAM-SHA-256',
      'SCRAM-SHA-512',
      'IAM_ROLE',
      'IAM_USER',
      'MUTUAL_TLS',
      'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
    ])
    .meta({
      description:
        'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
    }),
  iamRole: z
    .string()
    .nullable()
    .meta({
      description:
        'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      examples: ['arn:aws:iam::123456789012:role/MyRole'],
    })
    .exactOptional(),
  offset: z.xor([ClickPipeKafkaOffsetSchema, z.null()]).exactOptional(),
  schemaRegistry: z.xor([ClickPipeMutateKafkaSchemaRegistrySchema, z.null()]).exactOptional(),
  caCertificate: z
    .string()
    .nullable()
    .meta({ description: "PEM encoded CA certificates to validate the broker's certificate." })
    .exactOptional(),
  reversePrivateEndpointIds: z
    .array(z.string())
    .meta({
      description:
        'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
    })
    .exactOptional(),
  exactlyOnce: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enable exactly-once delivery. Guarantees every Kafka record is inserted exactly once across restarts and rebalances. Can only be set at pipe creation.',
    })
    .exactOptional(),
  tombstoneMode: z
    .enum(['delete', 'soft_delete'])
    .nullable()
    .meta({
      description:
        'How Kafka tombstone records are handled. Set to "delete" to delete the matching destination row; this requires exactly-once delivery. Set to "soft_delete" to write a row with the _is_deleted virtual column set to true; exactly-once delivery is not required. Can only be set at pipe creation.',
      examples: ['soft_delete'],
    })
    .exactOptional(),
  credentials: z
    .xor([PLAINSchema, MskIamUserSchema, AzureEventHubSchema, MutualTLSSchema])
    .meta({
      description:
        'Credentials for Kafka source. Choose one that is supported by the authentication method.',
    })
    .exactOptional(),
  protobufSchema: z
    .string()
    .min(1)
    .max(1048576)
    .meta({
      description:
        'Base64-encoded .proto source or serialized FileDescriptorSet. Supported only with Protobuf format and cannot be combined with schemaRegistry.',
      examples: ['c3ludGF4ID0gInByb3RvMyI7IG1lc3NhZ2UgRXZlbnQge30='],
      writeOnly: true,
    })
    .exactOptional(),
})

export type ClickPipePostKafkaSource = z.infer<typeof ClickPipePostKafkaSourceSchema>

export const ClickPipePatchKafkaSourceSchema = z.object({
  authentication: z
    .enum([
      'PLAIN',
      'SCRAM-SHA-256',
      'SCRAM-SHA-512',
      'IAM_ROLE',
      'IAM_USER',
      'MUTUAL_TLS',
      'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
    ])
    .nullable()
    .meta({
      description:
        'Authentication method of the Kafka source. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. Supported authentication methods: kafka: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, msk: SCRAM-SHA-512, IAM_ROLE, IAM_USER, MUTUAL_TLS, gcmk: PLAIN, MUTUAL_TLS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY, confluent: PLAIN, SCRAM-SHA-512, MUTUAL_TLS, warpstream: PLAIN, azureeventhub: PLAIN, redpanda: SCRAM-SHA-256, SCRAM-SHA-512, MUTUAL_TLS, dokafka: SCRAM-SHA-256, MUTUAL_TLS',
    })
    .exactOptional(),
  iamRole: z
    .string()
    .nullable()
    .meta({
      description:
        'IAM role for the Kafka source. Use with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/kafka#iam',
      examples: ['arn:aws:iam::123456789012:role/MyRole'],
    })
    .exactOptional(),
  caCertificate: z
    .string()
    .nullable()
    .meta({ description: "PEM encoded CA certificates to validate the broker's certificate." })
    .exactOptional(),
  reversePrivateEndpointIds: z
    .array(z.string())
    .meta({
      description:
        'Reverse private endpoint UUIDs used for a secure private connection to the Kafka source.',
    })
    .exactOptional(),
  credentials: z
    .xor([PLAINSchema, MskIamUserSchema, AzureEventHubSchema, MutualTLSSchema])
    .meta({
      description:
        'Credentials for Kafka source. Choose one that is supported by the authentication method.',
    })
    .exactOptional(),
})

export type ClickPipePatchKafkaSource = z.infer<typeof ClickPipePatchKafkaSourceSchema>

export const ClickPipeKinesisSchemaRegistrySchema = z.object({
  type: z
    .literal('glue')
    .meta({
      description:
        'Type of the schema registry. Kinesis ClickPipes support the AWS Glue Schema Registry, which authenticates with IAM instead of credentials.',
    }),
  glueRegion: z
    .string()
    .meta({ description: 'AWS region of the Glue Schema Registry.', examples: ['us-east-1'] }),
  glueRegistryName: z
    .string()
    .meta({ description: 'Name of the Glue Schema Registry.', examples: ['my-registry'] }),
  glueRoleArn: z
    .string()
    .nullable()
    .meta({
      description:
        'IAM role to assume for Glue Schema Registry access. Defaults to the IAM identity of the Kinesis source.',
      examples: ['arn:aws:iam::123456789012:role/MyGlueRegistryRole'],
    })
    .exactOptional(),
})

export type ClickPipeKinesisSchemaRegistry = z.infer<typeof ClickPipeKinesisSchemaRegistrySchema>

export const ClickPipeKinesisSourceSchema = z.object({
  format: z
    .enum(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf'])
    .meta({ description: 'Format of the Kinesis stream.' })
    .exactOptional(),
  streamName: z
    .string()
    .meta({ description: 'Name of the Kinesis stream.', examples: ['my-stream'] })
    .exactOptional(),
  region: z
    .string()
    .meta({ description: 'AWS region of the Kinesis stream.', examples: ['us-east-1'] })
    .exactOptional(),
  useEnhancedFanOut: z
    .boolean()
    .nullable()
    .meta({ description: 'Use enhanced fan-out for the Kinesis stream.' })
    .exactOptional(),
  iteratorType: z
    .enum(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP'])
    .meta({
      description:
        'Type of iterator to use when reading from the Kinesis stream. If AT_TIMESTAMP is used, the timestamp field must be provided.',
    })
    .exactOptional(),
  timestamp: z
    .int()
    .nullable()
    .meta({
      description:
        'UNIX timestamp to start reading from the Kinesis stream. Required if iteratorType is AT_TIMESTAMP.',
      examples: [1615766400],
    })
    .exactOptional(),
  authentication: z
    .enum(['IAM_ROLE', 'IAM_USER'])
    .meta({ description: 'Authentication method to use with the Kinesis stream.' })
    .exactOptional(),
  iamRole: z
    .string()
    .nullable()
    .meta({
      description: 'IAM role to use for authentication. Required if IAM_ROLE is used.',
      examples: ['arn:aws:iam::123456789012:role/MyRole'],
    })
    .exactOptional(),
  schemaRegistry: z.xor([ClickPipeKinesisSchemaRegistrySchema, z.null()]).exactOptional(),
})

export type ClickPipeKinesisSource = z.infer<typeof ClickPipeKinesisSourceSchema>

export const ClickPipePostKinesisSourceSchema = z.object({
  format: z
    .enum(['JSONEachRow', 'Avro', 'AvroConfluent', 'Protobuf'])
    .meta({ description: 'Format of the Kinesis stream.' })
    .exactOptional(),
  streamName: z
    .string()
    .meta({ description: 'Name of the Kinesis stream.', examples: ['my-stream'] })
    .exactOptional(),
  region: z
    .string()
    .meta({ description: 'AWS region of the Kinesis stream.', examples: ['us-east-1'] })
    .exactOptional(),
  useEnhancedFanOut: z
    .boolean()
    .nullable()
    .meta({ description: 'Use enhanced fan-out for the Kinesis stream.' })
    .exactOptional(),
  iteratorType: z
    .enum(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP'])
    .meta({
      description:
        'Type of iterator to use when reading from the Kinesis stream. If AT_TIMESTAMP is used, the timestamp field must be provided.',
    })
    .exactOptional(),
  timestamp: z
    .int()
    .nullable()
    .meta({
      description:
        'UNIX timestamp to start reading from the Kinesis stream. Required if iteratorType is AT_TIMESTAMP.',
      examples: [1615766400],
    })
    .exactOptional(),
  authentication: z
    .enum(['IAM_ROLE', 'IAM_USER'])
    .meta({ description: 'Authentication method to use with the Kinesis stream.' })
    .exactOptional(),
  iamRole: z
    .string()
    .nullable()
    .meta({
      description: 'IAM role to use for authentication. Required if IAM_ROLE is used.',
      examples: ['arn:aws:iam::123456789012:role/MyRole'],
    })
    .exactOptional(),
  schemaRegistry: z.xor([ClickPipeKinesisSchemaRegistrySchema, z.null()]).exactOptional(),
  accessKey: z.xor([MskIamUserSchema, z.null()]).exactOptional(),
  protobufSchema: z
    .string()
    .min(1)
    .max(1048576)
    .meta({
      description:
        'Base64-encoded .proto source or serialized FileDescriptorSet. Required with Protobuf format unless a schema registry is configured, and not supported with other formats.',
      examples: ['c3ludGF4ID0gInByb3RvMyI7IG1lc3NhZ2UgRXZlbnQge30='],
      writeOnly: true,
    })
    .exactOptional(),
})

export type ClickPipePostKinesisSource = z.infer<typeof ClickPipePostKinesisSourceSchema>

export const ClickPipePatchKinesisSourceSchema = z.object({
  authentication: z
    .enum(['IAM_ROLE', 'IAM_USER'])
    .nullable()
    .meta({ description: 'Authentication method to use with the Kinesis stream.' })
    .exactOptional(),
  iamRole: z
    .string()
    .nullable()
    .meta({
      description: 'IAM role to use for authentication. Required if IAM_ROLE is used.',
      examples: ['arn:aws:iam::123456789012:role/MyRole'],
    })
    .exactOptional(),
  accessKey: z.xor([MskIamUserSchema, z.null()]).exactOptional(),
})

export type ClickPipePatchKinesisSource = z.infer<typeof ClickPipePatchKinesisSourceSchema>

export const ClickPipeObjectStorageSourceSchema = z.object({
  type: z
    .enum(['s3', 'gcs', 'dospaces', 'azureblobstorage', 'cloudflarer2', 'ovhobjectstorage'])
    .meta({ description: 'Type of the ObjectStorage source.' })
    .exactOptional(),
  format: z
    .enum([
      'JSONEachRow',
      'JSONAsObject',
      'CSV',
      'CSVWithNames',
      'TabSeparated',
      'TabSeparatedWithNames',
      'Parquet',
      'Avro',
    ])
    .meta({ description: 'Format of the files.' })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description:
        'Provide a path to the file(s) you want to ingest. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      examples: ['https://datasets-documentation.s3.eu-west-3.amazonaws.com/http/**.ndjson.gz'],
    })
    .exactOptional(),
  delimiter: z
    .string()
    .nullable()
    .meta({ description: 'Delimiter used in the files.', examples: [','] })
    .exactOptional(),
  skipFirstLines: z
    .int()
    .min(0)
    .max(100)
    .meta({
      description:
        'Number of lines to skip at the start of each file. Only for TabSeparated and TabSeparatedWithNames formats. Can only be set at pipe creation.',
      examples: [1],
    })
    .exactOptional(),
  compression: z
    .enum(['none', 'gzip', 'gz', 'brotli', 'br', 'xz', 'LZMA', 'zstd', 'auto'])
    .nullable()
    .meta({ description: 'Compression algorithm used for the files.', examples: ['auto'] })
    .exactOptional(),
  isContinuous: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If set to true, the pipe will continuously read new files from the source. If set to false, the pipe will read the files only once. New files have to be uploaded lexically order.',
    })
    .exactOptional(),
  queueUrl: z
    .string()
    .nullable()
    .meta({
      description:
        'Queue URL for event-based continuous ingestion. For S3, provide an SQS queue URL. For GCS, provide a Pub/Sub subscription (e.g. projects/{project}/subscriptions/{name}). When provided, files are ingested based on event notifications rather than lexicographical order. Only applicable when isContinuous is true and authentication is not public.',
      examples: ['https://sqs.us-east-1.amazonaws.com/123456789012/MyQueue'],
    })
    .exactOptional(),
  skipInitialLoad: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
    })
    .exactOptional(),
  startAfter: z
    .string()
    .nullable()
    .meta({
      description:
        'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
      examples: ['events/2026-06-01/'],
    })
    .exactOptional(),
  authentication: z
    .enum([
      'IAM_ROLE',
      'IAM_USER',
      'CONNECTION_STRING',
      'SERVICE_ACCOUNT',
      'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
    ])
    .nullable()
    .meta({
      description:
        'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
    })
    .exactOptional(),
  iamRole: z
    .string()
    .nullable()
    .meta({
      description:
        'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
      examples: ['arn:aws:iam::123456789012:role/MyRole'],
    })
    .exactOptional(),
  connectionString: z
    .string()
    .nullable()
    .meta({
      description:
        'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
      examples: [
        'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
      ],
    })
    .exactOptional(),
  path: z
    .string()
    .nullable()
    .meta({
      description:
        'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      examples: ['data/logs/*.json'],
    })
    .exactOptional(),
  azureContainerName: z
    .string()
    .nullable()
    .meta({
      description: 'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
      examples: ['mycontainer'],
    })
    .exactOptional(),
})

export type ClickPipeObjectStorageSource = z.infer<typeof ClickPipeObjectStorageSourceSchema>

export const ClickPipePostObjectStorageSourceSchema = z.object({
  type: z
    .enum(['s3', 'gcs', 'dospaces', 'azureblobstorage', 'cloudflarer2', 'ovhobjectstorage'])
    .meta({ description: 'Type of the ObjectStorage source.' })
    .exactOptional(),
  format: z
    .enum([
      'JSONEachRow',
      'JSONAsObject',
      'CSV',
      'CSVWithNames',
      'TabSeparated',
      'TabSeparatedWithNames',
      'Parquet',
      'Avro',
    ])
    .meta({ description: 'Format of the files.' })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description:
        'Provide a path to the file(s) you want to ingest. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      examples: ['https://datasets-documentation.s3.eu-west-3.amazonaws.com/http/**.ndjson.gz'],
    })
    .exactOptional(),
  delimiter: z
    .string()
    .nullable()
    .meta({ description: 'Delimiter used in the files.', examples: [','] })
    .exactOptional(),
  skipFirstLines: z
    .int()
    .min(0)
    .max(100)
    .meta({
      description:
        'Number of lines to skip at the start of each file. Only for TabSeparated and TabSeparatedWithNames formats. Can only be set at pipe creation.',
      examples: [1],
    })
    .exactOptional(),
  compression: z
    .enum(['none', 'gzip', 'gz', 'brotli', 'br', 'xz', 'LZMA', 'zstd', 'auto'])
    .nullable()
    .meta({ description: 'Compression algorithm used for the files.', examples: ['auto'] })
    .exactOptional(),
  isContinuous: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If set to true, the pipe will continuously read new files from the source. If set to false, the pipe will read the files only once. New files have to be uploaded lexically order.',
    })
    .exactOptional(),
  queueUrl: z
    .string()
    .nullable()
    .meta({
      description:
        'Queue URL for event-based continuous ingestion. For S3, provide an SQS queue URL. For GCS, provide a Pub/Sub subscription (e.g. projects/{project}/subscriptions/{name}). When provided, files are ingested based on event notifications rather than lexicographical order. Only applicable when isContinuous is true and authentication is not public.',
      examples: ['https://sqs.us-east-1.amazonaws.com/123456789012/MyQueue'],
    })
    .exactOptional(),
  skipInitialLoad: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
    })
    .exactOptional(),
  startAfter: z
    .string()
    .nullable()
    .meta({
      description:
        'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
      examples: ['events/2026-06-01/'],
    })
    .exactOptional(),
  authentication: z
    .enum([
      'IAM_ROLE',
      'IAM_USER',
      'CONNECTION_STRING',
      'SERVICE_ACCOUNT',
      'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
    ])
    .nullable()
    .meta({
      description:
        'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
    })
    .exactOptional(),
  iamRole: z
    .string()
    .nullable()
    .meta({
      description:
        'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
      examples: ['arn:aws:iam::123456789012:role/MyRole'],
    })
    .exactOptional(),
  connectionString: z
    .string()
    .nullable()
    .meta({
      description:
        'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
      examples: [
        'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
      ],
    })
    .exactOptional(),
  path: z
    .string()
    .nullable()
    .meta({
      description:
        'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      examples: ['data/logs/*.json'],
    })
    .exactOptional(),
  azureContainerName: z
    .string()
    .nullable()
    .meta({
      description: 'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
      examples: ['mycontainer'],
    })
    .exactOptional(),
  accessKey: z.xor([MskIamUserSchema, z.null()]).exactOptional(),
  serviceAccountKey: z
    .string()
    .nullable()
    .meta({
      description:
        'Base64-encoded GCP service account JSON key. Required when authentication is SERVICE_ACCOUNT.',
    })
    .exactOptional(),
})

export type ClickPipePostObjectStorageSource = z.infer<
  typeof ClickPipePostObjectStorageSourceSchema
>

export const ClickPipePatchObjectStorageSourceSchema = z.object({
  skipInitialLoad: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If set to true, skips the initial load and only ingests files delivered by queue notifications. Only applicable when queueUrl is provided.',
    })
    .exactOptional(),
  startAfter: z
    .string()
    .nullable()
    .meta({
      description:
        'Skip all files up to and including this object key during the initial load. Cannot be provided when skipInitialLoad is true.',
      examples: ['events/2026-06-01/'],
    })
    .exactOptional(),
  authentication: z
    .enum([
      'IAM_ROLE',
      'IAM_USER',
      'CONNECTION_STRING',
      'SERVICE_ACCOUNT',
      'SERVICE_ACCOUNT_WORKLOAD_IDENTITY',
    ])
    .nullable()
    .meta({
      description:
        'Authentication method. IAM_USER is for S3, GCS, and DigitalOcean Spaces. IAM_ROLE is for S3 only. SERVICE_ACCOUNT is for GCS only. For GCS, SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources. CONNECTION_STRING is for Azure Blob Storage. PUBLIC uses no authentication.',
    })
    .exactOptional(),
  iamRole: z
    .string()
    .nullable()
    .meta({
      description:
        'IAM role to be used with IAM role authentication. Read more in ClickPipes documentation: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#authentication',
      examples: ['arn:aws:iam::123456789012:role/MyRole'],
    })
    .exactOptional(),
  connectionString: z
    .string()
    .nullable()
    .meta({
      description:
        'Connection string for Azure Blob Storage authentication. Required when authentication is CONNECTION_STRING.',
      examples: [
        'DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net',
      ],
    })
    .exactOptional(),
  path: z
    .string()
    .nullable()
    .meta({
      description:
        'Path to the file(s) within the Azure container. Used for Azure Blob Storage sources. You can specify multiple files using bash-like wildcards. For more information, see the documentation on using wildcards in path: https://clickhouse.com/docs/en/integrations/clickpipes/object-storage#limitations',
      examples: ['data/logs/*.json'],
    })
    .exactOptional(),
  azureContainerName: z
    .string()
    .nullable()
    .meta({
      description: 'Container name for Azure Blob Storage. Required when type is azureblobstorage.',
      examples: ['mycontainer'],
    })
    .exactOptional(),
  accessKey: z.xor([MskIamUserSchema, z.null()]).exactOptional(),
  serviceAccountKey: z
    .string()
    .nullable()
    .meta({
      description:
        'Base64-encoded GCP service account JSON key. Required when authentication is SERVICE_ACCOUNT.',
    })
    .exactOptional(),
})

export type ClickPipePatchObjectStorageSource = z.infer<
  typeof ClickPipePatchObjectStorageSourceSchema
>

export const ClickPipePostgresPipeSettingsSchema = z.object({
  syncIntervalSeconds: z
    .int()
    .min(1)
    .meta({
      description: 'Interval in seconds to sync data from Postgres during CDC replication.',
      examples: [60],
    })
    .exactOptional(),
  pullBatchSize: z
    .int()
    .min(1)
    .meta({
      description: 'Number of rows to pull in each batch during CDC replication.',
      examples: [1000],
    })
    .exactOptional(),
  publicationName: z
    .string()
    .meta({
      description:
        'PostgreSQL publication name to use for CDC replication. If not provided, ClickPipes will create one automatically.',
      examples: ['clickpipes_publication'],
    })
    .exactOptional(),
  replicationMode: z
    .enum(['cdc', 'snapshot', 'cdc_only'])
    .meta({
      description:
        'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
      examples: ['cdc'],
    })
    .exactOptional(),
  replicationSlotName: z
    .string()
    .meta({
      description:
        'PostgreSQL replication slot name. Only valid for "cdc_only" mode. For "cdc" mode, ClickPipes creates the slot automatically.',
      examples: ['clickpipes_slot'],
    })
    .exactOptional(),
  allowNullableColumns: z
    .boolean()
    .meta({
      description:
        'Preserve nullability from Postgres in the destination ClickHouse table. When true, columns without NOT NULL constraints are created as Nullable(...). When false, all columns are non-nullable and NULL values are replaced with the default value for the type. Note: Nullable types have performance overhead in ClickHouse.',
      examples: [false],
    })
    .exactOptional(),
  initialLoadParallelism: z
    .int()
    .min(1)
    .max(64)
    .meta({
      description: 'Number of parallel workers to use per table in the initial snapshot phase.',
      examples: [4],
    })
    .exactOptional(),
  snapshotNumRowsPerPartition: z
    .int()
    .min(1000)
    .meta({
      description: 'Number of rows per partition during the snapshot phase.',
      examples: [100000],
    })
    .exactOptional(),
  snapshotNumberOfParallelTables: z
    .int()
    .min(1)
    .max(64)
    .meta({
      description: 'Number of tables to snapshot in parallel during the initial load phase.',
      examples: [1],
    })
    .exactOptional(),
  enableFailoverSlots: z
    .boolean()
    .meta({
      description:
        'Enable failover support for the replication slot on PG17 and newer. Only applicable when ClickPipes creates the replication slot (i.e., replicationSlotName is NOT provided).',
      examples: [false],
    })
    .exactOptional(),
  deleteOnMerge: z
    .boolean()
    .meta({
      description:
        'Enable hard delete behavior in ReplacingMergeTree for PostgreSQL DELETE operations.',
      examples: [false],
    })
    .exactOptional(),
  useJsonNativeFormat: z
    .boolean()
    .meta({
      description:
        'Store json and jsonb columns in native ClickHouse JSON format (requires ClickHouse 25.3+). Non-object values are wrapped as {"_value": ...}, and json[]/jsonb[] become Array(JSON). When disabled, JSON data is stored as String. Can only be set at creation. Must be enabled for your organization.',
      examples: [false],
    })
    .exactOptional(),
})

export type ClickPipePostgresPipeSettings = z.infer<typeof ClickPipePostgresPipeSettingsSchema>

export const ClickPipePatchPostgresPipeSettingsSchema = z.object({
  syncIntervalSeconds: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description: 'Interval in seconds to sync data from Postgres during CDC replication.',
      examples: [60],
    })
    .exactOptional(),
  pullBatchSize: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description: 'Number of rows to pull in each batch during CDC replication.',
      examples: [1000],
    })
    .exactOptional(),
})

export type ClickPipePatchPostgresPipeSettings = z.infer<
  typeof ClickPipePatchPostgresPipeSettingsSchema
>

export const ClickPipePostgresPipeTableMappingSchema = z.object({
  sourceSchemaName: z
    .string()
    .meta({ description: 'PostgreSQL source schema name.', examples: ['public'] })
    .exactOptional(),
  sourceTable: z
    .string()
    .meta({ description: 'PostgreSQL source table name.', examples: ['users'] })
    .exactOptional(),
  targetTable: z
    .string()
    .meta({
      description:
        'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_schema_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
      examples: ['public_users'],
    })
    .exactOptional(),
  excludedColumns: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'List of column names to exclude from replication. Column names must be unique within this list.',
      examples: [['internal_id', 'temp_data']],
    })
    .exactOptional(),
  useCustomSortingKey: z
    .boolean()
    .meta({
      description:
        'Whether to use a custom sorting key. If true, sortingKeys must be provided. If false or omitted, the default sorting key is the PostgreSQL primary key.',
      examples: [false],
    })
    .exactOptional(),
  sortingKeys: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. Only used when useCustomSortingKey is true. Column names must be unique within this list.',
      examples: [['created_at_date', 'event_id']],
    })
    .exactOptional(),
  tableEngine: z
    .enum(['MergeTree', 'ReplacingMergeTree', 'Null'])
    .meta({
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      examples: ['ReplacingMergeTree'],
    })
    .exactOptional(),
  partitionKey: z
    .string()
    .meta({
      description:
        'Custom partitioning column used for parallel snapshotting. Only beneficial for PostgreSQL 13 (no benefit for PG14+, which supports indexed ctid scans). Must be an indexed column of type: `smallint`, `integer`, `bigint`, `timestamp without time zone`, or `timestamp with time zone`. Unrelated to ClickHouse partitioning.',
      examples: ['id'],
    })
    .exactOptional(),
  partitionByExpr: z
    .string()
    .meta({
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      examples: ['toYYYYMM(created_at)'],
    })
    .exactOptional(),
})

export type ClickPipePostgresPipeTableMapping = z.infer<
  typeof ClickPipePostgresPipeTableMappingSchema
>

export const ClickPipePatchPostgresPipeRemoveTableMappingSchema = z.object({
  sourceSchemaName: z
    .string()
    .nullable()
    .meta({ description: 'PostgreSQL source schema name.', examples: ['public'] })
    .exactOptional(),
  sourceTable: z
    .string()
    .nullable()
    .meta({ description: 'PostgreSQL source table name.', examples: ['users'] })
    .exactOptional(),
  targetTable: z
    .string()
    .nullable()
    .meta({
      description:
        'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_schema_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
      examples: ['public_users'],
    })
    .exactOptional(),
  tableEngine: z
    .enum(['MergeTree', 'ReplacingMergeTree', 'Null'])
    .nullable()
    .meta({
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      examples: ['ReplacingMergeTree'],
    })
    .exactOptional(),
  partitionKey: z
    .string()
    .nullable()
    .meta({
      description:
        'Custom partitioning column used for parallel snapshotting. Only beneficial for PostgreSQL 13 (no benefit for PG14+, which supports indexed ctid scans). Must be an indexed column of type: `smallint`, `integer`, `bigint`, `timestamp without time zone`, or `timestamp with time zone`. Unrelated to ClickHouse partitioning.',
      examples: ['id'],
    })
    .exactOptional(),
  partitionByExpr: z
    .string()
    .nullable()
    .meta({
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      examples: ['toYYYYMM(created_at)'],
    })
    .exactOptional(),
})

export type ClickPipePatchPostgresPipeRemoveTableMapping = z.infer<
  typeof ClickPipePatchPostgresPipeRemoveTableMappingSchema
>

export const ClickPipePostgresSourceSchema = z.object({
  type: z
    .enum([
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
    ])
    .nullable()
    .meta({ description: 'Type of the Postgres source. Defaults to "postgres" if not specified.' })
    .exactOptional(),
  host: z
    .string()
    .meta({
      description:
        'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      examples: ['my-postgres-server.example.com'],
    })
    .exactOptional(),
  port: z
    .int()
    .min(1)
    .max(65535)
    .meta({ description: 'PostgreSQL server port.', examples: [5432] })
    .exactOptional(),
  database: z
    .string()
    .meta({
      description: 'PostgreSQL database name to replicate from.',
      examples: ['production_db'],
    })
    .exactOptional(),
  authentication: z
    .enum(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'])
    .meta({
      description:
        'Authentication method for Postgres connection. IAM_ROLE is only available for services on AWS.',
      examples: ['IAM_ROLE'],
    })
    .exactOptional(),
  iamRole: z
    .string()
    .meta({
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
    })
    .exactOptional(),
  tlsHost: z
    .string()
    .meta({
      description: 'TLS/SSL host for secure connections.',
      examples: ['my-postgres-server.example.com'],
    })
    .exactOptional(),
  caCertificate: z
    .string()
    .meta({
      description: 'PEM encoded CA certificate to validate the Postgres server certificate.',
      examples: ['-----BEGIN CERTIFICATE-----\n...'],
    })
    .exactOptional(),
  disableTls: z
    .boolean()
    .meta({
      description:
        'Disable TLS for the Postgres connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  skipCertVerification: z
    .boolean()
    .meta({
      description:
        'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  settings: ClickPipePostgresPipeSettingsSchema.exactOptional(),
  tableMappings: z
    .array(ClickPipePostgresPipeTableMappingSchema)
    .meta({
      description:
        'List of table mappings defining which PostgreSQL tables to replicate and how they map to ClickHouse tables.',
    })
    .exactOptional(),
})

export type ClickPipePostgresSource = z.infer<typeof ClickPipePostgresSourceSchema>

export const ClickPipeMutatePostgresSourceSchema = z.object({
  type: z
    .enum([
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
    ])
    .nullable()
    .meta({ description: 'Type of the Postgres source. Defaults to "postgres" if not specified.' })
    .exactOptional(),
  credentials: PLAINSchema.exactOptional(),
  host: z
    .string()
    .meta({
      description:
        'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      examples: ['my-postgres-server.example.com'],
    })
    .exactOptional(),
  port: z
    .int()
    .min(1)
    .max(65535)
    .meta({ description: 'PostgreSQL server port.', examples: [5432] })
    .exactOptional(),
  database: z
    .string()
    .meta({
      description: 'PostgreSQL database name to replicate from.',
      examples: ['production_db'],
    })
    .exactOptional(),
  settings: ClickPipePostgresPipeSettingsSchema.exactOptional(),
  authentication: z
    .enum(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'])
    .meta({
      description:
        'Authentication method for Postgres connection. IAM_ROLE is only available for services on AWS.',
      examples: ['IAM_ROLE'],
    })
    .exactOptional(),
  iamRole: z
    .string()
    .meta({
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
    })
    .exactOptional(),
  tlsHost: z
    .string()
    .meta({
      description: 'TLS/SSL host for secure connections.',
      examples: ['my-postgres-server.example.com'],
    })
    .exactOptional(),
  caCertificate: z
    .string()
    .meta({
      description: 'PEM encoded CA certificate to validate the Postgres server certificate.',
      examples: ['-----BEGIN CERTIFICATE-----\n...'],
    })
    .exactOptional(),
  disableTls: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Disable TLS for the Postgres connection. Use with caution in production environments. Defaults to false when omitted.',
      examples: [false],
    })
    .exactOptional(),
  skipCertVerification: z
    .boolean()
    .meta({
      description:
        'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  tableMappings: z
    .array(ClickPipePostgresPipeTableMappingSchema)
    .meta({
      description:
        'List of table mappings defining which PostgreSQL tables to replicate and how they map to ClickHouse tables.',
    })
    .exactOptional(),
})

export type ClickPipeMutatePostgresSource = z.infer<typeof ClickPipeMutatePostgresSourceSchema>

export const ClickPipePatchPostgresSourceSchema = z.object({
  credentials: PLAINSchema.exactOptional(),
  host: z
    .string()
    .nullable()
    .meta({
      description:
        'PostgreSQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      examples: ['my-postgres-server.example.com'],
    })
    .exactOptional(),
  port: z
    .int()
    .min(1)
    .max(65535)
    .nullable()
    .meta({ description: 'PostgreSQL server port.', examples: [5432] })
    .exactOptional(),
  database: z
    .string()
    .nullable()
    .meta({
      description: 'PostgreSQL database name to replicate from.',
      examples: ['production_db'],
    })
    .exactOptional(),
  tlsHost: z
    .string()
    .nullable()
    .meta({
      description: 'TLS/SSL host for secure connections.',
      examples: ['my-postgres-server.example.com'],
    })
    .exactOptional(),
  caCertificate: z
    .string()
    .nullable()
    .meta({
      description: 'PEM encoded CA certificate to validate the Postgres server certificate.',
      examples: ['-----BEGIN CERTIFICATE-----\n...'],
    })
    .exactOptional(),
  disableTls: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Disable TLS for the Postgres connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  skipCertVerification: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Skip TLS certificate verification for the Postgres connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  settings: ClickPipePatchPostgresPipeSettingsSchema.exactOptional(),
  tableMappingsToAdd: z
    .array(ClickPipePostgresPipeTableMappingSchema)
    .min(0)
    .meta({
      description:
        'Table mappings to add to the pipe. Can be an empty array if no tables are being added.',
    })
    .exactOptional(),
  tableMappingsToRemove: z
    .array(ClickPipePatchPostgresPipeRemoveTableMappingSchema)
    .min(0)
    .meta({
      description:
        'Table mappings to remove from the pipe. Only sourceSchemaName, sourceTable, and targetTable are required for removal.',
    })
    .exactOptional(),
})

export type ClickPipePatchPostgresSource = z.infer<typeof ClickPipePatchPostgresSourceSchema>

export const ClickPipeMySQLPipeSettingsSchema = z.object({
  syncIntervalSeconds: z
    .int()
    .min(1)
    .meta({
      description: 'Interval in seconds to sync data from MySQL during CDC replication.',
      examples: [60],
    })
    .exactOptional(),
  pullBatchSize: z
    .int()
    .min(1)
    .meta({
      description: 'Number of rows to pull in each batch during CDC replication.',
      examples: [1000],
    })
    .exactOptional(),
  replicationMode: z
    .enum(['cdc', 'snapshot', 'cdc_only'])
    .meta({
      description:
        'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
      examples: ['cdc'],
    }),
  replicationMechanism: z
    .enum(['GTID', 'FILE_POS'])
    .meta({
      description:
        'MySQL replication mechanism: "GTID" (Global Transaction Identifier) or "FILE_POS" (binary log file and position). Defaults to "GTID" if not specified. MariaDB supports "GTID" only. For "FILE_POS" on MySQL, contact support.',
      examples: ['GTID'],
    })
    .exactOptional(),
  useCompression: z
    .boolean()
    .meta({ description: 'Enable compression for the MySQL connection.', examples: [false] })
    .exactOptional(),
  allowNullableColumns: z
    .boolean()
    .meta({
      description:
        'Preserve nullability from MySQL in the destination ClickHouse table. When true, columns without NOT NULL constraints are created as Nullable(...). When false, all columns are non-nullable and NULL values are replaced with the default value for the type. Note: Nullable types have performance overhead in ClickHouse.',
      examples: [false],
    })
    .exactOptional(),
  initialLoadParallelism: z
    .int()
    .min(1)
    .max(64)
    .meta({
      description: 'Number of parallel workers to use per table in the initial snapshot phase.',
      examples: [4],
    })
    .exactOptional(),
  snapshotNumRowsPerPartition: z
    .int()
    .min(1000)
    .meta({
      description: 'Number of rows per partition during the snapshot phase.',
      examples: [100000],
    })
    .exactOptional(),
  snapshotNumberOfParallelTables: z
    .int()
    .min(1)
    .max(64)
    .meta({
      description: 'Number of tables to snapshot in parallel during the initial load phase.',
      examples: [1],
    })
    .exactOptional(),
  deleteOnMerge: z
    .boolean()
    .meta({
      description: 'Enable hard delete behavior in ReplacingMergeTree for MySQL DELETE operations.',
      examples: [false],
    })
    .exactOptional(),
  useJsonNativeFormat: z
    .boolean()
    .meta({
      description:
        'Store JSON columns in native ClickHouse JSON format (requires ClickHouse 25.3+). Non-object values are wrapped as {"_value": ...}. When disabled, JSON data is stored as String. Can only be set at creation. Must be enabled for your organization.',
      examples: [false],
    })
    .exactOptional(),
})

export type ClickPipeMySQLPipeSettings = z.infer<typeof ClickPipeMySQLPipeSettingsSchema>

export const ClickPipePatchMySQLPipeSettingsSchema = z.object({
  syncIntervalSeconds: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description: 'Interval in seconds to sync data from MySQL during CDC replication.',
      examples: [60],
    })
    .exactOptional(),
  pullBatchSize: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description: 'Number of rows to pull in each batch during CDC replication.',
      examples: [1000],
    })
    .exactOptional(),
  useCompression: z
    .boolean()
    .nullable()
    .meta({ description: 'Enable compression for the MySQL connection.', examples: [false] })
    .exactOptional(),
})

export type ClickPipePatchMySQLPipeSettings = z.infer<typeof ClickPipePatchMySQLPipeSettingsSchema>

export const ClickPipeMySQLPipeTableMappingSchema = z.object({
  sourceSchemaName: z
    .string()
    .meta({ description: 'MySQL source database name.', examples: ['my_database'] }),
  sourceTable: z.string().meta({ description: 'MySQL source table name.', examples: ['users'] }),
  targetTable: z
    .string()
    .meta({
      description:
        'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_database_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
      examples: ['my_database_users'],
    }),
  excludedColumns: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'List of column names to exclude from replication. Column names must be unique within this list.',
      examples: [['internal_id', 'temp_data']],
    })
    .exactOptional(),
  useCustomSortingKey: z
    .boolean()
    .meta({
      description:
        'Whether to use a custom sorting key. If true, sortingKeys must be provided. If false or omitted, the default sorting key is the MySQL primary key.',
      examples: [false],
    })
    .exactOptional(),
  sortingKeys: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. Only used when useCustomSortingKey is true. Column names must be unique within this list.',
      examples: [['created_at_date', 'event_id']],
    })
    .exactOptional(),
  tableEngine: z
    .enum(['MergeTree', 'ReplacingMergeTree', 'Null'])
    .meta({
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      examples: ['ReplacingMergeTree'],
    })
    .exactOptional(),
  partitionKey: z
    .string()
    .meta({
      description:
        'Custom partitioning column used for parallel snapshotting. Must be an indexed column of an integer, date, datetime or timestamp type. Unrelated to ClickHouse partitioning.',
      examples: ['id'],
    })
    .exactOptional(),
  partitionByExpr: z
    .string()
    .meta({
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      examples: ['toYYYYMM(created_at)'],
    })
    .exactOptional(),
})

export type ClickPipeMySQLPipeTableMapping = z.infer<typeof ClickPipeMySQLPipeTableMappingSchema>

export const ClickPipePatchMySQLPipeRemoveTableMappingSchema = z.object({
  sourceSchemaName: z
    .string()
    .nullable()
    .meta({ description: 'MySQL source database name.', examples: ['my_database'] }),
  sourceTable: z
    .string()
    .nullable()
    .meta({ description: 'MySQL source table name.', examples: ['users'] }),
  targetTable: z
    .string()
    .nullable()
    .meta({
      description:
        'ClickHouse target table name, optionally prefixed with schema name (e.g., "my_database_my_table"). The table will be created automatically if it does not exist. For snapshot mode, the target table must be empty.',
      examples: ['my_database_users'],
    }),
  tableEngine: z
    .enum(['MergeTree', 'ReplacingMergeTree', 'Null'])
    .nullable()
    .meta({
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      examples: ['ReplacingMergeTree'],
    })
    .exactOptional(),
  partitionKey: z
    .string()
    .nullable()
    .meta({
      description:
        'Custom partitioning column used for parallel snapshotting. Must be an indexed column of an integer, date, datetime or timestamp type. Unrelated to ClickHouse partitioning.',
      examples: ['id'],
    })
    .exactOptional(),
  partitionByExpr: z
    .string()
    .nullable()
    .meta({
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      examples: ['toYYYYMM(created_at)'],
    })
    .exactOptional(),
})

export type ClickPipePatchMySQLPipeRemoveTableMapping = z.infer<
  typeof ClickPipePatchMySQLPipeRemoveTableMappingSchema
>

export const ClickPipeMySQLSourceSchema = z.object({
  type: z
    .enum(['mysql', 'rdsmysql', 'auroramysql', 'cloudsqlmysql', 'mariadb', 'rdsmariadb'])
    .nullable()
    .meta({ description: 'Type of the MySQL source. Defaults to "mysql" if not specified.' })
    .exactOptional(),
  host: z
    .string()
    .meta({
      description:
        'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      examples: ['my-mysql-server.example.com'],
    }),
  port: z
    .int()
    .min(1)
    .max(65535)
    .meta({ description: 'MySQL server port.', examples: [3306] }),
  authentication: z
    .enum(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'])
    .meta({
      description:
        'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
      examples: ['basic'],
    })
    .exactOptional(),
  iamRole: z
    .string()
    .meta({
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
    })
    .exactOptional(),
  tlsHost: z
    .string()
    .meta({
      description: 'TLS/SSL host for secure connections.',
      examples: ['my-mysql-server.example.com'],
    })
    .exactOptional(),
  caCertificate: z
    .string()
    .meta({
      description: 'PEM encoded CA certificate to validate the MySQL server certificate.',
      examples: ['-----BEGIN CERTIFICATE-----\n...'],
    })
    .exactOptional(),
  disableTls: z
    .boolean()
    .meta({
      description:
        'Disable TLS for the MySQL connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  skipCertVerification: z
    .boolean()
    .meta({
      description:
        'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  serverId: z
    .int()
    .min(1)
    .max(4294967295)
    .meta({
      description:
        'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
      examples: [4242],
    })
    .exactOptional(),
  settings: ClickPipeMySQLPipeSettingsSchema,
  tableMappings: z
    .array(ClickPipeMySQLPipeTableMappingSchema)
    .meta({
      description:
        'List of table mappings defining which MySQL tables to replicate and how they map to ClickHouse tables.',
    }),
})

export type ClickPipeMySQLSource = z.infer<typeof ClickPipeMySQLSourceSchema>

export const ClickPipeMutateMySQLSourceSchema = z.object({
  type: z
    .enum(['mysql', 'rdsmysql', 'auroramysql', 'cloudsqlmysql', 'mariadb', 'rdsmariadb'])
    .nullable()
    .meta({ description: 'Type of the MySQL source. Defaults to "mysql" if not specified.' })
    .exactOptional(),
  credentials: PLAINSchema.exactOptional(),
  host: z
    .string()
    .meta({
      description:
        'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      examples: ['my-mysql-server.example.com'],
    }),
  port: z
    .int()
    .min(1)
    .max(65535)
    .meta({ description: 'MySQL server port.', examples: [3306] }),
  settings: ClickPipeMySQLPipeSettingsSchema,
  authentication: z
    .enum(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'])
    .meta({
      description:
        'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
      examples: ['basic'],
    })
    .exactOptional(),
  iamRole: z
    .string()
    .meta({
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
    })
    .exactOptional(),
  tlsHost: z
    .string()
    .meta({
      description: 'TLS/SSL host for secure connections.',
      examples: ['my-mysql-server.example.com'],
    })
    .exactOptional(),
  caCertificate: z
    .string()
    .meta({
      description: 'PEM encoded CA certificate to validate the MySQL server certificate.',
      examples: ['-----BEGIN CERTIFICATE-----\n...'],
    })
    .exactOptional(),
  disableTls: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Disable TLS for the MySQL connection. Use with caution in production environments. Defaults to false when omitted.',
      examples: [false],
    })
    .exactOptional(),
  skipCertVerification: z
    .boolean()
    .meta({
      description:
        'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  serverId: z
    .int()
    .min(1)
    .max(4294967295)
    .meta({
      description:
        'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
      examples: [4242],
    })
    .exactOptional(),
  tableMappings: z
    .array(ClickPipeMySQLPipeTableMappingSchema)
    .meta({
      description:
        'List of table mappings defining which MySQL tables to replicate and how they map to ClickHouse tables.',
    }),
})

export type ClickPipeMutateMySQLSource = z.infer<typeof ClickPipeMutateMySQLSourceSchema>

export const ClickPipePatchMySQLSourceSchema = z.object({
  credentials: PLAINSchema.exactOptional(),
  host: z
    .string()
    .nullable()
    .meta({
      description:
        'MySQL server hostname or IP address. To use a reverse private endpoint, pass the endpoint hostname here. For Cloud SQL with SERVICE_ACCOUNT_WORKLOAD_IDENTITY authentication, pass the instance connection name (project:region:instance).',
      examples: ['my-mysql-server.example.com'],
    }),
  port: z
    .int()
    .min(1)
    .max(65535)
    .nullable()
    .meta({ description: 'MySQL server port.', examples: [3306] }),
  authentication: z
    .enum(['basic', 'IAM_ROLE', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'])
    .nullable()
    .meta({
      description:
        'Authentication method for MySQL connection. IAM_ROLE is only available for services on AWS.',
      examples: ['basic'],
    })
    .exactOptional(),
  iamRole: z
    .string()
    .nullable()
    .meta({
      description:
        'IAM role ARN for IAM authentication (required for IAM_ROLE authentication, services on AWS only).',
      examples: ['arn:aws:iam::123456789012:role/MyApplicationRole'],
    })
    .exactOptional(),
  tlsHost: z
    .string()
    .nullable()
    .meta({
      description: 'TLS/SSL host for secure connections.',
      examples: ['my-mysql-server.example.com'],
    })
    .exactOptional(),
  caCertificate: z
    .string()
    .nullable()
    .meta({
      description: 'PEM encoded CA certificate to validate the MySQL server certificate.',
      examples: ['-----BEGIN CERTIFICATE-----\n...'],
    })
    .exactOptional(),
  disableTls: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Disable TLS for the MySQL connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  skipCertVerification: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Skip TLS certificate verification for the MySQL connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  serverId: z
    .int()
    .min(1)
    .max(4294967295)
    .nullable()
    .meta({
      description:
        'Optional MySQL server_id the pipe declares itself as in the MySQL replication topology. Must be unique across replicas connected to the source. If omitted, one is assigned automatically.',
      examples: [4242],
    })
    .exactOptional(),
  settings: ClickPipePatchMySQLPipeSettingsSchema.exactOptional(),
  tableMappingsToAdd: z
    .array(ClickPipeMySQLPipeTableMappingSchema)
    .min(0)
    .meta({
      description:
        'Table mappings to add to the pipe. Can be an empty array if no tables are being added.',
    })
    .exactOptional(),
  tableMappingsToRemove: z
    .array(ClickPipePatchMySQLPipeRemoveTableMappingSchema)
    .min(0)
    .meta({
      description:
        'Table mappings to remove from the pipe. Only sourceSchemaName, sourceTable, and targetTable are required for removal.',
    })
    .exactOptional(),
})

export type ClickPipePatchMySQLSource = z.infer<typeof ClickPipePatchMySQLSourceSchema>

export const ClickPipeBigQueryPipeSettingsSchema = z.object({
  replicationMode: z
    .string()
    .meta({
      description:
        'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
      examples: ['cdc'],
    }),
  replicationMethod: z
    .string()
    .meta({
      description:
        'How changes are captured from BigQuery. "query_based" polls each table using a watermark timestamp column, "events_based" reads the BigQuery change history using the APPENDS or CHANGES table function. Required for "cdc" and "cdc_only" replication modes and not allowed for "snapshot".',
      examples: ['query_based'],
    })
    .exactOptional(),
  syncIntervalSeconds: z
    .int()
    .min(1)
    .meta({
      description:
        'Interval in seconds between CDC syncs. Not allowed for "snapshot" replication mode.',
      examples: [60],
    })
    .exactOptional(),
  queryCdcPullSyncParallelism: z
    .int()
    .min(1)
    .meta({
      description:
        'Number of tables pulled in parallel during a CDC sync. Not allowed for "snapshot" replication mode.',
      examples: [4],
    })
    .exactOptional(),
  syncDelaySeconds: z
    .int()
    .min(0)
    .meta({
      description:
        'Each CDC sync reads data only up to now minus this delay, giving recently written rows time to become visible in BigQuery. Increase it if your tables are loaded via batch jobs or Google Cloud Dataflow; if set too low, late-visible rows may be skipped. Not allowed for "snapshot" replication mode.',
      examples: [60],
    })
    .exactOptional(),
  pullWindowSizeSeconds: z
    .int()
    .min(1)
    .meta({
      description:
        'Maximum amount of time one pull (query) can cover. Applies when the pipe has fallen behind, e.g. on the first CDC sync or when resuming after a pause: with a 6 hour limit, a pipe that is 3 days behind catches up in 12 smaller pulls instead of one large query. If a pull fails, only that pull is retried. Not allowed for "snapshot" replication mode.',
      examples: [86400],
    })
    .exactOptional(),
  syncCron: z
    .string()
    .meta({
      description:
        'Standard 5-field cron expression (or a descriptor such as "@hourly") that schedules CDC syncs, e.g. "0 * * * *" to sync every hour sharp. Evaluated in UTC unless prefixed with "CRON_TZ=<zone>". Must not fire more than once a minute. Syncs run on this schedule instead of every syncIntervalSeconds, so the two cannot both be set. Not allowed for "snapshot" replication mode.',
      examples: ['0 * * * *'],
    })
    .exactOptional(),
  allowNullableColumns: z
    .boolean()
    .meta({ description: 'Allow nullable columns in the destination table.' })
    .exactOptional(),
  initialLoadParallelism: z
    .int()
    .min(1)
    .max(64)
    .meta({ description: 'Number of parallel workers during initial load.' })
    .exactOptional(),
  snapshotNumRowsPerPartition: z
    .number()
    .meta({ description: 'Number of rows to snapshot per partition.' })
    .exactOptional(),
  snapshotNumberOfParallelTables: z
    .int()
    .min(1)
    .max(64)
    .meta({ description: 'Number of parallel tables to snapshot.' })
    .exactOptional(),
})

export type ClickPipeBigQueryPipeSettings = z.infer<typeof ClickPipeBigQueryPipeSettingsSchema>

export const ClickPipeBigQueryPipeTableMappingSchema = z.object({
  sourceDatasetName: z.string().meta({ description: 'Source BigQuery dataset name.' }),
  sourceTable: z.string().meta({ description: 'Source table name.' }),
  targetTable: z.string().meta({ description: 'Target ClickHouse table name.' }),
  excludedColumns: z
    .array(z.string())
    .meta({ description: 'Columns to exclude from the target table.' })
    .exactOptional(),
  useCustomSortingKey: z
    .boolean()
    .meta({ description: 'Whether to use a custom sorting key for the target table.' })
    .exactOptional(),
  sortingKeys: z
    .array(z.string())
    .meta({ description: 'Ordered list of columns to use as sorting key for the target table.' })
    .exactOptional(),
  tableEngine: z
    .enum(['MergeTree', 'ReplacingMergeTree', 'Null'])
    .meta({ description: 'Table engine to use for the target table.' })
    .exactOptional(),
  queryCdcWatermarkColumn: z
    .string()
    .meta({
      description:
        'Source column of type TIMESTAMP used as the CDC watermark. Required for every table when replicationMethod is "query_based"; not allowed otherwise.',
    })
    .exactOptional(),
  eventsFunction: z
    .string()
    .meta({
      description:
        'BigQuery table function used to read changes: "appends" (newly appended rows) or "changes" (all row changes). Required for every table when replicationMethod is "events_based"; not allowed otherwise.',
      examples: ['appends'],
    })
    .exactOptional(),
})

export type ClickPipeBigQueryPipeTableMapping = z.infer<
  typeof ClickPipeBigQueryPipeTableMappingSchema
>

export const ClickPipeBigQueryServiceAccountSourceSchema = z.object({
  snapshotStagingPath: z
    .string()
    .meta({
      description:
        'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    }),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: z
    .array(ClickPipeBigQueryPipeTableMappingSchema)
    .meta({ description: 'Table mappings for BigQuery pipe.' }),
  authentication: z
    .literal('SERVICE_ACCOUNT')
    .meta({ description: 'Authenticated with a Google Cloud service account JSON key.' }),
  projectId: z
    .string()
    .meta({
      description: 'GCP project ID that owns the BigQuery resources.',
      examples: ['my-gcp-project'],
    })
    .exactOptional(),
})

export type ClickPipeBigQueryServiceAccountSource = z.infer<
  typeof ClickPipeBigQueryServiceAccountSourceSchema
>

export const ClickPipeBigQueryWorkloadIdentitySourceSchema = z.object({
  snapshotStagingPath: z
    .string()
    .meta({
      description:
        'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    }),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: z
    .array(ClickPipeBigQueryPipeTableMappingSchema)
    .meta({ description: 'Table mappings for BigQuery pipe.' }),
  authentication: z
    .literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY')
    .meta({
      description:
        'Authenticated with the ClickPipes service tenant identity. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
    }),
  projectId: z
    .string()
    .meta({
      description:
        'GCP project ID that owns the BigQuery resources. Older pipes created outside OpenAPI may omit this field.',
      examples: ['my-gcp-project'],
    })
    .exactOptional(),
})

export type ClickPipeBigQueryWorkloadIdentitySource = z.infer<
  typeof ClickPipeBigQueryWorkloadIdentitySourceSchema
>

export const ClickPipeBigQuerySourceSchema = z.xor([
  ClickPipeBigQueryServiceAccountSourceSchema,
  ClickPipeBigQueryWorkloadIdentitySourceSchema,
])

export type ClickPipeBigQuerySource = z.infer<typeof ClickPipeBigQuerySourceSchema>

export const ClickPipePostBigQueryServiceAccountSourceSchema = z.strictObject({
  snapshotStagingPath: z
    .string()
    .meta({
      description:
        'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    }),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: z
    .array(ClickPipeBigQueryPipeTableMappingSchema)
    .meta({ description: 'Table mappings for BigQuery pipe.' }),
  authentication: z
    .literal('SERVICE_ACCOUNT')
    .meta({
      description:
        'Authenticate with a Google Cloud service account JSON key. Defaults to SERVICE_ACCOUNT when omitted.',
    })
    .exactOptional(),
  projectId: z
    .string()
    .meta({
      description: 'GCP project ID that owns the BigQuery resources.',
      examples: ['my-gcp-project'],
    })
    .exactOptional(),
  credentials: ServiceAccountSchema,
})

export type ClickPipePostBigQueryServiceAccountSource = z.infer<
  typeof ClickPipePostBigQueryServiceAccountSourceSchema
>

export const ClickPipePostBigQueryWorkloadIdentitySourceSchema = z.strictObject({
  snapshotStagingPath: z
    .string()
    .meta({
      description:
        'GCS bucket path for staging snapshot data (e.g., gs://my-bucket/staging/). Data will be automatically cleaned up after initial load.',
    }),
  settings: ClickPipeBigQueryPipeSettingsSchema,
  tableMappings: z
    .array(ClickPipeBigQueryPipeTableMappingSchema)
    .meta({ description: 'Table mappings for BigQuery pipe.' }),
  authentication: z
    .literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY')
    .meta({
      description:
        'Authenticate with the ClickPipes service tenant identity. Customer credentials must not be provided. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
      examples: ['SERVICE_ACCOUNT_WORKLOAD_IDENTITY'],
    }),
  projectId: z
    .string()
    .meta({
      description: 'GCP project ID that owns the BigQuery resources.',
      examples: ['my-gcp-project'],
    }),
})

export type ClickPipePostBigQueryWorkloadIdentitySource = z.infer<
  typeof ClickPipePostBigQueryWorkloadIdentitySourceSchema
>

export const ClickPipeMutateBigQuerySourceSchema = z.xor([
  ClickPipePostBigQueryServiceAccountSourceSchema,
  ClickPipePostBigQueryWorkloadIdentitySourceSchema,
])

export type ClickPipeMutateBigQuerySource = z.infer<typeof ClickPipeMutateBigQuerySourceSchema>

export const ClickPipeMongoDBPipeSettingsSchema = z.object({
  syncIntervalSeconds: z
    .int()
    .min(1)
    .meta({
      description: 'Interval in seconds to sync data from MongoDB during CDC replication.',
      examples: [60],
    })
    .exactOptional(),
  pullBatchSize: z
    .int()
    .min(1)
    .meta({
      description: 'Number of rows to pull in each batch during CDC replication.',
      examples: [100000],
    })
    .exactOptional(),
  replicationMode: z
    .enum(['cdc', 'snapshot', 'cdc_only'])
    .meta({
      description:
        'Replication mode: "cdc" (change data capture with initial snapshot), "snapshot" (one-time snapshot only), or "cdc_only" (CDC without initial snapshot).',
      examples: ['cdc'],
    }),
  initialLoadParallelism: z
    .int()
    .min(1)
    .max(64)
    .meta({
      description:
        'Number of parallel workers to use per collection in the initial snapshot phase.',
      examples: [4],
    })
    .exactOptional(),
  snapshotNumRowsPerPartition: z
    .int()
    .min(1000)
    .meta({
      description: 'Number of rows per partition during the snapshot phase.',
      examples: [100000],
    })
    .exactOptional(),
  snapshotNumberOfParallelTables: z
    .int()
    .min(1)
    .max(64)
    .meta({
      description: 'Number of collections to snapshot in parallel during the initial load phase.',
      examples: [1],
    })
    .exactOptional(),
  deleteOnMerge: z
    .boolean()
    .meta({
      description:
        'Enable hard delete behavior in ReplacingMergeTree for MongoDB DELETE operations.',
      examples: [false],
    })
    .exactOptional(),
  useJsonNativeFormat: z
    .boolean()
    .meta({
      description:
        'Store JSON values in native ClickHouse JSON format. When disabled, JSON data is stored as String.',
      examples: [true],
    })
    .exactOptional(),
})

export type ClickPipeMongoDBPipeSettings = z.infer<typeof ClickPipeMongoDBPipeSettingsSchema>

export const ClickPipePatchMongoDBPipeSettingsSchema = z.object({
  syncIntervalSeconds: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description: 'Interval in seconds to sync data from MongoDB during CDC replication.',
      examples: [60],
    })
    .exactOptional(),
  pullBatchSize: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description: 'Number of rows to pull in each batch during CDC replication.',
      examples: [100000],
    })
    .exactOptional(),
})

export type ClickPipePatchMongoDBPipeSettings = z.infer<
  typeof ClickPipePatchMongoDBPipeSettingsSchema
>

export const ClickPipeMongoDBPipeColumnSchema = z.object({
  name: z.string().meta({ description: 'Top-level document field name.', examples: ['amount'] }),
  type: z
    .string()
    .meta({
      description:
        'ClickHouse type the field is replicated as. Must be a valid ClickHouse column type supported by structured ingestion.',
      examples: ['Float64'],
    }),
})

export type ClickPipeMongoDBPipeColumn = z.infer<typeof ClickPipeMongoDBPipeColumnSchema>

export const ClickPipeMongoDBStructuredIngestionSchema = z.object({
  enabled: z
    .boolean()
    .meta({
      description:
        'Replicate the collection into typed ClickHouse columns instead of a single JSON document column.',
      examples: [true],
    }),
  dropUnexpectedValues: z
    .boolean()
    .default(false)
    .meta({
      description:
        "When true, values that don't fit their column are reported with only the field name and reason, without the value.",
      examples: [false],
    })
    .exactOptional(),
  columns: z
    .array(ClickPipeMongoDBPipeColumnSchema)
    .meta({
      description:
        'Typed columns of the collection, taken as provided. When omitted, the columns are inferred from a sample of the collection documents. The _id document is always replicated and uses String type.',
    })
    .exactOptional(),
  excludedColumns: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Names of columns, provided or inferred, to leave out of replication. Names that match no column are ignored. Column names must be unique within this list.',
      examples: [['internal_notes']],
    })
    .exactOptional(),
  sortingKeys: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Ordered list of column names to use as the sorting (ORDER BY) key in ClickHouse. When omitted, the sorting key is the _id document key.',
      examples: [['_id', 'created_at']],
    })
    .exactOptional(),
  partitionByExpr: z
    .string()
    .meta({
      description:
        'ClickHouse PARTITION BY expression applied to the destination table when ClickPipes creates it.',
      examples: ['toYYYYMM(created_at)'],
    })
    .exactOptional(),
})

export type ClickPipeMongoDBStructuredIngestion = z.infer<
  typeof ClickPipeMongoDBStructuredIngestionSchema
>

export const ClickPipeMongoDBTableConfigSchema = z.object({
  persistDeletedDocuments: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Persist the full document as it was right before it was deleted, instead of only its _id. Requires changeStreamPreAndPostImages to be enabled on the source collection.',
      examples: [false],
    })
    .exactOptional(),
})

export type ClickPipeMongoDBTableConfig = z.infer<typeof ClickPipeMongoDBTableConfigSchema>

export const ClickPipeMongoDBPipeTableMappingSchema = z.object({
  sourceDatabaseName: z
    .string()
    .meta({ description: 'MongoDB source database name.', examples: ['mydb'] }),
  sourceCollection: z
    .string()
    .meta({ description: 'MongoDB source collection name.', examples: ['users'] }),
  targetTable: z
    .string()
    .meta({
      description:
        'ClickHouse target table name. The table will be created automatically if it does not exist.',
      examples: ['mydb_users'],
    }),
  tableEngine: z
    .enum(['MergeTree', 'ReplacingMergeTree', 'Null'])
    .meta({
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      examples: ['ReplacingMergeTree'],
    })
    .exactOptional(),
  structuredIngestion: ClickPipeMongoDBStructuredIngestionSchema.exactOptional(),
  mongoConfig: ClickPipeMongoDBTableConfigSchema.exactOptional(),
})

export type ClickPipeMongoDBPipeTableMapping = z.infer<
  typeof ClickPipeMongoDBPipeTableMappingSchema
>

export const ClickPipePatchMongoDBPipeRemoveTableMappingSchema = z.object({
  sourceDatabaseName: z
    .string()
    .nullable()
    .meta({ description: 'MongoDB source database name.', examples: ['mydb'] }),
  sourceCollection: z
    .string()
    .nullable()
    .meta({ description: 'MongoDB source collection name.', examples: ['users'] }),
  targetTable: z
    .string()
    .nullable()
    .meta({
      description:
        'ClickHouse target table name. The table will be created automatically if it does not exist.',
      examples: ['mydb_users'],
    }),
  tableEngine: z
    .enum(['MergeTree', 'ReplacingMergeTree', 'Null'])
    .nullable()
    .meta({
      description:
        'ClickHouse table engine: "ReplacingMergeTree" (handles updates/deletes), "MergeTree" (append-only), or "Null" (forward data to materialized views without storing it).',
      examples: ['ReplacingMergeTree'],
    })
    .exactOptional(),
})

export type ClickPipePatchMongoDBPipeRemoveTableMapping = z.infer<
  typeof ClickPipePatchMongoDBPipeRemoveTableMappingSchema
>

export const ClickPipeMongoDBSourceSchema = z.object({
  uri: z
    .string()
    .meta({
      description:
        'MongoDB connection URI. Supports both standard URIs (mongodb://...) and SRV URIs (mongodb+srv://...). Embedded credentials are redacted from API responses, so the returned value can differ from what was submitted.',
      examples: ['mongodb+srv://cluster0.example.mongodb.net/mydb'],
    }),
  readPreference: z
    .enum(['primary', 'primaryPreferred', 'secondary', 'secondaryPreferred', 'nearest'])
    .meta({
      description: 'MongoDB read preference for replica set reads.',
      examples: ['secondaryPreferred'],
    }),
  tlsHost: z
    .string()
    .meta({
      description: 'TLS/SSL host for secure connections.',
      examples: ['cluster0.example.mongodb.net'],
    })
    .exactOptional(),
  disableTls: z
    .boolean()
    .meta({
      description: 'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
      examples: [false],
    })
    .exactOptional(),
  skipCertVerification: z
    .boolean()
    .meta({
      description:
        'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  caCertificate: z
    .string()
    .meta({
      description: 'PEM encoded CA certificate to validate the MongoDB server certificate.',
      examples: ['-----BEGIN CERTIFICATE-----\n...'],
    })
    .exactOptional(),
  settings: ClickPipeMongoDBPipeSettingsSchema.exactOptional(),
  tableMappings: z
    .array(ClickPipeMongoDBPipeTableMappingSchema)
    .meta({
      description:
        'List of collection mappings defining which MongoDB collections to replicate and how they map to ClickHouse tables.',
    })
    .exactOptional(),
})

export type ClickPipeMongoDBSource = z.infer<typeof ClickPipeMongoDBSourceSchema>

export const ClickPipeMutateMongoDBSourceSchema = z.object({
  credentials: PLAINSchema.exactOptional(),
  uri: z
    .string()
    .meta({
      description:
        'MongoDB connection URI. Supports both standard URIs (mongodb://...) and SRV URIs (mongodb+srv://...). Embedded credentials are redacted from API responses, so the returned value can differ from what was submitted.',
      examples: ['mongodb+srv://cluster0.example.mongodb.net/mydb'],
    }),
  readPreference: z
    .enum(['primary', 'primaryPreferred', 'secondary', 'secondaryPreferred', 'nearest'])
    .meta({
      description: 'MongoDB read preference for replica set reads.',
      examples: ['secondaryPreferred'],
    }),
  tlsHost: z
    .string()
    .meta({
      description: 'TLS/SSL host for secure connections.',
      examples: ['cluster0.example.mongodb.net'],
    })
    .exactOptional(),
  disableTls: z
    .boolean()
    .default(false)
    .meta({
      description: 'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
      examples: [false],
    })
    .exactOptional(),
  skipCertVerification: z
    .boolean()
    .meta({
      description:
        'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  caCertificate: z
    .string()
    .meta({
      description: 'PEM encoded CA certificate to validate the MongoDB server certificate.',
      examples: ['-----BEGIN CERTIFICATE-----\n...'],
    })
    .exactOptional(),
  settings: ClickPipeMongoDBPipeSettingsSchema,
  tableMappings: z
    .array(ClickPipeMongoDBPipeTableMappingSchema)
    .meta({
      description:
        'List of collection mappings defining which MongoDB collections to replicate and how they map to ClickHouse tables.',
    }),
})

export type ClickPipeMutateMongoDBSource = z.infer<typeof ClickPipeMutateMongoDBSourceSchema>

export const ClickPipePatchMongoDBSourceSchema = z.object({
  credentials: PLAINSchema.exactOptional(),
  uri: z
    .string()
    .nullable()
    .meta({
      description:
        'MongoDB connection URI (mongodb:// or mongodb+srv://). Credentials are redacted in responses; a masked value is never saved as a credential, so a real credential equal to [REDACTED] cannot be set. To change the connection, send the full URI with real credentials; omit this field or resend the redacted value to leave it unchanged.',
      examples: ['mongodb+srv://cluster0.example.mongodb.net/mydb'],
    }),
  readPreference: z
    .enum(['primary', 'primaryPreferred', 'secondary', 'secondaryPreferred', 'nearest'])
    .nullable()
    .meta({
      description: 'MongoDB read preference for replica set reads.',
      examples: ['secondaryPreferred'],
    }),
  tlsHost: z
    .string()
    .nullable()
    .meta({
      description: 'TLS/SSL host for secure connections.',
      examples: ['cluster0.example.mongodb.net'],
    })
    .exactOptional(),
  disableTls: z
    .boolean()
    .nullable()
    .meta({
      description: 'Disable TLS for the MongoDB connection. Defaults to false (TLS enabled).',
      examples: [false],
    })
    .exactOptional(),
  skipCertVerification: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Skip TLS certificate verification for the MongoDB connection. Use with caution in production environments.',
      examples: [false],
    })
    .exactOptional(),
  caCertificate: z
    .string()
    .nullable()
    .meta({
      description: 'PEM encoded CA certificate to validate the MongoDB server certificate.',
      examples: ['-----BEGIN CERTIFICATE-----\n...'],
    })
    .exactOptional(),
  settings: ClickPipePatchMongoDBPipeSettingsSchema.exactOptional(),
  tableMappingsToAdd: z
    .array(ClickPipeMongoDBPipeTableMappingSchema)
    .min(0)
    .meta({
      description:
        'Collection mappings to add to the pipe. Can be an empty array if no collections are being added.',
    })
    .exactOptional(),
  tableMappingsToRemove: z
    .array(ClickPipePatchMongoDBPipeRemoveTableMappingSchema)
    .min(0)
    .meta({
      description:
        'Collection mappings to remove from the pipe. Only sourceDatabaseName, sourceCollection, and targetTable are required for removal.',
    })
    .exactOptional(),
})

export type ClickPipePatchMongoDBSource = z.infer<typeof ClickPipePatchMongoDBSourceSchema>

export const ClickPipePubSubSourceSchema = z.object({
  format: z
    .enum(['JSONEachRow', 'Avro', 'Protobuf'])
    .meta({
      description:
        'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
      examples: ['JSONEachRow'],
    }),
  projectId: z
    .string()
    .meta({
      description: 'GCP project ID that owns the Pub/Sub topic.',
      examples: ['my-gcp-project'],
    }),
  topic: z
    .string()
    .meta({
      description: 'Pub/Sub topic name (not the fully-qualified path).',
      examples: ['my-topic'],
    }),
  authentication: z
    .enum(['SERVICE_ACCOUNT', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'])
    .meta({
      description:
        'Authentication method to use with GCP Pub/Sub. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
      examples: ['SERVICE_ACCOUNT'],
    }),
  seekType: z
    .enum(['latest', 'earliest', 'timestamp'])
    .meta({
      description:
        'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
      examples: ['earliest'],
    }),
  seekTimestamp: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
      examples: ['2026-04-10T12:00:00Z'],
    })
    .exactOptional(),
  filter: z
    .string()
    .max(256)
    .nullable()
    .meta({
      description: 'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
    })
    .exactOptional(),
  enableOrdering: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
    })
    .exactOptional(),
  ackDeadline: z
    .int()
    .min(10)
    .max(600)
    .nullable()
    .meta({
      description: 'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
    })
    .exactOptional(),
})

export type ClickPipePubSubSource = z.infer<typeof ClickPipePubSubSourceSchema>

export const ClickPipePostPubSubServiceAccountSourceSchema = z.strictObject({
  format: z
    .enum(['JSONEachRow', 'Avro', 'Protobuf'])
    .meta({
      description:
        'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
      examples: ['JSONEachRow'],
    }),
  projectId: z
    .string()
    .meta({
      description: 'GCP project ID that owns the Pub/Sub topic.',
      examples: ['my-gcp-project'],
    }),
  topic: z
    .string()
    .meta({
      description: 'Pub/Sub topic name (not the fully-qualified path).',
      examples: ['my-topic'],
    }),
  authentication: z
    .literal('SERVICE_ACCOUNT')
    .meta({
      description: 'Authenticate with a GCP service account JSON key.',
      examples: ['SERVICE_ACCOUNT'],
    }),
  seekType: z
    .enum(['latest', 'earliest', 'timestamp'])
    .meta({
      description:
        'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
      examples: ['earliest'],
    }),
  seekTimestamp: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
      examples: ['2026-04-10T12:00:00Z'],
    })
    .exactOptional(),
  filter: z
    .string()
    .max(256)
    .nullable()
    .meta({
      description: 'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
    })
    .exactOptional(),
  enableOrdering: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
    })
    .exactOptional(),
  ackDeadline: z
    .int()
    .min(10)
    .max(600)
    .nullable()
    .meta({
      description: 'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
    })
    .exactOptional(),
  serviceAccountKey: ServiceAccountSchema,
})

export type ClickPipePostPubSubServiceAccountSource = z.infer<
  typeof ClickPipePostPubSubServiceAccountSourceSchema
>

export const ClickPipePostPubSubWorkloadIdentitySourceSchema = z.strictObject({
  format: z
    .enum(['JSONEachRow', 'Avro', 'Protobuf'])
    .meta({
      description:
        'Format of messages in the Pub/Sub topic. GCP Pub/Sub ClickPipes are in private preview — contact support to enable this feature for your organization.',
      examples: ['JSONEachRow'],
    }),
  projectId: z
    .string()
    .meta({
      description: 'GCP project ID that owns the Pub/Sub topic.',
      examples: ['my-gcp-project'],
    }),
  topic: z
    .string()
    .meta({
      description: 'Pub/Sub topic name (not the fully-qualified path).',
      examples: ['my-topic'],
    }),
  authentication: z
    .literal('SERVICE_ACCOUNT_WORKLOAD_IDENTITY')
    .meta({
      description:
        'SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
      examples: ['SERVICE_ACCOUNT_WORKLOAD_IDENTITY'],
    }),
  seekType: z
    .enum(['latest', 'earliest', 'timestamp'])
    .meta({
      description:
        'Starting position strategy for consuming the subscription. The seekTimestamp companion is required only when seekType is "timestamp"; setting it for a mismatched seek type is rejected.',
      examples: ['earliest'],
    }),
  seekTimestamp: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'RFC 3339 / ISO 8601 timestamp to seek to. Required when seekType is "timestamp"; must be omitted otherwise.',
      examples: ['2026-04-10T12:00:00Z'],
    })
    .exactOptional(),
  filter: z
    .string()
    .max(256)
    .nullable()
    .meta({
      description: 'Optional Pub/Sub subscription filter expression (CEL). Maximum 256 characters.',
    })
    .exactOptional(),
  enableOrdering: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether to enable ordered delivery of messages (requires messages to be published with ordering keys).',
    })
    .exactOptional(),
  ackDeadline: z
    .int()
    .min(10)
    .max(600)
    .nullable()
    .meta({
      description: 'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
    })
    .exactOptional(),
})

export type ClickPipePostPubSubWorkloadIdentitySource = z.infer<
  typeof ClickPipePostPubSubWorkloadIdentitySourceSchema
>

export const ClickPipePostPubSubSourceSchema = z.xor([
  ClickPipePostPubSubServiceAccountSourceSchema,
  ClickPipePostPubSubWorkloadIdentitySourceSchema,
])

export type ClickPipePostPubSubSource = z.infer<typeof ClickPipePostPubSubSourceSchema>

export const ClickPipePatchPubSubSourceSchema = z.object({
  authentication: z
    .enum(['SERVICE_ACCOUNT', 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'])
    .nullable()
    .meta({
      description:
        'Authentication method to use with GCP Pub/Sub. SERVICE_ACCOUNT_WORKLOAD_IDENTITY is in Beta. ClickPipes uses the GCP service account returned in gcpWorkloadIdentity.principal by the operation with operationId clickPipesServiceContextGet; grant it access to the source resources.',
      examples: ['SERVICE_ACCOUNT'],
    }),
  ackDeadline: z
    .int()
    .min(10)
    .max(600)
    .nullable()
    .meta({
      description: 'Acknowledgement deadline for messages, in seconds. Must be between 10 and 600.',
    })
    .exactOptional(),
  serviceAccountKey: z.xor([ServiceAccountSchema, z.null()]).exactOptional(),
})

export type ClickPipePatchPubSubSource = z.infer<typeof ClickPipePatchPubSubSourceSchema>

export const ClickPipesGcpWorkloadIdentityContextSchema = z.object({
  supported: z
    .boolean()
    .meta({
      description:
        'Whether the ClickPipes deployment supports GCP workload identity, which is in Beta. The principal field identifies the GCP service account used for source access.',
    })
    .exactOptional(),
  ready: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether the service tenant identity is ready for workload identity authentication.',
    })
    .exactOptional(),
  principal: z
    .string()
    .nullable()
    .meta({
      description:
        'GCP service account used by ClickPipes for workload identity authentication. Grant this service account access to customer source resources.',
      examples: ['ch-deadbeef@clickpipes-development.iam.gserviceaccount.com'],
    })
    .exactOptional(),
})

export type ClickPipesGcpWorkloadIdentityContext = z.infer<
  typeof ClickPipesGcpWorkloadIdentityContextSchema
>

export const ClickPipesServiceContextSchema = z.object({
  gcpWorkloadIdentity: ClickPipesGcpWorkloadIdentityContextSchema.exactOptional(),
})

export type ClickPipesServiceContext = z.infer<typeof ClickPipesServiceContextSchema>

export const ClickPipeScalingSchema = z.object({
  replicas: z
    .int()
    .min(1)
    .max(40)
    .meta({ description: 'Desired number of replicas. Only for scalable pipes.' })
    .exactOptional(),
  concurrency: z
    .int()
    .meta({
      description:
        'Desired number of concurrency. Only for S3 pipes. If set to 0, concurrency is auto-scaled based on the cluster memory.',
      deprecated: true,
    })
    .exactOptional(),
  replicaCpuMillicores: z
    .int()
    .min(125)
    .max(2000)
    .meta({ description: 'CPU in millicores for each replica. Only for streaming pipes.' })
    .exactOptional(),
  replicaMemoryGb: z
    .number()
    .min(0.5)
    .max(8)
    .meta({ description: 'Memory in GB for each replica. Only for streaming pipes.' })
    .exactOptional(),
})

export type ClickPipeScaling = z.infer<typeof ClickPipeScalingSchema>

export const ClickPipeSourceSchema = z.object({
  kafka: z.xor([ClickPipeKafkaSourceSchema, z.null()]).exactOptional(),
  objectStorage: z.xor([ClickPipeObjectStorageSourceSchema, z.null()]).exactOptional(),
  kinesis: z.xor([ClickPipeKinesisSourceSchema, z.null()]).exactOptional(),
  pubsub: z.xor([ClickPipePubSubSourceSchema, z.null()]).exactOptional(),
  postgres: z.xor([ClickPipePostgresSourceSchema, z.null()]).exactOptional(),
  mysql: z.xor([ClickPipeMySQLSourceSchema, z.null()]).exactOptional(),
  bigquery: z.xor([ClickPipeBigQuerySourceSchema, z.null()]).exactOptional(),
  mongodb: z.xor([ClickPipeMongoDBSourceSchema, z.null()]).exactOptional(),
})

export type ClickPipeSource = z.infer<typeof ClickPipeSourceSchema>

export const ClickPipeDestinationColumnSchema = z.object({
  name: z.string().meta({ description: 'Name of the column.' }).exactOptional(),
  type: z.string().meta({ description: 'Type of the column.' }).exactOptional(),
})

export type ClickPipeDestinationColumn = z.infer<typeof ClickPipeDestinationColumnSchema>

export const ClickPipeDestinationTableEngineSchema = z.object({
  type: z
    .enum(['MergeTree', 'ReplacingMergeTree', 'SummingMergeTree', 'Null'])
    .meta({ description: 'Engine type of the destination table.' })
    .exactOptional(),
  versionColumnId: z
    .string()
    .nullable()
    .meta({ description: 'Column name to use as version for ReplacingMergeTree engine.' })
    .exactOptional(),
  columnIds: z
    .array(z.string())
    .meta({ description: 'Column names to sum for SummingMergeTree engine.' })
    .exactOptional(),
})

export type ClickPipeDestinationTableEngine = z.infer<typeof ClickPipeDestinationTableEngineSchema>

export const ClickPipeDestinationTableDefinitionSchema = z.object({
  engine: ClickPipeDestinationTableEngineSchema.exactOptional(),
  sortingKey: z
    .array(z.string())
    .meta({
      description:
        'Sorting key of the destination table. An entry that matches the name of a column declared in `columns` is used as that column. Any other entry is used as a SQL expression, for example a JSON sub-path such as `payload.workspace_id`. Entries must not contain commas, and every component must be non-Nullable.',
    })
    .exactOptional(),
  partitionBy: z.string().meta({ description: 'Partition key SQL expression.' }).exactOptional(),
  primaryKey: z.string().meta({ description: 'Primary key of SQL expression.' }).exactOptional(),
  ttl: z
    .string()
    .min(1)
    .meta({
      description: 'TTL SQL expression of the destination table.',
      examples: ['toDateTime(event_time) + INTERVAL 30 DAY'],
    })
    .exactOptional(),
})

export type ClickPipeDestinationTableDefinition = z.infer<
  typeof ClickPipeDestinationTableDefinitionSchema
>

export const ClickPipeDestinationSchema = z.object({
  database: z.string().meta({ description: 'Destination database.' }).exactOptional(),
  table: z
    .string()
    .meta({
      description:
        'Destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    })
    .exactOptional(),
  managedTable: z
    .boolean()
    .meta({
      description:
        'Is the table managed by ClickPipes? Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    })
    .exactOptional(),
  tableDefinition: ClickPipeDestinationTableDefinitionSchema.exactOptional(),
  columns: z
    .array(ClickPipeDestinationColumnSchema)
    .meta({
      description:
        'Columns of the destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    })
    .exactOptional(),
})

export type ClickPipeDestination = z.infer<typeof ClickPipeDestinationSchema>

export const ClickPipeFieldMappingSchema = z.object({
  sourceField: z.string().meta({ description: 'Source field name.' }).exactOptional(),
  destinationField: z.string().meta({ description: 'Destination field name.' }).exactOptional(),
})

export type ClickPipeFieldMapping = z.infer<typeof ClickPipeFieldMappingSchema>

export const ClickPipeSettingsSchema = z.object({
  streaming_max_insert_wait_ms: z
    .int()
    .min(500)
    .max(60000)
    .nullable()
    .meta({
      description:
        'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
      examples: [5000],
    })
    .exactOptional(),
  object_storage_concurrency: z
    .int()
    .min(1)
    .max(35)
    .nullable()
    .meta({
      description: 'Object storage concurrency. Number of concurrent file processing threads',
      examples: [1],
    })
    .exactOptional(),
  object_storage_polling_interval_ms: z
    .int()
    .min(100)
    .max(3600000)
    .nullable()
    .meta({
      description:
        'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
      examples: [30000],
    })
    .exactOptional(),
  object_storage_max_insert_bytes: z
    .int()
    .min(524288000)
    .max(10737418240)
    .nullable()
    .meta({
      description: 'Max insert bytes. Number of bytes to process in a single insert batch',
      examples: [10737418240],
    })
    .exactOptional(),
  object_storage_max_file_count: z
    .int()
    .min(1)
    .max(10000)
    .nullable()
    .meta({
      description: 'Max file count. Maximum number of files to process in a single insert batch',
      examples: [100],
    })
    .exactOptional(),
  object_storage_max_file_size: z
    .int()
    .min(1048576)
    .max(536870912000)
    .meta({
      description:
        'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
      examples: [10737418240],
    })
    .exactOptional(),
  clickhouse_max_threads: z
    .int()
    .min(0)
    .max(64)
    .nullable()
    .meta({
      description: 'Max threads. Maximum number of concurrent threads for file processing',
      examples: [8],
    })
    .exactOptional(),
  clickhouse_max_insert_threads: z
    .int()
    .min(0)
    .max(16)
    .nullable()
    .meta({
      description: 'Max insert threads. Maximum number of concurrent insert threads',
      examples: [1],
    })
    .exactOptional(),
  clickhouse_min_insert_block_size_bytes: z
    .int()
    .min(0)
    .max(10737418240)
    .nullable()
    .meta({
      description: 'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
      examples: [1073741824],
    })
    .exactOptional(),
  clickhouse_max_download_threads: z
    .int()
    .min(0)
    .max(32)
    .nullable()
    .meta({
      description: 'Max download threads. Maximum number of concurrent download threads',
      examples: [4],
    })
    .exactOptional(),
  clickhouse_parallel_distributed_insert_select: z
    .int()
    .min(0)
    .max(2)
    .nullable()
    .meta({
      description:
        'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
      examples: [2],
    })
    .exactOptional(),
  kafka_read_committed: z
    .boolean()
    .meta({
      description: 'Kafka Read Committed. Whether Kafka consumers read only committed messages',
      examples: [false],
    })
    .exactOptional(),
  object_storage_use_cluster_function: z
    .boolean()
    .nullable()
    .meta({
      description:
        'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
      examples: [true],
    })
    .exactOptional(),
  clickhouse_parallel_view_processing: z
    .boolean()
    .nullable()
    .meta({
      description:
        'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
      examples: [false],
    })
    .exactOptional(),
})

export type ClickPipeSettings = z.infer<typeof ClickPipeSettingsSchema>

export const ClickPipeSchema = z.object({
  id: z.uuid().meta({ description: 'Unique ClickPipe ID.' }).exactOptional(),
  serviceId: z
    .uuid()
    .meta({ description: 'ID of the service this ClickPipe belongs to.' })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ description: 'Name of the ClickPipe.', examples: ['my_postgres_pipe'] })
    .exactOptional(),
  state: z
    .enum([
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
    ])
    .meta({
      description:
        'Current lifecycle state of the ClickPipe. For database pipes: "Provisioning" (initial setup), "Setup" (configuring replication), "Snapshot" (initial data load), "Running" (actively replicating), "Pausing" (transitioning to paused state), "Paused" (temporarily paused), "Modifying" (applying configuration updates), "Resync" (swapping resync tables with original tables), "Failed" (error occurred), "Unknown". For streaming/object storage pipes (Kafka, Kinesis, S3): "Unknown" (initial state), "Provisioning" (setting up resources), "Running" (actively ingesting data), "Stopping" (transitioning to stopped state), "Stopped" (manually stopped, can be restarted), "Completed" (batch ingestion finished for object storage), "Failed" (error occurred, pipe stopped), "InternalError" (internal system error).',
      examples: ['Running'],
    })
    .exactOptional(),
  scaling: ClickPipeScalingSchema.exactOptional(),
  source: ClickPipeSourceSchema.exactOptional(),
  destination: ClickPipeDestinationSchema.exactOptional(),
  fieldMappings: z
    .array(ClickPipeFieldMappingSchema)
    .meta({
      description:
        'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
    })
    .exactOptional(),
  settings: ClickPipeSettingsSchema.exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation timestamp of the ClickPipe in ISO 8601 format.' })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last update timestamp of the ClickPipe in ISO 8601 format.' })
    .exactOptional(),
})

export type ClickPipe = z.infer<typeof ClickPipeSchema>

export const ClickPipePostSourceSchema = z.object({
  kafka: ClickPipePostKafkaSourceSchema.exactOptional(),
  objectStorage: ClickPipePostObjectStorageSourceSchema.exactOptional(),
  kinesis: ClickPipePostKinesisSourceSchema.exactOptional(),
  pubsub: ClickPipePostPubSubSourceSchema.exactOptional(),
  postgres: ClickPipeMutatePostgresSourceSchema.exactOptional(),
  mysql: ClickPipeMutateMySQLSourceSchema.exactOptional(),
  bigquery: ClickPipeMutateBigQuerySourceSchema.exactOptional(),
  mongodb: ClickPipeMutateMongoDBSourceSchema.exactOptional(),
  validateSamples: z
    .boolean()
    .meta({
      description:
        'Validate data samples received from data source. It will validate the connection and data availability and correctness. If not enabled, only connection will be validated. This has no effect on Postgres or MySQL pipes, they always only validate the connection and table definitions. This is experimental and can be removed in the future.',
    })
    .exactOptional(),
})

export type ClickPipePostSource = z.infer<typeof ClickPipePostSourceSchema>

export const ClickPipePatchSourceSchema = z.object({
  kafka: ClickPipePatchKafkaSourceSchema.exactOptional(),
  objectStorage: ClickPipePatchObjectStorageSourceSchema.exactOptional(),
  kinesis: ClickPipePatchKinesisSourceSchema.exactOptional(),
  pubsub: ClickPipePatchPubSubSourceSchema.exactOptional(),
  postgres: ClickPipePatchPostgresSourceSchema.exactOptional(),
  mysql: ClickPipePatchMySQLSourceSchema.exactOptional(),
  mongodb: ClickPipePatchMongoDBSourceSchema.exactOptional(),
  validateSamples: z
    .boolean()
    .meta({
      description:
        'Validate data samples received from data source. It will validate the connection and data availability and correctness. If not enabled, only connection will be validated. This has no effect on Postgres or MySQL pipes, they always only validate the connection and table definitions. This is experimental and can be removed in the future.',
    })
    .exactOptional(),
})

export type ClickPipePatchSource = z.infer<typeof ClickPipePatchSourceSchema>

export const ClickPipeMutateDestinationSchema = z.object({
  database: z.string().meta({ description: 'Destination database.' }),
  table: z
    .string()
    .meta({
      description:
        'Destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    })
    .exactOptional(),
  managedTable: z
    .boolean()
    .meta({
      description:
        'Is the table managed by ClickPipes? Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    })
    .exactOptional(),
  tableDefinition: ClickPipeDestinationTableDefinitionSchema.exactOptional(),
  columns: z
    .array(ClickPipeDestinationColumnSchema)
    .meta({
      description:
        'Columns of the destination table. Required field for all pipe types except database pipes (Postgres, MySQL, BigQuery).',
    })
    .exactOptional(),
  roles: z
    .array(z.string())
    .meta({
      description:
        'Optional. Roles to grant to the ClickHouse user that ClickPipe creates. If omitted, the user is granted the default role (`default_role`). Add your custom roles here if required. The role names `clickpipes` and `clickpipes_system` are reserved for internal use and cannot be assigned.',
    })
    .exactOptional(),
})

export type ClickPipeMutateDestination = z.infer<typeof ClickPipeMutateDestinationSchema>

export const ClickPipeSettingsPutRequestSchema = z.object({
  streaming_max_insert_wait_ms: z
    .int()
    .min(500)
    .max(60000)
    .meta({
      description:
        'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
      examples: [5000],
    })
    .exactOptional(),
  object_storage_concurrency: z
    .int()
    .min(1)
    .max(35)
    .meta({
      description: 'Object storage concurrency. Number of concurrent file processing threads',
      examples: [1],
    })
    .exactOptional(),
  object_storage_polling_interval_ms: z
    .int()
    .min(100)
    .max(3600000)
    .meta({
      description:
        'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
      examples: [30000],
    })
    .exactOptional(),
  object_storage_max_insert_bytes: z
    .int()
    .min(524288000)
    .max(10737418240)
    .meta({
      description: 'Max insert bytes. Number of bytes to process in a single insert batch',
      examples: [10737418240],
    })
    .exactOptional(),
  object_storage_max_file_count: z
    .int()
    .min(1)
    .max(10000)
    .meta({
      description: 'Max file count. Maximum number of files to process in a single insert batch',
      examples: [100],
    })
    .exactOptional(),
  object_storage_max_file_size: z
    .int()
    .min(1048576)
    .max(536870912000)
    .meta({
      description:
        'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
      examples: [10737418240],
    })
    .exactOptional(),
  clickhouse_max_threads: z
    .int()
    .min(0)
    .max(64)
    .meta({
      description: 'Max threads. Maximum number of concurrent threads for file processing',
      examples: [8],
    })
    .exactOptional(),
  clickhouse_max_insert_threads: z
    .int()
    .min(0)
    .max(16)
    .meta({
      description: 'Max insert threads. Maximum number of concurrent insert threads',
      examples: [1],
    })
    .exactOptional(),
  clickhouse_min_insert_block_size_bytes: z
    .int()
    .min(0)
    .max(10737418240)
    .meta({
      description: 'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
      examples: [1073741824],
    })
    .exactOptional(),
  clickhouse_max_download_threads: z
    .int()
    .min(0)
    .max(32)
    .meta({
      description: 'Max download threads. Maximum number of concurrent download threads',
      examples: [4],
    })
    .exactOptional(),
  clickhouse_parallel_distributed_insert_select: z
    .int()
    .min(0)
    .max(2)
    .meta({
      description:
        'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
      examples: [2],
    })
    .exactOptional(),
  kafka_read_committed: z
    .boolean()
    .meta({
      description: 'Kafka Read Committed. Whether Kafka consumers read only committed messages',
      examples: [false],
    })
    .exactOptional(),
  object_storage_use_cluster_function: z
    .boolean()
    .meta({
      description:
        'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
      examples: [true],
    })
    .exactOptional(),
  clickhouse_parallel_view_processing: z
    .boolean()
    .meta({
      description:
        'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
      examples: [false],
    })
    .exactOptional(),
})

export type ClickPipeSettingsPutRequest = z.infer<typeof ClickPipeSettingsPutRequestSchema>

export const ClickPipePatchDestinationSchema = z.object({
  columns: z
    .array(ClickPipeDestinationColumnSchema)
    .meta({
      description:
        'Columns of the destination table. This will not update the table schema, only the ClickPipe configuration.',
    })
    .exactOptional(),
})

export type ClickPipePatchDestination = z.infer<typeof ClickPipePatchDestinationSchema>

export const ClickPipesCdcScalingSchema = z.object({
  replicaCpuMillicores: z
    .int()
    .min(1000)
    .max(32000)
    .multipleOf(1000)
    .meta({ description: 'CPU in millicores for DB ClickPipes.', examples: [2000] })
    .exactOptional(),
  replicaMemoryGb: z
    .number()
    .min(4)
    .max(128)
    .multipleOf(4)
    .meta({
      description: 'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
      examples: [8],
    })
    .exactOptional(),
})

export type ClickPipesCdcScaling = z.infer<typeof ClickPipesCdcScalingSchema>

export const ClickPipeSchemaDiscoverySourceSchema = z.object({
  kafka: ClickPipePostKafkaSourceSchema.exactOptional(),
  kinesis: ClickPipePostKinesisSourceSchema.exactOptional(),
  pubsub: ClickPipePostPubSubSourceSchema.exactOptional(),
  objectStorage: ClickPipePostObjectStorageSourceSchema.exactOptional(),
})

export type ClickPipeSchemaDiscoverySource = z.infer<typeof ClickPipeSchemaDiscoverySourceSchema>

export const ClickPipeSchemaDiscoveryFieldSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of the inferred field.', examples: ['user_id'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'Inferred ClickHouse data type of the field.', examples: ['Int64'] })
    .exactOptional(),
  optional: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether the field is optional (nullable) in the source.' })
    .exactOptional(),
  isVirtual: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether the field is metadata added by ClickPipes (for example `_topic` or `_path`) rather than part of the source data.',
    })
    .exactOptional(),
  isVirtualDisabledDefault: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether this metadata field is left unselected by default when building destination columns.',
    })
    .exactOptional(),
})

export type ClickPipeSchemaDiscoveryField = z.infer<typeof ClickPipeSchemaDiscoveryFieldSchema>

export const ClickPipeSchemaDiscoveryMetaSchema = z
  .record(z.string(), z.string())
  .meta({ description: 'Source-specific schema discovery metadata.' })

export type ClickPipeSchemaDiscoveryMeta = z.infer<typeof ClickPipeSchemaDiscoveryMetaSchema>

export const ClickPipeSchemaDiscoveryResponseSchema = z.object({
  fields: z
    .array(ClickPipeSchemaDiscoveryFieldSchema)
    .meta({ description: 'Inferred schema fields with their ClickHouse data types.' })
    .exactOptional(),
  meta: z.xor([ClickPipeSchemaDiscoveryMetaSchema, z.null()]).exactOptional(),
})

export type ClickPipeSchemaDiscoveryResponse = z.infer<
  typeof ClickPipeSchemaDiscoveryResponseSchema
>

export const ActivitySchema = z.object({
  id: z.string().meta({ description: 'Unique activity ID.' }).exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp of the activity. ISO-8601.' })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        "Type of the activity. One of 'create_organization', 'delete_organization', 'organization_update_name', 'transfer_service_in', 'transfer_service_out', 'save_payment_method', 'marketplace_subscription', 'migrate_marketplace_billing_details_in', 'migrate_marketplace_billing_details_out', 'organization_update_tier', 'organization_invite_create', 'organization_invite_delete', 'organization_member_join', 'organization_member_add', 'organization_member_leave', 'organization_member_delete', 'organization_member_update_role', 'organization_member_update_roles', 'organization_member_update_mfa_method', 'organization_saml_connection_create', 'organization_saml_connection_update', 'user_login', 'user_login_failed', 'user_logout', 'key_create', 'key_delete', 'openapi_key_update', 'service_create', 'service_start', 'service_stop', 'service_awaken', 'service_idle', 'service_running', 'service_partially_running', 'service_delete', 'service_update_name', 'service_update_ip_access_list', 'service_update_autoscaling_memory', 'service_update_autoscaling_idling', 'service_update_password', 'service_update_autoscaling_replicas', 'service_update_max_allowable_replicas', 'service_update_backup_configuration', 'service_restore_backup', 'service_update_release_channel', 'service_update_gpt_usage_consent', 'service_update_private_endpoints', 'service_import_to_organization', 'service_export_from_organization', 'service_maintenance_start', 'service_maintenance_end', 'service_update_core_dump', 'service_update_deletion_protection', 'service_update_autoscaling_schedule', 'service_update_query_endpoints', 'service_update_direct_connection', 'service_update_sql_console_jwt_auth', 'service_update_snapshot_configuration', 'service_update_collector_ip_access_list', 'service_update_mysql_interface', 'service_update_upgrade_window', 'service_delete_upgrade_window', 'service_trigger_failover', 'service_trigger_recovery', 'service_mcp_enabled', 'service_mcp_disabled', 'service_upgrade', 'service_scaled_down_for_tier_change', 'service_encryption_key_check_failed', 'service_encryption_key_rotation_failed', 'service_encryption_key_rotated', 'service_stop_encryption_key_inaccessible', 'service_restart_encryption_key_rotation', 'backup_delete', 'backup_bucket_create', 'backup_bucket_update', 'backup_bucket_delete', 'backup_bucket_archive', 'warehouse_update_name', 'warehouse_update_release_channel', 'role_create', 'role_update', 'role_delete', 'role_resources_delete', 'organization_member_remove_roles', 'scim_user_profile_update', 'scim_group_create', 'scim_group_update', 'scim_group_delete', 'organization_saml_connection_delete', 'organization_update_saml_query_ownership_migration', 'organization_approved_domain_verify', 'organization_approved_domain_update', 'organization_approved_domain_delete', 'organization_approved_domain_auto_join', 'organization_approved_domain_auto_invite', 'datadog_integration_create', 'datadog_integration_delete', 'organization_update_spend_alert', 'organization_update_core_dumps', 'organization_update_ai_support', 'organization_update_ai_data_sharing', 'organization_update_private_endpoints', 'organization_update_pci_compliance', 'organization_update_hipaa_status', 'organization_security_contact_add', 'organization_security_contact_remove', 'organization_security_contact_replace', 'organization_update_public_preview', 'byoc_infrastructure_update_customer_authorized_access', 'transfer_credits_in', 'transfer_credits_out', 'promo_code_claim', 'schema_advisor_seed', 'schema_advisor_generate_plan', 'schema_advisor_approve_plan', 'schema_advisor_start_deployment', 'schema_advisor_start_benchmark', 'schema_advisor_run_benchmark', 'schema_advisor_start_promotion', 'schema_advisor_exchange_tables', 'schema_advisor_drop_sandbox', 'udf_create', 'udf_update', 'udf_delete', 'udf_version_create', 'udf_version_delete', 'udf_attach', 'udf_detach', 'udf_update_services', 'udf_redeploy', 'udf_rebuild', 'postgres_action'. New values may be added; treat unknown values as valid.",
      examples: ['service_create'],
    })
    .exactOptional(),
  actorType: z
    .enum(['user', 'support', 'system', 'api'])
    .meta({ description: "Type of the actor: 'user', 'support', 'system', 'api'." })
    .exactOptional(),
  actorId: z.string().meta({ description: 'Unique actor ID.' }).exactOptional(),
  actorDetails: z
    .string()
    .meta({ description: 'Additional information about the actor.' })
    .exactOptional(),
  actorIpAddress: z
    .string()
    .meta({ description: "IP address of the actor. Defined for 'user' and 'api' actor types." })
    .exactOptional(),
  organizationId: z
    .string()
    .meta({ description: 'Scope of the activity: organization ID this activity is related to.' })
    .exactOptional(),
  serviceId: z
    .string()
    .meta({ description: 'Scope of the activity: service ID this activity is related to.' })
    .exactOptional(),
  userAgent: z.string().meta({ description: 'User agent of the actor' }).exactOptional(),
  targetKeyId: z
    .string()
    .meta({
      description: "For 'openapi_key_update' activities: the ID of the API key that was updated.",
    })
    .exactOptional(),
  keyUpdateType: z
    .enum([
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
    ])
    .meta({
      description: "For 'openapi_key_update' activities: the type of update that was performed.",
    })
    .exactOptional(),
  targetRoleIds: z
    .array(z.string())
    .meta({ description: 'For role and actor-role activities: IDs of the affected roles.' })
    .exactOptional(),
  targetRoleNames: z
    .array(z.string())
    .meta({
      description:
        'For role and actor-role activities: names of the affected roles, when recorded.',
    })
    .exactOptional(),
  targetActorIds: z
    .array(z.string())
    .meta({
      description:
        "For 'organization_member_update_roles' and 'organization_member_remove_roles' activities: IDs of the affected actors (e.g. 'user/<id>').",
    })
    .exactOptional(),
  targetResourceIds: z
    .array(z.string())
    .meta({
      description:
        "For 'role_resources_delete' activities: IDs of the deleted resources the roles referenced.",
    })
    .exactOptional(),
  deletionProtectionBypassed: z
    .boolean()
    .meta({
      description:
        "For 'service_delete' activities: true when a deletion protection override was recorded for the delete. Omitted when none was recorded.",
    })
    .exactOptional(),
})

export type Activity = z.infer<typeof ActivitySchema>

export const AwsBackupBucketSchema = z.object({
  id: z.uuid().meta({ description: 'Unique backup bucket ID' }).exactOptional(),
  bucketProvider: z.literal('AWS').meta({ description: 'Bucket provider' }).exactOptional(),
  bucketPath: z.string().meta({ description: 'Bucket path' }).exactOptional(),
  iamRoleArn: z.string().meta({ description: 'AWS Role ARN' }).exactOptional(),
  iamRoleSessionName: z.string().meta({ description: 'AWS  Role session name' }).exactOptional(),
  iamRoleExternalId: z
    .string()
    .meta({
      description:
        'External ID the IAM role trust policy requires when the data plane assumes the role',
    })
    .exactOptional(),
})

export type AwsBackupBucket = z.infer<typeof AwsBackupBucketSchema>

export const GcpBackupBucketSchema = z.object({
  id: z.uuid().meta({ description: 'Unique backup bucket ID' }).exactOptional(),
  bucketProvider: z.literal('GCP').meta({ description: 'Bucket provider' }).exactOptional(),
  bucketPath: z.string().meta({ description: 'Bucket path' }).exactOptional(),
  accessKeyId: z.string().meta({ description: 'Access Key ID (HMAC key)' }).exactOptional(),
})

export type GcpBackupBucket = z.infer<typeof GcpBackupBucketSchema>

export const AzureBackupBucketSchema = z.object({
  id: z.uuid().meta({ description: 'Unique backup bucket ID.' }).exactOptional(),
  bucketProvider: z.literal('AZURE').meta({ description: 'Bucket provider' }).exactOptional(),
  containerName: z.string().meta({ description: 'Container Name' }).exactOptional(),
})

export type AzureBackupBucket = z.infer<typeof AzureBackupBucketSchema>

export const BackupBucketSchema = z.xor([
  AwsBackupBucketSchema,
  GcpBackupBucketSchema,
  AzureBackupBucketSchema,
])

export type BackupBucket = z.infer<typeof BackupBucketSchema>

export const AwsBackupBucketPropertiesSchema = z.object({
  bucketProvider: z.literal('AWS').meta({ description: 'Bucket provider' }).exactOptional(),
  bucketPath: z.string().meta({ description: 'Bucket path' }).exactOptional(),
  iamRoleArn: z.string().meta({ description: 'AWS IAM Role' }).exactOptional(),
  iamRoleSessionName: z.string().meta({ description: 'AWS IAM Role' }).exactOptional(),
  iamRoleExternalId: z
    .string()
    .meta({
      description:
        'External ID the IAM role trust policy requires when the data plane assumes the role',
    })
    .exactOptional(),
})

export type AwsBackupBucketProperties = z.infer<typeof AwsBackupBucketPropertiesSchema>

export const GcpBackupBucketPropertiesSchema = z.object({
  bucketProvider: z.literal('GCP').meta({ description: 'Bucket provider' }).exactOptional(),
  bucketPath: z.string().meta({ description: 'Bucket path' }).exactOptional(),
  accessKeyId: z.string().meta({ description: 'Access Key ID (HMAC key)' }).exactOptional(),
})

export type GcpBackupBucketProperties = z.infer<typeof GcpBackupBucketPropertiesSchema>

export const AzureBackupBucketPropertiesSchema = z.object({
  bucketProvider: z.literal('AZURE').meta({ description: 'Bucket provider' }).exactOptional(),
  containerName: z.string().meta({ description: 'Container Name' }).exactOptional(),
})

export type AzureBackupBucketProperties = z.infer<typeof AzureBackupBucketPropertiesSchema>

export const BackupBucketPropertiesSchema = z.xor([
  AwsBackupBucketPropertiesSchema,
  GcpBackupBucketPropertiesSchema,
  AzureBackupBucketPropertiesSchema,
])

export type BackupBucketProperties = z.infer<typeof BackupBucketPropertiesSchema>

export const AwsBackupBucketPostRequestV1Schema = z.object({
  bucketProvider: z.literal('AWS').meta({ description: 'Bucket provider' }).exactOptional(),
  bucketPath: z.string().meta({ description: 'Bucket path' }).exactOptional(),
  iamRoleArn: z.string().meta({ description: 'AWS Role ARN' }).exactOptional(),
  iamRoleSessionName: z.string().meta({ description: 'AWS Role session name' }).exactOptional(),
  iamRoleExternalId: z
    .string()
    .meta({
      description:
        'External ID the IAM role trust policy requires when the data plane assumes the role',
    })
    .exactOptional(),
})

export type AwsBackupBucketPostRequestV1 = z.infer<typeof AwsBackupBucketPostRequestV1Schema>

export const GcpBackupBucketPostRequestV1Schema = z.object({
  bucketProvider: z.literal('GCP').meta({ description: 'Bucket provider' }).exactOptional(),
  bucketPath: z.string().meta({ description: 'Bucket path' }).exactOptional(),
  accessKeyId: z.string().meta({ description: 'Access Key ID (HMAC key)' }).exactOptional(),
  secretAccessKey: z
    .string()
    .meta({ description: 'Secret Access Key (HMAC secret key)' })
    .exactOptional(),
})

export type GcpBackupBucketPostRequestV1 = z.infer<typeof GcpBackupBucketPostRequestV1Schema>

export const AzureBackupBucketPostRequestV1Schema = z.object({
  bucketProvider: z.literal('AZURE').meta({ description: 'Bucket provider' }).exactOptional(),
  containerName: z.string().meta({ description: 'Container Name' }).exactOptional(),
  connectionString: z.string().meta({ description: 'Connection String' }).exactOptional(),
})

export type AzureBackupBucketPostRequestV1 = z.infer<typeof AzureBackupBucketPostRequestV1Schema>

export const BackupBucketPostRequestSchema = z.xor([
  AwsBackupBucketPostRequestV1Schema,
  GcpBackupBucketPostRequestV1Schema,
  AzureBackupBucketPostRequestV1Schema,
])

export type BackupBucketPostRequest = z.infer<typeof BackupBucketPostRequestSchema>

export const AwsBackupBucketPatchRequestV1Schema = z.object({
  bucketProvider: z.literal('AWS').meta({ description: 'Bucket provider' }).exactOptional(),
  bucketPath: z.string().meta({ description: 'Bucket path' }).exactOptional(),
  iamRoleArn: z.string().meta({ description: 'AWS Role ARN' }).exactOptional(),
  iamRoleSessionName: z
    .string()
    .nullable()
    .meta({ description: 'AWS IAM Role session name' })
    .exactOptional(),
  iamRoleExternalId: z
    .string()
    .nullable()
    .meta({
      description:
        'External ID the IAM role trust policy requires when the data plane assumes the role. Set to `null` to clear it.',
    })
    .exactOptional(),
})

export type AwsBackupBucketPatchRequestV1 = z.infer<typeof AwsBackupBucketPatchRequestV1Schema>

export const GcpBackupBucketPatchRequestV1Schema = z.object({
  bucketProvider: z.literal('GCP').meta({ description: 'Bucket provider' }).exactOptional(),
  bucketPath: z.string().meta({ description: 'Bucket path' }).exactOptional(),
  accessKeyId: z.string().meta({ description: 'Access Key ID (HMAC key)' }).exactOptional(),
  secretAccessKey: z
    .string()
    .meta({ description: 'Secret Access Key (HMAC secret key)' })
    .exactOptional(),
})

export type GcpBackupBucketPatchRequestV1 = z.infer<typeof GcpBackupBucketPatchRequestV1Schema>

export const AzureBackupBucketPatchRequestV1Schema = z.object({
  bucketProvider: z.literal('AZURE').meta({ description: 'Bucket provider' }).exactOptional(),
  containerName: z.string().meta({ description: 'Container Name' }).exactOptional(),
  connectionString: z.string().meta({ description: 'Connection String' }).exactOptional(),
})

export type AzureBackupBucketPatchRequestV1 = z.infer<typeof AzureBackupBucketPatchRequestV1Schema>

export const BackupBucketPatchRequestSchema = z.xor([
  AwsBackupBucketPatchRequestV1Schema,
  GcpBackupBucketPatchRequestV1Schema,
  AzureBackupBucketPatchRequestV1Schema,
])

export type BackupBucketPatchRequest = z.infer<typeof BackupBucketPatchRequestSchema>

export const BackupConfigurationSchema = z.object({
  backupPeriodInHours: z
    .number()
    .meta({ description: 'The interval in hours between each backup.' })
    .exactOptional(),
  backupRetentionPeriodInHours: z
    .number()
    .meta({
      description:
        'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
    })
    .exactOptional(),
  backupStartTime: z
    .string()
    .meta({
      description:
        'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
    })
    .exactOptional(),
})

export type BackupConfiguration = z.infer<typeof BackupConfigurationSchema>

export const BackupSchema = z.object({
  id: z.uuid().meta({ description: 'Unique backup ID.' }).exactOptional(),
  status: z
    .enum(['done', 'error', 'in_progress'])
    .meta({ description: "Status of the backup: 'done', 'error', 'in_progress'." })
    .exactOptional(),
  serviceId: z.string().meta({ description: 'Name ' }).exactOptional(),
  startedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Backup start timestamp. ISO-8601.' })
    .exactOptional(),
  finishedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Backup finish timestamp. ISO-8601. Available only for finished backups' })
    .exactOptional(),
  sizeInBytes: z.number().meta({ description: 'Size of the backup in bytes.' }).exactOptional(),
  durationInSeconds: z
    .number()
    .meta({
      description:
        'Time in seconds it took to perform the backup. If the status still in_progress, this is the time in seconds since the backup started until now.',
    })
    .exactOptional(),
  type: z
    .enum(['full', 'incremental'])
    .meta({ description: 'Backup type ("full" or "incremental").' })
    .exactOptional(),
  backupName: z
    .string()
    .meta({ description: 'Backup name on the external backup bucket.' })
    .exactOptional(),
  bucket: z
    .xor([
      AwsBackupBucketPropertiesSchema,
      GcpBackupBucketPropertiesSchema,
      AzureBackupBucketPropertiesSchema,
    ])
    .meta({ description: 'Backup bucket where the backup is stored.' })
    .exactOptional(),
})

export type Backup = z.infer<typeof BackupSchema>

export const SnapshotSchema = z.object({
  id: z.uuid().meta({ description: 'Unique snapshot ID.' }).exactOptional(),
  status: z
    .enum(['done', 'error', 'in_progress', 'throttled'])
    .meta({
      description:
        "Status of the snapshot: 'done', 'error', 'in_progress', 'throttled'. 'throttled' means snapshot creation was rate-limited and will be retried.",
    })
    .exactOptional(),
  serviceId: z
    .string()
    .meta({ description: 'ID of the service the snapshot was created from.' })
    .exactOptional(),
  startedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Snapshot start timestamp. ISO-8601.' })
    .exactOptional(),
  finishedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Snapshot finish timestamp. ISO-8601. Available only for finished snapshots',
    })
    .exactOptional(),
  sizeInBytes: z.number().meta({ description: 'Size of the snapshot in bytes.' }).exactOptional(),
  durationInSeconds: z
    .number()
    .meta({
      description:
        'Time in seconds it took to perform the snapshot. If the status is in_progress or throttled, this is the time in seconds since the snapshot started until now.',
    })
    .exactOptional(),
  type: z
    .literal('full')
    .meta({ description: 'Snapshot type. Always "full" — snapshots never chain off a parent.' })
    .exactOptional(),
  backupName: z
    .string()
    .meta({ description: 'Snapshot name on the external backup bucket.' })
    .exactOptional(),
  bucket: z
    .xor([
      AwsBackupBucketPropertiesSchema,
      GcpBackupBucketPropertiesSchema,
      AzureBackupBucketPropertiesSchema,
    ])
    .meta({ description: 'Backup bucket where the snapshot is stored.' })
    .exactOptional(),
})

export type Snapshot = z.infer<typeof SnapshotSchema>

export const NotificationSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'Unique notification ID.',
      examples: ['1b7e0a94-2d0f-4c3a-8f1e-6c9b2d5a4e7f'],
    }),
  type: z
    .string()
    .meta({
      description:
        'Notification type. New types are added over time, so treat this as an open set.',
      examples: ['service_backup_failed'],
    }),
  severity: z
    .string()
    .meta({
      description: "Severity of the notification. One of 'info', 'warning', 'critical'.",
      examples: ['warning'],
    }),
  resourceType: z
    .string()
    .meta({
      description:
        "Kind of resource the notification is about. One of 'service', 'organization', 'clickpipe', 'postgres'.",
      examples: ['service'],
    }),
  resourceId: z.string().meta({ description: 'ID of the resource the notification is about.' }),
  resourceName: z
    .string()
    .meta({
      description:
        'Name the resource had when the notification was created. Absent for most notification types; use `resourceId` to identify the resource.',
    })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'When the notification was created. ISO-8601.',
      examples: ['2026-10-07T09:30:00Z'],
    }),
  title: z
    .string()
    .meta({
      description: 'Short human-readable summary.',
      examples: ['Backup failed for analytics-prod'],
    }),
  description: z
    .string()
    .meta({
      description: 'Human-readable body as plain text, with any links written as "label (url)".',
      examples: [
        'A scheduled backup for analytics-prod did not complete. Review the backup settings (https://console.clickhouse.cloud/services/abc/backups).',
      ],
    }),
})

export type Notification = z.infer<typeof NotificationSchema>

export const SnapshotConfigurationSchema = z.object({
  enabled: z
    .boolean()
    .meta({ description: 'Whether scheduled snapshots are enabled for the service.' })
    .exactOptional(),
  gap: z
    .number()
    .meta({
      description:
        'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
    })
    .exactOptional(),
  timeFrame: z
    .number()
    .meta({
      description:
        'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
    })
    .exactOptional(),
})

export type SnapshotConfiguration = z.infer<typeof SnapshotConfigurationSchema>

export const ReplicaAwareRoutingSchema = z.object({
  httpEnabled: z
    .boolean()
    .meta({
      description:
        'Whether replica aware routing is enabled for HTTP connections. When enabled, clients must send the X-ClickHouse-Replica-Tag header. Enabling this changes HTTP connection behavior for the service.',
    }),
  nativeEnabled: z
    .boolean()
    .meta({
      description: 'Whether replica aware routing is enabled for native protocol connections.',
    }),
})

export type ReplicaAwareRouting = z.infer<typeof ReplicaAwareRoutingSchema>

export const ReplicaAwareRoutingPatchRequestSchema = z.object({
  httpEnabled: z
    .boolean()
    .meta({
      description:
        'Whether replica aware routing is enabled for HTTP connections. Omit to leave unchanged.',
    })
    .exactOptional(),
  nativeEnabled: z
    .boolean()
    .meta({
      description:
        'Whether replica aware routing is enabled for native protocol connections. Omit to leave unchanged.',
    })
    .exactOptional(),
})

export type ReplicaAwareRoutingPatchRequest = z.infer<typeof ReplicaAwareRoutingPatchRequestSchema>

export const ClickStackAlertChartConfigOverlaySchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Display name for the alert query. Used in notification titles and as an alert-name fallback when the alert itself has no name.',
      examples: ['Error Rate Query'],
    })
    .exactOptional(),
  where: z
    .string()
    .meta({
      description:
        'Chart-level filter applied on top of every select item\'s own "where" (combined via AND). Builder variants only; rejected on Raw SQL variants (filter inside the sqlTemplate instead).',
      examples: ['ServiceName:api'],
    })
    .exactOptional(),
  whereLanguage: z
    .enum(['sql', 'lucene'])
    .meta({ description: 'Language of the chart-level "where" filter.' })
    .exactOptional(),
})

export type ClickStackAlertChartConfigOverlay = z.infer<
  typeof ClickStackAlertChartConfigOverlaySchema
>

export const ClickStackNumberFormatSchema = z.object({
  output: z
    .enum(['currency', 'percent', 'byte', 'time', 'number', 'data_rate', 'throughput', 'duration'])
    .meta({ description: 'Output format applied to the number.', examples: ['number'] })
    .exactOptional(),
  mantissa: z
    .int()
    .meta({ description: 'Number of decimal places.', examples: [2] })
    .exactOptional(),
  thousandSeparated: z
    .boolean()
    .meta({ description: 'Whether to use thousand separators.', examples: [true] })
    .exactOptional(),
  average: z
    .boolean()
    .meta({ description: 'Whether to show as average.', examples: [false] })
    .exactOptional(),
  decimalBytes: z
    .boolean()
    .meta({ description: 'Use decimal bytes (1000) vs binary bytes (1024).', examples: [false] })
    .exactOptional(),
  factor: z
    .number()
    .meta({ description: 'Multiplication factor.', examples: [1] })
    .exactOptional(),
  currencySymbol: z
    .string()
    .meta({ description: 'Currency symbol for currency format.', examples: ['$'] })
    .exactOptional(),
  numericUnit: z
    .enum([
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
    ])
    .meta({
      description: 'Numeric unit for data, data rate, or throughput formats.',
      examples: ['bytes_iec'],
    })
    .exactOptional(),
  unit: z
    .string()
    .meta({ description: 'Custom unit label.', examples: ['ms'] })
    .exactOptional(),
})

export type ClickStackNumberFormat = z.infer<typeof ClickStackNumberFormatSchema>

export const ClickStackSelectItemSchema = z.object({
  aggFn: z
    .enum([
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
    ])
    .meta({
      description:
        'Aggregation function to apply. "count" does not require a valueExpression; "quantile" requires a level field indicating the desired percentile (e.g., 0.95).',
      examples: ['count'],
    }),
  valueExpression: z
    .string()
    .meta({
      description:
        'Expression for the column or value to aggregate. Must be omitted when aggFn is "count"; required for all other aggFn values.',
      examples: ['Duration'],
    })
    .exactOptional(),
  alias: z
    .string()
    .meta({
      description: 'Display alias for this select item in chart legends.',
      examples: ['Request Duration'],
    })
    .exactOptional(),
  level: z
    .number()
    .meta({
      description:
        'Percentile level; only valid when aggFn is "quantile". Allowed values: 0.5, 0.9, 0.95, 0.99.',
    })
    .exactOptional(),
  where: z
    .string()
    .meta({
      description: 'SQL or Lucene filter condition applied before aggregation.',
      examples: ['service:api'],
    })
    .exactOptional(),
  whereLanguage: z
    .enum(['sql', 'lucene'])
    .meta({ description: 'Query language for the where clause.' })
    .exactOptional(),
  metricName: z
    .string()
    .meta({
      description:
        'Name of the metric to aggregate; only applicable when the source is a metrics source.',
      examples: ['http.server.duration'],
    })
    .exactOptional(),
  metricType: z
    .enum(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram'])
    .meta({ description: 'Metric type; only applicable when the source is a metrics source.' })
    .exactOptional(),
  periodAggFn: z
    .literal('delta')
    .meta({
      description:
        'Optional period aggregation function for Gauge metrics (e.g., compute the delta over the period).',
      examples: ['delta'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
})

export type ClickStackSelectItem = z.infer<typeof ClickStackSelectItemSchema>

export const ClickStackFormulaSchema = z.object({
  expression: z
    .string()
    .meta({
      description:
        'Arithmetic expression over the select items by position, e.g. "A / (A + B) * 100" for a success-rate percentage.',
      examples: ['A / (A + B) * 100'],
    }),
  alias: z
    .string()
    .meta({
      description:
        'Display label for the formula series in chart legends and column headers. Falls back to the raw expression text when unset.',
      examples: ['Success rate %'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
})

export type ClickStackFormula = z.infer<typeof ClickStackFormulaSchema>

export const ClickStackLineBuilderChartConfigSchema = z.object({
  displayType: z
    .literal('line')
    .meta({
      description: 'Display type discriminator. Must be "line" for line charts.',
      examples: ['line'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  select: z
    .array(ClickStackSelectItemSchema)
    .meta({
      description:
        'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
    }),
  groupBy: z
    .string()
    .meta({
      description: 'Field expression to group results by (creates separate lines per group value).',
      examples: ['host'],
    })
    .exactOptional(),
  asRatio: z
    .boolean()
    .meta({
      description: 'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
    })
    .exactOptional(),
  alignDateRangeToGranularity: z
    .boolean()
    .meta({ description: 'Expand date range boundaries to the query granularity interval.' })
    .exactOptional(),
  fillNulls: z
    .boolean()
    .meta({ description: 'Fill missing time buckets with zero instead of leaving gaps.' })
    .exactOptional(),
  fitYAxisToData: z
    .boolean()
    .meta({
      description:
        'Set the y-axis lower bound to the minimum of the displayed data instead of zero, making small fluctuations between series easier to see.',
    })
    .exactOptional(),
  lineInterpolation: z
    .enum(['smooth', 'linear', 'step'])
    .meta({
      description: 'How points are connected. Defaults to "smooth" when omitted.',
      examples: ['step'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  compareToPreviousPeriod: z
    .boolean()
    .meta({ description: 'Overlay the equivalent previous time period for comparison.' })
    .exactOptional(),
  seriesLimit: z
    .int()
    .meta({
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      examples: [5],
    })
    .exactOptional(),
  formulas: z
    .array(ClickStackFormulaSchema)
    .meta({
      description:
        'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    })
    .exactOptional(),
  showOperandSeries: z
    .boolean()
    .meta({
      description:
        'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
    })
    .exactOptional(),
})

export type ClickStackLineBuilderChartConfig = z.infer<
  typeof ClickStackLineBuilderChartConfigSchema
>

export const ClickStackLineRawSqlChartConfigSchema = z.object({
  configType: z
    .literal('sql')
    .meta({
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
  connectionId: z
    .string()
    .meta({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  sqlTemplate: z
    .string()
    .meta({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      examples: ['65f5e4a3b9e77c001a567890'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  displayType: z
    .literal('line')
    .meta({ description: 'Display as a line time-series chart.', examples: ['line'] }),
  compareToPreviousPeriod: z
    .boolean()
    .meta({ description: 'Overlay the equivalent previous time period for comparison.' })
    .exactOptional(),
  fillNulls: z
    .boolean()
    .meta({ description: 'Fill missing time buckets with zero instead of leaving gaps.' })
    .exactOptional(),
  alignDateRangeToGranularity: z
    .boolean()
    .meta({ description: 'Expand date range boundaries to the query granularity interval.' })
    .exactOptional(),
  fitYAxisToData: z
    .boolean()
    .meta({
      description:
        'Set the y-axis lower bound to the minimum of the displayed data instead of zero, making small fluctuations between series easier to see.',
    })
    .exactOptional(),
  lineInterpolation: z
    .enum(['smooth', 'linear', 'step'])
    .meta({
      description: 'How points are connected. Defaults to "smooth" when omitted.',
      examples: ['step'],
    })
    .exactOptional(),
})

export type ClickStackLineRawSqlChartConfig = z.infer<typeof ClickStackLineRawSqlChartConfigSchema>

export const ClickStackPromqlRangeExpressionSchema = z.object({
  expression: z
    .string()
    .meta({
      description:
        'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
      examples: ['sum by (job) (rate(http_requests_total[$__rate_interval]))'],
    }),
  alias: z
    .string()
    .meta({
      description: 'Prefixed to every series name this expression produces.',
      examples: ['Requests'],
    })
    .exactOptional(),
})

export type ClickStackPromqlRangeExpression = z.infer<typeof ClickStackPromqlRangeExpressionSchema>

export const ClickStackLinePromqlChartConfigSchema = z.object({
  configType: z
    .literal('promql')
    .meta({
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
  granularity: z
    .string()
    .meta({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      examples: ['5 minute'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  expressions: z
    .array(ClickStackPromqlRangeExpressionSchema)
    .meta({ description: 'PromQL expressions to plot.' }),
  legendTemplate: z
    .string()
    .meta({
      description:
        "Template for series names, using the series' Prometheus labels in double braces.",
      examples: ['{{job}} - {{instance}}'],
    })
    .exactOptional(),
  fillNulls: z
    .boolean()
    .meta({ description: 'Fill missing time buckets with zero instead of leaving gaps.' })
    .exactOptional(),
  alignDateRangeToGranularity: z
    .boolean()
    .meta({ description: 'Expand date range boundaries to the query granularity interval.' })
    .exactOptional(),
  seriesLimit: z
    .int()
    .meta({
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      examples: [5],
    })
    .exactOptional(),
  displayType: z
    .literal('line')
    .meta({ description: 'Display as a line time-series chart.', examples: ['line'] }),
  compareToPreviousPeriod: z
    .boolean()
    .meta({ description: 'Overlay the equivalent previous time period for comparison.' })
    .exactOptional(),
  lineInterpolation: z
    .enum(['smooth', 'linear', 'step'])
    .meta({
      description: 'How points are connected. Defaults to "smooth" when omitted.',
      examples: ['step'],
    })
    .exactOptional(),
})

export type ClickStackLinePromqlChartConfig = z.infer<typeof ClickStackLinePromqlChartConfigSchema>

export const ClickStackLineChartConfigSchema = z.xor([
  ClickStackLineBuilderChartConfigSchema,
  ClickStackLineRawSqlChartConfigSchema,
  ClickStackLinePromqlChartConfigSchema,
])

export type ClickStackLineChartConfig = z.infer<typeof ClickStackLineChartConfigSchema>

export const ClickStackAlertLineBuilderChartConfigSchema = z.intersection(
  ClickStackLineBuilderChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
)

export type ClickStackAlertLineBuilderChartConfig = z.infer<
  typeof ClickStackAlertLineBuilderChartConfigSchema
>

export const ClickStackAlertLineRawSqlChartConfigSchema = z.intersection(
  ClickStackLineRawSqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
)

export type ClickStackAlertLineRawSqlChartConfig = z.infer<
  typeof ClickStackAlertLineRawSqlChartConfigSchema
>

export const ClickStackAlertLinePromqlChartConfigSchema = z.intersection(
  ClickStackLinePromqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
)

export type ClickStackAlertLinePromqlChartConfig = z.infer<
  typeof ClickStackAlertLinePromqlChartConfigSchema
>

export const ClickStackAlertLineChartConfigSchema = z.xor([
  ClickStackAlertLineBuilderChartConfigSchema,
  ClickStackAlertLineRawSqlChartConfigSchema,
  ClickStackAlertLinePromqlChartConfigSchema,
])

export type ClickStackAlertLineChartConfig = z.infer<typeof ClickStackAlertLineChartConfigSchema>

export const ClickStackBarBuilderChartConfigSchema = z.object({
  displayType: z
    .literal('stacked_bar')
    .meta({
      description: 'Display type discriminator. Must be "stacked_bar" for stacked-bar charts.',
      examples: ['stacked_bar'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  select: z
    .array(ClickStackSelectItemSchema)
    .meta({
      description:
        'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
    }),
  groupBy: z
    .string()
    .meta({
      description:
        'Field expression to group results by (creates separate bars segments per group value).',
      examples: ['service'],
    })
    .exactOptional(),
  asRatio: z
    .boolean()
    .meta({
      description: 'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
    })
    .exactOptional(),
  alignDateRangeToGranularity: z
    .boolean()
    .meta({ description: 'Align the date range boundaries to the query granularity interval.' })
    .exactOptional(),
  fillNulls: z
    .boolean()
    .meta({ description: 'Fill missing time buckets with zero instead of leaving gaps.' })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  seriesLimit: z
    .int()
    .meta({
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      examples: [5],
    })
    .exactOptional(),
  formulas: z
    .array(ClickStackFormulaSchema)
    .meta({
      description:
        'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    })
    .exactOptional(),
  showOperandSeries: z
    .boolean()
    .meta({
      description:
        'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
    })
    .exactOptional(),
})

export type ClickStackBarBuilderChartConfig = z.infer<typeof ClickStackBarBuilderChartConfigSchema>

export const ClickStackBarRawSqlChartConfigSchema = z.object({
  configType: z
    .literal('sql')
    .meta({
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
  connectionId: z
    .string()
    .meta({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  sqlTemplate: z
    .string()
    .meta({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      examples: ['65f5e4a3b9e77c001a567890'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  displayType: z
    .literal('stacked_bar')
    .meta({
      description: 'Display as a stacked-bar time-series chart.',
      examples: ['stacked_bar'],
    }),
  fillNulls: z
    .boolean()
    .meta({ description: 'Fill missing time buckets with zero instead of leaving gaps.' })
    .exactOptional(),
  alignDateRangeToGranularity: z
    .boolean()
    .meta({ description: 'Expand date range boundaries to the query granularity interval.' })
    .exactOptional(),
})

export type ClickStackBarRawSqlChartConfig = z.infer<typeof ClickStackBarRawSqlChartConfigSchema>

export const ClickStackBarPromqlChartConfigSchema = z.object({
  configType: z
    .literal('promql')
    .meta({
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
  granularity: z
    .string()
    .meta({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      examples: ['5 minute'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  expressions: z
    .array(ClickStackPromqlRangeExpressionSchema)
    .meta({ description: 'PromQL expressions to plot.' }),
  legendTemplate: z
    .string()
    .meta({
      description:
        "Template for series names, using the series' Prometheus labels in double braces.",
      examples: ['{{job}} - {{instance}}'],
    })
    .exactOptional(),
  fillNulls: z
    .boolean()
    .meta({ description: 'Fill missing time buckets with zero instead of leaving gaps.' })
    .exactOptional(),
  alignDateRangeToGranularity: z
    .boolean()
    .meta({ description: 'Expand date range boundaries to the query granularity interval.' })
    .exactOptional(),
  seriesLimit: z
    .int()
    .meta({
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      examples: [5],
    })
    .exactOptional(),
  displayType: z
    .literal('stacked_bar')
    .meta({
      description: 'Display as a stacked-bar time-series chart.',
      examples: ['stacked_bar'],
    }),
})

export type ClickStackBarPromqlChartConfig = z.infer<typeof ClickStackBarPromqlChartConfigSchema>

export const ClickStackBarChartConfigSchema = z.xor([
  ClickStackBarBuilderChartConfigSchema,
  ClickStackBarRawSqlChartConfigSchema,
  ClickStackBarPromqlChartConfigSchema,
])

export type ClickStackBarChartConfig = z.infer<typeof ClickStackBarChartConfigSchema>

export const ClickStackAlertBarBuilderChartConfigSchema = z.intersection(
  ClickStackBarBuilderChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
)

export type ClickStackAlertBarBuilderChartConfig = z.infer<
  typeof ClickStackAlertBarBuilderChartConfigSchema
>

export const ClickStackAlertBarRawSqlChartConfigSchema = z.intersection(
  ClickStackBarRawSqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
)

export type ClickStackAlertBarRawSqlChartConfig = z.infer<
  typeof ClickStackAlertBarRawSqlChartConfigSchema
>

export const ClickStackAlertBarPromqlChartConfigSchema = z.intersection(
  ClickStackBarPromqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
)

export type ClickStackAlertBarPromqlChartConfig = z.infer<
  typeof ClickStackAlertBarPromqlChartConfigSchema
>

export const ClickStackAlertBarChartConfigSchema = z.xor([
  ClickStackAlertBarBuilderChartConfigSchema,
  ClickStackAlertBarRawSqlChartConfigSchema,
  ClickStackAlertBarPromqlChartConfigSchema,
])

export type ClickStackAlertBarChartConfig = z.infer<typeof ClickStackAlertBarChartConfigSchema>

export const ClickStackStackedLineBuilderChartConfigSchema = z.object({
  displayType: z
    .literal('stacked_line')
    .meta({
      description: 'Display type discriminator. Must be "stacked_line" for stacked-line charts.',
      examples: ['stacked_line'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  select: z
    .array(ClickStackSelectItemSchema)
    .meta({
      description:
        'One or more aggregated values to plot. When asRatio is true, exactly two select items are required.',
    }),
  groupBy: z
    .string()
    .meta({
      description:
        'Field expression to group results by (creates separate stacked bands per group value).',
      examples: ['service'],
    })
    .exactOptional(),
  asRatio: z
    .boolean()
    .meta({
      description: 'Plot select[0] / select[1] as a ratio. Requires exactly two select items.',
    })
    .exactOptional(),
  alignDateRangeToGranularity: z
    .boolean()
    .meta({ description: 'Align the date range boundaries to the query granularity interval.' })
    .exactOptional(),
  fillNulls: z
    .boolean()
    .meta({ description: 'Fill missing time buckets with zero instead of leaving gaps.' })
    .exactOptional(),
  lineInterpolation: z
    .enum(['smooth', 'linear', 'step'])
    .meta({
      description: 'How points are connected. Defaults to "linear" when omitted.',
      examples: ['step'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  seriesLimit: z
    .int()
    .meta({
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      examples: [5],
    })
    .exactOptional(),
  formulas: z
    .array(ClickStackFormulaSchema)
    .meta({
      description:
        'Derived series computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    })
    .exactOptional(),
  showOperandSeries: z
    .boolean()
    .meta({
      description:
        'Only meaningful with formulas. When false, only the formula series are returned; the raw operand series are hidden.',
    })
    .exactOptional(),
})

export type ClickStackStackedLineBuilderChartConfig = z.infer<
  typeof ClickStackStackedLineBuilderChartConfigSchema
>

export const ClickStackStackedLineRawSqlChartConfigSchema = z.object({
  configType: z
    .literal('sql')
    .meta({
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
  connectionId: z
    .string()
    .meta({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  sqlTemplate: z
    .string()
    .meta({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      examples: ['65f5e4a3b9e77c001a567890'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  displayType: z
    .literal('stacked_line')
    .meta({
      description: 'Display as a stacked-line time-series chart.',
      examples: ['stacked_line'],
    }),
  fillNulls: z
    .boolean()
    .meta({ description: 'Fill missing time buckets with zero instead of leaving gaps.' })
    .exactOptional(),
  alignDateRangeToGranularity: z
    .boolean()
    .meta({ description: 'Expand date range boundaries to the query granularity interval.' })
    .exactOptional(),
  lineInterpolation: z
    .enum(['smooth', 'linear', 'step'])
    .meta({
      description: 'How points are connected. Defaults to "linear" when omitted.',
      examples: ['step'],
    })
    .exactOptional(),
})

export type ClickStackStackedLineRawSqlChartConfig = z.infer<
  typeof ClickStackStackedLineRawSqlChartConfigSchema
>

export const ClickStackStackedLinePromqlChartConfigSchema = z.object({
  configType: z
    .literal('promql')
    .meta({
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
  granularity: z
    .string()
    .meta({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      examples: ['5 minute'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  expressions: z
    .array(ClickStackPromqlRangeExpressionSchema)
    .meta({ description: 'PromQL expressions to plot.' }),
  legendTemplate: z
    .string()
    .meta({
      description:
        "Template for series names, using the series' Prometheus labels in double braces.",
      examples: ['{{job}} - {{instance}}'],
    })
    .exactOptional(),
  fillNulls: z
    .boolean()
    .meta({ description: 'Fill missing time buckets with zero instead of leaving gaps.' })
    .exactOptional(),
  alignDateRangeToGranularity: z
    .boolean()
    .meta({ description: 'Expand date range boundaries to the query granularity interval.' })
    .exactOptional(),
  seriesLimit: z
    .int()
    .meta({
      description:
        'Maximum number of series rendered (top-N by value). Omit to use the default render cap, set 0 for unlimited, or a positive N to keep the top N series.',
      examples: [5],
    })
    .exactOptional(),
  displayType: z
    .literal('stacked_line')
    .meta({
      description: 'Display as a stacked-line time-series chart.',
      examples: ['stacked_line'],
    }),
  lineInterpolation: z
    .enum(['smooth', 'linear', 'step'])
    .meta({
      description: 'How points are connected. Defaults to "linear" when omitted.',
      examples: ['step'],
    })
    .exactOptional(),
})

export type ClickStackStackedLinePromqlChartConfig = z.infer<
  typeof ClickStackStackedLinePromqlChartConfigSchema
>

export const ClickStackStackedLineChartConfigSchema = z.xor([
  ClickStackStackedLineBuilderChartConfigSchema,
  ClickStackStackedLineRawSqlChartConfigSchema,
  ClickStackStackedLinePromqlChartConfigSchema,
])

export type ClickStackStackedLineChartConfig = z.infer<
  typeof ClickStackStackedLineChartConfigSchema
>

export const ClickStackAlertStackedLineBuilderChartConfigSchema = z.intersection(
  ClickStackStackedLineBuilderChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
)

export type ClickStackAlertStackedLineBuilderChartConfig = z.infer<
  typeof ClickStackAlertStackedLineBuilderChartConfigSchema
>

export const ClickStackAlertStackedLineRawSqlChartConfigSchema = z.intersection(
  ClickStackStackedLineRawSqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
)

export type ClickStackAlertStackedLineRawSqlChartConfig = z.infer<
  typeof ClickStackAlertStackedLineRawSqlChartConfigSchema
>

export const ClickStackAlertStackedLinePromqlChartConfigSchema = z.intersection(
  ClickStackStackedLinePromqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
)

export type ClickStackAlertStackedLinePromqlChartConfig = z.infer<
  typeof ClickStackAlertStackedLinePromqlChartConfigSchema
>

export const ClickStackAlertStackedLineChartConfigSchema = z.xor([
  ClickStackAlertStackedLineBuilderChartConfigSchema,
  ClickStackAlertStackedLineRawSqlChartConfigSchema,
  ClickStackAlertStackedLinePromqlChartConfigSchema,
])

export type ClickStackAlertStackedLineChartConfig = z.infer<
  typeof ClickStackAlertStackedLineChartConfigSchema
>

export const ClickStackNumericColorConditionSchema = z.object({
  operator: z
    .enum(['gt', 'gte', 'lt', 'lte'])
    .meta({ description: 'Numeric comparison operator.', examples: ['gt'] }),
  value: z
    .number()
    .meta({
      description:
        'Numeric bound the displayed value is compared against. Only finite numbers are accepted (Infinity and NaN are rejected).',
      examples: [100],
    }),
  color: z
    .enum([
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
    ])
    .meta({ description: 'Color applied when the rule matches.' }),
  label: z
    .string()
    .meta({ description: 'Optional label describing the rule.', examples: ['High'] })
    .exactOptional(),
})

export type ClickStackNumericColorCondition = z.infer<typeof ClickStackNumericColorConditionSchema>

export const ClickStackBetweenColorConditionSchema = z.object({
  operator: z
    .literal('between')
    .meta({ description: 'Range comparison operator.', examples: ['between'] }),
  value: z
    .array(z.number())
    .meta({
      description: 'Inclusive [min, max] range. Both bounds must be finite numbers.',
      examples: [[100, 500]],
    }),
  color: z
    .enum([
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
    ])
    .meta({ description: 'Color applied when the rule matches.' }),
  label: z
    .string()
    .meta({ description: 'Optional label describing the rule.', examples: ['Warning'] })
    .exactOptional(),
})

export type ClickStackBetweenColorCondition = z.infer<typeof ClickStackBetweenColorConditionSchema>

export const ClickStackEqualityColorConditionSchema = z.object({
  operator: z
    .enum(['eq', 'neq'])
    .meta({ description: 'Equality comparison operator.', examples: ['eq'] }),
  value: z
    .xor([z.number(), z.string()])
    .meta({
      description: 'A finite number, or a string up to 200 characters, to compare for equality.',
    }),
  color: z
    .enum([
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
    ])
    .meta({ description: 'Color applied when the rule matches.' }),
  label: z
    .string()
    .meta({ description: 'Optional label describing the rule.', examples: ['Healthy'] })
    .exactOptional(),
})

export type ClickStackEqualityColorCondition = z.infer<
  typeof ClickStackEqualityColorConditionSchema
>

export const ClickStackNumberTileColorConditionSchema = z.xor([
  ClickStackNumericColorConditionSchema,
  ClickStackBetweenColorConditionSchema,
  ClickStackEqualityColorConditionSchema,
])

export type ClickStackNumberTileColorCondition = z.infer<
  typeof ClickStackNumberTileColorConditionSchema
>

export const ClickStackBackgroundChartSchema = z.object({
  type: z.enum(['line', 'area']).meta({ description: 'Sparkline shape.', examples: ['line'] }),
  color: z
    .enum([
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
    ])
    .meta({
      description:
        "Optional palette-token override for the sparkline. When unset the sparkline inherits the tile's static color.",
    })
    .exactOptional(),
})

export type ClickStackBackgroundChart = z.infer<typeof ClickStackBackgroundChartSchema>

export const ClickStackNumberBuilderChartConfigSchema = z.object({
  displayType: z
    .literal('number')
    .meta({
      description: 'Display type discriminator. Must be "number" for single big-number charts.',
      examples: ['number'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  select: z
    .array(ClickStackSelectItemSchema)
    .meta({
      description:
        'Exactly one aggregated value to display as a single number — unless "formulas" is set, in which case the select items are the formula\'s operands and the (single) formula value is displayed instead.',
    }),
  formulas: z
    .array(ClickStackFormulaSchema)
    .meta({
      description:
        'A single derived value computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Number tiles display the formula value and always hide the operand series.',
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  color: z
    .enum([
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
    ])
    .meta({ description: 'Optional static color applied to the displayed number.' })
    .exactOptional(),
  colorRules: z
    .array(ClickStackNumberTileColorConditionSchema)
    .meta({
      description:
        'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
    })
    .exactOptional(),
  backgroundChart: ClickStackBackgroundChartSchema.exactOptional(),
})

export type ClickStackNumberBuilderChartConfig = z.infer<
  typeof ClickStackNumberBuilderChartConfigSchema
>

export const ClickStackNumberRawSqlChartConfigSchema = z.object({
  configType: z
    .literal('sql')
    .meta({
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
  connectionId: z
    .string()
    .meta({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  sqlTemplate: z
    .string()
    .meta({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      examples: ['65f5e4a3b9e77c001a567890'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  displayType: z
    .literal('number')
    .meta({ description: 'Display as a single big-number chart.', examples: ['number'] }),
  color: z
    .enum([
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
    ])
    .meta({ description: 'Optional static color applied to the displayed number.' })
    .exactOptional(),
  colorRules: z
    .array(ClickStackNumberTileColorConditionSchema)
    .meta({
      description:
        'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
    })
    .exactOptional(),
})

export type ClickStackNumberRawSqlChartConfig = z.infer<
  typeof ClickStackNumberRawSqlChartConfigSchema
>

export const ClickStackPromqlInstantExpressionSchema = z.object({
  expression: z
    .string()
    .meta({
      description:
        'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
      examples: ['sum by (job) (rate(http_requests_total[$__rate_interval]))'],
    }),
  alias: z
    .string()
    .meta({
      description: 'Prefixed to every series name this expression produces.',
      examples: ['Requests'],
    })
    .exactOptional(),
  queryType: z
    .enum(['range', 'instant'])
    .meta({
      description:
        'Whether to evaluate over the time range or at its end. Defaults to "range" when omitted.',
      examples: ['instant'],
    })
    .exactOptional(),
})

export type ClickStackPromqlInstantExpression = z.infer<
  typeof ClickStackPromqlInstantExpressionSchema
>

export const ClickStackPromqlReducibleExpressionSchema = z.object({
  expression: z
    .string()
    .meta({
      description:
        'PromQL expression. Supports dashboard variables and the $__interval, $__rate_interval, and $__range macros.',
      examples: ['sum by (job) (rate(http_requests_total[$__rate_interval]))'],
    }),
  alias: z
    .string()
    .meta({
      description: 'Prefixed to every series name this expression produces.',
      examples: ['Requests'],
    })
    .exactOptional(),
  queryType: z
    .enum(['range', 'instant'])
    .meta({
      description:
        'Whether to evaluate over the time range or at its end. Defaults to "range" when omitted.',
      examples: ['instant'],
    })
    .exactOptional(),
  reducer: z
    .enum(['lastNotNull', 'min', 'max', 'mean', 'sum', 'count'])
    .meta({
      description:
        'How each series\' samples are reduced to one value. Defaults to "lastNotNull" when omitted. It also applies to instant queries, where each series has a single sample, so e.g. "count" turns every value into 1.',
      examples: ['max'],
    })
    .exactOptional(),
})

export type ClickStackPromqlReducibleExpression = z.infer<
  typeof ClickStackPromqlReducibleExpressionSchema
>

export const ClickStackNumberPromqlChartConfigSchema = z.object({
  configType: z
    .literal('promql')
    .meta({
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
  granularity: z
    .string()
    .meta({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      examples: ['5 minute'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  displayType: z
    .literal('number')
    .meta({ description: 'Display as a single big-number chart.', examples: ['number'] }),
  expressions: z
    .array(ClickStackPromqlReducibleExpressionSchema)
    .meta({
      description:
        'PromQL expressions. Only the first is queried; the rest are kept but ignored. The tile displays the first value.',
    }),
  color: z
    .enum([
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
    ])
    .meta({ description: 'Optional static color applied to the displayed number.' })
    .exactOptional(),
  colorRules: z
    .array(ClickStackNumberTileColorConditionSchema)
    .meta({
      description:
        'Ordered conditional color rules evaluated against the displayed value (last match wins). Falls back to color, then the default text color when no rule matches.',
    })
    .exactOptional(),
  backgroundChart: ClickStackBackgroundChartSchema.exactOptional(),
})

export type ClickStackNumberPromqlChartConfig = z.infer<
  typeof ClickStackNumberPromqlChartConfigSchema
>

export const ClickStackNumberChartConfigSchema = z.xor([
  ClickStackNumberBuilderChartConfigSchema,
  ClickStackNumberRawSqlChartConfigSchema,
  ClickStackNumberPromqlChartConfigSchema,
])

export type ClickStackNumberChartConfig = z.infer<typeof ClickStackNumberChartConfigSchema>

export const ClickStackAlertNumberBuilderChartConfigSchema = z.intersection(
  ClickStackNumberBuilderChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
)

export type ClickStackAlertNumberBuilderChartConfig = z.infer<
  typeof ClickStackAlertNumberBuilderChartConfigSchema
>

export const ClickStackAlertNumberRawSqlChartConfigSchema = z.intersection(
  ClickStackNumberRawSqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
)

export type ClickStackAlertNumberRawSqlChartConfig = z.infer<
  typeof ClickStackAlertNumberRawSqlChartConfigSchema
>

export const ClickStackAlertNumberPromqlChartConfigSchema = z.intersection(
  ClickStackNumberPromqlChartConfigSchema,
  ClickStackAlertChartConfigOverlaySchema,
)

export type ClickStackAlertNumberPromqlChartConfig = z.infer<
  typeof ClickStackAlertNumberPromqlChartConfigSchema
>

export const ClickStackAlertNumberChartConfigSchema = z.xor([
  ClickStackAlertNumberBuilderChartConfigSchema,
  ClickStackAlertNumberRawSqlChartConfigSchema,
  ClickStackAlertNumberPromqlChartConfigSchema,
])

export type ClickStackAlertNumberChartConfig = z.infer<
  typeof ClickStackAlertNumberChartConfigSchema
>

export const ClickStackAlertChartConfigSchema = z.xor([
  ClickStackAlertLineChartConfigSchema,
  ClickStackAlertBarChartConfigSchema,
  ClickStackAlertStackedLineChartConfigSchema,
  ClickStackAlertNumberChartConfigSchema,
])

export type ClickStackAlertChartConfig = z.infer<typeof ClickStackAlertChartConfigSchema>

export const ClickStackAlertExecutionErrorSchema = z.object({
  timestamp: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the error occurred.', examples: ['2026-04-17T12:00:00.000Z'] }),
  type: z
    .enum(['QUERY_ERROR', 'QUERY_TIMEOUT', 'WEBHOOK_ERROR', 'INVALID_ALERT', 'UNKNOWN'])
    .meta({ description: 'Category of the error.', examples: ['QUERY_ERROR'] }),
  message: z
    .string()
    .meta({
      description: 'Human-readable error message.',
      examples: ['Query timed out after 30s'],
    }),
})

export type ClickStackAlertExecutionError = z.infer<typeof ClickStackAlertExecutionErrorSchema>

export const ClickStackAlertSilencedSchema = z.object({
  by: z
    .string()
    .nullable()
    .meta({
      description: 'User ID who silenced the alert.',
      examples: ['65f5e4a3b9e77c001a234567'],
    })
    .exactOptional(),
  at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Silence start timestamp.', examples: ['2026-03-19T08:00:00.000Z'] })
    .exactOptional(),
  until: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Silence end timestamp.', examples: ['2026-03-20T08:00:00.000Z'] })
    .exactOptional(),
})

export type ClickStackAlertSilenced = z.infer<typeof ClickStackAlertSilencedSchema>

export const ClickStackAlertChannelEmailSchema = z.object({
  type: z
    .enum(['webhook', 'email'])
    .meta({ description: 'Channel type. Must be "email" for email alerts.' }),
  emailRecipients: z.array(z.string()).meta({ description: 'Email recipients for email alerts.' }),
})

export type ClickStackAlertChannelEmail = z.infer<typeof ClickStackAlertChannelEmailSchema>

export const ClickStackAlertChannelWebhookSchema = z.object({
  type: z
    .enum(['webhook', 'email'])
    .meta({ description: 'Channel type. Must be "webhook" for webhook alerts.' }),
  webhookId: z
    .string()
    .meta({ description: 'Webhook destination ID.', examples: ['65f5e4a3b9e77c001a789012'] }),
  webhookService: z
    .string()
    .nullable()
    .meta({ description: 'Webhook service type (e.g., slack_api).', examples: ['slack_api'] })
    .exactOptional(),
  slackChannelId: z
    .string()
    .nullable()
    .meta({ description: 'Slack channel ID for Slack webhooks.', examples: ['C01ABCDEF23'] })
    .exactOptional(),
  severity: z
    .enum(['critical', 'error', 'warning', 'info'])
    .nullable()
    .meta({ description: 'Severity label used by PagerDuty API webhooks.' })
    .exactOptional(),
})

export type ClickStackAlertChannelWebhook = z.infer<typeof ClickStackAlertChannelWebhookSchema>

export const ClickStackAlertChannelSchema = z.xor([
  ClickStackAlertChannelEmailSchema,
  ClickStackAlertChannelWebhookSchema,
])

export type ClickStackAlertChannel = z.infer<typeof ClickStackAlertChannelSchema>

export const ClickStackAlertChannelsSchema = z
  .array(ClickStackAlertChannelSchema)
  .min(1)
  .max(10)
  .meta({
    description:
      'Notification channels to trigger when the alert fires or resolves. Between 1 and 10 channels; duplicates are rejected.',
  })

export type ClickStackAlertChannels = z.infer<typeof ClickStackAlertChannelsSchema>

export const ClickStackAlertResponseSchema = z.object({
  dashboardId: z
    .string()
    .nullable()
    .meta({
      description: 'Dashboard ID for tile-based alerts.',
      examples: ['65f5e4a3b9e77c001a567890'],
    })
    .exactOptional(),
  tileId: z
    .string()
    .nullable()
    .meta({
      description:
        'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
      examples: ['65f5e4a3b9e77c001a901234'],
    })
    .exactOptional(),
  savedSearchId: z
    .string()
    .nullable()
    .meta({
      description: 'Saved search ID for saved_search alerts.',
      examples: ['65f5e4a3b9e77c001a345678'],
    })
    .exactOptional(),
  groupBy: z
    .string()
    .nullable()
    .meta({ description: 'Group-by key for saved search alerts.', examples: ['ServiceName'] })
    .exactOptional(),
  chartConfig: ClickStackAlertChartConfigSchema.exactOptional(),
  threshold: z
    .number()
    .meta({
      description:
        'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
      examples: [100],
    })
    .exactOptional(),
  thresholdMax: z
    .number()
    .nullable()
    .meta({
      description:
        'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
      examples: [500],
    })
    .exactOptional(),
  interval: z
    .enum(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d'])
    .meta({
      description:
        'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
      examples: ['1h'],
    })
    .exactOptional(),
  scheduleOffsetMinutes: z
    .int()
    .nullable()
    .meta({
      description:
        'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
      examples: [2],
    })
    .exactOptional(),
  scheduleStartAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
      examples: ['2026-02-08T10:00:00.000Z'],
    })
    .exactOptional(),
  source: z
    .enum(['saved_search', 'tile', 'inline'])
    .meta({ description: 'Alert source type (tile-based or saved search).', examples: ['tile'] })
    .exactOptional(),
  thresholdType: z
    .enum([
      'above',
      'below',
      'above_exclusive',
      'below_or_equal',
      'equal',
      'not_equal',
      'between',
      'not_between',
    ])
    .meta({ description: 'Threshold comparison direction.', examples: ['above'] })
    .exactOptional(),
  channel: ClickStackAlertChannelSchema.exactOptional(),
  channels: ClickStackAlertChannelsSchema.exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({
      description:
        'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
      examples: ['Errors for {{group}} hit {{value}}'],
    })
    .exactOptional(),
  message: z
    .string()
    .nullable()
    .meta({ description: 'Alert message template.', examples: ['Test Alert Message'] })
    .exactOptional(),
  note: z
    .string()
    .nullable()
    .meta({
      description: 'Freeform note for the alert. Supports markdown formatting.',
      examples: [
        'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
      ],
    })
    .exactOptional(),
  numConsecutiveWindows: z
    .int()
    .nullable()
    .meta({
      description:
        'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
      examples: [3],
    })
    .exactOptional(),
  displayName: z
    .string()
    .meta({
      description:
        'The display name for the alert in the UI. Derived from the saved search name, dashboard tile name, or inline chartConfig name when not explicitly set.',
      examples: ['Checkout error spike'],
    }),
  tags: z
    .array(z.string())
    .meta({
      description:
        'The tags for the alert. Derived from the tags of the referenced saved search or dashboard when not explicitly set; inline alerts default to an empty list.',
      examples: [['checkout', 'p1']],
    }),
  id: z
    .string()
    .meta({ description: 'Unique alert identifier.', examples: ['65f5e4a3b9e77c001a123456'] })
    .exactOptional(),
  state: z
    .enum(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING'])
    .meta({ description: 'Current alert state.', examples: ['ALERT'] })
    .exactOptional(),
  teamId: z
    .string()
    .meta({ description: 'Team identifier.', examples: ['65f5e4a3b9e77c001a345678'] })
    .exactOptional(),
  silenced: z.xor([ClickStackAlertSilencedSchema, z.null()]).exactOptional(),
  executionErrors: z
    .array(ClickStackAlertExecutionErrorSchema)
    .meta({ description: 'Errors recorded during the most recent alert execution, if any.' })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Creation timestamp.', examples: ['2023-01-01T00:00:00.000Z'] })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Last update timestamp.', examples: ['2023-01-01T00:00:00.000Z'] })
    .exactOptional(),
})

export type ClickStackAlertResponse = z.infer<typeof ClickStackAlertResponseSchema>

export const ClickStackCreateAlertRequestSchema = z.object({
  dashboardId: z
    .string()
    .nullable()
    .meta({
      description: 'Dashboard ID for tile-based alerts.',
      examples: ['65f5e4a3b9e77c001a567890'],
    })
    .exactOptional(),
  tileId: z
    .string()
    .nullable()
    .meta({
      description:
        'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
      examples: ['65f5e4a3b9e77c001a901234'],
    })
    .exactOptional(),
  savedSearchId: z
    .string()
    .nullable()
    .meta({
      description: 'Saved search ID for saved_search alerts.',
      examples: ['65f5e4a3b9e77c001a345678'],
    })
    .exactOptional(),
  groupBy: z
    .string()
    .nullable()
    .meta({ description: 'Group-by key for saved search alerts.', examples: ['ServiceName'] })
    .exactOptional(),
  chartConfig: ClickStackAlertChartConfigSchema.exactOptional(),
  threshold: z
    .number()
    .meta({
      description:
        'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
      examples: [100],
    }),
  thresholdMax: z
    .number()
    .nullable()
    .meta({
      description:
        'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
      examples: [500],
    })
    .exactOptional(),
  interval: z
    .enum(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d'])
    .meta({
      description:
        'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
      examples: ['1h'],
    }),
  scheduleOffsetMinutes: z
    .int()
    .nullable()
    .meta({
      description:
        'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
      examples: [2],
    })
    .exactOptional(),
  scheduleStartAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
      examples: ['2026-02-08T10:00:00.000Z'],
    })
    .exactOptional(),
  source: z
    .enum(['saved_search', 'tile', 'inline'])
    .meta({ description: 'Alert source type (tile-based or saved search).', examples: ['tile'] })
    .exactOptional(),
  thresholdType: z
    .enum([
      'above',
      'below',
      'above_exclusive',
      'below_or_equal',
      'equal',
      'not_equal',
      'between',
      'not_between',
    ])
    .meta({ description: 'Threshold comparison direction.', examples: ['above'] }),
  channel: ClickStackAlertChannelSchema.exactOptional(),
  channels: ClickStackAlertChannelsSchema.exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({
      description:
        'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
      examples: ['Errors for {{group}} hit {{value}}'],
    })
    .exactOptional(),
  displayName: z
    .string()
    .nullable()
    .meta({
      description:
        'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
      examples: ['Checkout error spike'],
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({
      description:
        'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
      examples: [['checkout', 'p1']],
    })
    .exactOptional(),
  message: z
    .string()
    .nullable()
    .meta({ description: 'Alert message template.', examples: ['Test Alert Message'] })
    .exactOptional(),
  note: z
    .string()
    .nullable()
    .meta({
      description: 'Freeform note for the alert. Supports markdown formatting.',
      examples: [
        'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
      ],
    })
    .exactOptional(),
  numConsecutiveWindows: z
    .int()
    .nullable()
    .meta({
      description:
        'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
      examples: [3],
    })
    .exactOptional(),
})

export type ClickStackCreateAlertRequest = z.infer<typeof ClickStackCreateAlertRequestSchema>

export const ClickStackUpdateAlertRequestSchema = z.object({
  dashboardId: z
    .string()
    .nullable()
    .meta({
      description: 'Dashboard ID for tile-based alerts.',
      examples: ['65f5e4a3b9e77c001a567890'],
    })
    .exactOptional(),
  tileId: z
    .string()
    .nullable()
    .meta({
      description:
        'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
      examples: ['65f5e4a3b9e77c001a901234'],
    })
    .exactOptional(),
  savedSearchId: z
    .string()
    .nullable()
    .meta({
      description: 'Saved search ID for saved_search alerts.',
      examples: ['65f5e4a3b9e77c001a345678'],
    })
    .exactOptional(),
  groupBy: z
    .string()
    .nullable()
    .meta({ description: 'Group-by key for saved search alerts.', examples: ['ServiceName'] })
    .exactOptional(),
  chartConfig: ClickStackAlertChartConfigSchema.exactOptional(),
  threshold: z
    .number()
    .meta({
      description:
        'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
      examples: [100],
    }),
  thresholdMax: z
    .number()
    .nullable()
    .meta({
      description:
        'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
      examples: [500],
    })
    .exactOptional(),
  interval: z
    .enum(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d'])
    .meta({
      description:
        'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
      examples: ['1h'],
    }),
  scheduleOffsetMinutes: z
    .int()
    .nullable()
    .meta({
      description:
        'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
      examples: [2],
    })
    .exactOptional(),
  scheduleStartAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
      examples: ['2026-02-08T10:00:00.000Z'],
    })
    .exactOptional(),
  source: z
    .enum(['saved_search', 'tile', 'inline'])
    .meta({ description: 'Alert source type (tile-based or saved search).', examples: ['tile'] })
    .exactOptional(),
  thresholdType: z
    .enum([
      'above',
      'below',
      'above_exclusive',
      'below_or_equal',
      'equal',
      'not_equal',
      'between',
      'not_between',
    ])
    .meta({ description: 'Threshold comparison direction.', examples: ['above'] }),
  channel: ClickStackAlertChannelSchema.exactOptional(),
  channels: ClickStackAlertChannelsSchema.exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({
      description:
        'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
      examples: ['Errors for {{group}} hit {{value}}'],
    })
    .exactOptional(),
  displayName: z
    .string()
    .nullable()
    .meta({
      description:
        'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
      examples: ['Checkout error spike'],
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({
      description:
        'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
      examples: [['checkout', 'p1']],
    })
    .exactOptional(),
  message: z
    .string()
    .nullable()
    .meta({ description: 'Alert message template.', examples: ['Test Alert Message'] })
    .exactOptional(),
  note: z
    .string()
    .nullable()
    .meta({
      description: 'Freeform note for the alert. Supports markdown formatting.',
      examples: [
        'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
      ],
    })
    .exactOptional(),
  numConsecutiveWindows: z
    .int()
    .nullable()
    .meta({
      description:
        'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
      examples: [3],
    })
    .exactOptional(),
})

export type ClickStackUpdateAlertRequest = z.infer<typeof ClickStackUpdateAlertRequestSchema>

export const ClickStackSqlSavedFilterValueSchema = z.object({
  type: z
    .literal('sql')
    .meta({ description: 'Filter type.', examples: ['sql'] })
    .exactOptional(),
  condition: z
    .string()
    .meta({
      description:
        'SQL filter condition. For example use expressions in the form "column IN (\'value\')".',
      examples: ["ServiceName IN ('hdx-oss-dev-api')"],
    }),
})

export type ClickStackSqlSavedFilterValue = z.infer<typeof ClickStackSqlSavedFilterValueSchema>

export const ClickStackVariableSavedFilterValueSchema = z.object({
  type: z.literal('variable').meta({ description: 'Filter type.', examples: ['variable'] }),
  name: z
    .string()
    .meta({
      description:
        'The variableName of the dashboard variable this selection belongs to. Only allowed for variable-enabled filters.',
      examples: ['service'],
    }),
  values: z
    .array(z.string())
    .meta({
      description: 'Selected values. Ignored when "all" is true.',
      examples: [['hdx-oss-dev-api']],
    }),
  all: z
    .boolean()
    .meta({
      description:
        'Set to true to select every available value rather than a fixed list, which only SOURCE_FILTER filters offer (and only for columns their source declares with allowAll). Send an empty "values" alongside it. Allowed values: true.',
      examples: [true],
    })
    .exactOptional(),
})

export type ClickStackVariableSavedFilterValue = z.infer<
  typeof ClickStackVariableSavedFilterValueSchema
>

export const ClickStackAdhocFilterConditionSchema = z.object({
  key: z
    .string()
    .meta({
      description:
        'A SQL expression (column or map access) for sql filters, or a label name for promql filters.',
      examples: ['ServiceName'],
    }),
  operator: z
    .string()
    .meta({
      description:
        "Comparison operator. =~ and !~ match a regular expression. IN takes one value per condition. LIKE and NOT LIKE apply to sql filters only; a condition its filter's sourceType can't express is not applied. Allowed values: '=', '!=', '=~', '!~', 'LIKE', 'NOT LIKE', 'IN'.",
      examples: ['='],
    }),
  value: z
    .string()
    .meta({
      description: 'Value, pattern, or regular expression to compare against.',
      examples: ['api'],
    }),
})

export type ClickStackAdhocFilterCondition = z.infer<typeof ClickStackAdhocFilterConditionSchema>

export const ClickStackAdhocSavedFilterValueSchema = z.object({
  type: z.literal('adhoc').meta({ description: 'Filter type.', examples: ['adhoc'] }),
  name: z
    .string()
    .meta({
      description: 'The variableName of the ADHOC filter these conditions belong to.',
      examples: ['conditions'],
    }),
  conditions: z
    .array(ClickStackAdhocFilterConditionSchema)
    .meta({ description: "The filter's conditions." }),
})

export type ClickStackAdhocSavedFilterValue = z.infer<typeof ClickStackAdhocSavedFilterValueSchema>

export const ClickStackSavedFilterValueSchema = z.xor([
  ClickStackSqlSavedFilterValueSchema,
  ClickStackVariableSavedFilterValueSchema,
  ClickStackAdhocSavedFilterValueSchema,
])

export type ClickStackSavedFilterValue = z.infer<typeof ClickStackSavedFilterValueSchema>

export const ClickStackTimeChartSeriesSchema = z.object({
  type: z
    .literal('time')
    .meta({
      description: 'Series type discriminator. Must be "time" for time-series charts.',
      examples: ['time'],
    }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the data source to query',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  aggFn: z
    .enum([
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
    ])
    .meta({
      description: 'Aggregation function to apply to the field or metric value',
      examples: ['count'],
    }),
  level: z
    .number()
    .meta({
      description: 'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
      examples: [0.95],
    })
    .exactOptional(),
  field: z
    .string()
    .meta({
      description:
        'Column or expression to aggregate (required for most aggregation functions except count)',
      examples: ['duration'],
    })
    .exactOptional(),
  alias: z
    .string()
    .meta({
      description: 'Display name for the series in the chart',
      examples: ['Request Duration'],
    })
    .exactOptional(),
  where: z
    .string()
    .meta({
      description: 'Filter query for the data (syntax depends on whereLanguage)',
      examples: ['service:api'],
    }),
  whereLanguage: z
    .enum(['sql', 'lucene'])
    .meta({ description: 'Query language for the where clause', examples: ['lucene'] }),
  groupBy: z
    .array(z.string())
    .meta({
      description: 'Fields to group results by (creates separate series for each group)',
      examples: [['host']],
    }),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  metricDataType: z
    .enum(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram'])
    .meta({ description: 'Metric data type, only for metrics data sources.', examples: ['sum'] })
    .exactOptional(),
  metricName: z
    .string()
    .meta({
      description: 'Metric name for metrics data sources',
      examples: ['http.server.duration'],
    })
    .exactOptional(),
  displayType: z
    .enum(['stacked_bar', 'stacked_line', 'line'])
    .meta({ description: 'Visual representation type for the time series', examples: ['line'] })
    .exactOptional(),
})

export type ClickStackTimeChartSeries = z.infer<typeof ClickStackTimeChartSeriesSchema>

export const ClickStackTableChartSeriesSchema = z.object({
  type: z
    .literal('table')
    .meta({
      description: 'Series type discriminator. Must be "table" for table charts.',
      examples: ['table'],
    }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the data source to query',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  aggFn: z
    .enum([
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
    ])
    .meta({
      description: 'Aggregation function to apply to the field or metric value',
      examples: ['count'],
    }),
  level: z
    .number()
    .meta({
      description: 'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
      examples: [0.95],
    })
    .exactOptional(),
  field: z
    .string()
    .meta({
      description:
        'Column or expression to aggregate (required for most aggregation functions except count)',
      examples: ['duration'],
    })
    .exactOptional(),
  alias: z
    .string()
    .meta({ description: 'Display name for the series', examples: ['Total Count'] })
    .exactOptional(),
  where: z
    .string()
    .meta({
      description: 'Filter query for the data (syntax depends on whereLanguage)',
      examples: ['level:error'],
    }),
  whereLanguage: z
    .enum(['sql', 'lucene'])
    .meta({ description: 'Query language for the where clause', examples: ['lucene'] }),
  groupBy: z
    .array(z.string())
    .meta({
      description: 'Fields to group results by (creates separate rows for each group)',
      examples: [['errorType']],
    }),
  sortOrder: z
    .enum(['desc', 'asc'])
    .meta({ description: 'Sort order for table rows', examples: ['desc'] })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  metricDataType: z
    .enum(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram'])
    .meta({ description: 'Metric data type, only for metrics data sources.', examples: ['sum'] })
    .exactOptional(),
  metricName: z
    .string()
    .meta({
      description: 'Metric name for metrics data sources',
      examples: ['http.server.duration'],
    })
    .exactOptional(),
})

export type ClickStackTableChartSeries = z.infer<typeof ClickStackTableChartSeriesSchema>

export const ClickStackNumberChartSeriesSchema = z.object({
  type: z
    .literal('number')
    .meta({
      description: 'Series type discriminator. Must be "number" for single-value number charts.',
      examples: ['number'],
    }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the data source to query',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  aggFn: z
    .enum([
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
    ])
    .meta({
      description: 'Aggregation function to apply to the field or metric value',
      examples: ['count'],
    }),
  level: z
    .number()
    .meta({
      description: 'Percentile level for quantile aggregations (e.g., 0.95 for p95)',
      examples: [0.95],
    })
    .exactOptional(),
  field: z
    .string()
    .meta({
      description:
        'Column or expression to aggregate (required for most aggregation functions except count)',
      examples: ['duration'],
    })
    .exactOptional(),
  alias: z
    .string()
    .meta({ description: 'Display name for the series in the chart', examples: ['Total Requests'] })
    .exactOptional(),
  where: z
    .string()
    .meta({
      description: 'Filter query for the data (syntax depends on whereLanguage)',
      examples: ['service:api'],
    }),
  whereLanguage: z
    .enum(['sql', 'lucene'])
    .meta({ description: 'Query language for the where clause', examples: ['lucene'] }),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  metricDataType: z
    .enum(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram'])
    .meta({ description: 'Metric data type, only for metrics data sources.', examples: ['sum'] })
    .exactOptional(),
  metricName: z
    .string()
    .meta({
      description: 'Metric name for metrics data sources.',
      examples: ['http.server.duration'],
    })
    .exactOptional(),
})

export type ClickStackNumberChartSeries = z.infer<typeof ClickStackNumberChartSeriesSchema>

export const ClickStackSearchChartSeriesSchema = z.object({
  type: z
    .literal('search')
    .meta({
      description: 'Series type discriminator. Must be "search" for search/log viewer charts.',
      examples: ['search'],
    }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the data source to query',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  fields: z
    .array(z.string())
    .meta({
      description: 'List of field names to display in the search results table',
      examples: [['timestamp', 'level', 'message']],
    }),
  where: z
    .string()
    .meta({
      description: 'Filter query for the data (syntax depends on whereLanguage)',
      examples: ['level:error'],
    }),
  whereLanguage: z
    .enum(['sql', 'lucene'])
    .meta({ description: 'Query language for the where clause', examples: ['lucene'] }),
})

export type ClickStackSearchChartSeries = z.infer<typeof ClickStackSearchChartSeriesSchema>

export const ClickStackMarkdownChartSeriesSchema = z.object({
  type: z
    .literal('markdown')
    .meta({
      description: 'Series type discriminator. Must be "markdown" for markdown text widgets.',
      examples: ['markdown'],
    }),
  content: z
    .string()
    .meta({
      description: 'Markdown content to render inside the widget.',
      examples: ['# Dashboard Title\n\nThis is a markdown widget.'],
    }),
})

export type ClickStackMarkdownChartSeries = z.infer<typeof ClickStackMarkdownChartSeriesSchema>

export const ClickStackDashboardChartSeriesSchema = z.xor([
  ClickStackTimeChartSeriesSchema,
  ClickStackTableChartSeriesSchema,
  ClickStackNumberChartSeriesSchema,
  ClickStackSearchChartSeriesSchema,
  ClickStackMarkdownChartSeriesSchema,
])

export type ClickStackDashboardChartSeries = z.infer<typeof ClickStackDashboardChartSeriesSchema>

export const ClickStackOnClickTargetIdVariantSchema = z.object({
  mode: z
    .literal('id')
    .meta({ description: 'Target is a single dashboard or log/trace source', examples: ['id'] }),
  id: z
    .string()
    .meta({
      description: 'ID of the target source (for search) or dashboard (for dashboard).',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
})

export type ClickStackOnClickTargetIdVariant = z.infer<
  typeof ClickStackOnClickTargetIdVariantSchema
>

export const ClickStackOnClickTargetTemplateVariantSchema = z.object({
  mode: z
    .literal('template')
    .meta({
      description: 'Target is matched by name against the template.',
      examples: ['template'],
    }),
  template: z
    .string()
    .meta({
      description:
        'Name template rendered against the clicked row; supports `{{column}}` variables.',
      examples: ['{{ServiceName}}'],
    }),
})

export type ClickStackOnClickTargetTemplateVariant = z.infer<
  typeof ClickStackOnClickTargetTemplateVariantSchema
>

export const ClickStackOnClickTargetSchema = z.xor([
  ClickStackOnClickTargetIdVariantSchema,
  ClickStackOnClickTargetTemplateVariantSchema,
])

export type ClickStackOnClickTarget = z.infer<typeof ClickStackOnClickTargetSchema>

export const ClickStackOnClickFilterTemplateSchema = z.object({
  kind: z
    .literal('expressionTemplate')
    .meta({
      description: 'Filter template kind. Currently only "expressionTemplate" is supported.',
      examples: ['expressionTemplate'],
    }),
  expression: z
    .string()
    .meta({
      description: 'The column/expression to filter the destination by (e.g. "ServiceName").',
      examples: ['ServiceName'],
    }),
  template: z
    .string()
    .meta({
      description:
        'Value template rendered against the clicked row; supports row column variables in `{{column}}` form (e.g. `{{ServiceName}}`).',
      examples: ['{{ServiceName}}'],
    }),
})

export type ClickStackOnClickFilterTemplate = z.infer<typeof ClickStackOnClickFilterTemplateSchema>

export const ClickStackOnClickSearchSchema = z.object({
  type: z
    .literal('search')
    .meta({
      description: 'OnClick variant discriminator. Must be "search" for search link-outs.',
      examples: ['search'],
    }),
  target: ClickStackOnClickTargetSchema,
  whereTemplate: z
    .string()
    .meta({
      description: 'Optional WHERE clause template applied to the destination search.',
      examples: ["ServiceName = '{{ServiceName}}'"],
    })
    .exactOptional(),
  whereLanguage: z
    .enum(['sql', 'lucene'])
    .meta({ description: 'Language of the rendered whereTemplate.' })
    .exactOptional(),
  filters: z
    .array(ClickStackOnClickFilterTemplateSchema)
    .meta({ description: 'Optional dashboard filter templates rendered against the clicked row.' })
    .exactOptional(),
})

export type ClickStackOnClickSearch = z.infer<typeof ClickStackOnClickSearchSchema>

export const ClickStackOnClickDashboardSchema = z.object({
  type: z
    .literal('dashboard')
    .meta({
      description: 'OnClick variant discriminator. Must be "dashboard" for dashboard link-outs.',
      examples: ['dashboard'],
    }),
  target: ClickStackOnClickTargetSchema,
  whereTemplate: z
    .string()
    .meta({
      description: 'Optional WHERE clause template applied to the destination dashboard.',
      examples: ["ServiceName = '{{ServiceName}}'"],
    })
    .exactOptional(),
  whereLanguage: z
    .enum(['sql', 'lucene'])
    .meta({ description: 'Language of the rendered whereTemplate.' })
    .exactOptional(),
  filters: z
    .array(ClickStackOnClickFilterTemplateSchema)
    .meta({ description: 'Optional dashboard filter templates rendered against the clicked row.' })
    .exactOptional(),
})

export type ClickStackOnClickDashboard = z.infer<typeof ClickStackOnClickDashboardSchema>

export const ClickStackOnClickExternalSchema = z.object({
  type: z
    .literal('external')
    .meta({
      description: 'OnClick variant discriminator. Must be "external" for external link-outs.',
      examples: ['external'],
    }),
  urlTemplate: z
    .string()
    .meta({
      description:
        'Handlebars template rendered against the clicked row; supports `{{column}}` variables. The rendered value must be an absolute http(s) URL.',
      examples: ['https://example.com/d/abc?var-service={{ServiceName}}'],
    }),
})

export type ClickStackOnClickExternal = z.infer<typeof ClickStackOnClickExternalSchema>

export const ClickStackOnClickSchema = z.xor([
  ClickStackOnClickSearchSchema,
  ClickStackOnClickDashboardSchema,
  ClickStackOnClickExternalSchema,
])

export type ClickStackOnClick = z.infer<typeof ClickStackOnClickSchema>

export const ClickStackTableBuilderChartConfigSchema = z.object({
  displayType: z
    .literal('table')
    .meta({
      description: 'Display type discriminator. Must be "table" for table charts.',
      examples: ['table'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  select: z
    .array(ClickStackSelectItemSchema)
    .meta({
      description:
        'One or more aggregated values to display as table columns. When asRatio is true, exactly two select items are required.',
    }),
  groupBy: z
    .string()
    .meta({
      description: 'Field expression to group results by (one row per group value).',
      examples: ['service'],
    })
    .exactOptional(),
  having: z
    .string()
    .meta({ description: 'Post-aggregation SQL HAVING condition.', examples: ['count > 100'] })
    .exactOptional(),
  orderBy: z
    .string()
    .meta({
      description: 'SQL ORDER BY expression for sorting table rows.',
      examples: ['count DESC'],
    })
    .exactOptional(),
  asRatio: z
    .boolean()
    .meta({
      description: 'Display select[0] / select[1] as a ratio. Requires exactly two select items.',
      examples: [false],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  groupByColumnsOnLeft: z
    .boolean()
    .meta({
      description:
        'When true, render Group By columns to the left of series columns in the table. Defaults to false (Group By columns on the right).',
      examples: [false],
    })
    .exactOptional(),
  onClick: ClickStackOnClickSchema.exactOptional(),
  formulas: z
    .array(ClickStackFormulaSchema)
    .meta({
      description:
        'Derived columns computed from the select items via letter-ref arithmetic ("A" = select[0], "B" = select[1], ...). Metric, log, and trace sources only. Cannot be combined with asRatio.',
    })
    .exactOptional(),
  showOperandSeries: z
    .boolean()
    .meta({
      description:
        'Only meaningful with formulas. When false, only the formula columns are returned; the raw operand columns are hidden.',
    })
    .exactOptional(),
})

export type ClickStackTableBuilderChartConfig = z.infer<
  typeof ClickStackTableBuilderChartConfigSchema
>

export const ClickStackPieBuilderChartConfigSchema = z.object({
  displayType: z
    .literal('pie')
    .meta({
      description: 'Display type discriminator. Must be "pie" for pie charts.',
      examples: ['pie'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  select: z
    .array(ClickStackSelectItemSchema)
    .meta({ description: 'Exactly one aggregated value used to size each pie slice.' }),
  groupBy: z
    .string()
    .meta({
      description: 'Field expression to group results by (one slice per group value).',
      examples: ['service'],
    })
    .exactOptional(),
  orderBy: z
    .string()
    .meta({
      description:
        'Optional custom SQL ORDER BY expression (raw SQL). Overrides the default value-descending ordering and, when combined with "limit", controls which slices are kept.',
      examples: ['"Count" DESC'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  limit: z
    .int()
    .meta({
      description:
        'Maximum number of slices (SQL LIMIT). Without a custom "orderBy" the query keeps the groups with the largest aggregated values; with an "orderBy" it keeps the first slices in that order. Omit or set 0 to fetch all groups.',
      examples: [10],
    })
    .exactOptional(),
})

export type ClickStackPieBuilderChartConfig = z.infer<typeof ClickStackPieBuilderChartConfigSchema>

export const ClickStackCategoricalBarBuilderChartConfigSchema = z.object({
  displayType: z
    .literal('bar')
    .meta({
      description: 'Display type discriminator. Must be "bar" for categorical bar charts.',
      examples: ['bar'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  select: z
    .array(ClickStackSelectItemSchema)
    .meta({ description: 'Exactly one aggregated value used to size each bar.' }),
  groupBy: z
    .string()
    .meta({
      description: 'Field expression to group results by (one bar per group value).',
      examples: ['service'],
    })
    .exactOptional(),
  orderBy: z
    .string()
    .meta({
      description:
        'Optional custom SQL ORDER BY expression (raw SQL). Overrides the default value-descending ordering and, when combined with "limit", controls which bars are kept.',
      examples: ['"Count" DESC'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  limit: z
    .int()
    .meta({
      description:
        'Maximum number of bars (SQL LIMIT). Without a custom "orderBy" the query keeps the groups with the largest aggregated values; with an "orderBy" it keeps the first bars in that order. Omit or set 0 to fetch all groups.',
      examples: [10],
    })
    .exactOptional(),
})

export type ClickStackCategoricalBarBuilderChartConfig = z.infer<
  typeof ClickStackCategoricalBarBuilderChartConfigSchema
>

export const ClickStackHeatmapSelectItemSchema = z.object({
  valueExpression: z
    .string()
    .meta({
      description: 'SQL expression for the value being bucketed on the y-axis. Must be non-empty.',
      examples: ['Duration'],
    }),
  countExpression: z
    .string()
    .meta({
      description:
        'SQL expression for the count contributing to each bucket. Defaults to "count()" in the editor when omitted.',
      examples: ['count()'],
    })
    .exactOptional(),
  heatmapScaleType: z
    .enum(['log', 'linear'])
    .meta({ description: 'Scale type used to bucket values on the y-axis.', examples: ['log'] })
    .exactOptional(),
})

export type ClickStackHeatmapSelectItem = z.infer<typeof ClickStackHeatmapSelectItemSchema>

export const ClickStackHeatmapDistributionChartConfigSchema = z.object({
  displayType: z
    .literal('heatmap')
    .meta({
      description: 'Display type discriminator. Must be "heatmap" for heatmap tiles.',
      examples: ['heatmap'],
    }),
  heatmapMode: z
    .literal('distribution')
    .meta({
      description: 'Heatmap mode. "distribution" is the default when omitted.',
      examples: ['distribution'],
    })
    .exactOptional(),
  sourceId: z
    .string()
    .meta({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  select: z
    .array(ClickStackHeatmapSelectItemSchema)
    .meta({ description: 'Exactly one heatmap select item.' }),
  where: z
    .string()
    .meta({
      description: 'Row-level filter (syntax depends on whereLanguage).',
      examples: ["ServiceName = 'api'"],
    })
    .exactOptional(),
  whereLanguage: z
    .enum(['sql', 'lucene'])
    .meta({ description: 'Query language for the where clause.' })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
})

export type ClickStackHeatmapDistributionChartConfig = z.infer<
  typeof ClickStackHeatmapDistributionChartConfigSchema
>

export const ClickStackHeatmapSeriesChartConfigSchema = z.object({
  displayType: z
    .literal('heatmap')
    .meta({
      description: 'Display type discriminator. Must be "heatmap" for heatmap tiles.',
      examples: ['heatmap'],
    }),
  heatmapMode: z
    .literal('series')
    .meta({
      description: 'Heatmap mode. Must be "series" for series heatmaps.',
      examples: ['series'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  select: z
    .array(ClickStackSelectItemSchema)
    .meta({ description: 'Exactly one aggregated value used to color each cell.' }),
  groupBy: z
    .string()
    .meta({
      description: 'Field expression to group results by (one row per group value).',
      examples: ['ServiceName'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
})

export type ClickStackHeatmapSeriesChartConfig = z.infer<
  typeof ClickStackHeatmapSeriesChartConfigSchema
>

export const ClickStackHeatmapPromqlChartConfigSchema = z.object({
  configType: z
    .literal('promql')
    .meta({
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
  granularity: z
    .string()
    .meta({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      examples: ['5 minute'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  displayType: z
    .literal('heatmap')
    .meta({ description: 'Display as a heatmap.', examples: ['heatmap'] }),
  expressions: z
    .array(ClickStackPromqlRangeExpressionSchema)
    .meta({
      description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
    }),
  heatmapMode: z
    .enum(['distribution', 'series', 'histogram'])
    .meta({
      description:
        '"distribution" buckets the values of all series over time, "series" draws one row per series, and "histogram" draws one row per Prometheus histogram bucket (series need an "le" label). Defaults to "distribution" when omitted.',
      examples: ['histogram'],
    })
    .exactOptional(),
  heatmapScaleType: z
    .enum(['log', 'linear'])
    .meta({ description: 'Y-axis scale of a distribution heatmap.', examples: ['log'] })
    .exactOptional(),
  legendTemplate: z
    .string()
    .meta({
      description:
        "Template for row names of a series heatmap, using the series' Prometheus labels in double braces.",
      examples: ['{{job}}'],
    })
    .exactOptional(),
})

export type ClickStackHeatmapPromqlChartConfig = z.infer<
  typeof ClickStackHeatmapPromqlChartConfigSchema
>

export const ClickStackHeatmapChartConfigSchema = z.xor([
  ClickStackHeatmapDistributionChartConfigSchema,
  ClickStackHeatmapSeriesChartConfigSchema,
  ClickStackHeatmapPromqlChartConfigSchema,
])

export type ClickStackHeatmapChartConfig = z.infer<typeof ClickStackHeatmapChartConfigSchema>

export const ClickStackSearchChartConfigSchema = z.object({
  displayType: z
    .literal('search')
    .meta({
      description: 'Display type discriminator. Must be "search" for search/log viewer tiles.',
      examples: ['search'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'ID of the data source to query, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  select: z
    .string()
    .meta({
      description: 'Comma-separated list of expressions to display.',
      examples: ['timestamp, level, message'],
    }),
  where: z
    .string()
    .meta({
      description: 'Filter condition for the search (syntax depends on whereLanguage).',
      examples: ['level:error'],
    })
    .exactOptional(),
  whereLanguage: z
    .enum(['sql', 'lucene'])
    .meta({ description: 'Query language for the where clause.' }),
})

export type ClickStackSearchChartConfig = z.infer<typeof ClickStackSearchChartConfigSchema>

export const ClickStackEventPatternsChartConfigSchema = z.object({
  displayType: z
    .literal('event_patterns')
    .meta({
      description: 'Display type discriminator. Must be "event_patterns" for pattern mining tiles.',
      examples: ['event_patterns'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'ID of the data source to mine patterns from, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  select: z
    .string()
    .meta({
      description:
        'Column or expression to mine patterns from. Leave empty to use the source default (Body for logs, SpanName for traces).',
      examples: ['Body'],
    })
    .exactOptional(),
  where: z
    .string()
    .meta({
      description:
        'Filter condition for the pattern mining query (syntax depends on whereLanguage).',
      examples: ['level:error'],
    })
    .exactOptional(),
  whereLanguage: z
    .enum(['sql', 'lucene'])
    .meta({ description: 'Query language for the where clause.' })
    .exactOptional(),
})

export type ClickStackEventPatternsChartConfig = z.infer<
  typeof ClickStackEventPatternsChartConfigSchema
>

export const ClickStackMarkdownChartConfigSchema = z.object({
  displayType: z
    .literal('markdown')
    .meta({
      description: 'Display type discriminator. Must be "markdown" for markdown text tiles.',
      examples: ['markdown'],
    }),
  markdown: z
    .string()
    .meta({
      description: 'Markdown content to render inside the tile.',
      examples: ['# Dashboard Title\n\nThis is a markdown widget.'],
    })
    .exactOptional(),
})

export type ClickStackMarkdownChartConfig = z.infer<typeof ClickStackMarkdownChartConfigSchema>

export const ClickStackTableRawSqlChartConfigSchema = z.object({
  configType: z
    .literal('sql')
    .meta({
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
  connectionId: z
    .string()
    .meta({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  sqlTemplate: z
    .string()
    .meta({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      examples: ['65f5e4a3b9e77c001a567890'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  displayType: z
    .literal('table')
    .meta({ description: 'Display as a table chart.', examples: ['table'] }),
  onClick: ClickStackOnClickSchema.exactOptional(),
})

export type ClickStackTableRawSqlChartConfig = z.infer<
  typeof ClickStackTableRawSqlChartConfigSchema
>

export const ClickStackPieRawSqlChartConfigSchema = z.object({
  configType: z
    .literal('sql')
    .meta({
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
  connectionId: z
    .string()
    .meta({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  sqlTemplate: z
    .string()
    .meta({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      examples: ['65f5e4a3b9e77c001a567890'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  displayType: z.literal('pie').meta({ description: 'Display as a pie chart.', examples: ['pie'] }),
})

export type ClickStackPieRawSqlChartConfig = z.infer<typeof ClickStackPieRawSqlChartConfigSchema>

export const ClickStackCategoricalBarRawSqlChartConfigSchema = z.object({
  configType: z
    .literal('sql')
    .meta({
      description: 'Must be "sql" to use the Raw SQL chart config variant.',
      examples: ['sql'],
    }),
  connectionId: z
    .string()
    .meta({
      description:
        'ID of the ClickHouse connection to execute the query against, or `$connectionVariable` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  sqlTemplate: z
    .string()
    .meta({
      description: 'SQL query template to execute. Supports HyperDX template variables.',
      examples: ['SELECT count() FROM otel_logs WHERE timestamp > now() - INTERVAL 1 HOUR'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'Optional ID of the data source associated with this Raw SQL chart, or `$sourceVariable` of a DATA_SOURCE filter on the dashboard. Used for applying dashboard filters.',
      examples: ['65f5e4a3b9e77c001a567890'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  displayType: z
    .literal('bar')
    .meta({ description: 'Display as a categorical bar chart.', examples: ['bar'] }),
})

export type ClickStackCategoricalBarRawSqlChartConfig = z.infer<
  typeof ClickStackCategoricalBarRawSqlChartConfigSchema
>

export const ClickStackTablePromqlChartConfigSchema = z.object({
  configType: z
    .literal('promql')
    .meta({
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
  granularity: z
    .string()
    .meta({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      examples: ['5 minute'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  displayType: z
    .literal('table')
    .meta({ description: 'Display as a table chart.', examples: ['table'] }),
  expressions: z
    .array(ClickStackPromqlInstantExpressionSchema)
    .meta({
      description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
    }),
})

export type ClickStackTablePromqlChartConfig = z.infer<
  typeof ClickStackTablePromqlChartConfigSchema
>

export const ClickStackPiePromqlChartConfigSchema = z.object({
  configType: z
    .literal('promql')
    .meta({
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
  granularity: z
    .string()
    .meta({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      examples: ['5 minute'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  displayType: z.literal('pie').meta({ description: 'Display as a pie chart.', examples: ['pie'] }),
  expressions: z
    .array(ClickStackPromqlReducibleExpressionSchema)
    .meta({
      description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
    }),
  legendTemplate: z
    .string()
    .meta({
      description:
        "Template for slice names, using the series' Prometheus labels in double braces.",
      examples: ['{{job}}'],
    })
    .exactOptional(),
  limit: z
    .int()
    .meta({
      description:
        'Maximum number of slices (top-N by value), at most 500. Omit or set 0 to show up to 500.',
      examples: [10],
    })
    .exactOptional(),
})

export type ClickStackPiePromqlChartConfig = z.infer<typeof ClickStackPiePromqlChartConfigSchema>

export const ClickStackCategoricalBarPromqlChartConfigSchema = z.object({
  configType: z
    .literal('promql')
    .meta({
      description: 'Must be "promql" to use the PromQL chart config variant.',
      examples: ['promql'],
    }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the PromQL source to query. Must be a source of kind "promql".',
      examples: ['65f5e4a3b9e77c001a333333'],
    }),
  granularity: z
    .string()
    .meta({
      description:
        'Resolution of range queries, used as the Prometheus step and the $__interval macro. Defaults to "auto", which picks one from the time range.',
      examples: ['5 minute'],
    })
    .exactOptional(),
  numberFormat: ClickStackNumberFormatSchema.exactOptional(),
  displayType: z
    .literal('bar')
    .meta({ description: 'Display as a categorical bar chart.', examples: ['bar'] }),
  expressions: z
    .array(ClickStackPromqlReducibleExpressionSchema)
    .meta({
      description: 'PromQL expressions. Only the first is queried; the rest are kept but ignored.',
    }),
  legendTemplate: z
    .string()
    .meta({
      description: "Template for bar names, using the series' Prometheus labels in double braces.",
      examples: ['{{job}}'],
    })
    .exactOptional(),
  limit: z
    .int()
    .meta({
      description:
        'Maximum number of bars (top-N by value), at most 500. Omit or set 0 to show up to 500.',
      examples: [10],
    })
    .exactOptional(),
})

export type ClickStackCategoricalBarPromqlChartConfig = z.infer<
  typeof ClickStackCategoricalBarPromqlChartConfigSchema
>

export const ClickStackTableChartConfigSchema = z.xor([
  ClickStackTableBuilderChartConfigSchema,
  ClickStackTableRawSqlChartConfigSchema,
  ClickStackTablePromqlChartConfigSchema,
])

export type ClickStackTableChartConfig = z.infer<typeof ClickStackTableChartConfigSchema>

export const ClickStackPieChartConfigSchema = z.xor([
  ClickStackPieBuilderChartConfigSchema,
  ClickStackPieRawSqlChartConfigSchema,
  ClickStackPiePromqlChartConfigSchema,
])

export type ClickStackPieChartConfig = z.infer<typeof ClickStackPieChartConfigSchema>

export const ClickStackCategoricalBarChartConfigSchema = z.xor([
  ClickStackCategoricalBarBuilderChartConfigSchema,
  ClickStackCategoricalBarRawSqlChartConfigSchema,
  ClickStackCategoricalBarPromqlChartConfigSchema,
])

export type ClickStackCategoricalBarChartConfig = z.infer<
  typeof ClickStackCategoricalBarChartConfigSchema
>

export const ClickStackTileConfigSchema = z.xor([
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

export type ClickStackTileConfig = z.infer<typeof ClickStackTileConfigSchema>

export const ClickStackDashboardContainerTabSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'Unique identifier for the tab within its container.',
      examples: ['errors'],
    }),
  title: z.string().meta({ description: 'Display title for the tab.', examples: ['Errors'] }),
})

export type ClickStackDashboardContainerTab = z.infer<typeof ClickStackDashboardContainerTabSchema>

export const ClickStackDashboardContainerSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'Unique identifier for the container within the dashboard.',
      examples: ['service-health'],
    }),
  title: z
    .string()
    .meta({ description: 'Display title for the container.', examples: ['Service Health'] }),
  collapsed: z
    .boolean()
    .meta({
      description: 'Persisted default collapse state. Per-viewer state lives in the URL.',
      examples: [false],
    }),
  collapsible: z
    .boolean()
    .meta({ description: 'Whether the user can collapse the group.', examples: [true] })
    .exactOptional(),
  bordered: z
    .boolean()
    .meta({ description: 'Whether to show a visual border around the group.', examples: [true] })
    .exactOptional(),
  tabs: z
    .array(ClickStackDashboardContainerTabSchema)
    .meta({
      description:
        'Optional tabs. 2+ entries renders a tab bar; 0-1 entries renders a plain group header. Tiles join a tab via tabId.',
    })
    .exactOptional(),
})

export type ClickStackDashboardContainer = z.infer<typeof ClickStackDashboardContainerSchema>

export const ClickStackTileOutputSchema = z.object({
  name: z.string().meta({ description: 'Display name for the tile', examples: ['Error Rate'] }),
  x: z.int().meta({ description: 'Horizontal position in the grid (0-based)', examples: [0] }),
  y: z.int().meta({ description: 'Vertical position in the grid (0-based)', examples: [0] }),
  w: z.int().meta({ description: 'Width in grid units', examples: [6] }),
  h: z.int().meta({ description: 'Height in grid units', examples: [3] }),
  config: ClickStackTileConfigSchema.exactOptional(),
  containerId: z
    .string()
    .meta({
      description:
        'References a DashboardContainer by id. Tiles without containerId render in the default ungrouped area.',
      examples: ['service-health'],
    })
    .exactOptional(),
  tabId: z
    .string()
    .meta({
      description:
        "References a tab inside the tile's container by id. Requires containerId to be set, and the container to declare a matching tab.",
      examples: ['errors'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Short explanation of the tile, shown as a tooltip next to its name.',
      examples: ['Share of API requests that returned a 5xx response.'],
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Unique tile ID assigned by the server.',
      examples: ['65f5e4a3b9e77c001a901234'],
    }),
})

export type ClickStackTileOutput = z.infer<typeof ClickStackTileOutputSchema>

export const ClickStackTileInputSchema = z.object({
  name: z.string().meta({ description: 'Display name for the tile', examples: ['Error Rate'] }),
  x: z.int().meta({ description: 'Horizontal position in the grid (0-based)', examples: [0] }),
  y: z.int().meta({ description: 'Vertical position in the grid (0-based)', examples: [0] }),
  w: z.int().meta({ description: 'Width in grid units', examples: [6] }),
  h: z.int().meta({ description: 'Height in grid units', examples: [3] }),
  config: ClickStackTileConfigSchema.exactOptional(),
  containerId: z
    .string()
    .meta({
      description:
        'References a DashboardContainer by id. Tiles without containerId render in the default ungrouped area.',
      examples: ['service-health'],
    })
    .exactOptional(),
  tabId: z
    .string()
    .meta({
      description:
        "References a tab inside the tile's container by id. Requires containerId to be set, and the container to declare a matching tab.",
      examples: ['errors'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Short explanation of the tile, shown as a tooltip next to its name.',
      examples: ['Share of API requests that returned a 5xx response.'],
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Optional tile ID. Omit to generate a new ID.',
      examples: ['65f5e4a3b9e77c001a901234'],
    })
    .exactOptional(),
  asRatio: z
    .boolean()
    .meta({
      description:
        'Display two series as a ratio (series[0] / series[1]). Only applicable when providing "series". Deprecated in favor of "config.asRatio".',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  series: z
    .array(ClickStackDashboardChartSeriesSchema)
    .meta({
      description:
        'Data series to display in this tile (all must be the same type). Deprecated; use "config" instead.',
      deprecated: true,
    })
    .exactOptional(),
})

export type ClickStackTileInput = z.infer<typeof ClickStackTileInputSchema>

export const ClickStackQueryExpressionFilterInputSchema = z.object({
  type: z
    .literal('QUERY_EXPRESSION')
    .meta({
      description: 'Filter type discriminator. Must be "QUERY_EXPRESSION".',
      examples: ['QUERY_EXPRESSION'],
    }),
  name: z
    .string()
    .meta({ description: 'Display name for the dashboard filter key', examples: ['Environment'] }),
  expression: z
    .string()
    .meta({
      description:
        'SQL expression used when querying values for this filter, and when applying this dashboard filter to tiles.',
      examples: ['environment'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'Source ID this dashboard filter key applies to, or `$name` of a DATA_SOURCE filter on the dashboard',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  sourceMetricType: z
    .enum(['sum', 'gauge', 'histogram', 'summary', 'exponential histogram'])
    .meta({ description: 'Metric type when source is metrics', examples: ['gauge'] })
    .exactOptional(),
  where: z
    .string()
    .meta({
      description: 'Optional WHERE condition to scope which rows this filter key reads values from',
      examples: ['ServiceName:api'],
    })
    .exactOptional(),
  whereLanguage: z
    .enum(['sql', 'lucene'])
    .meta({ description: 'Language of the where condition', examples: ['lucene'] })
    .exactOptional(),
  appliesToSourceIds: z
    .array(z.string())
    .meta({
      description:
        'Optional list of source IDs this filter applies to. Omit or provide an empty array to apply the filter to ALL tiles regardless of source. A non-empty array restricts the filter to only tiles whose source ID is in the list; tiles using other sources are not affected by the selected filter value(s). Scopes the broadcast condition only, so a non-empty array is rejected when isBroadcastEnabled is false, and is omitted from responses for such a filter.',
      examples: [['65f5e4a3b9e77c001a111111']],
    })
    .exactOptional(),
  isBroadcastEnabled: z
    .boolean()
    .meta({
      description:
        'Whether the selected value is applied as a filter condition on every builder tile this filter applies to (see appliesToSourceIds), and every raw sql tile using the $__filters macro. Omitting the field means enabled.',
      examples: [false],
    })
    .exactOptional(),
  isVariableEnabled: z
    .boolean()
    .meta({
      description:
        'Whether the selected value is exposed to tile queries as a dashboard variable named by variableName. Tiles may reference it as `$variableName` or using the (preferred) `$__filter($<variableName>)` and `$__conditionalAll(<condition>, $<variableName>)` macros.',
      examples: [true],
    })
    .exactOptional(),
  variableName: z
    .string()
    .meta({
      description:
        "Token tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed, so a variable-enabled filter whose name derives nothing usable must send this field explicitly. Variable names must be unique across a dashboard's variable-enabled filters. Names the variable only, so the field is rejected when isVariableEnabled is not true, and is omitted from responses for such a filter.",
      examples: ['environment'],
    })
    .exactOptional(),
  minSelections: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      examples: [1],
    })
    .exactOptional(),
  isGlobalRequirement: z
    .boolean()
    .meta({
      description:
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
      examples: [true],
    })
    .exactOptional(),
  maxSelections: z
    .literal(1)
    .meta({
      description:
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
      examples: [1],
    })
    .exactOptional(),
})

export type ClickStackQueryExpressionFilterInput = z.infer<
  typeof ClickStackQueryExpressionFilterInputSchema
>

export const ClickStackStaticListFilterInputSchema = z.object({
  type: z
    .literal('STATIC_LIST')
    .meta({ description: 'Discriminator. Must be "STATIC_LIST".', examples: ['STATIC_LIST'] }),
  name: z
    .string()
    .meta({ description: 'Display name for the dashboard filter key', examples: ['Environment'] }),
  options: z
    .array(z.string())
    .meta({
      description:
        "The values this filter's dropdown offers. Must be non-empty and free of duplicates.",
      examples: [['prod', 'staging', 'dev']],
    }),
  isBroadcastEnabled: z
    .boolean()
    .meta({
      description:
        'Must be false — there is no expression to broadcast. Omit it and it is false. Allowed values: false.',
      examples: [false],
    })
    .exactOptional(),
  isVariableEnabled: z
    .boolean()
    .meta({
      description:
        "Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`, or with the `$__filter(<expression>, $<variableName>)` and `$__conditionalAll(<condition>, $<variableName>)` macros. The one-argument `$__filter($<variableName>)` form renders the filter's own expression, which this kind of filter does not have, so it reports that the expression must be passed explicitly. Allowed values: true.",
      examples: [true],
    })
    .exactOptional(),
  variableName: z
    .string()
    .meta({
      description:
        "Token tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed, so a variable-enabled filter whose name derives nothing usable must send this field explicitly. Variable names must be unique across a dashboard's variable-enabled filters. Names the variable only, so the field is rejected when isVariableEnabled is not true, and is omitted from responses for such a filter.",
      examples: ['environment'],
    })
    .exactOptional(),
  minSelections: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      examples: [1],
    })
    .exactOptional(),
  isGlobalRequirement: z
    .boolean()
    .meta({
      description:
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
      examples: [true],
    })
    .exactOptional(),
  maxSelections: z
    .literal(1)
    .meta({
      description:
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
      examples: [1],
    })
    .exactOptional(),
})

export type ClickStackStaticListFilterInput = z.infer<typeof ClickStackStaticListFilterInputSchema>

export const ClickStackPrometheusLabelFilterInputSchema = z.object({
  type: z
    .literal('PROMETHEUS_LABEL')
    .meta({
      description: 'Discriminator. Must be "PROMETHEUS_LABEL".',
      examples: ['PROMETHEUS_LABEL'],
    }),
  name: z
    .string()
    .meta({ description: 'Display name for the dashboard filter', examples: ['Pod'] }),
  sourceId: z
    .string()
    .meta({
      description: 'Id of the PromQL source the label values are read from.',
      examples: ['65f5e4a3b9e77c001a123456'],
    }),
  label: z
    .string()
    .meta({
      description: 'Label whose values populate the dropdown. Use "__name__" to list metric names.',
      examples: ['pod'],
    }),
  match: z
    .string()
    .meta({
      description:
        'Optional Prometheus series selector narrowing which series the label values are read from.',
      examples: ['up{job="api"}'],
    })
    .exactOptional(),
  isBroadcastEnabled: z
    .boolean()
    .meta({ description: 'Must be false or omitted. Allowed values: false.', examples: [false] })
    .exactOptional(),
  isVariableEnabled: z
    .boolean()
    .meta({
      description:
        'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
      examples: [true],
    })
    .exactOptional(),
  variableName: z
    .string()
    .meta({
      description:
        "Token that tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Variable names must be unique across a dashboard's variable-enabled filters.",
      examples: ['pod'],
    })
    .exactOptional(),
  minSelections: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      examples: [1],
    })
    .exactOptional(),
  isGlobalRequirement: z
    .boolean()
    .meta({
      description:
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
      examples: [true],
    })
    .exactOptional(),
  maxSelections: z
    .literal(1)
    .meta({
      description:
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
      examples: [1],
    })
    .exactOptional(),
})

export type ClickStackPrometheusLabelFilterInput = z.infer<
  typeof ClickStackPrometheusLabelFilterInputSchema
>

export const ClickStackSourceFilterInputSchema = z.object({
  type: z
    .literal('SOURCE_FILTER')
    .meta({ description: 'Discriminator. Must be "SOURCE_FILTER".', examples: ['SOURCE_FILTER'] }),
  name: z
    .string()
    .meta({ description: 'Display name for the dashboard filter', examples: ['Cluster'] }),
  sourceId: z
    .string()
    .meta({
      description:
        'Id of the source whose filterSettings declares this column. Read filterSettings from GET /api/v2/sources to see which columns a source declares.',
      examples: ['65f5e4a3b9e77c001a111111'],
    }),
  expression: z
    .string()
    .meta({
      description:
        "Column this filter selects values for. Must match one of the source's filterSettings.columns[].name values, and is the expression the selection is broadcast on.",
      examples: ['cluster'],
    }),
  appliesToSourceIds: z
    .array(z.string())
    .meta({
      description:
        'Optional list of source IDs this filter broadcasts to. Omit or provide an empty array to apply the selection to ALL tiles regardless of source; a non-empty array restricts it to tiles whose source ID is in the list.',
      examples: [['65f5e4a3b9e77c001a111111']],
    })
    .exactOptional(),
  isBroadcastEnabled: z
    .boolean()
    .meta({
      description:
        'Must be true if provided, and is true when omitted — a source filter should always broadcast to at least its own source. Allowed values: true.',
      examples: [true],
    })
    .exactOptional(),
  isVariableEnabled: z
    .boolean()
    .meta({
      description:
        'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
      examples: [true],
    })
    .exactOptional(),
  variableName: z
    .string()
    .meta({
      description:
        "Token that tiles reference this filter's selected value by, as `$variableName`. Must start with a letter and may contain only letters, numbers, and underscores. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Variable names must be unique across a dashboard's variable-enabled filters.",
      examples: ['cluster'],
    }),
  minSelections: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Minimum number of values that must be selected before tiles load. Set to 1 to make the filter required. Only 0 and 1 are accepted. Omit the field (or send 0) for the default optional behavior.',
      examples: [1],
    })
    .exactOptional(),
  isGlobalRequirement: z
    .boolean()
    .meta({
      description:
        "Widens a required filter's block to every tile on the dashboard. False (the default) blocks only the tiles that read the filter: those referencing its variableName, and those its broadcast applies to. Ignored unless minSelections is 1.",
      examples: [true],
    })
    .exactOptional(),
  maxSelections: z
    .literal(1)
    .meta({
      description:
        'Maximum number of values that can be selected at once. Set to 1 to make the filter single-select. Omit the field for the default multi-select behavior.',
      examples: [1],
    })
    .exactOptional(),
})

export type ClickStackSourceFilterInput = z.infer<typeof ClickStackSourceFilterInputSchema>

export const ClickStackDataSourceFilterInputSchema = z.object({
  type: z
    .literal('DATA_SOURCE')
    .meta({
      description: 'Filter type discriminator. Must be "DATA_SOURCE".',
      examples: ['DATA_SOURCE'],
    }),
  name: z
    .string()
    .meta({ description: "Display name of the variable's dropdown", examples: ['Logs source'] }),
  variableName: z
    .string()
    .meta({
      description: 'Token tiles and filters reference the selected source by, as `$variableName`.',
      examples: ['logs'],
    })
    .exactOptional(),
  isGlobalRequirement: z
    .boolean()
    .meta({
      description:
        'Blocks every tile on the dashboard until a value is selected. False (the default) blocks only the tiles that reference the variable.',
      examples: [true],
    })
    .exactOptional(),
  minSelections: z
    .literal(1)
    .meta({
      description: 'Must be 1 if provided. The variable always requires a selection.',
      examples: [1],
    })
    .exactOptional(),
  maxSelections: z
    .literal(1)
    .meta({
      description: 'Must be 1 if provided. The variable is always single-select.',
      examples: [1],
    })
    .exactOptional(),
  isBroadcastEnabled: z
    .boolean()
    .meta({ description: 'Must be false or omitted. Allowed values: false.', examples: [false] })
    .exactOptional(),
  isVariableEnabled: z
    .boolean()
    .meta({
      description: 'Must be true if provided, and is true when omitted. Allowed values: true.',
      examples: [true],
    })
    .exactOptional(),
  allowedSourceKinds: z
    .array(z.string())
    .meta({
      description:
        'Kinds of sources offered. A field can reference the variable if it accepts at least one listed kind. A tile whose selected source is a kind it cannot use shows an error instead of running.',
      examples: [['log']],
    }),
  connectionId: z
    .string()
    .meta({
      description:
        'Optional connection the offered sources are limited to: a connection ID, or `$name` of a CONNECTION filter on the dashboard.',
      examples: ['$conn'],
    })
    .exactOptional(),
})

export type ClickStackDataSourceFilterInput = z.infer<typeof ClickStackDataSourceFilterInputSchema>

export const ClickStackConnectionFilterInputSchema = z.object({
  type: z
    .literal('CONNECTION')
    .meta({
      description: 'Filter type discriminator. Must be "CONNECTION".',
      examples: ['CONNECTION'],
    }),
  name: z
    .string()
    .meta({ description: "Display name of the variable's dropdown", examples: ['Connection'] }),
  variableName: z
    .string()
    .meta({
      description: 'Token raw SQL tiles reference the selected connection by, as `$variableName`.',
      examples: ['conn'],
    })
    .exactOptional(),
  isGlobalRequirement: z
    .boolean()
    .meta({
      description:
        'Blocks every tile on the dashboard until a value is selected. False (the default) blocks only the tiles that reference the variable.',
      examples: [true],
    })
    .exactOptional(),
  minSelections: z
    .literal(1)
    .meta({
      description: 'Must be 1 if provided. The variable always requires a selection.',
      examples: [1],
    })
    .exactOptional(),
  maxSelections: z
    .literal(1)
    .meta({
      description: 'Must be 1 if provided. The variable is always single-select.',
      examples: [1],
    })
    .exactOptional(),
  isBroadcastEnabled: z
    .boolean()
    .meta({ description: 'Must be false or omitted. Allowed values: false.', examples: [false] })
    .exactOptional(),
  isVariableEnabled: z
    .boolean()
    .meta({
      description: 'Must be true if provided, and is true when omitted. Allowed values: true.',
      examples: [true],
    })
    .exactOptional(),
})

export type ClickStackConnectionFilterInput = z.infer<typeof ClickStackConnectionFilterInputSchema>

export const ClickStackSqlQueryFilterInputSchema = z.object({
  type: z
    .literal('SQL_QUERY')
    .meta({ description: 'Discriminator. Must be "SQL_QUERY".', examples: ['SQL_QUERY'] }),
  name: z
    .string()
    .meta({ description: 'Display name for the dashboard filter', examples: ['Environment'] }),
  connectionId: z
    .string()
    .meta({
      description:
        'ClickHouse connection the query runs on: a connection ID, or `$name` of a CONNECTION filter on the dashboard.',
      examples: ['65f5e4a3b9e77c001a567890'],
    }),
  sourceId: z
    .string()
    .meta({
      description:
        'Optional Log, Trace, Session, or Metric source on the same connection, or `$name` of a DATA_SOURCE filter on this dashboard. Lets `sqlTemplate` use `$__sourceTable` and `$__filters`.',
      examples: ['65f5e4a3b9e77c001a345678'],
    })
    .exactOptional(),
  sqlTemplate: z
    .string()
    .meta({
      description:
        "Query whose first column populates the dropdown. May use the time macros and other filters' variables. `$__sourceTable` and `$__filters` need a `sourceId`; `$__filters` expands to the dashboard's broadcast filter selections for that source.",
      examples: ['SELECT DISTINCT env FROM default.envs ORDER BY env'],
    }),
  isBroadcastEnabled: z
    .boolean()
    .meta({ description: 'Must be false or omitted. Allowed values: false.', examples: [false] })
    .exactOptional(),
  isVariableEnabled: z
    .boolean()
    .meta({
      description:
        'Must be true if provided, and is true when omitted. Tiles reference the selection as `$variableName`. Allowed values: true.',
      examples: [true],
    })
    .exactOptional(),
  variableName: z
    .string()
    .meta({
      description:
        "Token that tiles reference this filter's selected value by, as `$variableName`. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Must be unique across a dashboard's variable-enabled filters.",
      examples: ['env'],
    })
    .exactOptional(),
  minSelections: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: 'Set to 1 to make the filter required.', examples: [1] })
    .exactOptional(),
  isGlobalRequirement: z
    .boolean()
    .meta({
      description:
        "Widens a required filter's block to every tile on the dashboard. Ignored unless minSelections is 1.",
      examples: [true],
    })
    .exactOptional(),
  maxSelections: z
    .literal(1)
    .meta({ description: 'Set to 1 to make the filter single-select.', examples: [1] })
    .exactOptional(),
})

export type ClickStackSqlQueryFilterInput = z.infer<typeof ClickStackSqlQueryFilterInputSchema>

export const ClickStackAdhocFilterInputSchema = z.object({
  type: z
    .literal('ADHOC')
    .meta({ description: 'Discriminator. Must be "ADHOC".', examples: ['ADHOC'] }),
  name: z
    .string()
    .meta({ description: 'Display name for the dashboard filter', examples: ['Conditions'] }),
  sourceType: z
    .string()
    .meta({
      description:
        "The kind of sources the filter reads keys from and applies to: Log, Trace, or Session sources for sql, PromQL sources for promql. Allowed values: 'sql', 'promql'.",
      examples: ['sql'],
    }),
  sources: z
    .array(z.string())
    .meta({
      description:
        'IDs of the sources whose keys and values the filter suggests, all of sourceType, or `$name` of data source variables.',
      examples: [['65f5e4a3b9e77c001a111111']],
    }),
  where: z
    .string()
    .meta({
      description:
        "Optional condition narrowing the rows keys and values are suggested from. Never applied to tiles. May reference the dashboard's variables. sql filters only: rejected when sourceType is promql.",
      examples: ['ServiceName:api'],
    })
    .exactOptional(),
  whereLanguage: z
    .string()
    .meta({
      description:
        "Language of the where condition. Rejected when sourceType is promql. Allowed values: 'sql', 'lucene'.",
      examples: ['lucene'],
    })
    .exactOptional(),
  appliesToSourceIds: z
    .array(z.string())
    .meta({
      description:
        "IDs of the sources whose tiles the conditions apply to, all of sourceType, or `$name` of data source variables. Omit or send an empty array to apply to the tiles of the filter's sources.",
      examples: [['65f5e4a3b9e77c001a111111']],
    })
    .exactOptional(),
  isBroadcastEnabled: z
    .boolean()
    .meta({ description: 'Must be true or omitted. Allowed values: true.', examples: [true] })
    .exactOptional(),
  isVariableEnabled: z
    .boolean()
    .meta({ description: 'Must be true or omitted. Allowed values: true.', examples: [true] })
    .exactOptional(),
  variableName: z
    .string()
    .meta({
      description:
        "Unique name the filter's conditions are saved under, in savedFilterValues and the dashboard URL. Tiles can't reference it as a variable. Defaults to the display name with whitespace replaced by underscores and remaining illegal characters removed. Must be unique across a dashboard's variable-enabled filters.",
      examples: ['conditions'],
    })
    .exactOptional(),
})

export type ClickStackAdhocFilterInput = z.infer<typeof ClickStackAdhocFilterInputSchema>

export const ClickStackFilterInputSchema = z.xor([
  ClickStackQueryExpressionFilterInputSchema,
  ClickStackStaticListFilterInputSchema,
  ClickStackPrometheusLabelFilterInputSchema,
  ClickStackSourceFilterInputSchema,
  ClickStackDataSourceFilterInputSchema,
  ClickStackConnectionFilterInputSchema,
  ClickStackSqlQueryFilterInputSchema,
  ClickStackAdhocFilterInputSchema,
])

export type ClickStackFilterInput = z.infer<typeof ClickStackFilterInputSchema>

export const ClickStackQueryExpressionFilterSchema = z.intersection(
  ClickStackQueryExpressionFilterInputSchema,
  z.object({ id: z.string().meta({ description: 'Unique dashboard filter key ID' }) }),
)

export type ClickStackQueryExpressionFilter = z.infer<typeof ClickStackQueryExpressionFilterSchema>

export const ClickStackStaticListFilterSchema = z.intersection(
  ClickStackStaticListFilterInputSchema,
  z.object({ id: z.string().meta({ description: 'Unique dashboard filter key ID' }) }),
)

export type ClickStackStaticListFilter = z.infer<typeof ClickStackStaticListFilterSchema>

export const ClickStackPrometheusLabelFilterSchema = z.intersection(
  ClickStackPrometheusLabelFilterInputSchema,
  z.object({ id: z.string().meta({ description: 'Unique dashboard filter key ID' }) }),
)

export type ClickStackPrometheusLabelFilter = z.infer<typeof ClickStackPrometheusLabelFilterSchema>

export const ClickStackSourceFilterSchema = z.intersection(
  ClickStackSourceFilterInputSchema,
  z.object({ id: z.string().meta({ description: 'Unique dashboard filter key ID' }) }),
)

export type ClickStackSourceFilter = z.infer<typeof ClickStackSourceFilterSchema>

export const ClickStackDataSourceFilterSchema = z.intersection(
  ClickStackDataSourceFilterInputSchema,
  z.object({ id: z.string().meta({ description: 'Unique dashboard filter key ID' }) }),
)

export type ClickStackDataSourceFilter = z.infer<typeof ClickStackDataSourceFilterSchema>

export const ClickStackConnectionFilterSchema = z.intersection(
  ClickStackConnectionFilterInputSchema,
  z.object({ id: z.string().meta({ description: 'Unique dashboard filter key ID' }) }),
)

export type ClickStackConnectionFilter = z.infer<typeof ClickStackConnectionFilterSchema>

export const ClickStackSqlQueryFilterSchema = z.intersection(
  ClickStackSqlQueryFilterInputSchema,
  z.object({ id: z.string().meta({ description: 'Unique dashboard filter key ID' }) }),
)

export type ClickStackSqlQueryFilter = z.infer<typeof ClickStackSqlQueryFilterSchema>

export const ClickStackAdhocFilterSchema = z.intersection(
  ClickStackAdhocFilterInputSchema,
  z.object({ id: z.string().meta({ description: 'Unique dashboard filter key ID' }) }),
)

export type ClickStackAdhocFilter = z.infer<typeof ClickStackAdhocFilterSchema>

export const ClickStackFilterSchema = z.xor([
  ClickStackQueryExpressionFilterSchema,
  ClickStackStaticListFilterSchema,
  ClickStackPrometheusLabelFilterSchema,
  ClickStackSourceFilterSchema,
  ClickStackDataSourceFilterSchema,
  ClickStackConnectionFilterSchema,
  ClickStackSqlQueryFilterSchema,
  ClickStackAdhocFilterSchema,
])

export type ClickStackFilter = z.infer<typeof ClickStackFilterSchema>

export const ClickStackCreateDashboardRequestSchema = z.object({
  name: z.string().meta({ description: 'Dashboard name.', examples: ['New Dashboard'] }),
  tiles: z
    .array(ClickStackTileInputSchema)
    .meta({ description: 'List of tiles/charts to include in the dashboard.' }),
  tags: z
    .array(z.string())
    .meta({
      description: 'Tags for organizing and filtering dashboards.',
      examples: [['development']],
    })
    .exactOptional(),
  filters: z
    .array(ClickStackFilterInputSchema)
    .meta({
      description:
        'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
    })
    .exactOptional(),
  savedQuery: z
    .string()
    .nullable()
    .meta({
      description: 'Optional default dashboard query to persist on the dashboard.',
      examples: ["service.name = 'api'"],
    })
    .exactOptional(),
  savedQueryLanguage: z
    .enum(['sql', 'lucene'])
    .nullable()
    .meta({ description: 'Query language used by savedQuery.', examples: ['sql'] })
    .exactOptional(),
  savedFilterValues: z
    .array(ClickStackSavedFilterValueSchema)
    .meta({ description: 'Optional default dashboard filter values to persist on the dashboard.' })
    .exactOptional(),
  containers: z
    .array(ClickStackDashboardContainerSchema)
    .meta({
      description:
        'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
    })
    .exactOptional(),
})

export type ClickStackCreateDashboardRequest = z.infer<
  typeof ClickStackCreateDashboardRequestSchema
>

export const ClickStackValidateDashboardErrorSchema = z.object({
  path: z
    .string()
    .meta({
      description: 'Dot-separated field path, or empty string for top-level errors.',
      examples: ['tiles.0.config'],
    }),
  message: z
    .string()
    .meta({ description: 'Human-readable error description.', examples: ['Required'] }),
})

export type ClickStackValidateDashboardError = z.infer<
  typeof ClickStackValidateDashboardErrorSchema
>

export const ClickStackValidateDashboardResponseNormalizedSchema = z.object({})

export type ClickStackValidateDashboardResponseNormalized = z.infer<
  typeof ClickStackValidateDashboardResponseNormalizedSchema
>

export const ClickStackValidateDashboardResponseSchema = z.object({
  valid: z.boolean().meta({ description: 'True when the body passes all validation rules.' }),
  errors: z
    .array(ClickStackValidateDashboardErrorSchema)
    .meta({ description: 'Validation errors. Empty when valid is true.' }),
  normalized: z.xor([ClickStackValidateDashboardResponseNormalizedSchema, z.null()]),
})

export type ClickStackValidateDashboardResponse = z.infer<
  typeof ClickStackValidateDashboardResponseSchema
>

export const ClickStackUpdateDashboardRequestSchema = z.object({
  name: z.string().meta({ description: 'Dashboard name.', examples: ['Updated Dashboard Name'] }),
  tiles: z
    .array(ClickStackTileInputSchema)
    .meta({
      description:
        'Full list of tiles for the dashboard. Existing tiles are matched by ID; tiles with an ID that does not match an existing tile will be assigned a new generated ID.',
    }),
  tags: z
    .array(z.string())
    .meta({
      description: 'Tags for organizing and filtering dashboards.',
      examples: [['production', 'updated']],
    })
    .exactOptional(),
  filters: z
    .array(ClickStackFilterSchema)
    .meta({
      description:
        'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
    })
    .exactOptional(),
  savedQuery: z
    .string()
    .nullable()
    .meta({
      description: 'Optional default dashboard query to persist on the dashboard.',
      examples: ["service.name = 'api'"],
    })
    .exactOptional(),
  savedQueryLanguage: z
    .enum(['sql', 'lucene'])
    .nullable()
    .meta({ description: 'Query language used by savedQuery.', examples: ['sql'] })
    .exactOptional(),
  savedFilterValues: z
    .array(ClickStackSavedFilterValueSchema)
    .meta({ description: 'Optional default dashboard filter values to persist on the dashboard.' })
    .exactOptional(),
  containers: z
    .array(ClickStackDashboardContainerSchema)
    .meta({
      description:
        'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
    })
    .exactOptional(),
})

export type ClickStackUpdateDashboardRequest = z.infer<
  typeof ClickStackUpdateDashboardRequestSchema
>

export const ClickStackDashboardResponseSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Dashboard ID', examples: ['65f5e4a3b9e77c001a567890'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Dashboard name', examples: ['Service Overview'] })
    .exactOptional(),
  tiles: z
    .array(ClickStackTileOutputSchema)
    .meta({ description: 'List of tiles/charts in the dashboard' })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({
      description: 'Tags for organizing and filtering dashboards',
      examples: [['production', 'monitoring']],
    })
    .exactOptional(),
  filters: z
    .array(ClickStackFilterSchema)
    .meta({
      description:
        'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
    })
    .exactOptional(),
  savedQuery: z
    .string()
    .nullable()
    .meta({
      description: 'Optional default dashboard query restored when loading the dashboard.',
      examples: ["service.name = 'api'"],
    })
    .exactOptional(),
  savedQueryLanguage: z
    .enum(['sql', 'lucene'])
    .nullable()
    .meta({ description: 'Query language used by savedQuery.', examples: ['sql'] })
    .exactOptional(),
  savedFilterValues: z
    .array(ClickStackSavedFilterValueSchema)
    .meta({
      description: 'Optional default dashboard filter values restored when loading the dashboard.',
    })
    .exactOptional(),
  containers: z
    .array(ClickStackDashboardContainerSchema)
    .meta({
      description:
        'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
    })
    .exactOptional(),
})

export type ClickStackDashboardResponse = z.infer<typeof ClickStackDashboardResponseSchema>

export const ClickStackMongoDBCASLPermissionConditionsSchema = z
  .looseObject({})
  .refine((val) =>
    Object.values(val).every(
      (value) =>
        z
          .xor([z.string(), z.object({ $regex: z.string(), $options: z.string().exactOptional() })])
          .safeParse(value).success,
    ),
  )

export type ClickStackMongoDBCASLPermissionConditions = z.infer<
  typeof ClickStackMongoDBCASLPermissionConditionsSchema
>

export const ClickStackMongoDBCASLPermissionSchema = z.object({
  action: z
    .enum(['create', 'read', 'update', 'delete', 'manage'])
    .meta({ description: 'The action this permission grants or denies.', examples: ['read'] }),
  subject: z
    .enum([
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
    ])
    .meta({ description: 'The resource the action applies to.', examples: ['Dashboard'] }),
  fields: z
    .array(z.string())
    .meta({ description: 'Optional CASL field restriction limiting the rule to specific fields.' })
    .exactOptional(),
  inverted: z
    .boolean()
    .meta({
      description: 'When true, the rule denies rather than grants the action.',
      examples: [false],
    })
    .exactOptional(),
  integration: z
    .literal('mongodb')
    .meta({
      description: 'Scopes the permission to the application (MongoDB) data plane.',
      examples: ['mongodb'],
    }),
  conditions: ClickStackMongoDBCASLPermissionConditionsSchema.exactOptional(),
})

export type ClickStackMongoDBCASLPermission = z.infer<typeof ClickStackMongoDBCASLPermissionSchema>

export const ClickStackClickHouseCASLPermissionConditionsFromSchema = z.object({
  databaseName: z.string().meta({ description: '', examples: ['default'] }),
  tableName: z.string().meta({ description: '', examples: ['otel_logs'] }),
})

export type ClickStackClickHouseCASLPermissionConditionsFrom = z.infer<
  typeof ClickStackClickHouseCASLPermissionConditionsFromSchema
>

export const ClickStackClickHouseCASLPermissionConditionsSchema = z.object({
  connection: z
    .string()
    .meta({
      description: 'ID of the connection the row policy applies to.',
      examples: ['507f1f77bcf86cd799439011'],
    }),
  from: ClickStackClickHouseCASLPermissionConditionsFromSchema,
  where: z
    .string()
    .meta({
      description: 'The row-policy predicate, expressed in `whereLanguage`.',
      examples: ["ServiceName = 'checkout'"],
    }),
  whereLanguage: z.enum(['sql', 'lucene']).meta({ description: '', examples: ['sql'] }),
})

export type ClickStackClickHouseCASLPermissionConditions = z.infer<
  typeof ClickStackClickHouseCASLPermissionConditionsSchema
>

export const ClickStackClickHouseCASLPermissionSchema = z.object({
  action: z
    .enum(['create', 'read', 'update', 'delete', 'manage'])
    .meta({ description: 'The action this permission grants or denies.', examples: ['read'] }),
  subject: z
    .enum([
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
    ])
    .meta({ description: 'The resource the action applies to.', examples: ['Dashboard'] }),
  fields: z
    .array(z.string())
    .meta({ description: 'Optional CASL field restriction limiting the rule to specific fields.' })
    .exactOptional(),
  inverted: z
    .boolean()
    .meta({
      description: 'When true, the rule denies rather than grants the action.',
      examples: [false],
    })
    .exactOptional(),
  integration: z
    .literal('clickhouse')
    .meta({
      description: 'Scopes the permission to the ClickHouse data plane (row-level access).',
      examples: ['clickhouse'],
    }),
  conditions: ClickStackClickHouseCASLPermissionConditionsSchema.exactOptional(),
})

export type ClickStackClickHouseCASLPermission = z.infer<
  typeof ClickStackClickHouseCASLPermissionSchema
>

export const ClickStackCASLPermissionSchema = z.xor([
  ClickStackMongoDBCASLPermissionSchema,
  ClickStackClickHouseCASLPermissionSchema,
])

export type ClickStackCASLPermission = z.infer<typeof ClickStackCASLPermissionSchema>

export const ClickStackRoleSchema = z.object({
  id: z.string().meta({ description: 'Role ID.', examples: ['507f1f77bcf86cd799439011'] }),
  name: z.string().meta({ description: 'Role name.', examples: ['Read Only'] }),
  description: z
    .string()
    .meta({
      description: 'Human-readable role description.',
      examples: ['Read-only access to all resources'],
    })
    .exactOptional(),
  permissions: z
    .array(ClickStackCASLPermissionSchema)
    .meta({ description: 'The CASL permissions granted by this role.' }),
  isPredefined: z
    .boolean()
    .meta({
      description: 'Whether this is an immutable predefined/system role.',
      examples: [false],
    }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation timestamp.', examples: ['2025-01-01T00:00:00.000Z'] })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last update timestamp.', examples: ['2025-06-15T10:30:00.000Z'] })
    .exactOptional(),
})

export type ClickStackRole = z.infer<typeof ClickStackRoleSchema>

export const ClickStackCreateRoleRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Role name. Must be unique within the team and not collide with a predefined role.',
      examples: ['Deploy Bot'],
    }),
  description: z
    .string()
    .meta({
      description: 'Human-readable role description.',
      examples: ['Manages dashboards via Terraform'],
    })
    .exactOptional(),
  permissions: z
    .array(ClickStackCASLPermissionSchema)
    .meta({ description: 'The CASL permissions to grant to the role.' }),
})

export type ClickStackCreateRoleRequest = z.infer<typeof ClickStackCreateRoleRequestSchema>

export const ClickStackUpdateRoleRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'New role name. Omit to leave the name unchanged.',
      examples: ['Deploy Bot'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'New role description.', examples: ['Manages dashboards via Terraform'] })
    .exactOptional(),
  permissions: z
    .array(ClickStackCASLPermissionSchema)
    .meta({ description: 'The replacement set of CASL permissions for the role.' }),
})

export type ClickStackUpdateRoleRequest = z.infer<typeof ClickStackUpdateRoleRequestSchema>

export const ClickStackSavedSearchFilterSchema = z.object({
  type: z
    .literal('sql')
    .meta({
      description: 'Always `sql`. Only SQL predicate filters render in the sidebar.',
      examples: ['sql'],
    })
    .exactOptional(),
  condition: z
    .string()
    .meta({
      description: 'SQL predicate applied to the search, in `<column> IN (...)` form.',
      examples: ["ServiceName IN ('checkout', 'payments')"],
    }),
})

export type ClickStackSavedSearchFilter = z.infer<typeof ClickStackSavedSearchFilterSchema>

export const ClickStackSavedSearchSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'Unique saved search ID. Server-generated.',
      examples: ['507f1f77bcf86cd799439011'],
    }),
  name: z
    .string()
    .meta({ description: 'Display name for the saved search.', examples: ['Production Errors'] }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the source this saved search queries.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
  select: z
    .string()
    .meta({
      description:
        'Comma-separated list of column expressions to display. Empty uses the source default.',
      examples: ['Timestamp, ServiceName, Body'],
    })
    .exactOptional(),
  where: z
    .string()
    .meta({
      description: 'Row filter expression. The language is controlled by whereLanguage.',
      examples: ['SeverityText:ERROR'],
    })
    .exactOptional(),
  whereLanguage: z
    .enum(['lucene', 'sql'])
    .meta({ description: 'Language used for the where filter.', examples: ['lucene'] })
    .exactOptional(),
  orderBy: z
    .string()
    .meta({
      description: 'ORDER BY expression. Empty uses the source default.',
      examples: ['Timestamp DESC'],
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({
      description: 'Tags used to organize saved searches.',
      examples: [['production', 'errors']],
    })
    .exactOptional(),
  filters: z
    .array(ClickStackSavedSearchFilterSchema)
    .meta({
      description: 'Structured pinned filters applied to the search.',
      examples: [['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}']],
    })
    .exactOptional(),
  teamId: z
    .string()
    .meta({
      description: 'ID of the team that owns the saved search.',
      examples: ['507f1f77bcf86cd799439013'],
    })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation timestamp.', examples: ['2025-01-01T00:00:00.000Z'] })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last update timestamp.', examples: ['2025-06-15T10:30:00.000Z'] })
    .exactOptional(),
})

export type ClickStackSavedSearch = z.infer<typeof ClickStackSavedSearchSchema>

export const ClickStackSavedSearchInputSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Display name for the saved search.', examples: ['Production Errors'] }),
  sourceId: z
    .string()
    .meta({
      description: 'ID of the source to query. Must belong to the team.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
  select: z
    .string()
    .meta({
      description:
        'Comma-separated list of column expressions to display. Empty uses the source default.',
      examples: ['Timestamp, ServiceName, Body'],
    })
    .exactOptional(),
  where: z
    .string()
    .meta({
      description: 'Row filter expression. The language is controlled by whereLanguage.',
      examples: ['SeverityText:ERROR'],
    })
    .exactOptional(),
  whereLanguage: z
    .enum(['lucene', 'sql'])
    .meta({ description: 'Language used for the where filter.', examples: ['lucene'] })
    .exactOptional(),
  orderBy: z
    .string()
    .meta({
      description: 'ORDER BY expression. Empty uses the source default.',
      examples: ['Timestamp DESC'],
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({
      description: 'Tags used to organize saved searches.',
      examples: [['production', 'errors']],
    })
    .exactOptional(),
  filters: z
    .array(ClickStackSavedSearchFilterSchema)
    .meta({
      description: 'Structured pinned filters applied to the search.',
      examples: [['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}']],
    })
    .exactOptional(),
})

export type ClickStackSavedSearchInput = z.infer<typeof ClickStackSavedSearchInputSchema>

export const ClickStackQuerySettingSchema = z.object({
  setting: z.string().meta({ description: 'ClickHouse setting name', examples: ['max_threads'] }),
  value: z.string().meta({ description: 'Setting value', examples: ['4'] }),
})

export type ClickStackQuerySetting = z.infer<typeof ClickStackQuerySettingSchema>

export const ClickStackFilterSettingsColumnSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        "Column of the source's table that selected filter values are matched against. Also the key the selection is persisted under in links, saved searches, and dashboards.",
      examples: ['ServiceName'],
    }),
  label: z
    .string()
    .meta({ description: 'Display label for the column', examples: ['Service Name'] }),
  valueExpression: z
    .string()
    .nullable()
    .meta({
      description:
        'Optional SQL expression, evaluated against the filter-values table, that produces the available filter options. Use it when the options live in a differently-named column, or must be transformed to match the values stored in the source table. Defaults to reading `name` as a plain column when omitted.',
      examples: ['lower(service_name)'],
    })
    .exactOptional(),
  allowAll: z
    .boolean()
    .meta({
      description:
        'Whether to offer an "All" option that expands to every available value at query time. Best suited to low-cardinality columns. Defaults to false.',
      examples: [false],
    })
    .exactOptional(),
})

export type ClickStackFilterSettingsColumn = z.infer<typeof ClickStackFilterSettingsColumnSchema>

export const ClickStackSourceFilterSettingsSchema = z.object({
  databaseName: z.string().meta({ description: 'ClickHouse database name', examples: ['default'] }),
  tableName: z.string().meta({ description: 'ClickHouse table name', examples: ['otel_logs'] }),
  columns: z
    .array(ClickStackFilterSettingsColumnSchema)
    .meta({ description: 'Columns to expose as filters (max 10)' }),
})

export type ClickStackSourceFilterSettings = z.infer<typeof ClickStackSourceFilterSettingsSchema>

export const ClickStackSourceFromSchema = z.object({
  databaseName: z.string().meta({ description: 'ClickHouse database name', examples: ['otel'] }),
  tableName: z.string().meta({ description: 'ClickHouse table name', examples: ['otel_logs'] }),
})

export type ClickStackSourceFrom = z.infer<typeof ClickStackSourceFromSchema>

export const ClickStackMetricSourceFromSchema = z.object({
  databaseName: z.string().meta({ description: 'ClickHouse database name', examples: ['otel'] }),
  tableName: z
    .string()
    .nullable()
    .meta({ description: 'ClickHouse table name', examples: ['otel_metrics_gauge'] })
    .exactOptional(),
})

export type ClickStackMetricSourceFrom = z.infer<typeof ClickStackMetricSourceFromSchema>

export const ClickStackMetricTablesSchema = z.object({
  gauge: z
    .string()
    .meta({ description: 'Table containing gauge metrics data', examples: ['otel_metrics_gauge'] })
    .exactOptional(),
  histogram: z
    .string()
    .meta({
      description: 'Table containing histogram metrics data',
      examples: ['otel_metrics_histogram'],
    })
    .exactOptional(),
  sum: z
    .string()
    .meta({ description: 'Table containing sum metrics data', examples: ['otel_metrics_sum'] })
    .exactOptional(),
  summary: z
    .string()
    .meta({
      description:
        'Table containing summary metrics data. Note - not yet fully supported by HyperDX',
      examples: ['otel_metrics_summary'],
    })
    .exactOptional(),
  'exponential histogram': z
    .string()
    .meta({
      description:
        'Table containing exponential histogram metrics data. Note - not yet fully supported by HyperDX',
      examples: ['otel_metrics_exponential_histogram'],
    })
    .exactOptional(),
})

export type ClickStackMetricTables = z.infer<typeof ClickStackMetricTablesSchema>

export const ClickStackHighlightedAttributeExpressionSchema = z.object({
  sqlExpression: z
    .string()
    .meta({
      description: 'SQL expression for the attribute',
      examples: ["SpanAttributes['http.status_code']"],
    }),
  luceneExpression: z
    .string()
    .nullable()
    .meta({
      description:
        'An optional, Lucene version of the sqlExpression expression. If provided, it is used when searching for this attribute value.',
      examples: ['http.status_code'],
    })
    .exactOptional(),
  alias: z
    .string()
    .nullable()
    .meta({ description: 'Optional alias for the attribute', examples: ['HTTP Status Code'] })
    .exactOptional(),
})

export type ClickStackHighlightedAttributeExpression = z.infer<
  typeof ClickStackHighlightedAttributeExpressionSchema
>

export const ClickStackAggregatedColumnSchema = z.object({
  sourceColumn: z
    .string()
    .nullable()
    .meta({ description: 'Source column name', examples: ['Duration'] })
    .exactOptional(),
  aggFn: z
    .string()
    .meta({ description: 'Aggregation function (e.g., count, sum, avg)', examples: ['sum'] }),
  mvColumn: z
    .string()
    .meta({ description: 'Materialized view column name', examples: ['sum__Duration'] }),
})

export type ClickStackAggregatedColumn = z.infer<typeof ClickStackAggregatedColumnSchema>

export const ClickStackMaterializedViewSchema = z.object({
  databaseName: z
    .string()
    .meta({ description: 'Database name for the materialized view', examples: ['otel'] }),
  tableName: z
    .string()
    .meta({ description: 'Table name for the materialized view', examples: ['otel_logs_mv_5m'] }),
  dimensionColumns: z
    .string()
    .meta({
      description:
        'Columns which are not pre-aggregated in the materialized view and can be used for filtering and grouping.',
      examples: ['ServiceName, SeverityText'],
    }),
  minGranularity: z
    .string()
    .meta({
      description:
        'The granularity of the timestamp column: a positive integer followed by a unit (s, m, h, d). Common values: 1s, 15s, 30s, 1m, 5m, 15m, 30m, 1h, 2h, 6h, 12h, 1d, 2d, 7d, 30d.',
      examples: ['5m'],
    }),
  minDate: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        '(Optional) The earliest date and time for which the materialized view contains data. If not provided, then HyperDX will assume that the materialized view contains data for all dates for which the source table contains data.',
      examples: ['2025-01-01T00:00:00Z'],
    })
    .exactOptional(),
  timestampColumn: z
    .string()
    .meta({ description: 'Timestamp column name', examples: ['Timestamp'] }),
  aggregatedColumns: z
    .array(ClickStackAggregatedColumnSchema)
    .meta({ description: 'Columns which are pre-aggregated by the materialized view' }),
})

export type ClickStackMaterializedView = z.infer<typeof ClickStackMaterializedViewSchema>

export const ClickStackLogSourceMetadataMaterializedViewsSchema = z.object({
  keyRollupTable: z
    .string()
    .meta({
      description: 'ClickHouse table name for the key rollup (field discovery).',
      examples: ['otel_logs_key_rollup_15m'],
    })
    .exactOptional(),
  kvRollupTable: z
    .string()
    .meta({
      description: 'ClickHouse table name for the key-value rollup (value autocomplete).',
      examples: ['otel_logs_kv_rollup_15m'],
    })
    .exactOptional(),
  granularity: z
    .string()
    .meta({ description: 'The time granularity of the rollup tables.', examples: ['15m'] })
    .exactOptional(),
})

export type ClickStackLogSourceMetadataMaterializedViews = z.infer<
  typeof ClickStackLogSourceMetadataMaterializedViewsSchema
>

export const ClickStackLogSourceSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      examples: ['507f1f77bcf86cd799439011'],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Display name for the source.', examples: ['Logs'] }),
  section: z
    .string()
    .meta({
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      examples: ['Billing'],
    })
    .exactOptional(),
  disabled: z
    .boolean()
    .nullable()
    .meta({
      description:
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      examples: [false],
    })
    .exactOptional(),
  kind: z
    .literal('log')
    .meta({
      description: 'Source kind discriminator. Must be "log" for log sources.',
      examples: ['log'],
    }),
  connection: z
    .string()
    .meta({
      description: 'ID of the ClickHouse connection used by this source.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
  from: ClickStackSourceFromSchema,
  querySettings: z
    .array(ClickStackQuerySettingSchema)
    .meta({ description: 'Optional ClickHouse query settings applied when querying this source.' })
    .exactOptional(),
  filterSettings: z.xor([ClickStackSourceFilterSettingsSchema, z.null()]).exactOptional(),
  defaultTableSelectExpression: z
    .string()
    .meta({
      description:
        'Default columns selected in search results (this can be customized per search later)',
      examples: ['Timestamp, ServiceName, SeverityText, Body'],
    }),
  timestampValueExpression: z
    .string()
    .meta({
      description: "DateTime column or expression that is part of your table's primary key.",
      examples: ['Timestamp'],
    }),
  serviceNameExpression: z
    .string()
    .nullable()
    .meta({
      description: 'Expression to extract the service name from log rows.',
      examples: ['ServiceName'],
    })
    .exactOptional(),
  serviceVersionExpression: z
    .string()
    .nullable()
    .meta({
      description:
        "Expression identifying the running release of a service. Defaults to the OpenTelemetry service.version resource attribute when unset. Where services carry the release on different attributes, fall back across them with coalesce(nullIf(a, ''), nullIf(b, '')).",
      examples: ["ResourceAttributes['service.version']"],
    })
    .exactOptional(),
  severityTextExpression: z
    .string()
    .nullable()
    .meta({
      description: 'Expression to extract the severity/log level text.',
      examples: ['SeverityText'],
    })
    .exactOptional(),
  severityNumberExpression: z
    .string()
    .nullable()
    .meta({
      description: 'Expression for the numeric OpenTelemetry SeverityNumber (1-24).',
      examples: ['SeverityNumber'],
    })
    .exactOptional(),
  bodyExpression: z
    .string()
    .nullable()
    .meta({ description: 'Expression to extract the log message body.', examples: ['Body'] })
    .exactOptional(),
  eventNameExpression: z
    .string()
    .nullable()
    .meta({
      description: 'Expression for the OpenTelemetry log EventName.',
      examples: ['EventName'],
    })
    .exactOptional(),
  eventAttributesExpression: z
    .string()
    .nullable()
    .meta({
      description: 'Expression to extract event-level attributes.',
      examples: ['LogAttributes'],
    })
    .exactOptional(),
  resourceAttributesExpression: z
    .string()
    .nullable()
    .meta({
      description: 'Expression to extract resource-level attributes.',
      examples: ['ResourceAttributes'],
    })
    .exactOptional(),
  displayedTimestampValueExpression: z
    .string()
    .nullable()
    .meta({
      description: 'This DateTime column is used to display and order search results.',
      examples: ['TimestampTime'],
    })
    .exactOptional(),
  orderByExpression: z
    .string()
    .meta({
      description:
        'Custom ORDER BY expression that overrides the default ordering. Leave empty to use the auto-detected default.',
      examples: ['Timestamp DESC'],
    })
    .exactOptional(),
  metricSourceId: z
    .string()
    .nullable()
    .meta({
      description: 'HyperDX Source for metrics associated with logs. Optional',
      examples: ['507f1f77bcf86cd799439013'],
    })
    .exactOptional(),
  traceSourceId: z
    .string()
    .nullable()
    .meta({
      description: 'HyperDX Source for traces associated with logs. Optional',
      examples: ['507f1f77bcf86cd799439014'],
    })
    .exactOptional(),
  traceIdExpression: z
    .string()
    .nullable()
    .meta({
      description: 'Expression to extract the trace ID for correlating logs with traces.',
      examples: ['TraceId'],
    })
    .exactOptional(),
  spanIdExpression: z
    .string()
    .nullable()
    .meta({
      description: 'Expression to extract the span ID for correlating logs with traces.',
      examples: ['SpanId'],
    })
    .exactOptional(),
  implicitColumnExpression: z
    .string()
    .nullable()
    .meta({
      description:
        'Column used for full text search if no property is specified in a Lucene-based search. Typically the message body of a log.',
      examples: ['Body'],
    })
    .exactOptional(),
  knownColumnsListExpression: z
    .string()
    .nullable()
    .meta({
      description:
        'For Distributed table sources whose target tables have non-matching column sets. A list of columns supported across all target tables, used instead of SELECT * when fetching full row data. Leave blank to select all columns.',
      examples: ['Timestamp, Body, ServiceName'],
    })
    .exactOptional(),
  rowKeyExpression: z
    .string()
    .nullable()
    .meta({
      description:
        'Comma-separated expressions that together identify one row, e.g. the partition key, primary key, _block_number and _block_offset. When set, row details are looked up by these columns only. Leave blank to detect keys from table metadata.',
      examples: ['toDate(Timestamp), ServiceName, Timestamp, _block_number, _block_offset'],
    })
    .exactOptional(),
  useTextIndexForImplicitColumn: z
    .enum(['auto', 'enabled', 'disabled'])
    .nullable()
    .meta({
      description:
        'Controls whether lucene rendering uses ClickHouse text indices via hasAllTokens() against the implicit column. "auto" detects a covering index at query time, "enabled" forces text index usage, "disabled" forces a LIKE/hasToken fallback.',
      examples: ['auto'],
    })
    .exactOptional(),
  mapKeyIndexMaxParts: z
    .int()
    .nullable()
    .meta({
      description:
        'How many data parts are read from text indexes to discover attribute keys and filter values, chosen by mapKeyIndexPartSelection. Raise it if keys or values are missing from filters; lower it if they load slowly. Defaults to 20.',
      examples: [20],
    })
    .exactOptional(),
  mapKeyIndexPartSelection: z
    .string()
    .nullable()
    .meta({
      description:
        'Which data parts, by row count, are read from text indexes to discover attribute keys and filter values. "median" (the default) balances coverage and cost, "smallest" reads the newest unmerged parts, "largest" reads the most merged data. Allowed values: \'median\', \'smallest\', \'largest\'.',
      examples: ['median'],
    })
    .exactOptional(),
  highlightedTraceAttributeExpressions: z
    .array(ClickStackHighlightedAttributeExpressionSchema)
    .meta({
      description:
        'Expressions defining trace-level attributes which are displayed in the trace view for the selected trace.',
    })
    .exactOptional(),
  highlightedRowAttributeExpressions: z
    .array(ClickStackHighlightedAttributeExpressionSchema)
    .meta({
      description:
        'Expressions defining row-level attributes which are displayed in the row side panel for the selected row.',
    })
    .exactOptional(),
  materializedViews: z
    .array(ClickStackMaterializedViewSchema)
    .meta({
      description:
        'Configure materialized views for query optimization. These pre-aggregated views can significantly improve query performance on aggregation queries.',
    })
    .exactOptional(),
  metadataMaterializedViews: z
    .xor([ClickStackLogSourceMetadataMaterializedViewsSchema, z.null()])
    .exactOptional(),
})

export type ClickStackLogSource = z.infer<typeof ClickStackLogSourceSchema>

export const ClickStackTraceSourceMetadataMaterializedViewsSchema = z.object({
  keyRollupTable: z
    .string()
    .meta({
      description: 'ClickHouse table name for the key rollup (field discovery).',
      examples: ['otel_traces_key_rollup_15m'],
    })
    .exactOptional(),
  kvRollupTable: z
    .string()
    .meta({
      description: 'ClickHouse table name for the key-value rollup (value autocomplete).',
      examples: ['otel_traces_kv_rollup_15m'],
    })
    .exactOptional(),
  granularity: z
    .string()
    .meta({ description: 'The time granularity of the rollup tables.', examples: ['15m'] })
    .exactOptional(),
})

export type ClickStackTraceSourceMetadataMaterializedViews = z.infer<
  typeof ClickStackTraceSourceMetadataMaterializedViewsSchema
>

export const ClickStackTraceSourceSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      examples: ['507f1f77bcf86cd799439021'],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Display name for the source.', examples: ['Traces'] }),
  section: z
    .string()
    .meta({
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      examples: ['Billing'],
    })
    .exactOptional(),
  disabled: z
    .boolean()
    .nullable()
    .meta({
      description:
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      examples: [false],
    })
    .exactOptional(),
  kind: z
    .literal('trace')
    .meta({
      description: 'Source kind discriminator. Must be "trace" for trace sources.',
      examples: ['trace'],
    }),
  connection: z
    .string()
    .meta({
      description: 'ID of the ClickHouse connection used by this source.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
  from: ClickStackSourceFromSchema,
  querySettings: z
    .array(ClickStackQuerySettingSchema)
    .meta({ description: 'Optional ClickHouse query settings applied when querying this source.' })
    .exactOptional(),
  filterSettings: z.xor([ClickStackSourceFilterSettingsSchema, z.null()]).exactOptional(),
  defaultTableSelectExpression: z
    .string()
    .meta({
      description:
        'Default columns selected in search results (this can be customized per search later)',
      examples: ['Timestamp, SpanName, ServiceName, Duration'],
    }),
  timestampValueExpression: z
    .string()
    .meta({
      description: 'DateTime column or expression defines the start of the span',
      examples: ['Timestamp'],
    }),
  durationExpression: z
    .string()
    .meta({ description: 'Expression to extract span duration.', examples: ['Duration'] }),
  durationPrecision: z
    .int()
    .meta({
      description:
        'Number of decimal digits in the duration value (e.g., 3 for milliseconds, 6 for microseconds, 9 for nanoseconds).',
    }),
  traceIdExpression: z
    .string()
    .meta({ description: 'Expression to extract the trace ID.', examples: ['TraceId'] }),
  spanIdExpression: z
    .string()
    .meta({ description: 'Expression to extract the span ID.', examples: ['SpanId'] }),
  parentSpanIdExpression: z
    .string()
    .meta({ description: 'Expression to extract the parent span ID.', examples: ['ParentSpanId'] }),
  spanNameExpression: z
    .string()
    .meta({ description: 'Expression to extract the span name.', examples: ['SpanName'] }),
  spanKindExpression: z
    .string()
    .meta({
      description: 'Expression to extract the span kind (e.g., client, server, internal).',
      examples: ['SpanKind'],
    }),
  logSourceId: z
    .string()
    .nullable()
    .meta({
      description: 'HyperDX Source for logs associated with traces. Optional',
      examples: ['507f1f77bcf86cd799439011'],
    })
    .exactOptional(),
  sessionSourceId: z
    .string()
    .nullable()
    .meta({
      description: 'HyperDX Source for sessions associated with traces. Optional',
      examples: ['507f1f77bcf86cd799439031'],
    })
    .exactOptional(),
  metricSourceId: z
    .string()
    .nullable()
    .meta({
      description: 'HyperDX Source for metrics associated with traces. Optional',
      examples: ['507f1f77bcf86cd799439041'],
    })
    .exactOptional(),
  statusCodeExpression: z
    .string()
    .nullable()
    .meta({ description: 'Expression to extract the span status code.', examples: ['StatusCode'] })
    .exactOptional(),
  statusMessageExpression: z
    .string()
    .nullable()
    .meta({
      description: 'Expression to extract the span status message.',
      examples: ['StatusMessage'],
    })
    .exactOptional(),
  serviceNameExpression: z
    .string()
    .nullable()
    .meta({
      description: 'Expression to extract the service name from trace rows.',
      examples: ['ServiceName'],
    })
    .exactOptional(),
  serviceVersionExpression: z
    .string()
    .nullable()
    .meta({
      description:
        "Expression identifying the running release of a service. Defaults to the OpenTelemetry service.version resource attribute when unset. Where services carry the release on different attributes, fall back across them with coalesce(nullIf(a, ''), nullIf(b, '')).",
      examples: ["ResourceAttributes['service.version']"],
    })
    .exactOptional(),
  sampleRateExpression: z
    .string()
    .meta({
      description:
        'Column or expression for upstream sampling weight (1/N). When set, aggregations (count, avg, sum, quantile) are corrected for sampling. Percentiles use quantileTDigestWeighted, which is an approximation. Leave empty if spans are not sampled.',
      examples: ['SampleRate'],
    })
    .exactOptional(),
  resourceAttributesExpression: z
    .string()
    .nullable()
    .meta({
      description: 'Expression to extract resource-level attributes.',
      examples: ['ResourceAttributes'],
    })
    .exactOptional(),
  eventAttributesExpression: z
    .string()
    .nullable()
    .meta({
      description: 'Expression to extract event-level attributes.',
      examples: ['SpanAttributes'],
    })
    .exactOptional(),
  spanEventsValueExpression: z
    .string()
    .nullable()
    .meta({
      description:
        'Expression to extract span events. Used to capture events associated with spans. Expected to be Nested ( Timestamp DateTime64(9), Name LowCardinality(String), Attributes Map(LowCardinality(String), String)',
      examples: ['Events'],
    })
    .exactOptional(),
  spanLinksValueExpression: z
    .string()
    .meta({
      description:
        'Expression to extract span links. Used to capture links from a span to spans in other traces. Expected to be Nested ( TraceId String, SpanId String, TraceState String, Attributes Map(LowCardinality(String), String) )',
      examples: ['Links'],
    })
    .exactOptional(),
  implicitColumnExpression: z
    .string()
    .nullable()
    .meta({
      description:
        'Column used for full text search if no property is specified in a Lucene-based search. Typically the message body of a log.',
      examples: ['SpanName'],
    })
    .exactOptional(),
  knownColumnsListExpression: z
    .string()
    .nullable()
    .meta({
      description:
        'For Distributed table sources whose target tables have non-matching column sets. A list of columns supported across all target tables, used instead of SELECT * when fetching full row data. Leave blank to select all columns.',
      examples: ['Timestamp, Body, ServiceName'],
    })
    .exactOptional(),
  rowKeyExpression: z
    .string()
    .nullable()
    .meta({
      description:
        'Comma-separated expressions that together identify one row, e.g. the partition key, primary key, _block_number and _block_offset. When set, row details are looked up by these columns only. Leave blank to detect keys from table metadata.',
      examples: ['toDate(Timestamp), SpanName, Timestamp, _block_number, _block_offset'],
    })
    .exactOptional(),
  useTextIndexForImplicitColumn: z
    .enum(['auto', 'enabled', 'disabled'])
    .nullable()
    .meta({
      description:
        'Controls whether lucene rendering uses ClickHouse text indices via hasAllTokens() against the implicit column. "auto" detects a covering index at query time, "enabled" forces text index usage, "disabled" forces a LIKE/hasToken fallback.',
      examples: ['auto'],
    })
    .exactOptional(),
  mapKeyIndexMaxParts: z
    .int()
    .nullable()
    .meta({
      description:
        'How many data parts are read from text indexes to discover attribute keys and filter values, chosen by mapKeyIndexPartSelection. Raise it if keys or values are missing from filters; lower it if they load slowly. Defaults to 20.',
      examples: [20],
    })
    .exactOptional(),
  mapKeyIndexPartSelection: z
    .string()
    .nullable()
    .meta({
      description:
        'Which data parts, by row count, are read from text indexes to discover attribute keys and filter values. "median" (the default) balances coverage and cost, "smallest" reads the newest unmerged parts, "largest" reads the most merged data. Allowed values: \'median\', \'smallest\', \'largest\'.',
      examples: ['median'],
    })
    .exactOptional(),
  highlightedTraceAttributeExpressions: z
    .array(ClickStackHighlightedAttributeExpressionSchema)
    .meta({
      description:
        'Expressions defining trace-level attributes which are displayed in the trace view for the selected trace.',
    })
    .exactOptional(),
  highlightedRowAttributeExpressions: z
    .array(ClickStackHighlightedAttributeExpressionSchema)
    .meta({
      description:
        'Expressions defining row-level attributes which are displayed in the row side panel for the selected row',
    })
    .exactOptional(),
  displayedTimestampValueExpression: z
    .string()
    .meta({
      description: 'This DateTime column is used to display and order search results.',
      examples: ['Timestamp'],
    })
    .exactOptional(),
  orderByExpression: z
    .string()
    .meta({
      description:
        'Custom ORDER BY expression that overrides the default ordering. Leave empty to use the auto-detected default.',
      examples: ['Timestamp DESC'],
    })
    .exactOptional(),
  materializedViews: z
    .array(ClickStackMaterializedViewSchema)
    .meta({
      description:
        'Configure materialized views for query optimization. These pre-aggregated views can significantly improve query performance on aggregation queries.',
    })
    .exactOptional(),
  metadataMaterializedViews: z
    .xor([ClickStackTraceSourceMetadataMaterializedViewsSchema, z.null()])
    .exactOptional(),
})

export type ClickStackTraceSource = z.infer<typeof ClickStackTraceSourceSchema>

export const ClickStackMetricSourceSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      examples: ['507f1f77bcf86cd799439041'],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Display name for the source.', examples: ['Metrics'] }),
  section: z
    .string()
    .meta({
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      examples: ['Billing'],
    })
    .exactOptional(),
  disabled: z
    .boolean()
    .nullable()
    .meta({
      description:
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      examples: [false],
    })
    .exactOptional(),
  kind: z
    .literal('metric')
    .meta({
      description: 'Source kind discriminator. Must be "metric" for metric sources.',
      examples: ['metric'],
    }),
  connection: z
    .string()
    .meta({
      description: 'ID of the ClickHouse connection used by this source.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
  from: ClickStackMetricSourceFromSchema,
  querySettings: z
    .array(ClickStackQuerySettingSchema)
    .meta({ description: 'Optional ClickHouse query settings applied when querying this source.' })
    .exactOptional(),
  metricTables: ClickStackMetricTablesSchema,
  timestampValueExpression: z
    .string()
    .meta({
      description: "DateTime column or expression that is part of your table's primary key.",
      examples: ['TimeUnix'],
    }),
  resourceAttributesExpression: z
    .string()
    .meta({
      description: 'Column containing resource attributes for metrics',
      examples: ['ResourceAttributes'],
    }),
  logSourceId: z
    .string()
    .nullable()
    .meta({
      description: 'HyperDX Source for logs associated with metrics. Optional',
      examples: ['507f1f77bcf86cd799439011'],
    })
    .exactOptional(),
  minAutoGranularity: z
    .string()
    .meta({
      description:
        'Floor for the auto-inferred chart granularity. Set it to the scrape/report interval of the metrics so a short time range does not produce buckets smaller than that interval (sparse, steppy series). Only constrains "Auto" granularity; an explicit granularity picked on a tile is never overridden. Omit for no minimum. Uses the SQL interval format (a positive integer followed by second, minute, hour, or day), not the short form of the materialized view granularity fields.',
      examples: ['1 minute'],
    })
    .exactOptional(),
})

export type ClickStackMetricSource = z.infer<typeof ClickStackMetricSourceSchema>

export const ClickStackSessionSourceSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      examples: ['507f1f77bcf86cd799439031'],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Display name for the source.', examples: ['Sessions'] }),
  section: z
    .string()
    .meta({
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      examples: ['Billing'],
    })
    .exactOptional(),
  disabled: z
    .boolean()
    .nullable()
    .meta({
      description:
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      examples: [false],
    })
    .exactOptional(),
  kind: z
    .literal('session')
    .meta({
      description: 'Source kind discriminator. Must be "session" for session sources.',
      examples: ['session'],
    }),
  connection: z
    .string()
    .meta({
      description: 'ID of the ClickHouse connection used by this source.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
  from: ClickStackSourceFromSchema,
  querySettings: z
    .array(ClickStackQuerySettingSchema)
    .meta({ description: 'Optional ClickHouse query settings applied when querying this source.' })
    .exactOptional(),
  timestampValueExpression: z
    .string()
    .nullable()
    .meta({
      description: "DateTime column or expression that is part of your table's primary key.",
      examples: ['TimestampTime'],
    })
    .exactOptional(),
  traceSourceId: z
    .string()
    .meta({
      description: 'HyperDX Source for traces associated with sessions.',
      examples: ['507f1f77bcf86cd799439021'],
    }),
  resourceAttributesExpression: z
    .string()
    .meta({
      description: 'Expression to extract resource-level attributes.',
      examples: ['ResourceAttributes'],
    })
    .exactOptional(),
})

export type ClickStackSessionSource = z.infer<typeof ClickStackSessionSourceSchema>

export const ClickStackPromqlSourceSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'Unique source ID. Server-generated; ignored if sent in create/update requests.',
      examples: ['507f1f77bcf86cd799439051'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Display name for the source.', examples: ['Prometheus Metrics'] }),
  section: z
    .string()
    .meta({
      description:
        'Optional grouping label used to organize sources in the source selector. Sources that share a section value are displayed together.',
      examples: ['Billing'],
    })
    .exactOptional(),
  disabled: z
    .boolean()
    .nullable()
    .meta({
      description:
        'When true, the source is hidden from source selectors in the UI. Defaults to false.',
      examples: [false],
    })
    .exactOptional(),
  kind: z
    .literal('promql')
    .meta({
      description: 'Source kind discriminator. Must be "promql" for PromQL sources.',
      examples: ['promql'],
    }),
  connection: z
    .string()
    .meta({
      description:
        'ID of the connection used by this source. Either a ClickHouse connection holding the TimeSeries table, or a Prometheus-compatible connection.',
      examples: ['507f1f77bcf86cd799439012'],
    }),
  from: ClickStackSourceFromSchema,
  querySettings: z
    .array(ClickStackQuerySettingSchema)
    .meta({ description: 'Optional ClickHouse query settings applied when querying this source.' })
    .exactOptional(),
  timestampValueExpression: z
    .string()
    .meta({
      description: 'Required by the API for all source kinds; not used by PromQL queries.',
      examples: ['timestamp'],
    }),
  minAutoGranularity: z
    .string()
    .meta({
      description:
        'Floor for the auto-inferred chart granularity, and the scrape interval that `$__rate_interval` is computed from. Set it to the Prometheus scrape interval so a short time range does not produce buckets smaller than that interval. Only constrains "Auto" granularity; an explicit granularity picked on a tile is never overridden. Omit for no minimum. Uses the SQL interval format (a positive integer followed by second, minute, hour, or day), not the short form of the materialized view granularity fields.',
      examples: ['1 minute'],
    })
    .exactOptional(),
  promqlBackend: z
    .enum(['auto', 'clickhouse-http', 'table-function'])
    .meta({
      description:
        'How PromQL is evaluated on a ClickHouse connection. "clickhouse-http" uses ClickHouse\'s Prometheus HTTP API, which needs ClickHouse 26.6+ with the prometheus_api_v1 handler configured; queries fail with an error when the server does not serve it. "table-function" uses the prometheusQuery table functions. "auto" (the default when omitted) checks the server and prefers the HTTP API. Ignored when the connection is a Prometheus-compatible endpoint.',
      examples: ['auto'],
    })
    .exactOptional(),
})

export type ClickStackPromqlSource = z.infer<typeof ClickStackPromqlSourceSchema>

export const ClickStackSourceSchema = z.xor([
  ClickStackLogSourceSchema,
  ClickStackTraceSourceSchema,
  ClickStackMetricSourceSchema,
  ClickStackSessionSourceSchema,
  ClickStackPromqlSourceSchema,
])

export type ClickStackSource = z.infer<typeof ClickStackSourceSchema>

export const ClickStackSlackWebhookSchema = z.object({
  id: z.string().meta({ description: 'Webhook ID', examples: ['507f1f77bcf86cd799439011'] }),
  name: z.string().meta({ description: 'Webhook name', examples: ['Production Alerts'] }),
  service: z.literal('slack').meta({ description: 'Webhook service type', examples: ['slack'] }),
  url: z
    .string()
    .meta({
      description: 'Slack incoming webhook URL',
      examples: ['https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Webhook description, shown in the UI',
      examples: ['Sends critical alerts to the #incidents channel'],
    })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last update timestamp', examples: ['2025-06-15T10:30:00.000Z'] }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00.000Z'] }),
})

export type ClickStackSlackWebhook = z.infer<typeof ClickStackSlackWebhookSchema>

export const ClickStackIncidentIOWebhookSchema = z.object({
  id: z.string().meta({ description: 'Webhook ID', examples: ['507f1f77bcf86cd799439012'] }),
  name: z.string().meta({ description: 'Webhook name', examples: ['Incident Response'] }),
  service: z
    .literal('incidentio')
    .meta({ description: 'Webhook service type', examples: ['incidentio'] }),
  url: z
    .string()
    .meta({
      description: 'incident.io alert event HTTP source URL',
      examples: ['https://api.incident.io/v2/alert_events/http/abc123'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Webhook description, shown in the UI',
      examples: ['Routes alerts to incident.io for on-call escalation'],
    })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last update timestamp', examples: ['2025-06-15T10:30:00.000Z'] }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00.000Z'] }),
})

export type ClickStackIncidentIOWebhook = z.infer<typeof ClickStackIncidentIOWebhookSchema>

export const ClickStackGenericWebhookSchema = z.object({
  id: z.string().meta({ description: 'Webhook ID', examples: ['507f1f77bcf86cd799439013'] }),
  name: z.string().meta({ description: 'Webhook name', examples: ['PagerDuty Integration'] }),
  service: z
    .literal('generic')
    .meta({ description: 'Webhook service type', examples: ['generic'] }),
  url: z
    .string()
    .meta({
      description: 'Webhook destination URL',
      examples: ['https://example.com/webhooks/alerts'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Webhook description, shown in the UI',
      examples: ['Forwards alert payloads to an external monitoring service'],
    })
    .exactOptional(),
  body: z
    .string()
    .meta({
      description: 'Optional request body template',
      examples: ['{"alert": "{{title}}", "severity": "{{level}}"}'],
    })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last update timestamp', examples: ['2025-06-15T10:30:00.000Z'] }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00.000Z'] }),
})

export type ClickStackGenericWebhook = z.infer<typeof ClickStackGenericWebhookSchema>

export const ClickStackSlackAPIWebhookSchema = z.object({
  id: z.string().meta({ description: 'Webhook ID', examples: ['65f5e4a3b9e77c001a789012'] }),
  name: z.string().meta({ description: 'Webhook name', examples: ['Slack Alerts'] }),
  service: z
    .literal('slack_api')
    .meta({ description: 'Webhook service type', examples: ['slack_api'] }),
  url: z
    .string()
    .meta({
      description: 'Slack API endpoint URL',
      examples: ['https://hooks.slack.com/services/T00/B00/xxxx'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Webhook description, shown in the UI',
      examples: ['Sends alerts to #engineering channel'],
    })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last update timestamp', examples: ['2025-01-15T12:00:00.000Z'] }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00.000Z'] }),
})

export type ClickStackSlackAPIWebhook = z.infer<typeof ClickStackSlackAPIWebhookSchema>

export const ClickStackPagerDutyAPIWebhookSchema = z.object({
  id: z.string().meta({ description: 'Webhook ID', examples: ['65f5e4a3b9e77c001a789013'] }),
  name: z.string().meta({ description: 'Webhook name', examples: ['PagerDuty Alerts'] }),
  service: z
    .literal('pagerduty_api')
    .meta({ description: 'Webhook service type', examples: ['pagerduty_api'] }),
  url: z
    .string()
    .meta({
      description: 'PagerDuty Events API endpoint URL',
      examples: ['https://events.pagerduty.com/v2/enqueue'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Webhook description, shown in the UI',
      examples: ['Sends critical alerts to PagerDuty'],
    })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last update timestamp', examples: ['2025-01-15T12:00:00.000Z'] }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00.000Z'] }),
})

export type ClickStackPagerDutyAPIWebhook = z.infer<typeof ClickStackPagerDutyAPIWebhookSchema>

export const ClickStackWebhookSchema = z.xor([
  ClickStackSlackWebhookSchema,
  ClickStackIncidentIOWebhookSchema,
  ClickStackGenericWebhookSchema,
  ClickStackSlackAPIWebhookSchema,
  ClickStackPagerDutyAPIWebhookSchema,
])

export type ClickStackWebhook = z.infer<typeof ClickStackWebhookSchema>

export const ClickStackWebhookInputHeadersSchema = z
  .looseObject({})
  .refine((val) =>
    Object.values(val).every((value) => z.string().max(4096).safeParse(value).success),
  )

export type ClickStackWebhookInputHeaders = z.infer<typeof ClickStackWebhookInputHeadersSchema>

export const ClickStackWebhookInputQueryParamsSchema = z
  .looseObject({})
  .refine((val) =>
    Object.values(val).every((value) => z.string().max(4096).safeParse(value).success),
  )

export type ClickStackWebhookInputQueryParams = z.infer<
  typeof ClickStackWebhookInputQueryParamsSchema
>

export const ClickStackWebhookInputSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'Webhook name. Must be unique per service within the team.',
      examples: ['Production Alerts'],
    }),
  service: z
    .enum(['slack', 'incidentio', 'generic'])
    .meta({ description: 'Webhook service type.', examples: ['slack'] }),
  url: z
    .string()
    .meta({
      description: 'Webhook destination URL.',
      examples: ['https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX'],
    }),
  description: z
    .string()
    .meta({
      description: 'Webhook description, shown in the UI.',
      examples: ['Sends critical alerts to the #incidents channel'],
    })
    .exactOptional(),
  body: z
    .string()
    .meta({
      description:
        'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
      examples: ['{"alert": "{{title}}", "severity": "{{level}}"}'],
    })
    .exactOptional(),
  headers: ClickStackWebhookInputHeadersSchema.exactOptional(),
  queryParams: ClickStackWebhookInputQueryParamsSchema.exactOptional(),
})

export type ClickStackWebhookInput = z.infer<typeof ClickStackWebhookInputSchema>

export const ClickStackSilenceAlertRequestSchema = z.object({
  mutedUntil: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'ISO 8601 timestamp, in the future, until which the alert is silenced.',
      examples: ['2026-01-01T00:00:00.000Z'],
    }),
})

export type ClickStackSilenceAlertRequest = z.infer<typeof ClickStackSilenceAlertRequestSchema>

export const ClickStackValidateWebhookResponseErrorsItemSchema = z.object({
  path: z
    .string()
    .meta({ description: 'Dot-separated field path, or empty string for top-level errors.' }),
  message: z.string().meta({ description: 'Human-readable error description.' }),
})

export type ClickStackValidateWebhookResponseErrorsItem = z.infer<
  typeof ClickStackValidateWebhookResponseErrorsItemSchema
>

export const ClickStackValidateWebhookResponseNormalizedSchema = z.object({})

export type ClickStackValidateWebhookResponseNormalized = z.infer<
  typeof ClickStackValidateWebhookResponseNormalizedSchema
>

export const ClickStackValidateWebhookResponseSchema = z.object({
  valid: z.boolean().meta({ description: 'True when the body passes all validation rules.' }),
  errors: z
    .array(ClickStackValidateWebhookResponseErrorsItemSchema)
    .meta({ description: 'Validation errors. Empty when valid is true.' }),
  normalized: z.xor([ClickStackValidateWebhookResponseNormalizedSchema, z.null()]),
})

export type ClickStackValidateWebhookResponse = z.infer<
  typeof ClickStackValidateWebhookResponseSchema
>

export const AssignedRoleSchema = z.object({
  roleId: z.uuid().meta({ description: 'Unique identifier of the role' }).exactOptional(),
  roleName: z.string().meta({ description: 'Human-readable name of the role' }).exactOptional(),
  roleType: z
    .enum(['system', 'custom'])
    .meta({ description: 'Type of role: system (predefined) or custom (organization-defined)' })
    .exactOptional(),
})

export type AssignedRole = z.infer<typeof AssignedRoleSchema>

export const MemberSchema = z.object({
  userId: z
    .string()
    .meta({
      description:
        'Unique user ID. If a user is a member in multiple organizations this ID will stay the same.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the member as set a personal user profile.' })
    .exactOptional(),
  email: z
    .email()
    .meta({ description: 'Email of the member as set in personal user profile.' })
    .exactOptional(),
  role: z
    .enum(['admin', 'developer'])
    .meta({
      description:
        'DEPRECATED. Use `assignedRoles` instead. Role of the member in the organization. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.',
      deprecated: true,
    })
    .exactOptional(),
  joinedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp the member joined the organization. ISO-8601.' })
    .exactOptional(),
  assignedRoles: z
    .array(AssignedRoleSchema)
    .meta({ description: 'Custom roles and System roles assigned to this member' })
    .exactOptional(),
})

export type Member = z.infer<typeof MemberSchema>

export const InvitationSchema = z.object({
  role: z
    .enum(['admin', 'developer'])
    .meta({
      description:
        'DEPRECATED. Use `assignedRoles` instead. Role of the invited user in the organization. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect the role assignment that will be applied.',
      deprecated: true,
    })
    .exactOptional(),
  id: z.uuid().meta({ description: 'Unique invitation ID.' }).exactOptional(),
  email: z
    .email()
    .meta({
      description:
        'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
    })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Invitation creation timestamp. ISO-8601.' })
    .exactOptional(),
  expireAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp the invitation expires. ISO-8601.' })
    .exactOptional(),
  assignedRoles: z
    .array(AssignedRoleSchema)
    .meta({
      description:
        'Custom roles and System roles that will be assigned to the user when they accept the invitation',
    })
    .exactOptional(),
})

export type Invitation = z.infer<typeof InvitationSchema>

export const LicenseSchema = z.object({
  id: z.uuid().meta({ description: 'Unique license ID.' }).exactOptional(),
  name: z.string().meta({ description: 'User-provided name for the license.' }).exactOptional(),
  expiration: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "Expiration timestamp, inherited from the organization's licensing terms. Absent when the organization has no licensing terms configured. ISO-8601.",
    })
    .exactOptional(),
  memory: z.string().meta({ description: 'Memory reserved for license.' }).exactOptional(),
  environmentFingerprint: z
    .string()
    .meta({ description: 'Environment fingerprint generated by private infrastructure.' })
    .exactOptional(),
})

export type License = z.infer<typeof LicenseSchema>

export const ScimEnterpriseManagerSchema = z.object({
  value: z
    .string()
    .meta({ description: "The id of the SCIM resource representing the user's manager." })
    .exactOptional(),
  displayName: z
    .string()
    .meta({ description: "The displayName of the user's manager." })
    .exactOptional(),
})

export type ScimEnterpriseManager = z.infer<typeof ScimEnterpriseManagerSchema>

export const ScimEnterpriseUserSchema = z.object({
  employeeNumber: z
    .string()
    .meta({
      description:
        'Numeric or alphanumeric identifier assigned to a person, typically based on order of hire or association with an organization.',
    })
    .exactOptional(),
  costCenter: z
    .string()
    .meta({ description: 'Identifies the name of a cost center.' })
    .exactOptional(),
  organization: z
    .string()
    .meta({ description: 'Identifies the name of an organization.' })
    .exactOptional(),
  division: z.string().meta({ description: 'Identifies the name of a division.' }).exactOptional(),
  department: z
    .string()
    .meta({ description: 'Identifies the name of a department.' })
    .exactOptional(),
  manager: ScimEnterpriseManagerSchema.exactOptional(),
})

export type ScimEnterpriseUser = z.infer<typeof ScimEnterpriseUserSchema>

export const ScimUserNameSchema = z.object({
  formatted: z
    .string()
    .meta({ description: 'The full name, including all middle names, titles, and suffixes.' })
    .exactOptional(),
  familyName: z.string().meta({ description: 'The family name of the User.' }).exactOptional(),
  givenName: z.string().meta({ description: 'The given name of the User.' }).exactOptional(),
  middleName: z.string().meta({ description: 'The middle name(s) of the User.' }).exactOptional(),
  honorificPrefix: z
    .string()
    .meta({ description: 'The honorific prefix(es) of the User, or title in some cultures.' })
    .exactOptional(),
  honorificSuffix: z
    .string()
    .meta({ description: 'The honorific suffix(es) of the User.' })
    .exactOptional(),
})

export type ScimUserName = z.infer<typeof ScimUserNameSchema>

export const ScimUserEmailSchema = z.object({
  value: z.email().meta({ description: 'Email address value.' }),
  type: z.string().meta({ description: 'Type of email (e.g., "work", "home").' }).exactOptional(),
  primary: z
    .boolean()
    .meta({ description: 'A Boolean value indicating the primary email address.' })
    .exactOptional(),
})

export type ScimUserEmail = z.infer<typeof ScimUserEmailSchema>

export const ScimUserMetaSchema = z.object({
  resourceType: z.string().meta({ description: 'The name of the resource type of the resource.' }),
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The DateTime the Resource was added to the Service Provider.' }),
  lastModified: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The most recent DateTime the details of this Resource were updated.' }),
  location: z
    .string()
    .meta({ description: 'The URI of the resource being returned.' })
    .exactOptional(),
})

export type ScimUserMeta = z.infer<typeof ScimUserMetaSchema>

export const ScimUserGroupSchema = z.object({
  value: z.string().meta({ description: 'The identifier of the group.' }).exactOptional(),
  display: z.string().meta({ description: 'A human-readable name for the group.' }).exactOptional(),
  type: z
    .string()
    .meta({
      description: 'A label indicating the attribute\'s function (e.g., "direct" or "indirect").',
    })
    .exactOptional(),
})

export type ScimUserGroup = z.infer<typeof ScimUserGroupSchema>

export const ScimUserRoleSchema = z.object({
  value: z
    .string()
    .meta({
      description:
        'The value of a role; a string or label representing a collection of entitlements. No canonical types.',
    })
    .exactOptional(),
  display: z
    .string()
    .meta({ description: 'A human-readable name, primarily used for display purposes.' })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: "A label indicating the attribute's function." })
    .exactOptional(),
  primary: z
    .boolean()
    .meta({ description: 'A Boolean value indicating the primary or preferred role.' })
    .exactOptional(),
})

export type ScimUserRole = z.infer<typeof ScimUserRoleSchema>

export const ScimUserEntitlementSchema = z.object({
  value: z.string().meta({ description: 'The value of an entitlement.' }).exactOptional(),
  display: z
    .string()
    .meta({ description: 'A human-readable name for the entitlement.' })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: "A label indicating the attribute's function." })
    .exactOptional(),
  primary: z
    .boolean()
    .meta({ description: 'A Boolean value indicating the primary entitlement.' })
    .exactOptional(),
})

export type ScimUserEntitlement = z.infer<typeof ScimUserEntitlementSchema>

export const ScimUserPhoneNumberSchema = z.object({
  value: z.string().meta({ description: 'Phone number value.' }).exactOptional(),
  type: z
    .string()
    .meta({ description: 'Type of phone number (e.g., "work", "home", "mobile").' })
    .exactOptional(),
  primary: z
    .boolean()
    .meta({ description: 'A Boolean value indicating the preferred phone number.' })
    .exactOptional(),
})

export type ScimUserPhoneNumber = z.infer<typeof ScimUserPhoneNumberSchema>

export const ScimUserImSchema = z.object({
  value: z.string().meta({ description: 'Instant messaging address.' }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Type of IM address (e.g., "aim", "gtalk", "icq", "xmpp", "msn", "skype", "qq").',
    })
    .exactOptional(),
  primary: z
    .boolean()
    .meta({ description: 'A Boolean value indicating the preferred IM address.' })
    .exactOptional(),
})

export type ScimUserIm = z.infer<typeof ScimUserImSchema>

export const ScimUserPhotoSchema = z.object({
  value: z.string().meta({ description: 'URL of a photo of the User.' }).exactOptional(),
  type: z
    .string()
    .meta({ description: 'Type of photo (e.g., "photo", "thumbnail").' })
    .exactOptional(),
  primary: z
    .boolean()
    .meta({ description: 'A Boolean value indicating the preferred photo.' })
    .exactOptional(),
})

export type ScimUserPhoto = z.infer<typeof ScimUserPhotoSchema>

export const ScimUserAddressSchema = z.object({
  formatted: z
    .string()
    .meta({
      description: 'The full mailing address, formatted for display or use with a mailing label.',
    })
    .exactOptional(),
  streetAddress: z
    .string()
    .meta({ description: 'The full street address component.' })
    .exactOptional(),
  locality: z.string().meta({ description: 'The city or locality component.' }).exactOptional(),
  region: z.string().meta({ description: 'The state or region component.' }).exactOptional(),
  postalCode: z
    .string()
    .meta({ description: 'The zip code or postal code component.' })
    .exactOptional(),
  country: z.string().meta({ description: 'The country name component.' }).exactOptional(),
  type: z
    .string()
    .meta({ description: 'Type of address (e.g., "work", "home", "other").' })
    .exactOptional(),
  primary: z
    .boolean()
    .meta({ description: 'A Boolean value indicating the preferred mailing address.' })
    .exactOptional(),
})

export type ScimUserAddress = z.infer<typeof ScimUserAddressSchema>

export const ScimX509CertificateSchema = z.object({
  value: z.string().meta({ description: 'The value of a X.509 certificate.' }).exactOptional(),
})

export type ScimX509Certificate = z.infer<typeof ScimX509CertificateSchema>

export const ScimUserSchema = z.object({
  schemas: z
    .array(z.string())
    .meta({
      description:
        'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
      examples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
    }),
  id: z
    .string()
    .meta({
      description: 'Unique identifier for the SCIM resource. Returned by the server.',
      examples: ['samlp|b7a3c2d1-4e5f-6a7b-8c9d-0e1f2a3b4c5d|user@example.com'],
    }),
  externalId: z
    .string()
    .meta({
      description:
        'A String that is an identifier for the resource as defined by the provisioning client.',
      examples: ['ext-user-001'],
    })
    .exactOptional(),
  userName: z
    .string()
    .meta({
      description:
        'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
      examples: ['user@example.com'],
    }),
  name: ScimUserNameSchema,
  displayName: z
    .string()
    .meta({ description: 'The name of the User, suitable for display to end-users.' })
    .exactOptional(),
  nickName: z
    .string()
    .meta({ description: 'The casual way to address the user in real life.' })
    .exactOptional(),
  profileUrl: z
    .string()
    .meta({
      description:
        "A fully qualified URL pointing to a page representing the User's online profile.",
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The User\'s title, such as "Vice President".' })
    .exactOptional(),
  userType: z
    .string()
    .meta({ description: 'Identifies the relationship between the organization and the user.' })
    .exactOptional(),
  preferredLanguage: z
    .string()
    .meta({
      description: 'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
    })
    .exactOptional(),
  locale: z
    .string()
    .meta({
      description:
        'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
    })
    .exactOptional(),
  timezone: z
    .string()
    .meta({
      description:
        'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
    })
    .exactOptional(),
  active: z
    .boolean()
    .meta({ description: "A Boolean value indicating the User's administrative status." }),
  emails: z.array(ScimUserEmailSchema).meta({ description: 'Email addresses for the user.' }),
  phoneNumbers: z
    .array(ScimUserPhoneNumberSchema)
    .meta({ description: 'Phone numbers for the User.' })
    .exactOptional(),
  ims: z
    .array(ScimUserImSchema)
    .meta({ description: 'Instant messaging addresses for the User.' })
    .exactOptional(),
  photos: z
    .array(ScimUserPhotoSchema)
    .meta({ description: 'URLs of photos of the User.' })
    .exactOptional(),
  addresses: z
    .array(ScimUserAddressSchema)
    .meta({ description: 'Physical mailing addresses for the User.' })
    .exactOptional(),
  groups: z
    .array(ScimUserGroupSchema)
    .meta({
      description:
        'A list of groups to which the user belongs, either through direct membership, through nested groups, or dynamically calculated.',
    })
    .exactOptional(),
  entitlements: z
    .array(ScimUserEntitlementSchema)
    .meta({
      description: 'A list of entitlements for the user that represent a thing the user has.',
    })
    .exactOptional(),
  roles: z
    .array(ScimUserRoleSchema)
    .meta({
      description:
        'A list of roles for the user that collectively represent who the user is, e.g. "Student", "Faculty". No vocabulary or syntax is specified; role value is a string or label representing a collection of entitlements. RFC 7643.',
    })
    .exactOptional(),
  x509Certificates: z
    .array(ScimX509CertificateSchema)
    .meta({ description: 'A list of certificates issued to the User.' })
    .exactOptional(),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
    ScimEnterpriseUserSchema.exactOptional(),
  meta: ScimUserMetaSchema,
})

export type ScimUser = z.infer<typeof ScimUserSchema>

export const ScimUserPostRequestSchema = z.object({
  schemas: z
    .array(z.string())
    .meta({
      description:
        'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
      examples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
    }),
  id: z
    .string()
    .meta({ description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.' })
    .exactOptional(),
  meta: ScimUserMetaSchema.exactOptional(),
  userName: z
    .string()
    .meta({
      description:
        'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
      examples: ['user@example.com'],
    }),
  externalId: z
    .string()
    .meta({
      description:
        'A String that is an identifier for the resource as defined by the provisioning client.',
      examples: ['ext-user-001'],
    })
    .exactOptional(),
  name: ScimUserNameSchema.exactOptional(),
  displayName: z
    .string()
    .meta({ description: 'The name of the User, suitable for display to end-users.' })
    .exactOptional(),
  nickName: z
    .string()
    .meta({ description: 'The casual way to address the user in real life.' })
    .exactOptional(),
  profileUrl: z
    .string()
    .meta({
      description:
        "A fully qualified URL pointing to a page representing the User's online profile.",
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The User\'s title, such as "Vice President".' })
    .exactOptional(),
  userType: z
    .string()
    .meta({ description: 'Identifies the relationship between the organization and the user.' })
    .exactOptional(),
  preferredLanguage: z
    .string()
    .meta({
      description: 'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
    })
    .exactOptional(),
  locale: z
    .string()
    .meta({
      description:
        'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
    })
    .exactOptional(),
  timezone: z
    .string()
    .meta({
      description:
        'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
    })
    .exactOptional(),
  active: z
    .boolean()
    .meta({
      description:
        "A Boolean value indicating the User's administrative status. Defaults to true if not specified.",
    })
    .exactOptional(),
  password: z
    .string()
    .meta({
      description: "The User's cleartext password. Write-only; never returned in responses.",
    })
    .exactOptional(),
  emails: z.array(ScimUserEmailSchema).meta({ description: 'Email addresses for the user.' }),
  phoneNumbers: z
    .array(ScimUserPhoneNumberSchema)
    .meta({ description: 'Phone numbers for the User.' })
    .exactOptional(),
  ims: z
    .array(ScimUserImSchema)
    .meta({ description: 'Instant messaging addresses for the User.' })
    .exactOptional(),
  photos: z
    .array(ScimUserPhotoSchema)
    .meta({ description: 'URLs of photos of the User.' })
    .exactOptional(),
  addresses: z
    .array(ScimUserAddressSchema)
    .meta({ description: 'Physical mailing addresses for the User.' })
    .exactOptional(),
  groups: z
    .array(ScimUserGroupSchema)
    .meta({
      description:
        'A list of groups to which the user belongs. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    })
    .exactOptional(),
  entitlements: z
    .array(ScimUserEntitlementSchema)
    .meta({
      description: 'A list of entitlements for the user that represent a thing the user has.',
    })
    .exactOptional(),
  roles: z
    .array(ScimUserRoleSchema)
    .meta({
      description:
        'A list of roles for the user. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    })
    .exactOptional(),
  x509Certificates: z
    .array(ScimX509CertificateSchema)
    .meta({ description: 'A list of certificates issued to the User.' })
    .exactOptional(),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
    ScimEnterpriseUserSchema.exactOptional(),
})

export type ScimUserPostRequest = z.infer<typeof ScimUserPostRequestSchema>

export const ScimListResponseSchema = z.object({
  schemas: z
    .array(z.string())
    .meta({ description: 'Must be ["urn:ietf:params:scim:api:messages:2.0:ListResponse"].' }),
  totalResults: z.int().meta({ description: 'Total number of results matching the query.' }),
  startIndex: z
    .int()
    .meta({ description: '1-based index of the first result in the current set.' }),
  itemsPerPage: z.int().meta({ description: 'Number of resources returned in this response.' }),
  Resources: z.array(ScimUserSchema).meta({ description: 'Array of SCIM User resources.' }),
})

export type ScimListResponse = z.infer<typeof ScimListResponseSchema>

export const ScimPatchOperationSchema = z.object({
  op: z
    .enum(['add', 'replace', 'remove'])
    .meta({ description: 'The operation to perform.', examples: ['replace'] }),
  path: z
    .string()
    .meta({ description: 'Target attribute path (e.g. "active", "userName").' })
    .exactOptional(),
  value: z.string().meta({ description: 'New value for the attribute.' }).exactOptional(),
})

export type ScimPatchOperation = z.infer<typeof ScimPatchOperationSchema>

export const ScimGroupMetaSchema = z.object({
  resourceType: z.string().meta({ description: 'Always "Group".' }),
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'DateTime the Group was created.' }),
  lastModified: z.iso
    .datetime({ offset: true })
    .meta({ description: 'DateTime the Group was last modified.' }),
  location: z.string().meta({ description: 'The URI of this Group resource.' }).exactOptional(),
})

export type ScimGroupMeta = z.infer<typeof ScimGroupMetaSchema>

export const ScimPatchOpSchema = z.object({
  schemas: z
    .array(z.string())
    .meta({ description: 'Must include "urn:ietf:params:scim:api:messages:2.0:PatchOp".' }),
  Operations: z
    .array(ScimPatchOperationSchema)
    .meta({ description: 'List of PATCH operations to apply.' }),
  id: z
    .string()
    .meta({ description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.' })
    .exactOptional(),
  meta: z
    .xor([ScimUserMetaSchema, ScimGroupMetaSchema])
    .meta({ description: 'Server-assigned metadata echoed back by the IdP. Ignored on write.' })
    .exactOptional(),
})

export type ScimPatchOp = z.infer<typeof ScimPatchOpSchema>

export const ScimUserPutRequestSchema = z.object({
  schemas: z
    .array(z.string())
    .meta({
      description:
        'SCIM schemas URIs. Should include "urn:ietf:params:scim:schemas:core:2.0:User".',
      examples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
    }),
  id: z
    .string()
    .meta({ description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.' })
    .exactOptional(),
  meta: ScimUserMetaSchema.exactOptional(),
  userName: z
    .string()
    .meta({
      description:
        'Unique identifier for the User, typically used by the user to directly authenticate to the service provider.',
      examples: ['user@example.com'],
    }),
  externalId: z
    .string()
    .meta({
      description:
        'A String that is an identifier for the resource as defined by the provisioning client.',
      examples: ['ext-user-001'],
    })
    .exactOptional(),
  name: ScimUserNameSchema.exactOptional(),
  displayName: z
    .string()
    .meta({ description: 'The name of the User, suitable for display to end-users.' })
    .exactOptional(),
  nickName: z
    .string()
    .meta({ description: 'The casual way to address the user in real life.' })
    .exactOptional(),
  profileUrl: z
    .string()
    .meta({
      description:
        "A fully qualified URL pointing to a page representing the User's online profile.",
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The User\'s title, such as "Vice President".' })
    .exactOptional(),
  userType: z
    .string()
    .meta({ description: 'Identifies the relationship between the organization and the user.' })
    .exactOptional(),
  preferredLanguage: z
    .string()
    .meta({
      description: 'Indicates the User\'s preferred written or spoken language (e.g., "en-US").',
    })
    .exactOptional(),
  locale: z
    .string()
    .meta({
      description:
        'Used to indicate the User\'s default location for localizing items such as currency, date time format, or numerical representations (e.g., "en-US").',
    })
    .exactOptional(),
  timezone: z
    .string()
    .meta({
      description:
        'The User\'s time zone in the "Olson" time zone database format (e.g., "America/Los_Angeles").',
    })
    .exactOptional(),
  active: z
    .boolean()
    .meta({
      description:
        "A Boolean value indicating the User's administrative status. Defaults to true if not specified.",
    })
    .exactOptional(),
  password: z
    .string()
    .meta({
      description: "The User's cleartext password. Write-only; never returned in responses.",
    })
    .exactOptional(),
  emails: z.array(ScimUserEmailSchema).meta({ description: 'Email addresses for the user.' }),
  phoneNumbers: z
    .array(ScimUserPhoneNumberSchema)
    .meta({ description: 'Phone numbers for the User.' })
    .exactOptional(),
  ims: z
    .array(ScimUserImSchema)
    .meta({ description: 'Instant messaging addresses for the User.' })
    .exactOptional(),
  photos: z
    .array(ScimUserPhotoSchema)
    .meta({ description: 'URLs of photos of the User.' })
    .exactOptional(),
  addresses: z
    .array(ScimUserAddressSchema)
    .meta({ description: 'Physical mailing addresses for the User.' })
    .exactOptional(),
  groups: z
    .array(ScimUserGroupSchema)
    .meta({
      description:
        'A list of groups to which the user belongs. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    })
    .exactOptional(),
  entitlements: z
    .array(ScimUserEntitlementSchema)
    .meta({
      description: 'A list of entitlements for the user that represent a thing the user has.',
    })
    .exactOptional(),
  roles: z
    .array(ScimUserRoleSchema)
    .meta({
      description:
        'A list of roles for the user. Read-only; ignored on write. Membership is managed via the Groups endpoints.',
    })
    .exactOptional(),
  x509Certificates: z
    .array(ScimX509CertificateSchema)
    .meta({ description: 'A list of certificates issued to the User.' })
    .exactOptional(),
  'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User':
    ScimEnterpriseUserSchema.exactOptional(),
})

export type ScimUserPutRequest = z.infer<typeof ScimUserPutRequestSchema>

export const ScimGroupMemberSchema = z.object({
  value: z.string().meta({ description: 'The identifier of the member (user ID).' }),
  display: z
    .string()
    .meta({ description: 'A human-readable name for the member.' })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'Indicates the type of resource, typically "User".' })
    .exactOptional(),
})

export type ScimGroupMember = z.infer<typeof ScimGroupMemberSchema>

export const ScimGroupSchema = z.object({
  schemas: z
    .array(z.string())
    .meta({
      description: 'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
      examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']],
    }),
  id: z.uuid().meta({ description: 'Unique identifier for this Group (corresponds to Role ID).' }),
  externalId: z
    .string()
    .meta({ description: 'Identifier for the resource as defined by the provisioning client.' })
    .exactOptional(),
  displayName: z
    .string()
    .meta({ description: 'Human-readable name for the Group. Maps to Role name.' }),
  members: z
    .array(ScimGroupMemberSchema)
    .meta({ description: 'Members of the Group.' })
    .exactOptional(),
  meta: ScimGroupMetaSchema,
})

export type ScimGroup = z.infer<typeof ScimGroupSchema>

export const ScimGroupPostRequestSchema = z.object({
  schemas: z
    .array(z.string())
    .meta({
      description: 'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
      examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']],
    }),
  externalId: z
    .string()
    .meta({ description: 'Identifier for the resource as defined by the provisioning client.' })
    .exactOptional(),
  displayName: z
    .string()
    .meta({ description: 'Human-readable name for the Group. Maps to Role name.' }),
  members: z
    .array(ScimGroupMemberSchema)
    .meta({ description: 'Members of the Group.' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.' })
    .exactOptional(),
  meta: ScimGroupMetaSchema.exactOptional(),
})

export type ScimGroupPostRequest = z.infer<typeof ScimGroupPostRequestSchema>

export const ScimGroupPutRequestSchema = z.object({
  schemas: z
    .array(z.string())
    .meta({
      description: 'SCIM schema URIs. Must include "urn:ietf:params:scim:schemas:core:2.0:Group".',
      examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']],
    }),
  externalId: z
    .string()
    .meta({ description: 'Identifier for the resource as defined by the provisioning client.' })
    .exactOptional(),
  displayName: z
    .string()
    .meta({ description: 'Human-readable name for the Group. Maps to Role name.' }),
  members: z
    .array(ScimGroupMemberSchema)
    .meta({ description: 'Members of the Group.' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Server-assigned resource ID echoed back by the IdP. Ignored on write.' })
    .exactOptional(),
  meta: ScimGroupMetaSchema.exactOptional(),
})

export type ScimGroupPutRequest = z.infer<typeof ScimGroupPutRequestSchema>

export const ScimGroupListResponseSchema = z.object({
  schemas: z
    .array(z.string())
    .meta({ description: 'Must be ["urn:ietf:params:scim:api:messages:2.0:ListResponse"].' }),
  totalResults: z.int().meta({ description: 'Total number of Groups matching the query.' }),
  startIndex: z
    .int()
    .meta({ description: '1-based index of the first result in the current set.' }),
  itemsPerPage: z.int().meta({ description: 'Number of resources returned in this response.' }),
  Resources: z.array(ScimGroupSchema).meta({ description: 'Array of SCIM Group resources.' }),
})

export type ScimGroupListResponse = z.infer<typeof ScimGroupListResponseSchema>

export const ScimBooleanFeatureSchema = z.object({
  supported: z.boolean().meta({ description: 'Whether the feature is supported.' }),
})

export type ScimBooleanFeature = z.infer<typeof ScimBooleanFeatureSchema>

export const ScimServiceProviderConfigPatchSchema = z.object({
  supported: z.boolean().meta({ description: 'Whether PATCH is supported.' }),
})

export type ScimServiceProviderConfigPatch = z.infer<typeof ScimServiceProviderConfigPatchSchema>

export const ScimServiceProviderConfigBulkSchema = z.object({
  supported: z.boolean().meta({ description: 'Whether bulk operations are supported.' }),
  maxOperations: z.int().meta({ description: 'Maximum number of bulk operations per request.' }),
  maxPayloadSize: z.int().meta({ description: 'Maximum payload size for bulk requests in bytes.' }),
})

export type ScimServiceProviderConfigBulk = z.infer<typeof ScimServiceProviderConfigBulkSchema>

export const ScimServiceProviderConfigFilterSchema = z.object({
  supported: z.boolean().meta({ description: 'Whether filter is supported.' }),
  maxResults: z.int().meta({ description: 'Maximum number of results per filter query.' }),
})

export type ScimServiceProviderConfigFilter = z.infer<typeof ScimServiceProviderConfigFilterSchema>

export const ScimAuthenticationSchemeSchema = z.object({
  type: z
    .string()
    .meta({
      description: 'The authentication scheme type (e.g., "httpbasic", "oauthbearertoken").',
    }),
  name: z.string().meta({ description: 'The common authentication scheme name.' }),
  description: z.string().meta({ description: 'A description of the authentication scheme.' }),
  specUri: z
    .string()
    .meta({ description: 'An HTTP-addressable URL pointing to the scheme specification.' })
    .exactOptional(),
  primary: z
    .boolean()
    .meta({ description: 'A Boolean value indicating the primary authentication scheme.' })
    .exactOptional(),
})

export type ScimAuthenticationScheme = z.infer<typeof ScimAuthenticationSchemeSchema>

export const ScimServiceProviderConfigMetaSchema = z.object({
  resourceType: z.string().meta({ description: 'The resource type of this resource.' }),
  location: z.string().meta({ description: 'The URI of this resource.' }),
})

export type ScimServiceProviderConfigMeta = z.infer<typeof ScimServiceProviderConfigMetaSchema>

export const ScimServiceProviderConfigSchema = z.object({
  schemas: z.array(z.string()).meta({ description: 'SCIM schema URIs.' }),
  documentationUri: z
    .string()
    .meta({ description: 'URI of the service documentation.' })
    .exactOptional(),
  patch: ScimServiceProviderConfigPatchSchema,
  bulk: ScimServiceProviderConfigBulkSchema,
  filter: ScimServiceProviderConfigFilterSchema,
  changePassword: ScimBooleanFeatureSchema,
  sort: ScimBooleanFeatureSchema,
  etag: ScimBooleanFeatureSchema,
  authenticationSchemes: z
    .array(ScimAuthenticationSchemeSchema)
    .meta({ description: 'Supported authentication schemes.' }),
  meta: ScimServiceProviderConfigMetaSchema,
})

export type ScimServiceProviderConfig = z.infer<typeof ScimServiceProviderConfigSchema>

export const ScimSchemaExtensionSchema = z.object({
  schema: z.string().meta({ description: 'The URI of a schema extension.' }),
  required: z.boolean().meta({ description: 'Whether the schema extension is required.' }),
})

export type ScimSchemaExtension = z.infer<typeof ScimSchemaExtensionSchema>

export const ScimResourceTypeMetaSchema = z.object({
  resourceType: z.string().meta({ description: 'The resource type.' }),
  location: z.string().meta({ description: 'The URI of this resource.' }),
})

export type ScimResourceTypeMeta = z.infer<typeof ScimResourceTypeMetaSchema>

export const ScimResourceTypeSchema = z.object({
  schemas: z.array(z.string()).meta({ description: 'SCIM schema URIs.' }),
  id: z.string().meta({ description: 'The resource type ID.' }),
  name: z.string().meta({ description: 'The resource type name.' }),
  endpoint: z.string().meta({ description: 'The endpoint path for this resource type.' }),
  description: z.string().meta({ description: 'A description of the resource type.' }),
  schema: z.string().meta({ description: 'The primary schema URI for this resource type.' }),
  schemaExtensions: z
    .array(ScimSchemaExtensionSchema)
    .meta({ description: 'Optional schema extensions for this resource type.' }),
  meta: ScimResourceTypeMetaSchema,
})

export type ScimResourceType = z.infer<typeof ScimResourceTypeSchema>

export const ScimResourceTypeListResponseSchema = z.object({
  schemas: z.array(z.string()).meta({ description: 'SCIM schema URIs.' }),
  totalResults: z.int().meta({ description: 'Total number of resource types.' }),
  itemsPerPage: z.int().meta({ description: 'Number of resources per page.' }),
  startIndex: z.int().meta({ description: '1-based start index.' }),
  Resources: z
    .array(ScimResourceTypeSchema)
    .meta({ description: 'Array of resource type definitions.' }),
})

export type ScimResourceTypeListResponse = z.infer<typeof ScimResourceTypeListResponseSchema>

export const ScimSchemaMetaSchema = z.object({
  resourceType: z.string().meta({ description: 'The resource type.' }),
  location: z.string().meta({ description: 'The URI of this schema.' }),
})

export type ScimSchemaMeta = z.infer<typeof ScimSchemaMetaSchema>

type ScimSchemaAttributeType = {
  name: string
  type: string
  subAttributes?: ScimSchemaAttributeType[]
  multiValued: boolean
  description: string
  required: boolean
  caseExact?: boolean
  mutability: string
  returned: string
  uniqueness?: string
  referenceTypes?: string[]
  canonicalValues?: string[]
}

export const ScimSchemaAttributeSchema: z.ZodType<ScimSchemaAttributeType> = z.object({
  name: z.string().meta({ description: 'The attribute name.' }),
  type: z
    .string()
    .meta({ description: 'The attribute type (e.g., "string", "boolean", "complex").' }),
  subAttributes: z
    .array(z.lazy(() => ScimSchemaAttributeSchema))
    .meta({ description: 'Sub-attributes for complex attributes.' })
    .exactOptional(),
  multiValued: z.boolean().meta({ description: 'Whether the attribute can have multiple values.' }),
  description: z.string().meta({ description: 'A human-readable description of the attribute.' }),
  required: z.boolean().meta({ description: 'Whether the attribute is required.' }),
  caseExact: z
    .boolean()
    .meta({ description: 'Whether the string attribute is case sensitive.' })
    .exactOptional(),
  mutability: z
    .string()
    .meta({
      description: 'The circumstances under which the value of the attribute can be (re)defined.',
    }),
  returned: z
    .string()
    .meta({
      description: 'The circumstances under which an attribute and associated values are returned.',
    }),
  uniqueness: z
    .string()
    .meta({ description: 'How the service provider enforces uniqueness of attribute values.' })
    .exactOptional(),
  referenceTypes: z
    .array(z.string())
    .meta({ description: 'A multi-valued array of JSON strings.' })
    .exactOptional(),
  canonicalValues: z
    .array(z.string())
    .meta({ description: 'A collection of suggested canonical values that MAY be used.' })
    .exactOptional(),
})

export type ScimSchemaAttribute = z.infer<typeof ScimSchemaAttributeSchema>

export const ScimSchemaSchema = z.object({
  schemas: z.array(z.string()).meta({ description: 'SCIM schema URIs.' }),
  id: z.string().meta({ description: 'The unique URI of the schema.' }),
  name: z.string().meta({ description: 'The schema name.' }),
  description: z.string().meta({ description: 'A description of the schema.' }),
  attributes: z
    .array(ScimSchemaAttributeSchema)
    .meta({ description: 'Service provider attributes comprising the schema.' }),
  meta: ScimSchemaMetaSchema,
})

export type ScimSchema = z.infer<typeof ScimSchemaSchema>

export const ScimSchemaListResponseSchema = z.object({
  schemas: z.array(z.string()).meta({ description: 'SCIM schema URIs.' }),
  totalResults: z.int().meta({ description: 'Total number of schemas.' }),
  itemsPerPage: z.int().meta({ description: 'Number of schemas per page.' }),
  startIndex: z.int().meta({ description: '1-based start index.' }),
  Resources: z.array(ScimSchemaSchema).meta({ description: 'Array of schema definitions.' }),
})

export type ScimSchemaListResponse = z.infer<typeof ScimSchemaListResponseSchema>

export const ApiKeySchema = z.object({
  id: z.uuid().meta({ description: 'Unique API key ID.' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the key' }).exactOptional(),
  state: z
    .enum(['enabled', 'disabled'])
    .meta({ description: "State of the key: 'enabled', 'disabled'." })
    .exactOptional(),
  roles: z
    .array(z.enum(['admin', 'developer', 'query_endpoints']))
    .meta({
      description:
        'DEPRECATED. Use `assignedRoles` instead. List of roles assigned to the key. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.',
      deprecated: true,
    })
    .exactOptional(),
  assignedRoles: z
    .array(AssignedRoleSchema)
    .meta({ description: 'Custom roles and System roles assigned to this API key' })
    .exactOptional(),
  keySuffix: z.string().meta({ description: 'Last 4 letters of the key.' }).exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp the key was created. ISO-8601.' })
    .exactOptional(),
  expireAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
    })
    .exactOptional(),
  usedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Timestamp the key was used last time, with one-minute precision. If not present the key was never used. ISO-8601.',
    })
    .exactOptional(),
  ipAccessList: z
    .array(IpAccessListEntrySchema)
    .meta({ description: 'List of IP addresses allowed to access the API using this key' })
    .exactOptional(),
})

export type ApiKey = z.infer<typeof ApiKeySchema>

export const ApiKeyHashDataSchema = z.object({
  keyIdHash: z.string().meta({ description: 'Hash of the key ID. ' }).exactOptional(),
  keyIdSuffix: z
    .string()
    .meta({
      description:
        'Last 4 digits of the key ID. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
    })
    .exactOptional(),
  keySecretHash: z
    .string()
    .meta({
      description:
        'Hash of the key secret. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
    })
    .exactOptional(),
})

export type ApiKeyHashData = z.infer<typeof ApiKeyHashDataSchema>

export const ByocCustomerAuthorizedAccessSchema = z.object({
  mode: z
    .string()
    .meta({
      description:
        'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. When the setting has never been configured this is `always`, the data plane default',
      examples: ['window'],
    }),
  startTimestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Start of the access window. ISO-8601. Present only when `mode` is `window`',
    })
    .exactOptional(),
  durationSeconds: z
    .int()
    .meta({
      description:
        'Length of the access window in seconds, counted from `startTimestamp`. Present only when `mode` is `window`',
      examples: [14400],
    })
    .exactOptional(),
  allowed: z
    .boolean()
    .meta({
      description:
        'Whether the data plane currently allows ClickHouse personnel access, evaluated at the time of the request',
    }),
  windowEndTimestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'End of the current access window. ISO-8601. Present only while access is allowed until a deadline',
    })
    .exactOptional(),
})

export type ByocCustomerAuthorizedAccess = z.infer<typeof ByocCustomerAuthorizedAccessSchema>

export const ByocCustomerAuthorizedAccessPatchRequestSchema = z.object({
  mode: z
    .string()
    .meta({
      description:
        'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. `always` allows access, `never` denies it, and `window` allows it during a single time window described by `startTimestamp` and `durationSeconds`',
      examples: ['window'],
    }),
  startTimestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Start of the access window. ISO-8601. Required when `mode` is `window`, not allowed otherwise',
    })
    .exactOptional(),
  durationSeconds: z
    .int()
    .meta({
      description:
        'Length of the access window in seconds, from 1 to 172800 (48 hours). Required when `mode` is `window`, not allowed otherwise',
      examples: [14400],
    })
    .exactOptional(),
})

export type ByocCustomerAuthorizedAccessPatchRequest = z.infer<
  typeof ByocCustomerAuthorizedAccessPatchRequestSchema
>

export const WhoamiOrganizationSchema = z.object({
  organizationId: z.uuid().meta({ description: 'ID of the organization the user belongs to.' }),
  organizationName: z.string().meta({ description: 'Name of the organization.' }),
})

export type WhoamiOrganization = z.infer<typeof WhoamiOrganizationSchema>

export const WhoamiUserSchema = z.object({
  actorType: z
    .literal('user')
    .meta({
      description: 'Discriminator identifying the caller as a user (JWT or clickhousectl token).',
    }),
  userId: z.uuid().meta({ description: 'Unique ID of the user.' }),
  email: z.email().meta({ description: 'Email address of the user.' }),
  name: z.string().meta({ description: 'Full name of the user.' }),
  organizations: z
    .array(WhoamiOrganizationSchema)
    .meta({ description: 'Organizations the user belongs to.' }),
})

export type WhoamiUser = z.infer<typeof WhoamiUserSchema>

export const WhoamiApiKeySchema = z.object({
  actorType: z
    .literal('apiKey')
    .meta({ description: 'Discriminator identifying the caller as an organization API key.' }),
  keyId: z.string().meta({ description: 'Unique ID of the API key.' }),
  name: z.string().meta({ description: 'Name of the API key.' }),
  organizationId: z.uuid().meta({ description: 'ID of the organization that owns the API key.' }),
})

export type WhoamiApiKey = z.infer<typeof WhoamiApiKeySchema>

export const WhoamiSchema = z.xor([WhoamiUserSchema, WhoamiApiKeySchema])

export type Whoami = z.infer<typeof WhoamiSchema>

export const NotificationSettingSchema = z.object({
  type: z
    .string()
    .meta({
      description:
        'Notification type the setting applies to, named as in [List notification types](#tag/Notifications/operation/notificationTypesGetList). New types are added over time, so treat this as an open set.',
      examples: ['service_backup_failed'],
    }),
  resourceType: z
    .string()
    .meta({
      description:
        'Kind of resource `resourceId` identifies. Current values: service, organization, clickpipe, postgres. New values may be added over time. [List notification types](#tag/Notifications/operation/notificationTypesGetList) reports the same value for every notification of a given type.',
      examples: ['service'],
    }),
  resourceId: z
    .string()
    .meta({
      description:
        'ID of the resource the setting applies to, of the kind `resourceType` gives. Settings that apply to the organization itself, such as billing notifications, carry the organization ID.',
    }),
  channelType: z
    .string()
    .meta({
      description: "Delivery channel the setting applies to. One of 'ui', 'email'.",
      examples: ['email'],
    }),
  effect: z
    .string()
    .meta({
      description:
        "Whether the member receives this notification on this channel for this resource. One of 'enabled', 'disabled'.",
      examples: ['disabled'],
    }),
})

export type NotificationSetting = z.infer<typeof NotificationSettingSchema>

export const NotificationSettingRuleSchema = z.object({
  effect: z
    .string()
    .meta({
      description:
        "What the rule does to the settings it names. One of 'enabled', 'disabled', 'inherit'. 'inherit' removes the setting, so the notification follows the platform default for the member's role again, whoever set it.",
      examples: ['enabled'],
    }),
  notifications: z
    .array(z.string())
    .min(1)
    .meta({
      description:
        'Notification types the rule applies to, named as in [List notification types](#tag/Notifications/operation/notificationTypesGetList).',
      examples: [['service_backup_failed']],
    }),
  resources: z
    .array(z.string())
    .min(1)
    .meta({
      description:
        'IDs of the resources the rule applies to, of the kind each notification type reports as its `resourceType`. Name every ID: there are no wildcards, and a rule covers no resource created afterwards. Notification types that apply to the organization itself, such as billing, take the organization ID.',
    }),
  channels: z
    .array(z.string())
    .meta({
      description:
        "Delivery channels the rule applies to. One of 'ui', 'email'. Omit to apply the rule to every channel.",
      examples: [['ui', 'email']],
    })
    .exactOptional(),
})

export type NotificationSettingRule = z.infer<typeof NotificationSettingRuleSchema>

export const MemberNotificationSettingsPatchResponseSchema = z.object({
  settings: z
    .array(NotificationSettingSchema)
    .meta({
      description:
        "The member's settings for what the request addressed, after the change. A setting the request set to 'inherit' is absent, because it no longer exists.",
    }),
})

export type MemberNotificationSettingsPatchResponse = z.infer<
  typeof MemberNotificationSettingsPatchResponseSchema
>

export const NotificationTypeSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'Stable identifier of the notification type. Never renamed or reused.',
      examples: ['service_backup_failed'],
    }),
  title: z
    .string()
    .meta({
      description: 'Human-readable name of the notification type.',
      examples: ['Backup failed'],
    }),
  description: z
    .string()
    .meta({
      description:
        'Longer explanation of what the notification reports. Omitted for types that have none.',
    })
    .exactOptional(),
  category: z
    .string()
    .meta({
      description:
        'Broad grouping the notification type belongs to. Current values: billing, service, clickpipe, postgres. New values may be added over time.',
      examples: ['service'],
    }),
  severity: z
    .enum(['info', 'warning', 'critical'])
    .meta({
      description: 'Relative importance of notifications of this type.',
      examples: ['warning'],
    }),
  resourceType: z
    .string()
    .meta({
      description:
        'Kind of resource a notification of this type is about. Current values: service, organization, clickpipe, postgres. New values may be added over time.',
      examples: ['service'],
    }),
  isConfigurable: z
    .boolean()
    .meta({
      description:
        'Whether the per-role delivery default can be changed. When false the role default is frozen; this does not mean the notification is always delivered.',
    }),
  isAvailable: z
    .boolean()
    .meta({
      description:
        'False when the caller lacks the permission this type requires. The type is still returned, just flagged.',
    }),
})

export type NotificationType = z.infer<typeof NotificationTypeSchema>

export const PublicPreviewSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Stable identifier of the preview feature.', examples: ['preview-id'] }),
  name: z.string().meta({ description: 'Name of the preview feature.' }),
  description: z.string().meta({ description: 'What the preview feature does.' }),
  docsUrl: z
    .string()
    .meta({
      description: 'Link to the documentation of the preview feature.',
      examples: ['https://clickhouse.com/docs'],
    }),
  enabled: z
    .boolean()
    .meta({ description: 'Whether the preview feature is on for the organization.' }),
  canToggle: z
    .boolean()
    .meta({ description: 'Whether the caller may switch the preview feature on or off.' }),
})

export type PublicPreview = z.infer<typeof PublicPreviewSchema>

export const OrganizationQuotaSchema = z.object({
  quotaCode: z
    .enum([
      'services-per-organization',
      'postgres-services-per-organization',
      'replicas-per-warehouse',
      'api-keys-per-organization',
    ])
    .meta({
      description: 'Stable identifier of the quota. Use it to request a single quota by code.',
      examples: ['services-per-organization'],
    }),
  name: z
    .string()
    .meta({
      description: 'Human-readable name of the quota.',
      examples: ['Services per organization'],
    }),
  description: z
    .string()
    .meta({
      description: 'Explanation of the resource the quota limits and how the limit is applied.',
    }),
  scope: z
    .enum(['organization', 'warehouse'])
    .meta({
      description:
        'Granularity at which the limit is applied. For example, `replicas-per-warehouse` is an organization-wide setting that limits each warehouse individually.',
      examples: ['organization'],
    }),
  value: z
    .int()
    .min(0)
    .meta({
      description:
        'Limit currently applied to the organization, including any adjustments made for the organization. The value can change when the billing status of the organization changes.',
      examples: [20],
    }),
  usage: z
    .int()
    .min(0)
    .meta({
      description:
        'Current consumption of the quota. Omitted for quotas that do not report usage. Usage can exceed `value` when a limit was lowered after resources were created; existing resources are not affected.',
      examples: [3],
    })
    .exactOptional(),
  adjustable: z
    .boolean()
    .meta({
      description:
        'Whether the limit can be raised for the organization by contacting ClickHouse support.',
    }),
})

export type OrganizationQuota = z.infer<typeof OrganizationQuotaSchema>

export const ServiceProfileSchema = z.object({
  profile: z
    .string()
    .meta({
      description:
        "Profile name to pass as `profile` when creating a service (e.g. 'v1-standard-byoc-4').",
    })
    .exactOptional(),
  cpuCores: z
    .number()
    .meta({
      description:
        "Number of vCPUs per replica. For v2-default, ignore this value: a Gen 2 service's size is set by the minReplicaMemoryGb and maxReplicaMemoryGb you send when creating or scaling it, not by the profile.",
    })
    .exactOptional(),
  memoryGi: z
    .number()
    .meta({
      description:
        "Memory per replica in GiB. A BYOC service pinned to this profile must send minReplicaMemoryGb and maxReplicaMemoryGb equal to this value. A BYOC service that scales vertically (no profile, minReplicaMemoryGb lower than maxReplicaMemoryGb) takes both bounds from the memoryGi values in this list. For v2-default, ignore this value: a Gen 2 service's size is set by the minReplicaMemoryGb and maxReplicaMemoryGb you send when creating or scaling it, not by the profile.",
    })
    .exactOptional(),
})

export type ServiceProfile = z.infer<typeof ServiceProfileSchema>

export const ActiveBalanceSchema = z.object({
  id: z.uuid().meta({ description: 'Unique ID of the prepaid balance.' }).exactOptional(),
  remainingPrepaidCredits: z
    .number()
    .meta({
      description: 'Remaining credits available on this balance, in ClickHouse Credits (CHCs).',
    })
    .exactOptional(),
  totalAmount: z
    .number()
    .meta({ description: 'Total credits granted on this balance, in ClickHouse Credits (CHCs).' })
    .exactOptional(),
  amountSpent: z
    .number()
    .meta({ description: 'Credits spent from this balance, in ClickHouse Credits (CHCs).' })
    .exactOptional(),
  startDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date the balance became active. ISO-8601, based on the UTC timezone.' })
    .exactOptional(),
  expirationDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date the balance expires. ISO-8601, based on the UTC timezone.' })
    .exactOptional(),
})

export type ActiveBalance = z.infer<typeof ActiveBalanceSchema>

export const ActiveBalancesSchema = z.object({
  totalRemainingPrepaidCredits: z
    .number()
    .meta({
      description:
        'Total remaining credits across all active prepaid balances, in ClickHouse Credits (CHCs).',
    })
    .exactOptional(),
  prepaidBalances: z
    .array(ActiveBalanceSchema)
    .meta({ description: 'List of active prepaid balances for the organization.' })
    .exactOptional(),
})

export type ActiveBalances = z.infer<typeof ActiveBalancesSchema>

export const CreditBalanceSchema = z.object({
  id: z.uuid().meta({ description: 'Unique ID of the balance.' }).exactOptional(),
  type: z.enum(['prepaid', 'trial']).meta({ description: 'Type of the balance.' }).exactOptional(),
  remainingCredits: z
    .number()
    .meta({
      description: 'Remaining credits available on this balance, in ClickHouse Credits (CHCs).',
    })
    .exactOptional(),
  totalAmount: z
    .number()
    .meta({ description: 'Total credits granted on this balance, in ClickHouse Credits (CHCs).' })
    .exactOptional(),
  amountSpent: z
    .number()
    .meta({ description: 'Credits spent from this balance, in ClickHouse Credits (CHCs).' })
    .exactOptional(),
  startDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date the balance became active. ISO-8601, based on the UTC timezone.' })
    .exactOptional(),
  expirationDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date the balance expires. ISO-8601, based on the UTC timezone.' })
    .exactOptional(),
})

export type CreditBalance = z.infer<typeof CreditBalanceSchema>

export const CreditBalancesSchema = z.object({
  totalRemainingCredits: z
    .number()
    .meta({
      description:
        'Total remaining credits across all active balances, in ClickHouse Credits (CHCs).',
    })
    .exactOptional(),
  balances: z
    .array(CreditBalanceSchema)
    .meta({
      description:
        'List of active balances for the organization. Empty when the organization has none.',
    })
    .exactOptional(),
})

export type CreditBalances = z.infer<typeof CreditBalancesSchema>

export const InferenceUsageCostMetricSchema = z.object({
  metric: z
    .string()
    .meta({
      description:
        'Name of the metric: `input`, `output`, `cache_read`, `cache_write_5m`, `cache_write_30m` or `cache_write_1h`. New values can appear.',
      examples: ['cache_write_5m'],
    })
    .exactOptional(),
  tokensMillions: z
    .number()
    .meta({
      description: 'Number of tokens used, in millions. For example, 1.5 means 1,500,000 tokens.',
    })
    .exactOptional(),
  pricePerMillionTokensCHC: z
    .number()
    .meta({
      description:
        'Average price per million tokens in ClickHouse Credits (CHCs): `totalCHC` divided by `tokensMillions`. It is an average because one model can have more than one price. Zero when no tokens were used.',
    })
    .exactOptional(),
  totalCHC: z
    .number()
    .meta({ description: 'Cost of the tokens used in ClickHouse Credits (CHCs).' })
    .exactOptional(),
})

export type InferenceUsageCostMetric = z.infer<typeof InferenceUsageCostMetricSchema>

export const InferenceUsageCostRecordSchema = z.object({
  date: z.iso
    .date()
    .meta({
      description: 'Date of the usage. ISO-8601 date, based on the UTC timezone.',
      examples: ['2026-10-01'],
    })
    .exactOptional(),
  provider: z
    .string()
    .meta({ description: 'Provider of the model.', examples: ['anthropic'] })
    .exactOptional(),
  model: z
    .string()
    .meta({
      description: 'ID of the model. This is the raw model ID; `modelName` has the display name.',
      examples: ['claude-opus-4-8'],
    })
    .exactOptional(),
  modelName: z
    .string()
    .meta({
      description:
        'Display name of the model, as the usage page and the usage statement CSV show it.',
      examples: ['Claude Opus 4.8'],
    })
    .exactOptional(),
  metrics: z
    .array(InferenceUsageCostMetricSchema)
    .meta({
      description: 'Usage and cost for each metric that has usage. The costs add up to `totalCHC`.',
    })
    .exactOptional(),
  totalCHC: z
    .number()
    .meta({
      description: 'Total cost of usage in ClickHouse Credits (CHCs) for this model on this date.',
    })
    .exactOptional(),
  locked: z
    .boolean()
    .meta({
      description:
        'When true, the record is immutable. Unlocked records are subject to change until locked.',
    })
    .exactOptional(),
})

export type InferenceUsageCostRecord = z.infer<typeof InferenceUsageCostRecordSchema>

export const InferenceUsageCostSchema = z.object({
  grandTotalCHC: z
    .number()
    .meta({ description: 'Grand total cost of AI inference usage in ClickHouse Credits (CHCs).' })
    .exactOptional(),
  costs: z
    .array(InferenceUsageCostRecordSchema)
    .meta({
      description:
        'List of AI inference usage cost records, one per day, provider and model. Empty when the organization has no usage.',
    })
    .exactOptional(),
})

export type InferenceUsageCost = z.infer<typeof InferenceUsageCostSchema>

export const ServiceClickhouseSettingValueSchema = z
  .xor([z.string(), z.int()])
  .meta({
    description:
      'Setting value in its native JSON type. Use the settings schema endpoint for per-setting constraints.',
    examples: ['26.2'],
  })

export type ServiceClickhouseSettingValue = z.infer<typeof ServiceClickhouseSettingValueSchema>

export const ServiceClickhouseSettingsMapSchema = z
  .record(z.string(), ServiceClickhouseSettingValueSchema)
  .meta({
    description:
      'Nonempty object mapping configurable setting names to their values. Use DELETE to reset a setting.',
    examples: [{ compatibility: '26.2', max_query_size: 262144 }],
  })

export type ServiceClickhouseSettingsMap = z.infer<typeof ServiceClickhouseSettingsMapSchema>

export const ServiceClickhouseSettingSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of the setting.', examples: ['compatibility'] })
    .exactOptional(),
  value: ServiceClickhouseSettingValueSchema.exactOptional(),
})

export type ServiceClickhouseSetting = z.infer<typeof ServiceClickhouseSettingSchema>

export const ServiceClickhouseSettingsListSchema = z.object({
  settings: z
    .array(ServiceClickhouseSettingSchema)
    .meta({ description: 'List of ClickHouse settings with their current values.' })
    .exactOptional(),
})

export type ServiceClickhouseSettingsList = z.infer<typeof ServiceClickhouseSettingsListSchema>

export const ServiceClickhouseSettingWarningSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'Name of the setting the warning applies to.',
      examples: ['compatibility'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'Warning message.',
      examples: [
        'Changing the compatibility version without comprehensive testing can cause query failures or instability.',
      ],
    })
    .exactOptional(),
})

export type ServiceClickhouseSettingWarning = z.infer<typeof ServiceClickhouseSettingWarningSchema>

export const ServiceClickhouseSettingsPatchResponseSchema = z.object({
  settings: ServiceClickhouseSettingsMapSchema.exactOptional(),
  warnings: z
    .array(ServiceClickhouseSettingWarningSchema)
    .meta({ description: 'Warnings for settings that may have disruptive effects.' })
    .exactOptional(),
})

export type ServiceClickhouseSettingsPatchResponse = z.infer<
  typeof ServiceClickhouseSettingsPatchResponseSchema
>

export const ServiceClickhouseSettingDeleteResponseSchema = z.object({
  warnings: z
    .array(ServiceClickhouseSettingWarningSchema)
    .meta({
      description:
        'Warnings about how the reset takes effect, such as a ClickHouse server rollout restart. Omitted when the setting was not configured.',
    })
    .exactOptional(),
})

export type ServiceClickhouseSettingDeleteResponse = z.infer<
  typeof ServiceClickhouseSettingDeleteResponseSchema
>

export const ServiceClickhouseSettingSchemaEntrySchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of the setting.', examples: ['compatibility'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'Data type of the setting value.', examples: ['string'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Description of the setting.',
      examples: ['ClickHouse version compatibility setting.'],
    })
    .exactOptional(),
  enum: z
    .array(z.int())
    .meta({ description: 'List of allowed values, if the setting is an enum.', examples: [[0, 1]] })
    .exactOptional(),
  warning: z
    .string()
    .meta({
      description:
        'Warning message about potential disruptive effects of changing or resetting this setting.',
      examples: ['Changing this setting without comprehensive testing can cause instability.'],
    })
    .exactOptional(),
  deprecationNotice: z
    .string()
    .meta({
      description: 'Deprecation notice, if applicable.',
      examples: ['This setting may become obsolete with Cloud v2 stateless workers.'],
    })
    .exactOptional(),
  example: z
    .string()
    .meta({ description: 'Example value for the setting.', examples: ['24.8'] })
    .exactOptional(),
})

export type ServiceClickhouseSettingSchemaEntry = z.infer<
  typeof ServiceClickhouseSettingSchemaEntrySchema
>

export const ServiceClickhouseSettingsSchemaSchema = z.object({
  settings: z
    .array(ServiceClickhouseSettingSchemaEntrySchema)
    .meta({
      description:
        'List of all configurable ClickHouse settings with their types, descriptions, and constraints.',
    })
    .exactOptional(),
})

export type ServiceClickhouseSettingsSchema = z.infer<typeof ServiceClickhouseSettingsSchemaSchema>

export const PostgresIpAccessListEntrySchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'Rule ID returned by the service. Include it when editing an existing rule; omit it when creating a rule.',
    })
    .exactOptional(),
  source: z
    .string()
    .meta({
      description: 'IPv4 address or CIDR allowed to connect. Returned as a canonical CIDR.',
      examples: ['203.0.113.0/24'],
    }),
  portRange: z
    .string()
    .meta({
      description:
        'Port or inclusive range, from 1 to 65535. Use "5432" for Postgres, "6432" for PgBouncer, or a range such as "5432..6432".',
      examples: ['5432'],
    }),
  description: z
    .string()
    .meta({ description: 'Optional description of the access list entry.' })
    .exactOptional(),
})

export type PostgresIpAccessListEntry = z.infer<typeof PostgresIpAccessListEntrySchema>

export const PostgresIpAccessListRuleReferenceSchema = z.object({
  id: z.string().meta({ description: 'Rule ID returned by the service.' }),
})

export type PostgresIpAccessListRuleReference = z.infer<
  typeof PostgresIpAccessListRuleReferenceSchema
>

export const PostgresIpAccessListPatchSchema = z.object({
  add: z
    .array(PostgresIpAccessListEntrySchema)
    .meta({
      description:
        'Rules to create or edit after removals. Omit id to create a TCP rule, or include the returned id to edit an existing rule. Updates can partially succeed; read the current list before retrying.',
    })
    .exactOptional(),
  remove: z
    .array(PostgresIpAccessListRuleReferenceSchema)
    .meta({
      description: 'Rules to remove by their returned IDs before creating or editing rules.',
    })
    .exactOptional(),
})

export type PostgresIpAccessListPatch = z.infer<typeof PostgresIpAccessListPatchSchema>

export const PgConfigSchema = z
  .strictObject({
    max_connections: z
      .union([z.string(), z.int().min(1)])
      .meta({
        description: 'Sets the maximum number of concurrent connections to the database server.',
        examples: [500],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_connections/' },
      })
      .exactOptional(),
    default_transaction_isolation: z
      .enum(['read committed', 'repeatable read', 'serializable'])
      .meta({
        description: 'Sets the default transaction isolation level for new transactions.',
        examples: ['read committed'],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/default_transaction_isolation/',
        },
      })
      .exactOptional(),
    ssl_min_protocol_version: z
      .enum(['TLSv1', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'])
      .meta({
        description: 'Sets the minimum SSL/TLS protocol version allowed for client connections.',
        examples: ['TLSv1.3'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/ssl_min_protocol_version/' },
      })
      .exactOptional(),
    default_toast_compression: z
      .enum(['pglz', 'lz4'])
      .meta({
        description:
          'Sets the default compression method for compressible values stored out of line (TOAST).',
        examples: ['lz4'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/default_toast_compression/' },
      })
      .exactOptional(),
    maintenance_work_mem: z
      .union([z.string(), z.int().min(64)])
      .meta({
        description: 'Sets the maximum memory to be used for maintenance operations.',
        examples: ['64MB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/maintenance_work_mem/' },
      })
      .exactOptional(),
    work_mem: z
      .union([z.string(), z.int().min(64)])
      .meta({
        description:
          'Sets the amount of memory Postgres will use for internal operations like sorting and hashing as part of executing a query.',
        examples: ['4MB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/work_mem/' },
      })
      .exactOptional(),
    effective_cache_size: z
      .union([z.string(), z.int().min(8)])
      .meta({
        description: "Sets the planner's assumption about the total size of data caches.",
        examples: ['4GB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/effective_cache_size/' },
      })
      .exactOptional(),
    random_page_cost: z
      .union([z.string(), z.number().min(0)])
      .meta({
        description:
          "Sets the planner's estimate of the cost of a non-sequentially-fetched disk page. Lower values (1.1-1.5) are better for SSDs.",
        examples: [1.1],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/random_page_cost/' },
      })
      .exactOptional(),
    effective_io_concurrency: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Number of concurrent disk I/O operations the planner expects. Higher values (100-200) benefit SSDs.',
        examples: [200],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/effective_io_concurrency/' },
      })
      .exactOptional(),
    max_worker_processes: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Maximum number of background processes the system can support. Includes parallel query workers, logical replication, and more.',
        examples: [8],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_worker_processes/' },
      })
      .exactOptional(),
    max_parallel_workers: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Maximum number of workers that can be used for parallel operations. Cannot exceed max_worker_processes.',
        examples: [4],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_parallel_workers/' },
      })
      .exactOptional(),
    max_parallel_workers_per_gather: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Maximum number of parallel workers per executor node for parallel queries. Use 0 to disable parallel queries.',
        examples: [2],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_parallel_workers_per_gather/',
        },
      })
      .exactOptional(),
    max_parallel_maintenance_workers: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Maximum number of parallel workers for maintenance operations like CREATE INDEX and VACUUM.',
        examples: [2],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_parallel_maintenance_workers/',
        },
      })
      .exactOptional(),
    shared_memory_percent: z
      .union([z.string(), z.int().min(25).max(75)])
      .meta({
        description:
          'Percent of VM memory reserved for the shared_memory, from 25% to 75%. shared_buffers sized to fit in it. Limited to 50% on VMs with memory less or equal 16GB',
        examples: [25],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/shared_buffers/' },
      })
      .exactOptional(),
    temp_buffers: z
      .union([z.string(), z.int().min(800)])
      .meta({
        description: 'Sets the maximum memory each session uses for temporary table buffers.',
        examples: ['8MB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/temp_buffers/' },
      })
      .exactOptional(),
    hash_mem_multiplier: z
      .union([z.string(), z.int().min(1).max(1000)])
      .meta({
        description: 'Multiple of work_mem that hash-based operations may use.',
        examples: [2],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/hash_mem_multiplier/' },
      })
      .exactOptional(),
    enable_parallel_hash: z
      .enum(['on', 'off'])
      .meta({
        description: "Enables the planner's use of parallel hash plans.",
        examples: ['on'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/enable_parallel_hash/' },
      })
      .exactOptional(),
    maintenance_io_concurrency: z
      .union([z.string(), z.int().min(0).max(1000)])
      .meta({
        description:
          'Number of concurrent disk I/O operations used for maintenance work such as vacuum.',
        examples: [10],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/maintenance_io_concurrency/' },
      })
      .exactOptional(),
    io_method: z
      .enum(['sync', 'worker', 'io_uring'])
      .meta({
        description: 'Selects the method used to perform asynchronous I/O. Postgres 18 and later.',
        examples: ['worker'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_method/' },
      })
      .exactOptional(),
    io_workers: z
      .union([z.string(), z.int().min(1).max(32)])
      .meta({
        description:
          'Number of I/O worker processes used when io_method is worker. Postgres 18 only.',
        examples: [3],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_workers/' },
      })
      .exactOptional(),
    io_min_workers: z
      .union([z.string(), z.int().min(1).max(32)])
      .meta({
        description:
          'Minimum number of I/O worker processes kept running when io_method is worker. Postgres 19 and later.',
        examples: [2],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_min_workers/' },
      })
      .exactOptional(),
    io_max_workers: z
      .union([z.string(), z.int().min(1).max(32)])
      .meta({
        description:
          'Maximum number of I/O worker processes started when io_method is worker. Postgres 19 and later.',
        examples: [8],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/io_max_workers/' },
      })
      .exactOptional(),
    bgwriter_delay: z
      .union([z.string(), z.int().min(10).max(10000)])
      .meta({
        description: 'Sleep time between background writer activity rounds.',
        examples: ['200ms'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_delay/' },
      })
      .exactOptional(),
    bgwriter_flush_after: z
      .union([z.string(), z.int().min(0).max(2048)])
      .meta({
        description:
          'Amount of data written by the background writer after which the OS is asked to flush it to disk.',
        examples: ['512kB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_flush_after/' },
      })
      .exactOptional(),
    bgwriter_lru_maxpages: z
      .union([z.string(), z.int().min(0).max(1073741823)])
      .meta({
        description: 'Maximum number of buffers the background writer writes per round.',
        examples: [100],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_lru_maxpages/' },
      })
      .exactOptional(),
    bgwriter_lru_multiplier: z
      .union([z.string(), z.int().min(0).max(10)])
      .meta({
        description:
          'Multiple of the average recent buffer demand that the background writer cleans per round.',
        examples: [2],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/bgwriter_lru_multiplier/' },
      })
      .exactOptional(),
    statement_timeout: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Abort any statement that runs longer than the specified time. Use 0 to disable.',
        examples: ['60s'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/statement_timeout/' },
      })
      .exactOptional(),
    lock_timeout: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Abort any statement that waits longer than the specified time while attempting to acquire a lock. Use 0 to disable.',
        examples: ['10s'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/lock_timeout/' },
      })
      .exactOptional(),
    idle_session_timeout: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Terminate any session that has been idle for longer than the specified time. Use 0 to disable.',
        examples: ['2m'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/idle_session_timeout/' },
      })
      .exactOptional(),
    idle_in_transaction_session_timeout: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Terminate any session that has been idle within an open transaction for longer than the specified time. Use 0 to disable.',
        examples: ['2h'],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/idle_in_transaction_session_timeout/',
        },
      })
      .exactOptional(),
    transaction_timeout: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Terminate any statement that takes more than the specified time, even while active. Use 0 to disable.',
        examples: ['120s'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/transaction_timeout/' },
      })
      .exactOptional(),
    wal_sender_timeout: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Terminate replication connections that are inactive for longer than this time. Use 0 to disable.',
        examples: ['120m'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_sender_timeout/' },
      })
      .exactOptional(),
    wal_keep_size: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Minimum size of past WAL files kept in pg_wal for standby servers. Use 0 to disable.',
        examples: ['1GB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_keep_size/' },
      })
      .exactOptional(),
    min_wal_size: z
      .union([z.string(), z.int().min(32768)])
      .meta({
        description:
          'Minimum size to shrink the WAL to. WAL files are recycled rather than removed when below this size.',
        examples: ['80MB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/min_wal_size/' },
      })
      .exactOptional(),
    max_wal_size: z
      .union([z.string(), z.int().min(32768)])
      .meta({
        description:
          'Maximum size WAL can grow between checkpoints. Larger values improve write performance but increase crash recovery time.',
        examples: ['5GB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_wal_size/' },
      })
      .exactOptional(),
    checkpoint_timeout: z
      .union([z.string(), z.int().min(30).max(3600)])
      .meta({
        description: 'Sets the maximum time between automatic WAL checkpoints.',
        examples: ['5min'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/checkpoint_timeout/' },
      })
      .exactOptional(),
    max_slot_wal_keep_size: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Specifies the maximum size of WAL files that replication slots are allowed to retain. Use -1 for unlimited.',
        examples: ['-1'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_slot_wal_keep_size/' },
      })
      .exactOptional(),
    wal_compression: z
      .enum(['off', 'on', 'lz4', 'zstd'])
      .meta({
        description:
          'Compress full-page writes in WAL. Reduces I/O at the cost of CPU. Options vary by PostgreSQL version.',
        examples: ['lz4'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_compression/' },
      })
      .exactOptional(),
    wal_buffers: z
      .union([z.string(), z.int().min(32).max(262144)])
      .meta({
        description:
          'Sets the number of disk-page buffers in shared memory for WAL. A number without a unit is in 8 kB pages.',
        examples: ['16MB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/wal_buffers/' },
      })
      .exactOptional(),
    max_replication_slots: z
      .union([z.string(), z.int().min(10).max(262143)])
      .meta({
        description:
          'Maximum number of replication slots. Standbys and logical replication each use slots.',
        examples: [10],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_replication_slots/' },
      })
      .exactOptional(),
    max_wal_senders: z
      .union([z.string(), z.int().min(10).max(262143)])
      .meta({
        description: 'Maximum number of simultaneously running WAL sender processes.',
        examples: [10],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_wal_senders/' },
      })
      .exactOptional(),
    max_logical_replication_workers: z
      .union([z.string(), z.int().min(0).max(262143)])
      .meta({
        description:
          'Maximum number of logical replication workers for subscriptions on this server.',
        examples: [4],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_logical_replication_workers/',
        },
      })
      .exactOptional(),
    max_repack_replication_slots: z
      .union([z.string(), z.int().min(0).max(262143)])
      .meta({
        description:
          'Replication slots reserved for REPACK CONCURRENTLY, separate from max_replication_slots. Postgres 19 and later.',
        examples: [5],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/max_repack_replication_slots/' },
      })
      .exactOptional(),
    max_sync_workers_per_subscription: z
      .union([z.string(), z.int().min(0).max(262143)])
      .meta({
        description: 'Maximum number of table synchronization workers per subscription.',
        examples: [2],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/max_sync_workers_per_subscription/',
        },
      })
      .exactOptional(),
    logical_decoding_work_mem: z
      .union([z.string(), z.int().min(64)])
      .meta({
        description: 'Maximum memory used for logical decoding before changes spill to disk.',
        examples: ['64MB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/logical_decoding_work_mem/' },
      })
      .exactOptional(),
    autovacuum_max_workers: z
      .union([z.string(), z.int().min(1)])
      .meta({
        description:
          'Maximum number of autovacuum worker processes that can run at the same time. Workers share a single cost-limit budget, so raising this alone may not speed up vacuuming.',
        examples: [8],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_max_workers/' },
      })
      .exactOptional(),
    autovacuum_max_parallel_workers: z
      .union([z.string(), z.int().min(0).max(1024)])
      .meta({
        description:
          'Maximum number of parallel workers a single autovacuum worker can use. 0 (the default) turns parallel autovacuum off. Postgres 19 and later.',
        examples: [2],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_max_parallel_workers/',
        },
      })
      .exactOptional(),
    autovacuum_naptime: z
      .union([z.string(), z.int().min(1)])
      .meta({
        description:
          'Minimum delay between autovacuum runs. Lower values make autovacuum check for work more frequently.',
        examples: ['5s'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_naptime/' },
      })
      .exactOptional(),
    autovacuum_work_mem: z
      .union([z.string(), z.int().min(1024)])
      .meta({
        description:
          'Maximum memory each autovacuum worker uses to track dead tuples. Higher values reduce repeated index-vacuum passes on large tables. Use -1 to fall back to maintenance_work_mem.',
        examples: ['64000kB'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_work_mem/' },
      })
      .exactOptional(),
    autovacuum_vacuum_scale_factor: z
      .union([z.string(), z.number().min(0)])
      .meta({
        description:
          "Fraction of a table's rows that must change before autovacuum runs. Lower values vacuum large tables more frequently.",
        examples: [0.2],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_scale_factor/',
        },
      })
      .exactOptional(),
    autovacuum_analyze_scale_factor: z
      .union([z.string(), z.number().min(0)])
      .meta({
        description:
          "Fraction of a table's rows that must change before autovacuum runs ANALYZE to refresh planner statistics.",
        examples: [0.1],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_analyze_scale_factor/',
        },
      })
      .exactOptional(),
    autovacuum_vacuum_insert_scale_factor: z
      .union([z.string(), z.number().min(0)])
      .meta({
        description:
          "Fraction of a table's rows that must be inserted before autovacuum runs. Helps vacuum insert-heavy, rarely-updated tables.",
        examples: [0.2],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_insert_scale_factor/',
        },
      })
      .exactOptional(),
    autovacuum_vacuum_threshold: z
      .union([z.string(), z.int().min(0).max(2147483647)])
      .meta({
        description: 'Minimum number of tuple updates or deletes prior to vacuum.',
        examples: [50],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_threshold/' },
      })
      .exactOptional(),
    autovacuum_analyze_threshold: z
      .union([z.string(), z.int().min(0).max(2147483647)])
      .meta({
        description: 'Minimum number of tuple inserts, updates, or deletes prior to analyze.',
        examples: [50],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_analyze_threshold/' },
      })
      .exactOptional(),
    autovacuum_vacuum_insert_threshold: z
      .union([z.string(), z.int().min(-1).max(2147483647)])
      .meta({
        description:
          'Minimum number of tuple inserts prior to vacuum, or -1 to disable insert vacuums.',
        examples: [1000],
        externalDocs: {
          url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_insert_threshold/',
        },
      })
      .exactOptional(),
    autovacuum_freeze_max_age: z
      .union([z.string(), z.int().min(100000).max(2000000000)])
      .meta({
        description: 'Age at which to autovacuum a table to prevent transaction ID wraparound.',
        examples: [200000000],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_freeze_max_age/' },
      })
      .exactOptional(),
    autovacuum_vacuum_cost_limit: z
      .union([z.string(), z.int().min(1)])
      .meta({
        description:
          'Cost-accounting limit shared across all autovacuum workers before they pause. Use -1 to inherit vacuum_cost_limit.',
        examples: ['-1'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_cost_limit/' },
      })
      .exactOptional(),
    autovacuum_vacuum_cost_delay: z
      .union([z.string(), z.int().min(0)])
      .meta({
        description:
          'Time autovacuum sleeps when the cost limit is reached. Lower values speed up vacuuming at the cost of more I/O.',
        examples: ['2ms'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/autovacuum_vacuum_cost_delay/' },
      })
      .exactOptional(),
    vacuum_cost_delay: z
      .union([z.string(), z.int().min(0).max(100)])
      .meta({
        description:
          'Time in milliseconds a manual VACUUM sleeps when its cost limit is exceeded. 0 disables cost-based delay.',
        examples: ['0'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/vacuum_cost_delay/' },
      })
      .exactOptional(),
    log_min_duration_statement: z
      .union([z.string(), z.int().min(-1).max(2147483647)])
      .meta({
        description:
          'Logs statements that run at least this many milliseconds. 0 logs all statements; -1 disables.',
        examples: [1000],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_min_duration_statement/' },
      })
      .exactOptional(),
    log_temp_files: z
      .union([z.string(), z.int().min(-1).max(2147483647)])
      .meta({
        description:
          'Logs temporary files of at least this size in kilobytes. 0 logs all temporary files; -1 disables.',
        examples: ['-1'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_temp_files/' },
      })
      .exactOptional(),
    log_lock_waits: z
      .enum(['on', 'off'])
      .meta({
        description:
          'Logs a message when a session waits longer than deadlock_timeout to acquire a lock.',
        examples: ['off'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_lock_waits/' },
      })
      .exactOptional(),
    log_parameter_max_length: z
      .union([z.string(), z.int().min(-1).max(1073741823)])
      .meta({
        description:
          'Maximum bytes of each bind parameter value logged with statements. 0 disables; -1 logs values in full.',
        examples: ['-1'],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/log_parameter_max_length/' },
      })
      .exactOptional(),
    track_activity_query_size: z
      .union([z.string(), z.int().min(100).max(1048576)])
      .meta({
        description:
          'Bytes reserved to store the text of the currently running command of each session, shown in pg_stat_activity.',
        examples: [4096],
        externalDocs: { url: 'https://postgresqlco.nf/doc/en/param/track_activity_query_size/' },
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({
    description:
      'Postgres [runtime configuration](https://www.postgresql.org/docs/current/runtime-config.html) configuration.',
    examples: [{ max_connections: 100 }],
  })

export type PgConfig = z.infer<typeof PgConfigSchema>

export const PgBouncerConfigSchema = z
  .record(z.string(), z.string().meta({ description: 'Any PgBouncer configuration parameter.' }))
  .meta({
    description:
      'PgBouncer [runtime configuration](https://www.pgbouncer.org/config.html) configuration.',
    examples: [{ default_pool_size: '16' }],
  })

export type PgBouncerConfig = z.infer<typeof PgBouncerConfigSchema>

export const PgStorageSizeSchema = z
  .int()
  .meta({
    description: 'The storage size, in GiB, which must be supported by the specified `size`.',
  })

export type PgStorageSize = z.infer<typeof PgStorageSizeSchema>

export const PgSizeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The VM size for a Postgres service.' })

export type PgSize = z.infer<typeof PgSizeSchema>

export const PgHaTypeSchema = z
  .enum(['none', 'async', 'sync'])
  .meta({
    description:
      'Type of high availability: “none” for no replication, “async” for asynchronous replication to a single standby, and “sync” for synchronous replication to the number of standbys in `standbyCount` (two by default).',
  })

export type PgHaType = z.infer<typeof PgHaTypeSchema>

export const PgStandbyCountSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({
    description:
      'Number of hot standby instances. Accepted values and defaults depend on `haType`:\n- “none”: 0 (default)\n- “async”: 1 (default)\n- “sync”: 1, or 2 (default)\n\nWhen `haType` is updated without `standbyCount`, the default for the new `haType` applies.',
  })

export type PgStandbyCount = z.infer<typeof PgStandbyCountSchema>

export const PgProviderSchema = z
  .enum(['aws', 'gcp'])
  .meta({ description: 'The cloud provider for a Postgres service.' })

export type PgProvider = z.infer<typeof PgProviderSchema>

export const PgRegionSchema = z
  .string()
  .meta({ description: 'The cloud region for a Postgres service.' })

export type PgRegion = z.infer<typeof PgRegionSchema>

export const PgVersionSchema = z.enum(['19', '18', '17'])

export type PgVersion = z.infer<typeof PgVersionSchema>

export const PgTagsSchema = z
  .array(ResourceTagsV1Schema)
  .max(50)
  .meta({
    description:
      'Tags associated with the Postgres service. Tag keys starting with “chc_” are reserved for internal use.',
  })

export type PgTags = z.infer<typeof PgTagsSchema>

export const PgDeletionProtectionPropertySchema = z
  .boolean()
  .meta({
    description:
      'When true, the service cannot be deleted until deletion protection is turned off. Only available for organizations with deletion protection enabled.',
  })

export type PgDeletionProtectionProperty = z.infer<typeof PgDeletionProtectionPropertySchema>

export const PgNamePropertySchema = z
  .string()
  .min(1)
  .max(50)
  .meta({
    description:
      'Name of the Postgres service. Alphanumerical string with whitespaces up to 50 characters.',
  })

export type PgNameProperty = z.infer<typeof PgNamePropertySchema>

export const PgIdPropertySchema = z
  .uuid()
  .meta({ examples: ['f71df78e-ddad-82d0-8dfa-abbec741b82e'] })

export type PgIdProperty = z.infer<typeof PgIdPropertySchema>

export const PgStatePropertySchema = z
  .enum([
    'creating',
    'restarting',
    'running',
    'replaying_wal',
    'restoring_backup',
    'finalizing_restore',
    'unavailable',
    'stopped',
    'deleting',
  ])
  .meta({ description: 'Current state of the service' })

export type PgStateProperty = z.infer<typeof PgStatePropertySchema>

export const PgIsPrimaryPropertySchema = z
  .boolean()
  .default(false)
  .meta({ description: 'True if this service is the primary service in the data warehouse' })

export type PgIsPrimaryProperty = z.infer<typeof PgIsPrimaryPropertySchema>

export const PgCreatedAtPropertySchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2026-03-26T20:51:16.384Z'] })

export type PgCreatedAtProperty = z.infer<typeof PgCreatedAtPropertySchema>

export const BasePostgresServiceSchema = z.object({
  name: PgNamePropertySchema.exactOptional(),
  provider: PgProviderSchema.exactOptional(),
  region: PgRegionSchema.exactOptional(),
  postgresVersion: PgVersionSchema.exactOptional(),
  size: PgSizeSchema.exactOptional(),
  haType: PgHaTypeSchema.exactOptional(),
  standbyCount: PgStandbyCountSchema.exactOptional(),
  tags: PgTagsSchema.exactOptional(),
})

export type BasePostgresService = z.infer<typeof BasePostgresServiceSchema>

export const PostgresServiceSchema = z.object({
  name: PgNamePropertySchema.exactOptional(),
  provider: PgProviderSchema.exactOptional(),
  region: PgRegionSchema.exactOptional(),
  postgresVersion: PgVersionSchema.exactOptional(),
  size: PgSizeSchema.exactOptional(),
  haType: PgHaTypeSchema.exactOptional(),
  standbyCount: PgStandbyCountSchema.exactOptional(),
  tags: PgTagsSchema.exactOptional(),
  ipAccessList: z
    .array(PostgresIpAccessListEntrySchema)
    .meta({
      description:
        'IPv4 access rules shown in the console. IPv6 rules are not included. Returned when reading or configuring access; omitted from other service updates.',
    })
    .exactOptional(),
  id: PgIdPropertySchema.exactOptional(),
  storageSize: PgStorageSizeSchema.exactOptional(),
  state: PgStatePropertySchema.exactOptional(),
  createdAt: PgCreatedAtPropertySchema.exactOptional(),
  isPrimary: PgIsPrimaryPropertySchema.exactOptional(),
  connectionString: z
    .string()
    .meta({
      description:
        'Connection string to the Postgres service. Embeds the service password, so it is only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.',
    })
    .exactOptional(),
  username: z.string().meta({ description: 'Username for the Postgres service' }).exactOptional(),
  password: z
    .string()
    .meta({
      description:
        'Password for the Postgres service. Only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.',
    })
    .exactOptional(),
  hostname: z.string().meta({ description: 'Hostname for the Postgres service' }).exactOptional(),
  deletionProtection: PgDeletionProtectionPropertySchema.exactOptional(),
  earliestRestoreTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Earliest point in time the service can be restored to with the restore endpoint. ISO-8601. Only present for a primary service once its first backup has completed.',
    })
    .exactOptional(),
})

export type PostgresService = z.infer<typeof PostgresServiceSchema>

export const PostgresServicePostRequestSchema = z.object({
  name: PgNamePropertySchema,
  provider: PgProviderSchema,
  region: PgRegionSchema,
  postgresVersion: PgVersionSchema.exactOptional(),
  size: PgSizeSchema,
  haType: PgHaTypeSchema.exactOptional(),
  standbyCount: PgStandbyCountSchema.exactOptional(),
  tags: PgTagsSchema.exactOptional(),
  ipAccessList: z
    .array(PostgresIpAccessListEntrySchema)
    .meta({
      description:
        'IPv4 TCP access rules to apply when creating the service. Omit to allow all IPv4 and IPv6 addresses on Postgres (5432) and PgBouncer (6432). Provide an empty list to block public access. When provided, only these rules are allowed; include separate rules for each required port.',
    })
    .exactOptional(),
  pgConfig: PgConfigSchema.exactOptional(),
  pgBouncerConfig: PgBouncerConfigSchema.exactOptional(),
})

export type PostgresServicePostRequest = z.infer<typeof PostgresServicePostRequestSchema>

export const PostgresServicePatchRequestSchema = z.object({
  ipAccessList: PostgresIpAccessListPatchSchema.exactOptional(),
  name: PgNamePropertySchema.exactOptional(),
  size: PgSizeSchema.exactOptional(),
  haType: PgHaTypeSchema.exactOptional(),
  standbyCount: PgStandbyCountSchema.exactOptional(),
  tags: PgTagsSchema.exactOptional(),
  deletionProtection: PgDeletionProtectionPropertySchema.exactOptional(),
})

export type PostgresServicePatchRequest = z.infer<typeof PostgresServicePatchRequestSchema>

export const PgPitrRestoreTargetPropertySchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The point in time at which to recover, as either date/time, named restore point, or a specific transaction ID.',
    examples: ['2026-03-31T18:17:37Z'],
  })

export type PgPitrRestoreTargetProperty = z.infer<typeof PgPitrRestoreTargetPropertySchema>

export const PgPasswordSchema = z
  .intersection(
    z.intersection(
      z.any().refine((val) => typeof val !== 'string' || /[a-z]/.test(val)),
      z.any().refine((val) => typeof val !== 'string' || /[A-Z]/.test(val)),
    ),
    z.any().refine((val) => typeof val !== 'string' || /[0-9]/.test(val)),
  )
  .meta({
    description:
      'Optional password. If not provided a new password is generated and provided in the response. Must contain:\n\n* At least one lowercase letter\n* At least one uppercase letter\n* At least one digit\n',
  })

export type PgPassword = z.infer<typeof PgPasswordSchema>

export const PostgresServiceRestoreRequestSchema = z.object({
  name: PgNamePropertySchema,
  restoreTarget: PgPitrRestoreTargetPropertySchema,
  pgConfig: PgConfigSchema.exactOptional(),
  pgBouncerConfig: PgBouncerConfigSchema.exactOptional(),
  tags: PgTagsSchema.exactOptional(),
})

export type PostgresServiceRestoreRequest = z.infer<typeof PostgresServiceRestoreRequestSchema>

export const PostgresServiceSetPasswordSchema = z.object({
  password: PgPasswordSchema.exactOptional(),
})

export type PostgresServiceSetPassword = z.infer<typeof PostgresServiceSetPasswordSchema>

export const PostgresServicePasswordResourceSchema = z.object({
  password: z
    .string()
    .meta({
      description:
        "New Postgres superuser password. Provided only if there was no 'password' in the request.",
    })
    .exactOptional(),
})

export type PostgresServicePasswordResource = z.infer<typeof PostgresServicePasswordResourceSchema>

export const PostgresServiceListItemSchema = z.object({
  name: PgNamePropertySchema.exactOptional(),
  provider: PgProviderSchema.exactOptional(),
  region: PgRegionSchema.exactOptional(),
  postgresVersion: PgVersionSchema.exactOptional(),
  size: PgSizeSchema.exactOptional(),
  haType: PgHaTypeSchema.exactOptional(),
  standbyCount: PgStandbyCountSchema.exactOptional(),
  tags: PgTagsSchema.exactOptional(),
  id: PgIdPropertySchema.exactOptional(),
  state: PgStatePropertySchema.exactOptional(),
  createdAt: PgCreatedAtPropertySchema.exactOptional(),
  isPrimary: PgIsPrimaryPropertySchema.exactOptional(),
  deletionProtection: PgDeletionProtectionPropertySchema.exactOptional(),
})

export type PostgresServiceListItem = z.infer<typeof PostgresServiceListItemSchema>

export const PostgresServiceSetStateSchema = z.object({
  command: z
    .enum(['restart', 'promote', 'switchover'])
    .meta({ description: 'Postgres status, which initiates a process.' })
    .exactOptional(),
})

export type PostgresServiceSetState = z.infer<typeof PostgresServiceSetStateSchema>

export const PostgresServiceReadReplicaRequestSchema = z.object({
  name: PgNamePropertySchema,
  pgConfig: PgConfigSchema.exactOptional(),
  pgBouncerConfig: PgBouncerConfigSchema.exactOptional(),
  tags: PgTagsSchema.exactOptional(),
})

export type PostgresServiceReadReplicaRequest = z.infer<
  typeof PostgresServiceReadReplicaRequestSchema
>

export const PostgresInstanceConfigSchema = z.object({
  pgConfig: PgConfigSchema,
  pgBouncerConfig: PgBouncerConfigSchema,
})

export type PostgresInstanceConfig = z.infer<typeof PostgresInstanceConfigSchema>

export const PostgresInstanceUpdateConfigResponseSchema = z.object({
  pgConfig: PgConfigSchema,
  pgBouncerConfig: PgBouncerConfigSchema,
  message: z
    .string()
    .meta({
      description:
        'Informational message about the configuration update, such as restart requirements.',
    })
    .exactOptional(),
})

export type PostgresInstanceUpdateConfigResponse = z.infer<
  typeof PostgresInstanceUpdateConfigResponseSchema
>

export const PostgresPrivateEndpointVpcEndpointSchema = z.object({
  vpcEndpointId: z
    .string()
    .regex(/^vpce-[0-9a-f]{17}$/)
    .meta({
      description: 'ID of the AWS VPC endpoint that is allowed to connect.',
      examples: ['vpce-0123456789abcdef0'],
    }),
  description: z
    .string()
    .max(255)
    .meta({
      description: 'Optional description of the VPC endpoint.',
      examples: ['Production VPC'],
    })
    .exactOptional(),
})

export type PostgresPrivateEndpointVpcEndpoint = z.infer<
  typeof PostgresPrivateEndpointVpcEndpointSchema
>

export const PostgresPrivateEndpointPortSchema = z.object({
  port: z.int().meta({ description: 'Port exposed by the endpoint service.', examples: [5432] }),
  targetPort: z
    .int()
    .meta({ description: 'Port on the Postgres service it forwards to.', examples: [5432] }),
})

export type PostgresPrivateEndpointPort = z.infer<typeof PostgresPrivateEndpointPortSchema>

export const PostgresPrivateEndpointSchema = z.object({
  state: z
    .string()
    .meta({
      description:
        "State of the private endpoint service: one of 'creating', 'available', 'deleting'. More states may be added. It is `creating` for about 5 to 10 minutes after creation, then `available`.",
      examples: ['available'],
    }),
  endpointServiceName: z
    .string()
    .meta({
      description:
        'Name of the AWS endpoint service. Use it as the service name when creating a VPC endpoint. Omitted until the service is created.',
      examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-0123456789abcdef0'],
    })
    .exactOptional(),
  endpointServiceId: z
    .string()
    .meta({
      description: 'ID of the AWS endpoint service. Omitted until the service is created.',
      examples: ['vpce-svc-0123456789abcdef0'],
    })
    .exactOptional(),
  privateHostname: z
    .string()
    .meta({
      description:
        'Hostname that resolves to the Postgres service from an approved VPC endpoint. Omitted until the service is available.',
    })
    .exactOptional(),
  privateDnsName: z
    .string()
    .meta({
      description: 'Private DNS name of the endpoint service. Omitted until it is assigned.',
    })
    .exactOptional(),
  privateDnsVerificationState: z
    .string()
    .meta({
      description: 'Verification state of the private DNS name. Omitted until it is assigned.',
    })
    .exactOptional(),
  ipAddressType: z
    .string()
    .meta({ description: 'IP address type of the endpoint service.', examples: ['dual'] }),
  ports: z
    .array(PostgresPrivateEndpointPortSchema)
    .meta({ description: 'Ports the endpoint service forwards.' }),
  supportedRegions: z
    .array(z.string())
    .meta({
      description:
        'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
      examples: [['us-west-2']],
    }),
  allowedVpcEndpoints: z
    .array(PostgresPrivateEndpointVpcEndpointSchema)
    .meta({ description: 'VPC endpoints approved to connect.' }),
})

export type PostgresPrivateEndpoint = z.infer<typeof PostgresPrivateEndpointSchema>

export const PostgresPrivateEndpointPostRequestSchema = z.object({
  supportedRegions: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
      examples: [['us-west-2']],
    })
    .exactOptional(),
})

export type PostgresPrivateEndpointPostRequest = z.infer<
  typeof PostgresPrivateEndpointPostRequestSchema
>

export const PostgresPrivateEndpointPatchRequestSchema = z.object({
  allowedVpcEndpoints: z
    .array(PostgresPrivateEndpointVpcEndpointSchema)
    .max(50)
    .meta({
      description:
        'Full replacement of the approved VPC endpoints: endpoints not listed are no longer allowed to connect. Each endpoint ID must be unique.',
      examples: [[{ vpcEndpointId: 'vpce-0123456789abcdef0', description: 'Production VPC' }]],
    })
    .exactOptional(),
  supportedRegions: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Full replacement of the supported regions. AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
      examples: [['us-west-2']],
    })
    .exactOptional(),
})

export type PostgresPrivateEndpointPatchRequest = z.infer<
  typeof PostgresPrivateEndpointPatchRequestSchema
>

export const PostgresBackupSchema = z.object({
  key: z
    .string()
    .meta({
      description: 'Identifier of the base backup.',
      examples: ['basebackups_005/000000010000000000000002_backup_stop_sentinel.json'],
    }),
  status: z
    .string()
    .meta({
      description:
        'Status of the backup. Only completed backups are listed, so this is always `ready`.',
    }),
  lastModified: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Time the backup finished. ISO-8601. This is not the earliest point a service can be restored to; use `earliestRestoreTime` on the Postgres service for that.',
      examples: ['2026-03-31T18:17:37Z'],
    }),
})

export type PostgresBackup = z.infer<typeof PostgresBackupSchema>

export const PostgresMetricDataPointSchema = z.object({
  timestamp: z.int().meta({ description: 'Bucket start time as a Unix timestamp in seconds.' }),
  value: z.number().meta({ description: 'Metric value for the bucket.' }),
})

export type PostgresMetricDataPoint = z.infer<typeof PostgresMetricDataPointSchema>

export const PostgresMetricSeriesSchema = z.object({
  label: z
    .string()
    .meta({
      description:
        'Distinguishing label for this series within the metric (for example a CPU mode, a database name, a wait event such as "Lock:relation", or "Reads").',
    }),
  dataPoints: z
    .array(PostgresMetricDataPointSchema)
    .meta({ description: 'Time-ordered data points, one per bucket.' }),
})

export type PostgresMetricSeries = z.infer<typeof PostgresMetricSeriesSchema>

export const PostgresMetricSchema = z.object({
  key: z
    .string()
    .meta({
      description:
        'Stable metric identifier (for example cpu_usage, connection_count, cache_hit_ratio, active_sessions_by_wait).',
    }),
  name: z.string().meta({ description: 'Human-readable metric name.' }),
  unit: z
    .string()
    .meta({ description: 'Unit of the metric values (for example %, IOPS, bytes/s, count).' }),
  description: z
    .string()
    .meta({ description: 'Human-readable description of what the metric measures.' }),
  series: z
    .array(PostgresMetricSeriesSchema)
    .meta({ description: 'One series per label dimension of the metric.' }),
})

export type PostgresMetric = z.infer<typeof PostgresMetricSchema>

export const PostgresMetricsSchema = z.object({
  metrics: z
    .array(PostgresMetricSchema)
    .meta({ description: 'Available metrics, each with its bucketed time series.' }),
})

export type PostgresMetrics = z.infer<typeof PostgresMetricsSchema>

export const PostgresSlowQueryPatternSchema = z.object({
  queryId: z
    .string()
    .meta({ description: 'Stable identifier for the query pattern (normalized SQL).' }),
  queryText: z
    .string()
    .meta({ description: 'Normalized query text with literals replaced by placeholders.' }),
  dbName: z.string().meta({ description: 'Database the query ran in.' }),
  dbUser: z.string().meta({ description: 'Database user that executed the query.' }),
  dbOperation: z
    .string()
    .meta({
      description:
        'Top-level SQL operation type (for example, SELECT, INSERT, UPDATE, DELETE, UTILITY).',
    }),
  app: z
    .string()
    .meta({
      description: 'Value of the Postgres `application_name` for executions matching this pattern.',
    }),
  callCount: z.int().meta({ description: 'Number of times the pattern executed in the window.' }),
  errorCount: z
    .int()
    .meta({ description: 'Number of executions of the pattern that raised an error.' }),
  totalDurationUs: z
    .int()
    .meta({ description: 'Total execution time across all calls, in microseconds.' }),
  avgDurationUs: z
    .number()
    .meta({ description: 'Average execution time per call, in microseconds.' }),
  maxDurationUs: z
    .int()
    .meta({ description: 'Maximum execution time of any call, in microseconds.' }),
  p50DurationUs: z
    .number()
    .meta({ description: '50th percentile execution time, in microseconds.' }),
  p95DurationUs: z
    .number()
    .meta({ description: '95th percentile execution time, in microseconds.' }),
  p99DurationUs: z
    .number()
    .meta({ description: '99th percentile execution time, in microseconds.' }),
  totalRows: z
    .int()
    .meta({ description: 'Total number of rows returned or affected across all calls.' }),
  totalSharedBlksRead: z
    .int()
    .meta({
      description: 'Total shared buffer blocks read from disk (cache misses) across all calls.',
    }),
  totalSharedBlksHit: z
    .int()
    .meta({ description: 'Total shared buffer blocks hit (cache hits) across all calls.' }),
  totalCpuTimeUs: z
    .int()
    .meta({ description: 'Total CPU time across all calls, in microseconds.' }),
  totalWalBytes: z
    .int()
    .meta({ description: 'Total WAL (write-ahead log) bytes generated across all calls.' }),
})

export type PostgresSlowQueryPattern = z.infer<typeof PostgresSlowQueryPatternSchema>

export const PostgresQueryExecutionSchema = z.object({
  timestamp: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Execution timestamp (RFC 3339).' }),
  queryId: z.string().meta({ description: 'Stable identifier for the query pattern.' }),
  dbName: z.string().meta({ description: 'Database the query ran in.' }),
  dbUser: z.string().meta({ description: 'Database user that executed the query.' }),
  dbOperation: z.string().meta({ description: 'Top-level SQL operation type.' }),
  app: z
    .string()
    .meta({ description: 'Value of the Postgres `application_name` for this execution.' }),
  queryText: z.string().meta({ description: 'Normalized query text for this execution.' }),
  pid: z.string().meta({ description: 'Postgres backend process ID that executed the query.' }),
  durationUs: z.int().meta({ description: 'Execution duration in microseconds.' }),
  rows: z.int().meta({ description: 'Rows returned or affected.' }),
  sharedBlksHit: z.int().meta({ description: 'Shared buffer blocks hit.' }),
  sharedBlksRead: z.int().meta({ description: 'Shared buffer blocks read from disk.' }),
  sharedBlksWritten: z.int().meta({ description: 'Shared buffer blocks written.' }),
  sharedBlksDirtied: z.int().meta({ description: 'Shared buffer blocks dirtied.' }),
  sharedBlkReadTimeUs: z
    .int()
    .meta({ description: 'Time spent reading shared blocks, in microseconds.' }),
  sharedBlkWriteTimeUs: z
    .int()
    .meta({ description: 'Time spent writing shared blocks, in microseconds.' }),
  localBlksHit: z.int().meta({ description: 'Local buffer blocks hit (temp tables).' }),
  localBlksRead: z.int().meta({ description: 'Local buffer blocks read (temp tables).' }),
  localBlksWritten: z.int().meta({ description: 'Local buffer blocks written (temp tables).' }),
  localBlksDirtied: z.int().meta({ description: 'Local buffer blocks dirtied (temp tables).' }),
  tempBlksRead: z.int().meta({ description: 'Temp blocks read (spills to disk).' }),
  tempBlksWritten: z.int().meta({ description: 'Temp blocks written (spills to disk).' }),
  tempBlkReadTimeUs: z
    .int()
    .meta({ description: 'Time spent reading temp blocks, in microseconds.' }),
  tempBlkWriteTimeUs: z
    .int()
    .meta({ description: 'Time spent writing temp blocks, in microseconds.' }),
  walRecords: z.int().meta({ description: 'Number of WAL records produced.' }),
  walBytes: z.int().meta({ description: 'Number of WAL bytes produced.' }),
  walFpi: z.int().meta({ description: 'Number of WAL full-page images produced.' }),
  cpuUserTimeUs: z.int().meta({ description: 'CPU time spent in user mode, in microseconds.' }),
  cpuSysTimeUs: z.int().meta({ description: 'CPU time spent in kernel mode, in microseconds.' }),
  jitFunctions: z.int().meta({ description: 'Number of JIT-compiled functions.' }),
  jitGenerationTimeUs: z.int().meta({ description: 'JIT generation time, in microseconds.' }),
  jitInliningTimeUs: z.int().meta({ description: 'JIT inlining time, in microseconds.' }),
  jitOptimizationTimeUs: z.int().meta({ description: 'JIT optimization time, in microseconds.' }),
  jitEmissionTimeUs: z.int().meta({ description: 'JIT emission time, in microseconds.' }),
  jitDeformTimeUs: z.int().meta({ description: 'JIT deform time, in microseconds.' }),
  parallelWorkersPlanned: z
    .int()
    .meta({ description: 'Parallel workers planned for this execution.' }),
  parallelWorkersLaunched: z
    .int()
    .meta({ description: 'Parallel workers actually launched for this execution.' }),
  errMessage: z
    .string()
    .meta({ description: 'Error message if the execution raised an error.' })
    .exactOptional(),
  errSqlstate: z
    .string()
    .meta({ description: 'Postgres SQLSTATE code if the execution raised an error.' })
    .exactOptional(),
  errElevel: z
    .int()
    .meta({ description: 'Postgres error severity level if the execution raised an error.' })
    .exactOptional(),
  serverRole: z
    .string()
    .meta({
      description: 'Role of the server that executed the query (for example, primary or standby).',
    }),
  traceId: z
    .string()
    .meta({ description: 'OpenTelemetry trace ID associated with the execution.' })
    .exactOptional(),
  spanId: z
    .string()
    .meta({ description: 'OpenTelemetry span ID associated with the execution.' })
    .exactOptional(),
})

export type PostgresQueryExecution = z.infer<typeof PostgresQueryExecutionSchema>

export const PostgresSlowQueryPatternDetailSchema = z.object({
  aggregate: PostgresSlowQueryPatternSchema.exactOptional(),
  recentExecutions: z
    .array(PostgresQueryExecutionSchema)
    .meta({ description: 'Recent individual executions matching the pattern.' }),
})

export type PostgresSlowQueryPatternDetail = z.infer<typeof PostgresSlowQueryPatternDetailSchema>

export const PostgresLogEntrySchema = z.object({
  timestamp: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time the entry was logged (RFC 3339).' }),
  severity: z
    .string()
    .meta({
      description:
        'PostgreSQL severity of the entry (for example, LOG, WARNING, ERROR, FATAL, PANIC).',
    }),
  body: z
    .string()
    .meta({
      description:
        'Raw log entry body as emitted by PostgreSQL. Structured bodies are returned as a JSON-encoded string.',
    }),
})

export type PostgresLogEntry = z.infer<typeof PostgresLogEntrySchema>

export const PostgresBlockingQuerySchema = z.object({
  database: z.string().meta({ description: 'Database of the waiting sessions.' }),
  blockedQueryId: z
    .string()
    .meta({
      description:
        'Query ID of the waiting statement, as in slow query patterns. Empty when Postgres had none yet; the group is then a single waiting session.',
    }),
  blockedQuery: z
    .string()
    .meta({
      description:
        'Normalized text of the waiting statement from Query Insights. Empty when no text is available.',
    }),
  blockedUsers: z
    .array(z.string())
    .meta({ description: 'Database users of the waiting sessions (up to 10).' }),
  blockedApps: z
    .array(z.string())
    .meta({
      description: 'Non-empty `application_name` values of the waiting sessions (up to 10).',
    }),
  blockedPids: z
    .array(z.int())
    .meta({
      description: 'Process IDs of the waiting sessions, most recently seen first (up to 10).',
    }),
  lockType: z
    .string()
    .meta({
      description:
        'Postgres lock type waited on at the latest sample (for example, relation, tuple, transactionid, advisory).',
      examples: ['transactionid'],
    }),
  blockedMode: z
    .string()
    .meta({
      description:
        'Lock mode requested by the waiting session at the latest sample (for example, ShareLock).',
      examples: ['ShareLock'],
    }),
  blockingDatabase: z
    .string()
    .meta({ description: 'Database of the blocking session. Empty for a prepared transaction.' }),
  blockingQueryId: z
    .string()
    .meta({
      description:
        'Query ID of the blocking statement. Empty when the blocker had none; the group is then a single blocking session.',
    }),
  blockingQuery: z
    .string()
    .meta({
      description:
        'Normalized text of the blocking statement from Query Insights. Empty when no text is available.',
    }),
  blockingUsers: z
    .array(z.string())
    .meta({ description: 'Database users of the blocking sessions (up to 10).' }),
  blockingApps: z
    .array(z.string())
    .meta({
      description: 'Non-empty `application_name` values of the blocking sessions (up to 10).',
    }),
  blockingPids: z
    .array(z.int())
    .meta({
      description:
        'Process IDs of the blocking sessions, most recently seen first (up to 10). A prepared transaction reports 0.',
    }),
  blockingPrepared: z
    .boolean()
    .meta({
      description: 'True when the blocker is a prepared transaction, which has no session.',
    }),
  blockingInternal: z
    .boolean()
    .meta({
      description:
        'True when the blocker is a session the service uses internally, for example for monitoring or replication. Its query text is not returned.',
    }),
  latestBlockingState: z
    .string()
    .meta({
      description:
        'State of the blocking session at the latest sample (for example, active, idle in transaction).',
      examples: ['idle in transaction'],
    }),
  latestBlockingXactSeconds: z
    .number()
    .nullable()
    .meta({
      description:
        'Age of the blocking transaction at the latest sample, in seconds. `null` when not reported, as for a prepared transaction.',
    }),
  latestBlockingBackendType: z
    .string()
    .meta({
      description:
        'Postgres backend type of the blocker at the latest sample (for example, client backend, autovacuum worker).',
      examples: ['client backend'],
    }),
  blockingSeenWaiting: z
    .boolean()
    .meta({
      description: 'True when the blocker was itself waiting on a lock in at least one sample.',
    }),
  sessions: z.int().meta({ description: 'Number of distinct waiting sessions in the group.' }),
  samples: z.int().meta({ description: 'Number of samples in which the group was seen.' }),
  longestWaitSeconds: z
    .number()
    .nullable()
    .meta({
      description:
        'Longest observed wait of a waiting session, in seconds. `null` when no sample reported how long the session had waited.',
    }),
  lastSeen: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Time of the latest sample (RFC 3339).',
      examples: ['2026-04-22T14:06:00Z'],
    }),
})

export type PostgresBlockingQuery = z.infer<typeof PostgresBlockingQuerySchema>

export const UpgradeWindowSchema = z.object({
  weekday: z
    .int()
    .min(0)
    .max(6)
    .meta({
      description:
        'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
      examples: [3],
    }),
  startHourUtc: z
    .union([z.literal(0), z.literal(6), z.literal(12), z.literal(18)])
    .meta({
      description: 'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18.',
      examples: [12],
    }),
  duration: z
    .literal(6)
    .meta({
      description:
        'Length of the upgrade window in hours. Currently only a 6-hour window is supported.',
      examples: [6],
    }),
})

export type UpgradeWindow = z.infer<typeof UpgradeWindowSchema>

export const UpgradeWindowPutRequestSchema = z.object({
  weekday: z
    .int()
    .min(0)
    .max(6)
    .meta({
      description:
        'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
      examples: [3],
    }),
  startHourUtc: z
    .union([z.literal(0), z.literal(6), z.literal(12), z.literal(18)])
    .meta({
      description:
        'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18. The upgrade window currently lasts 6 hours from this start time.',
      examples: [12],
    }),
})

export type UpgradeWindowPutRequest = z.infer<typeof UpgradeWindowPutRequestSchema>

export const JwtProviderSchema = z.object({
  name: z
    .string()
    .regex(/^[a-z0-9-]{1,59}$/)
    .max(59)
    .meta({
      description:
        'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
      examples: ['my-oidc-provider'],
    }),
  issuer: z
    .string()
    .max(256)
    .meta({
      description:
        'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
      examples: ['https://auth.example.com'],
    }),
  audience: z
    .string()
    .max(256)
    .meta({
      description:
        'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
      examples: ['my-clickhouse-service'],
    }),
  jwksUrl: z
    .string()
    .max(256)
    .meta({
      description:
        'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
      examples: ['https://auth.example.com/.well-known/jwks.json'],
    }),
  rolesClaim: z
    .string()
    .meta({
      description:
        'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Absent when no roles claim is configured.',
      examples: ['clickhouse:roles'],
    })
    .exactOptional(),
})

export type JwtProvider = z.infer<typeof JwtProviderSchema>

export const JwtProviderPostRequestSchema = z.object({
  name: z
    .string()
    .regex(/^[a-z0-9-]{1,59}$/)
    .max(59)
    .meta({
      description:
        'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
      examples: ['my-oidc-provider'],
    }),
  issuer: z
    .string()
    .max(256)
    .meta({
      description:
        'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
      examples: ['https://auth.example.com'],
    }),
  audience: z
    .string()
    .max(256)
    .meta({
      description:
        'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
      examples: ['my-clickhouse-service'],
    }),
  jwksUrl: z
    .string()
    .max(256)
    .meta({
      description:
        'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
      examples: ['https://auth.example.com/.well-known/jwks.json'],
    }),
  rolesClaim: z
    .string()
    .meta({
      description:
        'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Omit to configure no roles claim.',
      examples: ['clickhouse:roles'],
    })
    .exactOptional(),
})

export type JwtProviderPostRequest = z.infer<typeof JwtProviderPostRequestSchema>

export const JwtProviderPutRequestSchema = z.object({
  issuer: z
    .string()
    .max(256)
    .meta({
      description:
        'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
      examples: ['https://auth.example.com'],
    }),
  audience: z
    .string()
    .max(256)
    .meta({
      description:
        'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
      examples: ['my-clickhouse-service'],
    }),
  jwksUrl: z
    .string()
    .max(256)
    .meta({
      description:
        'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
      examples: ['https://auth.example.com/.well-known/jwks.json'],
    }),
  rolesClaim: z
    .string()
    .meta({
      description:
        'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). The request replaces the whole provider configuration, so omitting this field removes an existing roles claim.',
      examples: ['clickhouse:roles'],
    })
    .exactOptional(),
})

export type JwtProviderPutRequest = z.infer<typeof JwtProviderPutRequestSchema>

export const OrganizationPatchRequestSchema = z.object({
  name: z.string().meta({ description: 'Name of the organization.' }).exactOptional(),
  privateEndpoints: OrganizationPrivateEndpointsPatchSchema.exactOptional(),
  enableCoreDumps: z
    .boolean()
    .meta({
      description:
        'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
    })
    .exactOptional(),
})

export type OrganizationPatchRequest = z.infer<typeof OrganizationPatchRequestSchema>

export const PublicPreviewPatchRequestSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether the preview feature should be on.' }),
})

export type PublicPreviewPatchRequest = z.infer<typeof PublicPreviewPatchRequestSchema>

export const InstanceServiceQueryApiEndpointsPostRequestSchema = z.object({
  roles: z
    .array(z.enum(['sql_console_read_only', 'sql_console_admin']))
    .meta({ description: 'The roles' }),
  openApiKeys: z
    .array(z.string())
    .meta({ description: 'The version of the service query endpoint' }),
  allowedOrigins: z
    .string()
    .meta({ description: 'The allowed origins as comma separated list of domains' })
    .exactOptional(),
})

export type InstanceServiceQueryApiEndpointsPostRequest = z.infer<
  typeof InstanceServiceQueryApiEndpointsPostRequestSchema
>

export const ServicePostResponseSchema = z.object({
  service: ServiceSchema.exactOptional(),
  password: z
    .string()
    .meta({ description: 'Password for the newly created service.' })
    .exactOptional(),
})

export type ServicePostResponse = z.infer<typeof ServicePostResponseSchema>

export const ServicePostRequestSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(50)
    .meta({
      description:
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
    }),
  provider: z.enum(['aws', 'gcp', 'azure']).meta({ description: 'Cloud provider' }),
  region: z
    .enum([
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
    ])
    .meta({ description: 'Service region.' }),
  tier: z
    .enum(['development', 'production'])
    .meta({
      description:
        "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production'. Production services scale, Development are fixed size. Azure services don't support Development tier",
      deprecated: true,
    })
    .exactOptional(),
  ipAccessList: z
    .array(IpAccessListEntrySchema)
    .meta({ description: 'List of IP addresses allowed to access the service' }),
  minTotalMemoryGb: z
    .number()
    .min(24)
    .max(1068)
    .multipleOf(12)
    .meta({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      examples: [48],
      deprecated: true,
    })
    .exactOptional(),
  maxTotalMemoryGb: z
    .number()
    .min(24)
    .max(1068)
    .multipleOf(12)
    .meta({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      examples: [360],
      deprecated: true,
    })
    .exactOptional(),
  autoscalingMode: z
    .enum(['vertical', 'horizontal'])
    .meta({
      description:
        'Autoscaling mode. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
      examples: ['vertical'],
    })
    .exactOptional(),
  minReplicaMemoryGb: z
    .number()
    .min(8)
    .max(356)
    .multipleOf(4)
    .meta({
      description:
        'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
      examples: [16],
    })
    .exactOptional(),
  maxReplicaMemoryGb: z
    .number()
    .min(8)
    .max(356)
    .multipleOf(4)
    .meta({
      description:
        'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
      examples: [120],
    })
    .exactOptional(),
  numReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        'Fixed replica count for vertical autoscaling (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas.',
      examples: [3],
    })
    .exactOptional(),
  minReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
      examples: [1],
    })
    .exactOptional(),
  maxReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
      examples: [5],
    })
    .exactOptional(),
  idleScaling: z
    .boolean()
    .meta({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    })
    .exactOptional(),
  idleTimeoutMinutes: z
    .number()
    .meta({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' })
    .exactOptional(),
  isReadonly: z
    .boolean()
    .meta({
      description:
        'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
    })
    .exactOptional(),
  dataWarehouseId: z
    .string()
    .meta({ description: 'Data warehouse containing this service' })
    .exactOptional(),
  backupId: z
    .uuid()
    .meta({
      description:
        "Optional backup ID used as an initial state for the new service. When used the region and the tier of the new instance must be the same as the values of the original instance. If the backup is stored in your organization's own bucket, `backupEncryptionConfig` is required; it must be omitted otherwise.",
    })
    .exactOptional(),
  backupEncryptionConfig: BackupEncryptionConfigSchema.exactOptional(),
  privateEndpointIds: z
    .array(z.string())
    .meta({
      description:
        'DEPRECATED. To associate the service with private endpoints, first create the service, then use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field to modify private endpoints.',
      deprecated: true,
    })
    .exactOptional(),
  privatePreviewTermsChecked: z
    .boolean()
    .meta({
      description:
        'Accept the private preview terms and conditions. It is only needed when creating the first service in the organization in case of a private preview',
    })
    .exactOptional(),
  releaseChannel: z
    .enum(['slow', 'default', 'fast'])
    .meta({
      description:
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
    })
    .exactOptional(),
  byocId: z
    .string()
    .meta({
      description:
        "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
    })
    .exactOptional(),
  hasTransparentDataEncryption: z
    .boolean()
    .meta({
      description:
        'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
    })
    .exactOptional(),
  endpoints: z
    .array(ServiceEndpointChangeSchema)
    .meta({ description: 'List of service endpoints to enable or disable' })
    .exactOptional(),
  profile: z
    .string()
    .meta({
      description:
        "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization. Creating a 'v2-default' service needs Gen 2 enabled for the organization and included in its plan (SCALE or ENTERPRISE) or settings, an AWS region where Gen 2 is available, and no byocId (BYOC infrastructure is not supported). Gen 2 services use a fixed size: minReplicaMemoryGb must equal maxReplicaMemoryGb and the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas). Gen 2 services cannot idle: send idleScaling as false, since it defaults to true.",
    })
    .exactOptional(),
  complianceType: z
    .enum(['hipaa', 'pci'])
    .meta({ description: 'Type of regulatory compliance for service.' })
    .exactOptional(),
  tags: z
    .array(ResourceTagsV1Schema)
    .max(50)
    .meta({ description: 'Tags associated with the service.' })
    .exactOptional(),
  enableCoreDumps: z
    .boolean()
    .meta({
      description: 'Enables the underlying infra for collecting core dumps. Default is enabled.',
    })
    .exactOptional(),
  deletionProtection: z
    .boolean()
    .meta({
      description:
        'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Default is false. Setting it to true requires the `control-plane:service:delete` permission granted for all services in the organization (not service by service), in addition to `control-plane:organization:create-service`.',
    })
    .exactOptional(),
})

export type ServicePostRequest = z.infer<typeof ServicePostRequestSchema>

export const ServicePatchRequestSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(50)
    .meta({
      description:
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
    })
    .exactOptional(),
  ipAccessList: IpAccessListPatchSchema.exactOptional(),
  privateEndpointIds: InstancePrivateEndpointsPatchSchema.exactOptional(),
  releaseChannel: z
    .enum(['slow', 'default', 'fast'])
    .meta({
      description:
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel. All services in a warehouse share one release channel, so changing it on one service changes it for all of them. Changing it through a secondary service also requires the `control-plane:service:manage` permission on the warehouse's primary service.",
    })
    .exactOptional(),
  endpoints: z
    .array(ServiceEndpointChangeSchema)
    .meta({ description: 'List of service endpoints to change' })
    .exactOptional(),
  transparentDataEncryptionKeyId: z
    .string()
    .meta({ description: 'The id of the key to rotate' })
    .exactOptional(),
  tags: InstanceTagsPatchSchema.exactOptional(),
  enableCoreDumps: z
    .boolean()
    .meta({ description: 'If true, the underlying infra is enabled for collecting core dumps.' })
    .exactOptional(),
  deletionProtection: z
    .boolean()
    .meta({
      description:
        "When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Changing it in either direction requires the `control-plane:service:delete` permission on the service, in addition to `control-plane:service:manage`; sending the current value changes nothing and needs no extra permission. ClickStack services can't be updated through the API; manage their deletion protection in the console.",
    })
    .exactOptional(),
})

export type ServicePatchRequest = z.infer<typeof ServicePatchRequestSchema>

export const ServiceStatePatchRequestSchema = z.object({
  command: z
    .enum(['start', 'stop', 'awake'])
    .meta({ description: "Command to change the state: 'start', 'stop', 'awake'." }),
})

export type ServiceStatePatchRequest = z.infer<typeof ServiceStatePatchRequestSchema>

export const ServiceScalingPatchRequestSchema = z.object({
  minTotalMemoryGb: z
    .number()
    .min(24)
    .max(1068)
    .multipleOf(12)
    .meta({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      examples: [48],
      deprecated: true,
    })
    .exactOptional(),
  maxTotalMemoryGb: z
    .number()
    .min(24)
    .max(1068)
    .multipleOf(12)
    .meta({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      examples: [360],
      deprecated: true,
    })
    .exactOptional(),
  numReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers.",
      examples: [3],
    })
    .exactOptional(),
  idleScaling: z
    .boolean()
    .meta({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    })
    .exactOptional(),
  idleTimeoutMinutes: z
    .number()
    .meta({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' })
    .exactOptional(),
})

export type ServiceScalingPatchRequest = z.infer<typeof ServiceScalingPatchRequestSchema>

export const ServiceScalingPatchResponseSchema = z.object({
  id: z.uuid().meta({ description: 'Unique service ID.' }).exactOptional(),
  name: z
    .string()
    .min(1)
    .max(50)
    .meta({
      description:
        'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
    })
    .exactOptional(),
  provider: z.enum(['aws', 'gcp', 'azure']).meta({ description: 'Cloud provider' }).exactOptional(),
  region: z
    .enum([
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
    ])
    .meta({ description: 'Service region.' })
    .exactOptional(),
  state: z
    .enum([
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
    ])
    .meta({ description: 'Current state of the service.' })
    .exactOptional(),
  clickhouseVersion: z
    .string()
    .meta({ description: 'ClickHouse version of the service.' })
    .exactOptional(),
  endpoints: z
    .array(ServiceEndpointSchema)
    .meta({ description: 'List of all service endpoints.' })
    .exactOptional(),
  tier: z
    .enum([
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
    ])
    .meta({
      description:
        "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production', 'dedicated_high_mem', 'dedicated_high_cpu', 'dedicated_standard', 'dedicated_standard_n2d_standard_4', 'dedicated_standard_n2d_standard_8', 'dedicated_standard_n2d_standard_32', 'dedicated_standard_n2d_standard_128', 'dedicated_standard_n2d_standard_32_16SSD', 'dedicated_standard_n2d_standard_64_24SSD'. Production services scale, Development are fixed size. Azure services don't support Development tier",
      deprecated: true,
    })
    .exactOptional(),
  minTotalMemoryGb: z
    .number()
    .min(24)
    .max(1068)
    .multipleOf(12)
    .meta({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
      examples: [48],
      deprecated: true,
    })
    .exactOptional(),
  maxTotalMemoryGb: z
    .number()
    .min(24)
    .max(1068)
    .multipleOf(12)
    .meta({
      description:
        "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
      examples: [360],
      deprecated: true,
    })
    .exactOptional(),
  minReplicaMemoryGb: z
    .number()
    .min(8)
    .max(356)
    .multipleOf(4)
    .meta({
      description:
        "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales).",
      examples: [16],
    })
    .exactOptional(),
  maxReplicaMemoryGb: z
    .number()
    .min(8)
    .max(356)
    .multipleOf(4)
    .meta({
      description:
        "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales).",
      examples: [120],
    })
    .exactOptional(),
  numReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers. Present only when the service uses vertical autoscaling. For horizontal autoscaling, use minReplicas and maxReplicas instead.",
      examples: [3],
    })
    .exactOptional(),
  minReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        'Minimum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
      examples: [1],
    })
    .exactOptional(),
  maxReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        'Maximum number of replicas for horizontal autoscaling. Present only when the service uses horizontal autoscaling.',
      examples: [5],
    })
    .exactOptional(),
  autoscalingMode: z
    .enum(['vertical', 'horizontal'])
    .meta({
      description:
        'Configured autoscaling mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory. This is the baseline configuration; the mode currently applied (which may differ while a schedule entry is active) is currentScaling.effectiveAutoscalingMode.',
      examples: ['vertical'],
    }),
  replicaMemoryGb: z
    .number()
    .min(8)
    .max(356)
    .multipleOf(4)
    .meta({
      description:
        'Fixed memory per replica in Gb for horizontal autoscaling. Present only when the service uses horizontal autoscaling. Must be a multiple of 4, at least 8 Gb, and at most 120 Gb for non paid services or 356 Gb for paid services.',
      examples: [32],
    })
    .exactOptional(),
  idleScaling: z
    .boolean()
    .meta({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    })
    .exactOptional(),
  idleTimeoutMinutes: z
    .number()
    .meta({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' })
    .exactOptional(),
  ipAccessList: z
    .array(IpAccessListEntrySchema)
    .meta({ description: 'List of IP addresses allowed to access the service' })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service creation timestamp. ISO-8601.' })
    .exactOptional(),
  encryptionKey: z
    .string()
    .meta({ description: 'Optional customer provided disk encryption key' })
    .exactOptional(),
  encryptionAssumedRoleIdentifier: z
    .string()
    .meta({ description: 'Optional role to use for disk encryption' })
    .exactOptional(),
  iamRole: z
    .string()
    .meta({ description: 'IAM role used for accessing objects in s3' })
    .exactOptional(),
  privateEndpointIds: z
    .array(z.string())
    .meta({ description: 'List of private endpoints' })
    .exactOptional(),
  availablePrivateEndpointIds: z
    .array(z.string())
    .meta({
      description: 'List of available private endpoints ids that can be attached to the service',
    })
    .exactOptional(),
  dataWarehouseId: z
    .string()
    .meta({ description: 'Data warehouse containing this service' })
    .exactOptional(),
  isPrimary: z
    .boolean()
    .meta({ description: 'True if this service is the primary service in the data warehouse' })
    .exactOptional(),
  isReadonly: z
    .boolean()
    .meta({
      description:
        'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
    })
    .exactOptional(),
  releaseChannel: z
    .enum(['slow', 'default', 'fast'])
    .meta({
      description:
        "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
    })
    .exactOptional(),
  byocId: z
    .string()
    .meta({
      description:
        "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
    })
    .exactOptional(),
  hasTransparentDataEncryption: z
    .boolean()
    .meta({
      description:
        'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
    })
    .exactOptional(),
  profile: z
    .string()
    .meta({
      description:
        "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization.",
    })
    .exactOptional(),
  transparentDataEncryptionKeyId: z
    .string()
    .meta({
      description:
        'The ID of the Transparent Data Encryption key used for the service. This is only available if hasTransparentDataEncryption is true.',
    })
    .exactOptional(),
  encryptionRoleId: z
    .string()
    .meta({
      description:
        'The ID of the IAM role used for encryption. This is only available if hasTransparentDataEncryption is true.',
    })
    .exactOptional(),
  complianceType: z
    .enum(['hipaa', 'pci'])
    .meta({ description: 'Type of regulatory compliance for service.' })
    .exactOptional(),
  tags: z
    .array(ResourceTagsV1Schema)
    .max(50)
    .meta({ description: 'Tags associated with the service.' })
    .exactOptional(),
  enableCoreDumps: z
    .boolean()
    .meta({
      description:
        "True if the service's underline infra is enabled for collecting core dumps. This is an experimental feature",
    })
    .exactOptional(),
  deletionProtection: z
    .boolean()
    .meta({
      description:
        'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off.',
    })
    .exactOptional(),
  scalingSchedule: ScalingScheduleSchema.exactOptional(),
  currentScaling: CurrentScalingSchema,
})

export type ServiceScalingPatchResponse = z.infer<typeof ServiceScalingPatchResponseSchema>

export const ServiceReplicaScalingPatchRequestSchema = z.object({
  minReplicaMemoryGb: z
    .number()
    .min(8)
    .max(356)
    .multipleOf(4)
    .meta({
      description:
        "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal.",
      examples: [16],
    })
    .exactOptional(),
  maxReplicaMemoryGb: z
    .number()
    .min(8)
    .max(356)
    .multipleOf(4)
    .meta({
      description:
        "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal.",
      examples: [120],
    })
    .exactOptional(),
  autoscalingMode: z
    .enum(['vertical', 'horizontal'])
    .meta({
      description:
        'Target autoscaling mode. Omit to keep the service on its current mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Switching to horizontal requires the feature to be enabled for the organization.',
      examples: ['vertical'],
    })
    .exactOptional(),
  numReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        'Fixed replica count for vertical autoscaling (autoscalingMode "vertical"). Mutually exclusive with minReplicas/maxReplicas. When switching to vertical (autoscalingMode "vertical") with numReplicas and no memory, the service\'s stored baseline per-replica memory is kept as the new vertical range.',
      examples: [3],
    })
    .exactOptional(),
  minReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
      examples: [1],
    })
    .exactOptional(),
  maxReplicas: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
      examples: [5],
    })
    .exactOptional(),
  idleScaling: z
    .boolean()
    .meta({
      description:
        'When set to true the service is allowed to scale down to zero when idle. True by default.',
    })
    .exactOptional(),
  idleTimeoutMinutes: z
    .number()
    .meta({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' })
    .exactOptional(),
  profile: z
    .string()
    .meta({
      description:
        "Custom instance profile. Omit to leave the current profile unchanged. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. A BYOC profile (e.g. 'v1-standard-byoc-16') is a pin: minReplicaMemoryGb and maxReplicaMemoryGb must both be sent and equal that profile's memory size, and a memory range cannot be combined with it. To move a pinned BYOC service to a memory range, send the range without a profile, or with 'v1-default'. A non-BYOC custom profile other than v2-default cannot be combined with a memory change; send the profile alone to change only the name. The profile cannot switch a service between Gen 1 and Gen 2 hardware (to or from 'v2-default'): the request is rejected with a 400 error; contact support to move it. While a schedule entry is active the new profile is stored on the schedule base config and the running service keeps the entry profile until the window ends. Use the serviceProfiles endpoint to list the profiles available to the organization.",
    })
    .exactOptional(),
})

export type ServiceReplicaScalingPatchRequest = z.infer<
  typeof ServiceReplicaScalingPatchRequestSchema
>

export const ServicePasswordPatchResponseSchema = z.object({
  password: z
    .string()
    .meta({
      description:
        "New service password. Provided only if there was no 'newPasswordHash' in the request",
    })
    .exactOptional(),
})

export type ServicePasswordPatchResponse = z.infer<typeof ServicePasswordPatchResponseSchema>

export const ServicePasswordPatchRequestSchema = z.object({
  newPasswordHash: z
    .string()
    .meta({
      description:
        'Optional password hash. Used to avoid password transmission over network. If not provided a new password is generated and is provided in the response. Otherwise this hash is used. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
    })
    .exactOptional(),
  newDoubleSha1Hash: z
    .string()
    .meta({
      description:
        "Optional double SHA1 password hash for MySQL protocol. If newPasswordHash is not provided this key will be ignored and the generated password will be used. Algorithm: echo -n \"yourpassword\" | sha1sum | tr -d '-' | xxd -r -p | sha1sum | tr -d '-'",
    })
    .exactOptional(),
})

export type ServicePasswordPatchRequest = z.infer<typeof ServicePasswordPatchRequestSchema>

export const ServicPrivateEndpointePostRequestSchema = z.object({
  id: z.string().meta({ description: 'Private endpoint identifier' }),
  description: z.string().meta({ description: 'Description of private endpoint' }).exactOptional(),
})

export type ServicPrivateEndpointePostRequest = z.infer<
  typeof ServicPrivateEndpointePostRequestSchema
>

export const ServiceClickhouseSettingsPatchRequestSchema = z.object({
  settings: ServiceClickhouseSettingsMapSchema,
})

export type ServiceClickhouseSettingsPatchRequest = z.infer<
  typeof ServiceClickhouseSettingsPatchRequestSchema
>

export const BackupConfigurationPatchRequestSchema = z.object({
  backupPeriodInHours: z
    .number()
    .nullable()
    .meta({ description: 'The interval in hours between each backup.' })
    .exactOptional(),
  backupRetentionPeriodInHours: z
    .number()
    .nullable()
    .meta({
      description:
        'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
    })
    .exactOptional(),
  backupStartTime: z
    .string()
    .nullable()
    .meta({
      description:
        'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
    })
    .exactOptional(),
})

export type BackupConfigurationPatchRequest = z.infer<typeof BackupConfigurationPatchRequestSchema>

export const SnapshotConfigurationPatchRequestSchema = z.object({
  enabled: z
    .boolean()
    .meta({ description: 'Whether scheduled snapshots are enabled for the service.' })
    .exactOptional(),
  gap: z
    .number()
    .meta({
      description:
        'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
    })
    .exactOptional(),
  timeFrame: z
    .number()
    .meta({
      description:
        'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
    })
    .exactOptional(),
})

export type SnapshotConfigurationPatchRequest = z.infer<
  typeof SnapshotConfigurationPatchRequestSchema
>

export const ApiKeyPostResponseSchema = z.object({
  key: ApiKeySchema.exactOptional(),
  keyId: z
    .string()
    .meta({
      description: "Generated key ID. Provided only if there was no 'hashData' in the request.",
    })
    .exactOptional(),
  keySecret: z
    .string()
    .meta({
      description: "Generated key secret. Provided only if there was no 'hashData' in the request.",
    })
    .exactOptional(),
})

export type ApiKeyPostResponse = z.infer<typeof ApiKeyPostResponseSchema>

export const ApiKeyPostRequestSchema = z.object({
  name: z.string().meta({ description: 'Name of the key.' }),
  expireAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
    })
    .exactOptional(),
  state: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        "Initial state of the key: 'enabled', 'disabled'. If not provided the new key will be 'enabled'.",
    })
    .exactOptional(),
  hashData: ApiKeyHashDataSchema.exactOptional(),
  roles: z
    .array(z.enum(['admin', 'developer', 'query_endpoints']))
    .meta({
      description:
        'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key. Contains at least 1 element.',
      deprecated: true,
    })
    .exactOptional(),
  assignedRoleIds: z
    .array(z.uuid())
    .meta({ description: 'Array of role UUIDs to assign to the API key' })
    .exactOptional(),
  ipAccessList: z
    .array(IpAccessListEntrySchema)
    .meta({ description: 'List of IP addresses allowed to access the API using this key' })
    .exactOptional(),
})

export type ApiKeyPostRequest = z.infer<typeof ApiKeyPostRequestSchema>

export const ApiKeyPatchRequestSchema = z.object({
  name: z.string().meta({ description: 'Name of the key' }).exactOptional(),
  roles: z
    .array(z.enum(['admin', 'developer', 'query_endpoints']))
    .meta({
      description: 'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key.',
      deprecated: true,
    })
    .exactOptional(),
  assignedRoleIds: z
    .array(z.uuid())
    .meta({ description: 'Array of role UUIDs to assign to the API key' })
    .exactOptional(),
  expireAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Timestamp the key expires. If `null` or is empty the key never expires. ISO-8601.',
    })
    .exactOptional(),
  state: z
    .enum(['enabled', 'disabled'])
    .meta({ description: "State of the key: 'enabled', 'disabled'." })
    .exactOptional(),
  ipAccessList: z
    .array(IpAccessListEntrySchema)
    .meta({ description: 'List of IP addresses allowed to access the API using this key' })
    .exactOptional(),
})

export type ApiKeyPatchRequest = z.infer<typeof ApiKeyPatchRequestSchema>

export const MemberPatchRequestSchema = z.object({
  role: z
    .enum(['admin', 'developer'])
    .meta({
      description:
        'DEPRECATED. Use `assignedRoleIds` instead. Role of the member in the organization.',
      deprecated: true,
    })
    .exactOptional(),
  assignedRoleIds: z
    .array(z.string())
    .meta({ description: 'List of role IDs to assign to the member' })
    .exactOptional(),
})

export type MemberPatchRequest = z.infer<typeof MemberPatchRequestSchema>

export const InvitationPostRequestSchema = z.object({
  email: z
    .email()
    .meta({
      description:
        'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
    }),
  role: z
    .enum(['admin', 'developer'])
    .meta({
      description:
        'DEPRECATED. Use `assignedRoleIds` instead. Role to assign to the invited user in the organization.',
      deprecated: true,
    })
    .exactOptional(),
  assignedRoleIds: z
    .array(z.string())
    .meta({
      description: 'List of role IDs to assign to the invited user when they accept the invitation',
    })
    .exactOptional(),
})

export type InvitationPostRequest = z.infer<typeof InvitationPostRequestSchema>

export const MemberNotificationSettingsPatchRequestSchema = z.object({
  rules: z
    .array(NotificationSettingRuleSchema)
    .min(1)
    .max(100)
    .meta({ description: 'Rules to apply. Every rule is applied, in the order given.' }),
})

export type MemberNotificationSettingsPatchRequest = z.infer<
  typeof MemberNotificationSettingsPatchRequestSchema
>

export const ClickPipePostRequestSchema = z.object({
  name: z.string().meta({ description: 'Name of the ClickPipe.' }),
  source: ClickPipePostSourceSchema,
  destination: ClickPipeMutateDestinationSchema,
  fieldMappings: z
    .array(ClickPipeFieldMappingSchema)
    .meta({
      description:
        'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
    })
    .exactOptional(),
  scaling: ClickPipeScalingSchema.exactOptional(),
  settings: ClickPipeSettingsPutRequestSchema.exactOptional(),
  startPaused: z
    .boolean()
    .meta({
      description:
        'Create the ClickPipe in the Stopped state instead of starting ingestion immediately. Start it later with the state endpoint. Not supported for database ClickPipes.',
    })
    .exactOptional(),
})

export type ClickPipePostRequest = z.infer<typeof ClickPipePostRequestSchema>

export const ClickPipeSchemaDiscoveryRequestSchema = z.object({
  source: ClickPipeSchemaDiscoverySourceSchema,
})

export type ClickPipeSchemaDiscoveryRequest = z.infer<typeof ClickPipeSchemaDiscoveryRequestSchema>

export const ClickPipePatchRequestSchema = z.object({
  name: z.string().meta({ description: 'Name of the ClickPipe.' }).exactOptional(),
  source: ClickPipePatchSourceSchema.exactOptional(),
  destination: ClickPipePatchDestinationSchema.exactOptional(),
  fieldMappings: z
    .array(ClickPipeFieldMappingSchema)
    .meta({
      description:
        'Field mappings of the ClickPipe. This will not update the table schema, only the ClickPipe configuration.',
    })
    .exactOptional(),
  settings: ClickPipeSettingsPutRequestSchema.exactOptional(),
})

export type ClickPipePatchRequest = z.infer<typeof ClickPipePatchRequestSchema>

export const ClickPipeScalingPatchRequestSchema = z.object({
  replicas: z
    .int()
    .min(1)
    .max(40)
    .meta({ description: 'Number of replicas to scale to. Use to scale Kafka pipes.' })
    .exactOptional(),
  concurrency: z
    .int()
    .min(0)
    .max(34)
    .meta({
      description: 'Number of concurrency to scale to. Use to scale S3 pipes.',
      deprecated: true,
    })
    .exactOptional(),
  replicaCpuMillicores: z
    .int()
    .min(125)
    .max(2000)
    .meta({ description: 'CPU in millicores for each replica. Use to scale streaming pipes.' })
    .exactOptional(),
  replicaMemoryGb: z
    .number()
    .min(0.5)
    .max(8)
    .meta({ description: 'Memory in GB for each replica. Use to scale streaming pipes.' })
    .exactOptional(),
})

export type ClickPipeScalingPatchRequest = z.infer<typeof ClickPipeScalingPatchRequestSchema>

export const ClickPipeStatePatchRequestSchema = z.object({
  command: z
    .enum(['start', 'stop', 'resync'])
    .meta({ description: "Command to change the state: 'start', 'stop', 'resync'." }),
})

export type ClickPipeStatePatchRequest = z.infer<typeof ClickPipeStatePatchRequestSchema>

export const ClickPipesCdcScalingPatchRequestSchema = z.object({
  replicaCpuMillicores: z
    .int()
    .min(1000)
    .max(32000)
    .multipleOf(1000)
    .meta({ description: 'CPU in millicores for DB ClickPipes.', examples: [2000] })
    .exactOptional(),
  replicaMemoryGb: z
    .number()
    .min(4)
    .max(128)
    .multipleOf(4)
    .meta({
      description: 'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
      examples: [8],
    })
    .exactOptional(),
})

export type ClickPipesCdcScalingPatchRequest = z.infer<
  typeof ClickPipesCdcScalingPatchRequestSchema
>

export const ByocInfrastructurePostRequestSchema = z.object({
  regionId: z
    .enum([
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
    ])
    .meta({ description: 'Region in which the BYOC infrastructure will be located' }),
  accountId: z
    .string()
    .meta({
      description:
        'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
      examples: ['123456789012'],
    }),
  availabilityZoneSuffixes: z
    .array(z.enum(['a', 'b', 'c', 'd', 'e', 'f']))
    .meta({ description: 'List of availability zone suffixes' })
    .exactOptional(),
  vpcCidrRange: z
    .string()
    .meta({
      description:
        'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
      examples: ['10.0.0.0/16'],
    })
    .exactOptional(),
  externalId: z
    .string()
    .meta({
      description:
        'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
      examples: ['ch-0a1b2c3d4e5f6789'],
    })
    .exactOptional(),
  tenantId: z
    .string()
    .meta({
      description: 'Azure only (required for Azure regions): Entra tenant ID of the subscription',
    })
    .exactOptional(),
  servicePrincipalClientId: z
    .string()
    .meta({
      description:
        'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
    })
    .exactOptional(),
  vpcId: z
    .string()
    .meta({
      description:
        'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
      examples: ['vpc-0abc1234def567890'],
    })
    .exactOptional(),
  privateSubnetIds: z
    .array(z.string())
    .meta({
      description:
        'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
    })
    .exactOptional(),
  publicSubnetIds: z
    .array(z.string())
    .meta({ description: 'AWS BYO-VPC only: public subnet IDs (at most 6 entries)' })
    .exactOptional(),
  gcpPodCidrRangeNames: z
    .array(z.string())
    .meta({
      description:
        'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
    })
    .exactOptional(),
  gcpSharedVpcHostProjectId: z
    .string()
    .meta({
      description:
        'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
    })
    .exactOptional(),
  tags: ByocInfrastructureTagsSchema.exactOptional(),
  accessModel: z
    .string()
    .meta({
      description:
        'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
    })
    .exactOptional(),
  restrictedFacts: ByocRestrictedFactsSchema.exactOptional(),
  displayName: z
    .string()
    .meta({ description: 'Human readable name for infrastructure' })
    .exactOptional(),
})

export type ByocInfrastructurePostRequest = z.infer<typeof ByocInfrastructurePostRequestSchema>

export const ByocInfrastructureValidatePostRequestSchema = z.object({
  regionId: z
    .enum([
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
    ])
    .meta({ description: 'Region in which the BYOC infrastructure will be located' }),
  accountId: z
    .string()
    .meta({
      description:
        'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
      examples: ['123456789012'],
    }),
  availabilityZoneSuffixes: z
    .array(z.enum(['a', 'b', 'c', 'd', 'e', 'f']))
    .meta({ description: 'List of availability zone suffixes' })
    .exactOptional(),
  vpcCidrRange: z
    .string()
    .meta({
      description:
        'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
      examples: ['10.0.0.0/16'],
    })
    .exactOptional(),
  externalId: z
    .string()
    .meta({
      description:
        'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
      examples: ['ch-0a1b2c3d4e5f6789'],
    })
    .exactOptional(),
  tenantId: z
    .string()
    .meta({
      description: 'Azure only (required for Azure regions): Entra tenant ID of the subscription',
    })
    .exactOptional(),
  servicePrincipalClientId: z
    .string()
    .meta({
      description:
        'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
    })
    .exactOptional(),
  vpcId: z
    .string()
    .meta({
      description:
        'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
      examples: ['vpc-0abc1234def567890'],
    })
    .exactOptional(),
  privateSubnetIds: z
    .array(z.string())
    .meta({
      description:
        'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
    })
    .exactOptional(),
  publicSubnetIds: z
    .array(z.string())
    .meta({ description: 'AWS BYO-VPC only: public subnet IDs (at most 6 entries)' })
    .exactOptional(),
  gcpPodCidrRangeNames: z
    .array(z.string())
    .meta({
      description:
        'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
    })
    .exactOptional(),
  gcpSharedVpcHostProjectId: z
    .string()
    .meta({
      description:
        'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
    })
    .exactOptional(),
  tags: ByocInfrastructureTagsSchema.exactOptional(),
  accessModel: z
    .string()
    .meta({
      description:
        'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
    })
    .exactOptional(),
  restrictedFacts: ByocRestrictedFactsSchema.exactOptional(),
})

export type ByocInfrastructureValidatePostRequest = z.infer<
  typeof ByocInfrastructureValidatePostRequestSchema
>

export const ByocInfrastructureEnrollmentTokenPostRequestSchema = z.object({
  ttlSeconds: z
    .int()
    .min(3600)
    .max(86400)
    .meta({
      description:
        'Lifetime of the token in seconds: whole minutes between 3600 and 86400. Omitted: four hours',
    })
    .exactOptional(),
})

export type ByocInfrastructureEnrollmentTokenPostRequest = z.infer<
  typeof ByocInfrastructureEnrollmentTokenPostRequestSchema
>

export const ByocInfrastructurePatchRequestSchema = z.object({
  displayName: z
    .string()
    .meta({ description: 'Human readable name for infrastructure object' })
    .exactOptional(),
  enablePrivateLink: z
    .boolean()
    .meta({
      description:
        'Enable or disable private link connectivity on the infrastructure. Disabling is rejected while any service in the organization has active private endpoints',
    })
    .exactOptional(),
  gcpPscSubnetId: z
    .string()
    .meta({
      description:
        'GCP BYO-VPC only: customer-provided Private Service Connect NAT subnet name required to enable private link. Only accepted together with `enablePrivateLink: true`',
    })
    .exactOptional(),
  enablePrivateLoadBalancer: z
    .boolean()
    .meta({
      description: 'Enable or disable the private (internal) load balancer of the infrastructure',
    })
    .exactOptional(),
  enablePublicLoadBalancer: z
    .boolean()
    .meta({
      description:
        'Enable or disable the public (internet-facing) load balancer of the infrastructure',
    })
    .exactOptional(),
  tags: ByocInfrastructureTagsSchema.exactOptional(),
})

export type ByocInfrastructurePatchRequest = z.infer<typeof ByocInfrastructurePatchRequestSchema>

export const PublicQueryApiEndpointRequestSchema = z.object({
  name: z.string().regex(/\S/).min(1).meta({ description: 'Name of the Query API endpoint.' }),
  sql: z.string().regex(/\S/).max(4194304).meta({ description: 'SQL executed by the endpoint.' }),
  database: z
    .string()
    .regex(/\S/)
    .meta({ description: 'Database used by the Query API endpoint.' }),
  parameters: z
    .record(z.string(), z.string())
    .default({})
    .meta({ description: 'Default query parameters.' })
    .exactOptional(),
  apiKeyIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
    )
    .min(1)
    .meta({ description: 'API key IDs allowed to call the endpoint.' }),
  roles: z
    .array(z.string().min(1))
    .min(1)
    .meta({ description: 'Database roles used by the endpoint.' }),
  allowedOrigins: z
    .array(z.string())
    .default([])
    .meta({ description: 'Origins allowed by the endpoint CORS policy.' })
    .exactOptional(),
})

export type PublicQueryApiEndpointRequest = z.infer<typeof PublicQueryApiEndpointRequestSchema>

export const PublicSavedQueryRequestSchema = z.object({
  name: z.string().min(1).meta({ description: 'Name of the saved query.' }),
  sql: z.string().max(4194304).meta({ description: 'Saved SQL query.' }),
  database: z.string().meta({ description: 'Database used by the saved query.' }),
  parameters: z
    .record(z.string(), z.string())
    .default({})
    .meta({ description: 'Default query parameters.' })
    .exactOptional(),
})

export type PublicSavedQueryRequest = z.infer<typeof PublicSavedQueryRequestSchema>

export const UdfArgumentSchema = z.object({
  name: z
    .string()
    .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
    .meta({ description: 'Name of the argument. Required for Native and JSONEachRow formats.' }),
  type: z.string().meta({ description: 'ClickHouse data type of the argument.' }),
})

export type UdfArgument = z.infer<typeof UdfArgumentSchema>

export const UdfCreateRequestSchema = z.xor([
  z.object({
    uploadId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Identifier of the uploaded source archive.' }),
    runtime: z.enum(['python3.11', 'native']),
    arguments: z.array(UdfArgumentSchema),
    returnType: z.string(),
    returnName: z
      .union([z.string().regex(/^[A-Za-z][A-Za-z0-9_]*$/), z.null()])
      .default(null)
      .exactOptional(),
    commandReadTimeout: z.int().gt(0).default(10000).exactOptional(),
    commandWriteTimeout: z.int().gt(0).default(10000).exactOptional(),
    memoryLimitMib: z
      .union([z.int().min(1).max(1048576), z.null()])
      .default(null)
      .exactOptional(),
    sendChunkHeader: z.boolean().default(false).exactOptional(),
    deterministic: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
      })
      .exactOptional(),
    format: z.string().default('TabSeparated').exactOptional(),
    sandboxType: z.enum(['basic', 'netenable']).default('basic').exactOptional(),
    type: z.literal('executable'),
    poolSize: z
      .union([z.null()])
      .default(null)
      .meta({ description: 'Always null — an executable UDF has no command pool.' })
      .exactOptional(),
    maxCommandExecutionTime: z
      .union([z.int().gt(0), z.null()])
      .default(10)
      .exactOptional(),
    functionName: z
      .string()
      .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
      .max(64),
  }),
  z.object({
    uploadId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Identifier of the uploaded source archive.' }),
    runtime: z.enum(['python3.11', 'native']),
    arguments: z.array(UdfArgumentSchema),
    returnType: z.string(),
    returnName: z
      .union([z.string().regex(/^[A-Za-z][A-Za-z0-9_]*$/), z.null()])
      .default(null)
      .exactOptional(),
    commandReadTimeout: z.int().gt(0).default(10000).exactOptional(),
    commandWriteTimeout: z.int().gt(0).default(10000).exactOptional(),
    memoryLimitMib: z
      .union([z.int().min(1).max(1048576), z.null()])
      .default(null)
      .exactOptional(),
    sendChunkHeader: z.boolean().default(false).exactOptional(),
    deterministic: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
      })
      .exactOptional(),
    format: z.string().default('TabSeparated').exactOptional(),
    sandboxType: z.enum(['basic', 'netenable']).default('basic').exactOptional(),
    type: z.literal('executable_pool'),
    poolSize: z.int().gt(0).default(3).exactOptional(),
    maxCommandExecutionTime: z.int().gt(0).default(10).exactOptional(),
    functionName: z
      .string()
      .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
      .max(64),
  }),
])

export type UdfCreateRequest = z.infer<typeof UdfCreateRequestSchema>

export const UdfVersionCreateRequestSchema = z.xor([
  z.object({
    uploadId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Identifier of the uploaded source archive.' }),
    runtime: z.enum(['python3.11', 'native']),
    arguments: z.array(UdfArgumentSchema),
    returnType: z.string(),
    returnName: z
      .union([z.string().regex(/^[A-Za-z][A-Za-z0-9_]*$/), z.null()])
      .default(null)
      .exactOptional(),
    commandReadTimeout: z.int().gt(0).default(10000).exactOptional(),
    commandWriteTimeout: z.int().gt(0).default(10000).exactOptional(),
    memoryLimitMib: z
      .union([z.int().min(1).max(1048576), z.null()])
      .default(null)
      .exactOptional(),
    sendChunkHeader: z.boolean().default(false).exactOptional(),
    deterministic: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
      })
      .exactOptional(),
    format: z.string().default('TabSeparated').exactOptional(),
    sandboxType: z.enum(['basic', 'netenable']).default('basic').exactOptional(),
    type: z.literal('executable'),
    poolSize: z
      .union([z.null()])
      .default(null)
      .meta({ description: 'Always null — an executable UDF has no command pool.' })
      .exactOptional(),
    maxCommandExecutionTime: z
      .union([z.int().gt(0), z.null()])
      .default(10)
      .exactOptional(),
  }),
  z.object({
    uploadId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Identifier of the uploaded source archive.' }),
    runtime: z.enum(['python3.11', 'native']),
    arguments: z.array(UdfArgumentSchema),
    returnType: z.string(),
    returnName: z
      .union([z.string().regex(/^[A-Za-z][A-Za-z0-9_]*$/), z.null()])
      .default(null)
      .exactOptional(),
    commandReadTimeout: z.int().gt(0).default(10000).exactOptional(),
    commandWriteTimeout: z.int().gt(0).default(10000).exactOptional(),
    memoryLimitMib: z
      .union([z.int().min(1).max(1048576), z.null()])
      .default(null)
      .exactOptional(),
    sendChunkHeader: z.boolean().default(false).exactOptional(),
    deterministic: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Marks the UDF as deterministic so ClickHouse can reuse cached query results. Only set this when the UDF always returns the same result for the same arguments.',
      })
      .exactOptional(),
    format: z.string().default('TabSeparated').exactOptional(),
    sandboxType: z.enum(['basic', 'netenable']).default('basic').exactOptional(),
    type: z.literal('executable_pool'),
    poolSize: z.int().gt(0).default(3).exactOptional(),
    maxCommandExecutionTime: z.int().gt(0).default(10).exactOptional(),
  }),
])

export type UdfVersionCreateRequest = z.infer<typeof UdfVersionCreateRequestSchema>

export const PublicQueryApiEndpointListItemSchema = z.strictObject({
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    )
    .meta({ description: 'Unique ID of the Query API endpoint.' }),
  name: z.string().meta({ description: 'Name of the Query API endpoint.' }),
  database: z.string().meta({ description: 'Database used by the Query API endpoint.' }),
  apiKeyIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
    )
    .meta({ description: 'API key IDs allowed to call the endpoint.' }),
  roles: z.array(z.string()).meta({ description: 'Database roles used by the endpoint.' }),
  allowedOrigins: z
    .array(z.string())
    .meta({ description: 'Origins allowed by the endpoint CORS policy.' }),
  url: z
    .url()
    .meta({
      description: 'Public URL used to execute the endpoint.',
      examples: ['https://queries.clickhouse.cloud/run/00000000-0000-0000-0000-000000000000'],
    }),
  ownerType: z
    .enum(['user', 'queryApiEndpoint'])
    .meta({
      description:
        'Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API.',
    }),
})

export type PublicQueryApiEndpointListItem = z.infer<typeof PublicQueryApiEndpointListItemSchema>

export const PublicQueryApiEndpointSchema = z.strictObject({
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    )
    .meta({ description: 'Unique ID of the Query API endpoint.' }),
  name: z.string().meta({ description: 'Name of the Query API endpoint.' }),
  sql: z.string().max(4194304).meta({ description: 'SQL executed by the endpoint.' }),
  database: z.string().meta({ description: 'Database used by the Query API endpoint.' }),
  parameters: z.record(z.string(), z.string()).meta({ description: 'Query parameters.' }),
  apiKeyIds: z
    .array(
      z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        ),
    )
    .meta({ description: 'API key IDs allowed to call the endpoint.' }),
  roles: z.array(z.string()).meta({ description: 'Database roles used by the endpoint.' }),
  allowedOrigins: z
    .array(z.string())
    .meta({ description: 'Origins allowed by the endpoint CORS policy.' }),
  url: z
    .url()
    .meta({
      description: 'Public URL used to execute the endpoint.',
      examples: ['https://queries.clickhouse.cloud/run/00000000-0000-0000-0000-000000000000'],
    }),
  ownerType: z
    .enum(['user', 'queryApiEndpoint'])
    .meta({
      description:
        'Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API.',
    }),
})

export type PublicQueryApiEndpoint = z.infer<typeof PublicQueryApiEndpointSchema>

export const PublicSavedQueryListItemSchema = z.strictObject({
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    )
    .meta({ description: 'Unique ID of the saved query.' }),
  name: z.string().meta({ description: 'Name of the saved query.' }),
  database: z.string().meta({ description: 'Database used by the saved query.' }),
})

export type PublicSavedQueryListItem = z.infer<typeof PublicSavedQueryListItemSchema>

export const PublicSavedQuerySchema = z.strictObject({
  id: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    )
    .meta({ description: 'Unique ID of the saved query.' }),
  name: z.string().meta({ description: 'Name of the saved query.' }),
  sql: z.string().max(4194304).meta({ description: 'Saved SQL query.' }),
  database: z.string().meta({ description: 'Database used by the saved query.' }),
  parameters: z.record(z.string(), z.string()).meta({ description: 'Query parameters.' }),
})

export type PublicSavedQuery = z.infer<typeof PublicSavedQuerySchema>

export const UdfUploadSessionSchema = z.strictObject({
  uploadId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    )
    .meta({ description: 'Identifier of the uploaded source archive.' }),
  uploadUrl: z.url().meta({ description: 'Presigned URL for uploading the source archive.' }),
  expiresAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Presigned-URL expiry timestamp.' }),
})

export type UdfUploadSession = z.infer<typeof UdfUploadSessionSchema>

export const UdfArgumentOutputSchema = z.strictObject({
  name: z
    .string()
    .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
    .meta({ description: 'Name of the argument. Required for Native and JSONEachRow formats.' }),
  type: z.string().meta({ description: 'ClickHouse data type of the argument.' }),
})

export type UdfArgumentOutput = z.infer<typeof UdfArgumentOutputSchema>

export const UdfSchema = z.strictObject({
  functionName: z
    .string()
    .meta({ description: 'Name of the UDF. Unique within the organization.' }),
  version: z
    .int()
    .gt(0)
    .meta({ description: 'Version number of the UDF.', examples: [1] }),
  status: z
    .enum(['building', 'error', 'ready'])
    .meta({ description: 'Build state of this UDF version.' }),
  runtime: z
    .enum(['python3.11', 'native'])
    .meta({ description: 'Runtime used to execute the UDF command.' }),
  type: z.enum(['executable', 'executable_pool']).meta({ description: 'Executable UDF type.' }),
  arguments: z
    .array(UdfArgumentOutputSchema)
    .meta({ description: 'Arguments passed to the UDF command.' }),
  returnType: z.string().meta({ description: 'ClickHouse data type of the returned value.' }),
  returnName: z
    .union([z.string(), z.null()])
    .meta({ description: 'Name of the returned value, or null when unnamed.' }),
  poolSize: z
    .union([z.int().gt(0), z.null()])
    .meta({ description: 'Command pool size for executable_pool UDFs.' }),
  commandReadTimeout: z
    .int()
    .gt(0)
    .meta({ description: 'Command stdout read timeout in milliseconds.' }),
  commandWriteTimeout: z
    .int()
    .gt(0)
    .meta({ description: 'Command stdin write timeout in milliseconds.' }),
  maxCommandExecutionTime: z
    .union([z.int().gt(0), z.null()])
    .meta({ description: 'Maximum command execution time in seconds for executable_pool UDFs.' }),
  memoryLimitMib: z
    .union([z.int().min(1).max(1048576), z.null()])
    .default(null)
    .meta({
      description:
        'Maximum memory, in MiB, available to each UDF sandbox process. Null uses the sandbox default.',
    }),
  sendChunkHeader: z
    .boolean()
    .meta({ description: 'Whether ClickHouse sends a row-count chunk header.' }),
  deterministic: z
    .boolean()
    .meta({ description: 'Whether ClickHouse may reuse cached query results for this UDF.' }),
  format: z.string().meta({ description: 'Input and output format used by the UDF command.' }),
  sandboxType: z.enum(['basic', 'netenable']).meta({ description: 'Sandbox isolation level.' }),
  sandboxVersion: z.enum(['v1', 'v2', 'v3']).meta({ description: 'Sandbox runtime version.' }),
  error: z
    .union([z.string(), z.null()])
    .meta({ description: 'Build error, or null when no build error is present.' }),
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation timestamp.' }),
  updatedAt: z.iso.datetime({ offset: true }).meta({ description: 'Last-update timestamp.' }),
})

export type Udf = z.infer<typeof UdfSchema>

export const UdfAttachmentSchema = z.strictObject({
  functionName: z.string().meta({ description: 'Name of the UDF.' }),
  serviceId: z
    .uuid()
    .regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
    )
    .meta({ description: 'ID of the attached service.' }),
  status: z
    .enum(['deployed', 'deprovisioning', 'error', 'provisioning', 'standby'])
    .meta({ description: 'Current attachment lifecycle state.' }),
  version: z
    .int()
    .gt(0)
    .meta({ description: 'Attached UDF version.', examples: [1] }),
})

export type UdfAttachment = z.infer<typeof UdfAttachmentSchema>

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
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: WhoamiSchema.exactOptional(),
  }),
})

export const getV1OrganizationsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(250)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(OrganizationSchema).exactOptional(),
    limit: z
      .int()
      .meta({ description: 'Maximum number of results returned in this page.' })
      .exactOptional(),
    nextCursor: z
      .string()
      .nullable()
      .meta({
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      })
      .exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: OrganizationSchema.exactOptional(),
  }),
})

export const patchV1OrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  json: OrganizationPatchRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: OrganizationSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdPrometheusHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({ filtered_metrics: z.string().exactOptional() }),
})

export const getV1OrganizationsOrganizationIdPrometheusDiscoveryHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({ filtered_metrics: z.string().exactOptional() }),
  response: z.array(PrometheusDiscoveryTargetGroupSchema),
})

export const getV1OrganizationsOrganizationIdRolesHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(250)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(RBACRoleSchema).exactOptional(),
    limit: z
      .int()
      .meta({ description: 'Maximum number of results returned in this page.' })
      .exactOptional(),
    nextCursor: z
      .string()
      .nullable()
      .meta({
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      })
      .exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdRolesHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  json: RoleCreateRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: RBACRoleSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), roleId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: RBACRoleSchema.exactOptional(),
  }),
})

export const deleteV1OrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), roleId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
  }),
})

export const patchV1OrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), roleId: z.uuid() }),
  json: RoleUpdateRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: RBACRoleSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdQuotasHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(OrganizationQuotaSchema).exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdQuotasQuotaCodeHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), quotaCode: z.string() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: OrganizationQuotaSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdServiceProfilesHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({ region_id: z.string().exactOptional(), byoc_id: z.uuid().exactOptional() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(ServiceProfileSchema).exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdPreviewsHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(PublicPreviewSchema).exactOptional(),
  }),
})

export const patchV1OrganizationsOrganizationIdPreviewsPreviewIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), previewId: z.string() }),
  json: PublicPreviewPatchRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: PublicPreviewSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdServicesHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({
    filter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(ServiceSchema).exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdServicesHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  json: ServicePostRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ServicePostResponseSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ServiceSchema.exactOptional(),
  }),
})

export const deleteV1OrganizationsOrganizationIdServicesServiceIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
  }),
})

export const patchV1OrganizationsOrganizationIdServicesServiceIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  json: ServicePatchRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ServiceSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: PrivateEndpointConfigSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ServiceQueryAPIEndpointSchema.exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: InstanceServiceQueryApiEndpointsPostRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ServiceQueryAPIEndpointSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdStateHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  json: ServiceStatePatchRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ServiceSchema.exactOptional(),
  }),
})

export const patchV1OrganizationsOrganizationIdServicesServiceIdScalingHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  json: ServiceScalingPatchRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ServiceSchema.exactOptional(),
  }),
})

export const patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScalingHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ServiceReplicaScalingPatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ServiceScalingPatchResponseSchema.exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdPasswordHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  json: ServicePasswordPatchRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ServicePasswordPatchResponseSchema.exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ServicPrivateEndpointePostRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: InstancePrivateEndpointSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdPrometheusHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  query: z.object({ filtered_metrics: z.string().exactOptional() }),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ScalingScheduleSchema.exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ScalingSchedulePostRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ScalingScheduleSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: UpgradeWindowSchema.exactOptional(),
  }),
})

export const putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  json: UpgradeWindowPutRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: UpgradeWindowSchema.exactOptional(),
  }),
})

export const deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(JwtProviderSchema).exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  json: JwtProviderPostRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: JwtProviderSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), jwtProviderName: z.string() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: JwtProviderSchema.exactOptional(),
    }),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), jwtProviderName: z.string() }),
    json: JwtProviderPutRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: JwtProviderSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), jwtProviderName: z.string() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ServiceClickhouseSettingsListSchema.exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ServiceClickhouseSettingsPatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ServiceClickhouseSettingsPatchResponseSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ServiceClickhouseSettingsSchemaSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), settingName: z.string() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ServiceClickhouseSettingSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), settingName: z.string() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ServiceClickhouseSettingDeleteResponseSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupsHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(BackupSchema).exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), backupId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: BackupSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(250)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(SnapshotSchema).exactOptional(),
    limit: z
      .int()
      .meta({ description: 'Maximum number of results returned in this page.' })
      .exactOptional(),
    totalCount: z
      .int()
      .nullable()
      .meta({
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      })
      .exactOptional(),
    nextCursor: z
      .string()
      .nullable()
      .meta({
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      })
      .exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), snapshotId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: SnapshotSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: BackupConfigurationSchema.exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: BackupConfigurationPatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: BackupConfigurationSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: SnapshotConfigurationSchema.exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: SnapshotConfigurationPatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: SnapshotConfigurationSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ReplicaAwareRoutingSchema.exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ReplicaAwareRoutingPatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ReplicaAwareRoutingSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: BackupBucketSchema.exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  json: BackupBucketPostRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: BackupBucketSchema.exactOptional(),
  }),
})

export const deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler = defineHandler(
  {
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: BackupBucketPatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: BackupBucketSchema.exactOptional(),
    }),
  },
)

export const getV1OrganizationsOrganizationIdKeysHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(250)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(ApiKeySchema).exactOptional(),
    limit: z
      .int()
      .meta({ description: 'Maximum number of results returned in this page.' })
      .exactOptional(),
    totalCount: z
      .int()
      .nullable()
      .meta({
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      })
      .exactOptional(),
    nextCursor: z
      .string()
      .nullable()
      .meta({
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      })
      .exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdKeysHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  json: ApiKeyPostRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ApiKeyPostResponseSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdKeysKeyIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), keyId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ApiKeySchema.exactOptional(),
  }),
})

export const deleteV1OrganizationsOrganizationIdKeysKeyIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), keyId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
  }),
})

export const patchV1OrganizationsOrganizationIdKeysKeyIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), keyId: z.uuid() }),
  json: ApiKeyPatchRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ApiKeySchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdMembersHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(MemberSchema).exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), userId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: MemberSchema.exactOptional(),
  }),
})

export const deleteV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), userId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
  }),
})

export const patchV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), userId: z.uuid() }),
  json: MemberPatchRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: MemberSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(InvitationSchema).exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  json: InvitationPostRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: InvitationSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), invitationId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: InvitationSchema.exactOptional(),
  }),
})

export const deleteV1OrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), invitationId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdActivitiesHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({
    from_date: z.iso.datetime({ offset: true }).exactOptional(),
    to_date: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(ActivitySchema).exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdActivitiesActivityIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), activityId: z.string() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ActivitySchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdNotificationsHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .default(100)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    severity: z
      .string()
      .meta({ examples: ['warning'] })
      .exactOptional(),
    type: z.string().exactOptional(),
    resource_id: z.string().exactOptional(),
    resource_type: z
      .string()
      .meta({ examples: ['service'] })
      .exactOptional(),
    from_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2026-10-01T00:00:00Z'] })
      .exactOptional(),
    to_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2026-10-08T00:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(NotificationSchema).exactOptional(),
    limit: z
      .int()
      .meta({ description: 'Maximum number of results returned in this page.' })
      .exactOptional(),
    nextCursor: z
      .string()
      .nullable()
      .meta({
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      })
      .exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdNotificationTypesHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(NotificationTypeSchema).exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), userId: z.uuid() }),
    query: z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(100)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      type: z
        .string()
        .meta({ examples: ['service_backup_failed'] })
        .exactOptional(),
      resource_id: z.string().exactOptional(),
      resource_type: z
        .string()
        .meta({ examples: ['service'] })
        .exactOptional(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: z.array(NotificationSettingSchema).exactOptional(),
      limit: z
        .int()
        .meta({ description: 'Maximum number of results returned in this page.' })
        .exactOptional(),
      nextCursor: z
        .string()
        .nullable()
        .meta({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        })
        .exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), userId: z.uuid() }),
    json: MemberNotificationSettingsPatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: MemberNotificationSettingsPatchResponseSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdUsageCostHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({
    from_date: z.iso.date(),
    to_date: z.iso.date(),
    filter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: UsageCostSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdInferenceUsageCostHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({ from_date: z.iso.date(), to_date: z.iso.date() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: InferenceUsageCostSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdActiveBalancesHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ActiveBalancesSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdCreditBalancesHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: CreditBalancesSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(ClickPipeSchema).exactOptional(),
    limit: z
      .int()
      .meta({ description: 'Maximum number of results returned in this page.' })
      .exactOptional(),
    totalCount: z
      .int()
      .nullable()
      .meta({
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      })
      .exactOptional(),
    nextCursor: z
      .string()
      .nullable()
      .meta({
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      })
      .exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
  json: ClickPipePostRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ClickPipeSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickPipesServiceContextSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickPipeSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    json: ClickPipePatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickPipeSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickPipeSettingsSchema.exactOptional(),
    }),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    json: ClickPipeSettingsPutRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickPipeSettingsSchema.exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscoveryHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ClickPipeSchemaDiscoveryRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickPipeSchemaDiscoveryResponseSchema.exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScalingHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    json: ClickPipeScalingPatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickPipeSchema.exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdStateHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    json: ClickPipeStatePatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickPipeSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickPipesCdcScalingSchema.exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ClickPipesCdcScalingPatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickPipesCdcScalingSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: z.array(ClickStackDashboardResponseSchema).exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ClickStackCreateDashboardRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackDashboardResponseSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackDashboardId: z.string(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackDashboardResponseSchema.exactOptional(),
    }),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackDashboardId: z.string(),
    }),
    json: ClickStackUpdateDashboardRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackDashboardResponseSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackDashboardId: z.string(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidateHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ClickStackCreateDashboardRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackValidateDashboardResponseSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    query: z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(1000)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      tag: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(32)).max(50),
        )
        .exactOptional(),
      search: z.string().max(512).exactOptional(),
      source: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['saved_search', 'tile', 'inline'])),
        )
        .exactOptional(),
      state: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING'])),
        )
        .exactOptional(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: z.array(ClickStackAlertResponseSchema).exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ClickStackCreateAlertRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackAlertResponseSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: z.array(ClickStackSourceSchema).exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ClickStackSourceSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackSourceSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackSourceId: z.string(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackSourceSchema.exactOptional(),
    }),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackSourceId: z.string(),
    }),
    json: ClickStackSourceSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackSourceSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackSourceId: z.string(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackAlertId: z.string(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackAlertResponseSchema.exactOptional(),
    }),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackAlertId: z.string(),
    }),
    json: ClickStackUpdateAlertRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackAlertResponseSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackAlertId: z.string(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackAlertId: z.string(),
    }),
    json: ClickStackSilenceAlertRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackAlertResponseSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackAlertId: z.string(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    query: z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(1000)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: z.array(ClickStackWebhookSchema).exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ClickStackWebhookInputSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackWebhookSchema.exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidateHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ClickStackWebhookInputSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackValidateWebhookResponseSchema.exactOptional(),
    }),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackWebhookId: z.string(),
    }),
    json: ClickStackWebhookInputSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackWebhookSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackWebhookId: z.string(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: z.array(ClickStackRoleSchema).exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ClickStackCreateRoleRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackRoleSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackRoleId: z.string(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackRoleSchema.exactOptional(),
    }),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackRoleId: z.string(),
    }),
    json: ClickStackUpdateRoleRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackRoleSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackRoleId: z.string(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    query: z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(1000)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: z.array(ClickStackSavedSearchSchema).exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: ClickStackSavedSearchInputSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackSavedSearchSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackSavedSearchId: z.string(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackSavedSearchSchema.exactOptional(),
    }),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackSavedSearchId: z.string(),
    }),
    json: ClickStackSavedSearchInputSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ClickStackSavedSearchSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      clickStackSavedSearchId: z.string(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdPostgresHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(PostgresServiceListItemSchema).exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdPostgresHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  json: PostgresServicePostRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: PostgresServiceSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdPostgresPrometheusHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: PostgresServiceSchema.exactOptional(),
  }),
})

export const deleteV1OrganizationsOrganizationIdPostgresPostgresIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
  }),
})

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
  json: PostgresServicePatchRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: PostgresServiceSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesHandler =
  defineHandler({ param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }) })

export const postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredServiceHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
    json: PostgresServiceRestoreRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: PostgresServiceSchema.exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdPasswordHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
  json: PostgresServiceSetPasswordSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: PostgresServicePasswordResourceSchema.exactOptional(),
  }),
})

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdStateHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
  json: PostgresServiceSetStateSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: PostgresServiceSchema.exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplicaHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
  json: PostgresServiceReadReplicaRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: PostgresServiceSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: PostgresInstanceConfigSchema.exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
  json: PostgresInstanceConfigSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: PostgresInstanceUpdateConfigResponseSchema.exactOptional(),
  }),
})

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
  json: PostgresInstanceConfigSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: PostgresInstanceUpdateConfigResponseSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
  query: z.object({
    from_date: z.iso.datetime({ offset: true }),
    to_date: z.iso.datetime({ offset: true }),
    bucket_size_seconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: PostgresMetricsSchema.exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: PostgresPrivateEndpointSchema.exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
    json: PostgresPrivateEndpointPostRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: PostgresPrivateEndpointSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
    json: PostgresPrivateEndpointPatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: PostgresPrivateEndpointSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(PostgresBackupSchema).exactOptional(),
    limit: z
      .int()
      .meta({ description: 'Maximum number of results returned in this page.' })
      .exactOptional(),
    totalCount: z
      .int()
      .nullable()
      .meta({
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      })
      .exactOptional(),
    nextCursor: z
      .string()
      .nullable()
      .meta({
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      })
      .exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
    query: z.object({
      from_date: z.iso.datetime({ offset: true }),
      to_date: z.iso.datetime({ offset: true }),
      db_name: z.string().exactOptional(),
      db_user: z.string().exactOptional(),
      db_operation: z.string().exactOptional(),
      app: z.string().exactOptional(),
      sort_by: z
        .enum([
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
        ])
        .default('total_duration')
        .exactOptional(),
      sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(20)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: z.array(PostgresSlowQueryPatternSchema).exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), postgresId: z.uuid(), queryId: z.string() }),
    query: z.object({
      db_name: z.string(),
      db_user: z.string(),
      db_operation: z.string(),
      app: z.string().exactOptional(),
      timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: PostgresSlowQueryPatternDetailSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
    query: z.object({
      from_date: z.iso.datetime({ offset: true }),
      to_date: z.iso.datetime({ offset: true }),
      db_name: z.string().exactOptional(),
      db_user: z.string().exactOptional(),
      app: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2000),
        )
        .default(50)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: z.array(PostgresBlockingQuerySchema).exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdLogsHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), postgresId: z.uuid() }),
  query: z.object({
    from_date: z.iso.datetime({ offset: true }),
    to_date: z.iso.datetime({ offset: true }),
    body_contains: z.string().exactOptional(),
    severity: z
      .enum(['DEBUG', 'LOG', 'INFO', 'NOTICE', 'WARNING', 'ERROR', 'FATAL', 'PANIC'])
      .exactOptional(),
    sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2000),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: z.array(PostgresLogEntrySchema).exactOptional(),
  }),
})

export const getV1OrganizationsOrganizationIdPrivateEndpointConfigHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({ cloud_provider: z.string(), region_id: z.string() }),
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: OrganizationCloudRegionPrivateEndpointConfigSchema.exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdByocInfrastructureHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  json: ByocInfrastructurePostRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ByocConfigSchema.exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdByocInfrastructureValidateHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  json: ByocInfrastructureValidatePostRequestSchema,
  response: z.object({
    status: z
      .number()
      .meta({ description: 'HTTP status code.', examples: [200] })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'Unique id assigned to every request. UUIDv4' })
      .exactOptional(),
    result: ByocInfrastructureValidationSchema.exactOptional(),
  }),
})

export const postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentTokenHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }),
    json: ByocInfrastructureEnrollmentTokenPostRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ByocInfrastructureEnrollmentTokenSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ByocInfrastructureDetailsSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }),
    json: ByocInfrastructurePatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ByocConfigSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ByocInfrastructureProgressSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ByocInfrastructureTagsResponseSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ByocInfrastructurePrivateEndpointConfigSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ByocCustomerAuthorizedAccessSchema.exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }),
    json: ByocCustomerAuthorizedAccessPatchRequestSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ByocCustomerAuthorizedAccessSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: z.array(ReversePrivateEndpointSchema).exactOptional(),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), serviceId: z.uuid() }),
    json: CreateReversePrivateEndpointSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ReversePrivateEndpointSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      reversePrivateEndpointId: z.uuid(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ReversePrivateEndpointSchema.exactOptional(),
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      reversePrivateEndpointId: z.uuid(),
    }),
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
    }),
  })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      reversePrivateEndpointId: z.uuid(),
    }),
    json: UpdateReversePrivateEndpointSchema,
    response: z.object({
      status: z
        .number()
        .meta({ description: 'HTTP status code.', examples: [200] })
        .exactOptional(),
      requestId: z
        .uuid()
        .meta({ description: 'Unique id assigned to every request. UUIDv4' })
        .exactOptional(),
      result: ReversePrivateEndpointSchema.exactOptional(),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsHandler =
  defineHandler({
    param: z.object({
      organizationId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested organization.' }),
      serviceId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested service.' }),
    }),
    query: z.object({
      cursor: z
        .string()
        .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0).max(100),
        )
        .default(100)
        .meta({
          description:
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        })
        .exactOptional(),
    }),
    response: z.strictObject({
      result: z
        .array(PublicQueryApiEndpointListItemSchema)
        .meta({ description: 'Active Query API endpoints for the service.' }),
      limit: z.int().meta({ description: 'Maximum number of results returned in this page.' }),
      totalCount: z
        .union([z.int(), z.null()])
        .meta({
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
      nextCursor: z
        .union([z.string(), z.null()])
        .meta({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
      status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
      requestId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
    }),
  })

export const postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsHandler =
  defineHandler({
    param: z.object({
      organizationId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested organization.' }),
      serviceId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested service.' }),
    }),
    json: PublicQueryApiEndpointRequestSchema,
    response: z.strictObject({
      status: z.int().meta({ description: 'HTTP status code.', examples: [201] }),
      requestId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      result: PublicQueryApiEndpointSchema,
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested organization.' }),
      serviceId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested service.' }),
      endpointId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested Query API endpoint.' }),
    }),
    response: z.strictObject({
      status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
      requestId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      result: PublicQueryApiEndpointSchema,
    }),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested organization.' }),
      serviceId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested service.' }),
      endpointId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested Query API endpoint.' }),
    }),
    json: PublicQueryApiEndpointRequestSchema,
    response: z.strictObject({
      status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
      requestId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      result: PublicQueryApiEndpointSchema,
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested organization.' }),
      serviceId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested service.' }),
      endpointId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested Query API endpoint.' }),
    }),
    response: z.strictObject({
      status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
      requestId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
    }),
  })

export const getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesHandler = defineHandler({
  param: z.object({
    organizationId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'ID of the requested organization.' }),
    serviceId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'ID of the requested service.' }),
  }),
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(100),
      )
      .default(100)
      .meta({
        description:
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
      })
      .exactOptional(),
  }),
  response: z.strictObject({
    result: z
      .array(PublicSavedQueryListItemSchema)
      .meta({ description: 'Saved queries for the service.' }),
    limit: z.int().meta({ description: 'Maximum number of results returned in this page.' }),
    totalCount: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      }),
    nextCursor: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      }),
    status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
    requestId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
  }),
})

export const postV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesHandler = defineHandler({
  param: z.object({
    organizationId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'ID of the requested organization.' }),
    serviceId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'ID of the requested service.' }),
  }),
  json: PublicSavedQueryRequestSchema,
  response: z.strictObject({
    status: z.int().meta({ description: 'HTTP status code.', examples: [201] }),
    requestId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
    result: PublicSavedQuerySchema,
  }),
})

export const getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested organization.' }),
      serviceId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested service.' }),
      queryId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested saved query.' }),
    }),
    response: z.strictObject({
      status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
      requestId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      result: PublicSavedQuerySchema,
    }),
  })

export const putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested organization.' }),
      serviceId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested service.' }),
      queryId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested saved query.' }),
    }),
    json: PublicSavedQueryRequestSchema,
    response: z.strictObject({
      status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
      requestId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      result: PublicSavedQuerySchema,
    }),
  })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested organization.' }),
      serviceId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested service.' }),
      queryId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested saved query.' }),
    }),
    response: z.strictObject({
      status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
      requestId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
    }),
  })

export const postV1OrganizationsOrganizationIdUdfUploadsUrlHandler = defineHandler({
  param: z.object({
    organizationId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'ID of the requested organization.' }),
  }),
  response: z.strictObject({
    status: z.int().meta({ description: 'HTTP status code.', examples: [201] }),
    requestId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
    result: UdfUploadSessionSchema,
  }),
})

export const getV1OrganizationsOrganizationIdUdfsHandler = defineHandler({
  param: z.object({
    organizationId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'ID of the requested organization.' }),
  }),
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(100),
      )
      .default(100)
      .meta({
        description:
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
      })
      .exactOptional(),
  }),
  response: z.strictObject({
    result: z
      .array(UdfSchema)
      .meta({ description: 'Latest version of each UDF in the organization.' }),
    limit: z.int().meta({ description: 'Maximum number of results returned in this page.' }),
    totalCount: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      }),
    nextCursor: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      }),
    status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
    requestId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
  }),
})

export const postV1OrganizationsOrganizationIdUdfsHandler = defineHandler({
  param: z.object({
    organizationId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'ID of the requested organization.' }),
  }),
  json: UdfCreateRequestSchema,
  response: z.strictObject({
    status: z.int().meta({ description: 'HTTP status code.', examples: [201] }),
    requestId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
    result: UdfSchema,
  }),
})

export const getV1OrganizationsOrganizationIdUdfsFunctionNameHandler = defineHandler({
  param: z.object({
    organizationId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'ID of the requested organization.' }),
    functionName: z
      .string()
      .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
      .meta({ description: 'Name of the UDF.' }),
  }),
  response: z.strictObject({
    status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
    requestId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
    result: UdfSchema,
  }),
})

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameHandler = defineHandler({
  param: z.object({
    organizationId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'ID of the requested organization.' }),
    functionName: z
      .string()
      .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
      .meta({ description: 'Name of the UDF.' }),
  }),
  response: z.strictObject({
    status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
    requestId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
  }),
})

export const getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsHandler = defineHandler({
  param: z.object({
    organizationId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'ID of the requested organization.' }),
    functionName: z
      .string()
      .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
      .meta({ description: 'Name of the UDF.' }),
  }),
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(100),
      )
      .default(100)
      .meta({
        description:
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
      })
      .exactOptional(),
  }),
  response: z.strictObject({
    result: z
      .array(UdfAttachmentSchema)
      .meta({ description: 'Current service attachments for the UDF in this page.' }),
    limit: z.int().meta({ description: 'Maximum number of results returned in this page.' }),
    totalCount: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      }),
    nextCursor: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      }),
    status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
    requestId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
  }),
})

export const getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested organization.' }),
      functionName: z
        .string()
        .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
        .meta({ description: 'Name of the UDF.' }),
      serviceId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested service.' }),
    }),
    response: z.strictObject({
      status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
      requestId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      result: UdfAttachmentSchema,
    }),
  })

export const putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested organization.' }),
      functionName: z
        .string()
        .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
        .meta({ description: 'Name of the UDF.' }),
      serviceId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested service.' }),
    }),
    json: z.object({
      version: z
        .int()
        .gt(0)
        .meta({
          description: 'Version to attach. When omitted, the latest ready version is attached.',
          examples: [1],
        })
        .exactOptional(),
    }),
    response: z.strictObject({
      status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
      requestId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      result: UdfAttachmentSchema,
    }),
  })

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler =
  defineHandler({
    param: z.object({
      organizationId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested organization.' }),
      functionName: z
        .string()
        .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
        .meta({ description: 'Name of the UDF.' }),
      serviceId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested service.' }),
    }),
    response: z.strictObject({
      status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
      requestId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
    }),
  })

export const getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsHandler = defineHandler({
  param: z.object({
    organizationId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'ID of the requested organization.' }),
    functionName: z
      .string()
      .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
      .meta({ description: 'Name of the UDF.' }),
  }),
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(100),
      )
      .default(100)
      .meta({
        description:
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
      })
      .exactOptional(),
  }),
  response: z.strictObject({
    result: z.array(UdfSchema).meta({ description: 'Versions of the UDF in this page.' }),
    limit: z.int().meta({ description: 'Maximum number of results returned in this page.' }),
    totalCount: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      }),
    nextCursor: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      }),
    status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
    requestId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
  }),
})

export const postV1OrganizationsOrganizationIdUdfsFunctionNameVersionsHandler = defineHandler({
  param: z.object({
    organizationId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'ID of the requested organization.' }),
    functionName: z
      .string()
      .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
      .meta({ description: 'Name of the UDF.' }),
  }),
  json: UdfVersionCreateRequestSchema,
  response: z.strictObject({
    status: z.int().meta({ description: 'HTTP status code.', examples: [201] }),
    requestId: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
      )
      .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
    result: UdfSchema,
  }),
})

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersionHandler =
  defineHandler({
    param: z.object({
      organizationId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'ID of the requested organization.' }),
      functionName: z
        .string()
        .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
        .meta({ description: 'Name of the UDF.' }),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0),
        )
        .meta({ description: 'Version number of the UDF.', examples: [1] }),
    }),
    response: z.strictObject({
      status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
      requestId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
        )
        .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
    }),
  })
