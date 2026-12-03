import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const JobACLSchema = z
  .object({
    Group: z.string().exactOptional(),
    JobID: z.string().exactOptional(),
    Namespace: z.string().exactOptional(),
    Task: z.string().exactOptional(),
  })
  .meta({ ref: 'JobACL' })

export type JobACL = z.infer<typeof JobACLSchema>

export const ACLPolicySchema = z
  .object({
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Description: z.string().exactOptional(),
    JobACL: JobACLSchema.exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Name: z.string().exactOptional(),
    Rules: z.string().exactOptional(),
  })
  .meta({ ref: 'ACLPolicy' })

export type ACLPolicy = z.infer<typeof ACLPolicySchema>

export const ACLPolicyListStubSchema = z
  .object({
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Description: z.string().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Name: z.string().exactOptional(),
  })
  .meta({ ref: 'ACLPolicyListStub' })

export type ACLPolicyListStub = z.infer<typeof ACLPolicyListStubSchema>

export const ACLTokenRoleLinkSchema = z
  .object({ ID: z.string().exactOptional(), Name: z.string().exactOptional() })
  .meta({ ref: 'ACLTokenRoleLink' })

export type ACLTokenRoleLink = z.infer<typeof ACLTokenRoleLinkSchema>

export const ACLTokenSchema = z
  .object({
    AccessorID: z.string().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    CreateTime: z.iso.datetime({ offset: true }).exactOptional(),
    ExpirationTTL: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ExpirationTime: z.iso.datetime({ offset: true }).exactOptional(),
    Global: z.boolean().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Name: z.string().exactOptional(),
    Policies: z.array(z.string()).exactOptional(),
    Roles: z.array(ACLTokenRoleLinkSchema).exactOptional(),
    SecretID: z.string().exactOptional(),
    Type: z.string().exactOptional(),
  })
  .meta({ ref: 'ACLToken' })

export type ACLToken = z.infer<typeof ACLTokenSchema>

export const ACLTokenListStubSchema = z
  .object({
    AccessorID: z.string().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    CreateTime: z.iso.datetime({ offset: true }).exactOptional(),
    Global: z.boolean().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Name: z.string().exactOptional(),
    Policies: z.array(z.string()).exactOptional(),
    Roles: z.array(ACLTokenRoleLinkSchema).exactOptional(),
    Type: z.string().exactOptional(),
    expiration_time: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'ACLTokenListStub' })

export type ACLTokenListStub = z.infer<typeof ACLTokenListStubSchema>

export const AffinitySchema = z
  .object({
    LTarget: z.string().exactOptional(),
    Operand: z.string().exactOptional(),
    RTarget: z.string().exactOptional(),
    Weight: z.int().min(-128).max(127).exactOptional(),
  })
  .meta({ ref: 'Affinity' })

export type Affinity = z.infer<typeof AffinitySchema>

export const AllocDeploymentStatusSchema = z
  .object({
    Canary: z.boolean().exactOptional(),
    Healthy: z.boolean().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'AllocDeploymentStatus' })

export type AllocDeploymentStatus = z.infer<typeof AllocDeploymentStatusSchema>

export const AllocStopResponseSchema = z
  .object({
    EvalID: z.string().exactOptional(),
    Index: z.int().min(0).max(18446744073709552000).exactOptional(),
  })
  .meta({ ref: 'AllocStopResponse' })

export type AllocStopResponse = z.infer<typeof AllocStopResponseSchema>

export const AllocatedCpuResourcesSchema = z
  .object({
    CpuShares: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'AllocatedCpuResources' })

export type AllocatedCpuResources = z.infer<typeof AllocatedCpuResourcesSchema>

export const AllocatedDeviceResourceSchema = z
  .object({
    DeviceIDs: z.array(z.string()).exactOptional(),
    Name: z.string().exactOptional(),
    Type: z.string().exactOptional(),
    Vendor: z.string().exactOptional(),
  })
  .meta({ ref: 'AllocatedDeviceResource' })

export type AllocatedDeviceResource = z.infer<typeof AllocatedDeviceResourceSchema>

export const AllocatedMemoryResourcesSchema = z
  .object({
    MemoryMB: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    MemoryMaxMB: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'AllocatedMemoryResources' })

export type AllocatedMemoryResources = z.infer<typeof AllocatedMemoryResourcesSchema>

export const DNSConfigSchema = z
  .object({
    Options: z.array(z.string()).exactOptional(),
    Searches: z.array(z.string()).exactOptional(),
    Servers: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'DNSConfig' })

export type DNSConfig = z.infer<typeof DNSConfigSchema>

export const PortSchema = z
  .object({
    HostNetwork: z.string().exactOptional(),
    Label: z.string().exactOptional(),
    To: z.int().exactOptional(),
    Value: z.int().exactOptional(),
  })
  .meta({ ref: 'Port' })

export type Port = z.infer<typeof PortSchema>

export const NetworkResourceSchema = z
  .object({
    CIDR: z.string().exactOptional(),
    DNS: DNSConfigSchema.exactOptional(),
    Device: z.string().exactOptional(),
    DynamicPorts: z.array(PortSchema).exactOptional(),
    Hostname: z.string().exactOptional(),
    IP: z.string().exactOptional(),
    MBits: z.int().exactOptional(),
    Mode: z.string().exactOptional(),
    ReservedPorts: z.array(PortSchema).exactOptional(),
  })
  .meta({ ref: 'NetworkResource' })

export type NetworkResource = z.infer<typeof NetworkResourceSchema>

export const PortMappingSchema = z
  .object({
    HostIP: z.string().exactOptional(),
    Label: z.string().exactOptional(),
    To: z.int().exactOptional(),
    Value: z.int().exactOptional(),
  })
  .meta({ ref: 'PortMapping' })

export type PortMapping = z.infer<typeof PortMappingSchema>

export const AllocatedSharedResourcesSchema = z
  .object({
    DiskMB: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Networks: z.array(NetworkResourceSchema).exactOptional(),
    Ports: z.array(PortMappingSchema).exactOptional(),
  })
  .meta({ ref: 'AllocatedSharedResources' })

export type AllocatedSharedResources = z.infer<typeof AllocatedSharedResourcesSchema>

export const AllocatedTaskResourcesSchema = z
  .object({
    Cpu: AllocatedCpuResourcesSchema.exactOptional(),
    Devices: z.array(AllocatedDeviceResourceSchema).exactOptional(),
    Memory: AllocatedMemoryResourcesSchema.exactOptional(),
    Networks: z.array(NetworkResourceSchema).exactOptional(),
  })
  .meta({ ref: 'AllocatedTaskResources' })

export type AllocatedTaskResources = z.infer<typeof AllocatedTaskResourcesSchema>

export const AllocatedResourcesSchema = z
  .object({
    Shared: AllocatedSharedResourcesSchema.exactOptional(),
    Tasks: z.record(z.string(), AllocatedTaskResourcesSchema).exactOptional(),
  })
  .meta({ ref: 'AllocatedResources' })

export type AllocatedResources = z.infer<typeof AllocatedResourcesSchema>

export const DesiredTransitionSchema = z
  .object({ Migrate: z.boolean().exactOptional(), Reschedule: z.boolean().exactOptional() })
  .meta({ ref: 'DesiredTransition' })

export type DesiredTransition = z.infer<typeof DesiredTransitionSchema>

export const ConstraintSchema = z
  .object({
    LTarget: z.string().exactOptional(),
    Operand: z.string().exactOptional(),
    RTarget: z.string().exactOptional(),
  })
  .meta({ ref: 'Constraint' })

export type Constraint = z.infer<typeof ConstraintSchema>

export const MigrateStrategySchema = z
  .object({
    HealthCheck: z.string().exactOptional(),
    HealthyDeadline: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    MaxParallel: z.int().exactOptional(),
    MinHealthyTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'MigrateStrategy' })

export type MigrateStrategy = z.infer<typeof MigrateStrategySchema>

export const MultiregionRegionSchema = z
  .object({
    Count: z.int().exactOptional(),
    Datacenters: z.array(z.string()).exactOptional(),
    Meta: z.record(z.string(), z.string()).exactOptional(),
    Name: z.string().exactOptional(),
  })
  .meta({ ref: 'MultiregionRegion' })

export type MultiregionRegion = z.infer<typeof MultiregionRegionSchema>

export const MultiregionStrategySchema = z
  .object({ MaxParallel: z.int().exactOptional(), OnFailure: z.string().exactOptional() })
  .meta({ ref: 'MultiregionStrategy' })

export type MultiregionStrategy = z.infer<typeof MultiregionStrategySchema>

export const MultiregionSchema = z
  .object({
    Regions: z.array(MultiregionRegionSchema).exactOptional(),
    Strategy: MultiregionStrategySchema.exactOptional(),
  })
  .meta({ ref: 'Multiregion' })

export type Multiregion = z.infer<typeof MultiregionSchema>

export const ParameterizedJobConfigSchema = z
  .object({
    MetaOptional: z.array(z.string()).exactOptional(),
    MetaRequired: z.array(z.string()).exactOptional(),
    Payload: z.string().exactOptional(),
  })
  .meta({ ref: 'ParameterizedJobConfig' })

export type ParameterizedJobConfig = z.infer<typeof ParameterizedJobConfigSchema>

export const PeriodicConfigSchema = z
  .object({
    Enabled: z.boolean().exactOptional(),
    ProhibitOverlap: z.boolean().exactOptional(),
    Spec: z.string().exactOptional(),
    SpecType: z.string().exactOptional(),
    TimeZone: z.string().exactOptional(),
  })
  .meta({ ref: 'PeriodicConfig' })

export type PeriodicConfig = z.infer<typeof PeriodicConfigSchema>

export const ReschedulePolicySchema = z
  .object({
    Attempts: z.int().exactOptional(),
    Delay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    DelayFunction: z.string().exactOptional(),
    Interval: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    MaxDelay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Unlimited: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ReschedulePolicy' })

export type ReschedulePolicy = z.infer<typeof ReschedulePolicySchema>

export const SpreadTargetSchema = z
  .object({ Percent: z.int().min(0).max(255).exactOptional(), Value: z.string().exactOptional() })
  .meta({ ref: 'SpreadTarget' })

export type SpreadTarget = z.infer<typeof SpreadTargetSchema>

export const SpreadSchema = z
  .object({
    Attribute: z.string().exactOptional(),
    SpreadTarget: z.array(SpreadTargetSchema).exactOptional(),
    Weight: z.int().min(-128).max(127).exactOptional(),
  })
  .meta({ ref: 'Spread' })

export type Spread = z.infer<typeof SpreadSchema>

export const ConsulSchema = z
  .object({ Namespace: z.string().exactOptional() })
  .meta({ ref: 'Consul' })

export type Consul = z.infer<typeof ConsulSchema>

export const EphemeralDiskSchema = z
  .object({
    Migrate: z.boolean().exactOptional(),
    SizeMB: z.int().exactOptional(),
    Sticky: z.boolean().exactOptional(),
  })
  .meta({ ref: 'EphemeralDisk' })

export type EphemeralDisk = z.infer<typeof EphemeralDiskSchema>

export const RestartPolicySchema = z
  .object({
    Attempts: z.int().exactOptional(),
    Delay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Interval: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Mode: z.string().exactOptional(),
  })
  .meta({ ref: 'RestartPolicy' })

export type RestartPolicy = z.infer<typeof RestartPolicySchema>

export const ScalingPolicySchema = z
  .object({
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Enabled: z.boolean().exactOptional(),
    ID: z.string().exactOptional(),
    Max: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Min: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Namespace: z.string().exactOptional(),
    Policy: z.record(z.string(), z.any()).exactOptional(),
    Target: z.record(z.string(), z.string()).exactOptional(),
    Type: z.string().exactOptional(),
  })
  .meta({ ref: 'ScalingPolicy' })

export type ScalingPolicy = z.infer<typeof ScalingPolicySchema>

export const CheckRestartSchema = z
  .object({
    Grace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    IgnoreWarnings: z.boolean().exactOptional(),
    Limit: z.int().exactOptional(),
  })
  .meta({ ref: 'CheckRestart' })

export type CheckRestart = z.infer<typeof CheckRestartSchema>

export const ServiceCheckSchema = z
  .object({
    AddressMode: z.string().exactOptional(),
    Advertise: z.string().exactOptional(),
    Args: z.array(z.string()).exactOptional(),
    Body: z.string().exactOptional(),
    CheckRestart: CheckRestartSchema.exactOptional(),
    Command: z.string().exactOptional(),
    Expose: z.boolean().exactOptional(),
    FailuresBeforeCritical: z.int().exactOptional(),
    GRPCService: z.string().exactOptional(),
    GRPCUseTLS: z.boolean().exactOptional(),
    Header: z.record(z.string(), z.array(z.string())).exactOptional(),
    InitialStatus: z.string().exactOptional(),
    Interval: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Method: z.string().exactOptional(),
    Name: z.string().exactOptional(),
    OnUpdate: z.string().exactOptional(),
    Path: z.string().exactOptional(),
    PortLabel: z.string().exactOptional(),
    Protocol: z.string().exactOptional(),
    SuccessBeforePassing: z.int().exactOptional(),
    TLSSkipVerify: z.boolean().exactOptional(),
    TaskName: z.string().exactOptional(),
    Timeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Type: z.string().exactOptional(),
  })
  .meta({ ref: 'ServiceCheck' })

export type ServiceCheck = z.infer<typeof ServiceCheckSchema>

export const ConsulIngressServiceSchema = z
  .object({ Hosts: z.array(z.string()).exactOptional(), Name: z.string().exactOptional() })
  .meta({ ref: 'ConsulIngressService' })

export type ConsulIngressService = z.infer<typeof ConsulIngressServiceSchema>

export const ConsulIngressListenerSchema = z
  .object({
    Port: z.int().exactOptional(),
    Protocol: z.string().exactOptional(),
    Services: z.array(ConsulIngressServiceSchema).exactOptional(),
  })
  .meta({ ref: 'ConsulIngressListener' })

export type ConsulIngressListener = z.infer<typeof ConsulIngressListenerSchema>

export const ConsulGatewayTLSConfigSchema = z
  .object({
    CipherSuites: z.array(z.string()).exactOptional(),
    Enabled: z.boolean().exactOptional(),
    TLSMaxVersion: z.string().exactOptional(),
    TLSMinVersion: z.string().exactOptional(),
  })
  .meta({ ref: 'ConsulGatewayTLSConfig' })

export type ConsulGatewayTLSConfig = z.infer<typeof ConsulGatewayTLSConfigSchema>

export const ConsulIngressConfigEntrySchema = z
  .object({
    Listeners: z.array(ConsulIngressListenerSchema).exactOptional(),
    TLS: ConsulGatewayTLSConfigSchema.exactOptional(),
  })
  .meta({ ref: 'ConsulIngressConfigEntry' })

export type ConsulIngressConfigEntry = z.infer<typeof ConsulIngressConfigEntrySchema>

export const ConsulGatewayBindAddressSchema = z
  .object({
    Address: z.string().exactOptional(),
    Name: z.string().exactOptional(),
    Port: z.int().exactOptional(),
  })
  .meta({ ref: 'ConsulGatewayBindAddress' })

export type ConsulGatewayBindAddress = z.infer<typeof ConsulGatewayBindAddressSchema>

export const ConsulGatewayProxySchema = z
  .object({
    Config: z.record(z.string(), z.any()).exactOptional(),
    ConnectTimeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    EnvoyDNSDiscoveryType: z.string().exactOptional(),
    EnvoyGatewayBindAddresses: z.record(z.string(), ConsulGatewayBindAddressSchema).exactOptional(),
    EnvoyGatewayBindTaggedAddresses: z.boolean().exactOptional(),
    EnvoyGatewayNoDefaultBind: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ConsulGatewayProxy' })

export type ConsulGatewayProxy = z.infer<typeof ConsulGatewayProxySchema>

export const ConsulLinkedServiceSchema = z
  .object({
    CAFile: z.string().exactOptional(),
    CertFile: z.string().exactOptional(),
    KeyFile: z.string().exactOptional(),
    Name: z.string().exactOptional(),
    SNI: z.string().exactOptional(),
  })
  .meta({ ref: 'ConsulLinkedService' })

export type ConsulLinkedService = z.infer<typeof ConsulLinkedServiceSchema>

export const ConsulTerminatingConfigEntrySchema = z
  .object({ Services: z.array(ConsulLinkedServiceSchema).exactOptional() })
  .meta({ ref: 'ConsulTerminatingConfigEntry' })

export type ConsulTerminatingConfigEntry = z.infer<typeof ConsulTerminatingConfigEntrySchema>

export const ConsulGatewaySchema = z
  .object({
    Ingress: ConsulIngressConfigEntrySchema.exactOptional(),
    Mesh: z.any().exactOptional(),
    Proxy: ConsulGatewayProxySchema.exactOptional(),
    Terminating: ConsulTerminatingConfigEntrySchema.exactOptional(),
  })
  .meta({ ref: 'ConsulGateway' })

export type ConsulGateway = z.infer<typeof ConsulGatewaySchema>

export const ConsulExposePathSchema = z
  .object({
    ListenerPort: z.string().exactOptional(),
    LocalPathPort: z.int().exactOptional(),
    Path: z.string().exactOptional(),
    Protocol: z.string().exactOptional(),
  })
  .meta({ ref: 'ConsulExposePath' })

export type ConsulExposePath = z.infer<typeof ConsulExposePathSchema>

export const ConsulExposeConfigSchema = z
  .object({ Path: z.array(ConsulExposePathSchema).exactOptional() })
  .meta({ ref: 'ConsulExposeConfig' })

export type ConsulExposeConfig = z.infer<typeof ConsulExposeConfigSchema>

export const ConsulMeshGatewaySchema = z
  .object({ Mode: z.string().exactOptional() })
  .meta({ ref: 'ConsulMeshGateway' })

export type ConsulMeshGateway = z.infer<typeof ConsulMeshGatewaySchema>

export const ConsulUpstreamSchema = z
  .object({
    Datacenter: z.string().exactOptional(),
    DestinationName: z.string().exactOptional(),
    DestinationNamespace: z.string().exactOptional(),
    LocalBindAddress: z.string().exactOptional(),
    LocalBindPort: z.int().exactOptional(),
    MeshGateway: ConsulMeshGatewaySchema.exactOptional(),
  })
  .meta({ ref: 'ConsulUpstream' })

export type ConsulUpstream = z.infer<typeof ConsulUpstreamSchema>

export const ConsulProxySchema = z
  .object({
    Config: z.record(z.string(), z.any()).exactOptional(),
    ExposeConfig: ConsulExposeConfigSchema.exactOptional(),
    LocalServiceAddress: z.string().exactOptional(),
    LocalServicePort: z.int().exactOptional(),
    Upstreams: z.array(ConsulUpstreamSchema).exactOptional(),
  })
  .meta({ ref: 'ConsulProxy' })

export type ConsulProxy = z.infer<typeof ConsulProxySchema>

export const ConsulSidecarServiceSchema = z
  .object({
    DisableDefaultTCPCheck: z.boolean().exactOptional(),
    Port: z.string().exactOptional(),
    Proxy: ConsulProxySchema.exactOptional(),
    Tags: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ConsulSidecarService' })

export type ConsulSidecarService = z.infer<typeof ConsulSidecarServiceSchema>

export const LogConfigSchema = z
  .object({ MaxFileSizeMB: z.int().exactOptional(), MaxFiles: z.int().exactOptional() })
  .meta({ ref: 'LogConfig' })

export type LogConfig = z.infer<typeof LogConfigSchema>

export const RequestedDeviceSchema = z
  .object({
    Affinities: z.array(AffinitySchema).exactOptional(),
    Constraints: z.array(ConstraintSchema).exactOptional(),
    Count: z.int().min(0).max(18446744073709552000).exactOptional(),
    Name: z.string().exactOptional(),
  })
  .meta({ ref: 'RequestedDevice' })

export type RequestedDevice = z.infer<typeof RequestedDeviceSchema>

export const ResourcesSchema = z
  .object({
    CPU: z.int().exactOptional(),
    Cores: z.int().exactOptional(),
    Devices: z.array(RequestedDeviceSchema).exactOptional(),
    DiskMB: z.int().exactOptional(),
    IOPS: z.int().exactOptional(),
    MemoryMB: z.int().exactOptional(),
    MemoryMaxMB: z.int().exactOptional(),
    Networks: z.array(NetworkResourceSchema).exactOptional(),
  })
  .meta({ ref: 'Resources' })

export type Resources = z.infer<typeof ResourcesSchema>

export const SidecarTaskSchema = z
  .object({
    Config: z.record(z.string(), z.any()).exactOptional(),
    Driver: z.string().exactOptional(),
    Env: z.record(z.string(), z.string()).exactOptional(),
    KillSignal: z.string().exactOptional(),
    KillTimeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    LogConfig: LogConfigSchema.exactOptional(),
    Meta: z.record(z.string(), z.string()).exactOptional(),
    Name: z.string().exactOptional(),
    Resources: ResourcesSchema.exactOptional(),
    ShutdownDelay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    User: z.string().exactOptional(),
  })
  .meta({ ref: 'SidecarTask' })

export type SidecarTask = z.infer<typeof SidecarTaskSchema>

export const ConsulConnectSchema = z
  .object({
    Gateway: ConsulGatewaySchema.exactOptional(),
    Native: z.boolean().exactOptional(),
    SidecarService: ConsulSidecarServiceSchema.exactOptional(),
    SidecarTask: SidecarTaskSchema.exactOptional(),
  })
  .meta({ ref: 'ConsulConnect' })

export type ConsulConnect = z.infer<typeof ConsulConnectSchema>

export const ServiceSchema = z
  .object({
    Address: z.string().exactOptional(),
    AddressMode: z.string().exactOptional(),
    CanaryMeta: z.record(z.string(), z.string()).exactOptional(),
    CanaryTags: z.array(z.string()).exactOptional(),
    CheckRestart: CheckRestartSchema.exactOptional(),
    Checks: z.array(ServiceCheckSchema).exactOptional(),
    Connect: ConsulConnectSchema.exactOptional(),
    EnableTagOverride: z.boolean().exactOptional(),
    Meta: z.record(z.string(), z.string()).exactOptional(),
    Name: z.string().exactOptional(),
    OnUpdate: z.string().exactOptional(),
    PortLabel: z.string().exactOptional(),
    Provider: z.string().exactOptional(),
    TaggedAddresses: z.record(z.string(), z.string()).exactOptional(),
    Tags: z.array(z.string()).exactOptional(),
    TaskName: z.string().exactOptional(),
  })
  .meta({ ref: 'Service' })

export type Service = z.infer<typeof ServiceSchema>

export const TaskArtifactSchema = z
  .object({
    GetterHeaders: z.record(z.string(), z.string()).exactOptional(),
    GetterMode: z.string().exactOptional(),
    GetterOptions: z.record(z.string(), z.string()).exactOptional(),
    GetterSource: z.string().exactOptional(),
    RelativeDest: z.string().exactOptional(),
  })
  .meta({ ref: 'TaskArtifact' })

export type TaskArtifact = z.infer<typeof TaskArtifactSchema>

export const TaskCSIPluginConfigSchema = z
  .object({
    HealthTimeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ID: z.string().exactOptional(),
    MountDir: z.string().exactOptional(),
    StagePublishBaseDir: z.string().exactOptional(),
    Type: z.string().exactOptional(),
  })
  .meta({ ref: 'TaskCSIPluginConfig' })

export type TaskCSIPluginConfig = z.infer<typeof TaskCSIPluginConfigSchema>

export const DispatchPayloadConfigSchema = z
  .object({ File: z.string().exactOptional() })
  .meta({ ref: 'DispatchPayloadConfig' })

export type DispatchPayloadConfig = z.infer<typeof DispatchPayloadConfigSchema>

export const TaskLifecycleSchema = z
  .object({ Hook: z.string().exactOptional(), Sidecar: z.boolean().exactOptional() })
  .meta({ ref: 'TaskLifecycle' })

export type TaskLifecycle = z.infer<typeof TaskLifecycleSchema>

export const ChangeScriptSchema = z
  .object({
    Args: z.array(z.string()).exactOptional(),
    Command: z.string().exactOptional(),
    FailOnError: z.boolean().exactOptional(),
    Timeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'ChangeScript' })

export type ChangeScript = z.infer<typeof ChangeScriptSchema>

export const WaitConfigSchema = z
  .object({
    Max: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Min: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'WaitConfig' })

export type WaitConfig = z.infer<typeof WaitConfigSchema>

export const TemplateSchema = z
  .object({
    ChangeMode: z.string().exactOptional(),
    ChangeScript: ChangeScriptSchema.exactOptional(),
    ChangeSignal: z.string().exactOptional(),
    DestPath: z.string().exactOptional(),
    EmbeddedTmpl: z.string().exactOptional(),
    Envvars: z.boolean().exactOptional(),
    Gid: z.int().exactOptional(),
    LeftDelim: z.string().exactOptional(),
    Perms: z.string().exactOptional(),
    RightDelim: z.string().exactOptional(),
    SourcePath: z.string().exactOptional(),
    Splay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Uid: z.int().exactOptional(),
    VaultGrace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Wait: WaitConfigSchema.exactOptional(),
  })
  .meta({ ref: 'Template' })

export type Template = z.infer<typeof TemplateSchema>

export const VaultSchema = z
  .object({
    ChangeMode: z.string().exactOptional(),
    ChangeSignal: z.string().exactOptional(),
    Env: z.boolean().exactOptional(),
    Namespace: z.string().exactOptional(),
    Policies: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'Vault' })

export type Vault = z.infer<typeof VaultSchema>

export const VolumeMountSchema = z
  .object({
    Destination: z.string().exactOptional(),
    PropagationMode: z.string().exactOptional(),
    ReadOnly: z.boolean().exactOptional(),
    Volume: z.string().exactOptional(),
  })
  .meta({ ref: 'VolumeMount' })

export type VolumeMount = z.infer<typeof VolumeMountSchema>

export const TaskSchema = z
  .object({
    Affinities: z.array(AffinitySchema).exactOptional(),
    Artifacts: z.array(TaskArtifactSchema).exactOptional(),
    CSIPluginConfig: TaskCSIPluginConfigSchema.exactOptional(),
    Config: z.record(z.string(), z.any()).exactOptional(),
    Constraints: z.array(ConstraintSchema).exactOptional(),
    DispatchPayload: DispatchPayloadConfigSchema.exactOptional(),
    Driver: z.string().exactOptional(),
    Env: z.record(z.string(), z.string()).exactOptional(),
    KillSignal: z.string().exactOptional(),
    KillTimeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Kind: z.string().exactOptional(),
    Leader: z.boolean().exactOptional(),
    Lifecycle: TaskLifecycleSchema.exactOptional(),
    LogConfig: LogConfigSchema.exactOptional(),
    Meta: z.record(z.string(), z.string()).exactOptional(),
    Name: z.string().exactOptional(),
    Resources: ResourcesSchema.exactOptional(),
    RestartPolicy: RestartPolicySchema.exactOptional(),
    ScalingPolicies: z.array(ScalingPolicySchema).exactOptional(),
    Services: z.array(ServiceSchema).exactOptional(),
    ShutdownDelay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Templates: z.array(TemplateSchema).exactOptional(),
    User: z.string().exactOptional(),
    Vault: VaultSchema.exactOptional(),
    VolumeMounts: z.array(VolumeMountSchema).exactOptional(),
  })
  .meta({ ref: 'Task' })

export type Task = z.infer<typeof TaskSchema>

export const UpdateStrategySchema = z
  .object({
    AutoPromote: z.boolean().exactOptional(),
    AutoRevert: z.boolean().exactOptional(),
    Canary: z.int().exactOptional(),
    HealthCheck: z.string().exactOptional(),
    HealthyDeadline: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    MaxParallel: z.int().exactOptional(),
    MinHealthyTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ProgressDeadline: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Stagger: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'UpdateStrategy' })

export type UpdateStrategy = z.infer<typeof UpdateStrategySchema>

export const CSIMountOptionsSchema = z
  .object({ FSType: z.string().exactOptional(), MountFlags: z.array(z.string()).exactOptional() })
  .meta({ ref: 'CSIMountOptions' })

export type CSIMountOptions = z.infer<typeof CSIMountOptionsSchema>

export const VolumeRequestSchema = z
  .object({
    AccessMode: z.string().exactOptional(),
    AttachmentMode: z.string().exactOptional(),
    MountOptions: CSIMountOptionsSchema.exactOptional(),
    Name: z.string().exactOptional(),
    PerAlloc: z.boolean().exactOptional(),
    ReadOnly: z.boolean().exactOptional(),
    Source: z.string().exactOptional(),
    Type: z.string().exactOptional(),
  })
  .meta({ ref: 'VolumeRequest' })

export type VolumeRequest = z.infer<typeof VolumeRequestSchema>

export const TaskGroupSchema = z
  .object({
    Affinities: z.array(AffinitySchema).exactOptional(),
    Constraints: z.array(ConstraintSchema).exactOptional(),
    Consul: ConsulSchema.exactOptional(),
    Count: z.int().exactOptional(),
    EphemeralDisk: EphemeralDiskSchema.exactOptional(),
    MaxClientDisconnect: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Meta: z.record(z.string(), z.string()).exactOptional(),
    Migrate: MigrateStrategySchema.exactOptional(),
    Name: z.string().exactOptional(),
    Networks: z.array(NetworkResourceSchema).exactOptional(),
    ReschedulePolicy: ReschedulePolicySchema.exactOptional(),
    RestartPolicy: RestartPolicySchema.exactOptional(),
    Scaling: ScalingPolicySchema.exactOptional(),
    Services: z.array(ServiceSchema).exactOptional(),
    ShutdownDelay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Spreads: z.array(SpreadSchema).exactOptional(),
    StopAfterClientDisconnect: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Tasks: z.array(TaskSchema).exactOptional(),
    Update: UpdateStrategySchema.exactOptional(),
    Volumes: z.record(z.string(), VolumeRequestSchema).exactOptional(),
  })
  .meta({ ref: 'TaskGroup' })

export type TaskGroup = z.infer<typeof TaskGroupSchema>

export const JobSchema = z
  .object({
    Affinities: z.array(AffinitySchema).exactOptional(),
    AllAtOnce: z.boolean().exactOptional(),
    Constraints: z.array(ConstraintSchema).exactOptional(),
    ConsulNamespace: z.string().exactOptional(),
    ConsulToken: z.string().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Datacenters: z.array(z.string()).exactOptional(),
    DispatchIdempotencyToken: z.string().exactOptional(),
    Dispatched: z.boolean().exactOptional(),
    ID: z.string().exactOptional(),
    JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Meta: z.record(z.string(), z.string()).exactOptional(),
    Migrate: MigrateStrategySchema.exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Multiregion: MultiregionSchema.exactOptional(),
    Name: z.string().exactOptional(),
    Namespace: z.string().exactOptional(),
    NomadTokenID: z.string().exactOptional(),
    ParameterizedJob: ParameterizedJobConfigSchema.exactOptional(),
    ParentID: z.string().exactOptional(),
    Payload: z.string().exactOptional(),
    Periodic: PeriodicConfigSchema.exactOptional(),
    Priority: z.int().exactOptional(),
    Region: z.string().exactOptional(),
    Reschedule: ReschedulePolicySchema.exactOptional(),
    Spreads: z.array(SpreadSchema).exactOptional(),
    Stable: z.boolean().exactOptional(),
    Status: z.string().exactOptional(),
    StatusDescription: z.string().exactOptional(),
    Stop: z.boolean().exactOptional(),
    SubmitTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    TaskGroups: z.array(TaskGroupSchema).exactOptional(),
    Type: z.string().exactOptional(),
    Update: UpdateStrategySchema.exactOptional(),
    VaultNamespace: z.string().exactOptional(),
    VaultToken: z.string().exactOptional(),
    Version: z.int().min(0).max(18446744073709552000).exactOptional(),
  })
  .meta({ ref: 'Job' })

export type Job = z.infer<typeof JobSchema>

export const NodeScoreMetaSchema = z
  .object({
    NodeID: z.string().exactOptional(),
    NormScore: z.number().exactOptional(),
    Scores: z.record(z.string(), z.number()).exactOptional(),
  })
  .meta({ ref: 'NodeScoreMeta' })

export type NodeScoreMeta = z.infer<typeof NodeScoreMetaSchema>

export const AllocationMetricSchema = z
  .object({
    AllocationTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ClassExhausted: z.record(z.string(), z.int()).exactOptional(),
    ClassFiltered: z.record(z.string(), z.int()).exactOptional(),
    CoalescedFailures: z.int().exactOptional(),
    ConstraintFiltered: z.record(z.string(), z.int()).exactOptional(),
    DimensionExhausted: z.record(z.string(), z.int()).exactOptional(),
    NodesAvailable: z.record(z.string(), z.int()).exactOptional(),
    NodesEvaluated: z.int().exactOptional(),
    NodesExhausted: z.int().exactOptional(),
    NodesFiltered: z.int().exactOptional(),
    QuotaExhausted: z.array(z.string()).exactOptional(),
    ResourcesExhausted: z.record(z.string(), ResourcesSchema).exactOptional(),
    ScoreMetaData: z.array(NodeScoreMetaSchema).exactOptional(),
    Scores: z.record(z.string(), z.number()).exactOptional(),
  })
  .meta({ ref: 'AllocationMetric' })

export type AllocationMetric = z.infer<typeof AllocationMetricSchema>

export const RescheduleEventSchema = z
  .object({
    PrevAllocID: z.string().exactOptional(),
    PrevNodeID: z.string().exactOptional(),
    RescheduleTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'RescheduleEvent' })

export type RescheduleEvent = z.infer<typeof RescheduleEventSchema>

export const RescheduleTrackerSchema = z
  .object({ Events: z.array(RescheduleEventSchema).exactOptional() })
  .meta({ ref: 'RescheduleTracker' })

export type RescheduleTracker = z.infer<typeof RescheduleTrackerSchema>

export const TaskEventSchema = z
  .object({
    Details: z.record(z.string(), z.string()).exactOptional(),
    DiskLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    DiskSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    DisplayMessage: z.string().exactOptional(),
    DownloadError: z.string().exactOptional(),
    DriverError: z.string().exactOptional(),
    DriverMessage: z.string().exactOptional(),
    ExitCode: z.int().exactOptional(),
    FailedSibling: z.string().exactOptional(),
    FailsTask: z.boolean().exactOptional(),
    GenericSource: z.string().exactOptional(),
    KillError: z.string().exactOptional(),
    KillReason: z.string().exactOptional(),
    KillTimeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Message: z.string().exactOptional(),
    RestartReason: z.string().exactOptional(),
    SetupError: z.string().exactOptional(),
    Signal: z.int().exactOptional(),
    StartDelay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    TaskSignal: z.string().exactOptional(),
    TaskSignalReason: z.string().exactOptional(),
    Time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Type: z.string().exactOptional(),
    ValidationError: z.string().exactOptional(),
    VaultError: z.string().exactOptional(),
  })
  .meta({ ref: 'TaskEvent' })

export type TaskEvent = z.infer<typeof TaskEventSchema>

export const TaskHandleSchema = z
  .object({ DriverState: z.string().exactOptional(), Version: z.int().exactOptional() })
  .meta({ ref: 'TaskHandle' })

export type TaskHandle = z.infer<typeof TaskHandleSchema>

export const TaskStateSchema = z
  .object({
    Events: z.array(TaskEventSchema).exactOptional(),
    Failed: z.boolean().exactOptional(),
    FinishedAt: z.iso.datetime({ offset: true }).exactOptional(),
    LastRestart: z.iso.datetime({ offset: true }).exactOptional(),
    Restarts: z.int().min(0).max(18446744073709552000).exactOptional(),
    StartedAt: z.iso.datetime({ offset: true }).exactOptional(),
    State: z.string().exactOptional(),
    TaskHandle: TaskHandleSchema.exactOptional(),
  })
  .meta({ ref: 'TaskState' })

export type TaskState = z.infer<typeof TaskStateSchema>

export const AllocationSchema = z
  .object({
    AllocModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    AllocatedResources: AllocatedResourcesSchema.exactOptional(),
    ClientDescription: z.string().exactOptional(),
    ClientStatus: z.string().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    CreateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    DeploymentID: z.string().exactOptional(),
    DeploymentStatus: AllocDeploymentStatusSchema.exactOptional(),
    DesiredDescription: z.string().exactOptional(),
    DesiredStatus: z.string().exactOptional(),
    DesiredTransition: DesiredTransitionSchema.exactOptional(),
    EvalID: z.string().exactOptional(),
    FollowupEvalID: z.string().exactOptional(),
    ID: z.string().exactOptional(),
    Job: JobSchema.exactOptional(),
    JobID: z.string().exactOptional(),
    Metrics: AllocationMetricSchema.exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ModifyTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Name: z.string().exactOptional(),
    Namespace: z.string().exactOptional(),
    NextAllocation: z.string().exactOptional(),
    NodeID: z.string().exactOptional(),
    NodeName: z.string().exactOptional(),
    PreemptedAllocations: z.array(z.string()).exactOptional(),
    PreemptedByAllocation: z.string().exactOptional(),
    PreviousAllocation: z.string().exactOptional(),
    RescheduleTracker: RescheduleTrackerSchema.exactOptional(),
    Resources: ResourcesSchema.exactOptional(),
    Services: z.record(z.string(), z.string()).exactOptional(),
    TaskGroup: z.string().exactOptional(),
    TaskResources: z.record(z.string(), ResourcesSchema).exactOptional(),
    TaskStates: z.record(z.string(), TaskStateSchema).exactOptional(),
  })
  .meta({ ref: 'Allocation' })

export type Allocation = z.infer<typeof AllocationSchema>

export const AllocationListStubSchema = z
  .object({
    AllocatedResources: AllocatedResourcesSchema.exactOptional(),
    ClientDescription: z.string().exactOptional(),
    ClientStatus: z.string().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    CreateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    DeploymentStatus: AllocDeploymentStatusSchema.exactOptional(),
    DesiredDescription: z.string().exactOptional(),
    DesiredStatus: z.string().exactOptional(),
    EvalID: z.string().exactOptional(),
    FollowupEvalID: z.string().exactOptional(),
    ID: z.string().exactOptional(),
    JobID: z.string().exactOptional(),
    JobType: z.string().exactOptional(),
    JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ModifyTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Name: z.string().exactOptional(),
    Namespace: z.string().exactOptional(),
    NodeID: z.string().exactOptional(),
    NodeName: z.string().exactOptional(),
    PreemptedAllocations: z.array(z.string()).exactOptional(),
    PreemptedByAllocation: z.string().exactOptional(),
    RescheduleTracker: RescheduleTrackerSchema.exactOptional(),
    TaskGroup: z.string().exactOptional(),
    TaskStates: z.record(z.string(), TaskStateSchema).exactOptional(),
  })
  .meta({ ref: 'AllocationListStub' })

export type AllocationListStub = z.infer<typeof AllocationListStubSchema>

export const AttributeSchema = z
  .object({
    Bool: z.boolean().exactOptional(),
    Float: z.number().exactOptional(),
    Int: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    String: z.string().exactOptional(),
    Unit: z.string().exactOptional(),
  })
  .meta({ ref: 'Attribute' })

export type Attribute = z.infer<typeof AttributeSchema>

export const AutopilotConfigurationSchema = z
  .object({
    CleanupDeadServers: z.boolean().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    DisableUpgradeMigration: z.boolean().exactOptional(),
    EnableCustomUpgrades: z.boolean().exactOptional(),
    EnableRedundancyZones: z.boolean().exactOptional(),
    LastContactThreshold: z.string().exactOptional(),
    MaxTrailingLogs: z.int().min(0).max(18446744073709552000).exactOptional(),
    MinQuorum: z.int().min(0).exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ServerStabilizationTime: z.string().exactOptional(),
  })
  .meta({ ref: 'AutopilotConfiguration' })

export type AutopilotConfiguration = z.infer<typeof AutopilotConfigurationSchema>

export const CSIControllerInfoSchema = z
  .object({
    SupportsAttachDetach: z.boolean().exactOptional(),
    SupportsClone: z.boolean().exactOptional(),
    SupportsCondition: z.boolean().exactOptional(),
    SupportsCreateDelete: z.boolean().exactOptional(),
    SupportsCreateDeleteSnapshot: z.boolean().exactOptional(),
    SupportsExpand: z.boolean().exactOptional(),
    SupportsGet: z.boolean().exactOptional(),
    SupportsGetCapacity: z.boolean().exactOptional(),
    SupportsListSnapshots: z.boolean().exactOptional(),
    SupportsListVolumes: z.boolean().exactOptional(),
    SupportsListVolumesAttachedNodes: z.boolean().exactOptional(),
    SupportsReadOnlyAttach: z.boolean().exactOptional(),
  })
  .meta({ ref: 'CSIControllerInfo' })

export type CSIControllerInfo = z.infer<typeof CSIControllerInfoSchema>

export const CSITopologySchema = z
  .object({ Segments: z.record(z.string(), z.string()).exactOptional() })
  .meta({ ref: 'CSITopology' })

export type CSITopology = z.infer<typeof CSITopologySchema>

export const CSINodeInfoSchema = z
  .object({
    AccessibleTopology: CSITopologySchema.exactOptional(),
    ID: z.string().exactOptional(),
    MaxVolumes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    RequiresNodeStageVolume: z.boolean().exactOptional(),
    SupportsCondition: z.boolean().exactOptional(),
    SupportsExpand: z.boolean().exactOptional(),
    SupportsStats: z.boolean().exactOptional(),
  })
  .meta({ ref: 'CSINodeInfo' })

export type CSINodeInfo = z.infer<typeof CSINodeInfoSchema>

export const CSIInfoSchema = z
  .object({
    AllocID: z.string().exactOptional(),
    ControllerInfo: CSIControllerInfoSchema.exactOptional(),
    HealthDescription: z.string().exactOptional(),
    Healthy: z.boolean().exactOptional(),
    NodeInfo: CSINodeInfoSchema.exactOptional(),
    PluginID: z.string().exactOptional(),
    RequiresControllerPlugin: z.boolean().exactOptional(),
    RequiresTopologies: z.boolean().exactOptional(),
    UpdateTime: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'CSIInfo' })

export type CSIInfo = z.infer<typeof CSIInfoSchema>

export const CSIPluginSchema = z
  .object({
    Allocations: z.array(AllocationListStubSchema).exactOptional(),
    ControllerRequired: z.boolean().exactOptional(),
    Controllers: z.record(z.string(), CSIInfoSchema).exactOptional(),
    ControllersExpected: z.int().exactOptional(),
    ControllersHealthy: z.int().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ID: z.string().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Nodes: z.record(z.string(), CSIInfoSchema).exactOptional(),
    NodesExpected: z.int().exactOptional(),
    NodesHealthy: z.int().exactOptional(),
    Provider: z.string().exactOptional(),
    Version: z.string().exactOptional(),
  })
  .meta({ ref: 'CSIPlugin' })

export type CSIPlugin = z.infer<typeof CSIPluginSchema>

export const CSIPluginListStubSchema = z
  .object({
    ControllerRequired: z.boolean().exactOptional(),
    ControllersExpected: z.int().exactOptional(),
    ControllersHealthy: z.int().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ID: z.string().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    NodesExpected: z.int().exactOptional(),
    NodesHealthy: z.int().exactOptional(),
    Provider: z.string().exactOptional(),
  })
  .meta({ ref: 'CSIPluginListStub' })

export type CSIPluginListStub = z.infer<typeof CSIPluginListStubSchema>

export const CSIPluginTypeSchema = z.string().meta({ ref: 'CSIPluginType' })

export type CSIPluginType = z.infer<typeof CSIPluginTypeSchema>

export const CSISecretsSchema = z.record(z.string(), z.string()).meta({ ref: 'CSISecrets' })

export type CSISecrets = z.infer<typeof CSISecretsSchema>

export const CSISnapshotSchema = z
  .object({
    CreateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ExternalSourceVolumeID: z.string().exactOptional(),
    ID: z.string().exactOptional(),
    IsReady: z.boolean().exactOptional(),
    Name: z.string().exactOptional(),
    Parameters: z.record(z.string(), z.string()).exactOptional(),
    PluginID: z.string().exactOptional(),
    Secrets: CSISecretsSchema.exactOptional(),
    SizeBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    SourceVolumeID: z.string().exactOptional(),
  })
  .meta({ ref: 'CSISnapshot' })

export type CSISnapshot = z.infer<typeof CSISnapshotSchema>

export const CSISnapshotCreateRequestSchema = z
  .object({
    Namespace: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
    Snapshots: z.array(CSISnapshotSchema).exactOptional(),
  })
  .meta({ ref: 'CSISnapshotCreateRequest' })

export type CSISnapshotCreateRequest = z.infer<typeof CSISnapshotCreateRequestSchema>

export const CSISnapshotCreateResponseSchema = z
  .object({
    KnownLeader: z.boolean().exactOptional(),
    LastContact: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    NextToken: z.string().exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Snapshots: z.array(CSISnapshotSchema).exactOptional(),
  })
  .meta({ ref: 'CSISnapshotCreateResponse' })

export type CSISnapshotCreateResponse = z.infer<typeof CSISnapshotCreateResponseSchema>

export const CSISnapshotListResponseSchema = z
  .object({
    KnownLeader: z.boolean().exactOptional(),
    LastContact: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    NextToken: z.string().exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Snapshots: z.array(CSISnapshotSchema).exactOptional(),
  })
  .meta({ ref: 'CSISnapshotListResponse' })

export type CSISnapshotListResponse = z.infer<typeof CSISnapshotListResponseSchema>

export const CSITopologyRequestSchema = z
  .object({
    Preferred: z.array(CSITopologySchema).exactOptional(),
    Required: z.array(CSITopologySchema).exactOptional(),
  })
  .meta({ ref: 'CSITopologyRequest' })

export type CSITopologyRequest = z.infer<typeof CSITopologyRequestSchema>

export const CSIVolumeCapabilitySchema = z
  .object({ AccessMode: z.string().exactOptional(), AttachmentMode: z.string().exactOptional() })
  .meta({ ref: 'CSIVolumeCapability' })

export type CSIVolumeCapability = z.infer<typeof CSIVolumeCapabilitySchema>

export const CSIVolumeSchema = z
  .object({
    AccessMode: z.string().exactOptional(),
    Allocations: z.array(AllocationListStubSchema).exactOptional(),
    AttachmentMode: z.string().exactOptional(),
    Capacity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    CloneID: z.string().exactOptional(),
    Context: z.record(z.string(), z.string()).exactOptional(),
    ControllerRequired: z.boolean().exactOptional(),
    ControllersExpected: z.int().exactOptional(),
    ControllersHealthy: z.int().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ExternalID: z.string().exactOptional(),
    ID: z.string().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    MountOptions: CSIMountOptionsSchema.exactOptional(),
    Name: z.string().exactOptional(),
    Namespace: z.string().exactOptional(),
    NodesExpected: z.int().exactOptional(),
    NodesHealthy: z.int().exactOptional(),
    Parameters: z.record(z.string(), z.string()).exactOptional(),
    PluginID: z.string().exactOptional(),
    Provider: z.string().exactOptional(),
    ProviderVersion: z.string().exactOptional(),
    ReadAllocs: z.record(z.string(), AllocationSchema).exactOptional(),
    RequestedCapabilities: z.array(CSIVolumeCapabilitySchema).exactOptional(),
    RequestedCapacityMax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    RequestedCapacityMin: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    RequestedTopologies: CSITopologyRequestSchema.exactOptional(),
    ResourceExhausted: z.iso.datetime({ offset: true }).exactOptional(),
    Schedulable: z.boolean().exactOptional(),
    Secrets: CSISecretsSchema.exactOptional(),
    SnapshotID: z.string().exactOptional(),
    Topologies: z.array(CSITopologySchema).exactOptional(),
    WriteAllocs: z.record(z.string(), AllocationSchema).exactOptional(),
  })
  .meta({ ref: 'CSIVolume' })

export type CSIVolume = z.infer<typeof CSIVolumeSchema>

export const CSIVolumeAccessModeSchema = z.string().meta({ ref: 'CSIVolumeAccessMode' })

export type CSIVolumeAccessMode = z.infer<typeof CSIVolumeAccessModeSchema>

export const CSIVolumeAttachmentModeSchema = z.string().meta({ ref: 'CSIVolumeAttachmentMode' })

export type CSIVolumeAttachmentMode = z.infer<typeof CSIVolumeAttachmentModeSchema>

export const CSIVolumeCreateRequestSchema = z
  .object({
    Namespace: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
    Volumes: z.array(CSIVolumeSchema).exactOptional(),
  })
  .meta({ ref: 'CSIVolumeCreateRequest' })

export type CSIVolumeCreateRequest = z.infer<typeof CSIVolumeCreateRequestSchema>

export const CSIVolumeExternalStubSchema = z
  .object({
    CapacityBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    CloneID: z.string().exactOptional(),
    ExternalID: z.string().exactOptional(),
    IsAbnormal: z.boolean().exactOptional(),
    PublishedExternalNodeIDs: z.array(z.string()).exactOptional(),
    SnapshotID: z.string().exactOptional(),
    Status: z.string().exactOptional(),
    VolumeContext: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'CSIVolumeExternalStub' })

export type CSIVolumeExternalStub = z.infer<typeof CSIVolumeExternalStubSchema>

export const CSIVolumeListExternalResponseSchema = z
  .object({
    NextToken: z.string().exactOptional(),
    Volumes: z.array(CSIVolumeExternalStubSchema).exactOptional(),
  })
  .meta({ ref: 'CSIVolumeListExternalResponse' })

export type CSIVolumeListExternalResponse = z.infer<typeof CSIVolumeListExternalResponseSchema>

export const CSIVolumeListStubSchema = z
  .object({
    AccessMode: z.string().exactOptional(),
    AttachmentMode: z.string().exactOptional(),
    ControllerRequired: z.boolean().exactOptional(),
    ControllersExpected: z.int().exactOptional(),
    ControllersHealthy: z.int().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    CurrentReaders: z.int().exactOptional(),
    CurrentWriters: z.int().exactOptional(),
    ExternalID: z.string().exactOptional(),
    ID: z.string().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Name: z.string().exactOptional(),
    Namespace: z.string().exactOptional(),
    NodesExpected: z.int().exactOptional(),
    NodesHealthy: z.int().exactOptional(),
    PluginID: z.string().exactOptional(),
    Provider: z.string().exactOptional(),
    ResourceExhausted: z.iso.datetime({ offset: true }).exactOptional(),
    Schedulable: z.boolean().exactOptional(),
    Topologies: z.array(CSITopologySchema).exactOptional(),
  })
  .meta({ ref: 'CSIVolumeListStub' })

export type CSIVolumeListStub = z.infer<typeof CSIVolumeListStubSchema>

export const CSIVolumeRegisterRequestSchema = z
  .object({
    Namespace: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
    Volumes: z.array(CSIVolumeSchema).exactOptional(),
  })
  .meta({ ref: 'CSIVolumeRegisterRequest' })

export type CSIVolumeRegisterRequest = z.infer<typeof CSIVolumeRegisterRequestSchema>

export const ConsulMeshConfigEntrySchema = z.any().meta({ ref: 'ConsulMeshConfigEntry' })

export type ConsulMeshConfigEntry = z.infer<typeof ConsulMeshConfigEntrySchema>

export const ContextSchema = z.string().meta({ ref: 'Context' })

export type Context = z.infer<typeof ContextSchema>

export const DeploymentStateSchema = z
  .object({
    AutoRevert: z.boolean().exactOptional(),
    DesiredCanaries: z.int().exactOptional(),
    DesiredTotal: z.int().exactOptional(),
    HealthyAllocs: z.int().exactOptional(),
    PlacedAllocs: z.int().exactOptional(),
    PlacedCanaries: z.array(z.string()).exactOptional(),
    ProgressDeadline: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Promoted: z.boolean().exactOptional(),
    RequireProgressBy: z.iso.datetime({ offset: true }).exactOptional(),
    UnhealthyAllocs: z.int().exactOptional(),
  })
  .meta({ ref: 'DeploymentState' })

export type DeploymentState = z.infer<typeof DeploymentStateSchema>

export const DeploymentSchema = z
  .object({
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ID: z.string().exactOptional(),
    IsMultiregion: z.boolean().exactOptional(),
    JobCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    JobID: z.string().exactOptional(),
    JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    JobSpecModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Namespace: z.string().exactOptional(),
    Status: z.string().exactOptional(),
    StatusDescription: z.string().exactOptional(),
    TaskGroups: z.record(z.string(), DeploymentStateSchema).exactOptional(),
  })
  .meta({ ref: 'Deployment' })

export type Deployment = z.infer<typeof DeploymentSchema>

export const DeploymentAllocHealthRequestSchema = z
  .object({
    DeploymentID: z.string().exactOptional(),
    HealthyAllocationIDs: z.array(z.string()).exactOptional(),
    Namespace: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
    UnhealthyAllocationIDs: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'DeploymentAllocHealthRequest' })

export type DeploymentAllocHealthRequest = z.infer<typeof DeploymentAllocHealthRequestSchema>

export const DeploymentPauseRequestSchema = z
  .object({
    DeploymentID: z.string().exactOptional(),
    Namespace: z.string().exactOptional(),
    Pause: z.boolean().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
  })
  .meta({ ref: 'DeploymentPauseRequest' })

export type DeploymentPauseRequest = z.infer<typeof DeploymentPauseRequestSchema>

export const DeploymentPromoteRequestSchema = z
  .object({
    All: z.boolean().exactOptional(),
    DeploymentID: z.string().exactOptional(),
    Groups: z.array(z.string()).exactOptional(),
    Namespace: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
  })
  .meta({ ref: 'DeploymentPromoteRequest' })

export type DeploymentPromoteRequest = z.infer<typeof DeploymentPromoteRequestSchema>

export const DeploymentUnblockRequestSchema = z
  .object({
    DeploymentID: z.string().exactOptional(),
    Namespace: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
  })
  .meta({ ref: 'DeploymentUnblockRequest' })

export type DeploymentUnblockRequest = z.infer<typeof DeploymentUnblockRequestSchema>

export const DeploymentUpdateResponseSchema = z
  .object({
    DeploymentModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    EvalID: z.string().exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    RevertedJobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
  })
  .meta({ ref: 'DeploymentUpdateResponse' })

export type DeploymentUpdateResponse = z.infer<typeof DeploymentUpdateResponseSchema>

export const DesiredUpdatesSchema = z
  .object({
    Canary: z.int().min(0).max(18446744073709552000).exactOptional(),
    DestructiveUpdate: z.int().min(0).max(18446744073709552000).exactOptional(),
    Ignore: z.int().min(0).max(18446744073709552000).exactOptional(),
    InPlaceUpdate: z.int().min(0).max(18446744073709552000).exactOptional(),
    Migrate: z.int().min(0).max(18446744073709552000).exactOptional(),
    Place: z.int().min(0).max(18446744073709552000).exactOptional(),
    Preemptions: z.int().min(0).max(18446744073709552000).exactOptional(),
    Stop: z.int().min(0).max(18446744073709552000).exactOptional(),
  })
  .meta({ ref: 'DesiredUpdates' })

export type DesiredUpdates = z.infer<typeof DesiredUpdatesSchema>

export const DrainMetadataSchema = z
  .object({
    AccessorID: z.string().exactOptional(),
    Meta: z.record(z.string(), z.string()).exactOptional(),
    StartedAt: z.iso.datetime({ offset: true }).exactOptional(),
    Status: z.string().exactOptional(),
    UpdatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'DrainMetadata' })

export type DrainMetadata = z.infer<typeof DrainMetadataSchema>

export const DrainSpecSchema = z
  .object({
    Deadline: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    IgnoreSystemJobs: z.boolean().exactOptional(),
  })
  .meta({ ref: 'DrainSpec' })

export type DrainSpec = z.infer<typeof DrainSpecSchema>

export const DrainStatusSchema = z.string().meta({ ref: 'DrainStatus' })

export type DrainStatus = z.infer<typeof DrainStatusSchema>

export const DrainStrategySchema = z
  .object({
    Deadline: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ForceDeadline: z.iso.datetime({ offset: true }).exactOptional(),
    IgnoreSystemJobs: z.boolean().exactOptional(),
    StartedAt: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'DrainStrategy' })

export type DrainStrategy = z.infer<typeof DrainStrategySchema>

export const DriverInfoSchema = z
  .object({
    Attributes: z.record(z.string(), z.string()).exactOptional(),
    Detected: z.boolean().exactOptional(),
    HealthDescription: z.string().exactOptional(),
    Healthy: z.boolean().exactOptional(),
    UpdateTime: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'DriverInfo' })

export type DriverInfo = z.infer<typeof DriverInfoSchema>

export const DurationSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({ ref: 'Duration' })

export type Duration = z.infer<typeof DurationSchema>

export const EvalOptionsSchema = z
  .object({ ForceReschedule: z.boolean().exactOptional() })
  .meta({ ref: 'EvalOptions' })

export type EvalOptions = z.infer<typeof EvalOptionsSchema>

export const EvaluationStubSchema = z
  .object({
    BlockedEval: z.string().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    CreateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    DeploymentID: z.string().exactOptional(),
    ID: z.string().exactOptional(),
    JobID: z.string().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ModifyTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Namespace: z.string().exactOptional(),
    NextEval: z.string().exactOptional(),
    NodeID: z.string().exactOptional(),
    PreviousEval: z.string().exactOptional(),
    Priority: z.int().exactOptional(),
    Status: z.string().exactOptional(),
    StatusDescription: z.string().exactOptional(),
    TriggeredBy: z.string().exactOptional(),
    Type: z.string().exactOptional(),
    WaitUntil: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'EvaluationStub' })

export type EvaluationStub = z.infer<typeof EvaluationStubSchema>

export const EvaluationSchema = z
  .object({
    AnnotatePlan: z.boolean().exactOptional(),
    BlockedEval: z.string().exactOptional(),
    ClassEligibility: z.record(z.string(), z.boolean()).exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    CreateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    DeploymentID: z.string().exactOptional(),
    EscapedComputedClass: z.boolean().exactOptional(),
    FailedTGAllocs: z.record(z.string(), AllocationMetricSchema).exactOptional(),
    ID: z.string().exactOptional(),
    JobID: z.string().exactOptional(),
    JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ModifyTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Namespace: z.string().exactOptional(),
    NextEval: z.string().exactOptional(),
    NodeID: z.string().exactOptional(),
    NodeModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    PreviousEval: z.string().exactOptional(),
    Priority: z.int().exactOptional(),
    QueuedAllocations: z.record(z.string(), z.int()).exactOptional(),
    QuotaLimitReached: z.string().exactOptional(),
    RelatedEvals: z.array(EvaluationStubSchema).exactOptional(),
    SnapshotIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Status: z.string().exactOptional(),
    StatusDescription: z.string().exactOptional(),
    TriggeredBy: z.string().exactOptional(),
    Type: z.string().exactOptional(),
    Wait: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    WaitUntil: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'Evaluation' })

export type Evaluation = z.infer<typeof EvaluationSchema>

export const FieldDiffSchema = z
  .object({
    Annotations: z.array(z.string()).exactOptional(),
    Name: z.string().exactOptional(),
    New: z.string().exactOptional(),
    Old: z.string().exactOptional(),
    Type: z.string().exactOptional(),
  })
  .meta({ ref: 'FieldDiff' })

export type FieldDiff = z.infer<typeof FieldDiffSchema>

export const FuzzyMatchSchema = z
  .object({ ID: z.string().exactOptional(), Scope: z.array(z.string()).exactOptional() })
  .meta({ ref: 'FuzzyMatch' })

export type FuzzyMatch = z.infer<typeof FuzzyMatchSchema>

export const FuzzySearchRequestSchema = z
  .object({
    AllowStale: z.boolean().exactOptional(),
    AuthToken: z.string().exactOptional(),
    Context: z.string().exactOptional(),
    Filter: z.string().exactOptional(),
    Headers: z.record(z.string(), z.string()).exactOptional(),
    Namespace: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Params: z.record(z.string(), z.string()).exactOptional(),
    PerPage: z.int32().exactOptional(),
    Prefix: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    Reverse: z.boolean().exactOptional(),
    Text: z.string().exactOptional(),
    WaitIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    WaitTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'FuzzySearchRequest' })

export type FuzzySearchRequest = z.infer<typeof FuzzySearchRequestSchema>

export const FuzzySearchResponseSchema = z
  .object({
    KnownLeader: z.boolean().exactOptional(),
    LastContact: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Matches: z.record(z.string(), z.array(FuzzyMatchSchema)).exactOptional(),
    NextToken: z.string().exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Truncations: z.record(z.string(), z.boolean()).exactOptional(),
  })
  .meta({ ref: 'FuzzySearchResponse' })

export type FuzzySearchResponse = z.infer<typeof FuzzySearchResponseSchema>

export const GaugeValueSchema = z
  .object({
    Labels: z.record(z.string(), z.string()).exactOptional(),
    Name: z.string().exactOptional(),
    Value: z.float32().exactOptional(),
  })
  .meta({ ref: 'GaugeValue' })

export type GaugeValue = z.infer<typeof GaugeValueSchema>

export const HostNetworkInfoSchema = z
  .object({
    CIDR: z.string().exactOptional(),
    Interface: z.string().exactOptional(),
    Name: z.string().exactOptional(),
    ReservedPorts: z.string().exactOptional(),
  })
  .meta({ ref: 'HostNetworkInfo' })

export type HostNetworkInfo = z.infer<typeof HostNetworkInfoSchema>

export const HostVolumeInfoSchema = z
  .object({ Path: z.string().exactOptional(), ReadOnly: z.boolean().exactOptional() })
  .meta({ ref: 'HostVolumeInfo' })

export type HostVolumeInfo = z.infer<typeof HostVolumeInfoSchema>

export const JobChildrenSummarySchema = z
  .object({
    Dead: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Pending: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Running: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'JobChildrenSummary' })

export type JobChildrenSummary = z.infer<typeof JobChildrenSummarySchema>

export const JobDeregisterResponseSchema = z
  .object({
    EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    EvalID: z.string().exactOptional(),
    JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    KnownLeader: z.boolean().exactOptional(),
    LastContact: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    NextToken: z.string().exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'JobDeregisterResponse' })

export type JobDeregisterResponse = z.infer<typeof JobDeregisterResponseSchema>

type ObjectDiffType = {
  Fields?: z.infer<typeof FieldDiffSchema>[]
  Name?: string
  Objects?: ObjectDiffType[]
  Type?: string
}

export const ObjectDiffSchema: z.ZodType<ObjectDiffType> = z
  .object({
    Fields: z.array(FieldDiffSchema).exactOptional(),
    Name: z.string().exactOptional(),
    Objects: z.array(z.lazy(() => ObjectDiffSchema)).exactOptional(),
    Type: z.string().exactOptional(),
  })
  .meta({ ref: 'ObjectDiff' })

export type ObjectDiff = z.infer<typeof ObjectDiffSchema>

export const TaskDiffSchema = z
  .object({
    Annotations: z.array(z.string()).exactOptional(),
    Fields: z.array(FieldDiffSchema).exactOptional(),
    Name: z.string().exactOptional(),
    Objects: z.array(ObjectDiffSchema).exactOptional(),
    Type: z.string().exactOptional(),
  })
  .meta({ ref: 'TaskDiff' })

export type TaskDiff = z.infer<typeof TaskDiffSchema>

export const TaskGroupDiffSchema = z
  .object({
    Fields: z.array(FieldDiffSchema).exactOptional(),
    Name: z.string().exactOptional(),
    Objects: z.array(ObjectDiffSchema).exactOptional(),
    Tasks: z.array(TaskDiffSchema).exactOptional(),
    Type: z.string().exactOptional(),
    Updates: z.record(z.string(), z.int().min(0).max(18446744073709552000)).exactOptional(),
  })
  .meta({ ref: 'TaskGroupDiff' })

export type TaskGroupDiff = z.infer<typeof TaskGroupDiffSchema>

export const JobDiffSchema = z
  .object({
    Fields: z.array(FieldDiffSchema).exactOptional(),
    ID: z.string().exactOptional(),
    Objects: z.array(ObjectDiffSchema).exactOptional(),
    TaskGroups: z.array(TaskGroupDiffSchema).exactOptional(),
    Type: z.string().exactOptional(),
  })
  .meta({ ref: 'JobDiff' })

export type JobDiff = z.infer<typeof JobDiffSchema>

export const JobDispatchRequestSchema = z
  .object({
    JobID: z.string().exactOptional(),
    Meta: z.record(z.string(), z.string()).exactOptional(),
    Payload: z.string().exactOptional(),
  })
  .meta({ ref: 'JobDispatchRequest' })

export type JobDispatchRequest = z.infer<typeof JobDispatchRequestSchema>

export const JobDispatchResponseSchema = z
  .object({
    DispatchedJobID: z.string().exactOptional(),
    EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    EvalID: z.string().exactOptional(),
    JobCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'JobDispatchResponse' })

export type JobDispatchResponse = z.infer<typeof JobDispatchResponseSchema>

export const JobEvaluateRequestSchema = z
  .object({
    EvalOptions: EvalOptionsSchema.exactOptional(),
    JobID: z.string().exactOptional(),
    Namespace: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
  })
  .meta({ ref: 'JobEvaluateRequest' })

export type JobEvaluateRequest = z.infer<typeof JobEvaluateRequestSchema>

export const TaskGroupSummarySchema = z
  .object({
    Complete: z.int().exactOptional(),
    Failed: z.int().exactOptional(),
    Lost: z.int().exactOptional(),
    Queued: z.int().exactOptional(),
    Running: z.int().exactOptional(),
    Starting: z.int().exactOptional(),
    Unknown: z.int().exactOptional(),
  })
  .meta({ ref: 'TaskGroupSummary' })

export type TaskGroupSummary = z.infer<typeof TaskGroupSummarySchema>

export const JobSummarySchema = z
  .object({
    Children: JobChildrenSummarySchema.exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    JobID: z.string().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Namespace: z.string().exactOptional(),
    Summary: z.record(z.string(), TaskGroupSummarySchema).exactOptional(),
  })
  .meta({ ref: 'JobSummary' })

export type JobSummary = z.infer<typeof JobSummarySchema>

export const JobListStubSchema = z
  .object({
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Datacenters: z.array(z.string()).exactOptional(),
    ID: z.string().exactOptional(),
    JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    JobSummary: JobSummarySchema.exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Name: z.string().exactOptional(),
    Namespace: z.string().exactOptional(),
    ParameterizedJob: z.boolean().exactOptional(),
    ParentID: z.string().exactOptional(),
    Periodic: z.boolean().exactOptional(),
    Priority: z.int().exactOptional(),
    Status: z.string().exactOptional(),
    StatusDescription: z.string().exactOptional(),
    Stop: z.boolean().exactOptional(),
    SubmitTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Type: z.string().exactOptional(),
  })
  .meta({ ref: 'JobListStub' })

export type JobListStub = z.infer<typeof JobListStubSchema>

export const JobPlanRequestSchema = z
  .object({
    Diff: z.boolean().exactOptional(),
    Job: JobSchema.exactOptional(),
    Namespace: z.string().exactOptional(),
    PolicyOverride: z.boolean().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
  })
  .meta({ ref: 'JobPlanRequest' })

export type JobPlanRequest = z.infer<typeof JobPlanRequestSchema>

export const PlanAnnotationsSchema = z
  .object({
    DesiredTGUpdates: z.record(z.string(), DesiredUpdatesSchema).exactOptional(),
    PreemptedAllocs: z.array(AllocationListStubSchema).exactOptional(),
  })
  .meta({ ref: 'PlanAnnotations' })

export type PlanAnnotations = z.infer<typeof PlanAnnotationsSchema>

export const JobPlanResponseSchema = z
  .object({
    Annotations: PlanAnnotationsSchema.exactOptional(),
    CreatedEvals: z.array(EvaluationSchema).exactOptional(),
    Diff: JobDiffSchema.exactOptional(),
    FailedTGAllocs: z.record(z.string(), AllocationMetricSchema).exactOptional(),
    JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    NextPeriodicLaunch: z.iso.datetime({ offset: true }).exactOptional(),
    Warnings: z.string().exactOptional(),
  })
  .meta({ ref: 'JobPlanResponse' })

export type JobPlanResponse = z.infer<typeof JobPlanResponseSchema>

export const JobRegisterRequestSchema = z
  .object({
    EnforceIndex: z.boolean().exactOptional(),
    EvalPriority: z.int().exactOptional(),
    Job: JobSchema.exactOptional(),
    JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Namespace: z.string().exactOptional(),
    PolicyOverride: z.boolean().exactOptional(),
    PreserveCounts: z.boolean().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
  })
  .meta({ ref: 'JobRegisterRequest' })

export type JobRegisterRequest = z.infer<typeof JobRegisterRequestSchema>

export const JobRegisterResponseSchema = z
  .object({
    EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    EvalID: z.string().exactOptional(),
    JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    KnownLeader: z.boolean().exactOptional(),
    LastContact: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    NextToken: z.string().exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Warnings: z.string().exactOptional(),
  })
  .meta({ ref: 'JobRegisterResponse' })

export type JobRegisterResponse = z.infer<typeof JobRegisterResponseSchema>

export const JobRevertRequestSchema = z
  .object({
    ConsulToken: z.string().exactOptional(),
    EnforcePriorVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
    JobID: z.string().exactOptional(),
    JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
    Namespace: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
    VaultToken: z.string().exactOptional(),
  })
  .meta({ ref: 'JobRevertRequest' })

export type JobRevertRequest = z.infer<typeof JobRevertRequestSchema>

export const ScalingEventSchema = z
  .object({
    Count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Error: z.boolean().exactOptional(),
    EvalID: z.string().exactOptional(),
    Message: z.string().exactOptional(),
    Meta: z.record(z.string(), z.any()).exactOptional(),
    PreviousCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Time: z.int().min(0).max(18446744073709552000).exactOptional(),
  })
  .meta({ ref: 'ScalingEvent' })

export type ScalingEvent = z.infer<typeof ScalingEventSchema>

export const TaskGroupScaleStatusSchema = z
  .object({
    Desired: z.int().exactOptional(),
    Events: z.array(ScalingEventSchema).exactOptional(),
    Healthy: z.int().exactOptional(),
    Placed: z.int().exactOptional(),
    Running: z.int().exactOptional(),
    Unhealthy: z.int().exactOptional(),
  })
  .meta({ ref: 'TaskGroupScaleStatus' })

export type TaskGroupScaleStatus = z.infer<typeof TaskGroupScaleStatusSchema>

export const JobScaleStatusResponseSchema = z
  .object({
    JobCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    JobID: z.string().exactOptional(),
    JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    JobStopped: z.boolean().exactOptional(),
    Namespace: z.string().exactOptional(),
    TaskGroups: z.record(z.string(), TaskGroupScaleStatusSchema).exactOptional(),
  })
  .meta({ ref: 'JobScaleStatusResponse' })

export type JobScaleStatusResponse = z.infer<typeof JobScaleStatusResponseSchema>

export const JobStabilityRequestSchema = z
  .object({
    JobID: z.string().exactOptional(),
    JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
    Namespace: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
    Stable: z.boolean().exactOptional(),
  })
  .meta({ ref: 'JobStabilityRequest' })

export type JobStabilityRequest = z.infer<typeof JobStabilityRequestSchema>

export const JobStabilityResponseSchema = z
  .object({ Index: z.int().min(0).max(18446744073709552000).exactOptional() })
  .meta({ ref: 'JobStabilityResponse' })

export type JobStabilityResponse = z.infer<typeof JobStabilityResponseSchema>

export const JobValidateRequestSchema = z
  .object({
    Job: JobSchema.exactOptional(),
    Namespace: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
  })
  .meta({ ref: 'JobValidateRequest' })

export type JobValidateRequest = z.infer<typeof JobValidateRequestSchema>

export const JobValidateResponseSchema = z
  .object({
    DriverConfigValidated: z.boolean().exactOptional(),
    Error: z.string().exactOptional(),
    ValidationErrors: z.array(z.string()).exactOptional(),
    Warnings: z.string().exactOptional(),
  })
  .meta({ ref: 'JobValidateResponse' })

export type JobValidateResponse = z.infer<typeof JobValidateResponseSchema>

export const JobVersionsResponseSchema = z
  .object({
    Diffs: z.array(JobDiffSchema).exactOptional(),
    KnownLeader: z.boolean().exactOptional(),
    LastContact: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    NextToken: z.string().exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Versions: z.array(JobSchema).exactOptional(),
  })
  .meta({ ref: 'JobVersionsResponse' })

export type JobVersionsResponse = z.infer<typeof JobVersionsResponseSchema>

export const JobsParseRequestSchema = z
  .object({
    Canonicalize: z.boolean().exactOptional(),
    JobHCL: z.string().exactOptional(),
    hclv1: z.boolean().exactOptional(),
  })
  .meta({ ref: 'JobsParseRequest' })

export type JobsParseRequest = z.infer<typeof JobsParseRequestSchema>

export const SampledValueSchema = z
  .object({
    Count: z.int().exactOptional(),
    Labels: z.record(z.string(), z.string()).exactOptional(),
    Max: z.number().exactOptional(),
    Mean: z.number().exactOptional(),
    Min: z.number().exactOptional(),
    Name: z.string().exactOptional(),
    Rate: z.number().exactOptional(),
    Stddev: z.number().exactOptional(),
    Sum: z.number().exactOptional(),
  })
  .meta({ ref: 'SampledValue' })

export type SampledValue = z.infer<typeof SampledValueSchema>

export const PointValueSchema = z
  .object({ Name: z.string().exactOptional(), Points: z.array(z.float32()).exactOptional() })
  .meta({ ref: 'PointValue' })

export type PointValue = z.infer<typeof PointValueSchema>

export const MetricsSummarySchema = z
  .object({
    Counters: z.array(SampledValueSchema).exactOptional(),
    Gauges: z.array(GaugeValueSchema).exactOptional(),
    Points: z.array(PointValueSchema).exactOptional(),
    Samples: z.array(SampledValueSchema).exactOptional(),
    Timestamp: z.string().exactOptional(),
  })
  .meta({ ref: 'MetricsSummary' })

export type MetricsSummary = z.infer<typeof MetricsSummarySchema>

export const NamespaceCapabilitiesSchema = z
  .object({
    DisabledTaskDrivers: z.array(z.string()).exactOptional(),
    EnabledTaskDrivers: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'NamespaceCapabilities' })

export type NamespaceCapabilities = z.infer<typeof NamespaceCapabilitiesSchema>

export const NamespaceSchema = z
  .object({
    Capabilities: NamespaceCapabilitiesSchema.exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Description: z.string().exactOptional(),
    Meta: z.record(z.string(), z.string()).exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Name: z.string().exactOptional(),
    Quota: z.string().exactOptional(),
  })
  .meta({ ref: 'Namespace' })

export type Namespace = z.infer<typeof NamespaceSchema>

export const NodeEventSchema = z
  .object({
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Details: z.record(z.string(), z.string()).exactOptional(),
    Message: z.string().exactOptional(),
    Subsystem: z.string().exactOptional(),
    Timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'NodeEvent' })

export type NodeEvent = z.infer<typeof NodeEventSchema>

export const NodeCpuResourcesSchema = z
  .object({
    CpuShares: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ReservableCpuCores: z.array(z.int().min(0).max(65535)).exactOptional(),
    TotalCpuCores: z.int().min(0).max(65535).exactOptional(),
  })
  .meta({ ref: 'NodeCpuResources' })

export type NodeCpuResources = z.infer<typeof NodeCpuResourcesSchema>

export const NodeDeviceLocalitySchema = z
  .object({ PciBusID: z.string().exactOptional() })
  .meta({ ref: 'NodeDeviceLocality' })

export type NodeDeviceLocality = z.infer<typeof NodeDeviceLocalitySchema>

export const NodeDeviceSchema = z
  .object({
    HealthDescription: z.string().exactOptional(),
    Healthy: z.boolean().exactOptional(),
    ID: z.string().exactOptional(),
    Locality: NodeDeviceLocalitySchema.exactOptional(),
  })
  .meta({ ref: 'NodeDevice' })

export type NodeDevice = z.infer<typeof NodeDeviceSchema>

export const NodeDeviceResourceSchema = z
  .object({
    Attributes: z.record(z.string(), AttributeSchema).exactOptional(),
    Instances: z.array(NodeDeviceSchema).exactOptional(),
    Name: z.string().exactOptional(),
    Type: z.string().exactOptional(),
    Vendor: z.string().exactOptional(),
  })
  .meta({ ref: 'NodeDeviceResource' })

export type NodeDeviceResource = z.infer<typeof NodeDeviceResourceSchema>

export const NodeDiskResourcesSchema = z
  .object({
    DiskMB: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'NodeDiskResources' })

export type NodeDiskResources = z.infer<typeof NodeDiskResourcesSchema>

export const NodeMemoryResourcesSchema = z
  .object({
    MemoryMB: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'NodeMemoryResources' })

export type NodeMemoryResources = z.infer<typeof NodeMemoryResourcesSchema>

export const NodeResourcesSchema = z
  .object({
    Cpu: NodeCpuResourcesSchema.exactOptional(),
    Devices: z.array(NodeDeviceResourceSchema).exactOptional(),
    Disk: NodeDiskResourcesSchema.exactOptional(),
    MaxDynamicPort: z.int().exactOptional(),
    Memory: NodeMemoryResourcesSchema.exactOptional(),
    MinDynamicPort: z.int().exactOptional(),
    Networks: z.array(NetworkResourceSchema).exactOptional(),
  })
  .meta({ ref: 'NodeResources' })

export type NodeResources = z.infer<typeof NodeResourcesSchema>

export const NodeReservedCpuResourcesSchema = z
  .object({ CpuShares: z.int().min(0).max(18446744073709552000).exactOptional() })
  .meta({ ref: 'NodeReservedCpuResources' })

export type NodeReservedCpuResources = z.infer<typeof NodeReservedCpuResourcesSchema>

export const NodeReservedDiskResourcesSchema = z
  .object({ DiskMB: z.int().min(0).max(18446744073709552000).exactOptional() })
  .meta({ ref: 'NodeReservedDiskResources' })

export type NodeReservedDiskResources = z.infer<typeof NodeReservedDiskResourcesSchema>

export const NodeReservedMemoryResourcesSchema = z
  .object({ MemoryMB: z.int().min(0).max(18446744073709552000).exactOptional() })
  .meta({ ref: 'NodeReservedMemoryResources' })

export type NodeReservedMemoryResources = z.infer<typeof NodeReservedMemoryResourcesSchema>

export const NodeReservedNetworkResourcesSchema = z
  .object({ ReservedHostPorts: z.string().exactOptional() })
  .meta({ ref: 'NodeReservedNetworkResources' })

export type NodeReservedNetworkResources = z.infer<typeof NodeReservedNetworkResourcesSchema>

export const NodeReservedResourcesSchema = z
  .object({
    Cpu: NodeReservedCpuResourcesSchema.exactOptional(),
    Disk: NodeReservedDiskResourcesSchema.exactOptional(),
    Memory: NodeReservedMemoryResourcesSchema.exactOptional(),
    Networks: NodeReservedNetworkResourcesSchema.exactOptional(),
  })
  .meta({ ref: 'NodeReservedResources' })

export type NodeReservedResources = z.infer<typeof NodeReservedResourcesSchema>

export const NodeSchema = z
  .object({
    Attributes: z.record(z.string(), z.string()).exactOptional(),
    CSIControllerPlugins: z.record(z.string(), CSIInfoSchema).exactOptional(),
    CSINodePlugins: z.record(z.string(), CSIInfoSchema).exactOptional(),
    CgroupParent: z.string().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Datacenter: z.string().exactOptional(),
    Drain: z.boolean().exactOptional(),
    DrainStrategy: DrainStrategySchema.exactOptional(),
    Drivers: z.record(z.string(), DriverInfoSchema).exactOptional(),
    Events: z.array(NodeEventSchema).exactOptional(),
    HTTPAddr: z.string().exactOptional(),
    HostNetworks: z.record(z.string(), HostNetworkInfoSchema).exactOptional(),
    HostVolumes: z.record(z.string(), HostVolumeInfoSchema).exactOptional(),
    ID: z.string().exactOptional(),
    LastDrain: DrainMetadataSchema.exactOptional(),
    Links: z.record(z.string(), z.string()).exactOptional(),
    Meta: z.record(z.string(), z.string()).exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Name: z.string().exactOptional(),
    NodeClass: z.string().exactOptional(),
    NodeResources: NodeResourcesSchema.exactOptional(),
    Reserved: ResourcesSchema.exactOptional(),
    ReservedResources: NodeReservedResourcesSchema.exactOptional(),
    Resources: ResourcesSchema.exactOptional(),
    SchedulingEligibility: z.string().exactOptional(),
    Status: z.string().exactOptional(),
    StatusDescription: z.string().exactOptional(),
    StatusUpdatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    TLSEnabled: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Node' })

export type Node = z.infer<typeof NodeSchema>

export const NodeDrainUpdateResponseSchema = z
  .object({
    EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    EvalIDs: z.array(z.string()).exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    NodeModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'NodeDrainUpdateResponse' })

export type NodeDrainUpdateResponse = z.infer<typeof NodeDrainUpdateResponseSchema>

export const NodeEligibilityUpdateResponseSchema = z
  .object({
    EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    EvalIDs: z.array(z.string()).exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    NodeModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'NodeEligibilityUpdateResponse' })

export type NodeEligibilityUpdateResponse = z.infer<typeof NodeEligibilityUpdateResponseSchema>

export const NodeListStubSchema = z
  .object({
    Address: z.string().exactOptional(),
    Attributes: z.record(z.string(), z.string()).exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Datacenter: z.string().exactOptional(),
    Drain: z.boolean().exactOptional(),
    Drivers: z.record(z.string(), DriverInfoSchema).exactOptional(),
    ID: z.string().exactOptional(),
    LastDrain: DrainMetadataSchema.exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Name: z.string().exactOptional(),
    NodeClass: z.string().exactOptional(),
    NodeResources: NodeResourcesSchema.exactOptional(),
    ReservedResources: NodeReservedResourcesSchema.exactOptional(),
    SchedulingEligibility: z.string().exactOptional(),
    Status: z.string().exactOptional(),
    StatusDescription: z.string().exactOptional(),
    Version: z.string().exactOptional(),
  })
  .meta({ ref: 'NodeListStub' })

export type NodeListStub = z.infer<typeof NodeListStubSchema>

export const NodePurgeResponseSchema = z
  .object({
    EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    EvalIDs: z.array(z.string()).exactOptional(),
    NodeModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
  })
  .meta({ ref: 'NodePurgeResponse' })

export type NodePurgeResponse = z.infer<typeof NodePurgeResponseSchema>

export const NodeUpdateDrainRequestSchema = z
  .object({
    DrainSpec: DrainSpecSchema.exactOptional(),
    MarkEligible: z.boolean().exactOptional(),
    Meta: z.record(z.string(), z.string()).exactOptional(),
    NodeID: z.string().exactOptional(),
  })
  .meta({ ref: 'NodeUpdateDrainRequest' })

export type NodeUpdateDrainRequest = z.infer<typeof NodeUpdateDrainRequestSchema>

export const NodeUpdateEligibilityRequestSchema = z
  .object({ Eligibility: z.string().exactOptional(), NodeID: z.string().exactOptional() })
  .meta({ ref: 'NodeUpdateEligibilityRequest' })

export type NodeUpdateEligibilityRequest = z.infer<typeof NodeUpdateEligibilityRequestSchema>

export const OneTimeTokenSchema = z
  .object({
    AccessorID: z.string().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ExpiresAt: z.iso.datetime({ offset: true }).exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    OneTimeSecretID: z.string().exactOptional(),
  })
  .meta({ ref: 'OneTimeToken' })

export type OneTimeToken = z.infer<typeof OneTimeTokenSchema>

export const OneTimeTokenExchangeRequestSchema = z
  .object({ OneTimeSecretID: z.string().exactOptional() })
  .meta({ ref: 'OneTimeTokenExchangeRequest' })

export type OneTimeTokenExchangeRequest = z.infer<typeof OneTimeTokenExchangeRequestSchema>

export const ServerHealthSchema = z
  .object({
    Address: z.string().exactOptional(),
    Healthy: z.boolean().exactOptional(),
    ID: z.string().exactOptional(),
    LastContact: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    LastTerm: z.int().min(0).max(18446744073709552000).exactOptional(),
    Leader: z.boolean().exactOptional(),
    Name: z.string().exactOptional(),
    SerfStatus: z.string().exactOptional(),
    StableSince: z.iso.datetime({ offset: true }).exactOptional(),
    Version: z.string().exactOptional(),
    Voter: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ServerHealth' })

export type ServerHealth = z.infer<typeof ServerHealthSchema>

export const OperatorHealthReplySchema = z
  .object({
    FailureTolerance: z.int().exactOptional(),
    Healthy: z.boolean().exactOptional(),
    Servers: z.array(ServerHealthSchema).exactOptional(),
  })
  .meta({ ref: 'OperatorHealthReply' })

export type OperatorHealthReply = z.infer<typeof OperatorHealthReplySchema>

export const PeriodicForceResponseSchema = z
  .object({
    EvalCreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    EvalID: z.string().exactOptional(),
    Index: z.int().min(0).max(18446744073709552000).exactOptional(),
  })
  .meta({ ref: 'PeriodicForceResponse' })

export type PeriodicForceResponse = z.infer<typeof PeriodicForceResponseSchema>

export const PreemptionConfigSchema = z
  .object({
    BatchSchedulerEnabled: z.boolean().exactOptional(),
    ServiceSchedulerEnabled: z.boolean().exactOptional(),
    SysBatchSchedulerEnabled: z.boolean().exactOptional(),
    SystemSchedulerEnabled: z.boolean().exactOptional(),
  })
  .meta({ ref: 'PreemptionConfig' })

export type PreemptionConfig = z.infer<typeof PreemptionConfigSchema>

export const QuotaLimitSchema = z
  .object({
    Hash: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    RegionLimit: ResourcesSchema.exactOptional(),
    VariablesLimit: z.int().exactOptional(),
  })
  .meta({ ref: 'QuotaLimit' })

export type QuotaLimit = z.infer<typeof QuotaLimitSchema>

export const QuotaSpecSchema = z
  .object({
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Description: z.string().exactOptional(),
    Limits: z.array(QuotaLimitSchema).exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Name: z.string().exactOptional(),
  })
  .meta({ ref: 'QuotaSpec' })

export type QuotaSpec = z.infer<typeof QuotaSpecSchema>

export const QuotasSchema = z.any().meta({ ref: 'Quotas' })

export type Quotas = z.infer<typeof QuotasSchema>

export const RaftServerSchema = z
  .object({
    Address: z.string().exactOptional(),
    ID: z.string().exactOptional(),
    Leader: z.boolean().exactOptional(),
    Node: z.string().exactOptional(),
    RaftProtocol: z.string().exactOptional(),
    Voter: z.boolean().exactOptional(),
  })
  .meta({ ref: 'RaftServer' })

export type RaftServer = z.infer<typeof RaftServerSchema>

export const RaftConfigurationSchema = z
  .object({
    Index: z.int().min(0).max(18446744073709552000).exactOptional(),
    Servers: z.array(RaftServerSchema).exactOptional(),
  })
  .meta({ ref: 'RaftConfiguration' })

export type RaftConfiguration = z.infer<typeof RaftConfigurationSchema>

export const ScalingPolicyListStubSchema = z
  .object({
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Enabled: z.boolean().exactOptional(),
    ID: z.string().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Target: z.record(z.string(), z.string()).exactOptional(),
    Type: z.string().exactOptional(),
  })
  .meta({ ref: 'ScalingPolicyListStub' })

export type ScalingPolicyListStub = z.infer<typeof ScalingPolicyListStubSchema>

export const ScalingRequestSchema = z
  .object({
    Count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Error: z.boolean().exactOptional(),
    Message: z.string().exactOptional(),
    Meta: z.record(z.string(), z.any()).exactOptional(),
    Namespace: z.string().exactOptional(),
    PolicyOverride: z.boolean().exactOptional(),
    Region: z.string().exactOptional(),
    SecretID: z.string().exactOptional(),
    Target: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'ScalingRequest' })

export type ScalingRequest = z.infer<typeof ScalingRequestSchema>

export const SchedulerAlgorithmSchema = z.string().meta({ ref: 'SchedulerAlgorithm' })

export type SchedulerAlgorithm = z.infer<typeof SchedulerAlgorithmSchema>

export const SchedulerConfigurationSchema = z
  .object({
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    MemoryOversubscriptionEnabled: z.boolean().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    PauseEvalBroker: z.boolean().exactOptional(),
    PreemptionConfig: PreemptionConfigSchema.exactOptional(),
    RejectJobRegistration: z.boolean().exactOptional(),
    SchedulerAlgorithm: z.string().exactOptional(),
  })
  .meta({ ref: 'SchedulerConfiguration' })

export type SchedulerConfiguration = z.infer<typeof SchedulerConfigurationSchema>

export const SchedulerConfigurationResponseSchema = z
  .object({
    KnownLeader: z.boolean().exactOptional(),
    LastContact: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    NextToken: z.string().exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    SchedulerConfig: SchedulerConfigurationSchema.exactOptional(),
  })
  .meta({ ref: 'SchedulerConfigurationResponse' })

export type SchedulerConfigurationResponse = z.infer<typeof SchedulerConfigurationResponseSchema>

export const SchedulerSetConfigurationResponseSchema = z
  .object({
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Updated: z.boolean().exactOptional(),
  })
  .meta({ ref: 'SchedulerSetConfigurationResponse' })

export type SchedulerSetConfigurationResponse = z.infer<
  typeof SchedulerSetConfigurationResponseSchema
>

export const SearchRequestSchema = z
  .object({
    AllowStale: z.boolean().exactOptional(),
    AuthToken: z.string().exactOptional(),
    Context: z.string().exactOptional(),
    Filter: z.string().exactOptional(),
    Headers: z.record(z.string(), z.string()).exactOptional(),
    Namespace: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Params: z.record(z.string(), z.string()).exactOptional(),
    PerPage: z.int32().exactOptional(),
    Prefix: z.string().exactOptional(),
    Region: z.string().exactOptional(),
    Reverse: z.boolean().exactOptional(),
    WaitIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    WaitTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'SearchRequest' })

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const SearchResponseSchema = z
  .object({
    KnownLeader: z.boolean().exactOptional(),
    LastContact: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    LastIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Matches: z.record(z.string(), z.array(z.string())).exactOptional(),
    NextToken: z.string().exactOptional(),
    RequestTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Truncations: z.record(z.string(), z.boolean()).exactOptional(),
  })
  .meta({ ref: 'SearchResponse' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const ServiceRegistrationSchema = z
  .object({
    Address: z.string().exactOptional(),
    AllocID: z.string().exactOptional(),
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Datacenter: z.string().exactOptional(),
    ID: z.string().exactOptional(),
    JobID: z.string().exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    Namespace: z.string().exactOptional(),
    NodeID: z.string().exactOptional(),
    Port: z.int().exactOptional(),
    ServiceName: z.string().exactOptional(),
    Tags: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ServiceRegistration' })

export type ServiceRegistration = z.infer<typeof ServiceRegistrationSchema>

export const TimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Time' })

export type Time = z.infer<typeof TimeSchema>

export const VariableItemsSchema = z.record(z.string(), z.string()).meta({ ref: 'VariableItems' })

export type VariableItems = z.infer<typeof VariableItemsSchema>

export const VariableSchema = z
  .object({
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    CreateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Items: VariableItemsSchema.exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ModifyTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Namespace: z.string().exactOptional(),
    Path: z.string().exactOptional(),
  })
  .meta({ ref: 'Variable' })

export type Variable = z.infer<typeof VariableSchema>

export const VariableMetadataSchema = z
  .object({
    CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    CreateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
    ModifyTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Namespace: z.string().exactOptional(),
    Path: z.string().exactOptional(),
  })
  .meta({ ref: 'VariableMetadata' })

export type VariableMetadata = z.infer<typeof VariableMetadataSchema>

export const Float32Schema = z.float32().meta({ ref: 'float32' })

export type Float32 = z.infer<typeof Float32Schema>

export const Float64Schema = z.number().meta({ ref: 'float64' })

export type Float64 = z.infer<typeof Float64Schema>

export const IntSchema = z.int().meta({ ref: 'int' })

export type Int = z.infer<typeof IntSchema>

export const Int8Schema = z.int().min(-128).max(127).meta({ ref: 'int8' })

export type Int8 = z.infer<typeof Int8Schema>

export const Int32Schema = z.int32().meta({ ref: 'int32' })

export type Int32 = z.infer<typeof Int32Schema>

export const Int64Schema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({ ref: 'int64' })

export type Int64 = z.infer<typeof Int64Schema>

export const UintSchema = z.int().min(0).meta({ ref: 'uint' })

export type Uint = z.infer<typeof UintSchema>

export const Uint8Schema = z.int().min(0).max(255).meta({ ref: 'uint8' })

export type Uint8 = z.infer<typeof Uint8Schema>

export const Uint16Schema = z.int().min(0).max(65535).meta({ ref: 'uint16' })

export type Uint16 = z.infer<typeof Uint16Schema>

export const Uint64Schema = z.int().min(0).max(18446744073709552000).meta({ ref: 'uint64' })

export type Uint64 = z.infer<typeof Uint64Schema>

export const ACLPolicyNameParamParamsSchema = resolver(z.string())
export const ACLTokenAccessorParamParamsSchema = resolver(z.string())
export const AllParamParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const AllocIDParamParamsSchema = resolver(z.string())
export const AllocNoShutdownDelayParamParamsSchema = resolver(z.stringbool())
export const AllocationResourcesParamParamsSchema = resolver(z.stringbool())
export const AllocationsTasksStatesParamParamsSchema = resolver(z.stringbool())
export const DeploymentIDParamParamsSchema = resolver(z.string())
export const EvalIDParamParamsSchema = resolver(z.string())
export const IdempotencyTokenParamParamsSchema = resolver(z.string())
export const IndexHeaderParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const JobAllocationsParamParamsSchema = resolver(z.stringbool())
export const JobDiffsParamParamsSchema = resolver(z.stringbool())
export const JobGlobalParamParamsSchema = resolver(z.stringbool())
export const JobNameParamParamsSchema = resolver(z.string())
export const JobPurgeParamParamsSchema = resolver(z.stringbool())
export const MetricsFormatParamParamsSchema = resolver(z.string())
export const NamespaceNameParamParamsSchema = resolver(z.string())
export const NamespaceParamParamsSchema = resolver(z.string())
export const NextTokenParamParamsSchema = resolver(z.string())
export const NodeIdParamParamsSchema = resolver(z.string())
export const NodeResourcesParamParamsSchema = resolver(z.stringbool())
export const NomadTokenHeaderParamsSchema = resolver(z.string())
export const PerPageParamParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const PluginIDParamParamsSchema = resolver(z.string())
export const PrefixParamParamsSchema = resolver(z.string())
export const QuotaSpecNameParamParamsSchema = resolver(z.string())
export const RegionParamParamsSchema = resolver(z.string())
export const ScalingPolicyIDParamParamsSchema = resolver(z.string())
export const SnapshotIDParamParamsSchema = resolver(z.string())
export const StaleParamParamsSchema = resolver(z.string())
export const VariableCASParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const VariablePathParamsSchema = resolver(z.string())
export const VolumeActionParamParamsSchema = resolver(z.string())
export const VolumeForceParamParamsSchema = resolver(z.string())
export const VolumeIDParamParamsSchema = resolver(z.string())
export const VolumeNodeIDParamParamsSchema = resolver(z.string())
export const VolumeNodeParamParamsSchema = resolver(z.string())
export const VolumePluginIDParamParamsSchema = resolver(z.string())
export const VolumeTypeParamParamsSchema = resolver(z.string())
export const WaitParamParamsSchema = resolver(z.string())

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
      schema: resolver(z.int()),
    },
  },
}
export const CreateQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
  },
}
export const DeleteACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
  },
}
export const DeleteACLTokenResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
  },
}
export const DeleteNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
  },
}
export const DeleteVariableResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
  },
}
export const DeleteVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
  },
}
export const DetachOrDeleteVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const ForbiddenResponseResponse = { description: 'Forbidden' }
export const GetACLPoliciesResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(ACLPolicyListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetACLTokensResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(ACLTokenListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetAllocationServicesResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(ServiceRegistrationSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(AllocationListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetDeploymentAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(AllocationListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetDeploymentsResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(DeploymentSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetEvaluationAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(AllocationListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetEvaluationsResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(EvaluationSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetJobAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(AllocationListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetJobDeploymentsResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(DeploymentSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetJobEvaluationsResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(EvaluationSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetJobsResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(JobListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetNamespacesResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(NamespaceSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetNodeAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(AllocationListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetNodesResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(NodeListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetPluginCSIResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(CSIPluginSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetPluginsResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(CSIPluginListStubSchema)) } },
  description: '',
}
export const GetQuotaSpecResponseResponse = {
  content: { 'application/json': { schema: resolver(QuotaSpecSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetQuotasResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(z.any())) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetRegionsResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(z.string())) } },
  description: '',
}
export const GetScalingPoliciesResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(ScalingPolicyListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetStatusLeaderResponseResponse = {
  content: { 'application/json': { schema: resolver(z.string()) } },
  description: '',
}
export const GetStatusPeersResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(z.string())) } },
  description: '',
}
export const GetVariableResponseResponse = {
  content: { 'application/json': { schema: resolver(VariableSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetVariablesListResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(VariableMetadataSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const GetVolumesResponseResponse = {
  content: { 'application/json': { schema: resolver(z.array(CSIVolumeListStubSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
  },
}
export const PostACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
  },
}
export const PostNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
  },
}
export const PostQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
  },
}
export const PostVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
  },
}
export const PostVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const PutOperatorAutopilotConfigurationResponseResponse = {
  content: { 'application/json': { schema: resolver(z.boolean()) } },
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
      schema: resolver(z.int()),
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
      schema: resolver(z.int()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(z.boolean()),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(z.int()),
    },
  },
}
export const DefaultResponse = { description: '' }
