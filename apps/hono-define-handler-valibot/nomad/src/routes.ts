import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const JobACLSchema = v.partial(
  v.object({ Group: v.string(), JobID: v.string(), Namespace: v.string(), Task: v.string() }),
)

export type JobACL = v.InferOutput<typeof JobACLSchema>

export const ACLPolicySchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Description: v.string(),
    JobACL: JobACLSchema,
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
    Rules: v.string(),
  }),
)

export type ACLPolicy = v.InferOutput<typeof ACLPolicySchema>

export const ACLPolicyListStubSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Description: v.string(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
  }),
)

export type ACLPolicyListStub = v.InferOutput<typeof ACLPolicyListStubSchema>

export const ACLTokenRoleLinkSchema = v.partial(v.object({ ID: v.string(), Name: v.string() }))

export type ACLTokenRoleLink = v.InferOutput<typeof ACLTokenRoleLinkSchema>

export const ACLTokenSchema = v.partial(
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
)

export type ACLToken = v.InferOutput<typeof ACLTokenSchema>

export const ACLTokenListStubSchema = v.partial(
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
)

export type ACLTokenListStub = v.InferOutput<typeof ACLTokenListStubSchema>

export const AffinitySchema = v.partial(
  v.object({
    LTarget: v.string(),
    Operand: v.string(),
    RTarget: v.string(),
    Weight: v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(127)),
  }),
)

export type Affinity = v.InferOutput<typeof AffinitySchema>

export const AllocDeploymentStatusSchema = v.partial(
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
)

export type AllocDeploymentStatus = v.InferOutput<typeof AllocDeploymentStatusSchema>

export const AllocStopResponseSchema = v.partial(
  v.object({
    EvalID: v.string(),
    Index: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type AllocStopResponse = v.InferOutput<typeof AllocStopResponseSchema>

export const AllocatedCpuResourcesSchema = v.partial(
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
)

export type AllocatedCpuResources = v.InferOutput<typeof AllocatedCpuResourcesSchema>

export const AllocatedDeviceResourceSchema = v.partial(
  v.object({
    DeviceIDs: v.array(v.string()),
    Name: v.string(),
    Type: v.string(),
    Vendor: v.string(),
  }),
)

export type AllocatedDeviceResource = v.InferOutput<typeof AllocatedDeviceResourceSchema>

export const AllocatedMemoryResourcesSchema = v.partial(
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
)

export type AllocatedMemoryResources = v.InferOutput<typeof AllocatedMemoryResourcesSchema>

export const DNSConfigSchema = v.partial(
  v.object({
    Options: v.array(v.string()),
    Searches: v.array(v.string()),
    Servers: v.array(v.string()),
  }),
)

export type DNSConfig = v.InferOutput<typeof DNSConfigSchema>

export const PortSchema = v.partial(
  v.object({
    HostNetwork: v.string(),
    Label: v.string(),
    To: v.pipe(v.number(), v.integer()),
    Value: v.pipe(v.number(), v.integer()),
  }),
)

export type Port = v.InferOutput<typeof PortSchema>

export const NetworkResourceSchema = v.partial(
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
)

export type NetworkResource = v.InferOutput<typeof NetworkResourceSchema>

export const PortMappingSchema = v.partial(
  v.object({
    HostIP: v.string(),
    Label: v.string(),
    To: v.pipe(v.number(), v.integer()),
    Value: v.pipe(v.number(), v.integer()),
  }),
)

export type PortMapping = v.InferOutput<typeof PortMappingSchema>

export const AllocatedSharedResourcesSchema = v.partial(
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
)

export type AllocatedSharedResources = v.InferOutput<typeof AllocatedSharedResourcesSchema>

export const AllocatedTaskResourcesSchema = v.partial(
  v.object({
    Cpu: AllocatedCpuResourcesSchema,
    Devices: v.array(AllocatedDeviceResourceSchema),
    Memory: AllocatedMemoryResourcesSchema,
    Networks: v.array(NetworkResourceSchema),
  }),
)

export type AllocatedTaskResources = v.InferOutput<typeof AllocatedTaskResourcesSchema>

export const AllocatedResourcesSchema = v.partial(
  v.object({
    Shared: AllocatedSharedResourcesSchema,
    Tasks: v.record(v.string(), AllocatedTaskResourcesSchema),
  }),
)

export type AllocatedResources = v.InferOutput<typeof AllocatedResourcesSchema>

export const DesiredTransitionSchema = v.partial(
  v.object({ Migrate: v.boolean(), Reschedule: v.boolean() }),
)

export type DesiredTransition = v.InferOutput<typeof DesiredTransitionSchema>

export const ConstraintSchema = v.partial(
  v.object({ LTarget: v.string(), Operand: v.string(), RTarget: v.string() }),
)

export type Constraint = v.InferOutput<typeof ConstraintSchema>

export const MigrateStrategySchema = v.partial(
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
)

export type MigrateStrategy = v.InferOutput<typeof MigrateStrategySchema>

export const MultiregionRegionSchema = v.partial(
  v.object({
    Count: v.pipe(v.number(), v.integer()),
    Datacenters: v.array(v.string()),
    Meta: v.record(v.string(), v.string()),
    Name: v.string(),
  }),
)

export type MultiregionRegion = v.InferOutput<typeof MultiregionRegionSchema>

export const MultiregionStrategySchema = v.partial(
  v.object({ MaxParallel: v.pipe(v.number(), v.integer()), OnFailure: v.string() }),
)

export type MultiregionStrategy = v.InferOutput<typeof MultiregionStrategySchema>

export const MultiregionSchema = v.partial(
  v.object({ Regions: v.array(MultiregionRegionSchema), Strategy: MultiregionStrategySchema }),
)

export type Multiregion = v.InferOutput<typeof MultiregionSchema>

export const ParameterizedJobConfigSchema = v.partial(
  v.object({
    MetaOptional: v.array(v.string()),
    MetaRequired: v.array(v.string()),
    Payload: v.string(),
  }),
)

export type ParameterizedJobConfig = v.InferOutput<typeof ParameterizedJobConfigSchema>

export const PeriodicConfigSchema = v.partial(
  v.object({
    Enabled: v.boolean(),
    ProhibitOverlap: v.boolean(),
    Spec: v.string(),
    SpecType: v.string(),
    TimeZone: v.string(),
  }),
)

export type PeriodicConfig = v.InferOutput<typeof PeriodicConfigSchema>

export const ReschedulePolicySchema = v.partial(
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
)

export type ReschedulePolicy = v.InferOutput<typeof ReschedulePolicySchema>

export const SpreadTargetSchema = v.partial(
  v.object({
    Percent: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
    Value: v.string(),
  }),
)

export type SpreadTarget = v.InferOutput<typeof SpreadTargetSchema>

export const SpreadSchema = v.partial(
  v.object({
    Attribute: v.string(),
    SpreadTarget: v.array(SpreadTargetSchema),
    Weight: v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(127)),
  }),
)

export type Spread = v.InferOutput<typeof SpreadSchema>

export const ConsulSchema = v.partial(v.object({ Namespace: v.string() }))

export type Consul = v.InferOutput<typeof ConsulSchema>

export const EphemeralDiskSchema = v.partial(
  v.object({ Migrate: v.boolean(), SizeMB: v.pipe(v.number(), v.integer()), Sticky: v.boolean() }),
)

export type EphemeralDisk = v.InferOutput<typeof EphemeralDiskSchema>

export const RestartPolicySchema = v.partial(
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
)

export type RestartPolicy = v.InferOutput<typeof RestartPolicySchema>

export const ScalingPolicySchema = v.partial(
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
)

export type ScalingPolicy = v.InferOutput<typeof ScalingPolicySchema>

export const CheckRestartSchema = v.partial(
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
)

export type CheckRestart = v.InferOutput<typeof CheckRestartSchema>

export const ServiceCheckSchema = v.partial(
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
)

export type ServiceCheck = v.InferOutput<typeof ServiceCheckSchema>

export const ConsulIngressServiceSchema = v.partial(
  v.object({ Hosts: v.array(v.string()), Name: v.string() }),
)

export type ConsulIngressService = v.InferOutput<typeof ConsulIngressServiceSchema>

export const ConsulIngressListenerSchema = v.partial(
  v.object({
    Port: v.pipe(v.number(), v.integer()),
    Protocol: v.string(),
    Services: v.array(ConsulIngressServiceSchema),
  }),
)

export type ConsulIngressListener = v.InferOutput<typeof ConsulIngressListenerSchema>

export const ConsulGatewayTLSConfigSchema = v.partial(
  v.object({
    CipherSuites: v.array(v.string()),
    Enabled: v.boolean(),
    TLSMaxVersion: v.string(),
    TLSMinVersion: v.string(),
  }),
)

export type ConsulGatewayTLSConfig = v.InferOutput<typeof ConsulGatewayTLSConfigSchema>

export const ConsulIngressConfigEntrySchema = v.partial(
  v.object({ Listeners: v.array(ConsulIngressListenerSchema), TLS: ConsulGatewayTLSConfigSchema }),
)

export type ConsulIngressConfigEntry = v.InferOutput<typeof ConsulIngressConfigEntrySchema>

export const ConsulGatewayBindAddressSchema = v.partial(
  v.object({ Address: v.string(), Name: v.string(), Port: v.pipe(v.number(), v.integer()) }),
)

export type ConsulGatewayBindAddress = v.InferOutput<typeof ConsulGatewayBindAddressSchema>

export const ConsulGatewayProxySchema = v.partial(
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
)

export type ConsulGatewayProxy = v.InferOutput<typeof ConsulGatewayProxySchema>

export const ConsulLinkedServiceSchema = v.partial(
  v.object({
    CAFile: v.string(),
    CertFile: v.string(),
    KeyFile: v.string(),
    Name: v.string(),
    SNI: v.string(),
  }),
)

export type ConsulLinkedService = v.InferOutput<typeof ConsulLinkedServiceSchema>

export const ConsulTerminatingConfigEntrySchema = v.partial(
  v.object({ Services: v.array(ConsulLinkedServiceSchema) }),
)

export type ConsulTerminatingConfigEntry = v.InferOutput<typeof ConsulTerminatingConfigEntrySchema>

export const ConsulGatewaySchema = v.partial(
  v.object({
    Ingress: ConsulIngressConfigEntrySchema,
    Mesh: v.any(),
    Proxy: ConsulGatewayProxySchema,
    Terminating: ConsulTerminatingConfigEntrySchema,
  }),
)

export type ConsulGateway = v.InferOutput<typeof ConsulGatewaySchema>

export const ConsulExposePathSchema = v.partial(
  v.object({
    ListenerPort: v.string(),
    LocalPathPort: v.pipe(v.number(), v.integer()),
    Path: v.string(),
    Protocol: v.string(),
  }),
)

export type ConsulExposePath = v.InferOutput<typeof ConsulExposePathSchema>

export const ConsulExposeConfigSchema = v.partial(
  v.object({ Path: v.array(ConsulExposePathSchema) }),
)

export type ConsulExposeConfig = v.InferOutput<typeof ConsulExposeConfigSchema>

export const ConsulMeshGatewaySchema = v.partial(v.object({ Mode: v.string() }))

export type ConsulMeshGateway = v.InferOutput<typeof ConsulMeshGatewaySchema>

export const ConsulUpstreamSchema = v.partial(
  v.object({
    Datacenter: v.string(),
    DestinationName: v.string(),
    DestinationNamespace: v.string(),
    LocalBindAddress: v.string(),
    LocalBindPort: v.pipe(v.number(), v.integer()),
    MeshGateway: ConsulMeshGatewaySchema,
  }),
)

export type ConsulUpstream = v.InferOutput<typeof ConsulUpstreamSchema>

export const ConsulProxySchema = v.partial(
  v.object({
    Config: v.record(v.string(), v.any()),
    ExposeConfig: ConsulExposeConfigSchema,
    LocalServiceAddress: v.string(),
    LocalServicePort: v.pipe(v.number(), v.integer()),
    Upstreams: v.array(ConsulUpstreamSchema),
  }),
)

export type ConsulProxy = v.InferOutput<typeof ConsulProxySchema>

export const ConsulSidecarServiceSchema = v.partial(
  v.object({
    DisableDefaultTCPCheck: v.boolean(),
    Port: v.string(),
    Proxy: ConsulProxySchema,
    Tags: v.array(v.string()),
  }),
)

export type ConsulSidecarService = v.InferOutput<typeof ConsulSidecarServiceSchema>

export const LogConfigSchema = v.partial(
  v.object({
    MaxFileSizeMB: v.pipe(v.number(), v.integer()),
    MaxFiles: v.pipe(v.number(), v.integer()),
  }),
)

export type LogConfig = v.InferOutput<typeof LogConfigSchema>

export const RequestedDeviceSchema = v.partial(
  v.object({
    Affinities: v.array(AffinitySchema),
    Constraints: v.array(ConstraintSchema),
    Count: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
  }),
)

export type RequestedDevice = v.InferOutput<typeof RequestedDeviceSchema>

export const ResourcesSchema = v.partial(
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
)

export type Resources = v.InferOutput<typeof ResourcesSchema>

export const SidecarTaskSchema = v.partial(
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
)

export type SidecarTask = v.InferOutput<typeof SidecarTaskSchema>

export const ConsulConnectSchema = v.partial(
  v.object({
    Gateway: ConsulGatewaySchema,
    Native: v.boolean(),
    SidecarService: ConsulSidecarServiceSchema,
    SidecarTask: SidecarTaskSchema,
  }),
)

export type ConsulConnect = v.InferOutput<typeof ConsulConnectSchema>

export const ServiceSchema = v.partial(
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
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const TaskArtifactSchema = v.partial(
  v.object({
    GetterHeaders: v.record(v.string(), v.string()),
    GetterMode: v.string(),
    GetterOptions: v.record(v.string(), v.string()),
    GetterSource: v.string(),
    RelativeDest: v.string(),
  }),
)

export type TaskArtifact = v.InferOutput<typeof TaskArtifactSchema>

export const TaskCSIPluginConfigSchema = v.partial(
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
)

export type TaskCSIPluginConfig = v.InferOutput<typeof TaskCSIPluginConfigSchema>

export const DispatchPayloadConfigSchema = v.partial(v.object({ File: v.string() }))

export type DispatchPayloadConfig = v.InferOutput<typeof DispatchPayloadConfigSchema>

export const TaskLifecycleSchema = v.partial(v.object({ Hook: v.string(), Sidecar: v.boolean() }))

export type TaskLifecycle = v.InferOutput<typeof TaskLifecycleSchema>

export const ChangeScriptSchema = v.partial(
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
)

export type ChangeScript = v.InferOutput<typeof ChangeScriptSchema>

export const WaitConfigSchema = v.partial(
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
)

export type WaitConfig = v.InferOutput<typeof WaitConfigSchema>

export const TemplateSchema = v.partial(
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
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const VaultSchema = v.partial(
  v.object({
    ChangeMode: v.string(),
    ChangeSignal: v.string(),
    Env: v.boolean(),
    Namespace: v.string(),
    Policies: v.array(v.string()),
  }),
)

export type Vault = v.InferOutput<typeof VaultSchema>

export const VolumeMountSchema = v.partial(
  v.object({
    Destination: v.string(),
    PropagationMode: v.string(),
    ReadOnly: v.boolean(),
    Volume: v.string(),
  }),
)

export type VolumeMount = v.InferOutput<typeof VolumeMountSchema>

export const TaskSchema = v.partial(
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
)

export type Task = v.InferOutput<typeof TaskSchema>

export const UpdateStrategySchema = v.partial(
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
)

export type UpdateStrategy = v.InferOutput<typeof UpdateStrategySchema>

export const CSIMountOptionsSchema = v.partial(
  v.object({ FSType: v.string(), MountFlags: v.array(v.string()) }),
)

export type CSIMountOptions = v.InferOutput<typeof CSIMountOptionsSchema>

export const VolumeRequestSchema = v.partial(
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
)

export type VolumeRequest = v.InferOutput<typeof VolumeRequestSchema>

export const TaskGroupSchema = v.partial(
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
)

export type TaskGroup = v.InferOutput<typeof TaskGroupSchema>

export const JobSchema = v.partial(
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
)

export type Job = v.InferOutput<typeof JobSchema>

export const NodeScoreMetaSchema = v.partial(
  v.object({ NodeID: v.string(), NormScore: v.number(), Scores: v.record(v.string(), v.number()) }),
)

export type NodeScoreMeta = v.InferOutput<typeof NodeScoreMetaSchema>

export const AllocationMetricSchema = v.partial(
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
)

export type AllocationMetric = v.InferOutput<typeof AllocationMetricSchema>

export const RescheduleEventSchema = v.partial(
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
)

export type RescheduleEvent = v.InferOutput<typeof RescheduleEventSchema>

export const RescheduleTrackerSchema = v.partial(
  v.object({ Events: v.array(RescheduleEventSchema) }),
)

export type RescheduleTracker = v.InferOutput<typeof RescheduleTrackerSchema>

export const TaskEventSchema = v.partial(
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
)

export type TaskEvent = v.InferOutput<typeof TaskEventSchema>

export const TaskHandleSchema = v.partial(
  v.object({ DriverState: v.string(), Version: v.pipe(v.number(), v.integer()) }),
)

export type TaskHandle = v.InferOutput<typeof TaskHandleSchema>

export const TaskStateSchema = v.partial(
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
)

export type TaskState = v.InferOutput<typeof TaskStateSchema>

export const AllocationSchema = v.partial(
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
)

export type Allocation = v.InferOutput<typeof AllocationSchema>

export const AllocationListStubSchema = v.partial(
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
)

export type AllocationListStub = v.InferOutput<typeof AllocationListStubSchema>

export const AttributeSchema = v.partial(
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
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AutopilotConfigurationSchema = v.partial(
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
)

export type AutopilotConfiguration = v.InferOutput<typeof AutopilotConfigurationSchema>

export const CSIControllerInfoSchema = v.partial(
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
)

export type CSIControllerInfo = v.InferOutput<typeof CSIControllerInfoSchema>

export const CSITopologySchema = v.partial(v.object({ Segments: v.record(v.string(), v.string()) }))

export type CSITopology = v.InferOutput<typeof CSITopologySchema>

export const CSINodeInfoSchema = v.partial(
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
)

export type CSINodeInfo = v.InferOutput<typeof CSINodeInfoSchema>

export const CSIInfoSchema = v.partial(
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
)

export type CSIInfo = v.InferOutput<typeof CSIInfoSchema>

export const CSIPluginSchema = v.partial(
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
)

export type CSIPlugin = v.InferOutput<typeof CSIPluginSchema>

export const CSIPluginListStubSchema = v.partial(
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
)

export type CSIPluginListStub = v.InferOutput<typeof CSIPluginListStubSchema>

export const CSIPluginTypeSchema = v.string()

export type CSIPluginType = v.InferOutput<typeof CSIPluginTypeSchema>

export const CSISecretsSchema = v.record(v.string(), v.string())

export type CSISecrets = v.InferOutput<typeof CSISecretsSchema>

export const CSISnapshotSchema = v.partial(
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
)

export type CSISnapshot = v.InferOutput<typeof CSISnapshotSchema>

export const CSISnapshotCreateRequestSchema = v.partial(
  v.object({
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
    Snapshots: v.array(CSISnapshotSchema),
  }),
)

export type CSISnapshotCreateRequest = v.InferOutput<typeof CSISnapshotCreateRequestSchema>

export const CSISnapshotCreateResponseSchema = v.partial(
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
)

export type CSISnapshotCreateResponse = v.InferOutput<typeof CSISnapshotCreateResponseSchema>

export const CSISnapshotListResponseSchema = v.partial(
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
)

export type CSISnapshotListResponse = v.InferOutput<typeof CSISnapshotListResponseSchema>

export const CSITopologyRequestSchema = v.partial(
  v.object({ Preferred: v.array(CSITopologySchema), Required: v.array(CSITopologySchema) }),
)

export type CSITopologyRequest = v.InferOutput<typeof CSITopologyRequestSchema>

export const CSIVolumeCapabilitySchema = v.partial(
  v.object({ AccessMode: v.string(), AttachmentMode: v.string() }),
)

export type CSIVolumeCapability = v.InferOutput<typeof CSIVolumeCapabilitySchema>

export const CSIVolumeSchema = v.partial(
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
)

export type CSIVolume = v.InferOutput<typeof CSIVolumeSchema>

export const CSIVolumeAccessModeSchema = v.string()

export type CSIVolumeAccessMode = v.InferOutput<typeof CSIVolumeAccessModeSchema>

export const CSIVolumeAttachmentModeSchema = v.string()

export type CSIVolumeAttachmentMode = v.InferOutput<typeof CSIVolumeAttachmentModeSchema>

export const CSIVolumeCreateRequestSchema = v.partial(
  v.object({
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
    Volumes: v.array(CSIVolumeSchema),
  }),
)

export type CSIVolumeCreateRequest = v.InferOutput<typeof CSIVolumeCreateRequestSchema>

export const CSIVolumeExternalStubSchema = v.partial(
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
)

export type CSIVolumeExternalStub = v.InferOutput<typeof CSIVolumeExternalStubSchema>

export const CSIVolumeListExternalResponseSchema = v.partial(
  v.object({ NextToken: v.string(), Volumes: v.array(CSIVolumeExternalStubSchema) }),
)

export type CSIVolumeListExternalResponse = v.InferOutput<
  typeof CSIVolumeListExternalResponseSchema
>

export const CSIVolumeListStubSchema = v.partial(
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
)

export type CSIVolumeListStub = v.InferOutput<typeof CSIVolumeListStubSchema>

export const CSIVolumeRegisterRequestSchema = v.partial(
  v.object({
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
    Volumes: v.array(CSIVolumeSchema),
  }),
)

export type CSIVolumeRegisterRequest = v.InferOutput<typeof CSIVolumeRegisterRequestSchema>

export const ConsulMeshConfigEntrySchema = v.any()

export type ConsulMeshConfigEntry = v.InferOutput<typeof ConsulMeshConfigEntrySchema>

export const ContextSchema = v.string()

export type Context = v.InferOutput<typeof ContextSchema>

export const DeploymentStateSchema = v.partial(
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
)

export type DeploymentState = v.InferOutput<typeof DeploymentStateSchema>

export const DeploymentSchema = v.partial(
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
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const DeploymentAllocHealthRequestSchema = v.partial(
  v.object({
    DeploymentID: v.string(),
    HealthyAllocationIDs: v.array(v.string()),
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
    UnhealthyAllocationIDs: v.array(v.string()),
  }),
)

export type DeploymentAllocHealthRequest = v.InferOutput<typeof DeploymentAllocHealthRequestSchema>

export const DeploymentPauseRequestSchema = v.partial(
  v.object({
    DeploymentID: v.string(),
    Namespace: v.string(),
    Pause: v.boolean(),
    Region: v.string(),
    SecretID: v.string(),
  }),
)

export type DeploymentPauseRequest = v.InferOutput<typeof DeploymentPauseRequestSchema>

export const DeploymentPromoteRequestSchema = v.partial(
  v.object({
    All: v.boolean(),
    DeploymentID: v.string(),
    Groups: v.array(v.string()),
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
  }),
)

export type DeploymentPromoteRequest = v.InferOutput<typeof DeploymentPromoteRequestSchema>

export const DeploymentUnblockRequestSchema = v.partial(
  v.object({
    DeploymentID: v.string(),
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
  }),
)

export type DeploymentUnblockRequest = v.InferOutput<typeof DeploymentUnblockRequestSchema>

export const DeploymentUpdateResponseSchema = v.partial(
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
)

export type DeploymentUpdateResponse = v.InferOutput<typeof DeploymentUpdateResponseSchema>

export const DesiredUpdatesSchema = v.partial(
  v.object({
    Canary: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    DestructiveUpdate: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    Ignore: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    InPlaceUpdate: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Migrate: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Place: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Preemptions: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Stop: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type DesiredUpdates = v.InferOutput<typeof DesiredUpdatesSchema>

export const DrainMetadataSchema = v.partial(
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
)

export type DrainMetadata = v.InferOutput<typeof DrainMetadataSchema>

export const DrainSpecSchema = v.partial(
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
)

export type DrainSpec = v.InferOutput<typeof DrainSpecSchema>

export const DrainStatusSchema = v.string()

export type DrainStatus = v.InferOutput<typeof DrainStatusSchema>

export const DrainStrategySchema = v.partial(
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
)

export type DrainStrategy = v.InferOutput<typeof DrainStrategySchema>

export const DriverInfoSchema = v.partial(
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
)

export type DriverInfo = v.InferOutput<typeof DriverInfoSchema>

export const DurationSchema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const EvalOptionsSchema = v.partial(v.object({ ForceReschedule: v.boolean() }))

export type EvalOptions = v.InferOutput<typeof EvalOptionsSchema>

export const EvaluationStubSchema = v.partial(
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
)

export type EvaluationStub = v.InferOutput<typeof EvaluationStubSchema>

export const EvaluationSchema = v.partial(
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
    SnapshotIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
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
)

export type Evaluation = v.InferOutput<typeof EvaluationSchema>

export const FieldDiffSchema = v.partial(
  v.object({
    Annotations: v.array(v.string()),
    Name: v.string(),
    New: v.string(),
    Old: v.string(),
    Type: v.string(),
  }),
)

export type FieldDiff = v.InferOutput<typeof FieldDiffSchema>

export const FuzzyMatchSchema = v.partial(v.object({ ID: v.string(), Scope: v.array(v.string()) }))

export type FuzzyMatch = v.InferOutput<typeof FuzzyMatchSchema>

export const FuzzySearchRequestSchema = v.partial(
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
)

export type FuzzySearchRequest = v.InferOutput<typeof FuzzySearchRequestSchema>

export const FuzzySearchResponseSchema = v.partial(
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
)

export type FuzzySearchResponse = v.InferOutput<typeof FuzzySearchResponseSchema>

export const GaugeValueSchema = v.partial(
  v.object({
    Labels: v.record(v.string(), v.string()),
    Name: v.string(),
    Value: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type GaugeValue = v.InferOutput<typeof GaugeValueSchema>

export const HostNetworkInfoSchema = v.partial(
  v.object({
    CIDR: v.string(),
    Interface: v.string(),
    Name: v.string(),
    ReservedPorts: v.string(),
  }),
)

export type HostNetworkInfo = v.InferOutput<typeof HostNetworkInfoSchema>

export const HostVolumeInfoSchema = v.partial(v.object({ Path: v.string(), ReadOnly: v.boolean() }))

export type HostVolumeInfo = v.InferOutput<typeof HostVolumeInfoSchema>

export const JobChildrenSummarySchema = v.partial(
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
)

export type JobChildrenSummary = v.InferOutput<typeof JobChildrenSummarySchema>

export const JobDeregisterResponseSchema = v.partial(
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
)

export type JobDeregisterResponse = v.InferOutput<typeof JobDeregisterResponseSchema>

type ObjectDiffType = {
  Fields?: v.InferOutput<typeof FieldDiffSchema>[] | undefined
  Name?: string | undefined
  Objects?: ObjectDiffType[] | undefined
  Type?: string | undefined
}

export const ObjectDiffSchema: v.GenericSchema<ObjectDiffType> = v.partial(
  v.object({
    Fields: v.array(FieldDiffSchema),
    Name: v.string(),
    Objects: v.array(v.lazy(() => ObjectDiffSchema)),
    Type: v.string(),
  }),
)

export type ObjectDiff = v.InferOutput<typeof ObjectDiffSchema>

export const TaskDiffSchema = v.partial(
  v.object({
    Annotations: v.array(v.string()),
    Fields: v.array(FieldDiffSchema),
    Name: v.string(),
    Objects: v.array(ObjectDiffSchema),
    Type: v.string(),
  }),
)

export type TaskDiff = v.InferOutput<typeof TaskDiffSchema>

export const TaskGroupDiffSchema = v.partial(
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
)

export type TaskGroupDiff = v.InferOutput<typeof TaskGroupDiffSchema>

export const JobDiffSchema = v.partial(
  v.object({
    Fields: v.array(FieldDiffSchema),
    ID: v.string(),
    Objects: v.array(ObjectDiffSchema),
    TaskGroups: v.array(TaskGroupDiffSchema),
    Type: v.string(),
  }),
)

export type JobDiff = v.InferOutput<typeof JobDiffSchema>

export const JobDispatchRequestSchema = v.partial(
  v.object({ JobID: v.string(), Meta: v.record(v.string(), v.string()), Payload: v.string() }),
)

export type JobDispatchRequest = v.InferOutput<typeof JobDispatchRequestSchema>

export const JobDispatchResponseSchema = v.partial(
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
)

export type JobDispatchResponse = v.InferOutput<typeof JobDispatchResponseSchema>

export const JobEvaluateRequestSchema = v.partial(
  v.object({
    EvalOptions: EvalOptionsSchema,
    JobID: v.string(),
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
  }),
)

export type JobEvaluateRequest = v.InferOutput<typeof JobEvaluateRequestSchema>

export const TaskGroupSummarySchema = v.partial(
  v.object({
    Complete: v.pipe(v.number(), v.integer()),
    Failed: v.pipe(v.number(), v.integer()),
    Lost: v.pipe(v.number(), v.integer()),
    Queued: v.pipe(v.number(), v.integer()),
    Running: v.pipe(v.number(), v.integer()),
    Starting: v.pipe(v.number(), v.integer()),
    Unknown: v.pipe(v.number(), v.integer()),
  }),
)

export type TaskGroupSummary = v.InferOutput<typeof TaskGroupSummarySchema>

export const JobSummarySchema = v.partial(
  v.object({
    Children: JobChildrenSummarySchema,
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    JobID: v.string(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Namespace: v.string(),
    Summary: v.record(v.string(), TaskGroupSummarySchema),
  }),
)

export type JobSummary = v.InferOutput<typeof JobSummarySchema>

export const JobListStubSchema = v.partial(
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
)

export type JobListStub = v.InferOutput<typeof JobListStubSchema>

export const JobPlanRequestSchema = v.partial(
  v.object({
    Diff: v.boolean(),
    Job: JobSchema,
    Namespace: v.string(),
    PolicyOverride: v.boolean(),
    Region: v.string(),
    SecretID: v.string(),
  }),
)

export type JobPlanRequest = v.InferOutput<typeof JobPlanRequestSchema>

export const PlanAnnotationsSchema = v.partial(
  v.object({
    DesiredTGUpdates: v.record(v.string(), DesiredUpdatesSchema),
    PreemptedAllocs: v.array(AllocationListStubSchema),
  }),
)

export type PlanAnnotations = v.InferOutput<typeof PlanAnnotationsSchema>

export const JobPlanResponseSchema = v.partial(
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
)

export type JobPlanResponse = v.InferOutput<typeof JobPlanResponseSchema>

export const JobRegisterRequestSchema = v.partial(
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
)

export type JobRegisterRequest = v.InferOutput<typeof JobRegisterRequestSchema>

export const JobRegisterResponseSchema = v.partial(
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
)

export type JobRegisterResponse = v.InferOutput<typeof JobRegisterResponseSchema>

export const JobRevertRequestSchema = v.partial(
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
)

export type JobRevertRequest = v.InferOutput<typeof JobRevertRequestSchema>

export const ScalingEventSchema = v.partial(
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
)

export type ScalingEvent = v.InferOutput<typeof ScalingEventSchema>

export const TaskGroupScaleStatusSchema = v.partial(
  v.object({
    Desired: v.pipe(v.number(), v.integer()),
    Events: v.array(ScalingEventSchema),
    Healthy: v.pipe(v.number(), v.integer()),
    Placed: v.pipe(v.number(), v.integer()),
    Running: v.pipe(v.number(), v.integer()),
    Unhealthy: v.pipe(v.number(), v.integer()),
  }),
)

export type TaskGroupScaleStatus = v.InferOutput<typeof TaskGroupScaleStatusSchema>

export const JobScaleStatusResponseSchema = v.partial(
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
)

export type JobScaleStatusResponse = v.InferOutput<typeof JobScaleStatusResponseSchema>

export const JobStabilityRequestSchema = v.partial(
  v.object({
    JobID: v.string(),
    JobVersion: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Namespace: v.string(),
    Region: v.string(),
    SecretID: v.string(),
    Stable: v.boolean(),
  }),
)

export type JobStabilityRequest = v.InferOutput<typeof JobStabilityRequestSchema>

export const JobStabilityResponseSchema = v.partial(
  v.object({
    Index: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type JobStabilityResponse = v.InferOutput<typeof JobStabilityResponseSchema>

export const JobValidateRequestSchema = v.partial(
  v.object({ Job: JobSchema, Namespace: v.string(), Region: v.string(), SecretID: v.string() }),
)

export type JobValidateRequest = v.InferOutput<typeof JobValidateRequestSchema>

export const JobValidateResponseSchema = v.partial(
  v.object({
    DriverConfigValidated: v.boolean(),
    Error: v.string(),
    ValidationErrors: v.array(v.string()),
    Warnings: v.string(),
  }),
)

export type JobValidateResponse = v.InferOutput<typeof JobValidateResponseSchema>

export const JobVersionsResponseSchema = v.partial(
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
)

export type JobVersionsResponse = v.InferOutput<typeof JobVersionsResponseSchema>

export const JobsParseRequestSchema = v.partial(
  v.object({ Canonicalize: v.boolean(), JobHCL: v.string(), hclv1: v.boolean() }),
)

export type JobsParseRequest = v.InferOutput<typeof JobsParseRequestSchema>

export const SampledValueSchema = v.partial(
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
)

export type SampledValue = v.InferOutput<typeof SampledValueSchema>

export const PointValueSchema = v.partial(
  v.object({
    Name: v.string(),
    Points: v.array(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
  }),
)

export type PointValue = v.InferOutput<typeof PointValueSchema>

export const MetricsSummarySchema = v.partial(
  v.object({
    Counters: v.array(SampledValueSchema),
    Gauges: v.array(GaugeValueSchema),
    Points: v.array(PointValueSchema),
    Samples: v.array(SampledValueSchema),
    Timestamp: v.string(),
  }),
)

export type MetricsSummary = v.InferOutput<typeof MetricsSummarySchema>

export const NamespaceCapabilitiesSchema = v.partial(
  v.object({ DisabledTaskDrivers: v.array(v.string()), EnabledTaskDrivers: v.array(v.string()) }),
)

export type NamespaceCapabilities = v.InferOutput<typeof NamespaceCapabilitiesSchema>

export const NamespaceSchema = v.partial(
  v.object({
    Capabilities: NamespaceCapabilitiesSchema,
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Description: v.string(),
    Meta: v.record(v.string(), v.string()),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
    Quota: v.string(),
  }),
)

export type Namespace = v.InferOutput<typeof NamespaceSchema>

export const NodeEventSchema = v.partial(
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
)

export type NodeEvent = v.InferOutput<typeof NodeEventSchema>

export const NodeCpuResourcesSchema = v.partial(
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
    ReservableCpuCores: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))),
    TotalCpuCores: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
  }),
)

export type NodeCpuResources = v.InferOutput<typeof NodeCpuResourcesSchema>

export const NodeDeviceLocalitySchema = v.partial(v.object({ PciBusID: v.string() }))

export type NodeDeviceLocality = v.InferOutput<typeof NodeDeviceLocalitySchema>

export const NodeDeviceSchema = v.partial(
  v.object({
    HealthDescription: v.string(),
    Healthy: v.boolean(),
    ID: v.string(),
    Locality: NodeDeviceLocalitySchema,
  }),
)

export type NodeDevice = v.InferOutput<typeof NodeDeviceSchema>

export const NodeDeviceResourceSchema = v.partial(
  v.object({
    Attributes: v.record(v.string(), AttributeSchema),
    Instances: v.array(NodeDeviceSchema),
    Name: v.string(),
    Type: v.string(),
    Vendor: v.string(),
  }),
)

export type NodeDeviceResource = v.InferOutput<typeof NodeDeviceResourceSchema>

export const NodeDiskResourcesSchema = v.partial(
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
)

export type NodeDiskResources = v.InferOutput<typeof NodeDiskResourcesSchema>

export const NodeMemoryResourcesSchema = v.partial(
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
)

export type NodeMemoryResources = v.InferOutput<typeof NodeMemoryResourcesSchema>

export const NodeResourcesSchema = v.partial(
  v.object({
    Cpu: NodeCpuResourcesSchema,
    Devices: v.array(NodeDeviceResourceSchema),
    Disk: NodeDiskResourcesSchema,
    MaxDynamicPort: v.pipe(v.number(), v.integer()),
    Memory: NodeMemoryResourcesSchema,
    MinDynamicPort: v.pipe(v.number(), v.integer()),
    Networks: v.array(NetworkResourceSchema),
  }),
)

export type NodeResources = v.InferOutput<typeof NodeResourcesSchema>

export const NodeReservedCpuResourcesSchema = v.partial(
  v.object({
    CpuShares: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type NodeReservedCpuResources = v.InferOutput<typeof NodeReservedCpuResourcesSchema>

export const NodeReservedDiskResourcesSchema = v.partial(
  v.object({
    DiskMB: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type NodeReservedDiskResources = v.InferOutput<typeof NodeReservedDiskResourcesSchema>

export const NodeReservedMemoryResourcesSchema = v.partial(
  v.object({
    MemoryMB: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  }),
)

export type NodeReservedMemoryResources = v.InferOutput<typeof NodeReservedMemoryResourcesSchema>

export const NodeReservedNetworkResourcesSchema = v.partial(
  v.object({ ReservedHostPorts: v.string() }),
)

export type NodeReservedNetworkResources = v.InferOutput<typeof NodeReservedNetworkResourcesSchema>

export const NodeReservedResourcesSchema = v.partial(
  v.object({
    Cpu: NodeReservedCpuResourcesSchema,
    Disk: NodeReservedDiskResourcesSchema,
    Memory: NodeReservedMemoryResourcesSchema,
    Networks: NodeReservedNetworkResourcesSchema,
  }),
)

export type NodeReservedResources = v.InferOutput<typeof NodeReservedResourcesSchema>

export const NodeSchema = v.partial(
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
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeDrainUpdateResponseSchema = v.partial(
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
)

export type NodeDrainUpdateResponse = v.InferOutput<typeof NodeDrainUpdateResponseSchema>

export const NodeEligibilityUpdateResponseSchema = v.partial(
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
)

export type NodeEligibilityUpdateResponse = v.InferOutput<
  typeof NodeEligibilityUpdateResponseSchema
>

export const NodeListStubSchema = v.partial(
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
)

export type NodeListStub = v.InferOutput<typeof NodeListStubSchema>

export const NodePurgeResponseSchema = v.partial(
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
)

export type NodePurgeResponse = v.InferOutput<typeof NodePurgeResponseSchema>

export const NodeUpdateDrainRequestSchema = v.partial(
  v.object({
    DrainSpec: DrainSpecSchema,
    MarkEligible: v.boolean(),
    Meta: v.record(v.string(), v.string()),
    NodeID: v.string(),
  }),
)

export type NodeUpdateDrainRequest = v.InferOutput<typeof NodeUpdateDrainRequestSchema>

export const NodeUpdateEligibilityRequestSchema = v.partial(
  v.object({ Eligibility: v.string(), NodeID: v.string() }),
)

export type NodeUpdateEligibilityRequest = v.InferOutput<typeof NodeUpdateEligibilityRequestSchema>

export const OneTimeTokenSchema = v.partial(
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
)

export type OneTimeToken = v.InferOutput<typeof OneTimeTokenSchema>

export const OneTimeTokenExchangeRequestSchema = v.partial(
  v.object({ OneTimeSecretID: v.string() }),
)

export type OneTimeTokenExchangeRequest = v.InferOutput<typeof OneTimeTokenExchangeRequestSchema>

export const ServerHealthSchema = v.partial(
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
)

export type ServerHealth = v.InferOutput<typeof ServerHealthSchema>

export const OperatorHealthReplySchema = v.partial(
  v.object({
    FailureTolerance: v.pipe(v.number(), v.integer()),
    Healthy: v.boolean(),
    Servers: v.array(ServerHealthSchema),
  }),
)

export type OperatorHealthReply = v.InferOutput<typeof OperatorHealthReplySchema>

export const PeriodicForceResponseSchema = v.partial(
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
)

export type PeriodicForceResponse = v.InferOutput<typeof PeriodicForceResponseSchema>

export const PreemptionConfigSchema = v.partial(
  v.object({
    BatchSchedulerEnabled: v.boolean(),
    ServiceSchedulerEnabled: v.boolean(),
    SysBatchSchedulerEnabled: v.boolean(),
    SystemSchedulerEnabled: v.boolean(),
  }),
)

export type PreemptionConfig = v.InferOutput<typeof PreemptionConfigSchema>

export const QuotaLimitSchema = v.partial(
  v.object({
    Hash: v.string(),
    Region: v.string(),
    RegionLimit: ResourcesSchema,
    VariablesLimit: v.pipe(v.number(), v.integer()),
  }),
)

export type QuotaLimit = v.InferOutput<typeof QuotaLimitSchema>

export const QuotaSpecSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Description: v.string(),
    Limits: v.array(QuotaLimitSchema),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Name: v.string(),
  }),
)

export type QuotaSpec = v.InferOutput<typeof QuotaSpecSchema>

export const QuotasSchema = v.any()

export type Quotas = v.InferOutput<typeof QuotasSchema>

export const RaftServerSchema = v.partial(
  v.object({
    Address: v.string(),
    ID: v.string(),
    Leader: v.boolean(),
    Node: v.string(),
    RaftProtocol: v.string(),
    Voter: v.boolean(),
  }),
)

export type RaftServer = v.InferOutput<typeof RaftServerSchema>

export const RaftConfigurationSchema = v.partial(
  v.object({
    Index: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Servers: v.array(RaftServerSchema),
  }),
)

export type RaftConfiguration = v.InferOutput<typeof RaftConfigurationSchema>

export const ScalingPolicyListStubSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Enabled: v.boolean(),
    ID: v.string(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    Target: v.record(v.string(), v.string()),
    Type: v.string(),
  }),
)

export type ScalingPolicyListStub = v.InferOutput<typeof ScalingPolicyListStubSchema>

export const ScalingRequestSchema = v.partial(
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
)

export type ScalingRequest = v.InferOutput<typeof ScalingRequestSchema>

export const SchedulerAlgorithmSchema = v.string()

export type SchedulerAlgorithm = v.InferOutput<typeof SchedulerAlgorithmSchema>

export const SchedulerConfigurationSchema = v.partial(
  v.object({
    CreateIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    MemoryOversubscriptionEnabled: v.boolean(),
    ModifyIndex: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
    PauseEvalBroker: v.boolean(),
    PreemptionConfig: PreemptionConfigSchema,
    RejectJobRegistration: v.boolean(),
    SchedulerAlgorithm: v.string(),
  }),
)

export type SchedulerConfiguration = v.InferOutput<typeof SchedulerConfigurationSchema>

export const SchedulerConfigurationResponseSchema = v.partial(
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
)

export type SchedulerConfigurationResponse = v.InferOutput<
  typeof SchedulerConfigurationResponseSchema
>

export const SchedulerSetConfigurationResponseSchema = v.partial(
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
)

export type SchedulerSetConfigurationResponse = v.InferOutput<
  typeof SchedulerSetConfigurationResponseSchema
>

export const SearchRequestSchema = v.partial(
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
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const SearchResponseSchema = v.partial(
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
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const ServiceRegistrationSchema = v.partial(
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
)

export type ServiceRegistration = v.InferOutput<typeof ServiceRegistrationSchema>

export const TimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const VariableItemsSchema = v.record(v.string(), v.string())

export type VariableItems = v.InferOutput<typeof VariableItemsSchema>

export const VariableSchema = v.partial(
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
)

export type Variable = v.InferOutput<typeof VariableSchema>

export const VariableMetadataSchema = v.partial(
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
)

export type VariableMetadata = v.InferOutput<typeof VariableMetadataSchema>

export const Float32Schema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type Float32 = v.InferOutput<typeof Float32Schema>

export const Float64Schema = v.number()

export type Float64 = v.InferOutput<typeof Float64Schema>

export const IntSchema = v.pipe(v.number(), v.integer())

export type Int = v.InferOutput<typeof IntSchema>

export const Int8Schema = v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(127))

export type Int8 = v.InferOutput<typeof Int8Schema>

export const Int32Schema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)

export type Int32 = v.InferOutput<typeof Int32Schema>

export const Int64Schema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)

export type Int64 = v.InferOutput<typeof Int64Schema>

export const UintSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type Uint = v.InferOutput<typeof UintSchema>

export const Uint8Schema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))

export type Uint8 = v.InferOutput<typeof Uint8Schema>

export const Uint16Schema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))

export type Uint16 = v.InferOutput<typeof Uint16Schema>

export const Uint64Schema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(18446744073709552000),
)

export type Uint64 = v.InferOutput<typeof Uint64Schema>

export const ACLPolicyNameParamParamsSchema = v.string()
export const ACLTokenAccessorParamParamsSchema = v.string()
export const AllParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const AllocIDParamParamsSchema = v.string()
export const AllocNoShutdownDelayParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const AllocationResourcesParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const AllocationsTasksStatesParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const DeploymentIDParamParamsSchema = v.string()
export const EvalIDParamParamsSchema = v.string()
export const IdempotencyTokenParamParamsSchema = v.string()
export const IndexHeaderParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const JobAllocationsParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const JobDiffsParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const JobGlobalParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const JobNameParamParamsSchema = v.string()
export const JobPurgeParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const MetricsFormatParamParamsSchema = v.string()
export const NamespaceNameParamParamsSchema = v.string()
export const NamespaceParamParamsSchema = v.string()
export const NextTokenParamParamsSchema = v.string()
export const NodeIdParamParamsSchema = v.string()
export const NodeResourcesParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const NomadTokenHeaderParamsSchema = v.string()
export const PerPageParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const PluginIDParamParamsSchema = v.string()
export const PrefixParamParamsSchema = v.string()
export const QuotaSpecNameParamParamsSchema = v.string()
export const RegionParamParamsSchema = v.string()
export const ScalingPolicyIDParamParamsSchema = v.string()
export const SnapshotIDParamParamsSchema = v.string()
export const StaleParamParamsSchema = v.string()
export const VariableCASParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const VariablePathParamsSchema = v.string()
export const VolumeActionParamParamsSchema = v.string()
export const VolumeForceParamParamsSchema = v.string()
export const VolumeIDParamParamsSchema = v.string()
export const VolumeNodeIDParamParamsSchema = v.string()
export const VolumeNodeParamParamsSchema = v.string()
export const VolumePluginIDParamParamsSchema = v.string()
export const VolumeTypeParamParamsSchema = v.string()
export const WaitParamParamsSchema = v.string()

export const XNomadTokenSecurityScheme = { in: 'header', name: 'X-Nomad-Token', type: 'apiKey' }

export const ACLPolicyRequestBody = {
  content: { 'application/json': { schema: ACLPolicySchema } },
  required: true,
}
export const ACLTokenRequestBody = {
  content: { 'application/json': { schema: ACLTokenSchema } },
  required: true,
}
export const AutopilotConfigurationRequestBody = {
  content: { 'application/json': { schema: AutopilotConfigurationSchema } },
  required: true,
}
export const CSISnapshotCreateRequestRequestBody = {
  content: { 'application/json': { schema: CSISnapshotCreateRequestSchema } },
  required: true,
}
export const CSIVolumeCreateRequestRequestBody = {
  content: { 'application/json': { schema: CSIVolumeCreateRequestSchema } },
  required: true,
}
export const CSIVolumeRegisterRequestRequestBody = {
  content: { 'application/json': { schema: CSIVolumeRegisterRequestSchema } },
  required: true,
}
export const DeploymentAllocHealthRequestRequestBody = {
  content: { 'application/json': { schema: DeploymentAllocHealthRequestSchema } },
  required: true,
}
export const DeploymentPauseRequestRequestBody = {
  content: { 'application/json': { schema: DeploymentPauseRequestSchema } },
  required: true,
}
export const DeploymentPromoteRequestRequestBody = {
  content: { 'application/json': { schema: DeploymentPromoteRequestSchema } },
  required: true,
}
export const DeploymentUnblockRequestRequestBody = {
  content: { 'application/json': { schema: DeploymentUnblockRequestSchema } },
  required: true,
}
export const FuzzySearchRequestRequestBody = {
  content: { 'application/json': { schema: FuzzySearchRequestSchema } },
  required: true,
}
export const JobDispatchRequestRequestBody = {
  content: { 'application/json': { schema: JobDispatchRequestSchema } },
  required: true,
}
export const JobEvaluateRequestRequestBody = {
  content: { 'application/json': { schema: JobEvaluateRequestSchema } },
  required: true,
}
export const JobPlanRequestRequestBody = {
  content: { 'application/json': { schema: JobPlanRequestSchema } },
  required: true,
}
export const JobRegisterRequestRequestBody = {
  content: { 'application/json': { schema: JobRegisterRequestSchema } },
  required: true,
}
export const JobRevertRequestRequestBody = {
  content: { 'application/json': { schema: JobRevertRequestSchema } },
  required: true,
}
export const JobStabilityRequestRequestBody = {
  content: { 'application/json': { schema: JobStabilityRequestSchema } },
  required: true,
}
export const JobValidateRequestRequestBody = {
  content: { 'application/json': { schema: JobValidateRequestSchema } },
  required: true,
}
export const JobsParseRequestRequestBody = {
  content: { 'application/json': { schema: JobsParseRequestSchema } },
  required: true,
}
export const NamespaceRequestBody = {
  content: { 'application/json': { schema: NamespaceSchema } },
  required: true,
}
export const NodeUpdateDrainRequestRequestBody = {
  content: { 'application/json': { schema: NodeUpdateDrainRequestSchema } },
  required: true,
}
export const NodeUpdateEligibilityRequestRequestBody = {
  content: { 'application/json': { schema: NodeUpdateEligibilityRequestSchema } },
  required: true,
}
export const OneTimeTokenExchangeRequestRequestBody = {
  content: { 'application/json': { schema: OneTimeTokenExchangeRequestSchema } },
  required: true,
}
export const QuotaSpecRequestBody = {
  content: { 'application/json': { schema: QuotaSpecSchema } },
  required: true,
}
export const ScalingRequestRequestBody = {
  content: { 'application/json': { schema: ScalingRequestSchema } },
  required: true,
}
export const SchedulerConfigurationRequestBody = {
  content: { 'application/json': { schema: SchedulerConfigurationSchema } },
  required: true,
}
export const SearchRequestRequestBody = {
  content: { 'application/json': { schema: SearchRequestSchema } },
  required: true,
}
export const VariableRequestBody = {
  content: { 'application/json': { schema: VariableSchema } },
  required: true,
}

export const BadRequestResponseResponse = { description: 'Bad request' }
export const CreateNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const CreateQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const DeleteACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const DeleteACLTokenResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const DeleteJobResponseResponse = {
  content: { 'application/json': { schema: JobDeregisterResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const DeleteNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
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
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const DeleteVariableResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const DeleteVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const DetachOrDeleteVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const ForbiddenResponseResponse = { description: 'Forbidden' }
export const GetACLPoliciesResponseResponse = {
  content: { 'application/json': { schema: v.array(ACLPolicyListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetACLPolicyResponseResponse = {
  content: { 'application/json': { schema: ACLPolicySchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetACLTokenResponseResponse = {
  content: { 'application/json': { schema: ACLTokenSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetACLTokenSelfResponseResponse = {
  content: { 'application/json': { schema: ACLTokenSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetACLTokensResponseResponse = {
  content: { 'application/json': { schema: v.array(ACLTokenListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetAllocationResponseResponse = {
  content: { 'application/json': { schema: AllocationSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetAllocationServicesResponseResponse = {
  content: { 'application/json': { schema: v.array(ServiceRegistrationSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetAllocationsResponseResponse = {
  content: { 'application/json': { schema: v.array(AllocationListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetDeploymentAllocationsResponseResponse = {
  content: { 'application/json': { schema: v.array(AllocationListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetDeploymentResponseResponse = {
  content: { 'application/json': { schema: DeploymentSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetDeploymentsResponseResponse = {
  content: { 'application/json': { schema: v.array(DeploymentSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetEvaluationAllocationsResponseResponse = {
  content: { 'application/json': { schema: v.array(AllocationListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetEvaluationResponseResponse = {
  content: { 'application/json': { schema: EvaluationSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetEvaluationsResponseResponse = {
  content: { 'application/json': { schema: v.array(EvaluationSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetExternalVolumesResponseResponse = {
  content: { 'application/json': { schema: CSIVolumeListExternalResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetFuzzySearchResponseResponse = {
  content: { 'application/json': { schema: FuzzySearchResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetJobAllocationsResponseResponse = {
  content: { 'application/json': { schema: v.array(AllocationListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetJobDeploymentResponseResponse = {
  content: { 'application/json': { schema: DeploymentSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetJobDeploymentsResponseResponse = {
  content: { 'application/json': { schema: v.array(DeploymentSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetJobEvaluationsResponseResponse = {
  content: { 'application/json': { schema: v.array(EvaluationSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetJobResponseResponse = {
  content: { 'application/json': { schema: JobSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetJobScaleStatusResponseResponse = {
  content: { 'application/json': { schema: JobScaleStatusResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetJobSummaryResponseResponse = {
  content: { 'application/json': { schema: JobSummarySchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetJobVersionsResponseResponse = {
  content: { 'application/json': { schema: JobVersionsResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetJobsResponseResponse = {
  content: { 'application/json': { schema: v.array(JobListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetMetricsSummaryResponseResponse = {
  content: { 'application/json': { schema: MetricsSummarySchema } },
  description: '',
}
export const GetNamespaceResponseResponse = {
  content: { 'application/json': { schema: NamespaceSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetNamespacesResponseResponse = {
  content: { 'application/json': { schema: v.array(NamespaceSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetNodeAllocationsResponseResponse = {
  content: { 'application/json': { schema: v.array(AllocationListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetNodeResponseResponse = {
  content: { 'application/json': { schema: NodeSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetNodesResponseResponse = {
  content: { 'application/json': { schema: v.array(NodeListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetOperatorAutopilotConfigurationResponseResponse = {
  content: { 'application/json': { schema: AutopilotConfigurationSchema } },
  description: '',
}
export const GetOperatorAutopilotHealthResponseResponse = {
  content: { 'application/json': { schema: OperatorHealthReplySchema } },
  description: '',
}
export const GetOperatorRaftConfigurationResponseResponse = {
  content: { 'application/json': { schema: RaftConfigurationSchema } },
  description: '',
}
export const GetOperatorSchedulerConfigurationResponseResponse = {
  content: { 'application/json': { schema: SchedulerConfigurationResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetPluginCSIResponseResponse = {
  content: { 'application/json': { schema: v.array(CSIPluginSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetPluginsResponseResponse = {
  content: { 'application/json': { schema: v.array(CSIPluginListStubSchema) } },
  description: '',
}
export const GetQuotaSpecResponseResponse = {
  content: { 'application/json': { schema: QuotaSpecSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetQuotasResponseResponse = {
  content: { 'application/json': { schema: v.array(v.any()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetRegionsResponseResponse = {
  content: { 'application/json': { schema: v.array(v.string()) } },
  description: '',
}
export const GetScalingPoliciesResponseResponse = {
  content: { 'application/json': { schema: v.array(ScalingPolicyListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetScalingPolicyResponseResponse = {
  content: { 'application/json': { schema: ScalingPolicySchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetSearchResponseResponse = {
  content: { 'application/json': { schema: SearchResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetSnapshotsResponseResponse = {
  content: { 'application/json': { schema: CSISnapshotListResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetStatusLeaderResponseResponse = {
  content: { 'application/json': { schema: v.string() } },
  description: '',
}
export const GetStatusPeersResponseResponse = {
  content: { 'application/json': { schema: v.array(v.string()) } },
  description: '',
}
export const GetVariableResponseResponse = {
  content: { 'application/json': { schema: VariableSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetVariablesListResponseResponse = {
  content: { 'application/json': { schema: v.array(VariableMetadataSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetVolumeResponseResponse = {
  content: { 'application/json': { schema: CSIVolumeSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const GetVolumesResponseResponse = {
  content: { 'application/json': { schema: v.array(CSIVolumeListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const InternalServerErrorResponseResponse = { description: 'Internal server error' }
export const MethodNotAllowedResponseResponse = { description: 'Method not allowed' }
export const NodeDrainUpdateResponseResponse = {
  content: { 'application/json': { schema: NodeDrainUpdateResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const NodeEligibilityUpdateResponseResponse = {
  content: { 'application/json': { schema: NodeEligibilityUpdateResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const NodePurgeResponseResponse = {
  content: { 'application/json': { schema: NodePurgeResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostACLBootstrapResponseResponse = {
  content: { 'application/json': { schema: ACLTokenSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostACLTokenOnetimeExchangeResponseResponse = {
  content: { 'application/json': { schema: ACLTokenSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostACLTokenOnetimeResponseResponse = {
  content: { 'application/json': { schema: OneTimeTokenSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostACLTokenResponseResponse = {
  content: { 'application/json': { schema: ACLTokenSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostAllocationStopResponseResponse = {
  content: { 'application/json': { schema: AllocStopResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostDeploymentAllocationHealthResponseResponse = {
  content: { 'application/json': { schema: DeploymentUpdateResponseSchema } },
  description: '',
}
export const PostDeploymentFailResponseResponse = {
  content: { 'application/json': { schema: DeploymentUpdateResponseSchema } },
  description: '',
}
export const PostDeploymentPauseResponseResponse = {
  content: { 'application/json': { schema: DeploymentUpdateResponseSchema } },
  description: '',
}
export const PostDeploymentPromoteResponseResponse = {
  content: { 'application/json': { schema: DeploymentUpdateResponseSchema } },
  description: '',
}
export const PostDeploymentUnblockResponseResponse = {
  content: { 'application/json': { schema: DeploymentUpdateResponseSchema } },
  description: '',
}
export const PostJobDispatchResponseResponse = {
  content: { 'application/json': { schema: JobDispatchResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostJobEvaluateResponseResponse = {
  content: { 'application/json': { schema: JobRegisterResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostJobParseResponseResponse = {
  content: { 'application/json': { schema: JobSchema } },
  description: '',
}
export const PostJobPeriodicForceResponseResponse = {
  content: { 'application/json': { schema: PeriodicForceResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostJobPlanResponseResponse = {
  content: { 'application/json': { schema: JobPlanResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostJobResponseResponse = {
  content: { 'application/json': { schema: JobRegisterResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostJobRevertResponseResponse = {
  content: { 'application/json': { schema: JobRegisterResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostJobScalingResponseResponse = {
  content: { 'application/json': { schema: JobRegisterResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostJobStabilityResponseResponse = {
  content: { 'application/json': { schema: JobStabilityResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostJobValidateResponseResponse = {
  content: { 'application/json': { schema: JobValidateResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostOperatorSchedulerConfigurationResponseResponse = {
  content: { 'application/json': { schema: SchedulerSetConfigurationResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostSnapshotResponseResponse = {
  content: { 'application/json': { schema: CSISnapshotCreateResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostVariableResponseResponse = {
  content: { 'application/json': { schema: VariableSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PostVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const PutOperatorAutopilotConfigurationResponseResponse = {
  content: { 'application/json': { schema: v.boolean() } },
  description: '',
}
export const PutSystemGCResponseResponse = { description: '' }
export const PutSystemReconcileSummariesResponseResponse = { description: '' }
export const PutVariableResponseResponse = {
  content: { 'application/json': { schema: VariableSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const RegisterJobResponseResponse = {
  content: { 'application/json': { schema: JobRegisterResponseSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: v.pipe(v.number(), v.integer()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: v.boolean(),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const DefaultResponse = { description: '' }

export const postAclBootstrapHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  response: ACLTokenSchema,
})

export const getAclPoliciesHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(ACLPolicyListStubSchema),
})

export const getAclPolicyPolicyNameHandler = defineHandler({
  param: v.object({ policyName: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: ACLPolicySchema,
})

export const postAclPolicyPolicyNameHandler = defineHandler({
  param: v.object({ policyName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: ACLPolicySchema,
})

export const deleteAclPolicyPolicyNameHandler = defineHandler({
  param: v.object({ policyName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
})

export const getAclTokenHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: ACLTokenSchema,
})

export const getAclTokenTokenAccessorHandler = defineHandler({
  param: v.object({ tokenAccessor: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: ACLTokenSchema,
})

export const postAclTokenTokenAccessorHandler = defineHandler({
  param: v.object({ tokenAccessor: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: ACLTokenSchema,
  response: ACLTokenSchema,
})

export const deleteAclTokenTokenAccessorHandler = defineHandler({
  param: v.object({ tokenAccessor: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
})

export const postAclTokenOnetimeHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  response: OneTimeTokenSchema,
})

export const postAclTokenOnetimeExchangeHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: OneTimeTokenExchangeRequestSchema,
  response: ACLTokenSchema,
})

export const getAclTokensHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(ACLTokenListStubSchema),
})

export const getAllocationAllocIDHandler = defineHandler({
  param: v.object({ allocID: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: AllocationSchema,
})

export const getAllocationAllocIDServicesHandler = defineHandler({
  param: v.object({ allocID: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(ServiceRegistrationSchema),
})

export const postAllocationAllocIDStopHandler = defineHandler({
  param: v.object({ allocID: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
      no_shutdown_delay: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: AllocStopResponseSchema,
})

export const getAllocationsHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
      resources: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      task_states: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(AllocationListStubSchema),
})

export const getDeploymentDeploymentIDHandler = defineHandler({
  param: v.object({ deploymentID: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: DeploymentSchema,
})

export const postDeploymentAllocationHealthDeploymentIDHandler = defineHandler({
  param: v.object({ deploymentID: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: DeploymentAllocHealthRequestSchema,
  response: DeploymentUpdateResponseSchema,
})

export const getDeploymentAllocationsDeploymentIDHandler = defineHandler({
  param: v.object({ deploymentID: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(AllocationListStubSchema),
})

export const postDeploymentFailDeploymentIDHandler = defineHandler({
  param: v.object({ deploymentID: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  response: DeploymentUpdateResponseSchema,
})

export const postDeploymentPauseDeploymentIDHandler = defineHandler({
  param: v.object({ deploymentID: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: DeploymentPauseRequestSchema,
  response: DeploymentUpdateResponseSchema,
})

export const postDeploymentPromoteDeploymentIDHandler = defineHandler({
  param: v.object({ deploymentID: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: DeploymentPromoteRequestSchema,
  response: DeploymentUpdateResponseSchema,
})

export const postDeploymentUnblockDeploymentIDHandler = defineHandler({
  param: v.object({ deploymentID: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: DeploymentUnblockRequestSchema,
  response: DeploymentUpdateResponseSchema,
})

export const getDeploymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(DeploymentSchema),
})

export const getEvaluationEvalIDHandler = defineHandler({
  param: v.object({ evalID: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: EvaluationSchema,
})

export const getEvaluationEvalIDAllocationsHandler = defineHandler({
  param: v.object({ evalID: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(AllocationListStubSchema),
})

export const getEvaluationsHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(EvaluationSchema),
})

export const getJobJobNameHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: JobSchema,
})

export const postJobJobNameHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: JobRegisterRequestSchema,
  response: JobRegisterResponseSchema,
})

export const deleteJobJobNameHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      idempotency_token: v.string(),
      purge: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      global: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  response: JobDeregisterResponseSchema,
})

export const getJobJobNameAllocationsHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
      all: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(AllocationListStubSchema),
})

export const getJobJobNameDeploymentHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: DeploymentSchema,
})

export const getJobJobNameDeploymentsHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
      all: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(DeploymentSchema),
})

export const postJobJobNameDispatchHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: JobDispatchRequestSchema,
  response: JobDispatchResponseSchema,
})

export const postJobJobNameEvaluateHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: JobEvaluateRequestSchema,
  response: JobRegisterResponseSchema,
})

export const getJobJobNameEvaluationsHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(EvaluationSchema),
})

export const postJobJobNamePeriodicForceHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  response: PeriodicForceResponseSchema,
})

export const postJobJobNamePlanHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: JobPlanRequestSchema,
  response: JobPlanResponseSchema,
})

export const postJobJobNameRevertHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: JobRevertRequestSchema,
  response: JobRegisterResponseSchema,
})

export const getJobJobNameScaleHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: JobScaleStatusResponseSchema,
})

export const postJobJobNameScaleHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: ScalingRequestSchema,
  response: JobRegisterResponseSchema,
})

export const postJobJobNameStableHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: JobStabilityRequestSchema,
  response: JobStabilityResponseSchema,
})

export const getJobJobNameSummaryHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: JobSummarySchema,
})

export const getJobJobNameVersionsHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
      diffs: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: JobVersionsResponseSchema,
})

export const getJobsHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(JobListStubSchema),
})

export const postJobsHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: JobRegisterRequestSchema,
  response: JobRegisterResponseSchema,
})

export const postJobsParseHandler = defineHandler({
  json: JobsParseRequestSchema,
  response: JobSchema,
})

export const getMetricsHandler = defineHandler({
  query: v.partial(v.object({ format: v.string() })),
  response: MetricsSummarySchema,
})

export const postNamespaceHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
})

export const getNamespaceNamespaceNameHandler = defineHandler({
  param: v.object({ namespaceName: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: NamespaceSchema,
})

export const postNamespaceNamespaceNameHandler = defineHandler({
  param: v.object({ namespaceName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: NamespaceSchema,
})

export const deleteNamespaceNamespaceNameHandler = defineHandler({
  param: v.object({ namespaceName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
})

export const getNamespacesHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(NamespaceSchema),
})

export const getNodeNodeIdHandler = defineHandler({
  param: v.object({ nodeId: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: NodeSchema,
})

export const getNodeNodeIdAllocationsHandler = defineHandler({
  param: v.object({ nodeId: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(AllocationListStubSchema),
})

export const postNodeNodeIdDrainHandler = defineHandler({
  param: v.object({ nodeId: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  json: NodeUpdateDrainRequestSchema,
  response: NodeDrainUpdateResponseSchema,
})

export const postNodeNodeIdEligibilityHandler = defineHandler({
  param: v.object({ nodeId: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  json: NodeUpdateEligibilityRequestSchema,
  response: NodeEligibilityUpdateResponseSchema,
})

export const postNodeNodeIdPurgeHandler = defineHandler({
  param: v.object({ nodeId: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: NodePurgeResponseSchema,
})

export const getNodesHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
      resources: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(NodeListStubSchema),
})

export const getOperatorAutopilotConfigurationHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: AutopilotConfigurationSchema,
})

export const putOperatorAutopilotConfigurationHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: AutopilotConfigurationSchema,
  response: v.boolean(),
})

export const getOperatorAutopilotHealthHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: OperatorHealthReplySchema,
})

export const getOperatorRaftConfigurationHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: RaftConfigurationSchema,
})

export const deleteOperatorRaftPeerHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
})

export const getOperatorSchedulerConfigurationHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: SchedulerConfigurationResponseSchema,
})

export const postOperatorSchedulerConfigurationHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: SchedulerConfigurationSchema,
  response: SchedulerSetConfigurationResponseSchema,
})

export const getPluginCsiPluginIDHandler = defineHandler({
  param: v.object({ pluginID: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(CSIPluginSchema),
})

export const getPluginsHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(CSIPluginListStubSchema),
})

export const postQuotaHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: QuotaSpecSchema,
})

export const getQuotaSpecNameHandler = defineHandler({
  param: v.object({ specName: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: QuotaSpecSchema,
})

export const postQuotaSpecNameHandler = defineHandler({
  param: v.object({ specName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: QuotaSpecSchema,
})

export const deleteQuotaSpecNameHandler = defineHandler({
  param: v.object({ specName: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
})

export const getQuotasHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(v.any()),
})

export const getRegionsHandler = defineHandler({ response: v.array(v.string()) })

export const getScalingPoliciesHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(ScalingPolicyListStubSchema),
})

export const getScalingPolicyPolicyIDHandler = defineHandler({
  param: v.object({ policyID: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: ScalingPolicySchema,
})

export const postSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  json: SearchRequestSchema,
  response: SearchResponseSchema,
})

export const postSearchFuzzyHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  json: FuzzySearchRequestSchema,
  response: FuzzySearchResponseSchema,
})

export const getStatusLeaderHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.string(),
})

export const getStatusPeersHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(v.string()),
})

export const putSystemGcHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
})

export const putSystemReconcileSummariesHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
})

export const postValidateJobHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: JobValidateRequestSchema,
  response: JobValidateResponseSchema,
})

export const getVarPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: VariableSchema,
})

export const putVarPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      idempotency_token: v.string(),
      cas: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: VariableSchema,
  response: VariableSchema,
})

export const postVarPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      idempotency_token: v.string(),
      cas: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: VariableSchema,
  response: VariableSchema,
})

export const deleteVarPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      idempotency_token: v.string(),
      cas: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: VariableSchema,
})

export const getVarsHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(VariableMetadataSchema),
})

export const getVolumeCsiVolumeIdHandler = defineHandler({
  param: v.object({ volumeId: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: CSIVolumeSchema,
})

export const postVolumeCsiVolumeIdHandler = defineHandler({
  param: v.object({ volumeId: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: CSIVolumeRegisterRequestSchema,
})

export const deleteVolumeCsiVolumeIdHandler = defineHandler({
  param: v.object({ volumeId: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      idempotency_token: v.string(),
      force: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
})

export const postVolumeCsiVolumeIdActionHandler = defineHandler({
  param: v.object({ volumeId: v.string(), action: v.string() }),
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: CSIVolumeCreateRequestSchema,
})

export const deleteVolumeCsiVolumeIdActionHandler = defineHandler({
  param: v.object({ volumeId: v.string(), action: v.string() }),
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      idempotency_token: v.string(),
      node: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
})

export const getVolumesHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
      node_id: v.string(),
      plugin_id: v.string(),
      type: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: v.array(CSIVolumeListStubSchema),
})

export const postVolumesHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: CSIVolumeRegisterRequestSchema,
})

export const getVolumesExternalHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
      plugin_id: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: CSIVolumeListExternalResponseSchema,
})

export const getVolumesSnapshotHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      wait: v.string(),
      stale: v.string(),
      prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      next_token: v.string(),
      plugin_id: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-nomad-token': v.string(),
    }),
  ),
  response: CSISnapshotListResponseSchema,
})

export const postVolumesSnapshotHandler = defineHandler({
  query: v.partial(
    v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
  json: CSISnapshotCreateRequestSchema,
  response: CSISnapshotCreateResponseSchema,
})

export const deleteVolumesSnapshotHandler = defineHandler({
  query: v.partial(
    v.object({
      region: v.string(),
      namespace: v.string(),
      idempotency_token: v.string(),
      plugin_id: v.string(),
      snapshot_id: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-nomad-token': v.string() })),
})
