import { t } from 'elysia'

export const JobACLSchema = t.Object({
  Group: t.Optional(t.String()),
  JobID: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  Task: t.Optional(t.String()),
})

export const ACLPolicySchema = t.Object({
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Description: t.Optional(t.String()),
  JobACL: t.Optional(JobACLSchema),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Name: t.Optional(t.String()),
  Rules: t.Optional(t.String()),
})

export const ACLPolicyListStubSchema = t.Object({
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Description: t.Optional(t.String()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Name: t.Optional(t.String()),
})

export const ACLTokenRoleLinkSchema = t.Object({
  ID: t.Optional(t.String()),
  Name: t.Optional(t.String()),
})

export const ACLTokenSchema = t.Object({
  AccessorID: t.Optional(t.String()),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  CreateTime: t.Optional(t.Date()),
  ExpirationTTL: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ExpirationTime: t.Optional(t.Date()),
  Global: t.Optional(t.Boolean()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Name: t.Optional(t.String()),
  Policies: t.Optional(t.Array(t.String())),
  Roles: t.Optional(t.Array(ACLTokenRoleLinkSchema)),
  SecretID: t.Optional(t.String()),
  Type: t.Optional(t.String()),
})

export const ACLTokenListStubSchema = t.Object({
  AccessorID: t.Optional(t.String()),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  CreateTime: t.Optional(t.Date()),
  Global: t.Optional(t.Boolean()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Name: t.Optional(t.String()),
  Policies: t.Optional(t.Array(t.String())),
  Roles: t.Optional(t.Array(ACLTokenRoleLinkSchema)),
  Type: t.Optional(t.String()),
  expiration_time: t.Optional(t.Date()),
})

export const AffinitySchema = t.Object({
  LTarget: t.Optional(t.String()),
  Operand: t.Optional(t.String()),
  RTarget: t.Optional(t.String()),
  Weight: t.Optional(t.Integer({ minimum: -128, maximum: 127 })),
})

export const AllocDeploymentStatusSchema = t.Object({
  Canary: t.Optional(t.Boolean()),
  Healthy: t.Optional(t.Boolean()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Timestamp: t.Optional(t.Date()),
})

export const AllocStopResponseSchema = t.Object({
  EvalID: t.Optional(t.String()),
  Index: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
})

export const AllocatedCpuResourcesSchema = t.Object({
  CpuShares: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const AllocatedDeviceResourceSchema = t.Object({
  DeviceIDs: t.Optional(t.Array(t.String())),
  Name: t.Optional(t.String()),
  Type: t.Optional(t.String()),
  Vendor: t.Optional(t.String()),
})

export const AllocatedMemoryResourcesSchema = t.Object({
  MemoryMB: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  MemoryMaxMB: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const DNSConfigSchema = t.Object({
  Options: t.Optional(t.Array(t.String())),
  Searches: t.Optional(t.Array(t.String())),
  Servers: t.Optional(t.Array(t.String())),
})

export const PortSchema = t.Object({
  HostNetwork: t.Optional(t.String()),
  Label: t.Optional(t.String()),
  To: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const NetworkResourceSchema = t.Object({
  CIDR: t.Optional(t.String()),
  DNS: t.Optional(DNSConfigSchema),
  Device: t.Optional(t.String()),
  DynamicPorts: t.Optional(t.Array(PortSchema)),
  Hostname: t.Optional(t.String()),
  IP: t.Optional(t.String()),
  MBits: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Mode: t.Optional(t.String()),
  ReservedPorts: t.Optional(t.Array(PortSchema)),
})

export const PortMappingSchema = t.Object({
  HostIP: t.Optional(t.String()),
  Label: t.Optional(t.String()),
  To: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AllocatedSharedResourcesSchema = t.Object({
  DiskMB: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Networks: t.Optional(t.Array(NetworkResourceSchema)),
  Ports: t.Optional(t.Array(PortMappingSchema)),
})

export const AllocatedTaskResourcesSchema = t.Object({
  Cpu: t.Optional(AllocatedCpuResourcesSchema),
  Devices: t.Optional(t.Array(AllocatedDeviceResourceSchema)),
  Memory: t.Optional(AllocatedMemoryResourcesSchema),
  Networks: t.Optional(t.Array(NetworkResourceSchema)),
})

export const AllocatedResourcesSchema = t.Object({
  Shared: t.Optional(AllocatedSharedResourcesSchema),
  Tasks: t.Optional(t.Record(t.String(), AllocatedTaskResourcesSchema)),
})

export const DesiredTransitionSchema = t.Object({
  Migrate: t.Optional(t.Boolean()),
  Reschedule: t.Optional(t.Boolean()),
})

export const ConstraintSchema = t.Object({
  LTarget: t.Optional(t.String()),
  Operand: t.Optional(t.String()),
  RTarget: t.Optional(t.String()),
})

export const MigrateStrategySchema = t.Object({
  HealthCheck: t.Optional(t.String()),
  HealthyDeadline: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  MaxParallel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  MinHealthyTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const MultiregionRegionSchema = t.Object({
  Count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Datacenters: t.Optional(t.Array(t.String())),
  Meta: t.Optional(t.Record(t.String(), t.String())),
  Name: t.Optional(t.String()),
})

export const MultiregionStrategySchema = t.Object({
  MaxParallel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  OnFailure: t.Optional(t.String()),
})

export const MultiregionSchema = t.Object({
  Regions: t.Optional(t.Array(MultiregionRegionSchema)),
  Strategy: t.Optional(MultiregionStrategySchema),
})

export const ParameterizedJobConfigSchema = t.Object({
  MetaOptional: t.Optional(t.Array(t.String())),
  MetaRequired: t.Optional(t.Array(t.String())),
  Payload: t.Optional(t.String()),
})

export const PeriodicConfigSchema = t.Object({
  Enabled: t.Optional(t.Boolean()),
  ProhibitOverlap: t.Optional(t.Boolean()),
  Spec: t.Optional(t.String()),
  SpecType: t.Optional(t.String()),
  TimeZone: t.Optional(t.String()),
})

export const ReschedulePolicySchema = t.Object({
  Attempts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Delay: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  DelayFunction: t.Optional(t.String()),
  Interval: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  MaxDelay: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Unlimited: t.Optional(t.Boolean()),
})

export const SpreadTargetSchema = t.Object({
  Percent: t.Optional(t.Integer({ minimum: 0, maximum: 255 })),
  Value: t.Optional(t.String()),
})

export const SpreadSchema = t.Object({
  Attribute: t.Optional(t.String()),
  SpreadTarget: t.Optional(t.Array(SpreadTargetSchema)),
  Weight: t.Optional(t.Integer({ minimum: -128, maximum: 127 })),
})

export const ConsulSchema = t.Object({ Namespace: t.Optional(t.String()) })

export const EphemeralDiskSchema = t.Object({
  Migrate: t.Optional(t.Boolean()),
  SizeMB: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Sticky: t.Optional(t.Boolean()),
})

export const RestartPolicySchema = t.Object({
  Attempts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Delay: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Interval: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Mode: t.Optional(t.String()),
})

export const ScalingPolicySchema = t.Object({
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Enabled: t.Optional(t.Boolean()),
  ID: t.Optional(t.String()),
  Max: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Min: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Namespace: t.Optional(t.String()),
  Policy: t.Optional(t.Record(t.String(), t.Unknown())),
  Target: t.Optional(t.Record(t.String(), t.String())),
  Type: t.Optional(t.String()),
})

export const CheckRestartSchema = t.Object({
  Grace: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  IgnoreWarnings: t.Optional(t.Boolean()),
  Limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ServiceCheckSchema = t.Object({
  AddressMode: t.Optional(t.String()),
  Advertise: t.Optional(t.String()),
  Args: t.Optional(t.Array(t.String())),
  Body: t.Optional(t.String()),
  CheckRestart: t.Optional(CheckRestartSchema),
  Command: t.Optional(t.String()),
  Expose: t.Optional(t.Boolean()),
  FailuresBeforeCritical: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  GRPCService: t.Optional(t.String()),
  GRPCUseTLS: t.Optional(t.Boolean()),
  Header: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  InitialStatus: t.Optional(t.String()),
  Interval: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Method: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  OnUpdate: t.Optional(t.String()),
  Path: t.Optional(t.String()),
  PortLabel: t.Optional(t.String()),
  Protocol: t.Optional(t.String()),
  SuccessBeforePassing: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  TLSSkipVerify: t.Optional(t.Boolean()),
  TaskName: t.Optional(t.String()),
  Timeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Type: t.Optional(t.String()),
})

export const ConsulIngressServiceSchema = t.Object({
  Hosts: t.Optional(t.Array(t.String())),
  Name: t.Optional(t.String()),
})

export const ConsulIngressListenerSchema = t.Object({
  Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Protocol: t.Optional(t.String()),
  Services: t.Optional(t.Array(ConsulIngressServiceSchema)),
})

export const ConsulGatewayTLSConfigSchema = t.Object({
  CipherSuites: t.Optional(t.Array(t.String())),
  Enabled: t.Optional(t.Boolean()),
  TLSMaxVersion: t.Optional(t.String()),
  TLSMinVersion: t.Optional(t.String()),
})

export const ConsulIngressConfigEntrySchema = t.Object({
  Listeners: t.Optional(t.Array(ConsulIngressListenerSchema)),
  TLS: t.Optional(ConsulGatewayTLSConfigSchema),
})

export const ConsulGatewayBindAddressSchema = t.Object({
  Address: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ConsulGatewayProxySchema = t.Object({
  Config: t.Optional(t.Record(t.String(), t.Unknown())),
  ConnectTimeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  EnvoyDNSDiscoveryType: t.Optional(t.String()),
  EnvoyGatewayBindAddresses: t.Optional(t.Record(t.String(), ConsulGatewayBindAddressSchema)),
  EnvoyGatewayBindTaggedAddresses: t.Optional(t.Boolean()),
  EnvoyGatewayNoDefaultBind: t.Optional(t.Boolean()),
})

export const ConsulLinkedServiceSchema = t.Object({
  CAFile: t.Optional(t.String()),
  CertFile: t.Optional(t.String()),
  KeyFile: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  SNI: t.Optional(t.String()),
})

export const ConsulTerminatingConfigEntrySchema = t.Object({
  Services: t.Optional(t.Array(ConsulLinkedServiceSchema)),
})

export const ConsulGatewaySchema = t.Object({
  Ingress: t.Optional(ConsulIngressConfigEntrySchema),
  Mesh: t.Optional(t.Unknown()),
  Proxy: t.Optional(ConsulGatewayProxySchema),
  Terminating: t.Optional(ConsulTerminatingConfigEntrySchema),
})

export const ConsulExposePathSchema = t.Object({
  ListenerPort: t.Optional(t.String()),
  LocalPathPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Path: t.Optional(t.String()),
  Protocol: t.Optional(t.String()),
})

export const ConsulExposeConfigSchema = t.Object({
  Path: t.Optional(t.Array(ConsulExposePathSchema)),
})

export const ConsulMeshGatewaySchema = t.Object({ Mode: t.Optional(t.String()) })

export const ConsulUpstreamSchema = t.Object({
  Datacenter: t.Optional(t.String()),
  DestinationName: t.Optional(t.String()),
  DestinationNamespace: t.Optional(t.String()),
  LocalBindAddress: t.Optional(t.String()),
  LocalBindPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  MeshGateway: t.Optional(ConsulMeshGatewaySchema),
})

export const ConsulProxySchema = t.Object({
  Config: t.Optional(t.Record(t.String(), t.Unknown())),
  ExposeConfig: t.Optional(ConsulExposeConfigSchema),
  LocalServiceAddress: t.Optional(t.String()),
  LocalServicePort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Upstreams: t.Optional(t.Array(ConsulUpstreamSchema)),
})

export const ConsulSidecarServiceSchema = t.Object({
  DisableDefaultTCPCheck: t.Optional(t.Boolean()),
  Port: t.Optional(t.String()),
  Proxy: t.Optional(ConsulProxySchema),
  Tags: t.Optional(t.Array(t.String())),
})

export const LogConfigSchema = t.Object({
  MaxFileSizeMB: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  MaxFiles: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const RequestedDeviceSchema = t.Object({
  Affinities: t.Optional(t.Array(AffinitySchema)),
  Constraints: t.Optional(t.Array(ConstraintSchema)),
  Count: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Name: t.Optional(t.String()),
})

export const ResourcesSchema = t.Object({
  CPU: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Cores: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Devices: t.Optional(t.Array(RequestedDeviceSchema)),
  DiskMB: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  IOPS: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  MemoryMB: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  MemoryMaxMB: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Networks: t.Optional(t.Array(NetworkResourceSchema)),
})

export const SidecarTaskSchema = t.Object({
  Config: t.Optional(t.Record(t.String(), t.Unknown())),
  Driver: t.Optional(t.String()),
  Env: t.Optional(t.Record(t.String(), t.String())),
  KillSignal: t.Optional(t.String()),
  KillTimeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  LogConfig: t.Optional(LogConfigSchema),
  Meta: t.Optional(t.Record(t.String(), t.String())),
  Name: t.Optional(t.String()),
  Resources: t.Optional(ResourcesSchema),
  ShutdownDelay: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  User: t.Optional(t.String()),
})

export const ConsulConnectSchema = t.Object({
  Gateway: t.Optional(ConsulGatewaySchema),
  Native: t.Optional(t.Boolean()),
  SidecarService: t.Optional(ConsulSidecarServiceSchema),
  SidecarTask: t.Optional(SidecarTaskSchema),
})

export const ServiceSchema = t.Object({
  Address: t.Optional(t.String()),
  AddressMode: t.Optional(t.String()),
  CanaryMeta: t.Optional(t.Record(t.String(), t.String())),
  CanaryTags: t.Optional(t.Array(t.String())),
  CheckRestart: t.Optional(CheckRestartSchema),
  Checks: t.Optional(t.Array(ServiceCheckSchema)),
  Connect: t.Optional(ConsulConnectSchema),
  EnableTagOverride: t.Optional(t.Boolean()),
  Meta: t.Optional(t.Record(t.String(), t.String())),
  Name: t.Optional(t.String()),
  OnUpdate: t.Optional(t.String()),
  PortLabel: t.Optional(t.String()),
  Provider: t.Optional(t.String()),
  TaggedAddresses: t.Optional(t.Record(t.String(), t.String())),
  Tags: t.Optional(t.Array(t.String())),
  TaskName: t.Optional(t.String()),
})

export const TaskArtifactSchema = t.Object({
  GetterHeaders: t.Optional(t.Record(t.String(), t.String())),
  GetterMode: t.Optional(t.String()),
  GetterOptions: t.Optional(t.Record(t.String(), t.String())),
  GetterSource: t.Optional(t.String()),
  RelativeDest: t.Optional(t.String()),
})

export const TaskCSIPluginConfigSchema = t.Object({
  HealthTimeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ID: t.Optional(t.String()),
  MountDir: t.Optional(t.String()),
  StagePublishBaseDir: t.Optional(t.String()),
  Type: t.Optional(t.String()),
})

export const DispatchPayloadConfigSchema = t.Object({ File: t.Optional(t.String()) })

export const TaskLifecycleSchema = t.Object({
  Hook: t.Optional(t.String()),
  Sidecar: t.Optional(t.Boolean()),
})

export const ChangeScriptSchema = t.Object({
  Args: t.Optional(t.Array(t.String())),
  Command: t.Optional(t.String()),
  FailOnError: t.Optional(t.Boolean()),
  Timeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const WaitConfigSchema = t.Object({
  Max: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Min: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const TemplateSchema = t.Object({
  ChangeMode: t.Optional(t.String()),
  ChangeScript: t.Optional(ChangeScriptSchema),
  ChangeSignal: t.Optional(t.String()),
  DestPath: t.Optional(t.String()),
  EmbeddedTmpl: t.Optional(t.String()),
  Envvars: t.Optional(t.Boolean()),
  Gid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  LeftDelim: t.Optional(t.String()),
  Perms: t.Optional(t.String()),
  RightDelim: t.Optional(t.String()),
  SourcePath: t.Optional(t.String()),
  Splay: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Uid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  VaultGrace: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Wait: t.Optional(WaitConfigSchema),
})

export const VaultSchema = t.Object({
  ChangeMode: t.Optional(t.String()),
  ChangeSignal: t.Optional(t.String()),
  Env: t.Optional(t.Boolean()),
  Namespace: t.Optional(t.String()),
  Policies: t.Optional(t.Array(t.String())),
})

export const VolumeMountSchema = t.Object({
  Destination: t.Optional(t.String()),
  PropagationMode: t.Optional(t.String()),
  ReadOnly: t.Optional(t.Boolean()),
  Volume: t.Optional(t.String()),
})

export const TaskSchema = t.Object({
  Affinities: t.Optional(t.Array(AffinitySchema)),
  Artifacts: t.Optional(t.Array(TaskArtifactSchema)),
  CSIPluginConfig: t.Optional(TaskCSIPluginConfigSchema),
  Config: t.Optional(t.Record(t.String(), t.Unknown())),
  Constraints: t.Optional(t.Array(ConstraintSchema)),
  DispatchPayload: t.Optional(DispatchPayloadConfigSchema),
  Driver: t.Optional(t.String()),
  Env: t.Optional(t.Record(t.String(), t.String())),
  KillSignal: t.Optional(t.String()),
  KillTimeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Kind: t.Optional(t.String()),
  Leader: t.Optional(t.Boolean()),
  Lifecycle: t.Optional(TaskLifecycleSchema),
  LogConfig: t.Optional(LogConfigSchema),
  Meta: t.Optional(t.Record(t.String(), t.String())),
  Name: t.Optional(t.String()),
  Resources: t.Optional(ResourcesSchema),
  RestartPolicy: t.Optional(RestartPolicySchema),
  ScalingPolicies: t.Optional(t.Array(ScalingPolicySchema)),
  Services: t.Optional(t.Array(ServiceSchema)),
  ShutdownDelay: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Templates: t.Optional(t.Array(TemplateSchema)),
  User: t.Optional(t.String()),
  Vault: t.Optional(VaultSchema),
  VolumeMounts: t.Optional(t.Array(VolumeMountSchema)),
})

export const UpdateStrategySchema = t.Object({
  AutoPromote: t.Optional(t.Boolean()),
  AutoRevert: t.Optional(t.Boolean()),
  Canary: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  HealthCheck: t.Optional(t.String()),
  HealthyDeadline: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  MaxParallel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  MinHealthyTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ProgressDeadline: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Stagger: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const CSIMountOptionsSchema = t.Object({
  FSType: t.Optional(t.String()),
  MountFlags: t.Optional(t.Array(t.String())),
})

export const VolumeRequestSchema = t.Object({
  AccessMode: t.Optional(t.String()),
  AttachmentMode: t.Optional(t.String()),
  MountOptions: t.Optional(CSIMountOptionsSchema),
  Name: t.Optional(t.String()),
  PerAlloc: t.Optional(t.Boolean()),
  ReadOnly: t.Optional(t.Boolean()),
  Source: t.Optional(t.String()),
  Type: t.Optional(t.String()),
})

export const TaskGroupSchema = t.Object({
  Affinities: t.Optional(t.Array(AffinitySchema)),
  Constraints: t.Optional(t.Array(ConstraintSchema)),
  Consul: t.Optional(ConsulSchema),
  Count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  EphemeralDisk: t.Optional(EphemeralDiskSchema),
  MaxClientDisconnect: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Meta: t.Optional(t.Record(t.String(), t.String())),
  Migrate: t.Optional(MigrateStrategySchema),
  Name: t.Optional(t.String()),
  Networks: t.Optional(t.Array(NetworkResourceSchema)),
  ReschedulePolicy: t.Optional(ReschedulePolicySchema),
  RestartPolicy: t.Optional(RestartPolicySchema),
  Scaling: t.Optional(ScalingPolicySchema),
  Services: t.Optional(t.Array(ServiceSchema)),
  ShutdownDelay: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Spreads: t.Optional(t.Array(SpreadSchema)),
  StopAfterClientDisconnect: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Tasks: t.Optional(t.Array(TaskSchema)),
  Update: t.Optional(UpdateStrategySchema),
  Volumes: t.Optional(t.Record(t.String(), VolumeRequestSchema)),
})

export const JobSchema = t.Object({
  Affinities: t.Optional(t.Array(AffinitySchema)),
  AllAtOnce: t.Optional(t.Boolean()),
  Constraints: t.Optional(t.Array(ConstraintSchema)),
  ConsulNamespace: t.Optional(t.String()),
  ConsulToken: t.Optional(t.String()),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Datacenters: t.Optional(t.Array(t.String())),
  DispatchIdempotencyToken: t.Optional(t.String()),
  Dispatched: t.Optional(t.Boolean()),
  ID: t.Optional(t.String()),
  JobModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Meta: t.Optional(t.Record(t.String(), t.String())),
  Migrate: t.Optional(MigrateStrategySchema),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Multiregion: t.Optional(MultiregionSchema),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  NomadTokenID: t.Optional(t.String()),
  ParameterizedJob: t.Optional(ParameterizedJobConfigSchema),
  ParentID: t.Optional(t.String()),
  Payload: t.Optional(t.String({ format: 'byte' })),
  Periodic: t.Optional(PeriodicConfigSchema),
  Priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Region: t.Optional(t.String()),
  Reschedule: t.Optional(ReschedulePolicySchema),
  Spreads: t.Optional(t.Array(SpreadSchema)),
  Stable: t.Optional(t.Boolean()),
  Status: t.Optional(t.String()),
  StatusDescription: t.Optional(t.String()),
  Stop: t.Optional(t.Boolean()),
  SubmitTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  TaskGroups: t.Optional(t.Array(TaskGroupSchema)),
  Type: t.Optional(t.String()),
  Update: t.Optional(UpdateStrategySchema),
  VaultNamespace: t.Optional(t.String()),
  VaultToken: t.Optional(t.String()),
  Version: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
})

export const NodeScoreMetaSchema = t.Object({
  NodeID: t.Optional(t.String()),
  NormScore: t.Optional(t.Number({ format: 'double' })),
  Scores: t.Optional(t.Record(t.String(), t.Number({ format: 'double' }))),
})

export const AllocationMetricSchema = t.Object({
  AllocationTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ClassExhausted: t.Optional(t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }))),
  ClassFiltered: t.Optional(t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }))),
  CoalescedFailures: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ConstraintFiltered: t.Optional(t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }))),
  DimensionExhausted: t.Optional(t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }))),
  NodesAvailable: t.Optional(t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }))),
  NodesEvaluated: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  NodesExhausted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  NodesFiltered: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  QuotaExhausted: t.Optional(t.Array(t.String())),
  ResourcesExhausted: t.Optional(t.Record(t.String(), ResourcesSchema)),
  ScoreMetaData: t.Optional(t.Array(NodeScoreMetaSchema)),
  Scores: t.Optional(t.Record(t.String(), t.Number({ format: 'double' }))),
})

export const RescheduleEventSchema = t.Object({
  PrevAllocID: t.Optional(t.String()),
  PrevNodeID: t.Optional(t.String()),
  RescheduleTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const RescheduleTrackerSchema = t.Object({
  Events: t.Optional(t.Array(RescheduleEventSchema)),
})

export const TaskEventSchema = t.Object({
  Details: t.Optional(t.Record(t.String(), t.String())),
  DiskLimit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  DiskSize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  DisplayMessage: t.Optional(t.String()),
  DownloadError: t.Optional(t.String()),
  DriverError: t.Optional(t.String()),
  DriverMessage: t.Optional(t.String()),
  ExitCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  FailedSibling: t.Optional(t.String()),
  FailsTask: t.Optional(t.Boolean()),
  GenericSource: t.Optional(t.String()),
  KillError: t.Optional(t.String()),
  KillReason: t.Optional(t.String()),
  KillTimeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Message: t.Optional(t.String()),
  RestartReason: t.Optional(t.String()),
  SetupError: t.Optional(t.String()),
  Signal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  StartDelay: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  TaskSignal: t.Optional(t.String()),
  TaskSignalReason: t.Optional(t.String()),
  Time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Type: t.Optional(t.String()),
  ValidationError: t.Optional(t.String()),
  VaultError: t.Optional(t.String()),
})

export const TaskHandleSchema = t.Object({
  DriverState: t.Optional(t.String({ format: 'byte' })),
  Version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TaskStateSchema = t.Object({
  Events: t.Optional(t.Array(TaskEventSchema)),
  Failed: t.Optional(t.Boolean()),
  FinishedAt: t.Optional(t.Date()),
  LastRestart: t.Optional(t.Date()),
  Restarts: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  StartedAt: t.Optional(t.Date()),
  State: t.Optional(t.String()),
  TaskHandle: t.Optional(TaskHandleSchema),
})

export const AllocationSchema = t.Object({
  AllocModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  AllocatedResources: t.Optional(AllocatedResourcesSchema),
  ClientDescription: t.Optional(t.String()),
  ClientStatus: t.Optional(t.String()),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  CreateTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  DeploymentID: t.Optional(t.String()),
  DeploymentStatus: t.Optional(AllocDeploymentStatusSchema),
  DesiredDescription: t.Optional(t.String()),
  DesiredStatus: t.Optional(t.String()),
  DesiredTransition: t.Optional(DesiredTransitionSchema),
  EvalID: t.Optional(t.String()),
  FollowupEvalID: t.Optional(t.String()),
  ID: t.Optional(t.String()),
  Job: t.Optional(JobSchema),
  JobID: t.Optional(t.String()),
  Metrics: t.Optional(AllocationMetricSchema),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ModifyTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  NextAllocation: t.Optional(t.String()),
  NodeID: t.Optional(t.String()),
  NodeName: t.Optional(t.String()),
  PreemptedAllocations: t.Optional(t.Array(t.String())),
  PreemptedByAllocation: t.Optional(t.String()),
  PreviousAllocation: t.Optional(t.String()),
  RescheduleTracker: t.Optional(RescheduleTrackerSchema),
  Resources: t.Optional(ResourcesSchema),
  Services: t.Optional(t.Record(t.String(), t.String())),
  TaskGroup: t.Optional(t.String()),
  TaskResources: t.Optional(t.Record(t.String(), ResourcesSchema)),
  TaskStates: t.Optional(t.Record(t.String(), TaskStateSchema)),
})

export const AllocationListStubSchema = t.Object({
  AllocatedResources: t.Optional(AllocatedResourcesSchema),
  ClientDescription: t.Optional(t.String()),
  ClientStatus: t.Optional(t.String()),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  CreateTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  DeploymentStatus: t.Optional(AllocDeploymentStatusSchema),
  DesiredDescription: t.Optional(t.String()),
  DesiredStatus: t.Optional(t.String()),
  EvalID: t.Optional(t.String()),
  FollowupEvalID: t.Optional(t.String()),
  ID: t.Optional(t.String()),
  JobID: t.Optional(t.String()),
  JobType: t.Optional(t.String()),
  JobVersion: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ModifyTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  NodeID: t.Optional(t.String()),
  NodeName: t.Optional(t.String()),
  PreemptedAllocations: t.Optional(t.Array(t.String())),
  PreemptedByAllocation: t.Optional(t.String()),
  RescheduleTracker: t.Optional(RescheduleTrackerSchema),
  TaskGroup: t.Optional(t.String()),
  TaskStates: t.Optional(t.Record(t.String(), TaskStateSchema)),
})

export const AttributeSchema = t.Object({
  Bool: t.Optional(t.Boolean()),
  Float: t.Optional(t.Number({ format: 'double' })),
  Int: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  String: t.Optional(t.String()),
  Unit: t.Optional(t.String()),
})

export const AutopilotConfigurationSchema = t.Object({
  CleanupDeadServers: t.Optional(t.Boolean()),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  DisableUpgradeMigration: t.Optional(t.Boolean()),
  EnableCustomUpgrades: t.Optional(t.Boolean()),
  EnableRedundancyZones: t.Optional(t.Boolean()),
  LastContactThreshold: t.Optional(t.String()),
  MaxTrailingLogs: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  MinQuorum: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ServerStabilizationTime: t.Optional(t.String()),
})

export const CSIControllerInfoSchema = t.Object({
  SupportsAttachDetach: t.Optional(t.Boolean()),
  SupportsClone: t.Optional(t.Boolean()),
  SupportsCondition: t.Optional(t.Boolean()),
  SupportsCreateDelete: t.Optional(t.Boolean()),
  SupportsCreateDeleteSnapshot: t.Optional(t.Boolean()),
  SupportsExpand: t.Optional(t.Boolean()),
  SupportsGet: t.Optional(t.Boolean()),
  SupportsGetCapacity: t.Optional(t.Boolean()),
  SupportsListSnapshots: t.Optional(t.Boolean()),
  SupportsListVolumes: t.Optional(t.Boolean()),
  SupportsListVolumesAttachedNodes: t.Optional(t.Boolean()),
  SupportsReadOnlyAttach: t.Optional(t.Boolean()),
})

export const CSITopologySchema = t.Object({
  Segments: t.Optional(t.Record(t.String(), t.String())),
})

export const CSINodeInfoSchema = t.Object({
  AccessibleTopology: t.Optional(CSITopologySchema),
  ID: t.Optional(t.String()),
  MaxVolumes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  RequiresNodeStageVolume: t.Optional(t.Boolean()),
  SupportsCondition: t.Optional(t.Boolean()),
  SupportsExpand: t.Optional(t.Boolean()),
  SupportsStats: t.Optional(t.Boolean()),
})

export const CSIInfoSchema = t.Object({
  AllocID: t.Optional(t.String()),
  ControllerInfo: t.Optional(CSIControllerInfoSchema),
  HealthDescription: t.Optional(t.String()),
  Healthy: t.Optional(t.Boolean()),
  NodeInfo: t.Optional(CSINodeInfoSchema),
  PluginID: t.Optional(t.String()),
  RequiresControllerPlugin: t.Optional(t.Boolean()),
  RequiresTopologies: t.Optional(t.Boolean()),
  UpdateTime: t.Optional(t.Date()),
})

export const CSIPluginSchema = t.Object({
  Allocations: t.Optional(t.Array(AllocationListStubSchema)),
  ControllerRequired: t.Optional(t.Boolean()),
  Controllers: t.Optional(t.Record(t.String(), CSIInfoSchema)),
  ControllersExpected: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ControllersHealthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ID: t.Optional(t.String()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Nodes: t.Optional(t.Record(t.String(), CSIInfoSchema)),
  NodesExpected: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  NodesHealthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Provider: t.Optional(t.String()),
  Version: t.Optional(t.String()),
})

export const CSIPluginListStubSchema = t.Object({
  ControllerRequired: t.Optional(t.Boolean()),
  ControllersExpected: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ControllersHealthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ID: t.Optional(t.String()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  NodesExpected: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  NodesHealthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Provider: t.Optional(t.String()),
})

export const CSIPluginTypeSchema = t.String()

export const CSISecretsSchema = t.Record(t.String(), t.String())

export const CSISnapshotSchema = t.Object({
  CreateTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ExternalSourceVolumeID: t.Optional(t.String()),
  ID: t.Optional(t.String()),
  IsReady: t.Optional(t.Boolean()),
  Name: t.Optional(t.String()),
  Parameters: t.Optional(t.Record(t.String(), t.String())),
  PluginID: t.Optional(t.String()),
  Secrets: t.Optional(CSISecretsSchema),
  SizeBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  SourceVolumeID: t.Optional(t.String()),
})

export const CSISnapshotCreateRequestSchema = t.Object({
  Namespace: t.Optional(t.String()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
  Snapshots: t.Optional(t.Array(CSISnapshotSchema)),
})

export const CSISnapshotCreateResponseSchema = t.Object({
  KnownLeader: t.Optional(t.Boolean()),
  LastContact: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  NextToken: t.Optional(t.String()),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Snapshots: t.Optional(t.Array(CSISnapshotSchema)),
})

export const CSISnapshotListResponseSchema = t.Object({
  KnownLeader: t.Optional(t.Boolean()),
  LastContact: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  NextToken: t.Optional(t.String()),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Snapshots: t.Optional(t.Array(CSISnapshotSchema)),
})

export const CSITopologyRequestSchema = t.Object({
  Preferred: t.Optional(t.Array(CSITopologySchema)),
  Required: t.Optional(t.Array(CSITopologySchema)),
})

export const CSIVolumeCapabilitySchema = t.Object({
  AccessMode: t.Optional(t.String()),
  AttachmentMode: t.Optional(t.String()),
})

export const CSIVolumeSchema = t.Object({
  AccessMode: t.Optional(t.String()),
  Allocations: t.Optional(t.Array(AllocationListStubSchema)),
  AttachmentMode: t.Optional(t.String()),
  Capacity: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  CloneID: t.Optional(t.String()),
  Context: t.Optional(t.Record(t.String(), t.String())),
  ControllerRequired: t.Optional(t.Boolean()),
  ControllersExpected: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ControllersHealthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ExternalID: t.Optional(t.String()),
  ID: t.Optional(t.String()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  MountOptions: t.Optional(CSIMountOptionsSchema),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  NodesExpected: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  NodesHealthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Parameters: t.Optional(t.Record(t.String(), t.String())),
  PluginID: t.Optional(t.String()),
  Provider: t.Optional(t.String()),
  ProviderVersion: t.Optional(t.String()),
  ReadAllocs: t.Optional(t.Record(t.String(), AllocationSchema)),
  RequestedCapabilities: t.Optional(t.Array(CSIVolumeCapabilitySchema)),
  RequestedCapacityMax: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  RequestedCapacityMin: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  RequestedTopologies: t.Optional(CSITopologyRequestSchema),
  ResourceExhausted: t.Optional(t.Date()),
  Schedulable: t.Optional(t.Boolean()),
  Secrets: t.Optional(CSISecretsSchema),
  SnapshotID: t.Optional(t.String()),
  Topologies: t.Optional(t.Array(CSITopologySchema)),
  WriteAllocs: t.Optional(t.Record(t.String(), AllocationSchema)),
})

export const CSIVolumeAccessModeSchema = t.String()

export const CSIVolumeAttachmentModeSchema = t.String()

export const CSIVolumeCreateRequestSchema = t.Object({
  Namespace: t.Optional(t.String()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
  Volumes: t.Optional(t.Array(CSIVolumeSchema)),
})

export const CSIVolumeExternalStubSchema = t.Object({
  CapacityBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  CloneID: t.Optional(t.String()),
  ExternalID: t.Optional(t.String()),
  IsAbnormal: t.Optional(t.Boolean()),
  PublishedExternalNodeIDs: t.Optional(t.Array(t.String())),
  SnapshotID: t.Optional(t.String()),
  Status: t.Optional(t.String()),
  VolumeContext: t.Optional(t.Record(t.String(), t.String())),
})

export const CSIVolumeListExternalResponseSchema = t.Object({
  NextToken: t.Optional(t.String()),
  Volumes: t.Optional(t.Array(CSIVolumeExternalStubSchema)),
})

export const CSIVolumeListStubSchema = t.Object({
  AccessMode: t.Optional(t.String()),
  AttachmentMode: t.Optional(t.String()),
  ControllerRequired: t.Optional(t.Boolean()),
  ControllersExpected: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ControllersHealthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  CurrentReaders: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  CurrentWriters: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ExternalID: t.Optional(t.String()),
  ID: t.Optional(t.String()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  NodesExpected: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  NodesHealthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  PluginID: t.Optional(t.String()),
  Provider: t.Optional(t.String()),
  ResourceExhausted: t.Optional(t.Date()),
  Schedulable: t.Optional(t.Boolean()),
  Topologies: t.Optional(t.Array(CSITopologySchema)),
})

export const CSIVolumeRegisterRequestSchema = t.Object({
  Namespace: t.Optional(t.String()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
  Volumes: t.Optional(t.Array(CSIVolumeSchema)),
})

export const ConsulMeshConfigEntrySchema = t.Unknown()

export const ContextSchema = t.String()

export const DeploymentStateSchema = t.Object({
  AutoRevert: t.Optional(t.Boolean()),
  DesiredCanaries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  DesiredTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  HealthyAllocs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  PlacedAllocs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  PlacedCanaries: t.Optional(t.Array(t.String())),
  ProgressDeadline: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Promoted: t.Optional(t.Boolean()),
  RequireProgressBy: t.Optional(t.Date()),
  UnhealthyAllocs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DeploymentSchema = t.Object({
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ID: t.Optional(t.String()),
  IsMultiregion: t.Optional(t.Boolean()),
  JobCreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  JobID: t.Optional(t.String()),
  JobModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  JobSpecModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  JobVersion: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Namespace: t.Optional(t.String()),
  Status: t.Optional(t.String()),
  StatusDescription: t.Optional(t.String()),
  TaskGroups: t.Optional(t.Record(t.String(), DeploymentStateSchema)),
})

export const DeploymentAllocHealthRequestSchema = t.Object({
  DeploymentID: t.Optional(t.String()),
  HealthyAllocationIDs: t.Optional(t.Array(t.String())),
  Namespace: t.Optional(t.String()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
  UnhealthyAllocationIDs: t.Optional(t.Array(t.String())),
})

export const DeploymentPauseRequestSchema = t.Object({
  DeploymentID: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  Pause: t.Optional(t.Boolean()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
})

export const DeploymentPromoteRequestSchema = t.Object({
  All: t.Optional(t.Boolean()),
  DeploymentID: t.Optional(t.String()),
  Groups: t.Optional(t.Array(t.String())),
  Namespace: t.Optional(t.String()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
})

export const DeploymentUnblockRequestSchema = t.Object({
  DeploymentID: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
})

export const DeploymentUpdateResponseSchema = t.Object({
  DeploymentModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  EvalCreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  EvalID: t.Optional(t.String()),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  RevertedJobVersion: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
})

export const DesiredUpdatesSchema = t.Object({
  Canary: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  DestructiveUpdate: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Ignore: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  InPlaceUpdate: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Migrate: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Place: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Preemptions: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Stop: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
})

export const DrainMetadataSchema = t.Object({
  AccessorID: t.Optional(t.String()),
  Meta: t.Optional(t.Record(t.String(), t.String())),
  StartedAt: t.Optional(t.Date()),
  Status: t.Optional(t.String()),
  UpdatedAt: t.Optional(t.Date()),
})

export const DrainSpecSchema = t.Object({
  Deadline: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  IgnoreSystemJobs: t.Optional(t.Boolean()),
})

export const DrainStatusSchema = t.String()

export const DrainStrategySchema = t.Object({
  Deadline: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ForceDeadline: t.Optional(t.Date()),
  IgnoreSystemJobs: t.Optional(t.Boolean()),
  StartedAt: t.Optional(t.Date()),
})

export const DriverInfoSchema = t.Object({
  Attributes: t.Optional(t.Record(t.String(), t.String())),
  Detected: t.Optional(t.Boolean()),
  HealthDescription: t.Optional(t.String()),
  Healthy: t.Optional(t.Boolean()),
  UpdateTime: t.Optional(t.Date()),
})

export const DurationSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const EvalOptionsSchema = t.Object({ ForceReschedule: t.Optional(t.Boolean()) })

export const EvaluationStubSchema = t.Object({
  BlockedEval: t.Optional(t.String()),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  CreateTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  DeploymentID: t.Optional(t.String()),
  ID: t.Optional(t.String()),
  JobID: t.Optional(t.String()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ModifyTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Namespace: t.Optional(t.String()),
  NextEval: t.Optional(t.String()),
  NodeID: t.Optional(t.String()),
  PreviousEval: t.Optional(t.String()),
  Priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Status: t.Optional(t.String()),
  StatusDescription: t.Optional(t.String()),
  TriggeredBy: t.Optional(t.String()),
  Type: t.Optional(t.String()),
  WaitUntil: t.Optional(t.Date()),
})

export const EvaluationSchema = t.Object({
  AnnotatePlan: t.Optional(t.Boolean()),
  BlockedEval: t.Optional(t.String()),
  ClassEligibility: t.Optional(t.Record(t.String(), t.Boolean())),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  CreateTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  DeploymentID: t.Optional(t.String()),
  EscapedComputedClass: t.Optional(t.Boolean()),
  FailedTGAllocs: t.Optional(t.Record(t.String(), AllocationMetricSchema)),
  ID: t.Optional(t.String()),
  JobID: t.Optional(t.String()),
  JobModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ModifyTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Namespace: t.Optional(t.String()),
  NextEval: t.Optional(t.String()),
  NodeID: t.Optional(t.String()),
  NodeModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  PreviousEval: t.Optional(t.String()),
  Priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  QueuedAllocations: t.Optional(t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }))),
  QuotaLimitReached: t.Optional(t.String()),
  RelatedEvals: t.Optional(t.Array(EvaluationStubSchema)),
  SnapshotIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Status: t.Optional(t.String()),
  StatusDescription: t.Optional(t.String()),
  TriggeredBy: t.Optional(t.String()),
  Type: t.Optional(t.String()),
  Wait: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  WaitUntil: t.Optional(t.Date()),
})

export const FieldDiffSchema = t.Object({
  Annotations: t.Optional(t.Array(t.String())),
  Name: t.Optional(t.String()),
  New: t.Optional(t.String()),
  Old: t.Optional(t.String()),
  Type: t.Optional(t.String()),
})

export const FuzzyMatchSchema = t.Object({
  ID: t.Optional(t.String()),
  Scope: t.Optional(t.Array(t.String())),
})

export const FuzzySearchRequestSchema = t.Object({
  AllowStale: t.Optional(t.Boolean()),
  AuthToken: t.Optional(t.String()),
  Context: t.Optional(t.String()),
  Filter: t.Optional(t.String()),
  Headers: t.Optional(t.Record(t.String(), t.String())),
  Namespace: t.Optional(t.String()),
  NextToken: t.Optional(t.String()),
  Params: t.Optional(t.Record(t.String(), t.String())),
  PerPage: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Prefix: t.Optional(t.String()),
  Region: t.Optional(t.String()),
  Reverse: t.Optional(t.Boolean()),
  Text: t.Optional(t.String()),
  WaitIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  WaitTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const FuzzySearchResponseSchema = t.Object({
  KnownLeader: t.Optional(t.Boolean()),
  LastContact: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Matches: t.Optional(t.Record(t.String(), t.Array(FuzzyMatchSchema))),
  NextToken: t.Optional(t.String()),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Truncations: t.Optional(t.Record(t.String(), t.Boolean())),
})

export const GaugeValueSchema = t.Object({
  Labels: t.Optional(t.Record(t.String(), t.String())),
  Name: t.Optional(t.String()),
  Value: t.Optional(t.Number({ format: 'float' })),
})

export const HostNetworkInfoSchema = t.Object({
  CIDR: t.Optional(t.String()),
  Interface: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  ReservedPorts: t.Optional(t.String()),
})

export const HostVolumeInfoSchema = t.Object({
  Path: t.Optional(t.String()),
  ReadOnly: t.Optional(t.Boolean()),
})

export const JobChildrenSummarySchema = t.Object({
  Dead: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Pending: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Running: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const JobDeregisterResponseSchema = t.Object({
  EvalCreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  EvalID: t.Optional(t.String()),
  JobModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  KnownLeader: t.Optional(t.Boolean()),
  LastContact: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  NextToken: t.Optional(t.String()),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ObjectDiffSchema = t.Recursive((Self) =>
  t.Object({
    Fields: t.Optional(t.Array(FieldDiffSchema)),
    Name: t.Optional(t.String()),
    Objects: t.Optional(t.Array(Self)),
    Type: t.Optional(t.String()),
  }),
)

export const TaskDiffSchema = t.Object({
  Annotations: t.Optional(t.Array(t.String())),
  Fields: t.Optional(t.Array(FieldDiffSchema)),
  Name: t.Optional(t.String()),
  Objects: t.Optional(t.Array(ObjectDiffSchema)),
  Type: t.Optional(t.String()),
})

export const TaskGroupDiffSchema = t.Object({
  Fields: t.Optional(t.Array(FieldDiffSchema)),
  Name: t.Optional(t.String()),
  Objects: t.Optional(t.Array(ObjectDiffSchema)),
  Tasks: t.Optional(t.Array(TaskDiffSchema)),
  Type: t.Optional(t.String()),
  Updates: t.Optional(
    t.Record(t.String(), t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ),
})

export const JobDiffSchema = t.Object({
  Fields: t.Optional(t.Array(FieldDiffSchema)),
  ID: t.Optional(t.String()),
  Objects: t.Optional(t.Array(ObjectDiffSchema)),
  TaskGroups: t.Optional(t.Array(TaskGroupDiffSchema)),
  Type: t.Optional(t.String()),
})

export const JobDispatchRequestSchema = t.Object({
  JobID: t.Optional(t.String()),
  Meta: t.Optional(t.Record(t.String(), t.String())),
  Payload: t.Optional(t.String({ format: 'byte' })),
})

export const JobDispatchResponseSchema = t.Object({
  DispatchedJobID: t.Optional(t.String()),
  EvalCreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  EvalID: t.Optional(t.String()),
  JobCreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const JobEvaluateRequestSchema = t.Object({
  EvalOptions: t.Optional(EvalOptionsSchema),
  JobID: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
})

export const TaskGroupSummarySchema = t.Object({
  Complete: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Failed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Lost: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Queued: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Running: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Starting: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Unknown: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const JobSummarySchema = t.Object({
  Children: t.Optional(JobChildrenSummarySchema),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  JobID: t.Optional(t.String()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Namespace: t.Optional(t.String()),
  Summary: t.Optional(t.Record(t.String(), TaskGroupSummarySchema)),
})

export const JobListStubSchema = t.Object({
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Datacenters: t.Optional(t.Array(t.String())),
  ID: t.Optional(t.String()),
  JobModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  JobSummary: t.Optional(JobSummarySchema),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  ParameterizedJob: t.Optional(t.Boolean()),
  ParentID: t.Optional(t.String()),
  Periodic: t.Optional(t.Boolean()),
  Priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Status: t.Optional(t.String()),
  StatusDescription: t.Optional(t.String()),
  Stop: t.Optional(t.Boolean()),
  SubmitTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Type: t.Optional(t.String()),
})

export const JobPlanRequestSchema = t.Object({
  Diff: t.Optional(t.Boolean()),
  Job: t.Optional(JobSchema),
  Namespace: t.Optional(t.String()),
  PolicyOverride: t.Optional(t.Boolean()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
})

export const PlanAnnotationsSchema = t.Object({
  DesiredTGUpdates: t.Optional(t.Record(t.String(), DesiredUpdatesSchema)),
  PreemptedAllocs: t.Optional(t.Array(AllocationListStubSchema)),
})

export const JobPlanResponseSchema = t.Object({
  Annotations: t.Optional(PlanAnnotationsSchema),
  CreatedEvals: t.Optional(t.Array(EvaluationSchema)),
  Diff: t.Optional(JobDiffSchema),
  FailedTGAllocs: t.Optional(t.Record(t.String(), AllocationMetricSchema)),
  JobModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  NextPeriodicLaunch: t.Optional(t.Date()),
  Warnings: t.Optional(t.String()),
})

export const JobRegisterRequestSchema = t.Object({
  EnforceIndex: t.Optional(t.Boolean()),
  EvalPriority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Job: t.Optional(JobSchema),
  JobModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Namespace: t.Optional(t.String()),
  PolicyOverride: t.Optional(t.Boolean()),
  PreserveCounts: t.Optional(t.Boolean()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
})

export const JobRegisterResponseSchema = t.Object({
  EvalCreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  EvalID: t.Optional(t.String()),
  JobModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  KnownLeader: t.Optional(t.Boolean()),
  LastContact: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  NextToken: t.Optional(t.String()),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Warnings: t.Optional(t.String()),
})

export const JobRevertRequestSchema = t.Object({
  ConsulToken: t.Optional(t.String()),
  EnforcePriorVersion: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  JobID: t.Optional(t.String()),
  JobVersion: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Namespace: t.Optional(t.String()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
  VaultToken: t.Optional(t.String()),
})

export const ScalingEventSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Error: t.Optional(t.Boolean()),
  EvalID: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  Meta: t.Optional(t.Record(t.String(), t.Unknown())),
  PreviousCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Time: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
})

export const TaskGroupScaleStatusSchema = t.Object({
  Desired: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Events: t.Optional(t.Array(ScalingEventSchema)),
  Healthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Placed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Running: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Unhealthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const JobScaleStatusResponseSchema = t.Object({
  JobCreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  JobID: t.Optional(t.String()),
  JobModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  JobStopped: t.Optional(t.Boolean()),
  Namespace: t.Optional(t.String()),
  TaskGroups: t.Optional(t.Record(t.String(), TaskGroupScaleStatusSchema)),
})

export const JobStabilityRequestSchema = t.Object({
  JobID: t.Optional(t.String()),
  JobVersion: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Namespace: t.Optional(t.String()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
  Stable: t.Optional(t.Boolean()),
})

export const JobStabilityResponseSchema = t.Object({
  Index: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
})

export const JobValidateRequestSchema = t.Object({
  Job: t.Optional(JobSchema),
  Namespace: t.Optional(t.String()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
})

export const JobValidateResponseSchema = t.Object({
  DriverConfigValidated: t.Optional(t.Boolean()),
  Error: t.Optional(t.String()),
  ValidationErrors: t.Optional(t.Array(t.String())),
  Warnings: t.Optional(t.String()),
})

export const JobVersionsResponseSchema = t.Object({
  Diffs: t.Optional(t.Array(JobDiffSchema)),
  KnownLeader: t.Optional(t.Boolean()),
  LastContact: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  NextToken: t.Optional(t.String()),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Versions: t.Optional(t.Array(JobSchema)),
})

export const JobsParseRequestSchema = t.Object({
  Canonicalize: t.Optional(t.Boolean()),
  JobHCL: t.Optional(t.String()),
  hclv1: t.Optional(t.Boolean()),
})

export const SampledValueSchema = t.Object({
  Count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Labels: t.Optional(t.Record(t.String(), t.String())),
  Max: t.Optional(t.Number({ format: 'double' })),
  Mean: t.Optional(t.Number({ format: 'double' })),
  Min: t.Optional(t.Number({ format: 'double' })),
  Name: t.Optional(t.String()),
  Rate: t.Optional(t.Number({ format: 'double' })),
  Stddev: t.Optional(t.Number({ format: 'double' })),
  Sum: t.Optional(t.Number({ format: 'double' })),
})

export const PointValueSchema = t.Object({
  Name: t.Optional(t.String()),
  Points: t.Optional(t.Array(t.Number({ format: 'float' }))),
})

export const MetricsSummarySchema = t.Object({
  Counters: t.Optional(t.Array(SampledValueSchema)),
  Gauges: t.Optional(t.Array(GaugeValueSchema)),
  Points: t.Optional(t.Array(PointValueSchema)),
  Samples: t.Optional(t.Array(SampledValueSchema)),
  Timestamp: t.Optional(t.String()),
})

export const NamespaceCapabilitiesSchema = t.Object({
  DisabledTaskDrivers: t.Optional(t.Array(t.String())),
  EnabledTaskDrivers: t.Optional(t.Array(t.String())),
})

export const NamespaceSchema = t.Object({
  Capabilities: t.Optional(NamespaceCapabilitiesSchema),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Description: t.Optional(t.String()),
  Meta: t.Optional(t.Record(t.String(), t.String())),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Name: t.Optional(t.String()),
  Quota: t.Optional(t.String()),
})

export const NodeEventSchema = t.Object({
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Details: t.Optional(t.Record(t.String(), t.String())),
  Message: t.Optional(t.String()),
  Subsystem: t.Optional(t.String()),
  Timestamp: t.Optional(t.Date()),
})

export const NodeCpuResourcesSchema = t.Object({
  CpuShares: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ReservableCpuCores: t.Optional(t.Array(t.Integer({ minimum: 0, maximum: 65535 }))),
  TotalCpuCores: t.Optional(t.Integer({ minimum: 0, maximum: 65535 })),
})

export const NodeDeviceLocalitySchema = t.Object({ PciBusID: t.Optional(t.String()) })

export const NodeDeviceSchema = t.Object({
  HealthDescription: t.Optional(t.String()),
  Healthy: t.Optional(t.Boolean()),
  ID: t.Optional(t.String()),
  Locality: t.Optional(NodeDeviceLocalitySchema),
})

export const NodeDeviceResourceSchema = t.Object({
  Attributes: t.Optional(t.Record(t.String(), AttributeSchema)),
  Instances: t.Optional(t.Array(NodeDeviceSchema)),
  Name: t.Optional(t.String()),
  Type: t.Optional(t.String()),
  Vendor: t.Optional(t.String()),
})

export const NodeDiskResourcesSchema = t.Object({
  DiskMB: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const NodeMemoryResourcesSchema = t.Object({
  MemoryMB: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const NodeResourcesSchema = t.Object({
  Cpu: t.Optional(NodeCpuResourcesSchema),
  Devices: t.Optional(t.Array(NodeDeviceResourceSchema)),
  Disk: t.Optional(NodeDiskResourcesSchema),
  MaxDynamicPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Memory: t.Optional(NodeMemoryResourcesSchema),
  MinDynamicPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Networks: t.Optional(t.Array(NetworkResourceSchema)),
})

export const NodeReservedCpuResourcesSchema = t.Object({
  CpuShares: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
})

export const NodeReservedDiskResourcesSchema = t.Object({
  DiskMB: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
})

export const NodeReservedMemoryResourcesSchema = t.Object({
  MemoryMB: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
})

export const NodeReservedNetworkResourcesSchema = t.Object({
  ReservedHostPorts: t.Optional(t.String()),
})

export const NodeReservedResourcesSchema = t.Object({
  Cpu: t.Optional(NodeReservedCpuResourcesSchema),
  Disk: t.Optional(NodeReservedDiskResourcesSchema),
  Memory: t.Optional(NodeReservedMemoryResourcesSchema),
  Networks: t.Optional(NodeReservedNetworkResourcesSchema),
})

export const NodeSchema = t.Object({
  Attributes: t.Optional(t.Record(t.String(), t.String())),
  CSIControllerPlugins: t.Optional(t.Record(t.String(), CSIInfoSchema)),
  CSINodePlugins: t.Optional(t.Record(t.String(), CSIInfoSchema)),
  CgroupParent: t.Optional(t.String()),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Datacenter: t.Optional(t.String()),
  Drain: t.Optional(t.Boolean()),
  DrainStrategy: t.Optional(DrainStrategySchema),
  Drivers: t.Optional(t.Record(t.String(), DriverInfoSchema)),
  Events: t.Optional(t.Array(NodeEventSchema)),
  HTTPAddr: t.Optional(t.String()),
  HostNetworks: t.Optional(t.Record(t.String(), HostNetworkInfoSchema)),
  HostVolumes: t.Optional(t.Record(t.String(), HostVolumeInfoSchema)),
  ID: t.Optional(t.String()),
  LastDrain: t.Optional(DrainMetadataSchema),
  Links: t.Optional(t.Record(t.String(), t.String())),
  Meta: t.Optional(t.Record(t.String(), t.String())),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Name: t.Optional(t.String()),
  NodeClass: t.Optional(t.String()),
  NodeResources: t.Optional(NodeResourcesSchema),
  Reserved: t.Optional(ResourcesSchema),
  ReservedResources: t.Optional(NodeReservedResourcesSchema),
  Resources: t.Optional(ResourcesSchema),
  SchedulingEligibility: t.Optional(t.String()),
  Status: t.Optional(t.String()),
  StatusDescription: t.Optional(t.String()),
  StatusUpdatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  TLSEnabled: t.Optional(t.Boolean()),
})

export const NodeDrainUpdateResponseSchema = t.Object({
  EvalCreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  EvalIDs: t.Optional(t.Array(t.String())),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  NodeModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const NodeEligibilityUpdateResponseSchema = t.Object({
  EvalCreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  EvalIDs: t.Optional(t.Array(t.String())),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  NodeModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const NodeListStubSchema = t.Object({
  Address: t.Optional(t.String()),
  Attributes: t.Optional(t.Record(t.String(), t.String())),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Datacenter: t.Optional(t.String()),
  Drain: t.Optional(t.Boolean()),
  Drivers: t.Optional(t.Record(t.String(), DriverInfoSchema)),
  ID: t.Optional(t.String()),
  LastDrain: t.Optional(DrainMetadataSchema),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Name: t.Optional(t.String()),
  NodeClass: t.Optional(t.String()),
  NodeResources: t.Optional(NodeResourcesSchema),
  ReservedResources: t.Optional(NodeReservedResourcesSchema),
  SchedulingEligibility: t.Optional(t.String()),
  Status: t.Optional(t.String()),
  StatusDescription: t.Optional(t.String()),
  Version: t.Optional(t.String()),
})

export const NodePurgeResponseSchema = t.Object({
  EvalCreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  EvalIDs: t.Optional(t.Array(t.String())),
  NodeModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
})

export const NodeUpdateDrainRequestSchema = t.Object({
  DrainSpec: t.Optional(DrainSpecSchema),
  MarkEligible: t.Optional(t.Boolean()),
  Meta: t.Optional(t.Record(t.String(), t.String())),
  NodeID: t.Optional(t.String()),
})

export const NodeUpdateEligibilityRequestSchema = t.Object({
  Eligibility: t.Optional(t.String()),
  NodeID: t.Optional(t.String()),
})

export const OneTimeTokenSchema = t.Object({
  AccessorID: t.Optional(t.String()),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ExpiresAt: t.Optional(t.Date()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  OneTimeSecretID: t.Optional(t.String()),
})

export const OneTimeTokenExchangeRequestSchema = t.Object({
  OneTimeSecretID: t.Optional(t.String()),
})

export const ServerHealthSchema = t.Object({
  Address: t.Optional(t.String()),
  Healthy: t.Optional(t.Boolean()),
  ID: t.Optional(t.String()),
  LastContact: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  LastTerm: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Leader: t.Optional(t.Boolean()),
  Name: t.Optional(t.String()),
  SerfStatus: t.Optional(t.String()),
  StableSince: t.Optional(t.Date()),
  Version: t.Optional(t.String()),
  Voter: t.Optional(t.Boolean()),
})

export const OperatorHealthReplySchema = t.Object({
  FailureTolerance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Healthy: t.Optional(t.Boolean()),
  Servers: t.Optional(t.Array(ServerHealthSchema)),
})

export const PeriodicForceResponseSchema = t.Object({
  EvalCreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  EvalID: t.Optional(t.String()),
  Index: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
})

export const PreemptionConfigSchema = t.Object({
  BatchSchedulerEnabled: t.Optional(t.Boolean()),
  ServiceSchedulerEnabled: t.Optional(t.Boolean()),
  SysBatchSchedulerEnabled: t.Optional(t.Boolean()),
  SystemSchedulerEnabled: t.Optional(t.Boolean()),
})

export const QuotaLimitSchema = t.Object({
  Hash: t.Optional(t.String({ format: 'byte' })),
  Region: t.Optional(t.String()),
  RegionLimit: t.Optional(ResourcesSchema),
  VariablesLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const QuotaSpecSchema = t.Object({
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Description: t.Optional(t.String()),
  Limits: t.Optional(t.Array(QuotaLimitSchema)),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Name: t.Optional(t.String()),
})

export const QuotasSchema = t.Unknown()

export const RaftServerSchema = t.Object({
  Address: t.Optional(t.String()),
  ID: t.Optional(t.String()),
  Leader: t.Optional(t.Boolean()),
  Node: t.Optional(t.String()),
  RaftProtocol: t.Optional(t.String()),
  Voter: t.Optional(t.Boolean()),
})

export const RaftConfigurationSchema = t.Object({
  Index: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Servers: t.Optional(t.Array(RaftServerSchema)),
})

export const ScalingPolicyListStubSchema = t.Object({
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Enabled: t.Optional(t.Boolean()),
  ID: t.Optional(t.String()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Target: t.Optional(t.Record(t.String(), t.String())),
  Type: t.Optional(t.String()),
})

export const ScalingRequestSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Error: t.Optional(t.Boolean()),
  Message: t.Optional(t.String()),
  Meta: t.Optional(t.Record(t.String(), t.Unknown())),
  Namespace: t.Optional(t.String()),
  PolicyOverride: t.Optional(t.Boolean()),
  Region: t.Optional(t.String()),
  SecretID: t.Optional(t.String()),
  Target: t.Optional(t.Record(t.String(), t.String())),
})

export const SchedulerAlgorithmSchema = t.String()

export const SchedulerConfigurationSchema = t.Object({
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  MemoryOversubscriptionEnabled: t.Optional(t.Boolean()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  PauseEvalBroker: t.Optional(t.Boolean()),
  PreemptionConfig: t.Optional(PreemptionConfigSchema),
  RejectJobRegistration: t.Optional(t.Boolean()),
  SchedulerAlgorithm: t.Optional(t.String()),
})

export const SchedulerConfigurationResponseSchema = t.Object({
  KnownLeader: t.Optional(t.Boolean()),
  LastContact: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  NextToken: t.Optional(t.String()),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  SchedulerConfig: t.Optional(SchedulerConfigurationSchema),
})

export const SchedulerSetConfigurationResponseSchema = t.Object({
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Updated: t.Optional(t.Boolean()),
})

export const SearchRequestSchema = t.Object({
  AllowStale: t.Optional(t.Boolean()),
  AuthToken: t.Optional(t.String()),
  Context: t.Optional(t.String()),
  Filter: t.Optional(t.String()),
  Headers: t.Optional(t.Record(t.String(), t.String())),
  Namespace: t.Optional(t.String()),
  NextToken: t.Optional(t.String()),
  Params: t.Optional(t.Record(t.String(), t.String())),
  PerPage: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Prefix: t.Optional(t.String()),
  Region: t.Optional(t.String()),
  Reverse: t.Optional(t.Boolean()),
  WaitIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  WaitTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SearchResponseSchema = t.Object({
  KnownLeader: t.Optional(t.Boolean()),
  LastContact: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  LastIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Matches: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  NextToken: t.Optional(t.String()),
  RequestTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Truncations: t.Optional(t.Record(t.String(), t.Boolean())),
})

export const ServiceRegistrationSchema = t.Object({
  Address: t.Optional(t.String()),
  AllocID: t.Optional(t.String()),
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Datacenter: t.Optional(t.String()),
  ID: t.Optional(t.String()),
  JobID: t.Optional(t.String()),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  Namespace: t.Optional(t.String()),
  NodeID: t.Optional(t.String()),
  Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ServiceName: t.Optional(t.String()),
  Tags: t.Optional(t.Array(t.String())),
})

export const TimeSchema = t.Date()

export const VariableItemsSchema = t.Record(t.String(), t.String())

export const VariableSchema = t.Object({
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  CreateTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(VariableItemsSchema),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ModifyTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Namespace: t.Optional(t.String()),
  Path: t.Optional(t.String()),
})

export const VariableMetadataSchema = t.Object({
  CreateIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  CreateTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ModifyIndex: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  ModifyTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Namespace: t.Optional(t.String()),
  Path: t.Optional(t.String()),
})

export const Float32Schema = t.Number({ format: 'float' })

export const Float64Schema = t.Number({ format: 'double' })

export const IntSchema = t.Integer({ maximum: 9007199254740991 })

export const Int8Schema = t.Integer({ minimum: -128, maximum: 127 })

export const Int32Schema = t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })

export const Int64Schema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const UintSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const Uint8Schema = t.Integer({ minimum: 0, maximum: 255 })

export const Uint16Schema = t.Integer({ minimum: 0, maximum: 65535 })

export const Uint64Schema = t.Integer({ minimum: 0, maximum: 18446744073709552000 })
