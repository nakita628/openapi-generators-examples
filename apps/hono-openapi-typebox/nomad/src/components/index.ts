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

export const JobACLSchema = Type.Object(
  {
    Group: Type.Optional(Type.String()),
    JobID: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    Task: Type.Optional(Type.String()),
  },
  { ref: 'JobACL' },
)

export type JobACL = Static<typeof JobACLSchema>

export const ACLPolicySchema = Type.Object(
  {
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Description: Type.Optional(Type.String()),
    JobACL: Type.Optional(JobACLSchema),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Name: Type.Optional(Type.String()),
    Rules: Type.Optional(Type.String()),
  },
  { ref: 'ACLPolicy' },
)

export type ACLPolicy = Static<typeof ACLPolicySchema>

export const ACLPolicyListStubSchema = Type.Object(
  {
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Description: Type.Optional(Type.String()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Name: Type.Optional(Type.String()),
  },
  { ref: 'ACLPolicyListStub' },
)

export type ACLPolicyListStub = Static<typeof ACLPolicyListStubSchema>

export const ACLTokenRoleLinkSchema = Type.Object(
  { ID: Type.Optional(Type.String()), Name: Type.Optional(Type.String()) },
  { ref: 'ACLTokenRoleLink' },
)

export type ACLTokenRoleLink = Static<typeof ACLTokenRoleLinkSchema>

export const ACLTokenSchema = Type.Object(
  {
    AccessorID: Type.Optional(Type.String()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    CreateTime: Type.Optional(Type.String({ format: 'date-time' })),
    ExpirationTTL: Type.Optional(Type.Integer()),
    ExpirationTime: Type.Optional(Type.String({ format: 'date-time' })),
    Global: Type.Optional(Type.Boolean()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Name: Type.Optional(Type.String()),
    Policies: Type.Optional(Type.Array(Type.String())),
    Roles: Type.Optional(Type.Array(ACLTokenRoleLinkSchema)),
    SecretID: Type.Optional(Type.String()),
    Type: Type.Optional(Type.String()),
  },
  { ref: 'ACLToken' },
)

export type ACLToken = Static<typeof ACLTokenSchema>

export const ACLTokenListStubSchema = Type.Object(
  {
    AccessorID: Type.Optional(Type.String()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    CreateTime: Type.Optional(Type.String({ format: 'date-time' })),
    Global: Type.Optional(Type.Boolean()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Name: Type.Optional(Type.String()),
    Policies: Type.Optional(Type.Array(Type.String())),
    Roles: Type.Optional(Type.Array(ACLTokenRoleLinkSchema)),
    Type: Type.Optional(Type.String()),
    expiration_time: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ACLTokenListStub' },
)

export type ACLTokenListStub = Static<typeof ACLTokenListStubSchema>

export const AffinitySchema = Type.Object(
  {
    LTarget: Type.Optional(Type.String()),
    Operand: Type.Optional(Type.String()),
    RTarget: Type.Optional(Type.String()),
    Weight: Type.Optional(Type.Integer({ minimum: -128, maximum: 127 })),
  },
  { ref: 'Affinity' },
)

export type Affinity = Static<typeof AffinitySchema>

export const AllocDeploymentStatusSchema = Type.Object(
  {
    Canary: Type.Optional(Type.Boolean()),
    Healthy: Type.Optional(Type.Boolean()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'AllocDeploymentStatus' },
)

export type AllocDeploymentStatus = Static<typeof AllocDeploymentStatusSchema>

export const AllocStopResponseSchema = Type.Object(
  {
    EvalID: Type.Optional(Type.String()),
    Index: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  },
  { ref: 'AllocStopResponse' },
)

export type AllocStopResponse = Static<typeof AllocStopResponseSchema>

export const AllocatedCpuResourcesSchema = Type.Object(
  { CpuShares: Type.Optional(Type.Integer()) },
  { ref: 'AllocatedCpuResources' },
)

export type AllocatedCpuResources = Static<typeof AllocatedCpuResourcesSchema>

export const AllocatedDeviceResourceSchema = Type.Object(
  {
    DeviceIDs: Type.Optional(Type.Array(Type.String())),
    Name: Type.Optional(Type.String()),
    Type: Type.Optional(Type.String()),
    Vendor: Type.Optional(Type.String()),
  },
  { ref: 'AllocatedDeviceResource' },
)

export type AllocatedDeviceResource = Static<typeof AllocatedDeviceResourceSchema>

export const AllocatedMemoryResourcesSchema = Type.Object(
  { MemoryMB: Type.Optional(Type.Integer()), MemoryMaxMB: Type.Optional(Type.Integer()) },
  { ref: 'AllocatedMemoryResources' },
)

export type AllocatedMemoryResources = Static<typeof AllocatedMemoryResourcesSchema>

export const DNSConfigSchema = Type.Object(
  {
    Options: Type.Optional(Type.Array(Type.String())),
    Searches: Type.Optional(Type.Array(Type.String())),
    Servers: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'DNSConfig' },
)

export type DNSConfig = Static<typeof DNSConfigSchema>

export const PortSchema = Type.Object(
  {
    HostNetwork: Type.Optional(Type.String()),
    Label: Type.Optional(Type.String()),
    To: Type.Optional(Type.Integer()),
    Value: Type.Optional(Type.Integer()),
  },
  { ref: 'Port' },
)

export type Port = Static<typeof PortSchema>

export const NetworkResourceSchema = Type.Object(
  {
    CIDR: Type.Optional(Type.String()),
    DNS: Type.Optional(DNSConfigSchema),
    Device: Type.Optional(Type.String()),
    DynamicPorts: Type.Optional(Type.Array(PortSchema)),
    Hostname: Type.Optional(Type.String()),
    IP: Type.Optional(Type.String()),
    MBits: Type.Optional(Type.Integer()),
    Mode: Type.Optional(Type.String()),
    ReservedPorts: Type.Optional(Type.Array(PortSchema)),
  },
  { ref: 'NetworkResource' },
)

export type NetworkResource = Static<typeof NetworkResourceSchema>

export const PortMappingSchema = Type.Object(
  {
    HostIP: Type.Optional(Type.String()),
    Label: Type.Optional(Type.String()),
    To: Type.Optional(Type.Integer()),
    Value: Type.Optional(Type.Integer()),
  },
  { ref: 'PortMapping' },
)

export type PortMapping = Static<typeof PortMappingSchema>

export const AllocatedSharedResourcesSchema = Type.Object(
  {
    DiskMB: Type.Optional(Type.Integer()),
    Networks: Type.Optional(Type.Array(NetworkResourceSchema)),
    Ports: Type.Optional(Type.Array(PortMappingSchema)),
  },
  { ref: 'AllocatedSharedResources' },
)

export type AllocatedSharedResources = Static<typeof AllocatedSharedResourcesSchema>

export const AllocatedTaskResourcesSchema = Type.Object(
  {
    Cpu: Type.Optional(AllocatedCpuResourcesSchema),
    Devices: Type.Optional(Type.Array(AllocatedDeviceResourceSchema)),
    Memory: Type.Optional(AllocatedMemoryResourcesSchema),
    Networks: Type.Optional(Type.Array(NetworkResourceSchema)),
  },
  { ref: 'AllocatedTaskResources' },
)

export type AllocatedTaskResources = Static<typeof AllocatedTaskResourcesSchema>

export const AllocatedResourcesSchema = Type.Object(
  {
    Shared: Type.Optional(AllocatedSharedResourcesSchema),
    Tasks: Type.Optional(Type.Record(Type.String(), AllocatedTaskResourcesSchema)),
  },
  { ref: 'AllocatedResources' },
)

export type AllocatedResources = Static<typeof AllocatedResourcesSchema>

export const DesiredTransitionSchema = Type.Object(
  { Migrate: Type.Optional(Type.Boolean()), Reschedule: Type.Optional(Type.Boolean()) },
  { ref: 'DesiredTransition' },
)

export type DesiredTransition = Static<typeof DesiredTransitionSchema>

export const ConstraintSchema = Type.Object(
  {
    LTarget: Type.Optional(Type.String()),
    Operand: Type.Optional(Type.String()),
    RTarget: Type.Optional(Type.String()),
  },
  { ref: 'Constraint' },
)

export type Constraint = Static<typeof ConstraintSchema>

export const MigrateStrategySchema = Type.Object(
  {
    HealthCheck: Type.Optional(Type.String()),
    HealthyDeadline: Type.Optional(Type.Integer()),
    MaxParallel: Type.Optional(Type.Integer()),
    MinHealthyTime: Type.Optional(Type.Integer()),
  },
  { ref: 'MigrateStrategy' },
)

export type MigrateStrategy = Static<typeof MigrateStrategySchema>

export const MultiregionRegionSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Datacenters: Type.Optional(Type.Array(Type.String())),
    Meta: Type.Optional(Type.Record(Type.String(), Type.String())),
    Name: Type.Optional(Type.String()),
  },
  { ref: 'MultiregionRegion' },
)

export type MultiregionRegion = Static<typeof MultiregionRegionSchema>

export const MultiregionStrategySchema = Type.Object(
  { MaxParallel: Type.Optional(Type.Integer()), OnFailure: Type.Optional(Type.String()) },
  { ref: 'MultiregionStrategy' },
)

export type MultiregionStrategy = Static<typeof MultiregionStrategySchema>

export const MultiregionSchema = Type.Object(
  {
    Regions: Type.Optional(Type.Array(MultiregionRegionSchema)),
    Strategy: Type.Optional(MultiregionStrategySchema),
  },
  { ref: 'Multiregion' },
)

export type Multiregion = Static<typeof MultiregionSchema>

export const ParameterizedJobConfigSchema = Type.Object(
  {
    MetaOptional: Type.Optional(Type.Array(Type.String())),
    MetaRequired: Type.Optional(Type.Array(Type.String())),
    Payload: Type.Optional(Type.String()),
  },
  { ref: 'ParameterizedJobConfig' },
)

export type ParameterizedJobConfig = Static<typeof ParameterizedJobConfigSchema>

export const PeriodicConfigSchema = Type.Object(
  {
    Enabled: Type.Optional(Type.Boolean()),
    ProhibitOverlap: Type.Optional(Type.Boolean()),
    Spec: Type.Optional(Type.String()),
    SpecType: Type.Optional(Type.String()),
    TimeZone: Type.Optional(Type.String()),
  },
  { ref: 'PeriodicConfig' },
)

export type PeriodicConfig = Static<typeof PeriodicConfigSchema>

export const ReschedulePolicySchema = Type.Object(
  {
    Attempts: Type.Optional(Type.Integer()),
    Delay: Type.Optional(Type.Integer()),
    DelayFunction: Type.Optional(Type.String()),
    Interval: Type.Optional(Type.Integer()),
    MaxDelay: Type.Optional(Type.Integer()),
    Unlimited: Type.Optional(Type.Boolean()),
  },
  { ref: 'ReschedulePolicy' },
)

export type ReschedulePolicy = Static<typeof ReschedulePolicySchema>

export const SpreadTargetSchema = Type.Object(
  {
    Percent: Type.Optional(Type.Integer({ minimum: 0, maximum: 255 })),
    Value: Type.Optional(Type.String()),
  },
  { ref: 'SpreadTarget' },
)

export type SpreadTarget = Static<typeof SpreadTargetSchema>

export const SpreadSchema = Type.Object(
  {
    Attribute: Type.Optional(Type.String()),
    SpreadTarget: Type.Optional(Type.Array(SpreadTargetSchema)),
    Weight: Type.Optional(Type.Integer({ minimum: -128, maximum: 127 })),
  },
  { ref: 'Spread' },
)

export type Spread = Static<typeof SpreadSchema>

export const ConsulSchema = Type.Object(
  { Namespace: Type.Optional(Type.String()) },
  { ref: 'Consul' },
)

export type Consul = Static<typeof ConsulSchema>

export const EphemeralDiskSchema = Type.Object(
  {
    Migrate: Type.Optional(Type.Boolean()),
    SizeMB: Type.Optional(Type.Integer()),
    Sticky: Type.Optional(Type.Boolean()),
  },
  { ref: 'EphemeralDisk' },
)

export type EphemeralDisk = Static<typeof EphemeralDiskSchema>

export const RestartPolicySchema = Type.Object(
  {
    Attempts: Type.Optional(Type.Integer()),
    Delay: Type.Optional(Type.Integer()),
    Interval: Type.Optional(Type.Integer()),
    Mode: Type.Optional(Type.String()),
  },
  { ref: 'RestartPolicy' },
)

export type RestartPolicy = Static<typeof RestartPolicySchema>

export const ScalingPolicySchema = Type.Object(
  {
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Enabled: Type.Optional(Type.Boolean()),
    ID: Type.Optional(Type.String()),
    Max: Type.Optional(Type.Integer()),
    Min: Type.Optional(Type.Integer()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Namespace: Type.Optional(Type.String()),
    Policy: Type.Optional(Type.Record(Type.String(), Type.Any())),
    Target: Type.Optional(Type.Record(Type.String(), Type.String())),
    Type: Type.Optional(Type.String()),
  },
  { ref: 'ScalingPolicy' },
)

export type ScalingPolicy = Static<typeof ScalingPolicySchema>

export const CheckRestartSchema = Type.Object(
  {
    Grace: Type.Optional(Type.Integer()),
    IgnoreWarnings: Type.Optional(Type.Boolean()),
    Limit: Type.Optional(Type.Integer()),
  },
  { ref: 'CheckRestart' },
)

export type CheckRestart = Static<typeof CheckRestartSchema>

export const ServiceCheckSchema = Type.Object(
  {
    AddressMode: Type.Optional(Type.String()),
    Advertise: Type.Optional(Type.String()),
    Args: Type.Optional(Type.Array(Type.String())),
    Body: Type.Optional(Type.String()),
    CheckRestart: Type.Optional(CheckRestartSchema),
    Command: Type.Optional(Type.String()),
    Expose: Type.Optional(Type.Boolean()),
    FailuresBeforeCritical: Type.Optional(Type.Integer()),
    GRPCService: Type.Optional(Type.String()),
    GRPCUseTLS: Type.Optional(Type.Boolean()),
    Header: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    InitialStatus: Type.Optional(Type.String()),
    Interval: Type.Optional(Type.Integer()),
    Method: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    OnUpdate: Type.Optional(Type.String()),
    Path: Type.Optional(Type.String()),
    PortLabel: Type.Optional(Type.String()),
    Protocol: Type.Optional(Type.String()),
    SuccessBeforePassing: Type.Optional(Type.Integer()),
    TLSSkipVerify: Type.Optional(Type.Boolean()),
    TaskName: Type.Optional(Type.String()),
    Timeout: Type.Optional(Type.Integer()),
    Type: Type.Optional(Type.String()),
  },
  { ref: 'ServiceCheck' },
)

export type ServiceCheck = Static<typeof ServiceCheckSchema>

export const ConsulIngressServiceSchema = Type.Object(
  { Hosts: Type.Optional(Type.Array(Type.String())), Name: Type.Optional(Type.String()) },
  { ref: 'ConsulIngressService' },
)

export type ConsulIngressService = Static<typeof ConsulIngressServiceSchema>

export const ConsulIngressListenerSchema = Type.Object(
  {
    Port: Type.Optional(Type.Integer()),
    Protocol: Type.Optional(Type.String()),
    Services: Type.Optional(Type.Array(ConsulIngressServiceSchema)),
  },
  { ref: 'ConsulIngressListener' },
)

export type ConsulIngressListener = Static<typeof ConsulIngressListenerSchema>

export const ConsulGatewayTLSConfigSchema = Type.Object(
  {
    CipherSuites: Type.Optional(Type.Array(Type.String())),
    Enabled: Type.Optional(Type.Boolean()),
    TLSMaxVersion: Type.Optional(Type.String()),
    TLSMinVersion: Type.Optional(Type.String()),
  },
  { ref: 'ConsulGatewayTLSConfig' },
)

export type ConsulGatewayTLSConfig = Static<typeof ConsulGatewayTLSConfigSchema>

export const ConsulIngressConfigEntrySchema = Type.Object(
  {
    Listeners: Type.Optional(Type.Array(ConsulIngressListenerSchema)),
    TLS: Type.Optional(ConsulGatewayTLSConfigSchema),
  },
  { ref: 'ConsulIngressConfigEntry' },
)

export type ConsulIngressConfigEntry = Static<typeof ConsulIngressConfigEntrySchema>

export const ConsulGatewayBindAddressSchema = Type.Object(
  {
    Address: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    Port: Type.Optional(Type.Integer()),
  },
  { ref: 'ConsulGatewayBindAddress' },
)

export type ConsulGatewayBindAddress = Static<typeof ConsulGatewayBindAddressSchema>

export const ConsulGatewayProxySchema = Type.Object(
  {
    Config: Type.Optional(Type.Record(Type.String(), Type.Any())),
    ConnectTimeout: Type.Optional(Type.Integer()),
    EnvoyDNSDiscoveryType: Type.Optional(Type.String()),
    EnvoyGatewayBindAddresses: Type.Optional(
      Type.Record(Type.String(), ConsulGatewayBindAddressSchema),
    ),
    EnvoyGatewayBindTaggedAddresses: Type.Optional(Type.Boolean()),
    EnvoyGatewayNoDefaultBind: Type.Optional(Type.Boolean()),
  },
  { ref: 'ConsulGatewayProxy' },
)

export type ConsulGatewayProxy = Static<typeof ConsulGatewayProxySchema>

export const ConsulLinkedServiceSchema = Type.Object(
  {
    CAFile: Type.Optional(Type.String()),
    CertFile: Type.Optional(Type.String()),
    KeyFile: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    SNI: Type.Optional(Type.String()),
  },
  { ref: 'ConsulLinkedService' },
)

export type ConsulLinkedService = Static<typeof ConsulLinkedServiceSchema>

export const ConsulTerminatingConfigEntrySchema = Type.Object(
  { Services: Type.Optional(Type.Array(ConsulLinkedServiceSchema)) },
  { ref: 'ConsulTerminatingConfigEntry' },
)

export type ConsulTerminatingConfigEntry = Static<typeof ConsulTerminatingConfigEntrySchema>

export const ConsulGatewaySchema = Type.Object(
  {
    Ingress: Type.Optional(ConsulIngressConfigEntrySchema),
    Mesh: Type.Optional(Type.Any()),
    Proxy: Type.Optional(ConsulGatewayProxySchema),
    Terminating: Type.Optional(ConsulTerminatingConfigEntrySchema),
  },
  { ref: 'ConsulGateway' },
)

export type ConsulGateway = Static<typeof ConsulGatewaySchema>

export const ConsulExposePathSchema = Type.Object(
  {
    ListenerPort: Type.Optional(Type.String()),
    LocalPathPort: Type.Optional(Type.Integer()),
    Path: Type.Optional(Type.String()),
    Protocol: Type.Optional(Type.String()),
  },
  { ref: 'ConsulExposePath' },
)

export type ConsulExposePath = Static<typeof ConsulExposePathSchema>

export const ConsulExposeConfigSchema = Type.Object(
  { Path: Type.Optional(Type.Array(ConsulExposePathSchema)) },
  { ref: 'ConsulExposeConfig' },
)

export type ConsulExposeConfig = Static<typeof ConsulExposeConfigSchema>

export const ConsulMeshGatewaySchema = Type.Object(
  { Mode: Type.Optional(Type.String()) },
  { ref: 'ConsulMeshGateway' },
)

export type ConsulMeshGateway = Static<typeof ConsulMeshGatewaySchema>

export const ConsulUpstreamSchema = Type.Object(
  {
    Datacenter: Type.Optional(Type.String()),
    DestinationName: Type.Optional(Type.String()),
    DestinationNamespace: Type.Optional(Type.String()),
    LocalBindAddress: Type.Optional(Type.String()),
    LocalBindPort: Type.Optional(Type.Integer()),
    MeshGateway: Type.Optional(ConsulMeshGatewaySchema),
  },
  { ref: 'ConsulUpstream' },
)

export type ConsulUpstream = Static<typeof ConsulUpstreamSchema>

export const ConsulProxySchema = Type.Object(
  {
    Config: Type.Optional(Type.Record(Type.String(), Type.Any())),
    ExposeConfig: Type.Optional(ConsulExposeConfigSchema),
    LocalServiceAddress: Type.Optional(Type.String()),
    LocalServicePort: Type.Optional(Type.Integer()),
    Upstreams: Type.Optional(Type.Array(ConsulUpstreamSchema)),
  },
  { ref: 'ConsulProxy' },
)

export type ConsulProxy = Static<typeof ConsulProxySchema>

export const ConsulSidecarServiceSchema = Type.Object(
  {
    DisableDefaultTCPCheck: Type.Optional(Type.Boolean()),
    Port: Type.Optional(Type.String()),
    Proxy: Type.Optional(ConsulProxySchema),
    Tags: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ConsulSidecarService' },
)

export type ConsulSidecarService = Static<typeof ConsulSidecarServiceSchema>

export const LogConfigSchema = Type.Object(
  { MaxFileSizeMB: Type.Optional(Type.Integer()), MaxFiles: Type.Optional(Type.Integer()) },
  { ref: 'LogConfig' },
)

export type LogConfig = Static<typeof LogConfigSchema>

export const RequestedDeviceSchema = Type.Object(
  {
    Affinities: Type.Optional(Type.Array(AffinitySchema)),
    Constraints: Type.Optional(Type.Array(ConstraintSchema)),
    Count: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Name: Type.Optional(Type.String()),
  },
  { ref: 'RequestedDevice' },
)

export type RequestedDevice = Static<typeof RequestedDeviceSchema>

export const ResourcesSchema = Type.Object(
  {
    CPU: Type.Optional(Type.Integer()),
    Cores: Type.Optional(Type.Integer()),
    Devices: Type.Optional(Type.Array(RequestedDeviceSchema)),
    DiskMB: Type.Optional(Type.Integer()),
    IOPS: Type.Optional(Type.Integer()),
    MemoryMB: Type.Optional(Type.Integer()),
    MemoryMaxMB: Type.Optional(Type.Integer()),
    Networks: Type.Optional(Type.Array(NetworkResourceSchema)),
  },
  { ref: 'Resources' },
)

export type Resources = Static<typeof ResourcesSchema>

export const SidecarTaskSchema = Type.Object(
  {
    Config: Type.Optional(Type.Record(Type.String(), Type.Any())),
    Driver: Type.Optional(Type.String()),
    Env: Type.Optional(Type.Record(Type.String(), Type.String())),
    KillSignal: Type.Optional(Type.String()),
    KillTimeout: Type.Optional(Type.Integer()),
    LogConfig: Type.Optional(LogConfigSchema),
    Meta: Type.Optional(Type.Record(Type.String(), Type.String())),
    Name: Type.Optional(Type.String()),
    Resources: Type.Optional(ResourcesSchema),
    ShutdownDelay: Type.Optional(Type.Integer()),
    User: Type.Optional(Type.String()),
  },
  { ref: 'SidecarTask' },
)

export type SidecarTask = Static<typeof SidecarTaskSchema>

export const ConsulConnectSchema = Type.Object(
  {
    Gateway: Type.Optional(ConsulGatewaySchema),
    Native: Type.Optional(Type.Boolean()),
    SidecarService: Type.Optional(ConsulSidecarServiceSchema),
    SidecarTask: Type.Optional(SidecarTaskSchema),
  },
  { ref: 'ConsulConnect' },
)

export type ConsulConnect = Static<typeof ConsulConnectSchema>

export const ServiceSchema = Type.Object(
  {
    Address: Type.Optional(Type.String()),
    AddressMode: Type.Optional(Type.String()),
    CanaryMeta: Type.Optional(Type.Record(Type.String(), Type.String())),
    CanaryTags: Type.Optional(Type.Array(Type.String())),
    CheckRestart: Type.Optional(CheckRestartSchema),
    Checks: Type.Optional(Type.Array(ServiceCheckSchema)),
    Connect: Type.Optional(ConsulConnectSchema),
    EnableTagOverride: Type.Optional(Type.Boolean()),
    Meta: Type.Optional(Type.Record(Type.String(), Type.String())),
    Name: Type.Optional(Type.String()),
    OnUpdate: Type.Optional(Type.String()),
    PortLabel: Type.Optional(Type.String()),
    Provider: Type.Optional(Type.String()),
    TaggedAddresses: Type.Optional(Type.Record(Type.String(), Type.String())),
    Tags: Type.Optional(Type.Array(Type.String())),
    TaskName: Type.Optional(Type.String()),
  },
  { ref: 'Service' },
)

export type Service = Static<typeof ServiceSchema>

export const TaskArtifactSchema = Type.Object(
  {
    GetterHeaders: Type.Optional(Type.Record(Type.String(), Type.String())),
    GetterMode: Type.Optional(Type.String()),
    GetterOptions: Type.Optional(Type.Record(Type.String(), Type.String())),
    GetterSource: Type.Optional(Type.String()),
    RelativeDest: Type.Optional(Type.String()),
  },
  { ref: 'TaskArtifact' },
)

export type TaskArtifact = Static<typeof TaskArtifactSchema>

export const TaskCSIPluginConfigSchema = Type.Object(
  {
    HealthTimeout: Type.Optional(Type.Integer()),
    ID: Type.Optional(Type.String()),
    MountDir: Type.Optional(Type.String()),
    StagePublishBaseDir: Type.Optional(Type.String()),
    Type: Type.Optional(Type.String()),
  },
  { ref: 'TaskCSIPluginConfig' },
)

export type TaskCSIPluginConfig = Static<typeof TaskCSIPluginConfigSchema>

export const DispatchPayloadConfigSchema = Type.Object(
  { File: Type.Optional(Type.String()) },
  { ref: 'DispatchPayloadConfig' },
)

export type DispatchPayloadConfig = Static<typeof DispatchPayloadConfigSchema>

export const TaskLifecycleSchema = Type.Object(
  { Hook: Type.Optional(Type.String()), Sidecar: Type.Optional(Type.Boolean()) },
  { ref: 'TaskLifecycle' },
)

export type TaskLifecycle = Static<typeof TaskLifecycleSchema>

export const ChangeScriptSchema = Type.Object(
  {
    Args: Type.Optional(Type.Array(Type.String())),
    Command: Type.Optional(Type.String()),
    FailOnError: Type.Optional(Type.Boolean()),
    Timeout: Type.Optional(Type.Integer()),
  },
  { ref: 'ChangeScript' },
)

export type ChangeScript = Static<typeof ChangeScriptSchema>

export const WaitConfigSchema = Type.Object(
  { Max: Type.Optional(Type.Integer()), Min: Type.Optional(Type.Integer()) },
  { ref: 'WaitConfig' },
)

export type WaitConfig = Static<typeof WaitConfigSchema>

export const TemplateSchema = Type.Object(
  {
    ChangeMode: Type.Optional(Type.String()),
    ChangeScript: Type.Optional(ChangeScriptSchema),
    ChangeSignal: Type.Optional(Type.String()),
    DestPath: Type.Optional(Type.String()),
    EmbeddedTmpl: Type.Optional(Type.String()),
    Envvars: Type.Optional(Type.Boolean()),
    Gid: Type.Optional(Type.Integer()),
    LeftDelim: Type.Optional(Type.String()),
    Perms: Type.Optional(Type.String()),
    RightDelim: Type.Optional(Type.String()),
    SourcePath: Type.Optional(Type.String()),
    Splay: Type.Optional(Type.Integer()),
    Uid: Type.Optional(Type.Integer()),
    VaultGrace: Type.Optional(Type.Integer()),
    Wait: Type.Optional(WaitConfigSchema),
  },
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const VaultSchema = Type.Object(
  {
    ChangeMode: Type.Optional(Type.String()),
    ChangeSignal: Type.Optional(Type.String()),
    Env: Type.Optional(Type.Boolean()),
    Namespace: Type.Optional(Type.String()),
    Policies: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Vault' },
)

export type Vault = Static<typeof VaultSchema>

export const VolumeMountSchema = Type.Object(
  {
    Destination: Type.Optional(Type.String()),
    PropagationMode: Type.Optional(Type.String()),
    ReadOnly: Type.Optional(Type.Boolean()),
    Volume: Type.Optional(Type.String()),
  },
  { ref: 'VolumeMount' },
)

export type VolumeMount = Static<typeof VolumeMountSchema>

export const TaskSchema = Type.Object(
  {
    Affinities: Type.Optional(Type.Array(AffinitySchema)),
    Artifacts: Type.Optional(Type.Array(TaskArtifactSchema)),
    CSIPluginConfig: Type.Optional(TaskCSIPluginConfigSchema),
    Config: Type.Optional(Type.Record(Type.String(), Type.Any())),
    Constraints: Type.Optional(Type.Array(ConstraintSchema)),
    DispatchPayload: Type.Optional(DispatchPayloadConfigSchema),
    Driver: Type.Optional(Type.String()),
    Env: Type.Optional(Type.Record(Type.String(), Type.String())),
    KillSignal: Type.Optional(Type.String()),
    KillTimeout: Type.Optional(Type.Integer()),
    Kind: Type.Optional(Type.String()),
    Leader: Type.Optional(Type.Boolean()),
    Lifecycle: Type.Optional(TaskLifecycleSchema),
    LogConfig: Type.Optional(LogConfigSchema),
    Meta: Type.Optional(Type.Record(Type.String(), Type.String())),
    Name: Type.Optional(Type.String()),
    Resources: Type.Optional(ResourcesSchema),
    RestartPolicy: Type.Optional(RestartPolicySchema),
    ScalingPolicies: Type.Optional(Type.Array(ScalingPolicySchema)),
    Services: Type.Optional(Type.Array(ServiceSchema)),
    ShutdownDelay: Type.Optional(Type.Integer()),
    Templates: Type.Optional(Type.Array(TemplateSchema)),
    User: Type.Optional(Type.String()),
    Vault: Type.Optional(VaultSchema),
    VolumeMounts: Type.Optional(Type.Array(VolumeMountSchema)),
  },
  { ref: 'Task' },
)

export type Task = Static<typeof TaskSchema>

export const UpdateStrategySchema = Type.Object(
  {
    AutoPromote: Type.Optional(Type.Boolean()),
    AutoRevert: Type.Optional(Type.Boolean()),
    Canary: Type.Optional(Type.Integer()),
    HealthCheck: Type.Optional(Type.String()),
    HealthyDeadline: Type.Optional(Type.Integer()),
    MaxParallel: Type.Optional(Type.Integer()),
    MinHealthyTime: Type.Optional(Type.Integer()),
    ProgressDeadline: Type.Optional(Type.Integer()),
    Stagger: Type.Optional(Type.Integer()),
  },
  { ref: 'UpdateStrategy' },
)

export type UpdateStrategy = Static<typeof UpdateStrategySchema>

export const CSIMountOptionsSchema = Type.Object(
  { FSType: Type.Optional(Type.String()), MountFlags: Type.Optional(Type.Array(Type.String())) },
  { ref: 'CSIMountOptions' },
)

export type CSIMountOptions = Static<typeof CSIMountOptionsSchema>

export const VolumeRequestSchema = Type.Object(
  {
    AccessMode: Type.Optional(Type.String()),
    AttachmentMode: Type.Optional(Type.String()),
    MountOptions: Type.Optional(CSIMountOptionsSchema),
    Name: Type.Optional(Type.String()),
    PerAlloc: Type.Optional(Type.Boolean()),
    ReadOnly: Type.Optional(Type.Boolean()),
    Source: Type.Optional(Type.String()),
    Type: Type.Optional(Type.String()),
  },
  { ref: 'VolumeRequest' },
)

export type VolumeRequest = Static<typeof VolumeRequestSchema>

export const TaskGroupSchema = Type.Object(
  {
    Affinities: Type.Optional(Type.Array(AffinitySchema)),
    Constraints: Type.Optional(Type.Array(ConstraintSchema)),
    Consul: Type.Optional(ConsulSchema),
    Count: Type.Optional(Type.Integer()),
    EphemeralDisk: Type.Optional(EphemeralDiskSchema),
    MaxClientDisconnect: Type.Optional(Type.Integer()),
    Meta: Type.Optional(Type.Record(Type.String(), Type.String())),
    Migrate: Type.Optional(MigrateStrategySchema),
    Name: Type.Optional(Type.String()),
    Networks: Type.Optional(Type.Array(NetworkResourceSchema)),
    ReschedulePolicy: Type.Optional(ReschedulePolicySchema),
    RestartPolicy: Type.Optional(RestartPolicySchema),
    Scaling: Type.Optional(ScalingPolicySchema),
    Services: Type.Optional(Type.Array(ServiceSchema)),
    ShutdownDelay: Type.Optional(Type.Integer()),
    Spreads: Type.Optional(Type.Array(SpreadSchema)),
    StopAfterClientDisconnect: Type.Optional(Type.Integer()),
    Tasks: Type.Optional(Type.Array(TaskSchema)),
    Update: Type.Optional(UpdateStrategySchema),
    Volumes: Type.Optional(Type.Record(Type.String(), VolumeRequestSchema)),
  },
  { ref: 'TaskGroup' },
)

export type TaskGroup = Static<typeof TaskGroupSchema>

export const JobSchema = Type.Object(
  {
    Affinities: Type.Optional(Type.Array(AffinitySchema)),
    AllAtOnce: Type.Optional(Type.Boolean()),
    Constraints: Type.Optional(Type.Array(ConstraintSchema)),
    ConsulNamespace: Type.Optional(Type.String()),
    ConsulToken: Type.Optional(Type.String()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Datacenters: Type.Optional(Type.Array(Type.String())),
    DispatchIdempotencyToken: Type.Optional(Type.String()),
    Dispatched: Type.Optional(Type.Boolean()),
    ID: Type.Optional(Type.String()),
    JobModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Meta: Type.Optional(Type.Record(Type.String(), Type.String())),
    Migrate: Type.Optional(MigrateStrategySchema),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Multiregion: Type.Optional(MultiregionSchema),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    NomadTokenID: Type.Optional(Type.String()),
    ParameterizedJob: Type.Optional(ParameterizedJobConfigSchema),
    ParentID: Type.Optional(Type.String()),
    Payload: Type.Optional(Type.String()),
    Periodic: Type.Optional(PeriodicConfigSchema),
    Priority: Type.Optional(Type.Integer()),
    Region: Type.Optional(Type.String()),
    Reschedule: Type.Optional(ReschedulePolicySchema),
    Spreads: Type.Optional(Type.Array(SpreadSchema)),
    Stable: Type.Optional(Type.Boolean()),
    Status: Type.Optional(Type.String()),
    StatusDescription: Type.Optional(Type.String()),
    Stop: Type.Optional(Type.Boolean()),
    SubmitTime: Type.Optional(Type.Integer()),
    TaskGroups: Type.Optional(Type.Array(TaskGroupSchema)),
    Type: Type.Optional(Type.String()),
    Update: Type.Optional(UpdateStrategySchema),
    VaultNamespace: Type.Optional(Type.String()),
    VaultToken: Type.Optional(Type.String()),
    Version: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  },
  { ref: 'Job' },
)

export type Job = Static<typeof JobSchema>

export const NodeScoreMetaSchema = Type.Object(
  {
    NodeID: Type.Optional(Type.String()),
    NormScore: Type.Optional(Type.Number()),
    Scores: Type.Optional(Type.Record(Type.String(), Type.Number())),
  },
  { ref: 'NodeScoreMeta' },
)

export type NodeScoreMeta = Static<typeof NodeScoreMetaSchema>

export const AllocationMetricSchema = Type.Object(
  {
    AllocationTime: Type.Optional(Type.Integer()),
    ClassExhausted: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    ClassFiltered: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    CoalescedFailures: Type.Optional(Type.Integer()),
    ConstraintFiltered: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    DimensionExhausted: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    NodesAvailable: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    NodesEvaluated: Type.Optional(Type.Integer()),
    NodesExhausted: Type.Optional(Type.Integer()),
    NodesFiltered: Type.Optional(Type.Integer()),
    QuotaExhausted: Type.Optional(Type.Array(Type.String())),
    ResourcesExhausted: Type.Optional(Type.Record(Type.String(), ResourcesSchema)),
    ScoreMetaData: Type.Optional(Type.Array(NodeScoreMetaSchema)),
    Scores: Type.Optional(Type.Record(Type.String(), Type.Number())),
  },
  { ref: 'AllocationMetric' },
)

export type AllocationMetric = Static<typeof AllocationMetricSchema>

export const RescheduleEventSchema = Type.Object(
  {
    PrevAllocID: Type.Optional(Type.String()),
    PrevNodeID: Type.Optional(Type.String()),
    RescheduleTime: Type.Optional(Type.Integer()),
  },
  { ref: 'RescheduleEvent' },
)

export type RescheduleEvent = Static<typeof RescheduleEventSchema>

export const RescheduleTrackerSchema = Type.Object(
  { Events: Type.Optional(Type.Array(RescheduleEventSchema)) },
  { ref: 'RescheduleTracker' },
)

export type RescheduleTracker = Static<typeof RescheduleTrackerSchema>

export const TaskEventSchema = Type.Object(
  {
    Details: Type.Optional(Type.Record(Type.String(), Type.String())),
    DiskLimit: Type.Optional(Type.Integer()),
    DiskSize: Type.Optional(Type.Integer()),
    DisplayMessage: Type.Optional(Type.String()),
    DownloadError: Type.Optional(Type.String()),
    DriverError: Type.Optional(Type.String()),
    DriverMessage: Type.Optional(Type.String()),
    ExitCode: Type.Optional(Type.Integer()),
    FailedSibling: Type.Optional(Type.String()),
    FailsTask: Type.Optional(Type.Boolean()),
    GenericSource: Type.Optional(Type.String()),
    KillError: Type.Optional(Type.String()),
    KillReason: Type.Optional(Type.String()),
    KillTimeout: Type.Optional(Type.Integer()),
    Message: Type.Optional(Type.String()),
    RestartReason: Type.Optional(Type.String()),
    SetupError: Type.Optional(Type.String()),
    Signal: Type.Optional(Type.Integer()),
    StartDelay: Type.Optional(Type.Integer()),
    TaskSignal: Type.Optional(Type.String()),
    TaskSignalReason: Type.Optional(Type.String()),
    Time: Type.Optional(Type.Integer()),
    Type: Type.Optional(Type.String()),
    ValidationError: Type.Optional(Type.String()),
    VaultError: Type.Optional(Type.String()),
  },
  { ref: 'TaskEvent' },
)

export type TaskEvent = Static<typeof TaskEventSchema>

export const TaskHandleSchema = Type.Object(
  { DriverState: Type.Optional(Type.String()), Version: Type.Optional(Type.Integer()) },
  { ref: 'TaskHandle' },
)

export type TaskHandle = Static<typeof TaskHandleSchema>

export const TaskStateSchema = Type.Object(
  {
    Events: Type.Optional(Type.Array(TaskEventSchema)),
    Failed: Type.Optional(Type.Boolean()),
    FinishedAt: Type.Optional(Type.String({ format: 'date-time' })),
    LastRestart: Type.Optional(Type.String({ format: 'date-time' })),
    Restarts: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    StartedAt: Type.Optional(Type.String({ format: 'date-time' })),
    State: Type.Optional(Type.String()),
    TaskHandle: Type.Optional(TaskHandleSchema),
  },
  { ref: 'TaskState' },
)

export type TaskState = Static<typeof TaskStateSchema>

export const AllocationSchema = Type.Object(
  {
    AllocModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    AllocatedResources: Type.Optional(AllocatedResourcesSchema),
    ClientDescription: Type.Optional(Type.String()),
    ClientStatus: Type.Optional(Type.String()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    CreateTime: Type.Optional(Type.Integer()),
    DeploymentID: Type.Optional(Type.String()),
    DeploymentStatus: Type.Optional(AllocDeploymentStatusSchema),
    DesiredDescription: Type.Optional(Type.String()),
    DesiredStatus: Type.Optional(Type.String()),
    DesiredTransition: Type.Optional(DesiredTransitionSchema),
    EvalID: Type.Optional(Type.String()),
    FollowupEvalID: Type.Optional(Type.String()),
    ID: Type.Optional(Type.String()),
    Job: Type.Optional(JobSchema),
    JobID: Type.Optional(Type.String()),
    Metrics: Type.Optional(AllocationMetricSchema),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ModifyTime: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    NextAllocation: Type.Optional(Type.String()),
    NodeID: Type.Optional(Type.String()),
    NodeName: Type.Optional(Type.String()),
    PreemptedAllocations: Type.Optional(Type.Array(Type.String())),
    PreemptedByAllocation: Type.Optional(Type.String()),
    PreviousAllocation: Type.Optional(Type.String()),
    RescheduleTracker: Type.Optional(RescheduleTrackerSchema),
    Resources: Type.Optional(ResourcesSchema),
    Services: Type.Optional(Type.Record(Type.String(), Type.String())),
    TaskGroup: Type.Optional(Type.String()),
    TaskResources: Type.Optional(Type.Record(Type.String(), ResourcesSchema)),
    TaskStates: Type.Optional(Type.Record(Type.String(), TaskStateSchema)),
  },
  { ref: 'Allocation' },
)

export type Allocation = Static<typeof AllocationSchema>

export const AllocationListStubSchema = Type.Object(
  {
    AllocatedResources: Type.Optional(AllocatedResourcesSchema),
    ClientDescription: Type.Optional(Type.String()),
    ClientStatus: Type.Optional(Type.String()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    CreateTime: Type.Optional(Type.Integer()),
    DeploymentStatus: Type.Optional(AllocDeploymentStatusSchema),
    DesiredDescription: Type.Optional(Type.String()),
    DesiredStatus: Type.Optional(Type.String()),
    EvalID: Type.Optional(Type.String()),
    FollowupEvalID: Type.Optional(Type.String()),
    ID: Type.Optional(Type.String()),
    JobID: Type.Optional(Type.String()),
    JobType: Type.Optional(Type.String()),
    JobVersion: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ModifyTime: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    NodeID: Type.Optional(Type.String()),
    NodeName: Type.Optional(Type.String()),
    PreemptedAllocations: Type.Optional(Type.Array(Type.String())),
    PreemptedByAllocation: Type.Optional(Type.String()),
    RescheduleTracker: Type.Optional(RescheduleTrackerSchema),
    TaskGroup: Type.Optional(Type.String()),
    TaskStates: Type.Optional(Type.Record(Type.String(), TaskStateSchema)),
  },
  { ref: 'AllocationListStub' },
)

export type AllocationListStub = Static<typeof AllocationListStubSchema>

export const AttributeSchema = Type.Object(
  {
    Bool: Type.Optional(Type.Boolean()),
    Float: Type.Optional(Type.Number()),
    Int: Type.Optional(Type.Integer()),
    String: Type.Optional(Type.String()),
    Unit: Type.Optional(Type.String()),
  },
  { ref: 'Attribute' },
)

export type Attribute = Static<typeof AttributeSchema>

export const AutopilotConfigurationSchema = Type.Object(
  {
    CleanupDeadServers: Type.Optional(Type.Boolean()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    DisableUpgradeMigration: Type.Optional(Type.Boolean()),
    EnableCustomUpgrades: Type.Optional(Type.Boolean()),
    EnableRedundancyZones: Type.Optional(Type.Boolean()),
    LastContactThreshold: Type.Optional(Type.String()),
    MaxTrailingLogs: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    MinQuorum: Type.Optional(Type.Integer({ minimum: 0 })),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ServerStabilizationTime: Type.Optional(Type.String()),
  },
  { ref: 'AutopilotConfiguration' },
)

export type AutopilotConfiguration = Static<typeof AutopilotConfigurationSchema>

export const CSIControllerInfoSchema = Type.Object(
  {
    SupportsAttachDetach: Type.Optional(Type.Boolean()),
    SupportsClone: Type.Optional(Type.Boolean()),
    SupportsCondition: Type.Optional(Type.Boolean()),
    SupportsCreateDelete: Type.Optional(Type.Boolean()),
    SupportsCreateDeleteSnapshot: Type.Optional(Type.Boolean()),
    SupportsExpand: Type.Optional(Type.Boolean()),
    SupportsGet: Type.Optional(Type.Boolean()),
    SupportsGetCapacity: Type.Optional(Type.Boolean()),
    SupportsListSnapshots: Type.Optional(Type.Boolean()),
    SupportsListVolumes: Type.Optional(Type.Boolean()),
    SupportsListVolumesAttachedNodes: Type.Optional(Type.Boolean()),
    SupportsReadOnlyAttach: Type.Optional(Type.Boolean()),
  },
  { ref: 'CSIControllerInfo' },
)

export type CSIControllerInfo = Static<typeof CSIControllerInfoSchema>

export const CSITopologySchema = Type.Object(
  { Segments: Type.Optional(Type.Record(Type.String(), Type.String())) },
  { ref: 'CSITopology' },
)

export type CSITopology = Static<typeof CSITopologySchema>

export const CSINodeInfoSchema = Type.Object(
  {
    AccessibleTopology: Type.Optional(CSITopologySchema),
    ID: Type.Optional(Type.String()),
    MaxVolumes: Type.Optional(Type.Integer()),
    RequiresNodeStageVolume: Type.Optional(Type.Boolean()),
    SupportsCondition: Type.Optional(Type.Boolean()),
    SupportsExpand: Type.Optional(Type.Boolean()),
    SupportsStats: Type.Optional(Type.Boolean()),
  },
  { ref: 'CSINodeInfo' },
)

export type CSINodeInfo = Static<typeof CSINodeInfoSchema>

export const CSIInfoSchema = Type.Object(
  {
    AllocID: Type.Optional(Type.String()),
    ControllerInfo: Type.Optional(CSIControllerInfoSchema),
    HealthDescription: Type.Optional(Type.String()),
    Healthy: Type.Optional(Type.Boolean()),
    NodeInfo: Type.Optional(CSINodeInfoSchema),
    PluginID: Type.Optional(Type.String()),
    RequiresControllerPlugin: Type.Optional(Type.Boolean()),
    RequiresTopologies: Type.Optional(Type.Boolean()),
    UpdateTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'CSIInfo' },
)

export type CSIInfo = Static<typeof CSIInfoSchema>

export const CSIPluginSchema = Type.Object(
  {
    Allocations: Type.Optional(Type.Array(AllocationListStubSchema)),
    ControllerRequired: Type.Optional(Type.Boolean()),
    Controllers: Type.Optional(Type.Record(Type.String(), CSIInfoSchema)),
    ControllersExpected: Type.Optional(Type.Integer()),
    ControllersHealthy: Type.Optional(Type.Integer()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ID: Type.Optional(Type.String()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Nodes: Type.Optional(Type.Record(Type.String(), CSIInfoSchema)),
    NodesExpected: Type.Optional(Type.Integer()),
    NodesHealthy: Type.Optional(Type.Integer()),
    Provider: Type.Optional(Type.String()),
    Version: Type.Optional(Type.String()),
  },
  { ref: 'CSIPlugin' },
)

export type CSIPlugin = Static<typeof CSIPluginSchema>

export const CSIPluginListStubSchema = Type.Object(
  {
    ControllerRequired: Type.Optional(Type.Boolean()),
    ControllersExpected: Type.Optional(Type.Integer()),
    ControllersHealthy: Type.Optional(Type.Integer()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ID: Type.Optional(Type.String()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    NodesExpected: Type.Optional(Type.Integer()),
    NodesHealthy: Type.Optional(Type.Integer()),
    Provider: Type.Optional(Type.String()),
  },
  { ref: 'CSIPluginListStub' },
)

export type CSIPluginListStub = Static<typeof CSIPluginListStubSchema>

export const CSIPluginTypeSchema = Type.String({ ref: 'CSIPluginType' })

export type CSIPluginType = Static<typeof CSIPluginTypeSchema>

export const CSISecretsSchema = Type.Record(Type.String(), Type.String(), { ref: 'CSISecrets' })

export type CSISecrets = Static<typeof CSISecretsSchema>

export const CSISnapshotSchema = Type.Object(
  {
    CreateTime: Type.Optional(Type.Integer()),
    ExternalSourceVolumeID: Type.Optional(Type.String()),
    ID: Type.Optional(Type.String()),
    IsReady: Type.Optional(Type.Boolean()),
    Name: Type.Optional(Type.String()),
    Parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
    PluginID: Type.Optional(Type.String()),
    Secrets: Type.Optional(CSISecretsSchema),
    SizeBytes: Type.Optional(Type.Integer()),
    SourceVolumeID: Type.Optional(Type.String()),
  },
  { ref: 'CSISnapshot' },
)

export type CSISnapshot = Static<typeof CSISnapshotSchema>

export const CSISnapshotCreateRequestSchema = Type.Object(
  {
    Namespace: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
    Snapshots: Type.Optional(Type.Array(CSISnapshotSchema)),
  },
  { ref: 'CSISnapshotCreateRequest' },
)

export type CSISnapshotCreateRequest = Static<typeof CSISnapshotCreateRequestSchema>

export const CSISnapshotCreateResponseSchema = Type.Object(
  {
    KnownLeader: Type.Optional(Type.Boolean()),
    LastContact: Type.Optional(Type.Integer()),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    NextToken: Type.Optional(Type.String()),
    RequestTime: Type.Optional(Type.Integer()),
    Snapshots: Type.Optional(Type.Array(CSISnapshotSchema)),
  },
  { ref: 'CSISnapshotCreateResponse' },
)

export type CSISnapshotCreateResponse = Static<typeof CSISnapshotCreateResponseSchema>

export const CSISnapshotListResponseSchema = Type.Object(
  {
    KnownLeader: Type.Optional(Type.Boolean()),
    LastContact: Type.Optional(Type.Integer()),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    NextToken: Type.Optional(Type.String()),
    RequestTime: Type.Optional(Type.Integer()),
    Snapshots: Type.Optional(Type.Array(CSISnapshotSchema)),
  },
  { ref: 'CSISnapshotListResponse' },
)

export type CSISnapshotListResponse = Static<typeof CSISnapshotListResponseSchema>

export const CSITopologyRequestSchema = Type.Object(
  {
    Preferred: Type.Optional(Type.Array(CSITopologySchema)),
    Required: Type.Optional(Type.Array(CSITopologySchema)),
  },
  { ref: 'CSITopologyRequest' },
)

export type CSITopologyRequest = Static<typeof CSITopologyRequestSchema>

export const CSIVolumeCapabilitySchema = Type.Object(
  { AccessMode: Type.Optional(Type.String()), AttachmentMode: Type.Optional(Type.String()) },
  { ref: 'CSIVolumeCapability' },
)

export type CSIVolumeCapability = Static<typeof CSIVolumeCapabilitySchema>

export const CSIVolumeSchema = Type.Object(
  {
    AccessMode: Type.Optional(Type.String()),
    Allocations: Type.Optional(Type.Array(AllocationListStubSchema)),
    AttachmentMode: Type.Optional(Type.String()),
    Capacity: Type.Optional(Type.Integer()),
    CloneID: Type.Optional(Type.String()),
    Context: Type.Optional(Type.Record(Type.String(), Type.String())),
    ControllerRequired: Type.Optional(Type.Boolean()),
    ControllersExpected: Type.Optional(Type.Integer()),
    ControllersHealthy: Type.Optional(Type.Integer()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ExternalID: Type.Optional(Type.String()),
    ID: Type.Optional(Type.String()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    MountOptions: Type.Optional(CSIMountOptionsSchema),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    NodesExpected: Type.Optional(Type.Integer()),
    NodesHealthy: Type.Optional(Type.Integer()),
    Parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
    PluginID: Type.Optional(Type.String()),
    Provider: Type.Optional(Type.String()),
    ProviderVersion: Type.Optional(Type.String()),
    ReadAllocs: Type.Optional(Type.Record(Type.String(), AllocationSchema)),
    RequestedCapabilities: Type.Optional(Type.Array(CSIVolumeCapabilitySchema)),
    RequestedCapacityMax: Type.Optional(Type.Integer()),
    RequestedCapacityMin: Type.Optional(Type.Integer()),
    RequestedTopologies: Type.Optional(CSITopologyRequestSchema),
    ResourceExhausted: Type.Optional(Type.String({ format: 'date-time' })),
    Schedulable: Type.Optional(Type.Boolean()),
    Secrets: Type.Optional(CSISecretsSchema),
    SnapshotID: Type.Optional(Type.String()),
    Topologies: Type.Optional(Type.Array(CSITopologySchema)),
    WriteAllocs: Type.Optional(Type.Record(Type.String(), AllocationSchema)),
  },
  { ref: 'CSIVolume' },
)

export type CSIVolume = Static<typeof CSIVolumeSchema>

export const CSIVolumeAccessModeSchema = Type.String({ ref: 'CSIVolumeAccessMode' })

export type CSIVolumeAccessMode = Static<typeof CSIVolumeAccessModeSchema>

export const CSIVolumeAttachmentModeSchema = Type.String({ ref: 'CSIVolumeAttachmentMode' })

export type CSIVolumeAttachmentMode = Static<typeof CSIVolumeAttachmentModeSchema>

export const CSIVolumeCreateRequestSchema = Type.Object(
  {
    Namespace: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
    Volumes: Type.Optional(Type.Array(CSIVolumeSchema)),
  },
  { ref: 'CSIVolumeCreateRequest' },
)

export type CSIVolumeCreateRequest = Static<typeof CSIVolumeCreateRequestSchema>

export const CSIVolumeExternalStubSchema = Type.Object(
  {
    CapacityBytes: Type.Optional(Type.Integer()),
    CloneID: Type.Optional(Type.String()),
    ExternalID: Type.Optional(Type.String()),
    IsAbnormal: Type.Optional(Type.Boolean()),
    PublishedExternalNodeIDs: Type.Optional(Type.Array(Type.String())),
    SnapshotID: Type.Optional(Type.String()),
    Status: Type.Optional(Type.String()),
    VolumeContext: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'CSIVolumeExternalStub' },
)

export type CSIVolumeExternalStub = Static<typeof CSIVolumeExternalStubSchema>

export const CSIVolumeListExternalResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(Type.String()),
    Volumes: Type.Optional(Type.Array(CSIVolumeExternalStubSchema)),
  },
  { ref: 'CSIVolumeListExternalResponse' },
)

export type CSIVolumeListExternalResponse = Static<typeof CSIVolumeListExternalResponseSchema>

export const CSIVolumeListStubSchema = Type.Object(
  {
    AccessMode: Type.Optional(Type.String()),
    AttachmentMode: Type.Optional(Type.String()),
    ControllerRequired: Type.Optional(Type.Boolean()),
    ControllersExpected: Type.Optional(Type.Integer()),
    ControllersHealthy: Type.Optional(Type.Integer()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    CurrentReaders: Type.Optional(Type.Integer()),
    CurrentWriters: Type.Optional(Type.Integer()),
    ExternalID: Type.Optional(Type.String()),
    ID: Type.Optional(Type.String()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    NodesExpected: Type.Optional(Type.Integer()),
    NodesHealthy: Type.Optional(Type.Integer()),
    PluginID: Type.Optional(Type.String()),
    Provider: Type.Optional(Type.String()),
    ResourceExhausted: Type.Optional(Type.String({ format: 'date-time' })),
    Schedulable: Type.Optional(Type.Boolean()),
    Topologies: Type.Optional(Type.Array(CSITopologySchema)),
  },
  { ref: 'CSIVolumeListStub' },
)

export type CSIVolumeListStub = Static<typeof CSIVolumeListStubSchema>

export const CSIVolumeRegisterRequestSchema = Type.Object(
  {
    Namespace: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
    Volumes: Type.Optional(Type.Array(CSIVolumeSchema)),
  },
  { ref: 'CSIVolumeRegisterRequest' },
)

export type CSIVolumeRegisterRequest = Static<typeof CSIVolumeRegisterRequestSchema>

export const ConsulMeshConfigEntrySchema = Type.Any({ ref: 'ConsulMeshConfigEntry' })

export type ConsulMeshConfigEntry = Static<typeof ConsulMeshConfigEntrySchema>

export const ContextSchema = Type.String({ ref: 'Context' })

export type Context = Static<typeof ContextSchema>

export const DeploymentStateSchema = Type.Object(
  {
    AutoRevert: Type.Optional(Type.Boolean()),
    DesiredCanaries: Type.Optional(Type.Integer()),
    DesiredTotal: Type.Optional(Type.Integer()),
    HealthyAllocs: Type.Optional(Type.Integer()),
    PlacedAllocs: Type.Optional(Type.Integer()),
    PlacedCanaries: Type.Optional(Type.Array(Type.String())),
    ProgressDeadline: Type.Optional(Type.Integer()),
    Promoted: Type.Optional(Type.Boolean()),
    RequireProgressBy: Type.Optional(Type.String({ format: 'date-time' })),
    UnhealthyAllocs: Type.Optional(Type.Integer()),
  },
  { ref: 'DeploymentState' },
)

export type DeploymentState = Static<typeof DeploymentStateSchema>

export const DeploymentSchema = Type.Object(
  {
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ID: Type.Optional(Type.String()),
    IsMultiregion: Type.Optional(Type.Boolean()),
    JobCreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    JobID: Type.Optional(Type.String()),
    JobModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    JobSpecModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    JobVersion: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Namespace: Type.Optional(Type.String()),
    Status: Type.Optional(Type.String()),
    StatusDescription: Type.Optional(Type.String()),
    TaskGroups: Type.Optional(Type.Record(Type.String(), DeploymentStateSchema)),
  },
  { ref: 'Deployment' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const DeploymentAllocHealthRequestSchema = Type.Object(
  {
    DeploymentID: Type.Optional(Type.String()),
    HealthyAllocationIDs: Type.Optional(Type.Array(Type.String())),
    Namespace: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
    UnhealthyAllocationIDs: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'DeploymentAllocHealthRequest' },
)

export type DeploymentAllocHealthRequest = Static<typeof DeploymentAllocHealthRequestSchema>

export const DeploymentPauseRequestSchema = Type.Object(
  {
    DeploymentID: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    Pause: Type.Optional(Type.Boolean()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
  },
  { ref: 'DeploymentPauseRequest' },
)

export type DeploymentPauseRequest = Static<typeof DeploymentPauseRequestSchema>

export const DeploymentPromoteRequestSchema = Type.Object(
  {
    All: Type.Optional(Type.Boolean()),
    DeploymentID: Type.Optional(Type.String()),
    Groups: Type.Optional(Type.Array(Type.String())),
    Namespace: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
  },
  { ref: 'DeploymentPromoteRequest' },
)

export type DeploymentPromoteRequest = Static<typeof DeploymentPromoteRequestSchema>

export const DeploymentUnblockRequestSchema = Type.Object(
  {
    DeploymentID: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
  },
  { ref: 'DeploymentUnblockRequest' },
)

export type DeploymentUnblockRequest = Static<typeof DeploymentUnblockRequestSchema>

export const DeploymentUpdateResponseSchema = Type.Object(
  {
    DeploymentModifyIndex: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 18446744073709552000 }),
    ),
    EvalCreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    EvalID: Type.Optional(Type.String()),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    RequestTime: Type.Optional(Type.Integer()),
    RevertedJobVersion: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  },
  { ref: 'DeploymentUpdateResponse' },
)

export type DeploymentUpdateResponse = Static<typeof DeploymentUpdateResponseSchema>

export const DesiredUpdatesSchema = Type.Object(
  {
    Canary: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    DestructiveUpdate: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Ignore: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    InPlaceUpdate: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Migrate: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Place: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Preemptions: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Stop: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  },
  { ref: 'DesiredUpdates' },
)

export type DesiredUpdates = Static<typeof DesiredUpdatesSchema>

export const DrainMetadataSchema = Type.Object(
  {
    AccessorID: Type.Optional(Type.String()),
    Meta: Type.Optional(Type.Record(Type.String(), Type.String())),
    StartedAt: Type.Optional(Type.String({ format: 'date-time' })),
    Status: Type.Optional(Type.String()),
    UpdatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'DrainMetadata' },
)

export type DrainMetadata = Static<typeof DrainMetadataSchema>

export const DrainSpecSchema = Type.Object(
  { Deadline: Type.Optional(Type.Integer()), IgnoreSystemJobs: Type.Optional(Type.Boolean()) },
  { ref: 'DrainSpec' },
)

export type DrainSpec = Static<typeof DrainSpecSchema>

export const DrainStatusSchema = Type.String({ ref: 'DrainStatus' })

export type DrainStatus = Static<typeof DrainStatusSchema>

export const DrainStrategySchema = Type.Object(
  {
    Deadline: Type.Optional(Type.Integer()),
    ForceDeadline: Type.Optional(Type.String({ format: 'date-time' })),
    IgnoreSystemJobs: Type.Optional(Type.Boolean()),
    StartedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'DrainStrategy' },
)

export type DrainStrategy = Static<typeof DrainStrategySchema>

export const DriverInfoSchema = Type.Object(
  {
    Attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    Detected: Type.Optional(Type.Boolean()),
    HealthDescription: Type.Optional(Type.String()),
    Healthy: Type.Optional(Type.Boolean()),
    UpdateTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'DriverInfo' },
)

export type DriverInfo = Static<typeof DriverInfoSchema>

export const DurationSchema = Type.Integer({ ref: 'Duration' })

export type Duration = Static<typeof DurationSchema>

export const EvalOptionsSchema = Type.Object(
  { ForceReschedule: Type.Optional(Type.Boolean()) },
  { ref: 'EvalOptions' },
)

export type EvalOptions = Static<typeof EvalOptionsSchema>

export const EvaluationStubSchema = Type.Object(
  {
    BlockedEval: Type.Optional(Type.String()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    CreateTime: Type.Optional(Type.Integer()),
    DeploymentID: Type.Optional(Type.String()),
    ID: Type.Optional(Type.String()),
    JobID: Type.Optional(Type.String()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ModifyTime: Type.Optional(Type.Integer()),
    Namespace: Type.Optional(Type.String()),
    NextEval: Type.Optional(Type.String()),
    NodeID: Type.Optional(Type.String()),
    PreviousEval: Type.Optional(Type.String()),
    Priority: Type.Optional(Type.Integer()),
    Status: Type.Optional(Type.String()),
    StatusDescription: Type.Optional(Type.String()),
    TriggeredBy: Type.Optional(Type.String()),
    Type: Type.Optional(Type.String()),
    WaitUntil: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'EvaluationStub' },
)

export type EvaluationStub = Static<typeof EvaluationStubSchema>

export const EvaluationSchema = Type.Object(
  {
    AnnotatePlan: Type.Optional(Type.Boolean()),
    BlockedEval: Type.Optional(Type.String()),
    ClassEligibility: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    CreateTime: Type.Optional(Type.Integer()),
    DeploymentID: Type.Optional(Type.String()),
    EscapedComputedClass: Type.Optional(Type.Boolean()),
    FailedTGAllocs: Type.Optional(Type.Record(Type.String(), AllocationMetricSchema)),
    ID: Type.Optional(Type.String()),
    JobID: Type.Optional(Type.String()),
    JobModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ModifyTime: Type.Optional(Type.Integer()),
    Namespace: Type.Optional(Type.String()),
    NextEval: Type.Optional(Type.String()),
    NodeID: Type.Optional(Type.String()),
    NodeModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    PreviousEval: Type.Optional(Type.String()),
    Priority: Type.Optional(Type.Integer()),
    QueuedAllocations: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    QuotaLimitReached: Type.Optional(Type.String()),
    RelatedEvals: Type.Optional(Type.Array(EvaluationStubSchema)),
    SnapshotIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Status: Type.Optional(Type.String()),
    StatusDescription: Type.Optional(Type.String()),
    TriggeredBy: Type.Optional(Type.String()),
    Type: Type.Optional(Type.String()),
    Wait: Type.Optional(Type.Integer()),
    WaitUntil: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Evaluation' },
)

export type Evaluation = Static<typeof EvaluationSchema>

export const FieldDiffSchema = Type.Object(
  {
    Annotations: Type.Optional(Type.Array(Type.String())),
    Name: Type.Optional(Type.String()),
    New: Type.Optional(Type.String()),
    Old: Type.Optional(Type.String()),
    Type: Type.Optional(Type.String()),
  },
  { ref: 'FieldDiff' },
)

export type FieldDiff = Static<typeof FieldDiffSchema>

export const FuzzyMatchSchema = Type.Object(
  { ID: Type.Optional(Type.String()), Scope: Type.Optional(Type.Array(Type.String())) },
  { ref: 'FuzzyMatch' },
)

export type FuzzyMatch = Static<typeof FuzzyMatchSchema>

export const FuzzySearchRequestSchema = Type.Object(
  {
    AllowStale: Type.Optional(Type.Boolean()),
    AuthToken: Type.Optional(Type.String()),
    Context: Type.Optional(Type.String()),
    Filter: Type.Optional(Type.String()),
    Headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    Namespace: Type.Optional(Type.String()),
    NextToken: Type.Optional(Type.String()),
    Params: Type.Optional(Type.Record(Type.String(), Type.String())),
    PerPage: Type.Optional(Type.Integer()),
    Prefix: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    Reverse: Type.Optional(Type.Boolean()),
    Text: Type.Optional(Type.String()),
    WaitIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    WaitTime: Type.Optional(Type.Integer()),
  },
  { ref: 'FuzzySearchRequest' },
)

export type FuzzySearchRequest = Static<typeof FuzzySearchRequestSchema>

export const FuzzySearchResponseSchema = Type.Object(
  {
    KnownLeader: Type.Optional(Type.Boolean()),
    LastContact: Type.Optional(Type.Integer()),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Matches: Type.Optional(Type.Record(Type.String(), Type.Array(FuzzyMatchSchema))),
    NextToken: Type.Optional(Type.String()),
    RequestTime: Type.Optional(Type.Integer()),
    Truncations: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
  },
  { ref: 'FuzzySearchResponse' },
)

export type FuzzySearchResponse = Static<typeof FuzzySearchResponseSchema>

export const GaugeValueSchema = Type.Object(
  {
    Labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    Name: Type.Optional(Type.String()),
    Value: Type.Optional(Type.Number()),
  },
  { ref: 'GaugeValue' },
)

export type GaugeValue = Static<typeof GaugeValueSchema>

export const HostNetworkInfoSchema = Type.Object(
  {
    CIDR: Type.Optional(Type.String()),
    Interface: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    ReservedPorts: Type.Optional(Type.String()),
  },
  { ref: 'HostNetworkInfo' },
)

export type HostNetworkInfo = Static<typeof HostNetworkInfoSchema>

export const HostVolumeInfoSchema = Type.Object(
  { Path: Type.Optional(Type.String()), ReadOnly: Type.Optional(Type.Boolean()) },
  { ref: 'HostVolumeInfo' },
)

export type HostVolumeInfo = Static<typeof HostVolumeInfoSchema>

export const JobChildrenSummarySchema = Type.Object(
  {
    Dead: Type.Optional(Type.Integer()),
    Pending: Type.Optional(Type.Integer()),
    Running: Type.Optional(Type.Integer()),
  },
  { ref: 'JobChildrenSummary' },
)

export type JobChildrenSummary = Static<typeof JobChildrenSummarySchema>

export const JobDeregisterResponseSchema = Type.Object(
  {
    EvalCreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    EvalID: Type.Optional(Type.String()),
    JobModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    KnownLeader: Type.Optional(Type.Boolean()),
    LastContact: Type.Optional(Type.Integer()),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    NextToken: Type.Optional(Type.String()),
    RequestTime: Type.Optional(Type.Integer()),
  },
  { ref: 'JobDeregisterResponse' },
)

export type JobDeregisterResponse = Static<typeof JobDeregisterResponseSchema>

export const ObjectDiffSchema = Type.Cyclic(
  {
    ObjectDiffSchema: Type.Object({
      Fields: Type.Optional(Type.Array(FieldDiffSchema)),
      Name: Type.Optional(Type.String()),
      Objects: Type.Optional(Type.Array(Type.Ref('ObjectDiffSchema'))),
      Type: Type.Optional(Type.String()),
    }),
  },
  'ObjectDiffSchema',
  { ref: 'ObjectDiff' },
)

export type ObjectDiff = Static<typeof ObjectDiffSchema>

export const TaskDiffSchema = Type.Object(
  {
    Annotations: Type.Optional(Type.Array(Type.String())),
    Fields: Type.Optional(Type.Array(FieldDiffSchema)),
    Name: Type.Optional(Type.String()),
    Objects: Type.Optional(Type.Array(ObjectDiffSchema)),
    Type: Type.Optional(Type.String()),
  },
  { ref: 'TaskDiff' },
)

export type TaskDiff = Static<typeof TaskDiffSchema>

export const TaskGroupDiffSchema = Type.Object(
  {
    Fields: Type.Optional(Type.Array(FieldDiffSchema)),
    Name: Type.Optional(Type.String()),
    Objects: Type.Optional(Type.Array(ObjectDiffSchema)),
    Tasks: Type.Optional(Type.Array(TaskDiffSchema)),
    Type: Type.Optional(Type.String()),
    Updates: Type.Optional(
      Type.Record(Type.String(), Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ),
  },
  { ref: 'TaskGroupDiff' },
)

export type TaskGroupDiff = Static<typeof TaskGroupDiffSchema>

export const JobDiffSchema = Type.Object(
  {
    Fields: Type.Optional(Type.Array(FieldDiffSchema)),
    ID: Type.Optional(Type.String()),
    Objects: Type.Optional(Type.Array(ObjectDiffSchema)),
    TaskGroups: Type.Optional(Type.Array(TaskGroupDiffSchema)),
    Type: Type.Optional(Type.String()),
  },
  { ref: 'JobDiff' },
)

export type JobDiff = Static<typeof JobDiffSchema>

export const JobDispatchRequestSchema = Type.Object(
  {
    JobID: Type.Optional(Type.String()),
    Meta: Type.Optional(Type.Record(Type.String(), Type.String())),
    Payload: Type.Optional(Type.String()),
  },
  { ref: 'JobDispatchRequest' },
)

export type JobDispatchRequest = Static<typeof JobDispatchRequestSchema>

export const JobDispatchResponseSchema = Type.Object(
  {
    DispatchedJobID: Type.Optional(Type.String()),
    EvalCreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    EvalID: Type.Optional(Type.String()),
    JobCreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    RequestTime: Type.Optional(Type.Integer()),
  },
  { ref: 'JobDispatchResponse' },
)

export type JobDispatchResponse = Static<typeof JobDispatchResponseSchema>

export const JobEvaluateRequestSchema = Type.Object(
  {
    EvalOptions: Type.Optional(EvalOptionsSchema),
    JobID: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
  },
  { ref: 'JobEvaluateRequest' },
)

export type JobEvaluateRequest = Static<typeof JobEvaluateRequestSchema>

export const TaskGroupSummarySchema = Type.Object(
  {
    Complete: Type.Optional(Type.Integer()),
    Failed: Type.Optional(Type.Integer()),
    Lost: Type.Optional(Type.Integer()),
    Queued: Type.Optional(Type.Integer()),
    Running: Type.Optional(Type.Integer()),
    Starting: Type.Optional(Type.Integer()),
    Unknown: Type.Optional(Type.Integer()),
  },
  { ref: 'TaskGroupSummary' },
)

export type TaskGroupSummary = Static<typeof TaskGroupSummarySchema>

export const JobSummarySchema = Type.Object(
  {
    Children: Type.Optional(JobChildrenSummarySchema),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    JobID: Type.Optional(Type.String()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Namespace: Type.Optional(Type.String()),
    Summary: Type.Optional(Type.Record(Type.String(), TaskGroupSummarySchema)),
  },
  { ref: 'JobSummary' },
)

export type JobSummary = Static<typeof JobSummarySchema>

export const JobListStubSchema = Type.Object(
  {
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Datacenters: Type.Optional(Type.Array(Type.String())),
    ID: Type.Optional(Type.String()),
    JobModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    JobSummary: Type.Optional(JobSummarySchema),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    ParameterizedJob: Type.Optional(Type.Boolean()),
    ParentID: Type.Optional(Type.String()),
    Periodic: Type.Optional(Type.Boolean()),
    Priority: Type.Optional(Type.Integer()),
    Status: Type.Optional(Type.String()),
    StatusDescription: Type.Optional(Type.String()),
    Stop: Type.Optional(Type.Boolean()),
    SubmitTime: Type.Optional(Type.Integer()),
    Type: Type.Optional(Type.String()),
  },
  { ref: 'JobListStub' },
)

export type JobListStub = Static<typeof JobListStubSchema>

export const JobPlanRequestSchema = Type.Object(
  {
    Diff: Type.Optional(Type.Boolean()),
    Job: Type.Optional(JobSchema),
    Namespace: Type.Optional(Type.String()),
    PolicyOverride: Type.Optional(Type.Boolean()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
  },
  { ref: 'JobPlanRequest' },
)

export type JobPlanRequest = Static<typeof JobPlanRequestSchema>

export const PlanAnnotationsSchema = Type.Object(
  {
    DesiredTGUpdates: Type.Optional(Type.Record(Type.String(), DesiredUpdatesSchema)),
    PreemptedAllocs: Type.Optional(Type.Array(AllocationListStubSchema)),
  },
  { ref: 'PlanAnnotations' },
)

export type PlanAnnotations = Static<typeof PlanAnnotationsSchema>

export const JobPlanResponseSchema = Type.Object(
  {
    Annotations: Type.Optional(PlanAnnotationsSchema),
    CreatedEvals: Type.Optional(Type.Array(EvaluationSchema)),
    Diff: Type.Optional(JobDiffSchema),
    FailedTGAllocs: Type.Optional(Type.Record(Type.String(), AllocationMetricSchema)),
    JobModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    NextPeriodicLaunch: Type.Optional(Type.String({ format: 'date-time' })),
    Warnings: Type.Optional(Type.String()),
  },
  { ref: 'JobPlanResponse' },
)

export type JobPlanResponse = Static<typeof JobPlanResponseSchema>

export const JobRegisterRequestSchema = Type.Object(
  {
    EnforceIndex: Type.Optional(Type.Boolean()),
    EvalPriority: Type.Optional(Type.Integer()),
    Job: Type.Optional(JobSchema),
    JobModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Namespace: Type.Optional(Type.String()),
    PolicyOverride: Type.Optional(Type.Boolean()),
    PreserveCounts: Type.Optional(Type.Boolean()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
  },
  { ref: 'JobRegisterRequest' },
)

export type JobRegisterRequest = Static<typeof JobRegisterRequestSchema>

export const JobRegisterResponseSchema = Type.Object(
  {
    EvalCreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    EvalID: Type.Optional(Type.String()),
    JobModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    KnownLeader: Type.Optional(Type.Boolean()),
    LastContact: Type.Optional(Type.Integer()),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    NextToken: Type.Optional(Type.String()),
    RequestTime: Type.Optional(Type.Integer()),
    Warnings: Type.Optional(Type.String()),
  },
  { ref: 'JobRegisterResponse' },
)

export type JobRegisterResponse = Static<typeof JobRegisterResponseSchema>

export const JobRevertRequestSchema = Type.Object(
  {
    ConsulToken: Type.Optional(Type.String()),
    EnforcePriorVersion: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    JobID: Type.Optional(Type.String()),
    JobVersion: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Namespace: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
    VaultToken: Type.Optional(Type.String()),
  },
  { ref: 'JobRevertRequest' },
)

export type JobRevertRequest = Static<typeof JobRevertRequestSchema>

export const ScalingEventSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Error: Type.Optional(Type.Boolean()),
    EvalID: Type.Optional(Type.String()),
    Message: Type.Optional(Type.String()),
    Meta: Type.Optional(Type.Record(Type.String(), Type.Any())),
    PreviousCount: Type.Optional(Type.Integer()),
    Time: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  },
  { ref: 'ScalingEvent' },
)

export type ScalingEvent = Static<typeof ScalingEventSchema>

export const TaskGroupScaleStatusSchema = Type.Object(
  {
    Desired: Type.Optional(Type.Integer()),
    Events: Type.Optional(Type.Array(ScalingEventSchema)),
    Healthy: Type.Optional(Type.Integer()),
    Placed: Type.Optional(Type.Integer()),
    Running: Type.Optional(Type.Integer()),
    Unhealthy: Type.Optional(Type.Integer()),
  },
  { ref: 'TaskGroupScaleStatus' },
)

export type TaskGroupScaleStatus = Static<typeof TaskGroupScaleStatusSchema>

export const JobScaleStatusResponseSchema = Type.Object(
  {
    JobCreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    JobID: Type.Optional(Type.String()),
    JobModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    JobStopped: Type.Optional(Type.Boolean()),
    Namespace: Type.Optional(Type.String()),
    TaskGroups: Type.Optional(Type.Record(Type.String(), TaskGroupScaleStatusSchema)),
  },
  { ref: 'JobScaleStatusResponse' },
)

export type JobScaleStatusResponse = Static<typeof JobScaleStatusResponseSchema>

export const JobStabilityRequestSchema = Type.Object(
  {
    JobID: Type.Optional(Type.String()),
    JobVersion: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Namespace: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
    Stable: Type.Optional(Type.Boolean()),
  },
  { ref: 'JobStabilityRequest' },
)

export type JobStabilityRequest = Static<typeof JobStabilityRequestSchema>

export const JobStabilityResponseSchema = Type.Object(
  { Index: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })) },
  { ref: 'JobStabilityResponse' },
)

export type JobStabilityResponse = Static<typeof JobStabilityResponseSchema>

export const JobValidateRequestSchema = Type.Object(
  {
    Job: Type.Optional(JobSchema),
    Namespace: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
  },
  { ref: 'JobValidateRequest' },
)

export type JobValidateRequest = Static<typeof JobValidateRequestSchema>

export const JobValidateResponseSchema = Type.Object(
  {
    DriverConfigValidated: Type.Optional(Type.Boolean()),
    Error: Type.Optional(Type.String()),
    ValidationErrors: Type.Optional(Type.Array(Type.String())),
    Warnings: Type.Optional(Type.String()),
  },
  { ref: 'JobValidateResponse' },
)

export type JobValidateResponse = Static<typeof JobValidateResponseSchema>

export const JobVersionsResponseSchema = Type.Object(
  {
    Diffs: Type.Optional(Type.Array(JobDiffSchema)),
    KnownLeader: Type.Optional(Type.Boolean()),
    LastContact: Type.Optional(Type.Integer()),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    NextToken: Type.Optional(Type.String()),
    RequestTime: Type.Optional(Type.Integer()),
    Versions: Type.Optional(Type.Array(JobSchema)),
  },
  { ref: 'JobVersionsResponse' },
)

export type JobVersionsResponse = Static<typeof JobVersionsResponseSchema>

export const JobsParseRequestSchema = Type.Object(
  {
    Canonicalize: Type.Optional(Type.Boolean()),
    JobHCL: Type.Optional(Type.String()),
    hclv1: Type.Optional(Type.Boolean()),
  },
  { ref: 'JobsParseRequest' },
)

export type JobsParseRequest = Static<typeof JobsParseRequestSchema>

export const SampledValueSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    Max: Type.Optional(Type.Number()),
    Mean: Type.Optional(Type.Number()),
    Min: Type.Optional(Type.Number()),
    Name: Type.Optional(Type.String()),
    Rate: Type.Optional(Type.Number()),
    Stddev: Type.Optional(Type.Number()),
    Sum: Type.Optional(Type.Number()),
  },
  { ref: 'SampledValue' },
)

export type SampledValue = Static<typeof SampledValueSchema>

export const PointValueSchema = Type.Object(
  { Name: Type.Optional(Type.String()), Points: Type.Optional(Type.Array(Type.Number())) },
  { ref: 'PointValue' },
)

export type PointValue = Static<typeof PointValueSchema>

export const MetricsSummarySchema = Type.Object(
  {
    Counters: Type.Optional(Type.Array(SampledValueSchema)),
    Gauges: Type.Optional(Type.Array(GaugeValueSchema)),
    Points: Type.Optional(Type.Array(PointValueSchema)),
    Samples: Type.Optional(Type.Array(SampledValueSchema)),
    Timestamp: Type.Optional(Type.String()),
  },
  { ref: 'MetricsSummary' },
)

export type MetricsSummary = Static<typeof MetricsSummarySchema>

export const NamespaceCapabilitiesSchema = Type.Object(
  {
    DisabledTaskDrivers: Type.Optional(Type.Array(Type.String())),
    EnabledTaskDrivers: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NamespaceCapabilities' },
)

export type NamespaceCapabilities = Static<typeof NamespaceCapabilitiesSchema>

export const NamespaceSchema = Type.Object(
  {
    Capabilities: Type.Optional(NamespaceCapabilitiesSchema),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Description: Type.Optional(Type.String()),
    Meta: Type.Optional(Type.Record(Type.String(), Type.String())),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Name: Type.Optional(Type.String()),
    Quota: Type.Optional(Type.String()),
  },
  { ref: 'Namespace' },
)

export type Namespace = Static<typeof NamespaceSchema>

export const NodeEventSchema = Type.Object(
  {
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Details: Type.Optional(Type.Record(Type.String(), Type.String())),
    Message: Type.Optional(Type.String()),
    Subsystem: Type.Optional(Type.String()),
    Timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'NodeEvent' },
)

export type NodeEvent = Static<typeof NodeEventSchema>

export const NodeCpuResourcesSchema = Type.Object(
  {
    CpuShares: Type.Optional(Type.Integer()),
    ReservableCpuCores: Type.Optional(Type.Array(Type.Integer({ minimum: 0, maximum: 65535 }))),
    TotalCpuCores: Type.Optional(Type.Integer({ minimum: 0, maximum: 65535 })),
  },
  { ref: 'NodeCpuResources' },
)

export type NodeCpuResources = Static<typeof NodeCpuResourcesSchema>

export const NodeDeviceLocalitySchema = Type.Object(
  { PciBusID: Type.Optional(Type.String()) },
  { ref: 'NodeDeviceLocality' },
)

export type NodeDeviceLocality = Static<typeof NodeDeviceLocalitySchema>

export const NodeDeviceSchema = Type.Object(
  {
    HealthDescription: Type.Optional(Type.String()),
    Healthy: Type.Optional(Type.Boolean()),
    ID: Type.Optional(Type.String()),
    Locality: Type.Optional(NodeDeviceLocalitySchema),
  },
  { ref: 'NodeDevice' },
)

export type NodeDevice = Static<typeof NodeDeviceSchema>

export const NodeDeviceResourceSchema = Type.Object(
  {
    Attributes: Type.Optional(Type.Record(Type.String(), AttributeSchema)),
    Instances: Type.Optional(Type.Array(NodeDeviceSchema)),
    Name: Type.Optional(Type.String()),
    Type: Type.Optional(Type.String()),
    Vendor: Type.Optional(Type.String()),
  },
  { ref: 'NodeDeviceResource' },
)

export type NodeDeviceResource = Static<typeof NodeDeviceResourceSchema>

export const NodeDiskResourcesSchema = Type.Object(
  { DiskMB: Type.Optional(Type.Integer()) },
  { ref: 'NodeDiskResources' },
)

export type NodeDiskResources = Static<typeof NodeDiskResourcesSchema>

export const NodeMemoryResourcesSchema = Type.Object(
  { MemoryMB: Type.Optional(Type.Integer()) },
  { ref: 'NodeMemoryResources' },
)

export type NodeMemoryResources = Static<typeof NodeMemoryResourcesSchema>

export const NodeResourcesSchema = Type.Object(
  {
    Cpu: Type.Optional(NodeCpuResourcesSchema),
    Devices: Type.Optional(Type.Array(NodeDeviceResourceSchema)),
    Disk: Type.Optional(NodeDiskResourcesSchema),
    MaxDynamicPort: Type.Optional(Type.Integer()),
    Memory: Type.Optional(NodeMemoryResourcesSchema),
    MinDynamicPort: Type.Optional(Type.Integer()),
    Networks: Type.Optional(Type.Array(NetworkResourceSchema)),
  },
  { ref: 'NodeResources' },
)

export type NodeResources = Static<typeof NodeResourcesSchema>

export const NodeReservedCpuResourcesSchema = Type.Object(
  { CpuShares: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })) },
  { ref: 'NodeReservedCpuResources' },
)

export type NodeReservedCpuResources = Static<typeof NodeReservedCpuResourcesSchema>

export const NodeReservedDiskResourcesSchema = Type.Object(
  { DiskMB: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })) },
  { ref: 'NodeReservedDiskResources' },
)

export type NodeReservedDiskResources = Static<typeof NodeReservedDiskResourcesSchema>

export const NodeReservedMemoryResourcesSchema = Type.Object(
  { MemoryMB: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })) },
  { ref: 'NodeReservedMemoryResources' },
)

export type NodeReservedMemoryResources = Static<typeof NodeReservedMemoryResourcesSchema>

export const NodeReservedNetworkResourcesSchema = Type.Object(
  { ReservedHostPorts: Type.Optional(Type.String()) },
  { ref: 'NodeReservedNetworkResources' },
)

export type NodeReservedNetworkResources = Static<typeof NodeReservedNetworkResourcesSchema>

export const NodeReservedResourcesSchema = Type.Object(
  {
    Cpu: Type.Optional(NodeReservedCpuResourcesSchema),
    Disk: Type.Optional(NodeReservedDiskResourcesSchema),
    Memory: Type.Optional(NodeReservedMemoryResourcesSchema),
    Networks: Type.Optional(NodeReservedNetworkResourcesSchema),
  },
  { ref: 'NodeReservedResources' },
)

export type NodeReservedResources = Static<typeof NodeReservedResourcesSchema>

export const NodeSchema = Type.Object(
  {
    Attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    CSIControllerPlugins: Type.Optional(Type.Record(Type.String(), CSIInfoSchema)),
    CSINodePlugins: Type.Optional(Type.Record(Type.String(), CSIInfoSchema)),
    CgroupParent: Type.Optional(Type.String()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Datacenter: Type.Optional(Type.String()),
    Drain: Type.Optional(Type.Boolean()),
    DrainStrategy: Type.Optional(DrainStrategySchema),
    Drivers: Type.Optional(Type.Record(Type.String(), DriverInfoSchema)),
    Events: Type.Optional(Type.Array(NodeEventSchema)),
    HTTPAddr: Type.Optional(Type.String()),
    HostNetworks: Type.Optional(Type.Record(Type.String(), HostNetworkInfoSchema)),
    HostVolumes: Type.Optional(Type.Record(Type.String(), HostVolumeInfoSchema)),
    ID: Type.Optional(Type.String()),
    LastDrain: Type.Optional(DrainMetadataSchema),
    Links: Type.Optional(Type.Record(Type.String(), Type.String())),
    Meta: Type.Optional(Type.Record(Type.String(), Type.String())),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Name: Type.Optional(Type.String()),
    NodeClass: Type.Optional(Type.String()),
    NodeResources: Type.Optional(NodeResourcesSchema),
    Reserved: Type.Optional(ResourcesSchema),
    ReservedResources: Type.Optional(NodeReservedResourcesSchema),
    Resources: Type.Optional(ResourcesSchema),
    SchedulingEligibility: Type.Optional(Type.String()),
    Status: Type.Optional(Type.String()),
    StatusDescription: Type.Optional(Type.String()),
    StatusUpdatedAt: Type.Optional(Type.Integer()),
    TLSEnabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'Node' },
)

export type Node = Static<typeof NodeSchema>

export const NodeDrainUpdateResponseSchema = Type.Object(
  {
    EvalCreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    EvalIDs: Type.Optional(Type.Array(Type.String())),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    NodeModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    RequestTime: Type.Optional(Type.Integer()),
  },
  { ref: 'NodeDrainUpdateResponse' },
)

export type NodeDrainUpdateResponse = Static<typeof NodeDrainUpdateResponseSchema>

export const NodeEligibilityUpdateResponseSchema = Type.Object(
  {
    EvalCreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    EvalIDs: Type.Optional(Type.Array(Type.String())),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    NodeModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    RequestTime: Type.Optional(Type.Integer()),
  },
  { ref: 'NodeEligibilityUpdateResponse' },
)

export type NodeEligibilityUpdateResponse = Static<typeof NodeEligibilityUpdateResponseSchema>

export const NodeListStubSchema = Type.Object(
  {
    Address: Type.Optional(Type.String()),
    Attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Datacenter: Type.Optional(Type.String()),
    Drain: Type.Optional(Type.Boolean()),
    Drivers: Type.Optional(Type.Record(Type.String(), DriverInfoSchema)),
    ID: Type.Optional(Type.String()),
    LastDrain: Type.Optional(DrainMetadataSchema),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Name: Type.Optional(Type.String()),
    NodeClass: Type.Optional(Type.String()),
    NodeResources: Type.Optional(NodeResourcesSchema),
    ReservedResources: Type.Optional(NodeReservedResourcesSchema),
    SchedulingEligibility: Type.Optional(Type.String()),
    Status: Type.Optional(Type.String()),
    StatusDescription: Type.Optional(Type.String()),
    Version: Type.Optional(Type.String()),
  },
  { ref: 'NodeListStub' },
)

export type NodeListStub = Static<typeof NodeListStubSchema>

export const NodePurgeResponseSchema = Type.Object(
  {
    EvalCreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    EvalIDs: Type.Optional(Type.Array(Type.String())),
    NodeModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  },
  { ref: 'NodePurgeResponse' },
)

export type NodePurgeResponse = Static<typeof NodePurgeResponseSchema>

export const NodeUpdateDrainRequestSchema = Type.Object(
  {
    DrainSpec: Type.Optional(DrainSpecSchema),
    MarkEligible: Type.Optional(Type.Boolean()),
    Meta: Type.Optional(Type.Record(Type.String(), Type.String())),
    NodeID: Type.Optional(Type.String()),
  },
  { ref: 'NodeUpdateDrainRequest' },
)

export type NodeUpdateDrainRequest = Static<typeof NodeUpdateDrainRequestSchema>

export const NodeUpdateEligibilityRequestSchema = Type.Object(
  { Eligibility: Type.Optional(Type.String()), NodeID: Type.Optional(Type.String()) },
  { ref: 'NodeUpdateEligibilityRequest' },
)

export type NodeUpdateEligibilityRequest = Static<typeof NodeUpdateEligibilityRequestSchema>

export const OneTimeTokenSchema = Type.Object(
  {
    AccessorID: Type.Optional(Type.String()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ExpiresAt: Type.Optional(Type.String({ format: 'date-time' })),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    OneTimeSecretID: Type.Optional(Type.String()),
  },
  { ref: 'OneTimeToken' },
)

export type OneTimeToken = Static<typeof OneTimeTokenSchema>

export const OneTimeTokenExchangeRequestSchema = Type.Object(
  { OneTimeSecretID: Type.Optional(Type.String()) },
  { ref: 'OneTimeTokenExchangeRequest' },
)

export type OneTimeTokenExchangeRequest = Static<typeof OneTimeTokenExchangeRequestSchema>

export const ServerHealthSchema = Type.Object(
  {
    Address: Type.Optional(Type.String()),
    Healthy: Type.Optional(Type.Boolean()),
    ID: Type.Optional(Type.String()),
    LastContact: Type.Optional(Type.Integer()),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    LastTerm: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Leader: Type.Optional(Type.Boolean()),
    Name: Type.Optional(Type.String()),
    SerfStatus: Type.Optional(Type.String()),
    StableSince: Type.Optional(Type.String({ format: 'date-time' })),
    Version: Type.Optional(Type.String()),
    Voter: Type.Optional(Type.Boolean()),
  },
  { ref: 'ServerHealth' },
)

export type ServerHealth = Static<typeof ServerHealthSchema>

export const OperatorHealthReplySchema = Type.Object(
  {
    FailureTolerance: Type.Optional(Type.Integer()),
    Healthy: Type.Optional(Type.Boolean()),
    Servers: Type.Optional(Type.Array(ServerHealthSchema)),
  },
  { ref: 'OperatorHealthReply' },
)

export type OperatorHealthReply = Static<typeof OperatorHealthReplySchema>

export const PeriodicForceResponseSchema = Type.Object(
  {
    EvalCreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    EvalID: Type.Optional(Type.String()),
    Index: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  },
  { ref: 'PeriodicForceResponse' },
)

export type PeriodicForceResponse = Static<typeof PeriodicForceResponseSchema>

export const PreemptionConfigSchema = Type.Object(
  {
    BatchSchedulerEnabled: Type.Optional(Type.Boolean()),
    ServiceSchedulerEnabled: Type.Optional(Type.Boolean()),
    SysBatchSchedulerEnabled: Type.Optional(Type.Boolean()),
    SystemSchedulerEnabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreemptionConfig' },
)

export type PreemptionConfig = Static<typeof PreemptionConfigSchema>

export const QuotaLimitSchema = Type.Object(
  {
    Hash: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    RegionLimit: Type.Optional(ResourcesSchema),
    VariablesLimit: Type.Optional(Type.Integer()),
  },
  { ref: 'QuotaLimit' },
)

export type QuotaLimit = Static<typeof QuotaLimitSchema>

export const QuotaSpecSchema = Type.Object(
  {
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Description: Type.Optional(Type.String()),
    Limits: Type.Optional(Type.Array(QuotaLimitSchema)),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Name: Type.Optional(Type.String()),
  },
  { ref: 'QuotaSpec' },
)

export type QuotaSpec = Static<typeof QuotaSpecSchema>

export const QuotasSchema = Type.Any({ ref: 'Quotas' })

export type Quotas = Static<typeof QuotasSchema>

export const RaftServerSchema = Type.Object(
  {
    Address: Type.Optional(Type.String()),
    ID: Type.Optional(Type.String()),
    Leader: Type.Optional(Type.Boolean()),
    Node: Type.Optional(Type.String()),
    RaftProtocol: Type.Optional(Type.String()),
    Voter: Type.Optional(Type.Boolean()),
  },
  { ref: 'RaftServer' },
)

export type RaftServer = Static<typeof RaftServerSchema>

export const RaftConfigurationSchema = Type.Object(
  {
    Index: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Servers: Type.Optional(Type.Array(RaftServerSchema)),
  },
  { ref: 'RaftConfiguration' },
)

export type RaftConfiguration = Static<typeof RaftConfigurationSchema>

export const ScalingPolicyListStubSchema = Type.Object(
  {
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Enabled: Type.Optional(Type.Boolean()),
    ID: Type.Optional(Type.String()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Target: Type.Optional(Type.Record(Type.String(), Type.String())),
    Type: Type.Optional(Type.String()),
  },
  { ref: 'ScalingPolicyListStub' },
)

export type ScalingPolicyListStub = Static<typeof ScalingPolicyListStubSchema>

export const ScalingRequestSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Error: Type.Optional(Type.Boolean()),
    Message: Type.Optional(Type.String()),
    Meta: Type.Optional(Type.Record(Type.String(), Type.Any())),
    Namespace: Type.Optional(Type.String()),
    PolicyOverride: Type.Optional(Type.Boolean()),
    Region: Type.Optional(Type.String()),
    SecretID: Type.Optional(Type.String()),
    Target: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'ScalingRequest' },
)

export type ScalingRequest = Static<typeof ScalingRequestSchema>

export const SchedulerAlgorithmSchema = Type.String({ ref: 'SchedulerAlgorithm' })

export type SchedulerAlgorithm = Static<typeof SchedulerAlgorithmSchema>

export const SchedulerConfigurationSchema = Type.Object(
  {
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    MemoryOversubscriptionEnabled: Type.Optional(Type.Boolean()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    PauseEvalBroker: Type.Optional(Type.Boolean()),
    PreemptionConfig: Type.Optional(PreemptionConfigSchema),
    RejectJobRegistration: Type.Optional(Type.Boolean()),
    SchedulerAlgorithm: Type.Optional(Type.String()),
  },
  { ref: 'SchedulerConfiguration' },
)

export type SchedulerConfiguration = Static<typeof SchedulerConfigurationSchema>

export const SchedulerConfigurationResponseSchema = Type.Object(
  {
    KnownLeader: Type.Optional(Type.Boolean()),
    LastContact: Type.Optional(Type.Integer()),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    NextToken: Type.Optional(Type.String()),
    RequestTime: Type.Optional(Type.Integer()),
    SchedulerConfig: Type.Optional(SchedulerConfigurationSchema),
  },
  { ref: 'SchedulerConfigurationResponse' },
)

export type SchedulerConfigurationResponse = Static<typeof SchedulerConfigurationResponseSchema>

export const SchedulerSetConfigurationResponseSchema = Type.Object(
  {
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    RequestTime: Type.Optional(Type.Integer()),
    Updated: Type.Optional(Type.Boolean()),
  },
  { ref: 'SchedulerSetConfigurationResponse' },
)

export type SchedulerSetConfigurationResponse = Static<
  typeof SchedulerSetConfigurationResponseSchema
>

export const SearchRequestSchema = Type.Object(
  {
    AllowStale: Type.Optional(Type.Boolean()),
    AuthToken: Type.Optional(Type.String()),
    Context: Type.Optional(Type.String()),
    Filter: Type.Optional(Type.String()),
    Headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    Namespace: Type.Optional(Type.String()),
    NextToken: Type.Optional(Type.String()),
    Params: Type.Optional(Type.Record(Type.String(), Type.String())),
    PerPage: Type.Optional(Type.Integer()),
    Prefix: Type.Optional(Type.String()),
    Region: Type.Optional(Type.String()),
    Reverse: Type.Optional(Type.Boolean()),
    WaitIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    WaitTime: Type.Optional(Type.Integer()),
  },
  { ref: 'SearchRequest' },
)

export type SearchRequest = Static<typeof SearchRequestSchema>

export const SearchResponseSchema = Type.Object(
  {
    KnownLeader: Type.Optional(Type.Boolean()),
    LastContact: Type.Optional(Type.Integer()),
    LastIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Matches: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    NextToken: Type.Optional(Type.String()),
    RequestTime: Type.Optional(Type.Integer()),
    Truncations: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
  },
  { ref: 'SearchResponse' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const ServiceRegistrationSchema = Type.Object(
  {
    Address: Type.Optional(Type.String()),
    AllocID: Type.Optional(Type.String()),
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Datacenter: Type.Optional(Type.String()),
    ID: Type.Optional(Type.String()),
    JobID: Type.Optional(Type.String()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    Namespace: Type.Optional(Type.String()),
    NodeID: Type.Optional(Type.String()),
    Port: Type.Optional(Type.Integer()),
    ServiceName: Type.Optional(Type.String()),
    Tags: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ServiceRegistration' },
)

export type ServiceRegistration = Static<typeof ServiceRegistrationSchema>

export const TimeSchema = Type.String({ ref: 'Time', format: 'date-time' })

export type Time = Static<typeof TimeSchema>

export const VariableItemsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'VariableItems',
})

export type VariableItems = Static<typeof VariableItemsSchema>

export const VariableSchema = Type.Object(
  {
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    CreateTime: Type.Optional(Type.Integer()),
    Items: Type.Optional(VariableItemsSchema),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ModifyTime: Type.Optional(Type.Integer()),
    Namespace: Type.Optional(Type.String()),
    Path: Type.Optional(Type.String()),
  },
  { ref: 'Variable' },
)

export type Variable = Static<typeof VariableSchema>

export const VariableMetadataSchema = Type.Object(
  {
    CreateIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    CreateTime: Type.Optional(Type.Integer()),
    ModifyIndex: Type.Optional(Type.Integer({ minimum: 0, maximum: 18446744073709552000 })),
    ModifyTime: Type.Optional(Type.Integer()),
    Namespace: Type.Optional(Type.String()),
    Path: Type.Optional(Type.String()),
  },
  { ref: 'VariableMetadata' },
)

export type VariableMetadata = Static<typeof VariableMetadataSchema>

export const Float32Schema = Type.Number({ ref: 'float32' })

export type Float32 = Static<typeof Float32Schema>

export const Float64Schema = Type.Number({ ref: 'float64' })

export type Float64 = Static<typeof Float64Schema>

export const IntSchema = Type.Integer({ ref: 'int' })

export type Int = Static<typeof IntSchema>

export const Int8Schema = Type.Integer({ ref: 'int8', minimum: -128, maximum: 127 })

export type Int8 = Static<typeof Int8Schema>

export const Int32Schema = Type.Integer({ ref: 'int32' })

export type Int32 = Static<typeof Int32Schema>

export const Int64Schema = Type.Integer({ ref: 'int64' })

export type Int64 = Static<typeof Int64Schema>

export const UintSchema = Type.Integer({ ref: 'uint', minimum: 0 })

export type Uint = Static<typeof UintSchema>

export const Uint8Schema = Type.Integer({ ref: 'uint8', minimum: 0, maximum: 255 })

export type Uint8 = Static<typeof Uint8Schema>

export const Uint16Schema = Type.Integer({ ref: 'uint16', minimum: 0, maximum: 65535 })

export type Uint16 = Static<typeof Uint16Schema>

export const Uint64Schema = Type.Integer({
  ref: 'uint64',
  minimum: 0,
  maximum: 18446744073709552000,
})

export type Uint64 = Static<typeof Uint64Schema>

export const ACLPolicyNameParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ACLTokenAccessorParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AllParamParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const AllocIDParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AllocNoShutdownDelayParamParamsSchema = resolver(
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
export const AllocationResourcesParamParamsSchema = resolver(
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
export const AllocationsTasksStatesParamParamsSchema = resolver(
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
export const DeploymentIDParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EvalIDParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdempotencyTokenParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IndexHeaderParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const JobAllocationsParamParamsSchema = resolver(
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
export const JobDiffsParamParamsSchema = resolver(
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
export const JobGlobalParamParamsSchema = resolver(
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
export const JobNameParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const JobPurgeParamParamsSchema = resolver(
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
export const MetricsFormatParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NamespaceNameParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NamespaceParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NextTokenParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NodeIdParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NodeResourcesParamParamsSchema = resolver(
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
export const NomadTokenHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PerPageParamParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PluginIDParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrefixParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const QuotaSpecNameParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RegionParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScalingPolicyIDParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SnapshotIDParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StaleParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VariableCASParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const VariablePathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VolumeActionParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VolumeForceParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VolumeIDParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VolumeNodeIDParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VolumeNodeParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VolumePluginIDParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VolumeTypeParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WaitParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const XNomadTokenSecurityScheme = { in: 'header', name: 'X-Nomad-Token', type: 'apiKey' }

export const ACLPolicyRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ACLPolicySchema)) } },
  required: true,
}
export const ACLTokenRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ACLTokenSchema)) } },
  required: true,
}
export const AutopilotConfigurationRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(AutopilotConfigurationSchema)) },
  },
  required: true,
}
export const CSISnapshotCreateRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CSISnapshotCreateRequestSchema)) },
  },
  required: true,
}
export const CSIVolumeCreateRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CSIVolumeCreateRequestSchema)) },
  },
  required: true,
}
export const CSIVolumeRegisterRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CSIVolumeRegisterRequestSchema)) },
  },
  required: true,
}
export const DeploymentAllocHealthRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(DeploymentAllocHealthRequestSchema)),
    },
  },
  required: true,
}
export const DeploymentPauseRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeploymentPauseRequestSchema)) },
  },
  required: true,
}
export const DeploymentPromoteRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeploymentPromoteRequestSchema)) },
  },
  required: true,
}
export const DeploymentUnblockRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeploymentUnblockRequestSchema)) },
  },
  required: true,
}
export const FuzzySearchRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(FuzzySearchRequestSchema)) },
  },
  required: true,
}
export const JobDispatchRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobDispatchRequestSchema)) },
  },
  required: true,
}
export const JobEvaluateRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobEvaluateRequestSchema)) },
  },
  required: true,
}
export const JobPlanRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JobPlanRequestSchema)) } },
  required: true,
}
export const JobRegisterRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobRegisterRequestSchema)) },
  },
  required: true,
}
export const JobRevertRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JobRevertRequestSchema)) } },
  required: true,
}
export const JobStabilityRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobStabilityRequestSchema)) },
  },
  required: true,
}
export const JobValidateRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobValidateRequestSchema)) },
  },
  required: true,
}
export const JobsParseRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JobsParseRequestSchema)) } },
  required: true,
}
export const NamespaceRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NamespaceSchema)) } },
  required: true,
}
export const NodeUpdateDrainRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(NodeUpdateDrainRequestSchema)) },
  },
  required: true,
}
export const NodeUpdateEligibilityRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(NodeUpdateEligibilityRequestSchema)),
    },
  },
  required: true,
}
export const OneTimeTokenExchangeRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OneTimeTokenExchangeRequestSchema)) },
  },
  required: true,
}
export const QuotaSpecRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(QuotaSpecSchema)) } },
  required: true,
}
export const ScalingRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScalingRequestSchema)) } },
  required: true,
}
export const SchedulerConfigurationRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SchedulerConfigurationSchema)) },
  },
  required: true,
}
export const SearchRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SearchRequestSchema)) } },
  required: true,
}
export const VariableRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
  required: true,
}

export const BadRequestResponseResponse = { description: 'Bad request' }
export const CreateNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const CreateQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const DeleteACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const DeleteACLTokenResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const DeleteJobResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobDeregisterResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const DeleteNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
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
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const DeleteVariableResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const DeleteVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const DetachOrDeleteVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const ForbiddenResponseResponse = { description: 'Forbidden' }
export const GetACLPoliciesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(ACLPolicyListStubSchema))),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetACLPolicyResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ACLPolicySchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetACLTokenResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ACLTokenSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetACLTokenSelfResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ACLTokenSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetACLTokensResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(ACLTokenListStubSchema))),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetAllocationResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AllocationSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetAllocationServicesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(ServiceRegistrationSchema))),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetAllocationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(AllocationListStubSchema))),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetDeploymentAllocationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(AllocationListStubSchema))),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetDeploymentResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetDeploymentsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeploymentSchema))) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetEvaluationAllocationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(AllocationListStubSchema))),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetEvaluationResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EvaluationSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetEvaluationsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(EvaluationSchema))) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetExternalVolumesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(CSIVolumeListExternalResponseSchema)),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetFuzzySearchResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(FuzzySearchResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetJobAllocationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(AllocationListStubSchema))),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetJobDeploymentResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetJobDeploymentsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeploymentSchema))) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetJobEvaluationsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(EvaluationSchema))) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetJobResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JobSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetJobScaleStatusResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobScaleStatusResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetJobSummaryResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JobSummarySchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetJobVersionsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobVersionsResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetJobsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(JobListStubSchema))) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetMetricsSummaryResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(MetricsSummarySchema)) } },
  description: '',
}
export const GetNamespaceResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NamespaceSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetNamespacesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(NamespaceSchema))) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetNodeAllocationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(AllocationListStubSchema))),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetNodeResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NodeSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetNodesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(NodeListStubSchema))) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetOperatorAutopilotConfigurationResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(AutopilotConfigurationSchema)) },
  },
  description: '',
}
export const GetOperatorAutopilotHealthResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OperatorHealthReplySchema)) },
  },
  description: '',
}
export const GetOperatorRaftConfigurationResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(RaftConfigurationSchema)) },
  },
  description: '',
}
export const GetOperatorSchedulerConfigurationResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(SchedulerConfigurationResponseSchema)),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetPluginCSIResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(CSIPluginSchema))) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetPluginsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(CSIPluginListStubSchema))),
    },
  },
  description: '',
}
export const GetQuotaSpecResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(QuotaSpecSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetQuotasResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.Any()))) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetRegionsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
  },
  description: '',
}
export const GetScalingPoliciesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(ScalingPolicyListStubSchema))),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetScalingPolicyResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScalingPolicySchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetSearchResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SearchResponseSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetSnapshotsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CSISnapshotListResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetStatusLeaderResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
  description: '',
}
export const GetStatusPeersResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
  },
  description: '',
}
export const GetVariableResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetVariablesListResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(VariableMetadataSchema))),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetVolumeResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CSIVolumeSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const GetVolumesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(CSIVolumeListStubSchema))),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const InternalServerErrorResponseResponse = { description: 'Internal server error' }
export const MethodNotAllowedResponseResponse = { description: 'Method not allowed' }
export const NodeDrainUpdateResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(NodeDrainUpdateResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const NodeEligibilityUpdateResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(NodeEligibilityUpdateResponseSchema)),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const NodePurgeResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(NodePurgeResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostACLBootstrapResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ACLTokenSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostACLTokenOnetimeExchangeResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ACLTokenSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostACLTokenOnetimeResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OneTimeTokenSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostACLTokenResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ACLTokenSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostAllocationStopResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(AllocStopResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostDeploymentAllocationHealthResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeploymentUpdateResponseSchema)) },
  },
  description: '',
}
export const PostDeploymentFailResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeploymentUpdateResponseSchema)) },
  },
  description: '',
}
export const PostDeploymentPauseResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeploymentUpdateResponseSchema)) },
  },
  description: '',
}
export const PostDeploymentPromoteResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeploymentUpdateResponseSchema)) },
  },
  description: '',
}
export const PostDeploymentUnblockResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeploymentUpdateResponseSchema)) },
  },
  description: '',
}
export const PostJobDispatchResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobDispatchResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostJobEvaluateResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobRegisterResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostJobParseResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JobSchema)) } },
  description: '',
}
export const PostJobPeriodicForceResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PeriodicForceResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostJobPlanResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JobPlanResponseSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostJobResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobRegisterResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostJobRevertResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobRegisterResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostJobScalingResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobRegisterResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostJobStabilityResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobStabilityResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostJobValidateResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobValidateResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostOperatorSchedulerConfigurationResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(SchedulerSetConfigurationResponseSchema)),
    },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostSnapshotResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CSISnapshotCreateResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostVariableResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PostVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const PutOperatorAutopilotConfigurationResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
  description: '',
}
export const PutSystemGCResponseResponse = { description: '' }
export const PutSystemReconcileSummariesResponseResponse = { description: '' }
export const PutVariableResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const RegisterJobResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(JobRegisterResponseSchema)) },
  },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(toStandardSchemaV1(Type.Boolean())),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
}
export const DefaultResponse = { description: '' }
