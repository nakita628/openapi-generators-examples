import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const JobACLSchema = type({
  'Group?': 'string',
  'JobID?': 'string',
  'Namespace?': 'string',
  'Task?': 'string',
})

export type JobACL = typeof JobACLSchema.infer

export const ACLPolicySchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Description?': 'string',
  'JobACL?': JobACLSchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Rules?': 'string',
})

export type ACLPolicy = typeof ACLPolicySchema.infer

export const ACLPolicyListStubSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Description?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
})

export type ACLPolicyListStub = typeof ACLPolicyListStubSchema.infer

export const ACLTokenRoleLinkSchema = type({ 'ID?': 'string', 'Name?': 'string' })

export type ACLTokenRoleLink = typeof ACLTokenRoleLinkSchema.infer

export const ACLTokenSchema = type({
  'AccessorID?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ExpirationTTL?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ExpirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Global?': 'boolean',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Policies?': 'string[]',
  'Roles?': type(ACLTokenRoleLinkSchema).array(),
  'SecretID?': 'string',
  'Type?': 'string',
})

export type ACLToken = typeof ACLTokenSchema.infer

export const ACLTokenListStubSchema = type({
  'AccessorID?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Global?': 'boolean',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Policies?': 'string[]',
  'Roles?': type(ACLTokenRoleLinkSchema).array(),
  'Type?': 'string',
  'expiration_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ACLTokenListStub = typeof ACLTokenListStubSchema.infer

export const AffinitySchema = type({
  'LTarget?': 'string',
  'Operand?': 'string',
  'RTarget?': 'string',
  'Weight?': 'number.integer >= -128 & number.integer <= 127',
})

export type Affinity = typeof AffinitySchema.infer

export const AllocDeploymentStatusSchema = type({
  'Canary?': 'boolean',
  'Healthy?': 'boolean',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AllocDeploymentStatus = typeof AllocDeploymentStatusSchema.infer

export const AllocStopResponseSchema = type({
  'EvalID?': 'string',
  'Index?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type AllocStopResponse = typeof AllocStopResponseSchema.infer

export const AllocatedCpuResourcesSchema = type({
  'CpuShares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AllocatedCpuResources = typeof AllocatedCpuResourcesSchema.infer

export const AllocatedDeviceResourceSchema = type({
  'DeviceIDs?': 'string[]',
  'Name?': 'string',
  'Type?': 'string',
  'Vendor?': 'string',
})

export type AllocatedDeviceResource = typeof AllocatedDeviceResourceSchema.infer

export const AllocatedMemoryResourcesSchema = type({
  'MemoryMB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'MemoryMaxMB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AllocatedMemoryResources = typeof AllocatedMemoryResourcesSchema.infer

export const DNSConfigSchema = type({
  'Options?': 'string[]',
  'Searches?': 'string[]',
  'Servers?': 'string[]',
})

export type DNSConfig = typeof DNSConfigSchema.infer

export const PortSchema = type({
  'HostNetwork?': 'string',
  'Label?': 'string',
  'To?': 'number.integer',
  'Value?': 'number.integer',
})

export type Port = typeof PortSchema.infer

export const NetworkResourceSchema = type({
  'CIDR?': 'string',
  'DNS?': DNSConfigSchema,
  'Device?': 'string',
  'DynamicPorts?': type(PortSchema).array(),
  'Hostname?': 'string',
  'IP?': 'string',
  'MBits?': 'number.integer',
  'Mode?': 'string',
  'ReservedPorts?': type(PortSchema).array(),
})

export type NetworkResource = typeof NetworkResourceSchema.infer

export const PortMappingSchema = type({
  'HostIP?': 'string',
  'Label?': 'string',
  'To?': 'number.integer',
  'Value?': 'number.integer',
})

export type PortMapping = typeof PortMappingSchema.infer

export const AllocatedSharedResourcesSchema = type({
  'DiskMB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Networks?': type(NetworkResourceSchema).array(),
  'Ports?': type(PortMappingSchema).array(),
})

export type AllocatedSharedResources = typeof AllocatedSharedResourcesSchema.infer

export const AllocatedTaskResourcesSchema = type({
  'Cpu?': AllocatedCpuResourcesSchema,
  'Devices?': type(AllocatedDeviceResourceSchema).array(),
  'Memory?': AllocatedMemoryResourcesSchema,
  'Networks?': type(NetworkResourceSchema).array(),
})

export type AllocatedTaskResources = typeof AllocatedTaskResourcesSchema.infer

export const AllocatedResourcesSchema = type({
  'Shared?': AllocatedSharedResourcesSchema,
  'Tasks?': type({ '[string]': AllocatedTaskResourcesSchema }),
})

export type AllocatedResources = typeof AllocatedResourcesSchema.infer

export const DesiredTransitionSchema = type({ 'Migrate?': 'boolean', 'Reschedule?': 'boolean' })

export type DesiredTransition = typeof DesiredTransitionSchema.infer

export const ConstraintSchema = type({
  'LTarget?': 'string',
  'Operand?': 'string',
  'RTarget?': 'string',
})

export type Constraint = typeof ConstraintSchema.infer

export const MigrateStrategySchema = type({
  'HealthCheck?': 'string',
  'HealthyDeadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'MaxParallel?': 'number.integer',
  'MinHealthyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type MigrateStrategy = typeof MigrateStrategySchema.infer

export const MultiregionRegionSchema = type({
  'Count?': 'number.integer',
  'Datacenters?': 'string[]',
  'Meta?': type({ '[string]': 'string' }),
  'Name?': 'string',
})

export type MultiregionRegion = typeof MultiregionRegionSchema.infer

export const MultiregionStrategySchema = type({
  'MaxParallel?': 'number.integer',
  'OnFailure?': 'string',
})

export type MultiregionStrategy = typeof MultiregionStrategySchema.infer

export const MultiregionSchema = type({
  'Regions?': type(MultiregionRegionSchema).array(),
  'Strategy?': MultiregionStrategySchema,
})

export type Multiregion = typeof MultiregionSchema.infer

export const ParameterizedJobConfigSchema = type({
  'MetaOptional?': 'string[]',
  'MetaRequired?': 'string[]',
  'Payload?': 'string',
})

export type ParameterizedJobConfig = typeof ParameterizedJobConfigSchema.infer

export const PeriodicConfigSchema = type({
  'Enabled?': 'boolean',
  'ProhibitOverlap?': 'boolean',
  'Spec?': 'string',
  'SpecType?': 'string',
  'TimeZone?': 'string',
})

export type PeriodicConfig = typeof PeriodicConfigSchema.infer

export const ReschedulePolicySchema = type({
  'Attempts?': 'number.integer',
  'Delay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DelayFunction?': 'string',
  'Interval?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'MaxDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Unlimited?': 'boolean',
})

export type ReschedulePolicy = typeof ReschedulePolicySchema.infer

export const SpreadTargetSchema = type({
  'Percent?': 'number.integer >= 0 & number.integer <= 255',
  'Value?': 'string',
})

export type SpreadTarget = typeof SpreadTargetSchema.infer

export const SpreadSchema = type({
  'Attribute?': 'string',
  'SpreadTarget?': type(SpreadTargetSchema).array(),
  'Weight?': 'number.integer >= -128 & number.integer <= 127',
})

export type Spread = typeof SpreadSchema.infer

export const ConsulSchema = type({ 'Namespace?': 'string' })

export type Consul = typeof ConsulSchema.infer

export const EphemeralDiskSchema = type({
  'Migrate?': 'boolean',
  'SizeMB?': 'number.integer',
  'Sticky?': 'boolean',
})

export type EphemeralDisk = typeof EphemeralDiskSchema.infer

export const RestartPolicySchema = type({
  'Attempts?': 'number.integer',
  'Delay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Interval?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Mode?': 'string',
})

export type RestartPolicy = typeof RestartPolicySchema.infer

export const ScalingPolicySchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Enabled?': 'boolean',
  'ID?': 'string',
  'Max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Min?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'Policy?': type({ '[string]': 'unknown' }),
  'Target?': type({ '[string]': 'string' }),
  'Type?': 'string',
})

export type ScalingPolicy = typeof ScalingPolicySchema.infer

export const CheckRestartSchema = type({
  'Grace?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'IgnoreWarnings?': 'boolean',
  'Limit?': 'number.integer',
})

export type CheckRestart = typeof CheckRestartSchema.infer

export const ServiceCheckSchema = type({
  'AddressMode?': 'string',
  'Advertise?': 'string',
  'Args?': 'string[]',
  'Body?': 'string',
  'CheckRestart?': CheckRestartSchema,
  'Command?': 'string',
  'Expose?': 'boolean',
  'FailuresBeforeCritical?': 'number.integer',
  'GRPCService?': 'string',
  'GRPCUseTLS?': 'boolean',
  'Header?': type({ '[string]': 'string[]' }),
  'InitialStatus?': 'string',
  'Interval?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Method?': 'string',
  'Name?': 'string',
  'OnUpdate?': 'string',
  'Path?': 'string',
  'PortLabel?': 'string',
  'Protocol?': 'string',
  'SuccessBeforePassing?': 'number.integer',
  'TLSSkipVerify?': 'boolean',
  'TaskName?': 'string',
  'Timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Type?': 'string',
})

export type ServiceCheck = typeof ServiceCheckSchema.infer

export const ConsulIngressServiceSchema = type({ 'Hosts?': 'string[]', 'Name?': 'string' })

export type ConsulIngressService = typeof ConsulIngressServiceSchema.infer

export const ConsulIngressListenerSchema = type({
  'Port?': 'number.integer',
  'Protocol?': 'string',
  'Services?': type(ConsulIngressServiceSchema).array(),
})

export type ConsulIngressListener = typeof ConsulIngressListenerSchema.infer

export const ConsulGatewayTLSConfigSchema = type({
  'CipherSuites?': 'string[]',
  'Enabled?': 'boolean',
  'TLSMaxVersion?': 'string',
  'TLSMinVersion?': 'string',
})

export type ConsulGatewayTLSConfig = typeof ConsulGatewayTLSConfigSchema.infer

export const ConsulIngressConfigEntrySchema = type({
  'Listeners?': type(ConsulIngressListenerSchema).array(),
  'TLS?': ConsulGatewayTLSConfigSchema,
})

export type ConsulIngressConfigEntry = typeof ConsulIngressConfigEntrySchema.infer

export const ConsulGatewayBindAddressSchema = type({
  'Address?': 'string',
  'Name?': 'string',
  'Port?': 'number.integer',
})

export type ConsulGatewayBindAddress = typeof ConsulGatewayBindAddressSchema.infer

export const ConsulGatewayProxySchema = type({
  'Config?': type({ '[string]': 'unknown' }),
  'ConnectTimeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'EnvoyDNSDiscoveryType?': 'string',
  'EnvoyGatewayBindAddresses?': type({ '[string]': ConsulGatewayBindAddressSchema }),
  'EnvoyGatewayBindTaggedAddresses?': 'boolean',
  'EnvoyGatewayNoDefaultBind?': 'boolean',
})

export type ConsulGatewayProxy = typeof ConsulGatewayProxySchema.infer

export const ConsulLinkedServiceSchema = type({
  'CAFile?': 'string',
  'CertFile?': 'string',
  'KeyFile?': 'string',
  'Name?': 'string',
  'SNI?': 'string',
})

export type ConsulLinkedService = typeof ConsulLinkedServiceSchema.infer

export const ConsulTerminatingConfigEntrySchema = type({
  'Services?': type(ConsulLinkedServiceSchema).array(),
})

export type ConsulTerminatingConfigEntry = typeof ConsulTerminatingConfigEntrySchema.infer

export const ConsulGatewaySchema = type({
  'Ingress?': ConsulIngressConfigEntrySchema,
  'Mesh?': 'unknown',
  'Proxy?': ConsulGatewayProxySchema,
  'Terminating?': ConsulTerminatingConfigEntrySchema,
})

export type ConsulGateway = typeof ConsulGatewaySchema.infer

export const ConsulExposePathSchema = type({
  'ListenerPort?': 'string',
  'LocalPathPort?': 'number.integer',
  'Path?': 'string',
  'Protocol?': 'string',
})

export type ConsulExposePath = typeof ConsulExposePathSchema.infer

export const ConsulExposeConfigSchema = type({ 'Path?': type(ConsulExposePathSchema).array() })

export type ConsulExposeConfig = typeof ConsulExposeConfigSchema.infer

export const ConsulMeshGatewaySchema = type({ 'Mode?': 'string' })

export type ConsulMeshGateway = typeof ConsulMeshGatewaySchema.infer

export const ConsulUpstreamSchema = type({
  'Datacenter?': 'string',
  'DestinationName?': 'string',
  'DestinationNamespace?': 'string',
  'LocalBindAddress?': 'string',
  'LocalBindPort?': 'number.integer',
  'MeshGateway?': ConsulMeshGatewaySchema,
})

export type ConsulUpstream = typeof ConsulUpstreamSchema.infer

export const ConsulProxySchema = type({
  'Config?': type({ '[string]': 'unknown' }),
  'ExposeConfig?': ConsulExposeConfigSchema,
  'LocalServiceAddress?': 'string',
  'LocalServicePort?': 'number.integer',
  'Upstreams?': type(ConsulUpstreamSchema).array(),
})

export type ConsulProxy = typeof ConsulProxySchema.infer

export const ConsulSidecarServiceSchema = type({
  'DisableDefaultTCPCheck?': 'boolean',
  'Port?': 'string',
  'Proxy?': ConsulProxySchema,
  'Tags?': 'string[]',
})

export type ConsulSidecarService = typeof ConsulSidecarServiceSchema.infer

export const LogConfigSchema = type({
  'MaxFileSizeMB?': 'number.integer',
  'MaxFiles?': 'number.integer',
})

export type LogConfig = typeof LogConfigSchema.infer

export const RequestedDeviceSchema = type({
  'Affinities?': type(AffinitySchema).array(),
  'Constraints?': type(ConstraintSchema).array(),
  'Count?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
})

export type RequestedDevice = typeof RequestedDeviceSchema.infer

export const ResourcesSchema = type({
  'CPU?': 'number.integer',
  'Cores?': 'number.integer',
  'Devices?': type(RequestedDeviceSchema).array(),
  'DiskMB?': 'number.integer',
  'IOPS?': 'number.integer',
  'MemoryMB?': 'number.integer',
  'MemoryMaxMB?': 'number.integer',
  'Networks?': type(NetworkResourceSchema).array(),
})

export type Resources = typeof ResourcesSchema.infer

export const SidecarTaskSchema = type({
  'Config?': type({ '[string]': 'unknown' }),
  'Driver?': 'string',
  'Env?': type({ '[string]': 'string' }),
  'KillSignal?': 'string',
  'KillTimeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LogConfig?': LogConfigSchema,
  'Meta?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'Resources?': ResourcesSchema,
  'ShutdownDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'User?': 'string',
})

export type SidecarTask = typeof SidecarTaskSchema.infer

export const ConsulConnectSchema = type({
  'Gateway?': ConsulGatewaySchema,
  'Native?': 'boolean',
  'SidecarService?': ConsulSidecarServiceSchema,
  'SidecarTask?': SidecarTaskSchema,
})

export type ConsulConnect = typeof ConsulConnectSchema.infer

export const ServiceSchema = type({
  'Address?': 'string',
  'AddressMode?': 'string',
  'CanaryMeta?': type({ '[string]': 'string' }),
  'CanaryTags?': 'string[]',
  'CheckRestart?': CheckRestartSchema,
  'Checks?': type(ServiceCheckSchema).array(),
  'Connect?': ConsulConnectSchema,
  'EnableTagOverride?': 'boolean',
  'Meta?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'OnUpdate?': 'string',
  'PortLabel?': 'string',
  'Provider?': 'string',
  'TaggedAddresses?': type({ '[string]': 'string' }),
  'Tags?': 'string[]',
  'TaskName?': 'string',
})

export type Service = typeof ServiceSchema.infer

export const TaskArtifactSchema = type({
  'GetterHeaders?': type({ '[string]': 'string' }),
  'GetterMode?': 'string',
  'GetterOptions?': type({ '[string]': 'string' }),
  'GetterSource?': 'string',
  'RelativeDest?': 'string',
})

export type TaskArtifact = typeof TaskArtifactSchema.infer

export const TaskCSIPluginConfigSchema = type({
  'HealthTimeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ID?': 'string',
  'MountDir?': 'string',
  'StagePublishBaseDir?': 'string',
  'Type?': 'string',
})

export type TaskCSIPluginConfig = typeof TaskCSIPluginConfigSchema.infer

export const DispatchPayloadConfigSchema = type({ 'File?': 'string' })

export type DispatchPayloadConfig = typeof DispatchPayloadConfigSchema.infer

export const TaskLifecycleSchema = type({ 'Hook?': 'string', 'Sidecar?': 'boolean' })

export type TaskLifecycle = typeof TaskLifecycleSchema.infer

export const ChangeScriptSchema = type({
  'Args?': 'string[]',
  'Command?': 'string',
  'FailOnError?': 'boolean',
  'Timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ChangeScript = typeof ChangeScriptSchema.infer

export const WaitConfigSchema = type({
  'Max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Min?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type WaitConfig = typeof WaitConfigSchema.infer

export const TemplateSchema = type({
  'ChangeMode?': 'string',
  'ChangeScript?': ChangeScriptSchema,
  'ChangeSignal?': 'string',
  'DestPath?': 'string',
  'EmbeddedTmpl?': 'string',
  'Envvars?': 'boolean',
  'Gid?': 'number.integer',
  'LeftDelim?': 'string',
  'Perms?': 'string',
  'RightDelim?': 'string',
  'SourcePath?': 'string',
  'Splay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Uid?': 'number.integer',
  'VaultGrace?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Wait?': WaitConfigSchema,
})

export type Template = typeof TemplateSchema.infer

export const VaultSchema = type({
  'ChangeMode?': 'string',
  'ChangeSignal?': 'string',
  'Env?': 'boolean',
  'Namespace?': 'string',
  'Policies?': 'string[]',
})

export type Vault = typeof VaultSchema.infer

export const VolumeMountSchema = type({
  'Destination?': 'string',
  'PropagationMode?': 'string',
  'ReadOnly?': 'boolean',
  'Volume?': 'string',
})

export type VolumeMount = typeof VolumeMountSchema.infer

export const TaskSchema = type({
  'Affinities?': type(AffinitySchema).array(),
  'Artifacts?': type(TaskArtifactSchema).array(),
  'CSIPluginConfig?': TaskCSIPluginConfigSchema,
  'Config?': type({ '[string]': 'unknown' }),
  'Constraints?': type(ConstraintSchema).array(),
  'DispatchPayload?': DispatchPayloadConfigSchema,
  'Driver?': 'string',
  'Env?': type({ '[string]': 'string' }),
  'KillSignal?': 'string',
  'KillTimeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Kind?': 'string',
  'Leader?': 'boolean',
  'Lifecycle?': TaskLifecycleSchema,
  'LogConfig?': LogConfigSchema,
  'Meta?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'Resources?': ResourcesSchema,
  'RestartPolicy?': RestartPolicySchema,
  'ScalingPolicies?': type(ScalingPolicySchema).array(),
  'Services?': type(ServiceSchema).array(),
  'ShutdownDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Templates?': type(TemplateSchema).array(),
  'User?': 'string',
  'Vault?': VaultSchema,
  'VolumeMounts?': type(VolumeMountSchema).array(),
})

export type Task = typeof TaskSchema.infer

export const UpdateStrategySchema = type({
  'AutoPromote?': 'boolean',
  'AutoRevert?': 'boolean',
  'Canary?': 'number.integer',
  'HealthCheck?': 'string',
  'HealthyDeadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'MaxParallel?': 'number.integer',
  'MinHealthyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ProgressDeadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Stagger?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type UpdateStrategy = typeof UpdateStrategySchema.infer

export const CSIMountOptionsSchema = type({ 'FSType?': 'string', 'MountFlags?': 'string[]' })

export type CSIMountOptions = typeof CSIMountOptionsSchema.infer

export const VolumeRequestSchema = type({
  'AccessMode?': 'string',
  'AttachmentMode?': 'string',
  'MountOptions?': CSIMountOptionsSchema,
  'Name?': 'string',
  'PerAlloc?': 'boolean',
  'ReadOnly?': 'boolean',
  'Source?': 'string',
  'Type?': 'string',
})

export type VolumeRequest = typeof VolumeRequestSchema.infer

export const TaskGroupSchema = type({
  'Affinities?': type(AffinitySchema).array(),
  'Constraints?': type(ConstraintSchema).array(),
  'Consul?': ConsulSchema,
  'Count?': 'number.integer',
  'EphemeralDisk?': EphemeralDiskSchema,
  'MaxClientDisconnect?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Meta?': type({ '[string]': 'string' }),
  'Migrate?': MigrateStrategySchema,
  'Name?': 'string',
  'Networks?': type(NetworkResourceSchema).array(),
  'ReschedulePolicy?': ReschedulePolicySchema,
  'RestartPolicy?': RestartPolicySchema,
  'Scaling?': ScalingPolicySchema,
  'Services?': type(ServiceSchema).array(),
  'ShutdownDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Spreads?': type(SpreadSchema).array(),
  'StopAfterClientDisconnect?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Tasks?': type(TaskSchema).array(),
  'Update?': UpdateStrategySchema,
  'Volumes?': type({ '[string]': VolumeRequestSchema }),
})

export type TaskGroup = typeof TaskGroupSchema.infer

export const JobSchema = type({
  'Affinities?': type(AffinitySchema).array(),
  'AllAtOnce?': 'boolean',
  'Constraints?': type(ConstraintSchema).array(),
  'ConsulNamespace?': 'string',
  'ConsulToken?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Datacenters?': 'string[]',
  'DispatchIdempotencyToken?': 'string',
  'Dispatched?': 'boolean',
  'ID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Meta?': type({ '[string]': 'string' }),
  'Migrate?': MigrateStrategySchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Multiregion?': MultiregionSchema,
  'Name?': 'string',
  'Namespace?': 'string',
  'NomadTokenID?': 'string',
  'ParameterizedJob?': ParameterizedJobConfigSchema,
  'ParentID?': 'string',
  'Payload?': 'string',
  'Periodic?': PeriodicConfigSchema,
  'Priority?': 'number.integer',
  'Region?': 'string',
  'Reschedule?': ReschedulePolicySchema,
  'Spreads?': type(SpreadSchema).array(),
  'Stable?': 'boolean',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'Stop?': 'boolean',
  'SubmitTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'TaskGroups?': type(TaskGroupSchema).array(),
  'Type?': 'string',
  'Update?': UpdateStrategySchema,
  'VaultNamespace?': 'string',
  'VaultToken?': 'string',
  'Version?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type Job = typeof JobSchema.infer

export const NodeScoreMetaSchema = type({
  'NodeID?': 'string',
  'NormScore?': 'number',
  'Scores?': type({ '[string]': 'number' }),
})

export type NodeScoreMeta = typeof NodeScoreMetaSchema.infer

export const AllocationMetricSchema = type({
  'AllocationTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ClassExhausted?': type({ '[string]': 'number.integer' }),
  'ClassFiltered?': type({ '[string]': 'number.integer' }),
  'CoalescedFailures?': 'number.integer',
  'ConstraintFiltered?': type({ '[string]': 'number.integer' }),
  'DimensionExhausted?': type({ '[string]': 'number.integer' }),
  'NodesAvailable?': type({ '[string]': 'number.integer' }),
  'NodesEvaluated?': 'number.integer',
  'NodesExhausted?': 'number.integer',
  'NodesFiltered?': 'number.integer',
  'QuotaExhausted?': 'string[]',
  'ResourcesExhausted?': type({ '[string]': ResourcesSchema }),
  'ScoreMetaData?': type(NodeScoreMetaSchema).array(),
  'Scores?': type({ '[string]': 'number' }),
})

export type AllocationMetric = typeof AllocationMetricSchema.infer

export const RescheduleEventSchema = type({
  'PrevAllocID?': 'string',
  'PrevNodeID?': 'string',
  'RescheduleTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type RescheduleEvent = typeof RescheduleEventSchema.infer

export const RescheduleTrackerSchema = type({ 'Events?': type(RescheduleEventSchema).array() })

export type RescheduleTracker = typeof RescheduleTrackerSchema.infer

export const TaskEventSchema = type({
  'Details?': type({ '[string]': 'string' }),
  'DiskLimit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DiskSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DisplayMessage?': 'string',
  'DownloadError?': 'string',
  'DriverError?': 'string',
  'DriverMessage?': 'string',
  'ExitCode?': 'number.integer',
  'FailedSibling?': 'string',
  'FailsTask?': 'boolean',
  'GenericSource?': 'string',
  'KillError?': 'string',
  'KillReason?': 'string',
  'KillTimeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Message?': 'string',
  'RestartReason?': 'string',
  'SetupError?': 'string',
  'Signal?': 'number.integer',
  'StartDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'TaskSignal?': 'string',
  'TaskSignalReason?': 'string',
  'Time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Type?': 'string',
  'ValidationError?': 'string',
  'VaultError?': 'string',
})

export type TaskEvent = typeof TaskEventSchema.infer

export const TaskHandleSchema = type({ 'DriverState?': 'string', 'Version?': 'number.integer' })

export type TaskHandle = typeof TaskHandleSchema.infer

export const TaskStateSchema = type({
  'Events?': type(TaskEventSchema).array(),
  'Failed?': 'boolean',
  'FinishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'LastRestart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Restarts?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'StartedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'State?': 'string',
  'TaskHandle?': TaskHandleSchema,
})

export type TaskState = typeof TaskStateSchema.infer

export const AllocationSchema = type({
  'AllocModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'AllocatedResources?': AllocatedResourcesSchema,
  'ClientDescription?': 'string',
  'ClientStatus?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DeploymentID?': 'string',
  'DeploymentStatus?': AllocDeploymentStatusSchema,
  'DesiredDescription?': 'string',
  'DesiredStatus?': 'string',
  'DesiredTransition?': DesiredTransitionSchema,
  'EvalID?': 'string',
  'FollowupEvalID?': 'string',
  'ID?': 'string',
  'Job?': JobSchema,
  'JobID?': 'string',
  'Metrics?': AllocationMetricSchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Name?': 'string',
  'Namespace?': 'string',
  'NextAllocation?': 'string',
  'NodeID?': 'string',
  'NodeName?': 'string',
  'PreemptedAllocations?': 'string[]',
  'PreemptedByAllocation?': 'string',
  'PreviousAllocation?': 'string',
  'RescheduleTracker?': RescheduleTrackerSchema,
  'Resources?': ResourcesSchema,
  'Services?': type({ '[string]': 'string' }),
  'TaskGroup?': 'string',
  'TaskResources?': type({ '[string]': ResourcesSchema }),
  'TaskStates?': type({ '[string]': TaskStateSchema }),
})

export type Allocation = typeof AllocationSchema.infer

export const AllocationListStubSchema = type({
  'AllocatedResources?': AllocatedResourcesSchema,
  'ClientDescription?': 'string',
  'ClientStatus?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DeploymentStatus?': AllocDeploymentStatusSchema,
  'DesiredDescription?': 'string',
  'DesiredStatus?': 'string',
  'EvalID?': 'string',
  'FollowupEvalID?': 'string',
  'ID?': 'string',
  'JobID?': 'string',
  'JobType?': 'string',
  'JobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Name?': 'string',
  'Namespace?': 'string',
  'NodeID?': 'string',
  'NodeName?': 'string',
  'PreemptedAllocations?': 'string[]',
  'PreemptedByAllocation?': 'string',
  'RescheduleTracker?': RescheduleTrackerSchema,
  'TaskGroup?': 'string',
  'TaskStates?': type({ '[string]': TaskStateSchema }),
})

export type AllocationListStub = typeof AllocationListStubSchema.infer

export const AttributeSchema = type({
  'Bool?': 'boolean',
  'Float?': 'number',
  'Int?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'String?': 'string',
  'Unit?': 'string',
})

export type Attribute = typeof AttributeSchema.infer

export const AutopilotConfigurationSchema = type({
  'CleanupDeadServers?': 'boolean',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'DisableUpgradeMigration?': 'boolean',
  'EnableCustomUpgrades?': 'boolean',
  'EnableRedundancyZones?': 'boolean',
  'LastContactThreshold?': 'string',
  'MaxTrailingLogs?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'MinQuorum?': 'number.integer >= 0',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ServerStabilizationTime?': 'string',
})

export type AutopilotConfiguration = typeof AutopilotConfigurationSchema.infer

export const CSIControllerInfoSchema = type({
  'SupportsAttachDetach?': 'boolean',
  'SupportsClone?': 'boolean',
  'SupportsCondition?': 'boolean',
  'SupportsCreateDelete?': 'boolean',
  'SupportsCreateDeleteSnapshot?': 'boolean',
  'SupportsExpand?': 'boolean',
  'SupportsGet?': 'boolean',
  'SupportsGetCapacity?': 'boolean',
  'SupportsListSnapshots?': 'boolean',
  'SupportsListVolumes?': 'boolean',
  'SupportsListVolumesAttachedNodes?': 'boolean',
  'SupportsReadOnlyAttach?': 'boolean',
})

export type CSIControllerInfo = typeof CSIControllerInfoSchema.infer

export const CSITopologySchema = type({ 'Segments?': type({ '[string]': 'string' }) })

export type CSITopology = typeof CSITopologySchema.infer

export const CSINodeInfoSchema = type({
  'AccessibleTopology?': CSITopologySchema,
  'ID?': 'string',
  'MaxVolumes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'RequiresNodeStageVolume?': 'boolean',
  'SupportsCondition?': 'boolean',
  'SupportsExpand?': 'boolean',
  'SupportsStats?': 'boolean',
})

export type CSINodeInfo = typeof CSINodeInfoSchema.infer

export const CSIInfoSchema = type({
  'AllocID?': 'string',
  'ControllerInfo?': CSIControllerInfoSchema,
  'HealthDescription?': 'string',
  'Healthy?': 'boolean',
  'NodeInfo?': CSINodeInfoSchema,
  'PluginID?': 'string',
  'RequiresControllerPlugin?': 'boolean',
  'RequiresTopologies?': 'boolean',
  'UpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type CSIInfo = typeof CSIInfoSchema.infer

export const CSIPluginSchema = type({
  'Allocations?': type(AllocationListStubSchema).array(),
  'ControllerRequired?': 'boolean',
  'Controllers?': type({ '[string]': CSIInfoSchema }),
  'ControllersExpected?': 'number.integer',
  'ControllersHealthy?': 'number.integer',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Nodes?': type({ '[string]': CSIInfoSchema }),
  'NodesExpected?': 'number.integer',
  'NodesHealthy?': 'number.integer',
  'Provider?': 'string',
  'Version?': 'string',
})

export type CSIPlugin = typeof CSIPluginSchema.infer

export const CSIPluginListStubSchema = type({
  'ControllerRequired?': 'boolean',
  'ControllersExpected?': 'number.integer',
  'ControllersHealthy?': 'number.integer',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NodesExpected?': 'number.integer',
  'NodesHealthy?': 'number.integer',
  'Provider?': 'string',
})

export type CSIPluginListStub = typeof CSIPluginListStubSchema.infer

export const CSIPluginTypeSchema = type('string')

export type CSIPluginType = typeof CSIPluginTypeSchema.infer

export const CSISecretsSchema = type({ '[string]': 'string' })

export type CSISecrets = typeof CSISecretsSchema.infer

export const CSISnapshotSchema = type({
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ExternalSourceVolumeID?': 'string',
  'ID?': 'string',
  'IsReady?': 'boolean',
  'Name?': 'string',
  'Parameters?': type({ '[string]': 'string' }),
  'PluginID?': 'string',
  'Secrets?': CSISecretsSchema,
  'SizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'SourceVolumeID?': 'string',
})

export type CSISnapshot = typeof CSISnapshotSchema.infer

export const CSISnapshotCreateRequestSchema = type({
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'Snapshots?': type(CSISnapshotSchema).array(),
})

export type CSISnapshotCreateRequest = typeof CSISnapshotCreateRequestSchema.infer

export const CSISnapshotCreateResponseSchema = type({
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Snapshots?': type(CSISnapshotSchema).array(),
})

export type CSISnapshotCreateResponse = typeof CSISnapshotCreateResponseSchema.infer

export const CSISnapshotListResponseSchema = type({
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Snapshots?': type(CSISnapshotSchema).array(),
})

export type CSISnapshotListResponse = typeof CSISnapshotListResponseSchema.infer

export const CSITopologyRequestSchema = type({
  'Preferred?': type(CSITopologySchema).array(),
  'Required?': type(CSITopologySchema).array(),
})

export type CSITopologyRequest = typeof CSITopologyRequestSchema.infer

export const CSIVolumeCapabilitySchema = type({
  'AccessMode?': 'string',
  'AttachmentMode?': 'string',
})

export type CSIVolumeCapability = typeof CSIVolumeCapabilitySchema.infer

export const CSIVolumeSchema = type({
  'AccessMode?': 'string',
  'Allocations?': type(AllocationListStubSchema).array(),
  'AttachmentMode?': 'string',
  'Capacity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'CloneID?': 'string',
  'Context?': type({ '[string]': 'string' }),
  'ControllerRequired?': 'boolean',
  'ControllersExpected?': 'number.integer',
  'ControllersHealthy?': 'number.integer',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ExternalID?': 'string',
  'ID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'MountOptions?': CSIMountOptionsSchema,
  'Name?': 'string',
  'Namespace?': 'string',
  'NodesExpected?': 'number.integer',
  'NodesHealthy?': 'number.integer',
  'Parameters?': type({ '[string]': 'string' }),
  'PluginID?': 'string',
  'Provider?': 'string',
  'ProviderVersion?': 'string',
  'ReadAllocs?': type({ '[string]': AllocationSchema }),
  'RequestedCapabilities?': type(CSIVolumeCapabilitySchema).array(),
  'RequestedCapacityMax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'RequestedCapacityMin?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'RequestedTopologies?': CSITopologyRequestSchema,
  'ResourceExhausted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Schedulable?': 'boolean',
  'Secrets?': CSISecretsSchema,
  'SnapshotID?': 'string',
  'Topologies?': type(CSITopologySchema).array(),
  'WriteAllocs?': type({ '[string]': AllocationSchema }),
})

export type CSIVolume = typeof CSIVolumeSchema.infer

export const CSIVolumeAccessModeSchema = type('string')

export type CSIVolumeAccessMode = typeof CSIVolumeAccessModeSchema.infer

export const CSIVolumeAttachmentModeSchema = type('string')

export type CSIVolumeAttachmentMode = typeof CSIVolumeAttachmentModeSchema.infer

export const CSIVolumeCreateRequestSchema = type({
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'Volumes?': type(CSIVolumeSchema).array(),
})

export type CSIVolumeCreateRequest = typeof CSIVolumeCreateRequestSchema.infer

export const CSIVolumeExternalStubSchema = type({
  'CapacityBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'CloneID?': 'string',
  'ExternalID?': 'string',
  'IsAbnormal?': 'boolean',
  'PublishedExternalNodeIDs?': 'string[]',
  'SnapshotID?': 'string',
  'Status?': 'string',
  'VolumeContext?': type({ '[string]': 'string' }),
})

export type CSIVolumeExternalStub = typeof CSIVolumeExternalStubSchema.infer

export const CSIVolumeListExternalResponseSchema = type({
  'NextToken?': 'string',
  'Volumes?': type(CSIVolumeExternalStubSchema).array(),
})

export type CSIVolumeListExternalResponse = typeof CSIVolumeListExternalResponseSchema.infer

export const CSIVolumeListStubSchema = type({
  'AccessMode?': 'string',
  'AttachmentMode?': 'string',
  'ControllerRequired?': 'boolean',
  'ControllersExpected?': 'number.integer',
  'ControllersHealthy?': 'number.integer',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CurrentReaders?': 'number.integer',
  'CurrentWriters?': 'number.integer',
  'ExternalID?': 'string',
  'ID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Namespace?': 'string',
  'NodesExpected?': 'number.integer',
  'NodesHealthy?': 'number.integer',
  'PluginID?': 'string',
  'Provider?': 'string',
  'ResourceExhausted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Schedulable?': 'boolean',
  'Topologies?': type(CSITopologySchema).array(),
})

export type CSIVolumeListStub = typeof CSIVolumeListStubSchema.infer

export const CSIVolumeRegisterRequestSchema = type({
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'Volumes?': type(CSIVolumeSchema).array(),
})

export type CSIVolumeRegisterRequest = typeof CSIVolumeRegisterRequestSchema.infer

export const ConsulMeshConfigEntrySchema = type('unknown')

export type ConsulMeshConfigEntry = typeof ConsulMeshConfigEntrySchema.infer

export const ContextSchema = type('string')

export type Context = typeof ContextSchema.infer

export const DeploymentStateSchema = type({
  'AutoRevert?': 'boolean',
  'DesiredCanaries?': 'number.integer',
  'DesiredTotal?': 'number.integer',
  'HealthyAllocs?': 'number.integer',
  'PlacedAllocs?': 'number.integer',
  'PlacedCanaries?': 'string[]',
  'ProgressDeadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Promoted?': 'boolean',
  'RequireProgressBy?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'UnhealthyAllocs?': 'number.integer',
})

export type DeploymentState = typeof DeploymentStateSchema.infer

export const DeploymentSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ID?': 'string',
  'IsMultiregion?': 'boolean',
  'JobCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobSpecModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'TaskGroups?': type({ '[string]': DeploymentStateSchema }),
})

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentAllocHealthRequestSchema = type({
  'DeploymentID?': 'string',
  'HealthyAllocationIDs?': 'string[]',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'UnhealthyAllocationIDs?': 'string[]',
})

export type DeploymentAllocHealthRequest = typeof DeploymentAllocHealthRequestSchema.infer

export const DeploymentPauseRequestSchema = type({
  'DeploymentID?': 'string',
  'Namespace?': 'string',
  'Pause?': 'boolean',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type DeploymentPauseRequest = typeof DeploymentPauseRequestSchema.infer

export const DeploymentPromoteRequestSchema = type({
  'All?': 'boolean',
  'DeploymentID?': 'string',
  'Groups?': 'string[]',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type DeploymentPromoteRequest = typeof DeploymentPromoteRequestSchema.infer

export const DeploymentUnblockRequestSchema = type({
  'DeploymentID?': 'string',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type DeploymentUnblockRequest = typeof DeploymentUnblockRequestSchema.infer

export const DeploymentUpdateResponseSchema = type({
  'DeploymentModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalID?': 'string',
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'RevertedJobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type DeploymentUpdateResponse = typeof DeploymentUpdateResponseSchema.infer

export const DesiredUpdatesSchema = type({
  'Canary?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'DestructiveUpdate?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Ignore?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'InPlaceUpdate?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Migrate?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Place?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Preemptions?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Stop?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type DesiredUpdates = typeof DesiredUpdatesSchema.infer

export const DrainMetadataSchema = type({
  'AccessorID?': 'string',
  'Meta?': type({ '[string]': 'string' }),
  'StartedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Status?': 'string',
  'UpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DrainMetadata = typeof DrainMetadataSchema.infer

export const DrainSpecSchema = type({
  'Deadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'IgnoreSystemJobs?': 'boolean',
})

export type DrainSpec = typeof DrainSpecSchema.infer

export const DrainStatusSchema = type('string')

export type DrainStatus = typeof DrainStatusSchema.infer

export const DrainStrategySchema = type({
  'Deadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ForceDeadline?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'IgnoreSystemJobs?': 'boolean',
  'StartedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DrainStrategy = typeof DrainStrategySchema.infer

export const DriverInfoSchema = type({
  'Attributes?': type({ '[string]': 'string' }),
  'Detected?': 'boolean',
  'HealthDescription?': 'string',
  'Healthy?': 'boolean',
  'UpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DriverInfo = typeof DriverInfoSchema.infer

export const DurationSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export type Duration = typeof DurationSchema.infer

export const EvalOptionsSchema = type({ 'ForceReschedule?': 'boolean' })

export type EvalOptions = typeof EvalOptionsSchema.infer

export const EvaluationStubSchema = type({
  'BlockedEval?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DeploymentID?': 'string',
  'ID?': 'string',
  'JobID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Namespace?': 'string',
  'NextEval?': 'string',
  'NodeID?': 'string',
  'PreviousEval?': 'string',
  'Priority?': 'number.integer',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'TriggeredBy?': 'string',
  'Type?': 'string',
  'WaitUntil?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type EvaluationStub = typeof EvaluationStubSchema.infer

export const EvaluationSchema = type({
  'AnnotatePlan?': 'boolean',
  'BlockedEval?': 'string',
  'ClassEligibility?': type({ '[string]': 'boolean' }),
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'DeploymentID?': 'string',
  'EscapedComputedClass?': 'boolean',
  'FailedTGAllocs?': type({ '[string]': AllocationMetricSchema }),
  'ID?': 'string',
  'JobID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Namespace?': 'string',
  'NextEval?': 'string',
  'NodeID?': 'string',
  'NodeModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'PreviousEval?': 'string',
  'Priority?': 'number.integer',
  'QueuedAllocations?': type({ '[string]': 'number.integer' }),
  'QuotaLimitReached?': 'string',
  'RelatedEvals?': type(EvaluationStubSchema).array(),
  'SnapshotIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'TriggeredBy?': 'string',
  'Type?': 'string',
  'Wait?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'WaitUntil?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Evaluation = typeof EvaluationSchema.infer

export const FieldDiffSchema = type({
  'Annotations?': 'string[]',
  'Name?': 'string',
  'New?': 'string',
  'Old?': 'string',
  'Type?': 'string',
})

export type FieldDiff = typeof FieldDiffSchema.infer

export const FuzzyMatchSchema = type({ 'ID?': 'string', 'Scope?': 'string[]' })

export type FuzzyMatch = typeof FuzzyMatchSchema.infer

export const FuzzySearchRequestSchema = type({
  'AllowStale?': 'boolean',
  'AuthToken?': 'string',
  'Context?': 'string',
  'Filter?': 'string',
  'Headers?': type({ '[string]': 'string' }),
  'Namespace?': 'string',
  'NextToken?': 'string',
  'Params?': type({ '[string]': 'string' }),
  'PerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Prefix?': 'string',
  'Region?': 'string',
  'Reverse?': 'boolean',
  'Text?': 'string',
  'WaitIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'WaitTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type FuzzySearchRequest = typeof FuzzySearchRequestSchema.infer

export const FuzzySearchResponseSchema = type({
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Matches?': type({ '[string]': type(FuzzyMatchSchema).array() }),
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Truncations?': type({ '[string]': 'boolean' }),
})

export type FuzzySearchResponse = typeof FuzzySearchResponseSchema.infer

export const GaugeValueSchema = type({
  'Labels?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'Value?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type GaugeValue = typeof GaugeValueSchema.infer

export const HostNetworkInfoSchema = type({
  'CIDR?': 'string',
  'Interface?': 'string',
  'Name?': 'string',
  'ReservedPorts?': 'string',
})

export type HostNetworkInfo = typeof HostNetworkInfoSchema.infer

export const HostVolumeInfoSchema = type({ 'Path?': 'string', 'ReadOnly?': 'boolean' })

export type HostVolumeInfo = typeof HostVolumeInfoSchema.infer

export const JobChildrenSummarySchema = type({
  'Dead?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Pending?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Running?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type JobChildrenSummary = typeof JobChildrenSummarySchema.infer

export const JobDeregisterResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type JobDeregisterResponse = typeof JobDeregisterResponseSchema.infer

export const ObjectDiffSchema = scope({
  FieldDiffSchema: FieldDiffSchema,
  ObjectDiffSchema: {
    'Fields?': 'FieldDiffSchema[]',
    'Name?': 'string',
    'Objects?': 'ObjectDiffSchema[]',
    'Type?': 'string',
  },
}).export().ObjectDiffSchema

export type ObjectDiff = typeof ObjectDiffSchema.infer

export const TaskDiffSchema = type({
  'Annotations?': 'string[]',
  'Fields?': type(FieldDiffSchema).array(),
  'Name?': 'string',
  'Objects?': type(ObjectDiffSchema).array(),
  'Type?': 'string',
})

export type TaskDiff = typeof TaskDiffSchema.infer

export const TaskGroupDiffSchema = type({
  'Fields?': type(FieldDiffSchema).array(),
  'Name?': 'string',
  'Objects?': type(ObjectDiffSchema).array(),
  'Tasks?': type(TaskDiffSchema).array(),
  'Type?': 'string',
  'Updates?': type({ '[string]': 'number.integer >= 0 & number.integer <= 18446744073709552000' }),
})

export type TaskGroupDiff = typeof TaskGroupDiffSchema.infer

export const JobDiffSchema = type({
  'Fields?': type(FieldDiffSchema).array(),
  'ID?': 'string',
  'Objects?': type(ObjectDiffSchema).array(),
  'TaskGroups?': type(TaskGroupDiffSchema).array(),
  'Type?': 'string',
})

export type JobDiff = typeof JobDiffSchema.infer

export const JobDispatchRequestSchema = type({
  'JobID?': 'string',
  'Meta?': type({ '[string]': 'string' }),
  'Payload?': 'string',
})

export type JobDispatchRequest = typeof JobDispatchRequestSchema.infer

export const JobDispatchResponseSchema = type({
  'DispatchedJobID?': 'string',
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalID?': 'string',
  'JobCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type JobDispatchResponse = typeof JobDispatchResponseSchema.infer

export const JobEvaluateRequestSchema = type({
  'EvalOptions?': EvalOptionsSchema,
  'JobID?': 'string',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type JobEvaluateRequest = typeof JobEvaluateRequestSchema.infer

export const TaskGroupSummarySchema = type({
  'Complete?': 'number.integer',
  'Failed?': 'number.integer',
  'Lost?': 'number.integer',
  'Queued?': 'number.integer',
  'Running?': 'number.integer',
  'Starting?': 'number.integer',
  'Unknown?': 'number.integer',
})

export type TaskGroupSummary = typeof TaskGroupSummarySchema.infer

export const JobSummarySchema = type({
  'Children?': JobChildrenSummarySchema,
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'Summary?': type({ '[string]': TaskGroupSummarySchema }),
})

export type JobSummary = typeof JobSummarySchema.infer

export const JobListStubSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Datacenters?': 'string[]',
  'ID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobSummary?': JobSummarySchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Namespace?': 'string',
  'ParameterizedJob?': 'boolean',
  'ParentID?': 'string',
  'Periodic?': 'boolean',
  'Priority?': 'number.integer',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'Stop?': 'boolean',
  'SubmitTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Type?': 'string',
})

export type JobListStub = typeof JobListStubSchema.infer

export const JobPlanRequestSchema = type({
  'Diff?': 'boolean',
  'Job?': JobSchema,
  'Namespace?': 'string',
  'PolicyOverride?': 'boolean',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type JobPlanRequest = typeof JobPlanRequestSchema.infer

export const PlanAnnotationsSchema = type({
  'DesiredTGUpdates?': type({ '[string]': DesiredUpdatesSchema }),
  'PreemptedAllocs?': type(AllocationListStubSchema).array(),
})

export type PlanAnnotations = typeof PlanAnnotationsSchema.infer

export const JobPlanResponseSchema = type({
  'Annotations?': PlanAnnotationsSchema,
  'CreatedEvals?': type(EvaluationSchema).array(),
  'Diff?': JobDiffSchema,
  'FailedTGAllocs?': type({ '[string]': AllocationMetricSchema }),
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextPeriodicLaunch?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Warnings?': 'string',
})

export type JobPlanResponse = typeof JobPlanResponseSchema.infer

export const JobRegisterRequestSchema = type({
  'EnforceIndex?': 'boolean',
  'EvalPriority?': 'number.integer',
  'Job?': JobSchema,
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'PolicyOverride?': 'boolean',
  'PreserveCounts?': 'boolean',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type JobRegisterRequest = typeof JobRegisterRequestSchema.infer

export const JobRegisterResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Warnings?': 'string',
})

export type JobRegisterResponse = typeof JobRegisterResponseSchema.infer

export const JobRevertRequestSchema = type({
  'ConsulToken?': 'string',
  'EnforcePriorVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobID?': 'string',
  'JobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'VaultToken?': 'string',
})

export type JobRevertRequest = typeof JobRevertRequestSchema.infer

export const ScalingEventSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Error?': 'boolean',
  'EvalID?': 'string',
  'Message?': 'string',
  'Meta?': type({ '[string]': 'unknown' }),
  'PreviousCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Time?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type ScalingEvent = typeof ScalingEventSchema.infer

export const TaskGroupScaleStatusSchema = type({
  'Desired?': 'number.integer',
  'Events?': type(ScalingEventSchema).array(),
  'Healthy?': 'number.integer',
  'Placed?': 'number.integer',
  'Running?': 'number.integer',
  'Unhealthy?': 'number.integer',
})

export type TaskGroupScaleStatus = typeof TaskGroupScaleStatusSchema.infer

export const JobScaleStatusResponseSchema = type({
  'JobCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobStopped?': 'boolean',
  'Namespace?': 'string',
  'TaskGroups?': type({ '[string]': TaskGroupScaleStatusSchema }),
})

export type JobScaleStatusResponse = typeof JobScaleStatusResponseSchema.infer

export const JobStabilityRequestSchema = type({
  'JobID?': 'string',
  'JobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'Stable?': 'boolean',
})

export type JobStabilityRequest = typeof JobStabilityRequestSchema.infer

export const JobStabilityResponseSchema = type({
  'Index?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type JobStabilityResponse = typeof JobStabilityResponseSchema.infer

export const JobValidateRequestSchema = type({
  'Job?': JobSchema,
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
})

export type JobValidateRequest = typeof JobValidateRequestSchema.infer

export const JobValidateResponseSchema = type({
  'DriverConfigValidated?': 'boolean',
  'Error?': 'string',
  'ValidationErrors?': 'string[]',
  'Warnings?': 'string',
})

export type JobValidateResponse = typeof JobValidateResponseSchema.infer

export const JobVersionsResponseSchema = type({
  'Diffs?': type(JobDiffSchema).array(),
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Versions?': type(JobSchema).array(),
})

export type JobVersionsResponse = typeof JobVersionsResponseSchema.infer

export const JobsParseRequestSchema = type({
  'Canonicalize?': 'boolean',
  'JobHCL?': 'string',
  'hclv1?': 'boolean',
})

export type JobsParseRequest = typeof JobsParseRequestSchema.infer

export const SampledValueSchema = type({
  'Count?': 'number.integer',
  'Labels?': type({ '[string]': 'string' }),
  'Max?': 'number',
  'Mean?': 'number',
  'Min?': 'number',
  'Name?': 'string',
  'Rate?': 'number',
  'Stddev?': 'number',
  'Sum?': 'number',
})

export type SampledValue = typeof SampledValueSchema.infer

export const PointValueSchema = type({
  'Name?': 'string',
  'Points?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).array(),
})

export type PointValue = typeof PointValueSchema.infer

export const MetricsSummarySchema = type({
  'Counters?': type(SampledValueSchema).array(),
  'Gauges?': type(GaugeValueSchema).array(),
  'Points?': type(PointValueSchema).array(),
  'Samples?': type(SampledValueSchema).array(),
  'Timestamp?': 'string',
})

export type MetricsSummary = typeof MetricsSummarySchema.infer

export const NamespaceCapabilitiesSchema = type({
  'DisabledTaskDrivers?': 'string[]',
  'EnabledTaskDrivers?': 'string[]',
})

export type NamespaceCapabilities = typeof NamespaceCapabilitiesSchema.infer

export const NamespaceSchema = type({
  'Capabilities?': NamespaceCapabilitiesSchema,
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Description?': 'string',
  'Meta?': type({ '[string]': 'string' }),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Quota?': 'string',
})

export type Namespace = typeof NamespaceSchema.infer

export const NodeEventSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Details?': type({ '[string]': 'string' }),
  'Message?': 'string',
  'Subsystem?': 'string',
  'Timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type NodeEvent = typeof NodeEventSchema.infer

export const NodeCpuResourcesSchema = type({
  'CpuShares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ReservableCpuCores?': type('number.integer >= 0 & number.integer <= 65535').array(),
  'TotalCpuCores?': 'number.integer >= 0 & number.integer <= 65535',
})

export type NodeCpuResources = typeof NodeCpuResourcesSchema.infer

export const NodeDeviceLocalitySchema = type({ 'PciBusID?': 'string' })

export type NodeDeviceLocality = typeof NodeDeviceLocalitySchema.infer

export const NodeDeviceSchema = type({
  'HealthDescription?': 'string',
  'Healthy?': 'boolean',
  'ID?': 'string',
  'Locality?': NodeDeviceLocalitySchema,
})

export type NodeDevice = typeof NodeDeviceSchema.infer

export const NodeDeviceResourceSchema = type({
  'Attributes?': type({ '[string]': AttributeSchema }),
  'Instances?': type(NodeDeviceSchema).array(),
  'Name?': 'string',
  'Type?': 'string',
  'Vendor?': 'string',
})

export type NodeDeviceResource = typeof NodeDeviceResourceSchema.infer

export const NodeDiskResourcesSchema = type({
  'DiskMB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type NodeDiskResources = typeof NodeDiskResourcesSchema.infer

export const NodeMemoryResourcesSchema = type({
  'MemoryMB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type NodeMemoryResources = typeof NodeMemoryResourcesSchema.infer

export const NodeResourcesSchema = type({
  'Cpu?': NodeCpuResourcesSchema,
  'Devices?': type(NodeDeviceResourceSchema).array(),
  'Disk?': NodeDiskResourcesSchema,
  'MaxDynamicPort?': 'number.integer',
  'Memory?': NodeMemoryResourcesSchema,
  'MinDynamicPort?': 'number.integer',
  'Networks?': type(NetworkResourceSchema).array(),
})

export type NodeResources = typeof NodeResourcesSchema.infer

export const NodeReservedCpuResourcesSchema = type({
  'CpuShares?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type NodeReservedCpuResources = typeof NodeReservedCpuResourcesSchema.infer

export const NodeReservedDiskResourcesSchema = type({
  'DiskMB?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type NodeReservedDiskResources = typeof NodeReservedDiskResourcesSchema.infer

export const NodeReservedMemoryResourcesSchema = type({
  'MemoryMB?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type NodeReservedMemoryResources = typeof NodeReservedMemoryResourcesSchema.infer

export const NodeReservedNetworkResourcesSchema = type({ 'ReservedHostPorts?': 'string' })

export type NodeReservedNetworkResources = typeof NodeReservedNetworkResourcesSchema.infer

export const NodeReservedResourcesSchema = type({
  'Cpu?': NodeReservedCpuResourcesSchema,
  'Disk?': NodeReservedDiskResourcesSchema,
  'Memory?': NodeReservedMemoryResourcesSchema,
  'Networks?': NodeReservedNetworkResourcesSchema,
})

export type NodeReservedResources = typeof NodeReservedResourcesSchema.infer

export const NodeSchema = type({
  'Attributes?': type({ '[string]': 'string' }),
  'CSIControllerPlugins?': type({ '[string]': CSIInfoSchema }),
  'CSINodePlugins?': type({ '[string]': CSIInfoSchema }),
  'CgroupParent?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Datacenter?': 'string',
  'Drain?': 'boolean',
  'DrainStrategy?': DrainStrategySchema,
  'Drivers?': type({ '[string]': DriverInfoSchema }),
  'Events?': type(NodeEventSchema).array(),
  'HTTPAddr?': 'string',
  'HostNetworks?': type({ '[string]': HostNetworkInfoSchema }),
  'HostVolumes?': type({ '[string]': HostVolumeInfoSchema }),
  'ID?': 'string',
  'LastDrain?': DrainMetadataSchema,
  'Links?': type({ '[string]': 'string' }),
  'Meta?': type({ '[string]': 'string' }),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'NodeClass?': 'string',
  'NodeResources?': NodeResourcesSchema,
  'Reserved?': ResourcesSchema,
  'ReservedResources?': NodeReservedResourcesSchema,
  'Resources?': ResourcesSchema,
  'SchedulingEligibility?': 'string',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'StatusUpdatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'TLSEnabled?': 'boolean',
})

export type Node = typeof NodeSchema.infer

export const NodeDrainUpdateResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalIDs?': 'string[]',
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NodeModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type NodeDrainUpdateResponse = typeof NodeDrainUpdateResponseSchema.infer

export const NodeEligibilityUpdateResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalIDs?': 'string[]',
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NodeModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type NodeEligibilityUpdateResponse = typeof NodeEligibilityUpdateResponseSchema.infer

export const NodeListStubSchema = type({
  'Address?': 'string',
  'Attributes?': type({ '[string]': 'string' }),
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Datacenter?': 'string',
  'Drain?': 'boolean',
  'Drivers?': type({ '[string]': DriverInfoSchema }),
  'ID?': 'string',
  'LastDrain?': DrainMetadataSchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'NodeClass?': 'string',
  'NodeResources?': NodeResourcesSchema,
  'ReservedResources?': NodeReservedResourcesSchema,
  'SchedulingEligibility?': 'string',
  'Status?': 'string',
  'StatusDescription?': 'string',
  'Version?': 'string',
})

export type NodeListStub = typeof NodeListStubSchema.infer

export const NodePurgeResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalIDs?': 'string[]',
  'NodeModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type NodePurgeResponse = typeof NodePurgeResponseSchema.infer

export const NodeUpdateDrainRequestSchema = type({
  'DrainSpec?': DrainSpecSchema,
  'MarkEligible?': 'boolean',
  'Meta?': type({ '[string]': 'string' }),
  'NodeID?': 'string',
})

export type NodeUpdateDrainRequest = typeof NodeUpdateDrainRequestSchema.infer

export const NodeUpdateEligibilityRequestSchema = type({
  'Eligibility?': 'string',
  'NodeID?': 'string',
})

export type NodeUpdateEligibilityRequest = typeof NodeUpdateEligibilityRequestSchema.infer

export const OneTimeTokenSchema = type({
  'AccessorID?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ExpiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'OneTimeSecretID?': 'string',
})

export type OneTimeToken = typeof OneTimeTokenSchema.infer

export const OneTimeTokenExchangeRequestSchema = type({ 'OneTimeSecretID?': 'string' })

export type OneTimeTokenExchangeRequest = typeof OneTimeTokenExchangeRequestSchema.infer

export const ServerHealthSchema = type({
  'Address?': 'string',
  'Healthy?': 'boolean',
  'ID?': 'string',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'LastTerm?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Leader?': 'boolean',
  'Name?': 'string',
  'SerfStatus?': 'string',
  'StableSince?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Version?': 'string',
  'Voter?': 'boolean',
})

export type ServerHealth = typeof ServerHealthSchema.infer

export const OperatorHealthReplySchema = type({
  'FailureTolerance?': 'number.integer',
  'Healthy?': 'boolean',
  'Servers?': type(ServerHealthSchema).array(),
})

export type OperatorHealthReply = typeof OperatorHealthReplySchema.infer

export const PeriodicForceResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalID?': 'string',
  'Index?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
})

export type PeriodicForceResponse = typeof PeriodicForceResponseSchema.infer

export const PreemptionConfigSchema = type({
  'BatchSchedulerEnabled?': 'boolean',
  'ServiceSchedulerEnabled?': 'boolean',
  'SysBatchSchedulerEnabled?': 'boolean',
  'SystemSchedulerEnabled?': 'boolean',
})

export type PreemptionConfig = typeof PreemptionConfigSchema.infer

export const QuotaLimitSchema = type({
  'Hash?': 'string',
  'Region?': 'string',
  'RegionLimit?': ResourcesSchema,
  'VariablesLimit?': 'number.integer',
})

export type QuotaLimit = typeof QuotaLimitSchema.infer

export const QuotaSpecSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Description?': 'string',
  'Limits?': type(QuotaLimitSchema).array(),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
})

export type QuotaSpec = typeof QuotaSpecSchema.infer

export const QuotasSchema = type('unknown')

export type Quotas = typeof QuotasSchema.infer

export const RaftServerSchema = type({
  'Address?': 'string',
  'ID?': 'string',
  'Leader?': 'boolean',
  'Node?': 'string',
  'RaftProtocol?': 'string',
  'Voter?': 'boolean',
})

export type RaftServer = typeof RaftServerSchema.infer

export const RaftConfigurationSchema = type({
  'Index?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Servers?': type(RaftServerSchema).array(),
})

export type RaftConfiguration = typeof RaftConfigurationSchema.infer

export const ScalingPolicyListStubSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Enabled?': 'boolean',
  'ID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Target?': type({ '[string]': 'string' }),
  'Type?': 'string',
})

export type ScalingPolicyListStub = typeof ScalingPolicyListStubSchema.infer

export const ScalingRequestSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Error?': 'boolean',
  'Message?': 'string',
  'Meta?': type({ '[string]': 'unknown' }),
  'Namespace?': 'string',
  'PolicyOverride?': 'boolean',
  'Region?': 'string',
  'SecretID?': 'string',
  'Target?': type({ '[string]': 'string' }),
})

export type ScalingRequest = typeof ScalingRequestSchema.infer

export const SchedulerAlgorithmSchema = type('string')

export type SchedulerAlgorithm = typeof SchedulerAlgorithmSchema.infer

export const SchedulerConfigurationSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'MemoryOversubscriptionEnabled?': 'boolean',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'PauseEvalBroker?': 'boolean',
  'PreemptionConfig?': PreemptionConfigSchema,
  'RejectJobRegistration?': 'boolean',
  'SchedulerAlgorithm?': 'string',
})

export type SchedulerConfiguration = typeof SchedulerConfigurationSchema.infer

export const SchedulerConfigurationResponseSchema = type({
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'SchedulerConfig?': SchedulerConfigurationSchema,
})

export type SchedulerConfigurationResponse = typeof SchedulerConfigurationResponseSchema.infer

export const SchedulerSetConfigurationResponseSchema = type({
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Updated?': 'boolean',
})

export type SchedulerSetConfigurationResponse = typeof SchedulerSetConfigurationResponseSchema.infer

export const SearchRequestSchema = type({
  'AllowStale?': 'boolean',
  'AuthToken?': 'string',
  'Context?': 'string',
  'Filter?': 'string',
  'Headers?': type({ '[string]': 'string' }),
  'Namespace?': 'string',
  'NextToken?': 'string',
  'Params?': type({ '[string]': 'string' }),
  'PerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Prefix?': 'string',
  'Region?': 'string',
  'Reverse?': 'boolean',
  'WaitIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'WaitTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type SearchRequest = typeof SearchRequestSchema.infer

export const SearchResponseSchema = type({
  'KnownLeader?': 'boolean',
  'LastContact?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Matches?': type({ '[string]': 'string[]' }),
  'NextToken?': 'string',
  'RequestTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Truncations?': type({ '[string]': 'boolean' }),
})

export type SearchResponse = typeof SearchResponseSchema.infer

export const ServiceRegistrationSchema = type({
  'Address?': 'string',
  'AllocID?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Datacenter?': 'string',
  'ID?': 'string',
  'JobID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'NodeID?': 'string',
  'Port?': 'number.integer',
  'ServiceName?': 'string',
  'Tags?': 'string[]',
})

export type ServiceRegistration = typeof ServiceRegistrationSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Time = typeof TimeSchema.infer

export const VariableItemsSchema = type({ '[string]': 'string' })

export type VariableItems = typeof VariableItemsSchema.infer

export const VariableSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': VariableItemsSchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Namespace?': 'string',
  'Path?': 'string',
})

export type Variable = typeof VariableSchema.infer

export const VariableMetadataSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'CreateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ModifyTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Namespace?': 'string',
  'Path?': 'string',
})

export type VariableMetadata = typeof VariableMetadataSchema.infer

export const Float32Schema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type Float32 = typeof Float32Schema.infer

export const Float64Schema = type('number')

export type Float64 = typeof Float64Schema.infer

export const IntSchema = type('number.integer')

export type Int = typeof IntSchema.infer

export const Int8Schema = type('number.integer >= -128 & number.integer <= 127')

export type Int8 = typeof Int8Schema.infer

export const Int32Schema = type('number.integer >= -2147483648 & number.integer <= 2147483647')

export type Int32 = typeof Int32Schema.infer

export const Int64Schema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export type Int64 = typeof Int64Schema.infer

export const UintSchema = type('number.integer >= 0')

export type Uint = typeof UintSchema.infer

export const Uint8Schema = type('number.integer >= 0 & number.integer <= 255')

export type Uint8 = typeof Uint8Schema.infer

export const Uint16Schema = type('number.integer >= 0 & number.integer <= 65535')

export type Uint16 = typeof Uint16Schema.infer

export const Uint64Schema = type('number.integer >= 0 & number.integer <= 18446744073709552000')

export type Uint64 = typeof Uint64Schema.infer

export const ACLPolicyNameParamParamsSchema = type('string')
export const ACLTokenAccessorParamParamsSchema = type('string')
export const AllParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const AllocIDParamParamsSchema = type('string')
export const AllocNoShutdownDelayParamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const AllocationResourcesParamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const AllocationsTasksStatesParamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const DeploymentIDParamParamsSchema = type('string')
export const EvalIDParamParamsSchema = type('string')
export const IdempotencyTokenParamParamsSchema = type('string')
export const IndexHeaderParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const JobAllocationsParamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const JobDiffsParamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const JobGlobalParamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const JobNameParamParamsSchema = type('string')
export const JobPurgeParamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const MetricsFormatParamParamsSchema = type('string')
export const NamespaceNameParamParamsSchema = type('string')
export const NamespaceParamParamsSchema = type('string')
export const NextTokenParamParamsSchema = type('string')
export const NodeIdParamParamsSchema = type('string')
export const NodeResourcesParamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const NomadTokenHeaderParamsSchema = type('string')
export const PerPageParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const PluginIDParamParamsSchema = type('string')
export const PrefixParamParamsSchema = type('string')
export const QuotaSpecNameParamParamsSchema = type('string')
export const RegionParamParamsSchema = type('string')
export const ScalingPolicyIDParamParamsSchema = type('string')
export const SnapshotIDParamParamsSchema = type('string')
export const StaleParamParamsSchema = type('string')
export const VariableCASParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const VariablePathParamsSchema = type('string')
export const VolumeActionParamParamsSchema = type('string')
export const VolumeForceParamParamsSchema = type('string')
export const VolumeIDParamParamsSchema = type('string')
export const VolumeNodeIDParamParamsSchema = type('string')
export const VolumeNodeParamParamsSchema = type('string')
export const VolumePluginIDParamParamsSchema = type('string')
export const VolumeTypeParamParamsSchema = type('string')
export const WaitParamParamsSchema = type('string')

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
      schema: type('number.integer'),
    },
  },
}
export const CreateQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
  },
}
export const DeleteACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
  },
}
export const DeleteACLTokenResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
  },
}
export const DeleteNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
  },
}
export const DeleteVariableResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
  },
}
export const DeleteVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
  },
}
export const DetachOrDeleteVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const ForbiddenResponseResponse = { description: 'Forbidden' }
export const GetACLPoliciesResponseResponse = {
  content: { 'application/json': { schema: type(ACLPolicyListStubSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetACLTokensResponseResponse = {
  content: { 'application/json': { schema: type(ACLTokenListStubSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetAllocationServicesResponseResponse = {
  content: { 'application/json': { schema: type(ServiceRegistrationSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetAllocationsResponseResponse = {
  content: { 'application/json': { schema: type(AllocationListStubSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetDeploymentAllocationsResponseResponse = {
  content: { 'application/json': { schema: type(AllocationListStubSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetDeploymentsResponseResponse = {
  content: { 'application/json': { schema: type(DeploymentSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetEvaluationAllocationsResponseResponse = {
  content: { 'application/json': { schema: type(AllocationListStubSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetEvaluationsResponseResponse = {
  content: { 'application/json': { schema: type(EvaluationSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetJobAllocationsResponseResponse = {
  content: { 'application/json': { schema: type(AllocationListStubSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetJobDeploymentsResponseResponse = {
  content: { 'application/json': { schema: type(DeploymentSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetJobEvaluationsResponseResponse = {
  content: { 'application/json': { schema: type(EvaluationSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetJobsResponseResponse = {
  content: { 'application/json': { schema: type(JobListStubSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetNamespacesResponseResponse = {
  content: { 'application/json': { schema: type(NamespaceSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetNodeAllocationsResponseResponse = {
  content: { 'application/json': { schema: type(AllocationListStubSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetNodesResponseResponse = {
  content: { 'application/json': { schema: type(NodeListStubSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetPluginCSIResponseResponse = {
  content: { 'application/json': { schema: type(CSIPluginSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetPluginsResponseResponse = {
  content: { 'application/json': { schema: type(CSIPluginListStubSchema).array() } },
  description: '',
}
export const GetQuotaSpecResponseResponse = {
  content: { 'application/json': { schema: QuotaSpecSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetQuotasResponseResponse = {
  content: { 'application/json': { schema: type('unknown[]') } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetRegionsResponseResponse = {
  content: { 'application/json': { schema: type('string[]') } },
  description: '',
}
export const GetScalingPoliciesResponseResponse = {
  content: { 'application/json': { schema: type(ScalingPolicyListStubSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetStatusLeaderResponseResponse = {
  content: { 'application/json': { schema: type('string') } },
  description: '',
}
export const GetStatusPeersResponseResponse = {
  content: { 'application/json': { schema: type('string[]') } },
  description: '',
}
export const GetVariableResponseResponse = {
  content: { 'application/json': { schema: VariableSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetVariablesListResponseResponse = {
  content: { 'application/json': { schema: type(VariableMetadataSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const GetVolumesResponseResponse = {
  content: { 'application/json': { schema: type(CSIVolumeListStubSchema).array() } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
  },
}
export const PostACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
  },
}
export const PostNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
  },
}
export const PostQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
  },
}
export const PostVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
  },
}
export const PostVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const PutOperatorAutopilotConfigurationResponseResponse = {
  content: { 'application/json': { schema: type('boolean') } },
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
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: type('boolean'),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: type('number.integer'),
    },
  },
}
export const DefaultResponse = { description: '' }

export const postAclBootstrapHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  response: { '~standard': ACLTokenSchema['~standard'] },
})

export const getAclPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ACLPolicyListStubSchema).array()['~standard'] },
})

export const getAclPolicyPolicyNameHandler = defineHandler({
  param: { '~standard': type({ policyName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': ACLPolicySchema['~standard'] },
})

export const postAclPolicyPolicyNameHandler = defineHandler({
  param: { '~standard': type({ policyName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': ACLPolicySchema['~standard'] },
})

export const deleteAclPolicyPolicyNameHandler = defineHandler({
  param: { '~standard': type({ policyName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
})

export const getAclTokenHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': ACLTokenSchema['~standard'] },
})

export const getAclTokenTokenAccessorHandler = defineHandler({
  param: { '~standard': type({ tokenAccessor: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': ACLTokenSchema['~standard'] },
})

export const postAclTokenTokenAccessorHandler = defineHandler({
  param: { '~standard': type({ tokenAccessor: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': ACLTokenSchema['~standard'] },
  response: { '~standard': ACLTokenSchema['~standard'] },
})

export const deleteAclTokenTokenAccessorHandler = defineHandler({
  param: { '~standard': type({ tokenAccessor: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
})

export const postAclTokenOnetimeHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  response: { '~standard': OneTimeTokenSchema['~standard'] },
})

export const postAclTokenOnetimeExchangeHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': OneTimeTokenExchangeRequestSchema['~standard'] },
  response: { '~standard': ACLTokenSchema['~standard'] },
})

export const getAclTokensHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ACLTokenListStubSchema).array()['~standard'] },
})

export const getAllocationAllocIDHandler = defineHandler({
  param: { '~standard': type({ allocID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': AllocationSchema['~standard'] },
})

export const getAllocationAllocIDServicesHandler = defineHandler({
  param: { '~standard': type({ allocID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ServiceRegistrationSchema).array()['~standard'] },
})

export const postAllocationAllocIDStopHandler = defineHandler({
  param: { '~standard': type({ allocID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
      'no_shutdown_delay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': AllocStopResponseSchema['~standard'] },
})

export const getAllocationsHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
      'resources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'task_states?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AllocationListStubSchema).array()['~standard'] },
})

export const getDeploymentDeploymentIDHandler = defineHandler({
  param: { '~standard': type({ deploymentID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const postDeploymentAllocationHealthDeploymentIDHandler = defineHandler({
  param: { '~standard': type({ deploymentID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': DeploymentAllocHealthRequestSchema['~standard'] },
  response: { '~standard': DeploymentUpdateResponseSchema['~standard'] },
})

export const getDeploymentAllocationsDeploymentIDHandler = defineHandler({
  param: { '~standard': type({ deploymentID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AllocationListStubSchema).array()['~standard'] },
})

export const postDeploymentFailDeploymentIDHandler = defineHandler({
  param: { '~standard': type({ deploymentID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  response: { '~standard': DeploymentUpdateResponseSchema['~standard'] },
})

export const postDeploymentPauseDeploymentIDHandler = defineHandler({
  param: { '~standard': type({ deploymentID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': DeploymentPauseRequestSchema['~standard'] },
  response: { '~standard': DeploymentUpdateResponseSchema['~standard'] },
})

export const postDeploymentPromoteDeploymentIDHandler = defineHandler({
  param: { '~standard': type({ deploymentID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': DeploymentPromoteRequestSchema['~standard'] },
  response: { '~standard': DeploymentUpdateResponseSchema['~standard'] },
})

export const postDeploymentUnblockDeploymentIDHandler = defineHandler({
  param: { '~standard': type({ deploymentID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': DeploymentUnblockRequestSchema['~standard'] },
  response: { '~standard': DeploymentUpdateResponseSchema['~standard'] },
})

export const getDeploymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(DeploymentSchema).array()['~standard'] },
})

export const getEvaluationEvalIDHandler = defineHandler({
  param: { '~standard': type({ evalID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': EvaluationSchema['~standard'] },
})

export const getEvaluationEvalIDAllocationsHandler = defineHandler({
  param: { '~standard': type({ evalID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AllocationListStubSchema).array()['~standard'] },
})

export const getEvaluationsHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(EvaluationSchema).array()['~standard'] },
})

export const getJobJobNameHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': JobSchema['~standard'] },
})

export const postJobJobNameHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': JobRegisterRequestSchema['~standard'] },
  response: { '~standard': JobRegisterResponseSchema['~standard'] },
})

export const deleteJobJobNameHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
      'purge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'global?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  response: { '~standard': JobDeregisterResponseSchema['~standard'] },
})

export const getJobJobNameAllocationsHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AllocationListStubSchema).array()['~standard'] },
})

export const getJobJobNameDeploymentHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const getJobJobNameDeploymentsHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
      'all?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(DeploymentSchema).array()['~standard'] },
})

export const postJobJobNameDispatchHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': JobDispatchRequestSchema['~standard'] },
  response: { '~standard': JobDispatchResponseSchema['~standard'] },
})

export const postJobJobNameEvaluateHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': JobEvaluateRequestSchema['~standard'] },
  response: { '~standard': JobRegisterResponseSchema['~standard'] },
})

export const getJobJobNameEvaluationsHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(EvaluationSchema).array()['~standard'] },
})

export const postJobJobNamePeriodicForceHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  response: { '~standard': PeriodicForceResponseSchema['~standard'] },
})

export const postJobJobNamePlanHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': JobPlanRequestSchema['~standard'] },
  response: { '~standard': JobPlanResponseSchema['~standard'] },
})

export const postJobJobNameRevertHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': JobRevertRequestSchema['~standard'] },
  response: { '~standard': JobRegisterResponseSchema['~standard'] },
})

export const getJobJobNameScaleHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': JobScaleStatusResponseSchema['~standard'] },
})

export const postJobJobNameScaleHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': ScalingRequestSchema['~standard'] },
  response: { '~standard': JobRegisterResponseSchema['~standard'] },
})

export const postJobJobNameStableHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': JobStabilityRequestSchema['~standard'] },
  response: { '~standard': JobStabilityResponseSchema['~standard'] },
})

export const getJobJobNameSummaryHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': JobSummarySchema['~standard'] },
})

export const getJobJobNameVersionsHandler = defineHandler({
  param: { '~standard': type({ jobName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
      'diffs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': JobVersionsResponseSchema['~standard'] },
})

export const getJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(JobListStubSchema).array()['~standard'] },
})

export const postJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': JobRegisterRequestSchema['~standard'] },
  response: { '~standard': JobRegisterResponseSchema['~standard'] },
})

export const postJobsParseHandler = defineHandler({
  json: { '~standard': JobsParseRequestSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const getMetricsHandler = defineHandler({
  query: { '~standard': type({ 'format?': 'string' })['~standard'] },
  response: { '~standard': MetricsSummarySchema['~standard'] },
})

export const postNamespaceHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
})

export const getNamespaceNamespaceNameHandler = defineHandler({
  param: { '~standard': type({ namespaceName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': NamespaceSchema['~standard'] },
})

export const postNamespaceNamespaceNameHandler = defineHandler({
  param: { '~standard': type({ namespaceName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': NamespaceSchema['~standard'] },
})

export const deleteNamespaceNamespaceNameHandler = defineHandler({
  param: { '~standard': type({ namespaceName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
})

export const getNamespacesHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(NamespaceSchema).array()['~standard'] },
})

export const getNodeNodeIdHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': NodeSchema['~standard'] },
})

export const getNodeNodeIdAllocationsHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AllocationListStubSchema).array()['~standard'] },
})

export const postNodeNodeIdDrainHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': NodeUpdateDrainRequestSchema['~standard'] },
  response: { '~standard': NodeDrainUpdateResponseSchema['~standard'] },
})

export const postNodeNodeIdEligibilityHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': NodeUpdateEligibilityRequestSchema['~standard'] },
  response: { '~standard': NodeEligibilityUpdateResponseSchema['~standard'] },
})

export const postNodeNodeIdPurgeHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': NodePurgeResponseSchema['~standard'] },
})

export const getNodesHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
      'resources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(NodeListStubSchema).array()['~standard'] },
})

export const getOperatorAutopilotConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': AutopilotConfigurationSchema['~standard'] },
})

export const putOperatorAutopilotConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': AutopilotConfigurationSchema['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getOperatorAutopilotHealthHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperatorHealthReplySchema['~standard'] },
})

export const getOperatorRaftConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': RaftConfigurationSchema['~standard'] },
})

export const deleteOperatorRaftPeerHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
})

export const getOperatorSchedulerConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': SchedulerConfigurationResponseSchema['~standard'] },
})

export const postOperatorSchedulerConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': SchedulerConfigurationSchema['~standard'] },
  response: { '~standard': SchedulerSetConfigurationResponseSchema['~standard'] },
})

export const getPluginCsiPluginIDHandler = defineHandler({
  param: { '~standard': type({ pluginID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CSIPluginSchema).array()['~standard'] },
})

export const getPluginsHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CSIPluginListStubSchema).array()['~standard'] },
})

export const postQuotaHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': QuotaSpecSchema['~standard'] },
})

export const getQuotaSpecNameHandler = defineHandler({
  param: { '~standard': type({ specName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': QuotaSpecSchema['~standard'] },
})

export const postQuotaSpecNameHandler = defineHandler({
  param: { '~standard': type({ specName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': QuotaSpecSchema['~standard'] },
})

export const deleteQuotaSpecNameHandler = defineHandler({
  param: { '~standard': type({ specName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
})

export const getQuotasHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const getRegionsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getScalingPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ScalingPolicyListStubSchema).array()['~standard'] },
})

export const getScalingPolicyPolicyIDHandler = defineHandler({
  param: { '~standard': type({ policyID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': ScalingPolicySchema['~standard'] },
})

export const postSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': SearchRequestSchema['~standard'] },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const postSearchFuzzyHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': FuzzySearchRequestSchema['~standard'] },
  response: { '~standard': FuzzySearchResponseSchema['~standard'] },
})

export const getStatusLeaderHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getStatusPeersHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putSystemGcHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
})

export const putSystemReconcileSummariesHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
})

export const postValidateJobHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': JobValidateRequestSchema['~standard'] },
  response: { '~standard': JobValidateResponseSchema['~standard'] },
})

export const getVarPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': VariableSchema['~standard'] },
})

export const putVarPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
      'cas?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': VariableSchema['~standard'] },
  response: { '~standard': VariableSchema['~standard'] },
})

export const postVarPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
      'cas?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': VariableSchema['~standard'] },
  response: { '~standard': VariableSchema['~standard'] },
})

export const deleteVarPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
      'cas?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': VariableSchema['~standard'] },
})

export const getVarsHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(VariableMetadataSchema).array()['~standard'] },
})

export const getVolumeCsiVolumeIdHandler = defineHandler({
  param: { '~standard': type({ volumeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': CSIVolumeSchema['~standard'] },
})

export const postVolumeCsiVolumeIdHandler = defineHandler({
  param: { '~standard': type({ volumeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': CSIVolumeRegisterRequestSchema['~standard'] },
})

export const deleteVolumeCsiVolumeIdHandler = defineHandler({
  param: { '~standard': type({ volumeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
      'force?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
})

export const postVolumeCsiVolumeIdActionHandler = defineHandler({
  param: { '~standard': type({ volumeId: 'string', action: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': CSIVolumeCreateRequestSchema['~standard'] },
})

export const deleteVolumeCsiVolumeIdActionHandler = defineHandler({
  param: { '~standard': type({ volumeId: 'string', action: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
      'node?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
})

export const getVolumesHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
      'node_id?': 'string',
      'plugin_id?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CSIVolumeListStubSchema).array()['~standard'] },
})

export const postVolumesHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': CSIVolumeRegisterRequestSchema['~standard'] },
})

export const getVolumesExternalHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
      'plugin_id?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': CSIVolumeListExternalResponseSchema['~standard'] },
})

export const getVolumesSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'wait?': 'string',
      'stale?': 'string',
      'prefix?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': 'string',
      'plugin_id?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-nomad-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': CSISnapshotListResponseSchema['~standard'] },
})

export const postVolumesSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
  json: { '~standard': CSISnapshotCreateRequestSchema['~standard'] },
  response: { '~standard': CSISnapshotCreateResponseSchema['~standard'] },
})

export const deleteVolumesSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      'region?': 'string',
      'namespace?': 'string',
      'idempotency_token?': 'string',
      'plugin_id?': 'string',
      'snapshot_id?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nomad-token?': 'string' })['~standard'] },
})
