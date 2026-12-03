import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const JobACLSchema = v.pipe(
  v.partial(
    v.object({ Group: v.string(), JobID: v.string(), Namespace: v.string(), Task: v.string() }),
  ),
  v.metadata({ ref: 'JobACL' }),
)

export type JobACL = v.InferOutput<typeof JobACLSchema>

export const ACLPolicySchema = v.pipe(
  v.partial(
    v.object({
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Description: v.string(),
      JobACL: JobACLSchema,
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Name: v.string(),
      Rules: v.string(),
    }),
  ),
  v.metadata({ ref: 'ACLPolicy' }),
)

export type ACLPolicy = v.InferOutput<typeof ACLPolicySchema>

export const ACLPolicyListStubSchema = v.pipe(
  v.partial(
    v.object({
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Description: v.string(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Name: v.string(),
    }),
  ),
  v.metadata({ ref: 'ACLPolicyListStub' }),
)

export type ACLPolicyListStub = v.InferOutput<typeof ACLPolicyListStubSchema>

export const ACLTokenRoleLinkSchema = v.pipe(
  v.partial(v.object({ ID: v.string(), Name: v.string() })),
  v.metadata({ ref: 'ACLTokenRoleLink' }),
)

export type ACLTokenRoleLink = v.InferOutput<typeof ACLTokenRoleLinkSchema>

export const ACLTokenSchema = v.pipe(
  v.partial(
    v.object({
      AccessorID: v.string(),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      CreateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      ExpirationTTL: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ExpirationTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Global: v.boolean(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Name: v.string(),
      Policies: v.array(v.string()),
      Roles: v.array(ACLTokenRoleLinkSchema),
      SecretID: v.string(),
      Type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ACLToken' }),
)

export type ACLToken = v.InferOutput<typeof ACLTokenSchema>

export const ACLTokenListStubSchema = v.pipe(
  v.partial(
    v.object({
      AccessorID: v.string(),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      CreateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Global: v.boolean(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Name: v.string(),
      Policies: v.array(v.string()),
      Roles: v.array(ACLTokenRoleLinkSchema),
      Type: v.string(),
      expiration_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ACLTokenListStub' }),
)

export type ACLTokenListStub = v.InferOutput<typeof ACLTokenListStubSchema>

export const AffinitySchema = v.pipe(
  v.partial(
    v.object({
      LTarget: v.string(),
      Operand: v.string(),
      RTarget: v.string(),
      Weight: v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(127)),
    }),
  ),
  v.metadata({ ref: 'Affinity' }),
)

export type Affinity = v.InferOutput<typeof AffinitySchema>

export const AllocDeploymentStatusSchema = v.pipe(
  v.partial(
    v.object({
      Canary: v.boolean(),
      Healthy: v.boolean(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AllocDeploymentStatus' }),
)

export type AllocDeploymentStatus = v.InferOutput<typeof AllocDeploymentStatusSchema>

export const AllocStopResponseSchema = v.pipe(
  v.partial(
    v.object({
      EvalID: v.string(),
      Index: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    }),
  ),
  v.metadata({ ref: 'AllocStopResponse' }),
)

export type AllocStopResponse = v.InferOutput<typeof AllocStopResponseSchema>

export const AllocatedCpuResourcesSchema = v.pipe(
  v.partial(
    v.object({
      CpuShares: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'AllocatedCpuResources' }),
)

export type AllocatedCpuResources = v.InferOutput<typeof AllocatedCpuResourcesSchema>

export const AllocatedDeviceResourceSchema = v.pipe(
  v.partial(
    v.object({
      DeviceIDs: v.array(v.string()),
      Name: v.string(),
      Type: v.string(),
      Vendor: v.string(),
    }),
  ),
  v.metadata({ ref: 'AllocatedDeviceResource' }),
)

export type AllocatedDeviceResource = v.InferOutput<typeof AllocatedDeviceResourceSchema>

export const AllocatedMemoryResourcesSchema = v.pipe(
  v.partial(
    v.object({
      MemoryMB: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      MemoryMaxMB: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'AllocatedMemoryResources' }),
)

export type AllocatedMemoryResources = v.InferOutput<typeof AllocatedMemoryResourcesSchema>

export const DNSConfigSchema = v.pipe(
  v.partial(
    v.object({
      Options: v.array(v.string()),
      Searches: v.array(v.string()),
      Servers: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'DNSConfig' }),
)

export type DNSConfig = v.InferOutput<typeof DNSConfigSchema>

export const PortSchema = v.pipe(
  v.partial(
    v.object({
      HostNetwork: v.string(),
      Label: v.string(),
      To: v.pipe(v.number(), v.integer()),
      Value: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Port' }),
)

export type Port = v.InferOutput<typeof PortSchema>

export const NetworkResourceSchema = v.pipe(
  v.partial(
    v.object({
      CIDR: v.string(),
      DNS: DNSConfigSchema,
      Device: v.string(),
      DynamicPorts: v.array(PortSchema),
      Hostname: v.string(),
      IP: v.string(),
      MBits: v.pipe(v.number(), v.integer()),
      Mode: v.string(),
      ReservedPorts: v.array(PortSchema),
    }),
  ),
  v.metadata({ ref: 'NetworkResource' }),
)

export type NetworkResource = v.InferOutput<typeof NetworkResourceSchema>

export const PortMappingSchema = v.pipe(
  v.partial(
    v.object({
      HostIP: v.string(),
      Label: v.string(),
      To: v.pipe(v.number(), v.integer()),
      Value: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'PortMapping' }),
)

export type PortMapping = v.InferOutput<typeof PortMappingSchema>

export const AllocatedSharedResourcesSchema = v.pipe(
  v.partial(
    v.object({
      DiskMB: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Networks: v.array(NetworkResourceSchema),
      Ports: v.array(PortMappingSchema),
    }),
  ),
  v.metadata({ ref: 'AllocatedSharedResources' }),
)

export type AllocatedSharedResources = v.InferOutput<typeof AllocatedSharedResourcesSchema>

export const AllocatedTaskResourcesSchema = v.pipe(
  v.partial(
    v.object({
      Cpu: AllocatedCpuResourcesSchema,
      Devices: v.array(AllocatedDeviceResourceSchema),
      Memory: AllocatedMemoryResourcesSchema,
      Networks: v.array(NetworkResourceSchema),
    }),
  ),
  v.metadata({ ref: 'AllocatedTaskResources' }),
)

export type AllocatedTaskResources = v.InferOutput<typeof AllocatedTaskResourcesSchema>

export const AllocatedResourcesSchema = v.pipe(
  v.partial(
    v.object({
      Shared: AllocatedSharedResourcesSchema,
      Tasks: v.record(v.string(), AllocatedTaskResourcesSchema),
    }),
  ),
  v.metadata({ ref: 'AllocatedResources' }),
)

export type AllocatedResources = v.InferOutput<typeof AllocatedResourcesSchema>

export const DesiredTransitionSchema = v.pipe(
  v.partial(v.object({ Migrate: v.boolean(), Reschedule: v.boolean() })),
  v.metadata({ ref: 'DesiredTransition' }),
)

export type DesiredTransition = v.InferOutput<typeof DesiredTransitionSchema>

export const ConstraintSchema = v.pipe(
  v.partial(v.object({ LTarget: v.string(), Operand: v.string(), RTarget: v.string() })),
  v.metadata({ ref: 'Constraint' }),
)

export type Constraint = v.InferOutput<typeof ConstraintSchema>

export const MigrateStrategySchema = v.pipe(
  v.partial(
    v.object({
      HealthCheck: v.string(),
      HealthyDeadline: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      MaxParallel: v.pipe(v.number(), v.integer()),
      MinHealthyTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'MigrateStrategy' }),
)

export type MigrateStrategy = v.InferOutput<typeof MigrateStrategySchema>

export const MultiregionRegionSchema = v.pipe(
  v.partial(
    v.object({
      Count: v.pipe(v.number(), v.integer()),
      Datacenters: v.array(v.string()),
      Meta: v.record(v.string(), v.string()),
      Name: v.string(),
    }),
  ),
  v.metadata({ ref: 'MultiregionRegion' }),
)

export type MultiregionRegion = v.InferOutput<typeof MultiregionRegionSchema>

export const MultiregionStrategySchema = v.pipe(
  v.partial(v.object({ MaxParallel: v.pipe(v.number(), v.integer()), OnFailure: v.string() })),
  v.metadata({ ref: 'MultiregionStrategy' }),
)

export type MultiregionStrategy = v.InferOutput<typeof MultiregionStrategySchema>

export const MultiregionSchema = v.pipe(
  v.partial(
    v.object({ Regions: v.array(MultiregionRegionSchema), Strategy: MultiregionStrategySchema }),
  ),
  v.metadata({ ref: 'Multiregion' }),
)

export type Multiregion = v.InferOutput<typeof MultiregionSchema>

export const ParameterizedJobConfigSchema = v.pipe(
  v.partial(
    v.object({
      MetaOptional: v.array(v.string()),
      MetaRequired: v.array(v.string()),
      Payload: v.string(),
    }),
  ),
  v.metadata({ ref: 'ParameterizedJobConfig' }),
)

export type ParameterizedJobConfig = v.InferOutput<typeof ParameterizedJobConfigSchema>

export const PeriodicConfigSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.boolean(),
      ProhibitOverlap: v.boolean(),
      Spec: v.string(),
      SpecType: v.string(),
      TimeZone: v.string(),
    }),
  ),
  v.metadata({ ref: 'PeriodicConfig' }),
)

export type PeriodicConfig = v.InferOutput<typeof PeriodicConfigSchema>

export const ReschedulePolicySchema = v.pipe(
  v.partial(
    v.object({
      Attempts: v.pipe(v.number(), v.integer()),
      Delay: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      DelayFunction: v.string(),
      Interval: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      MaxDelay: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Unlimited: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ReschedulePolicy' }),
)

export type ReschedulePolicy = v.InferOutput<typeof ReschedulePolicySchema>

export const SpreadTargetSchema = v.pipe(
  v.partial(
    v.object({
      Percent: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
      Value: v.string(),
    }),
  ),
  v.metadata({ ref: 'SpreadTarget' }),
)

export type SpreadTarget = v.InferOutput<typeof SpreadTargetSchema>

export const SpreadSchema = v.pipe(
  v.partial(
    v.object({
      Attribute: v.string(),
      SpreadTarget: v.array(SpreadTargetSchema),
      Weight: v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(127)),
    }),
  ),
  v.metadata({ ref: 'Spread' }),
)

export type Spread = v.InferOutput<typeof SpreadSchema>

export const ConsulSchema = v.pipe(
  v.partial(v.object({ Namespace: v.string() })),
  v.metadata({ ref: 'Consul' }),
)

export type Consul = v.InferOutput<typeof ConsulSchema>

export const EphemeralDiskSchema = v.pipe(
  v.partial(
    v.object({
      Migrate: v.boolean(),
      SizeMB: v.pipe(v.number(), v.integer()),
      Sticky: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'EphemeralDisk' }),
)

export type EphemeralDisk = v.InferOutput<typeof EphemeralDiskSchema>

export const RestartPolicySchema = v.pipe(
  v.partial(
    v.object({
      Attempts: v.pipe(v.number(), v.integer()),
      Delay: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Interval: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Mode: v.string(),
    }),
  ),
  v.metadata({ ref: 'RestartPolicy' }),
)

export type RestartPolicy = v.InferOutput<typeof RestartPolicySchema>

export const ScalingPolicySchema = v.pipe(
  v.partial(
    v.object({
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Enabled: v.boolean(),
      ID: v.string(),
      Max: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Min: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Namespace: v.string(),
      Policy: v.record(v.string(), v.any()),
      Target: v.record(v.string(), v.string()),
      Type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ScalingPolicy' }),
)

export type ScalingPolicy = v.InferOutput<typeof ScalingPolicySchema>

export const CheckRestartSchema = v.pipe(
  v.partial(
    v.object({
      Grace: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      IgnoreWarnings: v.boolean(),
      Limit: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'CheckRestart' }),
)

export type CheckRestart = v.InferOutput<typeof CheckRestartSchema>

export const ServiceCheckSchema = v.pipe(
  v.partial(
    v.object({
      AddressMode: v.string(),
      Advertise: v.string(),
      Args: v.array(v.string()),
      Body: v.string(),
      CheckRestart: CheckRestartSchema,
      Command: v.string(),
      Expose: v.boolean(),
      FailuresBeforeCritical: v.pipe(v.number(), v.integer()),
      GRPCService: v.string(),
      GRPCUseTLS: v.boolean(),
      Header: v.record(v.string(), v.array(v.string())),
      InitialStatus: v.string(),
      Interval: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Method: v.string(),
      Name: v.string(),
      OnUpdate: v.string(),
      Path: v.string(),
      PortLabel: v.string(),
      Protocol: v.string(),
      SuccessBeforePassing: v.pipe(v.number(), v.integer()),
      TLSSkipVerify: v.boolean(),
      TaskName: v.string(),
      Timeout: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ServiceCheck' }),
)

export type ServiceCheck = v.InferOutput<typeof ServiceCheckSchema>

export const ConsulIngressServiceSchema = v.pipe(
  v.partial(v.object({ Hosts: v.array(v.string()), Name: v.string() })),
  v.metadata({ ref: 'ConsulIngressService' }),
)

export type ConsulIngressService = v.InferOutput<typeof ConsulIngressServiceSchema>

export const ConsulIngressListenerSchema = v.pipe(
  v.partial(
    v.object({
      Port: v.pipe(v.number(), v.integer()),
      Protocol: v.string(),
      Services: v.array(ConsulIngressServiceSchema),
    }),
  ),
  v.metadata({ ref: 'ConsulIngressListener' }),
)

export type ConsulIngressListener = v.InferOutput<typeof ConsulIngressListenerSchema>

export const ConsulGatewayTLSConfigSchema = v.pipe(
  v.partial(
    v.object({
      CipherSuites: v.array(v.string()),
      Enabled: v.boolean(),
      TLSMaxVersion: v.string(),
      TLSMinVersion: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConsulGatewayTLSConfig' }),
)

export type ConsulGatewayTLSConfig = v.InferOutput<typeof ConsulGatewayTLSConfigSchema>

export const ConsulIngressConfigEntrySchema = v.pipe(
  v.partial(
    v.object({
      Listeners: v.array(ConsulIngressListenerSchema),
      TLS: ConsulGatewayTLSConfigSchema,
    }),
  ),
  v.metadata({ ref: 'ConsulIngressConfigEntry' }),
)

export type ConsulIngressConfigEntry = v.InferOutput<typeof ConsulIngressConfigEntrySchema>

export const ConsulGatewayBindAddressSchema = v.pipe(
  v.partial(
    v.object({ Address: v.string(), Name: v.string(), Port: v.pipe(v.number(), v.integer()) }),
  ),
  v.metadata({ ref: 'ConsulGatewayBindAddress' }),
)

export type ConsulGatewayBindAddress = v.InferOutput<typeof ConsulGatewayBindAddressSchema>

export const ConsulGatewayProxySchema = v.pipe(
  v.partial(
    v.object({
      Config: v.record(v.string(), v.any()),
      ConnectTimeout: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      EnvoyDNSDiscoveryType: v.string(),
      EnvoyGatewayBindAddresses: v.record(v.string(), ConsulGatewayBindAddressSchema),
      EnvoyGatewayBindTaggedAddresses: v.boolean(),
      EnvoyGatewayNoDefaultBind: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ConsulGatewayProxy' }),
)

export type ConsulGatewayProxy = v.InferOutput<typeof ConsulGatewayProxySchema>

export const ConsulLinkedServiceSchema = v.pipe(
  v.partial(
    v.object({
      CAFile: v.string(),
      CertFile: v.string(),
      KeyFile: v.string(),
      Name: v.string(),
      SNI: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConsulLinkedService' }),
)

export type ConsulLinkedService = v.InferOutput<typeof ConsulLinkedServiceSchema>

export const ConsulTerminatingConfigEntrySchema = v.pipe(
  v.partial(v.object({ Services: v.array(ConsulLinkedServiceSchema) })),
  v.metadata({ ref: 'ConsulTerminatingConfigEntry' }),
)

export type ConsulTerminatingConfigEntry = v.InferOutput<typeof ConsulTerminatingConfigEntrySchema>

export const ConsulGatewaySchema = v.pipe(
  v.partial(
    v.object({
      Ingress: ConsulIngressConfigEntrySchema,
      Mesh: v.any(),
      Proxy: ConsulGatewayProxySchema,
      Terminating: ConsulTerminatingConfigEntrySchema,
    }),
  ),
  v.metadata({ ref: 'ConsulGateway' }),
)

export type ConsulGateway = v.InferOutput<typeof ConsulGatewaySchema>

export const ConsulExposePathSchema = v.pipe(
  v.partial(
    v.object({
      ListenerPort: v.string(),
      LocalPathPort: v.pipe(v.number(), v.integer()),
      Path: v.string(),
      Protocol: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConsulExposePath' }),
)

export type ConsulExposePath = v.InferOutput<typeof ConsulExposePathSchema>

export const ConsulExposeConfigSchema = v.pipe(
  v.partial(v.object({ Path: v.array(ConsulExposePathSchema) })),
  v.metadata({ ref: 'ConsulExposeConfig' }),
)

export type ConsulExposeConfig = v.InferOutput<typeof ConsulExposeConfigSchema>

export const ConsulMeshGatewaySchema = v.pipe(
  v.partial(v.object({ Mode: v.string() })),
  v.metadata({ ref: 'ConsulMeshGateway' }),
)

export type ConsulMeshGateway = v.InferOutput<typeof ConsulMeshGatewaySchema>

export const ConsulUpstreamSchema = v.pipe(
  v.partial(
    v.object({
      Datacenter: v.string(),
      DestinationName: v.string(),
      DestinationNamespace: v.string(),
      LocalBindAddress: v.string(),
      LocalBindPort: v.pipe(v.number(), v.integer()),
      MeshGateway: ConsulMeshGatewaySchema,
    }),
  ),
  v.metadata({ ref: 'ConsulUpstream' }),
)

export type ConsulUpstream = v.InferOutput<typeof ConsulUpstreamSchema>

export const ConsulProxySchema = v.pipe(
  v.partial(
    v.object({
      Config: v.record(v.string(), v.any()),
      ExposeConfig: ConsulExposeConfigSchema,
      LocalServiceAddress: v.string(),
      LocalServicePort: v.pipe(v.number(), v.integer()),
      Upstreams: v.array(ConsulUpstreamSchema),
    }),
  ),
  v.metadata({ ref: 'ConsulProxy' }),
)

export type ConsulProxy = v.InferOutput<typeof ConsulProxySchema>

export const ConsulSidecarServiceSchema = v.pipe(
  v.partial(
    v.object({
      DisableDefaultTCPCheck: v.boolean(),
      Port: v.string(),
      Proxy: ConsulProxySchema,
      Tags: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'ConsulSidecarService' }),
)

export type ConsulSidecarService = v.InferOutput<typeof ConsulSidecarServiceSchema>

export const LogConfigSchema = v.pipe(
  v.partial(
    v.object({
      MaxFileSizeMB: v.pipe(v.number(), v.integer()),
      MaxFiles: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'LogConfig' }),
)

export type LogConfig = v.InferOutput<typeof LogConfigSchema>

export const RequestedDeviceSchema = v.pipe(
  v.partial(
    v.object({
      Affinities: v.array(AffinitySchema),
      Constraints: v.array(ConstraintSchema),
      Count: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Name: v.string(),
    }),
  ),
  v.metadata({ ref: 'RequestedDevice' }),
)

export type RequestedDevice = v.InferOutput<typeof RequestedDeviceSchema>

export const ResourcesSchema = v.pipe(
  v.partial(
    v.object({
      CPU: v.pipe(v.number(), v.integer()),
      Cores: v.pipe(v.number(), v.integer()),
      Devices: v.array(RequestedDeviceSchema),
      DiskMB: v.pipe(v.number(), v.integer()),
      IOPS: v.pipe(v.number(), v.integer()),
      MemoryMB: v.pipe(v.number(), v.integer()),
      MemoryMaxMB: v.pipe(v.number(), v.integer()),
      Networks: v.array(NetworkResourceSchema),
    }),
  ),
  v.metadata({ ref: 'Resources' }),
)

export type Resources = v.InferOutput<typeof ResourcesSchema>

export const SidecarTaskSchema = v.pipe(
  v.partial(
    v.object({
      Config: v.record(v.string(), v.any()),
      Driver: v.string(),
      Env: v.record(v.string(), v.string()),
      KillSignal: v.string(),
      KillTimeout: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      LogConfig: LogConfigSchema,
      Meta: v.record(v.string(), v.string()),
      Name: v.string(),
      Resources: ResourcesSchema,
      ShutdownDelay: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      User: v.string(),
    }),
  ),
  v.metadata({ ref: 'SidecarTask' }),
)

export type SidecarTask = v.InferOutput<typeof SidecarTaskSchema>

export const ConsulConnectSchema = v.pipe(
  v.partial(
    v.object({
      Gateway: ConsulGatewaySchema,
      Native: v.boolean(),
      SidecarService: ConsulSidecarServiceSchema,
      SidecarTask: SidecarTaskSchema,
    }),
  ),
  v.metadata({ ref: 'ConsulConnect' }),
)

export type ConsulConnect = v.InferOutput<typeof ConsulConnectSchema>

export const ServiceSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.string(),
      AddressMode: v.string(),
      CanaryMeta: v.record(v.string(), v.string()),
      CanaryTags: v.array(v.string()),
      CheckRestart: CheckRestartSchema,
      Checks: v.array(ServiceCheckSchema),
      Connect: ConsulConnectSchema,
      EnableTagOverride: v.boolean(),
      Meta: v.record(v.string(), v.string()),
      Name: v.string(),
      OnUpdate: v.string(),
      PortLabel: v.string(),
      Provider: v.string(),
      TaggedAddresses: v.record(v.string(), v.string()),
      Tags: v.array(v.string()),
      TaskName: v.string(),
    }),
  ),
  v.metadata({ ref: 'Service' }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const TaskArtifactSchema = v.pipe(
  v.partial(
    v.object({
      GetterHeaders: v.record(v.string(), v.string()),
      GetterMode: v.string(),
      GetterOptions: v.record(v.string(), v.string()),
      GetterSource: v.string(),
      RelativeDest: v.string(),
    }),
  ),
  v.metadata({ ref: 'TaskArtifact' }),
)

export type TaskArtifact = v.InferOutput<typeof TaskArtifactSchema>

export const TaskCSIPluginConfigSchema = v.pipe(
  v.partial(
    v.object({
      HealthTimeout: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ID: v.string(),
      MountDir: v.string(),
      StagePublishBaseDir: v.string(),
      Type: v.string(),
    }),
  ),
  v.metadata({ ref: 'TaskCSIPluginConfig' }),
)

export type TaskCSIPluginConfig = v.InferOutput<typeof TaskCSIPluginConfigSchema>

export const DispatchPayloadConfigSchema = v.pipe(
  v.partial(v.object({ File: v.string() })),
  v.metadata({ ref: 'DispatchPayloadConfig' }),
)

export type DispatchPayloadConfig = v.InferOutput<typeof DispatchPayloadConfigSchema>

export const TaskLifecycleSchema = v.pipe(
  v.partial(v.object({ Hook: v.string(), Sidecar: v.boolean() })),
  v.metadata({ ref: 'TaskLifecycle' }),
)

export type TaskLifecycle = v.InferOutput<typeof TaskLifecycleSchema>

export const ChangeScriptSchema = v.pipe(
  v.partial(
    v.object({
      Args: v.array(v.string()),
      Command: v.string(),
      FailOnError: v.boolean(),
      Timeout: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ChangeScript' }),
)

export type ChangeScript = v.InferOutput<typeof ChangeScriptSchema>

export const WaitConfigSchema = v.pipe(
  v.partial(
    v.object({
      Max: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Min: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'WaitConfig' }),
)

export type WaitConfig = v.InferOutput<typeof WaitConfigSchema>

export const TemplateSchema = v.pipe(
  v.partial(
    v.object({
      ChangeMode: v.string(),
      ChangeScript: ChangeScriptSchema,
      ChangeSignal: v.string(),
      DestPath: v.string(),
      EmbeddedTmpl: v.string(),
      Envvars: v.boolean(),
      Gid: v.pipe(v.number(), v.integer()),
      LeftDelim: v.string(),
      Perms: v.string(),
      RightDelim: v.string(),
      SourcePath: v.string(),
      Splay: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Uid: v.pipe(v.number(), v.integer()),
      VaultGrace: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Wait: WaitConfigSchema,
    }),
  ),
  v.metadata({ ref: 'Template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const VaultSchema = v.pipe(
  v.partial(
    v.object({
      ChangeMode: v.string(),
      ChangeSignal: v.string(),
      Env: v.boolean(),
      Namespace: v.string(),
      Policies: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'Vault' }),
)

export type Vault = v.InferOutput<typeof VaultSchema>

export const VolumeMountSchema = v.pipe(
  v.partial(
    v.object({
      Destination: v.string(),
      PropagationMode: v.string(),
      ReadOnly: v.boolean(),
      Volume: v.string(),
    }),
  ),
  v.metadata({ ref: 'VolumeMount' }),
)

export type VolumeMount = v.InferOutput<typeof VolumeMountSchema>

export const TaskSchema = v.pipe(
  v.partial(
    v.object({
      Affinities: v.array(AffinitySchema),
      Artifacts: v.array(TaskArtifactSchema),
      CSIPluginConfig: TaskCSIPluginConfigSchema,
      Config: v.record(v.string(), v.any()),
      Constraints: v.array(ConstraintSchema),
      DispatchPayload: DispatchPayloadConfigSchema,
      Driver: v.string(),
      Env: v.record(v.string(), v.string()),
      KillSignal: v.string(),
      KillTimeout: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Kind: v.string(),
      Leader: v.boolean(),
      Lifecycle: TaskLifecycleSchema,
      LogConfig: LogConfigSchema,
      Meta: v.record(v.string(), v.string()),
      Name: v.string(),
      Resources: ResourcesSchema,
      RestartPolicy: RestartPolicySchema,
      ScalingPolicies: v.array(ScalingPolicySchema),
      Services: v.array(ServiceSchema),
      ShutdownDelay: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Templates: v.array(TemplateSchema),
      User: v.string(),
      Vault: VaultSchema,
      VolumeMounts: v.array(VolumeMountSchema),
    }),
  ),
  v.metadata({ ref: 'Task' }),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const UpdateStrategySchema = v.pipe(
  v.partial(
    v.object({
      AutoPromote: v.boolean(),
      AutoRevert: v.boolean(),
      Canary: v.pipe(v.number(), v.integer()),
      HealthCheck: v.string(),
      HealthyDeadline: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      MaxParallel: v.pipe(v.number(), v.integer()),
      MinHealthyTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ProgressDeadline: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Stagger: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateStrategy' }),
)

export type UpdateStrategy = v.InferOutput<typeof UpdateStrategySchema>

export const CSIMountOptionsSchema = v.pipe(
  v.partial(v.object({ FSType: v.string(), MountFlags: v.array(v.string()) })),
  v.metadata({ ref: 'CSIMountOptions' }),
)

export type CSIMountOptions = v.InferOutput<typeof CSIMountOptionsSchema>

export const VolumeRequestSchema = v.pipe(
  v.partial(
    v.object({
      AccessMode: v.string(),
      AttachmentMode: v.string(),
      MountOptions: CSIMountOptionsSchema,
      Name: v.string(),
      PerAlloc: v.boolean(),
      ReadOnly: v.boolean(),
      Source: v.string(),
      Type: v.string(),
    }),
  ),
  v.metadata({ ref: 'VolumeRequest' }),
)

export type VolumeRequest = v.InferOutput<typeof VolumeRequestSchema>

export const TaskGroupSchema = v.pipe(
  v.partial(
    v.object({
      Affinities: v.array(AffinitySchema),
      Constraints: v.array(ConstraintSchema),
      Consul: ConsulSchema,
      Count: v.pipe(v.number(), v.integer()),
      EphemeralDisk: EphemeralDiskSchema,
      MaxClientDisconnect: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Meta: v.record(v.string(), v.string()),
      Migrate: MigrateStrategySchema,
      Name: v.string(),
      Networks: v.array(NetworkResourceSchema),
      ReschedulePolicy: ReschedulePolicySchema,
      RestartPolicy: RestartPolicySchema,
      Scaling: ScalingPolicySchema,
      Services: v.array(ServiceSchema),
      ShutdownDelay: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Spreads: v.array(SpreadSchema),
      StopAfterClientDisconnect: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Tasks: v.array(TaskSchema),
      Update: UpdateStrategySchema,
      Volumes: v.record(v.string(), VolumeRequestSchema),
    }),
  ),
  v.metadata({ ref: 'TaskGroup' }),
)

export type TaskGroup = v.InferOutput<typeof TaskGroupSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      Affinities: v.array(AffinitySchema),
      AllAtOnce: v.boolean(),
      Constraints: v.array(ConstraintSchema),
      ConsulNamespace: v.string(),
      ConsulToken: v.string(),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Datacenters: v.array(v.string()),
      DispatchIdempotencyToken: v.string(),
      Dispatched: v.boolean(),
      ID: v.string(),
      JobModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      Meta: v.record(v.string(), v.string()),
      Migrate: MigrateStrategySchema,
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Multiregion: MultiregionSchema,
      Name: v.string(),
      Namespace: v.string(),
      NomadTokenID: v.string(),
      ParameterizedJob: ParameterizedJobConfigSchema,
      ParentID: v.string(),
      Payload: v.string(),
      Periodic: PeriodicConfigSchema,
      Priority: v.pipe(v.number(), v.integer()),
      Region: v.string(),
      Reschedule: ReschedulePolicySchema,
      Spreads: v.array(SpreadSchema),
      Stable: v.boolean(),
      Status: v.string(),
      StatusDescription: v.string(),
      Stop: v.boolean(),
      SubmitTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      TaskGroups: v.array(TaskGroupSchema),
      Type: v.string(),
      Update: UpdateStrategySchema,
      VaultNamespace: v.string(),
      VaultToken: v.string(),
      Version: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    }),
  ),
  v.metadata({ ref: 'Job' }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const NodeScoreMetaSchema = v.pipe(
  v.partial(
    v.object({
      NodeID: v.string(),
      NormScore: v.number(),
      Scores: v.record(v.string(), v.number()),
    }),
  ),
  v.metadata({ ref: 'NodeScoreMeta' }),
)

export type NodeScoreMeta = v.InferOutput<typeof NodeScoreMetaSchema>

export const AllocationMetricSchema = v.pipe(
  v.partial(
    v.object({
      AllocationTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ClassExhausted: v.record(v.string(), v.pipe(v.number(), v.integer())),
      ClassFiltered: v.record(v.string(), v.pipe(v.number(), v.integer())),
      CoalescedFailures: v.pipe(v.number(), v.integer()),
      ConstraintFiltered: v.record(v.string(), v.pipe(v.number(), v.integer())),
      DimensionExhausted: v.record(v.string(), v.pipe(v.number(), v.integer())),
      NodesAvailable: v.record(v.string(), v.pipe(v.number(), v.integer())),
      NodesEvaluated: v.pipe(v.number(), v.integer()),
      NodesExhausted: v.pipe(v.number(), v.integer()),
      NodesFiltered: v.pipe(v.number(), v.integer()),
      QuotaExhausted: v.array(v.string()),
      ResourcesExhausted: v.record(v.string(), ResourcesSchema),
      ScoreMetaData: v.array(NodeScoreMetaSchema),
      Scores: v.record(v.string(), v.number()),
    }),
  ),
  v.metadata({ ref: 'AllocationMetric' }),
)

export type AllocationMetric = v.InferOutput<typeof AllocationMetricSchema>

export const RescheduleEventSchema = v.pipe(
  v.partial(
    v.object({
      PrevAllocID: v.string(),
      PrevNodeID: v.string(),
      RescheduleTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'RescheduleEvent' }),
)

export type RescheduleEvent = v.InferOutput<typeof RescheduleEventSchema>

export const RescheduleTrackerSchema = v.pipe(
  v.partial(v.object({ Events: v.array(RescheduleEventSchema) })),
  v.metadata({ ref: 'RescheduleTracker' }),
)

export type RescheduleTracker = v.InferOutput<typeof RescheduleTrackerSchema>

export const TaskEventSchema = v.pipe(
  v.partial(
    v.object({
      Details: v.record(v.string(), v.string()),
      DiskLimit: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      DiskSize: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      DisplayMessage: v.string(),
      DownloadError: v.string(),
      DriverError: v.string(),
      DriverMessage: v.string(),
      ExitCode: v.pipe(v.number(), v.integer()),
      FailedSibling: v.string(),
      FailsTask: v.boolean(),
      GenericSource: v.string(),
      KillError: v.string(),
      KillReason: v.string(),
      KillTimeout: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Message: v.string(),
      RestartReason: v.string(),
      SetupError: v.string(),
      Signal: v.pipe(v.number(), v.integer()),
      StartDelay: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      TaskSignal: v.string(),
      TaskSignalReason: v.string(),
      Time: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Type: v.string(),
      ValidationError: v.string(),
      VaultError: v.string(),
    }),
  ),
  v.metadata({ ref: 'TaskEvent' }),
)

export type TaskEvent = v.InferOutput<typeof TaskEventSchema>

export const TaskHandleSchema = v.pipe(
  v.partial(v.object({ DriverState: v.string(), Version: v.pipe(v.number(), v.integer()) })),
  v.metadata({ ref: 'TaskHandle' }),
)

export type TaskHandle = v.InferOutput<typeof TaskHandleSchema>

export const TaskStateSchema = v.pipe(
  v.partial(
    v.object({
      Events: v.array(TaskEventSchema),
      Failed: v.boolean(),
      FinishedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      LastRestart: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Restarts: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      StartedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      State: v.string(),
      TaskHandle: TaskHandleSchema,
    }),
  ),
  v.metadata({ ref: 'TaskState' }),
)

export type TaskState = v.InferOutput<typeof TaskStateSchema>

export const AllocationSchema = v.pipe(
  v.partial(
    v.object({
      AllocModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      AllocatedResources: AllocatedResourcesSchema,
      ClientDescription: v.string(),
      ClientStatus: v.string(),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      CreateTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      DeploymentID: v.string(),
      DeploymentStatus: AllocDeploymentStatusSchema,
      DesiredDescription: v.string(),
      DesiredStatus: v.string(),
      DesiredTransition: DesiredTransitionSchema,
      EvalID: v.string(),
      FollowupEvalID: v.string(),
      ID: v.string(),
      Job: JobSchema,
      JobID: v.string(),
      Metrics: AllocationMetricSchema,
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ModifyTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Name: v.string(),
      Namespace: v.string(),
      NextAllocation: v.string(),
      NodeID: v.string(),
      NodeName: v.string(),
      PreemptedAllocations: v.array(v.string()),
      PreemptedByAllocation: v.string(),
      PreviousAllocation: v.string(),
      RescheduleTracker: RescheduleTrackerSchema,
      Resources: ResourcesSchema,
      Services: v.record(v.string(), v.string()),
      TaskGroup: v.string(),
      TaskResources: v.record(v.string(), ResourcesSchema),
      TaskStates: v.record(v.string(), TaskStateSchema),
    }),
  ),
  v.metadata({ ref: 'Allocation' }),
)

export type Allocation = v.InferOutput<typeof AllocationSchema>

export const AllocationListStubSchema = v.pipe(
  v.partial(
    v.object({
      AllocatedResources: AllocatedResourcesSchema,
      ClientDescription: v.string(),
      ClientStatus: v.string(),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      CreateTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      DeploymentStatus: AllocDeploymentStatusSchema,
      DesiredDescription: v.string(),
      DesiredStatus: v.string(),
      EvalID: v.string(),
      FollowupEvalID: v.string(),
      ID: v.string(),
      JobID: v.string(),
      JobType: v.string(),
      JobVersion: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ModifyTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Name: v.string(),
      Namespace: v.string(),
      NodeID: v.string(),
      NodeName: v.string(),
      PreemptedAllocations: v.array(v.string()),
      PreemptedByAllocation: v.string(),
      RescheduleTracker: RescheduleTrackerSchema,
      TaskGroup: v.string(),
      TaskStates: v.record(v.string(), TaskStateSchema),
    }),
  ),
  v.metadata({ ref: 'AllocationListStub' }),
)

export type AllocationListStub = v.InferOutput<typeof AllocationListStubSchema>

export const AttributeSchema = v.pipe(
  v.partial(
    v.object({
      Bool: v.boolean(),
      Float: v.number(),
      Int: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      String: v.string(),
      Unit: v.string(),
    }),
  ),
  v.metadata({ ref: 'Attribute' }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AutopilotConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CleanupDeadServers: v.boolean(),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      DisableUpgradeMigration: v.boolean(),
      EnableCustomUpgrades: v.boolean(),
      EnableRedundancyZones: v.boolean(),
      LastContactThreshold: v.string(),
      MaxTrailingLogs: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      MinQuorum: v.pipe(v.number(), v.integer(), v.minValue(0)),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ServerStabilizationTime: v.string(),
    }),
  ),
  v.metadata({ ref: 'AutopilotConfiguration' }),
)

export type AutopilotConfiguration = v.InferOutput<typeof AutopilotConfigurationSchema>

export const CSIControllerInfoSchema = v.pipe(
  v.partial(
    v.object({
      SupportsAttachDetach: v.boolean(),
      SupportsClone: v.boolean(),
      SupportsCondition: v.boolean(),
      SupportsCreateDelete: v.boolean(),
      SupportsCreateDeleteSnapshot: v.boolean(),
      SupportsExpand: v.boolean(),
      SupportsGet: v.boolean(),
      SupportsGetCapacity: v.boolean(),
      SupportsListSnapshots: v.boolean(),
      SupportsListVolumes: v.boolean(),
      SupportsListVolumesAttachedNodes: v.boolean(),
      SupportsReadOnlyAttach: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'CSIControllerInfo' }),
)

export type CSIControllerInfo = v.InferOutput<typeof CSIControllerInfoSchema>

export const CSITopologySchema = v.pipe(
  v.partial(v.object({ Segments: v.record(v.string(), v.string()) })),
  v.metadata({ ref: 'CSITopology' }),
)

export type CSITopology = v.InferOutput<typeof CSITopologySchema>

export const CSINodeInfoSchema = v.pipe(
  v.partial(
    v.object({
      AccessibleTopology: CSITopologySchema,
      ID: v.string(),
      MaxVolumes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      RequiresNodeStageVolume: v.boolean(),
      SupportsCondition: v.boolean(),
      SupportsExpand: v.boolean(),
      SupportsStats: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'CSINodeInfo' }),
)

export type CSINodeInfo = v.InferOutput<typeof CSINodeInfoSchema>

export const CSIInfoSchema = v.pipe(
  v.partial(
    v.object({
      AllocID: v.string(),
      ControllerInfo: CSIControllerInfoSchema,
      HealthDescription: v.string(),
      Healthy: v.boolean(),
      NodeInfo: CSINodeInfoSchema,
      PluginID: v.string(),
      RequiresControllerPlugin: v.boolean(),
      RequiresTopologies: v.boolean(),
      UpdateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CSIInfo' }),
)

export type CSIInfo = v.InferOutput<typeof CSIInfoSchema>

export const CSIPluginSchema = v.pipe(
  v.partial(
    v.object({
      Allocations: v.array(AllocationListStubSchema),
      ControllerRequired: v.boolean(),
      Controllers: v.record(v.string(), CSIInfoSchema),
      ControllersExpected: v.pipe(v.number(), v.integer()),
      ControllersHealthy: v.pipe(v.number(), v.integer()),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ID: v.string(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Nodes: v.record(v.string(), CSIInfoSchema),
      NodesExpected: v.pipe(v.number(), v.integer()),
      NodesHealthy: v.pipe(v.number(), v.integer()),
      Provider: v.string(),
      Version: v.string(),
    }),
  ),
  v.metadata({ ref: 'CSIPlugin' }),
)

export type CSIPlugin = v.InferOutput<typeof CSIPluginSchema>

export const CSIPluginListStubSchema = v.pipe(
  v.partial(
    v.object({
      ControllerRequired: v.boolean(),
      ControllersExpected: v.pipe(v.number(), v.integer()),
      ControllersHealthy: v.pipe(v.number(), v.integer()),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ID: v.string(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      NodesExpected: v.pipe(v.number(), v.integer()),
      NodesHealthy: v.pipe(v.number(), v.integer()),
      Provider: v.string(),
    }),
  ),
  v.metadata({ ref: 'CSIPluginListStub' }),
)

export type CSIPluginListStub = v.InferOutput<typeof CSIPluginListStubSchema>

export const CSIPluginTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'CSIPluginType' }))

export type CSIPluginType = v.InferOutput<typeof CSIPluginTypeSchema>

export const CSISecretsSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.metadata({ ref: 'CSISecrets' }),
)

export type CSISecrets = v.InferOutput<typeof CSISecretsSchema>

export const CSISnapshotSchema = v.pipe(
  v.partial(
    v.object({
      CreateTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ExternalSourceVolumeID: v.string(),
      ID: v.string(),
      IsReady: v.boolean(),
      Name: v.string(),
      Parameters: v.record(v.string(), v.string()),
      PluginID: v.string(),
      Secrets: CSISecretsSchema,
      SizeBytes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      SourceVolumeID: v.string(),
    }),
  ),
  v.metadata({ ref: 'CSISnapshot' }),
)

export type CSISnapshot = v.InferOutput<typeof CSISnapshotSchema>

export const CSISnapshotCreateRequestSchema = v.pipe(
  v.partial(
    v.object({
      Namespace: v.string(),
      Region: v.string(),
      SecretID: v.string(),
      Snapshots: v.array(CSISnapshotSchema),
    }),
  ),
  v.metadata({ ref: 'CSISnapshotCreateRequest' }),
)

export type CSISnapshotCreateRequest = v.InferOutput<typeof CSISnapshotCreateRequestSchema>

export const CSISnapshotCreateResponseSchema = v.pipe(
  v.partial(
    v.object({
      KnownLeader: v.boolean(),
      LastContact: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      NextToken: v.string(),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Snapshots: v.array(CSISnapshotSchema),
    }),
  ),
  v.metadata({ ref: 'CSISnapshotCreateResponse' }),
)

export type CSISnapshotCreateResponse = v.InferOutput<typeof CSISnapshotCreateResponseSchema>

export const CSISnapshotListResponseSchema = v.pipe(
  v.partial(
    v.object({
      KnownLeader: v.boolean(),
      LastContact: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      NextToken: v.string(),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Snapshots: v.array(CSISnapshotSchema),
    }),
  ),
  v.metadata({ ref: 'CSISnapshotListResponse' }),
)

export type CSISnapshotListResponse = v.InferOutput<typeof CSISnapshotListResponseSchema>

export const CSITopologyRequestSchema = v.pipe(
  v.partial(
    v.object({ Preferred: v.array(CSITopologySchema), Required: v.array(CSITopologySchema) }),
  ),
  v.metadata({ ref: 'CSITopologyRequest' }),
)

export type CSITopologyRequest = v.InferOutput<typeof CSITopologyRequestSchema>

export const CSIVolumeCapabilitySchema = v.pipe(
  v.partial(v.object({ AccessMode: v.string(), AttachmentMode: v.string() })),
  v.metadata({ ref: 'CSIVolumeCapability' }),
)

export type CSIVolumeCapability = v.InferOutput<typeof CSIVolumeCapabilitySchema>

export const CSIVolumeSchema = v.pipe(
  v.partial(
    v.object({
      AccessMode: v.string(),
      Allocations: v.array(AllocationListStubSchema),
      AttachmentMode: v.string(),
      Capacity: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      CloneID: v.string(),
      Context: v.record(v.string(), v.string()),
      ControllerRequired: v.boolean(),
      ControllersExpected: v.pipe(v.number(), v.integer()),
      ControllersHealthy: v.pipe(v.number(), v.integer()),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ExternalID: v.string(),
      ID: v.string(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      MountOptions: CSIMountOptionsSchema,
      Name: v.string(),
      Namespace: v.string(),
      NodesExpected: v.pipe(v.number(), v.integer()),
      NodesHealthy: v.pipe(v.number(), v.integer()),
      Parameters: v.record(v.string(), v.string()),
      PluginID: v.string(),
      Provider: v.string(),
      ProviderVersion: v.string(),
      ReadAllocs: v.record(v.string(), AllocationSchema),
      RequestedCapabilities: v.array(CSIVolumeCapabilitySchema),
      RequestedCapacityMax: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      RequestedCapacityMin: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      RequestedTopologies: CSITopologyRequestSchema,
      ResourceExhausted: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schedulable: v.boolean(),
      Secrets: CSISecretsSchema,
      SnapshotID: v.string(),
      Topologies: v.array(CSITopologySchema),
      WriteAllocs: v.record(v.string(), AllocationSchema),
    }),
  ),
  v.metadata({ ref: 'CSIVolume' }),
)

export type CSIVolume = v.InferOutput<typeof CSIVolumeSchema>

export const CSIVolumeAccessModeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CSIVolumeAccessMode' }),
)

export type CSIVolumeAccessMode = v.InferOutput<typeof CSIVolumeAccessModeSchema>

export const CSIVolumeAttachmentModeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CSIVolumeAttachmentMode' }),
)

export type CSIVolumeAttachmentMode = v.InferOutput<typeof CSIVolumeAttachmentModeSchema>

export const CSIVolumeCreateRequestSchema = v.pipe(
  v.partial(
    v.object({
      Namespace: v.string(),
      Region: v.string(),
      SecretID: v.string(),
      Volumes: v.array(CSIVolumeSchema),
    }),
  ),
  v.metadata({ ref: 'CSIVolumeCreateRequest' }),
)

export type CSIVolumeCreateRequest = v.InferOutput<typeof CSIVolumeCreateRequestSchema>

export const CSIVolumeExternalStubSchema = v.pipe(
  v.partial(
    v.object({
      CapacityBytes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      CloneID: v.string(),
      ExternalID: v.string(),
      IsAbnormal: v.boolean(),
      PublishedExternalNodeIDs: v.array(v.string()),
      SnapshotID: v.string(),
      Status: v.string(),
      VolumeContext: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'CSIVolumeExternalStub' }),
)

export type CSIVolumeExternalStub = v.InferOutput<typeof CSIVolumeExternalStubSchema>

export const CSIVolumeListExternalResponseSchema = v.pipe(
  v.partial(v.object({ NextToken: v.string(), Volumes: v.array(CSIVolumeExternalStubSchema) })),
  v.metadata({ ref: 'CSIVolumeListExternalResponse' }),
)

export type CSIVolumeListExternalResponse = v.InferOutput<
  typeof CSIVolumeListExternalResponseSchema
>

export const CSIVolumeListStubSchema = v.pipe(
  v.partial(
    v.object({
      AccessMode: v.string(),
      AttachmentMode: v.string(),
      ControllerRequired: v.boolean(),
      ControllersExpected: v.pipe(v.number(), v.integer()),
      ControllersHealthy: v.pipe(v.number(), v.integer()),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      CurrentReaders: v.pipe(v.number(), v.integer()),
      CurrentWriters: v.pipe(v.number(), v.integer()),
      ExternalID: v.string(),
      ID: v.string(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Name: v.string(),
      Namespace: v.string(),
      NodesExpected: v.pipe(v.number(), v.integer()),
      NodesHealthy: v.pipe(v.number(), v.integer()),
      PluginID: v.string(),
      Provider: v.string(),
      ResourceExhausted: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schedulable: v.boolean(),
      Topologies: v.array(CSITopologySchema),
    }),
  ),
  v.metadata({ ref: 'CSIVolumeListStub' }),
)

export type CSIVolumeListStub = v.InferOutput<typeof CSIVolumeListStubSchema>

export const CSIVolumeRegisterRequestSchema = v.pipe(
  v.partial(
    v.object({
      Namespace: v.string(),
      Region: v.string(),
      SecretID: v.string(),
      Volumes: v.array(CSIVolumeSchema),
    }),
  ),
  v.metadata({ ref: 'CSIVolumeRegisterRequest' }),
)

export type CSIVolumeRegisterRequest = v.InferOutput<typeof CSIVolumeRegisterRequestSchema>

export const ConsulMeshConfigEntrySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConsulMeshConfigEntry' }),
)

export type ConsulMeshConfigEntry = v.InferOutput<typeof ConsulMeshConfigEntrySchema>

export const ContextSchema = v.pipe(v.string(), v.metadata({ ref: 'Context' }))

export type Context = v.InferOutput<typeof ContextSchema>

export const DeploymentStateSchema = v.pipe(
  v.partial(
    v.object({
      AutoRevert: v.boolean(),
      DesiredCanaries: v.pipe(v.number(), v.integer()),
      DesiredTotal: v.pipe(v.number(), v.integer()),
      HealthyAllocs: v.pipe(v.number(), v.integer()),
      PlacedAllocs: v.pipe(v.number(), v.integer()),
      PlacedCanaries: v.array(v.string()),
      ProgressDeadline: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Promoted: v.boolean(),
      RequireProgressBy: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      UnhealthyAllocs: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'DeploymentState' }),
)

export type DeploymentState = v.InferOutput<typeof DeploymentStateSchema>

export const DeploymentSchema = v.pipe(
  v.partial(
    v.object({
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ID: v.string(),
      IsMultiregion: v.boolean(),
      JobCreateIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      JobID: v.string(),
      JobModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      JobSpecModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      JobVersion: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Namespace: v.string(),
      Status: v.string(),
      StatusDescription: v.string(),
      TaskGroups: v.record(v.string(), DeploymentStateSchema),
    }),
  ),
  v.metadata({ ref: 'Deployment' }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const DeploymentAllocHealthRequestSchema = v.pipe(
  v.partial(
    v.object({
      DeploymentID: v.string(),
      HealthyAllocationIDs: v.array(v.string()),
      Namespace: v.string(),
      Region: v.string(),
      SecretID: v.string(),
      UnhealthyAllocationIDs: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'DeploymentAllocHealthRequest' }),
)

export type DeploymentAllocHealthRequest = v.InferOutput<typeof DeploymentAllocHealthRequestSchema>

export const DeploymentPauseRequestSchema = v.pipe(
  v.partial(
    v.object({
      DeploymentID: v.string(),
      Namespace: v.string(),
      Pause: v.boolean(),
      Region: v.string(),
      SecretID: v.string(),
    }),
  ),
  v.metadata({ ref: 'DeploymentPauseRequest' }),
)

export type DeploymentPauseRequest = v.InferOutput<typeof DeploymentPauseRequestSchema>

export const DeploymentPromoteRequestSchema = v.pipe(
  v.partial(
    v.object({
      All: v.boolean(),
      DeploymentID: v.string(),
      Groups: v.array(v.string()),
      Namespace: v.string(),
      Region: v.string(),
      SecretID: v.string(),
    }),
  ),
  v.metadata({ ref: 'DeploymentPromoteRequest' }),
)

export type DeploymentPromoteRequest = v.InferOutput<typeof DeploymentPromoteRequestSchema>

export const DeploymentUnblockRequestSchema = v.pipe(
  v.partial(
    v.object({
      DeploymentID: v.string(),
      Namespace: v.string(),
      Region: v.string(),
      SecretID: v.string(),
    }),
  ),
  v.metadata({ ref: 'DeploymentUnblockRequest' }),
)

export type DeploymentUnblockRequest = v.InferOutput<typeof DeploymentUnblockRequestSchema>

export const DeploymentUpdateResponseSchema = v.pipe(
  v.partial(
    v.object({
      DeploymentModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      EvalCreateIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      EvalID: v.string(),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      RevertedJobVersion: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
    }),
  ),
  v.metadata({ ref: 'DeploymentUpdateResponse' }),
)

export type DeploymentUpdateResponse = v.InferOutput<typeof DeploymentUpdateResponseSchema>

export const DesiredUpdatesSchema = v.pipe(
  v.partial(
    v.object({
      Canary: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      DestructiveUpdate: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      Ignore: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      InPlaceUpdate: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      Migrate: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Place: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Preemptions: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Stop: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    }),
  ),
  v.metadata({ ref: 'DesiredUpdates' }),
)

export type DesiredUpdates = v.InferOutput<typeof DesiredUpdatesSchema>

export const DrainMetadataSchema = v.pipe(
  v.partial(
    v.object({
      AccessorID: v.string(),
      Meta: v.record(v.string(), v.string()),
      StartedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Status: v.string(),
      UpdatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DrainMetadata' }),
)

export type DrainMetadata = v.InferOutput<typeof DrainMetadataSchema>

export const DrainSpecSchema = v.pipe(
  v.partial(
    v.object({
      Deadline: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      IgnoreSystemJobs: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'DrainSpec' }),
)

export type DrainSpec = v.InferOutput<typeof DrainSpecSchema>

export const DrainStatusSchema = v.pipe(v.string(), v.metadata({ ref: 'DrainStatus' }))

export type DrainStatus = v.InferOutput<typeof DrainStatusSchema>

export const DrainStrategySchema = v.pipe(
  v.partial(
    v.object({
      Deadline: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ForceDeadline: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      IgnoreSystemJobs: v.boolean(),
      StartedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DrainStrategy' }),
)

export type DrainStrategy = v.InferOutput<typeof DrainStrategySchema>

export const DriverInfoSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.record(v.string(), v.string()),
      Detected: v.boolean(),
      HealthDescription: v.string(),
      Healthy: v.boolean(),
      UpdateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DriverInfo' }),
)

export type DriverInfo = v.InferOutput<typeof DriverInfoSchema>

export const DurationSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.metadata({ ref: 'Duration' }),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const EvalOptionsSchema = v.pipe(
  v.partial(v.object({ ForceReschedule: v.boolean() })),
  v.metadata({ ref: 'EvalOptions' }),
)

export type EvalOptions = v.InferOutput<typeof EvalOptionsSchema>

export const EvaluationStubSchema = v.pipe(
  v.partial(
    v.object({
      BlockedEval: v.string(),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      CreateTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      DeploymentID: v.string(),
      ID: v.string(),
      JobID: v.string(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ModifyTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Namespace: v.string(),
      NextEval: v.string(),
      NodeID: v.string(),
      PreviousEval: v.string(),
      Priority: v.pipe(v.number(), v.integer()),
      Status: v.string(),
      StatusDescription: v.string(),
      TriggeredBy: v.string(),
      Type: v.string(),
      WaitUntil: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'EvaluationStub' }),
)

export type EvaluationStub = v.InferOutput<typeof EvaluationStubSchema>

export const EvaluationSchema = v.pipe(
  v.partial(
    v.object({
      AnnotatePlan: v.boolean(),
      BlockedEval: v.string(),
      ClassEligibility: v.record(v.string(), v.boolean()),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      CreateTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      DeploymentID: v.string(),
      EscapedComputedClass: v.boolean(),
      FailedTGAllocs: v.record(v.string(), AllocationMetricSchema),
      ID: v.string(),
      JobID: v.string(),
      JobModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ModifyTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Namespace: v.string(),
      NextEval: v.string(),
      NodeID: v.string(),
      NodeModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      PreviousEval: v.string(),
      Priority: v.pipe(v.number(), v.integer()),
      QueuedAllocations: v.record(v.string(), v.pipe(v.number(), v.integer())),
      QuotaLimitReached: v.string(),
      RelatedEvals: v.array(EvaluationStubSchema),
      SnapshotIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      Status: v.string(),
      StatusDescription: v.string(),
      TriggeredBy: v.string(),
      Type: v.string(),
      Wait: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      WaitUntil: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Evaluation' }),
)

export type Evaluation = v.InferOutput<typeof EvaluationSchema>

export const FieldDiffSchema = v.pipe(
  v.partial(
    v.object({
      Annotations: v.array(v.string()),
      Name: v.string(),
      New: v.string(),
      Old: v.string(),
      Type: v.string(),
    }),
  ),
  v.metadata({ ref: 'FieldDiff' }),
)

export type FieldDiff = v.InferOutput<typeof FieldDiffSchema>

export const FuzzyMatchSchema = v.pipe(
  v.partial(v.object({ ID: v.string(), Scope: v.array(v.string()) })),
  v.metadata({ ref: 'FuzzyMatch' }),
)

export type FuzzyMatch = v.InferOutput<typeof FuzzyMatchSchema>

export const FuzzySearchRequestSchema = v.pipe(
  v.partial(
    v.object({
      AllowStale: v.boolean(),
      AuthToken: v.string(),
      Context: v.string(),
      Filter: v.string(),
      Headers: v.record(v.string(), v.string()),
      Namespace: v.string(),
      NextToken: v.string(),
      Params: v.record(v.string(), v.string()),
      PerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Prefix: v.string(),
      Region: v.string(),
      Reverse: v.boolean(),
      Text: v.string(),
      WaitIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      WaitTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'FuzzySearchRequest' }),
)

export type FuzzySearchRequest = v.InferOutput<typeof FuzzySearchRequestSchema>

export const FuzzySearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      KnownLeader: v.boolean(),
      LastContact: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Matches: v.record(v.string(), v.array(FuzzyMatchSchema)),
      NextToken: v.string(),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Truncations: v.record(v.string(), v.boolean()),
    }),
  ),
  v.metadata({ ref: 'FuzzySearchResponse' }),
)

export type FuzzySearchResponse = v.InferOutput<typeof FuzzySearchResponseSchema>

export const GaugeValueSchema = v.pipe(
  v.partial(
    v.object({
      Labels: v.record(v.string(), v.string()),
      Name: v.string(),
      Value: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  v.metadata({ ref: 'GaugeValue' }),
)

export type GaugeValue = v.InferOutput<typeof GaugeValueSchema>

export const HostNetworkInfoSchema = v.pipe(
  v.partial(
    v.object({
      CIDR: v.string(),
      Interface: v.string(),
      Name: v.string(),
      ReservedPorts: v.string(),
    }),
  ),
  v.metadata({ ref: 'HostNetworkInfo' }),
)

export type HostNetworkInfo = v.InferOutput<typeof HostNetworkInfoSchema>

export const HostVolumeInfoSchema = v.pipe(
  v.partial(v.object({ Path: v.string(), ReadOnly: v.boolean() })),
  v.metadata({ ref: 'HostVolumeInfo' }),
)

export type HostVolumeInfo = v.InferOutput<typeof HostVolumeInfoSchema>

export const JobChildrenSummarySchema = v.pipe(
  v.partial(
    v.object({
      Dead: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Pending: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Running: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'JobChildrenSummary' }),
)

export type JobChildrenSummary = v.InferOutput<typeof JobChildrenSummarySchema>

export const JobDeregisterResponseSchema = v.pipe(
  v.partial(
    v.object({
      EvalCreateIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      EvalID: v.string(),
      JobModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      KnownLeader: v.boolean(),
      LastContact: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      NextToken: v.string(),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'JobDeregisterResponse' }),
)

export type JobDeregisterResponse = v.InferOutput<typeof JobDeregisterResponseSchema>

type ObjectDiffType = {
  Fields?: v.InferOutput<typeof FieldDiffSchema>[] | undefined
  Name?: string | undefined
  Objects?: ObjectDiffType[] | undefined
  Type?: string | undefined
}

export const ObjectDiffSchema: v.GenericSchema<ObjectDiffType> = v.pipe(
  v.partial(
    v.object({
      Fields: v.array(FieldDiffSchema),
      Name: v.string(),
      Objects: v.array(v.lazy(() => ObjectDiffSchema)),
      Type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ObjectDiff' }),
)

export type ObjectDiff = v.InferOutput<typeof ObjectDiffSchema>

export const TaskDiffSchema = v.pipe(
  v.partial(
    v.object({
      Annotations: v.array(v.string()),
      Fields: v.array(FieldDiffSchema),
      Name: v.string(),
      Objects: v.array(ObjectDiffSchema),
      Type: v.string(),
    }),
  ),
  v.metadata({ ref: 'TaskDiff' }),
)

export type TaskDiff = v.InferOutput<typeof TaskDiffSchema>

export const TaskGroupDiffSchema = v.pipe(
  v.partial(
    v.object({
      Fields: v.array(FieldDiffSchema),
      Name: v.string(),
      Objects: v.array(ObjectDiffSchema),
      Tasks: v.array(TaskDiffSchema),
      Type: v.string(),
      Updates: v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
    }),
  ),
  v.metadata({ ref: 'TaskGroupDiff' }),
)

export type TaskGroupDiff = v.InferOutput<typeof TaskGroupDiffSchema>

export const JobDiffSchema = v.pipe(
  v.partial(
    v.object({
      Fields: v.array(FieldDiffSchema),
      ID: v.string(),
      Objects: v.array(ObjectDiffSchema),
      TaskGroups: v.array(TaskGroupDiffSchema),
      Type: v.string(),
    }),
  ),
  v.metadata({ ref: 'JobDiff' }),
)

export type JobDiff = v.InferOutput<typeof JobDiffSchema>

export const JobDispatchRequestSchema = v.pipe(
  v.partial(
    v.object({ JobID: v.string(), Meta: v.record(v.string(), v.string()), Payload: v.string() }),
  ),
  v.metadata({ ref: 'JobDispatchRequest' }),
)

export type JobDispatchRequest = v.InferOutput<typeof JobDispatchRequestSchema>

export const JobDispatchResponseSchema = v.pipe(
  v.partial(
    v.object({
      DispatchedJobID: v.string(),
      EvalCreateIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      EvalID: v.string(),
      JobCreateIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'JobDispatchResponse' }),
)

export type JobDispatchResponse = v.InferOutput<typeof JobDispatchResponseSchema>

export const JobEvaluateRequestSchema = v.pipe(
  v.partial(
    v.object({
      EvalOptions: EvalOptionsSchema,
      JobID: v.string(),
      Namespace: v.string(),
      Region: v.string(),
      SecretID: v.string(),
    }),
  ),
  v.metadata({ ref: 'JobEvaluateRequest' }),
)

export type JobEvaluateRequest = v.InferOutput<typeof JobEvaluateRequestSchema>

export const TaskGroupSummarySchema = v.pipe(
  v.partial(
    v.object({
      Complete: v.pipe(v.number(), v.integer()),
      Failed: v.pipe(v.number(), v.integer()),
      Lost: v.pipe(v.number(), v.integer()),
      Queued: v.pipe(v.number(), v.integer()),
      Running: v.pipe(v.number(), v.integer()),
      Starting: v.pipe(v.number(), v.integer()),
      Unknown: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'TaskGroupSummary' }),
)

export type TaskGroupSummary = v.InferOutput<typeof TaskGroupSummarySchema>

export const JobSummarySchema = v.pipe(
  v.partial(
    v.object({
      Children: JobChildrenSummarySchema,
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      JobID: v.string(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Namespace: v.string(),
      Summary: v.record(v.string(), TaskGroupSummarySchema),
    }),
  ),
  v.metadata({ ref: 'JobSummary' }),
)

export type JobSummary = v.InferOutput<typeof JobSummarySchema>

export const JobListStubSchema = v.pipe(
  v.partial(
    v.object({
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Datacenters: v.array(v.string()),
      ID: v.string(),
      JobModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      JobSummary: JobSummarySchema,
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Name: v.string(),
      Namespace: v.string(),
      ParameterizedJob: v.boolean(),
      ParentID: v.string(),
      Periodic: v.boolean(),
      Priority: v.pipe(v.number(), v.integer()),
      Status: v.string(),
      StatusDescription: v.string(),
      Stop: v.boolean(),
      SubmitTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Type: v.string(),
    }),
  ),
  v.metadata({ ref: 'JobListStub' }),
)

export type JobListStub = v.InferOutput<typeof JobListStubSchema>

export const JobPlanRequestSchema = v.pipe(
  v.partial(
    v.object({
      Diff: v.boolean(),
      Job: JobSchema,
      Namespace: v.string(),
      PolicyOverride: v.boolean(),
      Region: v.string(),
      SecretID: v.string(),
    }),
  ),
  v.metadata({ ref: 'JobPlanRequest' }),
)

export type JobPlanRequest = v.InferOutput<typeof JobPlanRequestSchema>

export const PlanAnnotationsSchema = v.pipe(
  v.partial(
    v.object({
      DesiredTGUpdates: v.record(v.string(), DesiredUpdatesSchema),
      PreemptedAllocs: v.array(AllocationListStubSchema),
    }),
  ),
  v.metadata({ ref: 'PlanAnnotations' }),
)

export type PlanAnnotations = v.InferOutput<typeof PlanAnnotationsSchema>

export const JobPlanResponseSchema = v.pipe(
  v.partial(
    v.object({
      Annotations: PlanAnnotationsSchema,
      CreatedEvals: v.array(EvaluationSchema),
      Diff: JobDiffSchema,
      FailedTGAllocs: v.record(v.string(), AllocationMetricSchema),
      JobModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      NextPeriodicLaunch: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Warnings: v.string(),
    }),
  ),
  v.metadata({ ref: 'JobPlanResponse' }),
)

export type JobPlanResponse = v.InferOutput<typeof JobPlanResponseSchema>

export const JobRegisterRequestSchema = v.pipe(
  v.partial(
    v.object({
      EnforceIndex: v.boolean(),
      EvalPriority: v.pipe(v.number(), v.integer()),
      Job: JobSchema,
      JobModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      Namespace: v.string(),
      PolicyOverride: v.boolean(),
      PreserveCounts: v.boolean(),
      Region: v.string(),
      SecretID: v.string(),
    }),
  ),
  v.metadata({ ref: 'JobRegisterRequest' }),
)

export type JobRegisterRequest = v.InferOutput<typeof JobRegisterRequestSchema>

export const JobRegisterResponseSchema = v.pipe(
  v.partial(
    v.object({
      EvalCreateIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      EvalID: v.string(),
      JobModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      KnownLeader: v.boolean(),
      LastContact: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      NextToken: v.string(),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Warnings: v.string(),
    }),
  ),
  v.metadata({ ref: 'JobRegisterResponse' }),
)

export type JobRegisterResponse = v.InferOutput<typeof JobRegisterResponseSchema>

export const JobRevertRequestSchema = v.pipe(
  v.partial(
    v.object({
      ConsulToken: v.string(),
      EnforcePriorVersion: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      JobID: v.string(),
      JobVersion: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Namespace: v.string(),
      Region: v.string(),
      SecretID: v.string(),
      VaultToken: v.string(),
    }),
  ),
  v.metadata({ ref: 'JobRevertRequest' }),
)

export type JobRevertRequest = v.InferOutput<typeof JobRevertRequestSchema>

export const ScalingEventSchema = v.pipe(
  v.partial(
    v.object({
      Count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Error: v.boolean(),
      EvalID: v.string(),
      Message: v.string(),
      Meta: v.record(v.string(), v.any()),
      PreviousCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Time: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    }),
  ),
  v.metadata({ ref: 'ScalingEvent' }),
)

export type ScalingEvent = v.InferOutput<typeof ScalingEventSchema>

export const TaskGroupScaleStatusSchema = v.pipe(
  v.partial(
    v.object({
      Desired: v.pipe(v.number(), v.integer()),
      Events: v.array(ScalingEventSchema),
      Healthy: v.pipe(v.number(), v.integer()),
      Placed: v.pipe(v.number(), v.integer()),
      Running: v.pipe(v.number(), v.integer()),
      Unhealthy: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'TaskGroupScaleStatus' }),
)

export type TaskGroupScaleStatus = v.InferOutput<typeof TaskGroupScaleStatusSchema>

export const JobScaleStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobCreateIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      JobID: v.string(),
      JobModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      JobStopped: v.boolean(),
      Namespace: v.string(),
      TaskGroups: v.record(v.string(), TaskGroupScaleStatusSchema),
    }),
  ),
  v.metadata({ ref: 'JobScaleStatusResponse' }),
)

export type JobScaleStatusResponse = v.InferOutput<typeof JobScaleStatusResponseSchema>

export const JobStabilityRequestSchema = v.pipe(
  v.partial(
    v.object({
      JobID: v.string(),
      JobVersion: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Namespace: v.string(),
      Region: v.string(),
      SecretID: v.string(),
      Stable: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'JobStabilityRequest' }),
)

export type JobStabilityRequest = v.InferOutput<typeof JobStabilityRequestSchema>

export const JobStabilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      Index: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    }),
  ),
  v.metadata({ ref: 'JobStabilityResponse' }),
)

export type JobStabilityResponse = v.InferOutput<typeof JobStabilityResponseSchema>

export const JobValidateRequestSchema = v.pipe(
  v.partial(
    v.object({ Job: JobSchema, Namespace: v.string(), Region: v.string(), SecretID: v.string() }),
  ),
  v.metadata({ ref: 'JobValidateRequest' }),
)

export type JobValidateRequest = v.InferOutput<typeof JobValidateRequestSchema>

export const JobValidateResponseSchema = v.pipe(
  v.partial(
    v.object({
      DriverConfigValidated: v.boolean(),
      Error: v.string(),
      ValidationErrors: v.array(v.string()),
      Warnings: v.string(),
    }),
  ),
  v.metadata({ ref: 'JobValidateResponse' }),
)

export type JobValidateResponse = v.InferOutput<typeof JobValidateResponseSchema>

export const JobVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Diffs: v.array(JobDiffSchema),
      KnownLeader: v.boolean(),
      LastContact: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      NextToken: v.string(),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Versions: v.array(JobSchema),
    }),
  ),
  v.metadata({ ref: 'JobVersionsResponse' }),
)

export type JobVersionsResponse = v.InferOutput<typeof JobVersionsResponseSchema>

export const JobsParseRequestSchema = v.pipe(
  v.partial(v.object({ Canonicalize: v.boolean(), JobHCL: v.string(), hclv1: v.boolean() })),
  v.metadata({ ref: 'JobsParseRequest' }),
)

export type JobsParseRequest = v.InferOutput<typeof JobsParseRequestSchema>

export const SampledValueSchema = v.pipe(
  v.partial(
    v.object({
      Count: v.pipe(v.number(), v.integer()),
      Labels: v.record(v.string(), v.string()),
      Max: v.number(),
      Mean: v.number(),
      Min: v.number(),
      Name: v.string(),
      Rate: v.number(),
      Stddev: v.number(),
      Sum: v.number(),
    }),
  ),
  v.metadata({ ref: 'SampledValue' }),
)

export type SampledValue = v.InferOutput<typeof SampledValueSchema>

export const PointValueSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.string(),
      Points: v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
    }),
  ),
  v.metadata({ ref: 'PointValue' }),
)

export type PointValue = v.InferOutput<typeof PointValueSchema>

export const MetricsSummarySchema = v.pipe(
  v.partial(
    v.object({
      Counters: v.array(SampledValueSchema),
      Gauges: v.array(GaugeValueSchema),
      Points: v.array(PointValueSchema),
      Samples: v.array(SampledValueSchema),
      Timestamp: v.string(),
    }),
  ),
  v.metadata({ ref: 'MetricsSummary' }),
)

export type MetricsSummary = v.InferOutput<typeof MetricsSummarySchema>

export const NamespaceCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({ DisabledTaskDrivers: v.array(v.string()), EnabledTaskDrivers: v.array(v.string()) }),
  ),
  v.metadata({ ref: 'NamespaceCapabilities' }),
)

export type NamespaceCapabilities = v.InferOutput<typeof NamespaceCapabilitiesSchema>

export const NamespaceSchema = v.pipe(
  v.partial(
    v.object({
      Capabilities: NamespaceCapabilitiesSchema,
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Description: v.string(),
      Meta: v.record(v.string(), v.string()),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Name: v.string(),
      Quota: v.string(),
    }),
  ),
  v.metadata({ ref: 'Namespace' }),
)

export type Namespace = v.InferOutput<typeof NamespaceSchema>

export const NodeEventSchema = v.pipe(
  v.partial(
    v.object({
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Details: v.record(v.string(), v.string()),
      Message: v.string(),
      Subsystem: v.string(),
      Timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'NodeEvent' }),
)

export type NodeEvent = v.InferOutput<typeof NodeEventSchema>

export const NodeCpuResourcesSchema = v.pipe(
  v.partial(
    v.object({
      CpuShares: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ReservableCpuCores: v.array(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
      ),
      TotalCpuCores: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
    }),
  ),
  v.metadata({ ref: 'NodeCpuResources' }),
)

export type NodeCpuResources = v.InferOutput<typeof NodeCpuResourcesSchema>

export const NodeDeviceLocalitySchema = v.pipe(
  v.partial(v.object({ PciBusID: v.string() })),
  v.metadata({ ref: 'NodeDeviceLocality' }),
)

export type NodeDeviceLocality = v.InferOutput<typeof NodeDeviceLocalitySchema>

export const NodeDeviceSchema = v.pipe(
  v.partial(
    v.object({
      HealthDescription: v.string(),
      Healthy: v.boolean(),
      ID: v.string(),
      Locality: NodeDeviceLocalitySchema,
    }),
  ),
  v.metadata({ ref: 'NodeDevice' }),
)

export type NodeDevice = v.InferOutput<typeof NodeDeviceSchema>

export const NodeDeviceResourceSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.record(v.string(), AttributeSchema),
      Instances: v.array(NodeDeviceSchema),
      Name: v.string(),
      Type: v.string(),
      Vendor: v.string(),
    }),
  ),
  v.metadata({ ref: 'NodeDeviceResource' }),
)

export type NodeDeviceResource = v.InferOutput<typeof NodeDeviceResourceSchema>

export const NodeDiskResourcesSchema = v.pipe(
  v.partial(
    v.object({
      DiskMB: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'NodeDiskResources' }),
)

export type NodeDiskResources = v.InferOutput<typeof NodeDiskResourcesSchema>

export const NodeMemoryResourcesSchema = v.pipe(
  v.partial(
    v.object({
      MemoryMB: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'NodeMemoryResources' }),
)

export type NodeMemoryResources = v.InferOutput<typeof NodeMemoryResourcesSchema>

export const NodeResourcesSchema = v.pipe(
  v.partial(
    v.object({
      Cpu: NodeCpuResourcesSchema,
      Devices: v.array(NodeDeviceResourceSchema),
      Disk: NodeDiskResourcesSchema,
      MaxDynamicPort: v.pipe(v.number(), v.integer()),
      Memory: NodeMemoryResourcesSchema,
      MinDynamicPort: v.pipe(v.number(), v.integer()),
      Networks: v.array(NetworkResourceSchema),
    }),
  ),
  v.metadata({ ref: 'NodeResources' }),
)

export type NodeResources = v.InferOutput<typeof NodeResourcesSchema>

export const NodeReservedCpuResourcesSchema = v.pipe(
  v.partial(
    v.object({
      CpuShares: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    }),
  ),
  v.metadata({ ref: 'NodeReservedCpuResources' }),
)

export type NodeReservedCpuResources = v.InferOutput<typeof NodeReservedCpuResourcesSchema>

export const NodeReservedDiskResourcesSchema = v.pipe(
  v.partial(
    v.object({
      DiskMB: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    }),
  ),
  v.metadata({ ref: 'NodeReservedDiskResources' }),
)

export type NodeReservedDiskResources = v.InferOutput<typeof NodeReservedDiskResourcesSchema>

export const NodeReservedMemoryResourcesSchema = v.pipe(
  v.partial(
    v.object({
      MemoryMB: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    }),
  ),
  v.metadata({ ref: 'NodeReservedMemoryResources' }),
)

export type NodeReservedMemoryResources = v.InferOutput<typeof NodeReservedMemoryResourcesSchema>

export const NodeReservedNetworkResourcesSchema = v.pipe(
  v.partial(v.object({ ReservedHostPorts: v.string() })),
  v.metadata({ ref: 'NodeReservedNetworkResources' }),
)

export type NodeReservedNetworkResources = v.InferOutput<typeof NodeReservedNetworkResourcesSchema>

export const NodeReservedResourcesSchema = v.pipe(
  v.partial(
    v.object({
      Cpu: NodeReservedCpuResourcesSchema,
      Disk: NodeReservedDiskResourcesSchema,
      Memory: NodeReservedMemoryResourcesSchema,
      Networks: NodeReservedNetworkResourcesSchema,
    }),
  ),
  v.metadata({ ref: 'NodeReservedResources' }),
)

export type NodeReservedResources = v.InferOutput<typeof NodeReservedResourcesSchema>

export const NodeSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.record(v.string(), v.string()),
      CSIControllerPlugins: v.record(v.string(), CSIInfoSchema),
      CSINodePlugins: v.record(v.string(), CSIInfoSchema),
      CgroupParent: v.string(),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Datacenter: v.string(),
      Drain: v.boolean(),
      DrainStrategy: DrainStrategySchema,
      Drivers: v.record(v.string(), DriverInfoSchema),
      Events: v.array(NodeEventSchema),
      HTTPAddr: v.string(),
      HostNetworks: v.record(v.string(), HostNetworkInfoSchema),
      HostVolumes: v.record(v.string(), HostVolumeInfoSchema),
      ID: v.string(),
      LastDrain: DrainMetadataSchema,
      Links: v.record(v.string(), v.string()),
      Meta: v.record(v.string(), v.string()),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Name: v.string(),
      NodeClass: v.string(),
      NodeResources: NodeResourcesSchema,
      Reserved: ResourcesSchema,
      ReservedResources: NodeReservedResourcesSchema,
      Resources: ResourcesSchema,
      SchedulingEligibility: v.string(),
      Status: v.string(),
      StatusDescription: v.string(),
      StatusUpdatedAt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      TLSEnabled: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Node' }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeDrainUpdateResponseSchema = v.pipe(
  v.partial(
    v.object({
      EvalCreateIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      EvalIDs: v.array(v.string()),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      NodeModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'NodeDrainUpdateResponse' }),
)

export type NodeDrainUpdateResponse = v.InferOutput<typeof NodeDrainUpdateResponseSchema>

export const NodeEligibilityUpdateResponseSchema = v.pipe(
  v.partial(
    v.object({
      EvalCreateIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      EvalIDs: v.array(v.string()),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      NodeModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'NodeEligibilityUpdateResponse' }),
)

export type NodeEligibilityUpdateResponse = v.InferOutput<
  typeof NodeEligibilityUpdateResponseSchema
>

export const NodeListStubSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.string(),
      Attributes: v.record(v.string(), v.string()),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Datacenter: v.string(),
      Drain: v.boolean(),
      Drivers: v.record(v.string(), DriverInfoSchema),
      ID: v.string(),
      LastDrain: DrainMetadataSchema,
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Name: v.string(),
      NodeClass: v.string(),
      NodeResources: NodeResourcesSchema,
      ReservedResources: NodeReservedResourcesSchema,
      SchedulingEligibility: v.string(),
      Status: v.string(),
      StatusDescription: v.string(),
      Version: v.string(),
    }),
  ),
  v.metadata({ ref: 'NodeListStub' }),
)

export type NodeListStub = v.InferOutput<typeof NodeListStubSchema>

export const NodePurgeResponseSchema = v.pipe(
  v.partial(
    v.object({
      EvalCreateIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      EvalIDs: v.array(v.string()),
      NodeModifyIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
    }),
  ),
  v.metadata({ ref: 'NodePurgeResponse' }),
)

export type NodePurgeResponse = v.InferOutput<typeof NodePurgeResponseSchema>

export const NodeUpdateDrainRequestSchema = v.pipe(
  v.partial(
    v.object({
      DrainSpec: DrainSpecSchema,
      MarkEligible: v.boolean(),
      Meta: v.record(v.string(), v.string()),
      NodeID: v.string(),
    }),
  ),
  v.metadata({ ref: 'NodeUpdateDrainRequest' }),
)

export type NodeUpdateDrainRequest = v.InferOutput<typeof NodeUpdateDrainRequestSchema>

export const NodeUpdateEligibilityRequestSchema = v.pipe(
  v.partial(v.object({ Eligibility: v.string(), NodeID: v.string() })),
  v.metadata({ ref: 'NodeUpdateEligibilityRequest' }),
)

export type NodeUpdateEligibilityRequest = v.InferOutput<typeof NodeUpdateEligibilityRequestSchema>

export const OneTimeTokenSchema = v.pipe(
  v.partial(
    v.object({
      AccessorID: v.string(),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ExpiresAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      OneTimeSecretID: v.string(),
    }),
  ),
  v.metadata({ ref: 'OneTimeToken' }),
)

export type OneTimeToken = v.InferOutput<typeof OneTimeTokenSchema>

export const OneTimeTokenExchangeRequestSchema = v.pipe(
  v.partial(v.object({ OneTimeSecretID: v.string() })),
  v.metadata({ ref: 'OneTimeTokenExchangeRequest' }),
)

export type OneTimeTokenExchangeRequest = v.InferOutput<typeof OneTimeTokenExchangeRequestSchema>

export const ServerHealthSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.string(),
      Healthy: v.boolean(),
      ID: v.string(),
      LastContact: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      LastTerm: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Leader: v.boolean(),
      Name: v.string(),
      SerfStatus: v.string(),
      StableSince: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Version: v.string(),
      Voter: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ServerHealth' }),
)

export type ServerHealth = v.InferOutput<typeof ServerHealthSchema>

export const OperatorHealthReplySchema = v.pipe(
  v.partial(
    v.object({
      FailureTolerance: v.pipe(v.number(), v.integer()),
      Healthy: v.boolean(),
      Servers: v.array(ServerHealthSchema),
    }),
  ),
  v.metadata({ ref: 'OperatorHealthReply' }),
)

export type OperatorHealthReply = v.InferOutput<typeof OperatorHealthReplySchema>

export const PeriodicForceResponseSchema = v.pipe(
  v.partial(
    v.object({
      EvalCreateIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
      EvalID: v.string(),
      Index: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    }),
  ),
  v.metadata({ ref: 'PeriodicForceResponse' }),
)

export type PeriodicForceResponse = v.InferOutput<typeof PeriodicForceResponseSchema>

export const PreemptionConfigSchema = v.pipe(
  v.partial(
    v.object({
      BatchSchedulerEnabled: v.boolean(),
      ServiceSchedulerEnabled: v.boolean(),
      SysBatchSchedulerEnabled: v.boolean(),
      SystemSchedulerEnabled: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'PreemptionConfig' }),
)

export type PreemptionConfig = v.InferOutput<typeof PreemptionConfigSchema>

export const QuotaLimitSchema = v.pipe(
  v.partial(
    v.object({
      Hash: v.string(),
      Region: v.string(),
      RegionLimit: ResourcesSchema,
      VariablesLimit: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'QuotaLimit' }),
)

export type QuotaLimit = v.InferOutput<typeof QuotaLimitSchema>

export const QuotaSpecSchema = v.pipe(
  v.partial(
    v.object({
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Description: v.string(),
      Limits: v.array(QuotaLimitSchema),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Name: v.string(),
    }),
  ),
  v.metadata({ ref: 'QuotaSpec' }),
)

export type QuotaSpec = v.InferOutput<typeof QuotaSpecSchema>

export const QuotasSchema = v.pipe(v.any(), v.metadata({ ref: 'Quotas' }))

export type Quotas = v.InferOutput<typeof QuotasSchema>

export const RaftServerSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.string(),
      ID: v.string(),
      Leader: v.boolean(),
      Node: v.string(),
      RaftProtocol: v.string(),
      Voter: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'RaftServer' }),
)

export type RaftServer = v.InferOutput<typeof RaftServerSchema>

export const RaftConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Index: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Servers: v.array(RaftServerSchema),
    }),
  ),
  v.metadata({ ref: 'RaftConfiguration' }),
)

export type RaftConfiguration = v.InferOutput<typeof RaftConfigurationSchema>

export const ScalingPolicyListStubSchema = v.pipe(
  v.partial(
    v.object({
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Enabled: v.boolean(),
      ID: v.string(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Target: v.record(v.string(), v.string()),
      Type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ScalingPolicyListStub' }),
)

export type ScalingPolicyListStub = v.InferOutput<typeof ScalingPolicyListStubSchema>

export const ScalingRequestSchema = v.pipe(
  v.partial(
    v.object({
      Count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Error: v.boolean(),
      Message: v.string(),
      Meta: v.record(v.string(), v.any()),
      Namespace: v.string(),
      PolicyOverride: v.boolean(),
      Region: v.string(),
      SecretID: v.string(),
      Target: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'ScalingRequest' }),
)

export type ScalingRequest = v.InferOutput<typeof ScalingRequestSchema>

export const SchedulerAlgorithmSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'SchedulerAlgorithm' }),
)

export type SchedulerAlgorithm = v.InferOutput<typeof SchedulerAlgorithmSchema>

export const SchedulerConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      MemoryOversubscriptionEnabled: v.boolean(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      PauseEvalBroker: v.boolean(),
      PreemptionConfig: PreemptionConfigSchema,
      RejectJobRegistration: v.boolean(),
      SchedulerAlgorithm: v.string(),
    }),
  ),
  v.metadata({ ref: 'SchedulerConfiguration' }),
)

export type SchedulerConfiguration = v.InferOutput<typeof SchedulerConfigurationSchema>

export const SchedulerConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      KnownLeader: v.boolean(),
      LastContact: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      NextToken: v.string(),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      SchedulerConfig: SchedulerConfigurationSchema,
    }),
  ),
  v.metadata({ ref: 'SchedulerConfigurationResponse' }),
)

export type SchedulerConfigurationResponse = v.InferOutput<
  typeof SchedulerConfigurationResponseSchema
>

export const SchedulerSetConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Updated: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'SchedulerSetConfigurationResponse' }),
)

export type SchedulerSetConfigurationResponse = v.InferOutput<
  typeof SchedulerSetConfigurationResponseSchema
>

export const SearchRequestSchema = v.pipe(
  v.partial(
    v.object({
      AllowStale: v.boolean(),
      AuthToken: v.string(),
      Context: v.string(),
      Filter: v.string(),
      Headers: v.record(v.string(), v.string()),
      Namespace: v.string(),
      NextToken: v.string(),
      Params: v.record(v.string(), v.string()),
      PerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Prefix: v.string(),
      Region: v.string(),
      Reverse: v.boolean(),
      WaitIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      WaitTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchRequest' }),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const SearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      KnownLeader: v.boolean(),
      LastContact: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      LastIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Matches: v.record(v.string(), v.array(v.string())),
      NextToken: v.string(),
      RequestTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Truncations: v.record(v.string(), v.boolean()),
    }),
  ),
  v.metadata({ ref: 'SearchResponse' }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const ServiceRegistrationSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.string(),
      AllocID: v.string(),
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Datacenter: v.string(),
      ID: v.string(),
      JobID: v.string(),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      Namespace: v.string(),
      NodeID: v.string(),
      Port: v.pipe(v.number(), v.integer()),
      ServiceName: v.string(),
      Tags: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'ServiceRegistration' }),
)

export type ServiceRegistration = v.InferOutput<typeof ServiceRegistrationSchema>

export const TimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Time' }),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const VariableItemsSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.metadata({ ref: 'VariableItems' }),
)

export type VariableItems = v.InferOutput<typeof VariableItemsSchema>

export const VariableSchema = v.pipe(
  v.partial(
    v.object({
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      CreateTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Items: VariableItemsSchema,
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ModifyTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Namespace: v.string(),
      Path: v.string(),
    }),
  ),
  v.metadata({ ref: 'Variable' }),
)

export type Variable = v.InferOutput<typeof VariableSchema>

export const VariableMetadataSchema = v.pipe(
  v.partial(
    v.object({
      CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      CreateTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ModifyTime: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Namespace: v.string(),
      Path: v.string(),
    }),
  ),
  v.metadata({ ref: 'VariableMetadata' }),
)

export type VariableMetadata = v.InferOutput<typeof VariableMetadataSchema>

export const Float32Schema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'float32' }),
)

export type Float32 = v.InferOutput<typeof Float32Schema>

export const Float64Schema = v.pipe(v.number(), v.metadata({ ref: 'float64' }))

export type Float64 = v.InferOutput<typeof Float64Schema>

export const IntSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'int' }))

export type Int = v.InferOutput<typeof IntSchema>

export const Int8Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(127)),
  v.metadata({ ref: 'int8' }),
)

export type Int8 = v.InferOutput<typeof Int8Schema>

export const Int32Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.metadata({ ref: 'int32' }),
)

export type Int32 = v.InferOutput<typeof Int32Schema>

export const Int64Schema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.metadata({ ref: 'int64' }),
)

export type Int64 = v.InferOutput<typeof Int64Schema>

export const UintSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'uint' }),
)

export type Uint = v.InferOutput<typeof UintSchema>

export const Uint8Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
  v.metadata({ ref: 'uint8' }),
)

export type Uint8 = v.InferOutput<typeof Uint8Schema>

export const Uint16Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
  v.metadata({ ref: 'uint16' }),
)

export type Uint16 = v.InferOutput<typeof Uint16Schema>

export const Uint64Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  v.metadata({ ref: 'uint64' }),
)

export type Uint64 = v.InferOutput<typeof Uint64Schema>

export const ACLPolicyNameParamParamsSchema = resolver(v.string())
export const ACLTokenAccessorParamParamsSchema = resolver(v.string())
export const AllParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const AllocIDParamParamsSchema = resolver(v.string())
export const AllocNoShutdownDelayParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const AllocationResourcesParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const AllocationsTasksStatesParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const DeploymentIDParamParamsSchema = resolver(v.string())
export const EvalIDParamParamsSchema = resolver(v.string())
export const IdempotencyTokenParamParamsSchema = resolver(v.string())
export const IndexHeaderParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const JobAllocationsParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const JobDiffsParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const JobGlobalParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const JobNameParamParamsSchema = resolver(v.string())
export const JobPurgeParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const MetricsFormatParamParamsSchema = resolver(v.string())
export const NamespaceNameParamParamsSchema = resolver(v.string())
export const NamespaceParamParamsSchema = resolver(v.string())
export const NextTokenParamParamsSchema = resolver(v.string())
export const NodeIdParamParamsSchema = resolver(v.string())
export const NodeResourcesParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const NomadTokenHeaderParamsSchema = resolver(v.string())
export const PerPageParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const PluginIDParamParamsSchema = resolver(v.string())
export const PrefixParamParamsSchema = resolver(v.string())
export const QuotaSpecNameParamParamsSchema = resolver(v.string())
export const RegionParamParamsSchema = resolver(v.string())
export const ScalingPolicyIDParamParamsSchema = resolver(v.string())
export const SnapshotIDParamParamsSchema = resolver(v.string())
export const StaleParamParamsSchema = resolver(v.string())
export const VariableCASParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const VariablePathParamsSchema = resolver(v.string())
export const VolumeActionParamParamsSchema = resolver(v.string())
export const VolumeForceParamParamsSchema = resolver(v.string())
export const VolumeIDParamParamsSchema = resolver(v.string())
export const VolumeNodeIDParamParamsSchema = resolver(v.string())
export const VolumeNodeParamParamsSchema = resolver(v.string())
export const VolumePluginIDParamParamsSchema = resolver(v.string())
export const VolumeTypeParamParamsSchema = resolver(v.string())
export const WaitParamParamsSchema = resolver(v.string())

export const XNomadTokenSecurityScheme = { in: 'header', name: 'X-Nomad-Token', type: 'apiKey' }

export const ACLPolicyRequestBody = {
  content: { 'application/json': { schema: resolver(ACLPolicySchema) } },
  required: true,
}
export const ACLTokenRequestBody = {
  content: { 'application/json': { schema: resolver(ACLTokenSchema) } },
  required: true,
}
export const AutopilotConfigurationRequestBody = {
  content: { 'application/json': { schema: resolver(AutopilotConfigurationSchema) } },
  required: true,
}
export const CSISnapshotCreateRequestRequestBody = {
  content: { 'application/json': { schema: resolver(CSISnapshotCreateRequestSchema) } },
  required: true,
}
export const CSIVolumeCreateRequestRequestBody = {
  content: { 'application/json': { schema: resolver(CSIVolumeCreateRequestSchema) } },
  required: true,
}
export const CSIVolumeRegisterRequestRequestBody = {
  content: { 'application/json': { schema: resolver(CSIVolumeRegisterRequestSchema) } },
  required: true,
}
export const DeploymentAllocHealthRequestRequestBody = {
  content: { 'application/json': { schema: resolver(DeploymentAllocHealthRequestSchema) } },
  required: true,
}
export const DeploymentPauseRequestRequestBody = {
  content: { 'application/json': { schema: resolver(DeploymentPauseRequestSchema) } },
  required: true,
}
export const DeploymentPromoteRequestRequestBody = {
  content: { 'application/json': { schema: resolver(DeploymentPromoteRequestSchema) } },
  required: true,
}
export const DeploymentUnblockRequestRequestBody = {
  content: { 'application/json': { schema: resolver(DeploymentUnblockRequestSchema) } },
  required: true,
}
export const FuzzySearchRequestRequestBody = {
  content: { 'application/json': { schema: resolver(FuzzySearchRequestSchema) } },
  required: true,
}
export const JobDispatchRequestRequestBody = {
  content: { 'application/json': { schema: resolver(JobDispatchRequestSchema) } },
  required: true,
}
export const JobEvaluateRequestRequestBody = {
  content: { 'application/json': { schema: resolver(JobEvaluateRequestSchema) } },
  required: true,
}
export const JobPlanRequestRequestBody = {
  content: { 'application/json': { schema: resolver(JobPlanRequestSchema) } },
  required: true,
}
export const JobRegisterRequestRequestBody = {
  content: { 'application/json': { schema: resolver(JobRegisterRequestSchema) } },
  required: true,
}
export const JobRevertRequestRequestBody = {
  content: { 'application/json': { schema: resolver(JobRevertRequestSchema) } },
  required: true,
}
export const JobStabilityRequestRequestBody = {
  content: { 'application/json': { schema: resolver(JobStabilityRequestSchema) } },
  required: true,
}
export const JobValidateRequestRequestBody = {
  content: { 'application/json': { schema: resolver(JobValidateRequestSchema) } },
  required: true,
}
export const JobsParseRequestRequestBody = {
  content: { 'application/json': { schema: resolver(JobsParseRequestSchema) } },
  required: true,
}
export const NamespaceRequestBody = {
  content: { 'application/json': { schema: resolver(NamespaceSchema) } },
  required: true,
}
export const NodeUpdateDrainRequestRequestBody = {
  content: { 'application/json': { schema: resolver(NodeUpdateDrainRequestSchema) } },
  required: true,
}
export const NodeUpdateEligibilityRequestRequestBody = {
  content: { 'application/json': { schema: resolver(NodeUpdateEligibilityRequestSchema) } },
  required: true,
}
export const OneTimeTokenExchangeRequestRequestBody = {
  content: { 'application/json': { schema: resolver(OneTimeTokenExchangeRequestSchema) } },
  required: true,
}
export const QuotaSpecRequestBody = {
  content: { 'application/json': { schema: resolver(QuotaSpecSchema) } },
  required: true,
}
export const ScalingRequestRequestBody = {
  content: { 'application/json': { schema: resolver(ScalingRequestSchema) } },
  required: true,
}
export const SchedulerConfigurationRequestBody = {
  content: { 'application/json': { schema: resolver(SchedulerConfigurationSchema) } },
  required: true,
}
export const SearchRequestRequestBody = {
  content: { 'application/json': { schema: resolver(SearchRequestSchema) } },
  required: true,
}
export const VariableRequestBody = {
  content: { 'application/json': { schema: resolver(VariableSchema) } },
  required: true,
}

export const BadRequestResponseResponse = { description: 'Bad request' }
export const CreateNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const CreateQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const DeleteACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const DeleteACLTokenResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const DeleteJobResponseResponse = {
  content: { 'application/json': { schema: resolver(JobDeregisterResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const DeleteNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const DeleteOperatorRaftPeerResponseResponse = { description: '' }
export const DeleteSnapshotResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const DeleteVariableResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const DeleteVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const DetachOrDeleteVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const ForbiddenResponseResponse = { description: 'Forbidden' }
export const GetACLPoliciesResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(ACLPolicyListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetACLPolicyResponseResponse = {
  content: { 'application/json': { schema: resolver(ACLPolicySchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetACLTokenResponseResponse = {
  content: { 'application/json': { schema: resolver(ACLTokenSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetACLTokenSelfResponseResponse = {
  content: { 'application/json': { schema: resolver(ACLTokenSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetACLTokensResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(ACLTokenListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetAllocationResponseResponse = {
  content: { 'application/json': { schema: resolver(AllocationSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetAllocationServicesResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(ServiceRegistrationSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(AllocationListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetDeploymentAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(AllocationListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetDeploymentResponseResponse = {
  content: { 'application/json': { schema: resolver(DeploymentSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetDeploymentsResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(DeploymentSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetEvaluationAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(AllocationListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetEvaluationResponseResponse = {
  content: { 'application/json': { schema: resolver(EvaluationSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetEvaluationsResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(EvaluationSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetExternalVolumesResponseResponse = {
  content: { 'application/json': { schema: resolver(CSIVolumeListExternalResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetFuzzySearchResponseResponse = {
  content: { 'application/json': { schema: resolver(FuzzySearchResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetJobAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(AllocationListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetJobDeploymentResponseResponse = {
  content: { 'application/json': { schema: resolver(DeploymentSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetJobDeploymentsResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(DeploymentSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetJobEvaluationsResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(EvaluationSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetJobResponseResponse = {
  content: { 'application/json': { schema: resolver(JobSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetJobScaleStatusResponseResponse = {
  content: { 'application/json': { schema: resolver(JobScaleStatusResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetJobSummaryResponseResponse = {
  content: { 'application/json': { schema: resolver(JobSummarySchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetJobVersionsResponseResponse = {
  content: { 'application/json': { schema: resolver(JobVersionsResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetJobsResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(JobListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetMetricsSummaryResponseResponse = {
  content: { 'application/json': { schema: resolver(MetricsSummarySchema) } },
  description: '',
}
export const GetNamespaceResponseResponse = {
  content: { 'application/json': { schema: resolver(NamespaceSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetNamespacesResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(NamespaceSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetNodeAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(AllocationListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetNodeResponseResponse = {
  content: { 'application/json': { schema: resolver(NodeSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetNodesResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(NodeListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetOperatorAutopilotConfigurationResponseResponse = {
  content: { 'application/json': { schema: resolver(AutopilotConfigurationSchema) } },
  description: '',
}
export const GetOperatorAutopilotHealthResponseResponse = {
  content: { 'application/json': { schema: resolver(OperatorHealthReplySchema) } },
  description: '',
}
export const GetOperatorRaftConfigurationResponseResponse = {
  content: { 'application/json': { schema: resolver(RaftConfigurationSchema) } },
  description: '',
}
export const GetOperatorSchedulerConfigurationResponseResponse = {
  content: { 'application/json': { schema: resolver(SchedulerConfigurationResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetPluginCSIResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(CSIPluginSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetPluginsResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(CSIPluginListStubSchema)) } },
  description: '',
}
export const GetQuotaSpecResponseResponse = {
  content: { 'application/json': { schema: resolver(QuotaSpecSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetQuotasResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(v.any())) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetRegionsResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(v.string())) } },
  description: '',
}
export const GetScalingPoliciesResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(ScalingPolicyListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetScalingPolicyResponseResponse = {
  content: { 'application/json': { schema: resolver(ScalingPolicySchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetSearchResponseResponse = {
  content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetSnapshotsResponseResponse = {
  content: { 'application/json': { schema: resolver(CSISnapshotListResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetStatusLeaderResponseResponse = {
  content: { 'application/json': { schema: resolver(v.string()) } },
  description: '',
}
export const GetStatusPeersResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(v.string())) } },
  description: '',
}
export const GetVariableResponseResponse = {
  content: { 'application/json': { schema: resolver(VariableSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetVariablesListResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(VariableMetadataSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetVolumeResponseResponse = {
  content: { 'application/json': { schema: resolver(CSIVolumeSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const GetVolumesResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(CSIVolumeListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const InternalServerErrorResponseResponse = { description: 'Internal server error' }
export const MethodNotAllowedResponseResponse = { description: 'Method not allowed' }
export const NodeDrainUpdateResponseResponse = {
  content: { 'application/json': { schema: resolver(NodeDrainUpdateResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const NodeEligibilityUpdateResponseResponse = {
  content: { 'application/json': { schema: resolver(NodeEligibilityUpdateResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const NodePurgeResponseResponse = {
  content: { 'application/json': { schema: resolver(NodePurgeResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostACLBootstrapResponseResponse = {
  content: { 'application/json': { schema: resolver(ACLTokenSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostACLTokenOnetimeExchangeResponseResponse = {
  content: { 'application/json': { schema: resolver(ACLTokenSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostACLTokenOnetimeResponseResponse = {
  content: { 'application/json': { schema: resolver(OneTimeTokenSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostACLTokenResponseResponse = {
  content: { 'application/json': { schema: resolver(ACLTokenSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostAllocationStopResponseResponse = {
  content: { 'application/json': { schema: resolver(AllocStopResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostDeploymentAllocationHealthResponseResponse = {
  content: { 'application/json': { schema: resolver(DeploymentUpdateResponseSchema) } },
  description: '',
}
export const PostDeploymentFailResponseResponse = {
  content: { 'application/json': { schema: resolver(DeploymentUpdateResponseSchema) } },
  description: '',
}
export const PostDeploymentPauseResponseResponse = {
  content: { 'application/json': { schema: resolver(DeploymentUpdateResponseSchema) } },
  description: '',
}
export const PostDeploymentPromoteResponseResponse = {
  content: { 'application/json': { schema: resolver(DeploymentUpdateResponseSchema) } },
  description: '',
}
export const PostDeploymentUnblockResponseResponse = {
  content: { 'application/json': { schema: resolver(DeploymentUpdateResponseSchema) } },
  description: '',
}
export const PostJobDispatchResponseResponse = {
  content: { 'application/json': { schema: resolver(JobDispatchResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostJobEvaluateResponseResponse = {
  content: { 'application/json': { schema: resolver(JobRegisterResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostJobParseResponseResponse = {
  content: { 'application/json': { schema: resolver(JobSchema) } },
  description: '',
}
export const PostJobPeriodicForceResponseResponse = {
  content: { 'application/json': { schema: resolver(PeriodicForceResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostJobPlanResponseResponse = {
  content: { 'application/json': { schema: resolver(JobPlanResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostJobResponseResponse = {
  content: { 'application/json': { schema: resolver(JobRegisterResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostJobRevertResponseResponse = {
  content: { 'application/json': { schema: resolver(JobRegisterResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostJobScalingResponseResponse = {
  content: { 'application/json': { schema: resolver(JobRegisterResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostJobStabilityResponseResponse = {
  content: { 'application/json': { schema: resolver(JobStabilityResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostJobValidateResponseResponse = {
  content: { 'application/json': { schema: resolver(JobValidateResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostOperatorSchedulerConfigurationResponseResponse = {
  content: { 'application/json': { schema: resolver(SchedulerSetConfigurationResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostSnapshotResponseResponse = {
  content: { 'application/json': { schema: resolver(CSISnapshotCreateResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostVariableResponseResponse = {
  content: { 'application/json': { schema: resolver(VariableSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PostVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const PutOperatorAutopilotConfigurationResponseResponse = {
  content: { 'application/json': { schema: resolver(v.boolean()) } },
  description: '',
}
export const PutSystemGCResponseResponse = { description: '' }
export const PutSystemReconcileSummariesResponseResponse = { description: '' }
export const PutVariableResponseResponse = {
  content: { 'application/json': { schema: resolver(VariableSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const RegisterJobResponseResponse = {
  content: { 'application/json': { schema: resolver(JobRegisterResponseSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(v.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
}
export const DefaultResponse = { description: '' }
