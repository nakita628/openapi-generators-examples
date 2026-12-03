import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const JobACLSchema = type({
  'Group?': 'string',
  'JobID?': 'string',
  'Namespace?': 'string',
  'Task?': 'string',
}).configure({ ref: 'JobACL' })

export type JobACL = typeof JobACLSchema.infer

export const ACLPolicySchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Description?': 'string',
  'JobACL?': JobACLSchema,
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Rules?': 'string',
}).configure({ ref: 'ACLPolicy' })

export type ACLPolicy = typeof ACLPolicySchema.infer

export const ACLPolicyListStubSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Description?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
}).configure({ ref: 'ACLPolicyListStub' })

export type ACLPolicyListStub = typeof ACLPolicyListStubSchema.infer

export const ACLTokenRoleLinkSchema = type({ 'ID?': 'string', 'Name?': 'string' }).configure({
  ref: 'ACLTokenRoleLink',
})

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
}).configure({ ref: 'ACLToken' })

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
}).configure({ ref: 'ACLTokenListStub' })

export type ACLTokenListStub = typeof ACLTokenListStubSchema.infer

export const AffinitySchema = type({
  'LTarget?': 'string',
  'Operand?': 'string',
  'RTarget?': 'string',
  'Weight?': 'number.integer >= -128 & number.integer <= 127',
}).configure({ ref: 'Affinity' })

export type Affinity = typeof AffinitySchema.infer

export const AllocDeploymentStatusSchema = type({
  'Canary?': 'boolean',
  'Healthy?': 'boolean',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'AllocDeploymentStatus' })

export type AllocDeploymentStatus = typeof AllocDeploymentStatusSchema.infer

export const AllocStopResponseSchema = type({
  'EvalID?': 'string',
  'Index?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
}).configure({ ref: 'AllocStopResponse' })

export type AllocStopResponse = typeof AllocStopResponseSchema.infer

export const AllocatedCpuResourcesSchema = type({
  'CpuShares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'AllocatedCpuResources' })

export type AllocatedCpuResources = typeof AllocatedCpuResourcesSchema.infer

export const AllocatedDeviceResourceSchema = type({
  'DeviceIDs?': 'string[]',
  'Name?': 'string',
  'Type?': 'string',
  'Vendor?': 'string',
}).configure({ ref: 'AllocatedDeviceResource' })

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
}).configure({ ref: 'AllocatedMemoryResources' })

export type AllocatedMemoryResources = typeof AllocatedMemoryResourcesSchema.infer

export const DNSConfigSchema = type({
  'Options?': 'string[]',
  'Searches?': 'string[]',
  'Servers?': 'string[]',
}).configure({ ref: 'DNSConfig' })

export type DNSConfig = typeof DNSConfigSchema.infer

export const PortSchema = type({
  'HostNetwork?': 'string',
  'Label?': 'string',
  'To?': 'number.integer',
  'Value?': 'number.integer',
}).configure({ ref: 'Port' })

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
}).configure({ ref: 'NetworkResource' })

export type NetworkResource = typeof NetworkResourceSchema.infer

export const PortMappingSchema = type({
  'HostIP?': 'string',
  'Label?': 'string',
  'To?': 'number.integer',
  'Value?': 'number.integer',
}).configure({ ref: 'PortMapping' })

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
}).configure({ ref: 'AllocatedSharedResources' })

export type AllocatedSharedResources = typeof AllocatedSharedResourcesSchema.infer

export const AllocatedTaskResourcesSchema = type({
  'Cpu?': AllocatedCpuResourcesSchema,
  'Devices?': type(AllocatedDeviceResourceSchema).array(),
  'Memory?': AllocatedMemoryResourcesSchema,
  'Networks?': type(NetworkResourceSchema).array(),
}).configure({ ref: 'AllocatedTaskResources' })

export type AllocatedTaskResources = typeof AllocatedTaskResourcesSchema.infer

export const AllocatedResourcesSchema = type({
  'Shared?': AllocatedSharedResourcesSchema,
  'Tasks?': type({ '[string]': AllocatedTaskResourcesSchema }),
}).configure({ ref: 'AllocatedResources' })

export type AllocatedResources = typeof AllocatedResourcesSchema.infer

export const DesiredTransitionSchema = type({
  'Migrate?': 'boolean',
  'Reschedule?': 'boolean',
}).configure({ ref: 'DesiredTransition' })

export type DesiredTransition = typeof DesiredTransitionSchema.infer

export const ConstraintSchema = type({
  'LTarget?': 'string',
  'Operand?': 'string',
  'RTarget?': 'string',
}).configure({ ref: 'Constraint' })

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
}).configure({ ref: 'MigrateStrategy' })

export type MigrateStrategy = typeof MigrateStrategySchema.infer

export const MultiregionRegionSchema = type({
  'Count?': 'number.integer',
  'Datacenters?': 'string[]',
  'Meta?': type({ '[string]': 'string' }),
  'Name?': 'string',
}).configure({ ref: 'MultiregionRegion' })

export type MultiregionRegion = typeof MultiregionRegionSchema.infer

export const MultiregionStrategySchema = type({
  'MaxParallel?': 'number.integer',
  'OnFailure?': 'string',
}).configure({ ref: 'MultiregionStrategy' })

export type MultiregionStrategy = typeof MultiregionStrategySchema.infer

export const MultiregionSchema = type({
  'Regions?': type(MultiregionRegionSchema).array(),
  'Strategy?': MultiregionStrategySchema,
}).configure({ ref: 'Multiregion' })

export type Multiregion = typeof MultiregionSchema.infer

export const ParameterizedJobConfigSchema = type({
  'MetaOptional?': 'string[]',
  'MetaRequired?': 'string[]',
  'Payload?': 'string',
}).configure({ ref: 'ParameterizedJobConfig' })

export type ParameterizedJobConfig = typeof ParameterizedJobConfigSchema.infer

export const PeriodicConfigSchema = type({
  'Enabled?': 'boolean',
  'ProhibitOverlap?': 'boolean',
  'Spec?': 'string',
  'SpecType?': 'string',
  'TimeZone?': 'string',
}).configure({ ref: 'PeriodicConfig' })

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
}).configure({ ref: 'ReschedulePolicy' })

export type ReschedulePolicy = typeof ReschedulePolicySchema.infer

export const SpreadTargetSchema = type({
  'Percent?': 'number.integer >= 0 & number.integer <= 255',
  'Value?': 'string',
}).configure({ ref: 'SpreadTarget' })

export type SpreadTarget = typeof SpreadTargetSchema.infer

export const SpreadSchema = type({
  'Attribute?': 'string',
  'SpreadTarget?': type(SpreadTargetSchema).array(),
  'Weight?': 'number.integer >= -128 & number.integer <= 127',
}).configure({ ref: 'Spread' })

export type Spread = typeof SpreadSchema.infer

export const ConsulSchema = type({ 'Namespace?': 'string' }).configure({ ref: 'Consul' })

export type Consul = typeof ConsulSchema.infer

export const EphemeralDiskSchema = type({
  'Migrate?': 'boolean',
  'SizeMB?': 'number.integer',
  'Sticky?': 'boolean',
}).configure({ ref: 'EphemeralDisk' })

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
}).configure({ ref: 'RestartPolicy' })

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
}).configure({ ref: 'ScalingPolicy' })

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
}).configure({ ref: 'CheckRestart' })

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
}).configure({ ref: 'ServiceCheck' })

export type ServiceCheck = typeof ServiceCheckSchema.infer

export const ConsulIngressServiceSchema = type({
  'Hosts?': 'string[]',
  'Name?': 'string',
}).configure({ ref: 'ConsulIngressService' })

export type ConsulIngressService = typeof ConsulIngressServiceSchema.infer

export const ConsulIngressListenerSchema = type({
  'Port?': 'number.integer',
  'Protocol?': 'string',
  'Services?': type(ConsulIngressServiceSchema).array(),
}).configure({ ref: 'ConsulIngressListener' })

export type ConsulIngressListener = typeof ConsulIngressListenerSchema.infer

export const ConsulGatewayTLSConfigSchema = type({
  'CipherSuites?': 'string[]',
  'Enabled?': 'boolean',
  'TLSMaxVersion?': 'string',
  'TLSMinVersion?': 'string',
}).configure({ ref: 'ConsulGatewayTLSConfig' })

export type ConsulGatewayTLSConfig = typeof ConsulGatewayTLSConfigSchema.infer

export const ConsulIngressConfigEntrySchema = type({
  'Listeners?': type(ConsulIngressListenerSchema).array(),
  'TLS?': ConsulGatewayTLSConfigSchema,
}).configure({ ref: 'ConsulIngressConfigEntry' })

export type ConsulIngressConfigEntry = typeof ConsulIngressConfigEntrySchema.infer

export const ConsulGatewayBindAddressSchema = type({
  'Address?': 'string',
  'Name?': 'string',
  'Port?': 'number.integer',
}).configure({ ref: 'ConsulGatewayBindAddress' })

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
}).configure({ ref: 'ConsulGatewayProxy' })

export type ConsulGatewayProxy = typeof ConsulGatewayProxySchema.infer

export const ConsulLinkedServiceSchema = type({
  'CAFile?': 'string',
  'CertFile?': 'string',
  'KeyFile?': 'string',
  'Name?': 'string',
  'SNI?': 'string',
}).configure({ ref: 'ConsulLinkedService' })

export type ConsulLinkedService = typeof ConsulLinkedServiceSchema.infer

export const ConsulTerminatingConfigEntrySchema = type({
  'Services?': type(ConsulLinkedServiceSchema).array(),
}).configure({ ref: 'ConsulTerminatingConfigEntry' })

export type ConsulTerminatingConfigEntry = typeof ConsulTerminatingConfigEntrySchema.infer

export const ConsulGatewaySchema = type({
  'Ingress?': ConsulIngressConfigEntrySchema,
  'Mesh?': 'unknown',
  'Proxy?': ConsulGatewayProxySchema,
  'Terminating?': ConsulTerminatingConfigEntrySchema,
}).configure({ ref: 'ConsulGateway' })

export type ConsulGateway = typeof ConsulGatewaySchema.infer

export const ConsulExposePathSchema = type({
  'ListenerPort?': 'string',
  'LocalPathPort?': 'number.integer',
  'Path?': 'string',
  'Protocol?': 'string',
}).configure({ ref: 'ConsulExposePath' })

export type ConsulExposePath = typeof ConsulExposePathSchema.infer

export const ConsulExposeConfigSchema = type({
  'Path?': type(ConsulExposePathSchema).array(),
}).configure({ ref: 'ConsulExposeConfig' })

export type ConsulExposeConfig = typeof ConsulExposeConfigSchema.infer

export const ConsulMeshGatewaySchema = type({ 'Mode?': 'string' }).configure({
  ref: 'ConsulMeshGateway',
})

export type ConsulMeshGateway = typeof ConsulMeshGatewaySchema.infer

export const ConsulUpstreamSchema = type({
  'Datacenter?': 'string',
  'DestinationName?': 'string',
  'DestinationNamespace?': 'string',
  'LocalBindAddress?': 'string',
  'LocalBindPort?': 'number.integer',
  'MeshGateway?': ConsulMeshGatewaySchema,
}).configure({ ref: 'ConsulUpstream' })

export type ConsulUpstream = typeof ConsulUpstreamSchema.infer

export const ConsulProxySchema = type({
  'Config?': type({ '[string]': 'unknown' }),
  'ExposeConfig?': ConsulExposeConfigSchema,
  'LocalServiceAddress?': 'string',
  'LocalServicePort?': 'number.integer',
  'Upstreams?': type(ConsulUpstreamSchema).array(),
}).configure({ ref: 'ConsulProxy' })

export type ConsulProxy = typeof ConsulProxySchema.infer

export const ConsulSidecarServiceSchema = type({
  'DisableDefaultTCPCheck?': 'boolean',
  'Port?': 'string',
  'Proxy?': ConsulProxySchema,
  'Tags?': 'string[]',
}).configure({ ref: 'ConsulSidecarService' })

export type ConsulSidecarService = typeof ConsulSidecarServiceSchema.infer

export const LogConfigSchema = type({
  'MaxFileSizeMB?': 'number.integer',
  'MaxFiles?': 'number.integer',
}).configure({ ref: 'LogConfig' })

export type LogConfig = typeof LogConfigSchema.infer

export const RequestedDeviceSchema = type({
  'Affinities?': type(AffinitySchema).array(),
  'Constraints?': type(ConstraintSchema).array(),
  'Count?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
}).configure({ ref: 'RequestedDevice' })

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
}).configure({ ref: 'Resources' })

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
}).configure({ ref: 'SidecarTask' })

export type SidecarTask = typeof SidecarTaskSchema.infer

export const ConsulConnectSchema = type({
  'Gateway?': ConsulGatewaySchema,
  'Native?': 'boolean',
  'SidecarService?': ConsulSidecarServiceSchema,
  'SidecarTask?': SidecarTaskSchema,
}).configure({ ref: 'ConsulConnect' })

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
}).configure({ ref: 'Service' })

export type Service = typeof ServiceSchema.infer

export const TaskArtifactSchema = type({
  'GetterHeaders?': type({ '[string]': 'string' }),
  'GetterMode?': 'string',
  'GetterOptions?': type({ '[string]': 'string' }),
  'GetterSource?': 'string',
  'RelativeDest?': 'string',
}).configure({ ref: 'TaskArtifact' })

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
}).configure({ ref: 'TaskCSIPluginConfig' })

export type TaskCSIPluginConfig = typeof TaskCSIPluginConfigSchema.infer

export const DispatchPayloadConfigSchema = type({ 'File?': 'string' }).configure({
  ref: 'DispatchPayloadConfig',
})

export type DispatchPayloadConfig = typeof DispatchPayloadConfigSchema.infer

export const TaskLifecycleSchema = type({ 'Hook?': 'string', 'Sidecar?': 'boolean' }).configure({
  ref: 'TaskLifecycle',
})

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
}).configure({ ref: 'ChangeScript' })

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
}).configure({ ref: 'WaitConfig' })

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
}).configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const VaultSchema = type({
  'ChangeMode?': 'string',
  'ChangeSignal?': 'string',
  'Env?': 'boolean',
  'Namespace?': 'string',
  'Policies?': 'string[]',
}).configure({ ref: 'Vault' })

export type Vault = typeof VaultSchema.infer

export const VolumeMountSchema = type({
  'Destination?': 'string',
  'PropagationMode?': 'string',
  'ReadOnly?': 'boolean',
  'Volume?': 'string',
}).configure({ ref: 'VolumeMount' })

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
}).configure({ ref: 'Task' })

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
}).configure({ ref: 'UpdateStrategy' })

export type UpdateStrategy = typeof UpdateStrategySchema.infer

export const CSIMountOptionsSchema = type({
  'FSType?': 'string',
  'MountFlags?': 'string[]',
}).configure({ ref: 'CSIMountOptions' })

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
}).configure({ ref: 'VolumeRequest' })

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
}).configure({ ref: 'TaskGroup' })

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
}).configure({ ref: 'Job' })

export type Job = typeof JobSchema.infer

export const NodeScoreMetaSchema = type({
  'NodeID?': 'string',
  'NormScore?': 'number',
  'Scores?': type({ '[string]': 'number' }),
}).configure({ ref: 'NodeScoreMeta' })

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
}).configure({ ref: 'AllocationMetric' })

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
}).configure({ ref: 'RescheduleEvent' })

export type RescheduleEvent = typeof RescheduleEventSchema.infer

export const RescheduleTrackerSchema = type({
  'Events?': type(RescheduleEventSchema).array(),
}).configure({ ref: 'RescheduleTracker' })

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
}).configure({ ref: 'TaskEvent' })

export type TaskEvent = typeof TaskEventSchema.infer

export const TaskHandleSchema = type({
  'DriverState?': 'string',
  'Version?': 'number.integer',
}).configure({ ref: 'TaskHandle' })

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
}).configure({ ref: 'TaskState' })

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
}).configure({ ref: 'Allocation' })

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
}).configure({ ref: 'AllocationListStub' })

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
}).configure({ ref: 'Attribute' })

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
}).configure({ ref: 'AutopilotConfiguration' })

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
}).configure({ ref: 'CSIControllerInfo' })

export type CSIControllerInfo = typeof CSIControllerInfoSchema.infer

export const CSITopologySchema = type({ 'Segments?': type({ '[string]': 'string' }) }).configure({
  ref: 'CSITopology',
})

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
}).configure({ ref: 'CSINodeInfo' })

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
}).configure({ ref: 'CSIInfo' })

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
}).configure({ ref: 'CSIPlugin' })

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
}).configure({ ref: 'CSIPluginListStub' })

export type CSIPluginListStub = typeof CSIPluginListStubSchema.infer

export const CSIPluginTypeSchema = type('string').configure({ ref: 'CSIPluginType' })

export type CSIPluginType = typeof CSIPluginTypeSchema.infer

export const CSISecretsSchema = type({ '[string]': 'string' }).configure({ ref: 'CSISecrets' })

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
}).configure({ ref: 'CSISnapshot' })

export type CSISnapshot = typeof CSISnapshotSchema.infer

export const CSISnapshotCreateRequestSchema = type({
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'Snapshots?': type(CSISnapshotSchema).array(),
}).configure({ ref: 'CSISnapshotCreateRequest' })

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
}).configure({ ref: 'CSISnapshotCreateResponse' })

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
}).configure({ ref: 'CSISnapshotListResponse' })

export type CSISnapshotListResponse = typeof CSISnapshotListResponseSchema.infer

export const CSITopologyRequestSchema = type({
  'Preferred?': type(CSITopologySchema).array(),
  'Required?': type(CSITopologySchema).array(),
}).configure({ ref: 'CSITopologyRequest' })

export type CSITopologyRequest = typeof CSITopologyRequestSchema.infer

export const CSIVolumeCapabilitySchema = type({
  'AccessMode?': 'string',
  'AttachmentMode?': 'string',
}).configure({ ref: 'CSIVolumeCapability' })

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
}).configure({ ref: 'CSIVolume' })

export type CSIVolume = typeof CSIVolumeSchema.infer

export const CSIVolumeAccessModeSchema = type('string').configure({ ref: 'CSIVolumeAccessMode' })

export type CSIVolumeAccessMode = typeof CSIVolumeAccessModeSchema.infer

export const CSIVolumeAttachmentModeSchema = type('string').configure({
  ref: 'CSIVolumeAttachmentMode',
})

export type CSIVolumeAttachmentMode = typeof CSIVolumeAttachmentModeSchema.infer

export const CSIVolumeCreateRequestSchema = type({
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'Volumes?': type(CSIVolumeSchema).array(),
}).configure({ ref: 'CSIVolumeCreateRequest' })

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
}).configure({ ref: 'CSIVolumeExternalStub' })

export type CSIVolumeExternalStub = typeof CSIVolumeExternalStubSchema.infer

export const CSIVolumeListExternalResponseSchema = type({
  'NextToken?': 'string',
  'Volumes?': type(CSIVolumeExternalStubSchema).array(),
}).configure({ ref: 'CSIVolumeListExternalResponse' })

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
}).configure({ ref: 'CSIVolumeListStub' })

export type CSIVolumeListStub = typeof CSIVolumeListStubSchema.infer

export const CSIVolumeRegisterRequestSchema = type({
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'Volumes?': type(CSIVolumeSchema).array(),
}).configure({ ref: 'CSIVolumeRegisterRequest' })

export type CSIVolumeRegisterRequest = typeof CSIVolumeRegisterRequestSchema.infer

export const ConsulMeshConfigEntrySchema = type('unknown').configure({
  ref: 'ConsulMeshConfigEntry',
})

export type ConsulMeshConfigEntry = typeof ConsulMeshConfigEntrySchema.infer

export const ContextSchema = type('string').configure({ ref: 'Context' })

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
}).configure({ ref: 'DeploymentState' })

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
}).configure({ ref: 'Deployment' })

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentAllocHealthRequestSchema = type({
  'DeploymentID?': 'string',
  'HealthyAllocationIDs?': 'string[]',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'UnhealthyAllocationIDs?': 'string[]',
}).configure({ ref: 'DeploymentAllocHealthRequest' })

export type DeploymentAllocHealthRequest = typeof DeploymentAllocHealthRequestSchema.infer

export const DeploymentPauseRequestSchema = type({
  'DeploymentID?': 'string',
  'Namespace?': 'string',
  'Pause?': 'boolean',
  'Region?': 'string',
  'SecretID?': 'string',
}).configure({ ref: 'DeploymentPauseRequest' })

export type DeploymentPauseRequest = typeof DeploymentPauseRequestSchema.infer

export const DeploymentPromoteRequestSchema = type({
  'All?': 'boolean',
  'DeploymentID?': 'string',
  'Groups?': 'string[]',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
}).configure({ ref: 'DeploymentPromoteRequest' })

export type DeploymentPromoteRequest = typeof DeploymentPromoteRequestSchema.infer

export const DeploymentUnblockRequestSchema = type({
  'DeploymentID?': 'string',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
}).configure({ ref: 'DeploymentUnblockRequest' })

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
}).configure({ ref: 'DeploymentUpdateResponse' })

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
}).configure({ ref: 'DesiredUpdates' })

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
}).configure({ ref: 'DrainMetadata' })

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
}).configure({ ref: 'DrainSpec' })

export type DrainSpec = typeof DrainSpecSchema.infer

export const DrainStatusSchema = type('string').configure({ ref: 'DrainStatus' })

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
}).configure({ ref: 'DrainStrategy' })

export type DrainStrategy = typeof DrainStrategySchema.infer

export const DriverInfoSchema = type({
  'Attributes?': type({ '[string]': 'string' }),
  'Detected?': 'boolean',
  'HealthDescription?': 'string',
  'Healthy?': 'boolean',
  'UpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'DriverInfo' })

export type DriverInfo = typeof DriverInfoSchema.infer

export const DurationSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .configure({ ref: 'Duration' })

export type Duration = typeof DurationSchema.infer

export const EvalOptionsSchema = type({ 'ForceReschedule?': 'boolean' }).configure({
  ref: 'EvalOptions',
})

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
}).configure({ ref: 'EvaluationStub' })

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
}).configure({ ref: 'Evaluation' })

export type Evaluation = typeof EvaluationSchema.infer

export const FieldDiffSchema = type({
  'Annotations?': 'string[]',
  'Name?': 'string',
  'New?': 'string',
  'Old?': 'string',
  'Type?': 'string',
}).configure({ ref: 'FieldDiff' })

export type FieldDiff = typeof FieldDiffSchema.infer

export const FuzzyMatchSchema = type({ 'ID?': 'string', 'Scope?': 'string[]' }).configure({
  ref: 'FuzzyMatch',
})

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
}).configure({ ref: 'FuzzySearchRequest' })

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
}).configure({ ref: 'FuzzySearchResponse' })

export type FuzzySearchResponse = typeof FuzzySearchResponseSchema.infer

export const GaugeValueSchema = type({
  'Labels?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'Value?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'GaugeValue' })

export type GaugeValue = typeof GaugeValueSchema.infer

export const HostNetworkInfoSchema = type({
  'CIDR?': 'string',
  'Interface?': 'string',
  'Name?': 'string',
  'ReservedPorts?': 'string',
}).configure({ ref: 'HostNetworkInfo' })

export type HostNetworkInfo = typeof HostNetworkInfoSchema.infer

export const HostVolumeInfoSchema = type({ 'Path?': 'string', 'ReadOnly?': 'boolean' }).configure({
  ref: 'HostVolumeInfo',
})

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
}).configure({ ref: 'JobChildrenSummary' })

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
}).configure({ ref: 'JobDeregisterResponse' })

export type JobDeregisterResponse = typeof JobDeregisterResponseSchema.infer

export const ObjectDiffSchema = scope({
  FieldDiffSchema: FieldDiffSchema,
  ObjectDiffSchema: {
    'Fields?': 'FieldDiffSchema[]',
    'Name?': 'string',
    'Objects?': 'ObjectDiffSchema[]',
    'Type?': 'string',
  },
})
  .export()
  .ObjectDiffSchema.configure({ ref: 'ObjectDiff' })

export type ObjectDiff = typeof ObjectDiffSchema.infer

export const TaskDiffSchema = type({
  'Annotations?': 'string[]',
  'Fields?': type(FieldDiffSchema).array(),
  'Name?': 'string',
  'Objects?': type(ObjectDiffSchema).array(),
  'Type?': 'string',
}).configure({ ref: 'TaskDiff' })

export type TaskDiff = typeof TaskDiffSchema.infer

export const TaskGroupDiffSchema = type({
  'Fields?': type(FieldDiffSchema).array(),
  'Name?': 'string',
  'Objects?': type(ObjectDiffSchema).array(),
  'Tasks?': type(TaskDiffSchema).array(),
  'Type?': 'string',
  'Updates?': type({ '[string]': 'number.integer >= 0 & number.integer <= 18446744073709552000' }),
}).configure({ ref: 'TaskGroupDiff' })

export type TaskGroupDiff = typeof TaskGroupDiffSchema.infer

export const JobDiffSchema = type({
  'Fields?': type(FieldDiffSchema).array(),
  'ID?': 'string',
  'Objects?': type(ObjectDiffSchema).array(),
  'TaskGroups?': type(TaskGroupDiffSchema).array(),
  'Type?': 'string',
}).configure({ ref: 'JobDiff' })

export type JobDiff = typeof JobDiffSchema.infer

export const JobDispatchRequestSchema = type({
  'JobID?': 'string',
  'Meta?': type({ '[string]': 'string' }),
  'Payload?': 'string',
}).configure({ ref: 'JobDispatchRequest' })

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
}).configure({ ref: 'JobDispatchResponse' })

export type JobDispatchResponse = typeof JobDispatchResponseSchema.infer

export const JobEvaluateRequestSchema = type({
  'EvalOptions?': EvalOptionsSchema,
  'JobID?': 'string',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
}).configure({ ref: 'JobEvaluateRequest' })

export type JobEvaluateRequest = typeof JobEvaluateRequestSchema.infer

export const TaskGroupSummarySchema = type({
  'Complete?': 'number.integer',
  'Failed?': 'number.integer',
  'Lost?': 'number.integer',
  'Queued?': 'number.integer',
  'Running?': 'number.integer',
  'Starting?': 'number.integer',
  'Unknown?': 'number.integer',
}).configure({ ref: 'TaskGroupSummary' })

export type TaskGroupSummary = typeof TaskGroupSummarySchema.infer

export const JobSummarySchema = type({
  'Children?': JobChildrenSummarySchema,
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'Summary?': type({ '[string]': TaskGroupSummarySchema }),
}).configure({ ref: 'JobSummary' })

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
}).configure({ ref: 'JobListStub' })

export type JobListStub = typeof JobListStubSchema.infer

export const JobPlanRequestSchema = type({
  'Diff?': 'boolean',
  'Job?': JobSchema,
  'Namespace?': 'string',
  'PolicyOverride?': 'boolean',
  'Region?': 'string',
  'SecretID?': 'string',
}).configure({ ref: 'JobPlanRequest' })

export type JobPlanRequest = typeof JobPlanRequestSchema.infer

export const PlanAnnotationsSchema = type({
  'DesiredTGUpdates?': type({ '[string]': DesiredUpdatesSchema }),
  'PreemptedAllocs?': type(AllocationListStubSchema).array(),
}).configure({ ref: 'PlanAnnotations' })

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
}).configure({ ref: 'JobPlanResponse' })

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
}).configure({ ref: 'JobRegisterRequest' })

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
}).configure({ ref: 'JobRegisterResponse' })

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
}).configure({ ref: 'JobRevertRequest' })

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
}).configure({ ref: 'ScalingEvent' })

export type ScalingEvent = typeof ScalingEventSchema.infer

export const TaskGroupScaleStatusSchema = type({
  'Desired?': 'number.integer',
  'Events?': type(ScalingEventSchema).array(),
  'Healthy?': 'number.integer',
  'Placed?': 'number.integer',
  'Running?': 'number.integer',
  'Unhealthy?': 'number.integer',
}).configure({ ref: 'TaskGroupScaleStatus' })

export type TaskGroupScaleStatus = typeof TaskGroupScaleStatusSchema.infer

export const JobScaleStatusResponseSchema = type({
  'JobCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobID?': 'string',
  'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'JobStopped?': 'boolean',
  'Namespace?': 'string',
  'TaskGroups?': type({ '[string]': TaskGroupScaleStatusSchema }),
}).configure({ ref: 'JobScaleStatusResponse' })

export type JobScaleStatusResponse = typeof JobScaleStatusResponseSchema.infer

export const JobStabilityRequestSchema = type({
  'JobID?': 'string',
  'JobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
  'Stable?': 'boolean',
}).configure({ ref: 'JobStabilityRequest' })

export type JobStabilityRequest = typeof JobStabilityRequestSchema.infer

export const JobStabilityResponseSchema = type({
  'Index?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
}).configure({ ref: 'JobStabilityResponse' })

export type JobStabilityResponse = typeof JobStabilityResponseSchema.infer

export const JobValidateRequestSchema = type({
  'Job?': JobSchema,
  'Namespace?': 'string',
  'Region?': 'string',
  'SecretID?': 'string',
}).configure({ ref: 'JobValidateRequest' })

export type JobValidateRequest = typeof JobValidateRequestSchema.infer

export const JobValidateResponseSchema = type({
  'DriverConfigValidated?': 'boolean',
  'Error?': 'string',
  'ValidationErrors?': 'string[]',
  'Warnings?': 'string',
}).configure({ ref: 'JobValidateResponse' })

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
}).configure({ ref: 'JobVersionsResponse' })

export type JobVersionsResponse = typeof JobVersionsResponseSchema.infer

export const JobsParseRequestSchema = type({
  'Canonicalize?': 'boolean',
  'JobHCL?': 'string',
  'hclv1?': 'boolean',
}).configure({ ref: 'JobsParseRequest' })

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
}).configure({ ref: 'SampledValue' })

export type SampledValue = typeof SampledValueSchema.infer

export const PointValueSchema = type({
  'Name?': 'string',
  'Points?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).array(),
}).configure({ ref: 'PointValue' })

export type PointValue = typeof PointValueSchema.infer

export const MetricsSummarySchema = type({
  'Counters?': type(SampledValueSchema).array(),
  'Gauges?': type(GaugeValueSchema).array(),
  'Points?': type(PointValueSchema).array(),
  'Samples?': type(SampledValueSchema).array(),
  'Timestamp?': 'string',
}).configure({ ref: 'MetricsSummary' })

export type MetricsSummary = typeof MetricsSummarySchema.infer

export const NamespaceCapabilitiesSchema = type({
  'DisabledTaskDrivers?': 'string[]',
  'EnabledTaskDrivers?': 'string[]',
}).configure({ ref: 'NamespaceCapabilities' })

export type NamespaceCapabilities = typeof NamespaceCapabilitiesSchema.infer

export const NamespaceSchema = type({
  'Capabilities?': NamespaceCapabilitiesSchema,
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Description?': 'string',
  'Meta?': type({ '[string]': 'string' }),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
  'Quota?': 'string',
}).configure({ ref: 'Namespace' })

export type Namespace = typeof NamespaceSchema.infer

export const NodeEventSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Details?': type({ '[string]': 'string' }),
  'Message?': 'string',
  'Subsystem?': 'string',
  'Timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'NodeEvent' })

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
}).configure({ ref: 'NodeCpuResources' })

export type NodeCpuResources = typeof NodeCpuResourcesSchema.infer

export const NodeDeviceLocalitySchema = type({ 'PciBusID?': 'string' }).configure({
  ref: 'NodeDeviceLocality',
})

export type NodeDeviceLocality = typeof NodeDeviceLocalitySchema.infer

export const NodeDeviceSchema = type({
  'HealthDescription?': 'string',
  'Healthy?': 'boolean',
  'ID?': 'string',
  'Locality?': NodeDeviceLocalitySchema,
}).configure({ ref: 'NodeDevice' })

export type NodeDevice = typeof NodeDeviceSchema.infer

export const NodeDeviceResourceSchema = type({
  'Attributes?': type({ '[string]': AttributeSchema }),
  'Instances?': type(NodeDeviceSchema).array(),
  'Name?': 'string',
  'Type?': 'string',
  'Vendor?': 'string',
}).configure({ ref: 'NodeDeviceResource' })

export type NodeDeviceResource = typeof NodeDeviceResourceSchema.infer

export const NodeDiskResourcesSchema = type({
  'DiskMB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'NodeDiskResources' })

export type NodeDiskResources = typeof NodeDiskResourcesSchema.infer

export const NodeMemoryResourcesSchema = type({
  'MemoryMB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'NodeMemoryResources' })

export type NodeMemoryResources = typeof NodeMemoryResourcesSchema.infer

export const NodeResourcesSchema = type({
  'Cpu?': NodeCpuResourcesSchema,
  'Devices?': type(NodeDeviceResourceSchema).array(),
  'Disk?': NodeDiskResourcesSchema,
  'MaxDynamicPort?': 'number.integer',
  'Memory?': NodeMemoryResourcesSchema,
  'MinDynamicPort?': 'number.integer',
  'Networks?': type(NetworkResourceSchema).array(),
}).configure({ ref: 'NodeResources' })

export type NodeResources = typeof NodeResourcesSchema.infer

export const NodeReservedCpuResourcesSchema = type({
  'CpuShares?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
}).configure({ ref: 'NodeReservedCpuResources' })

export type NodeReservedCpuResources = typeof NodeReservedCpuResourcesSchema.infer

export const NodeReservedDiskResourcesSchema = type({
  'DiskMB?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
}).configure({ ref: 'NodeReservedDiskResources' })

export type NodeReservedDiskResources = typeof NodeReservedDiskResourcesSchema.infer

export const NodeReservedMemoryResourcesSchema = type({
  'MemoryMB?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
}).configure({ ref: 'NodeReservedMemoryResources' })

export type NodeReservedMemoryResources = typeof NodeReservedMemoryResourcesSchema.infer

export const NodeReservedNetworkResourcesSchema = type({
  'ReservedHostPorts?': 'string',
}).configure({ ref: 'NodeReservedNetworkResources' })

export type NodeReservedNetworkResources = typeof NodeReservedNetworkResourcesSchema.infer

export const NodeReservedResourcesSchema = type({
  'Cpu?': NodeReservedCpuResourcesSchema,
  'Disk?': NodeReservedDiskResourcesSchema,
  'Memory?': NodeReservedMemoryResourcesSchema,
  'Networks?': NodeReservedNetworkResourcesSchema,
}).configure({ ref: 'NodeReservedResources' })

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
}).configure({ ref: 'Node' })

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
}).configure({ ref: 'NodeDrainUpdateResponse' })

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
}).configure({ ref: 'NodeEligibilityUpdateResponse' })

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
}).configure({ ref: 'NodeListStub' })

export type NodeListStub = typeof NodeListStubSchema.infer

export const NodePurgeResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalIDs?': 'string[]',
  'NodeModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
}).configure({ ref: 'NodePurgeResponse' })

export type NodePurgeResponse = typeof NodePurgeResponseSchema.infer

export const NodeUpdateDrainRequestSchema = type({
  'DrainSpec?': DrainSpecSchema,
  'MarkEligible?': 'boolean',
  'Meta?': type({ '[string]': 'string' }),
  'NodeID?': 'string',
}).configure({ ref: 'NodeUpdateDrainRequest' })

export type NodeUpdateDrainRequest = typeof NodeUpdateDrainRequestSchema.infer

export const NodeUpdateEligibilityRequestSchema = type({
  'Eligibility?': 'string',
  'NodeID?': 'string',
}).configure({ ref: 'NodeUpdateEligibilityRequest' })

export type NodeUpdateEligibilityRequest = typeof NodeUpdateEligibilityRequestSchema.infer

export const OneTimeTokenSchema = type({
  'AccessorID?': 'string',
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'ExpiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'OneTimeSecretID?': 'string',
}).configure({ ref: 'OneTimeToken' })

export type OneTimeToken = typeof OneTimeTokenSchema.infer

export const OneTimeTokenExchangeRequestSchema = type({ 'OneTimeSecretID?': 'string' }).configure({
  ref: 'OneTimeTokenExchangeRequest',
})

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
}).configure({ ref: 'ServerHealth' })

export type ServerHealth = typeof ServerHealthSchema.infer

export const OperatorHealthReplySchema = type({
  'FailureTolerance?': 'number.integer',
  'Healthy?': 'boolean',
  'Servers?': type(ServerHealthSchema).array(),
}).configure({ ref: 'OperatorHealthReply' })

export type OperatorHealthReply = typeof OperatorHealthReplySchema.infer

export const PeriodicForceResponseSchema = type({
  'EvalCreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'EvalID?': 'string',
  'Index?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
}).configure({ ref: 'PeriodicForceResponse' })

export type PeriodicForceResponse = typeof PeriodicForceResponseSchema.infer

export const PreemptionConfigSchema = type({
  'BatchSchedulerEnabled?': 'boolean',
  'ServiceSchedulerEnabled?': 'boolean',
  'SysBatchSchedulerEnabled?': 'boolean',
  'SystemSchedulerEnabled?': 'boolean',
}).configure({ ref: 'PreemptionConfig' })

export type PreemptionConfig = typeof PreemptionConfigSchema.infer

export const QuotaLimitSchema = type({
  'Hash?': 'string',
  'Region?': 'string',
  'RegionLimit?': ResourcesSchema,
  'VariablesLimit?': 'number.integer',
}).configure({ ref: 'QuotaLimit' })

export type QuotaLimit = typeof QuotaLimitSchema.infer

export const QuotaSpecSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Description?': 'string',
  'Limits?': type(QuotaLimitSchema).array(),
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Name?': 'string',
}).configure({ ref: 'QuotaSpec' })

export type QuotaSpec = typeof QuotaSpecSchema.infer

export const QuotasSchema = type('unknown').configure({ ref: 'Quotas' })

export type Quotas = typeof QuotasSchema.infer

export const RaftServerSchema = type({
  'Address?': 'string',
  'ID?': 'string',
  'Leader?': 'boolean',
  'Node?': 'string',
  'RaftProtocol?': 'string',
  'Voter?': 'boolean',
}).configure({ ref: 'RaftServer' })

export type RaftServer = typeof RaftServerSchema.infer

export const RaftConfigurationSchema = type({
  'Index?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Servers?': type(RaftServerSchema).array(),
}).configure({ ref: 'RaftConfiguration' })

export type RaftConfiguration = typeof RaftConfigurationSchema.infer

export const ScalingPolicyListStubSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Enabled?': 'boolean',
  'ID?': 'string',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'Target?': type({ '[string]': 'string' }),
  'Type?': 'string',
}).configure({ ref: 'ScalingPolicyListStub' })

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
}).configure({ ref: 'ScalingRequest' })

export type ScalingRequest = typeof ScalingRequestSchema.infer

export const SchedulerAlgorithmSchema = type('string').configure({ ref: 'SchedulerAlgorithm' })

export type SchedulerAlgorithm = typeof SchedulerAlgorithmSchema.infer

export const SchedulerConfigurationSchema = type({
  'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'MemoryOversubscriptionEnabled?': 'boolean',
  'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
  'PauseEvalBroker?': 'boolean',
  'PreemptionConfig?': PreemptionConfigSchema,
  'RejectJobRegistration?': 'boolean',
  'SchedulerAlgorithm?': 'string',
}).configure({ ref: 'SchedulerConfiguration' })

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
}).configure({ ref: 'SchedulerConfigurationResponse' })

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
}).configure({ ref: 'SchedulerSetConfigurationResponse' })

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
}).configure({ ref: 'SearchRequest' })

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
}).configure({ ref: 'SearchResponse' })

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
}).configure({ ref: 'ServiceRegistration' })

export type ServiceRegistration = typeof ServiceRegistrationSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Time' })

export type Time = typeof TimeSchema.infer

export const VariableItemsSchema = type({ '[string]': 'string' }).configure({
  ref: 'VariableItems',
})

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
}).configure({ ref: 'Variable' })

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
}).configure({ ref: 'VariableMetadata' })

export type VariableMetadata = typeof VariableMetadataSchema.infer

export const Float32Schema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .configure({ ref: 'float32' })

export type Float32 = typeof Float32Schema.infer

export const Float64Schema = type('number').configure({ ref: 'float64' })

export type Float64 = typeof Float64Schema.infer

export const IntSchema = type('number.integer').configure({ ref: 'int' })

export type Int = typeof IntSchema.infer

export const Int8Schema = type('number.integer >= -128 & number.integer <= 127').configure({
  ref: 'int8',
})

export type Int8 = typeof Int8Schema.infer

export const Int32Schema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).configure({ ref: 'int32' })

export type Int32 = typeof Int32Schema.infer

export const Int64Schema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .configure({ ref: 'int64' })

export type Int64 = typeof Int64Schema.infer

export const UintSchema = type('number.integer >= 0').configure({ ref: 'uint' })

export type Uint = typeof UintSchema.infer

export const Uint8Schema = type('number.integer >= 0 & number.integer <= 255').configure({
  ref: 'uint8',
})

export type Uint8 = typeof Uint8Schema.infer

export const Uint16Schema = type('number.integer >= 0 & number.integer <= 65535').configure({
  ref: 'uint16',
})

export type Uint16 = typeof Uint16Schema.infer

export const Uint64Schema = type(
  'number.integer >= 0 & number.integer <= 18446744073709552000',
).configure({ ref: 'uint64' })

export type Uint64 = typeof Uint64Schema.infer

export const ACLPolicyNameParamParamsSchema = resolver(type('string'))
export const ACLTokenAccessorParamParamsSchema = resolver(type('string'))
export const AllParamParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const AllocIDParamParamsSchema = resolver(type('string'))
export const AllocNoShutdownDelayParamParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const AllocationResourcesParamParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const AllocationsTasksStatesParamParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const DeploymentIDParamParamsSchema = resolver(type('string'))
export const EvalIDParamParamsSchema = resolver(type('string'))
export const IdempotencyTokenParamParamsSchema = resolver(type('string'))
export const IndexHeaderParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const JobAllocationsParamParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const JobDiffsParamParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const JobGlobalParamParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const JobNameParamParamsSchema = resolver(type('string'))
export const JobPurgeParamParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const MetricsFormatParamParamsSchema = resolver(type('string'))
export const NamespaceNameParamParamsSchema = resolver(type('string'))
export const NamespaceParamParamsSchema = resolver(type('string'))
export const NextTokenParamParamsSchema = resolver(type('string'))
export const NodeIdParamParamsSchema = resolver(type('string'))
export const NodeResourcesParamParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const NomadTokenHeaderParamsSchema = resolver(type('string'))
export const PerPageParamParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const PluginIDParamParamsSchema = resolver(type('string'))
export const PrefixParamParamsSchema = resolver(type('string'))
export const QuotaSpecNameParamParamsSchema = resolver(type('string'))
export const RegionParamParamsSchema = resolver(type('string'))
export const ScalingPolicyIDParamParamsSchema = resolver(type('string'))
export const SnapshotIDParamParamsSchema = resolver(type('string'))
export const StaleParamParamsSchema = resolver(type('string'))
export const VariableCASParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const VariablePathParamsSchema = resolver(type('string'))
export const VolumeActionParamParamsSchema = resolver(type('string'))
export const VolumeForceParamParamsSchema = resolver(type('string'))
export const VolumeIDParamParamsSchema = resolver(type('string'))
export const VolumeNodeIDParamParamsSchema = resolver(type('string'))
export const VolumeNodeParamParamsSchema = resolver(type('string'))
export const VolumePluginIDParamParamsSchema = resolver(type('string'))
export const VolumeTypeParamParamsSchema = resolver(type('string'))
export const WaitParamParamsSchema = resolver(type('string'))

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
      schema: resolver(type('number.integer')),
    },
  },
}
export const CreateQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const DeleteACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const DeleteACLTokenResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
  },
}
export const DeleteNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
  },
}
export const DeleteVariableResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const DeleteVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const DetachOrDeleteVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const ForbiddenResponseResponse = { description: 'Forbidden' }
export const GetACLPoliciesResponseResponse = {
  content: { 'application/json': { schema: resolver(type(ACLPolicyListStubSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetACLTokensResponseResponse = {
  content: { 'application/json': { schema: resolver(type(ACLTokenListStubSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetAllocationServicesResponseResponse = {
  content: { 'application/json': { schema: resolver(type(ServiceRegistrationSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(type(AllocationListStubSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetDeploymentAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(type(AllocationListStubSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetDeploymentsResponseResponse = {
  content: { 'application/json': { schema: resolver(type(DeploymentSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetEvaluationAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(type(AllocationListStubSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetEvaluationsResponseResponse = {
  content: { 'application/json': { schema: resolver(type(EvaluationSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetJobAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(type(AllocationListStubSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetJobDeploymentsResponseResponse = {
  content: { 'application/json': { schema: resolver(type(DeploymentSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetJobEvaluationsResponseResponse = {
  content: { 'application/json': { schema: resolver(type(EvaluationSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetJobsResponseResponse = {
  content: { 'application/json': { schema: resolver(type(JobListStubSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetNamespacesResponseResponse = {
  content: { 'application/json': { schema: resolver(type(NamespaceSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetNodeAllocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(type(AllocationListStubSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetNodesResponseResponse = {
  content: { 'application/json': { schema: resolver(type(NodeListStubSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetPluginCSIResponseResponse = {
  content: { 'application/json': { schema: resolver(type(CSIPluginSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetPluginsResponseResponse = {
  content: { 'application/json': { schema: resolver(type(CSIPluginListStubSchema).array()) } },
  description: '',
}
export const GetQuotaSpecResponseResponse = {
  content: { 'application/json': { schema: resolver(QuotaSpecSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetQuotasResponseResponse = {
  content: { 'application/json': { schema: resolver(type('unknown[]')) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetRegionsResponseResponse = {
  content: { 'application/json': { schema: resolver(type('string[]')) } },
  description: '',
}
export const GetScalingPoliciesResponseResponse = {
  content: { 'application/json': { schema: resolver(type(ScalingPolicyListStubSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetStatusLeaderResponseResponse = {
  content: { 'application/json': { schema: resolver(type('string')) } },
  description: '',
}
export const GetStatusPeersResponseResponse = {
  content: { 'application/json': { schema: resolver(type('string[]')) } },
  description: '',
}
export const GetVariableResponseResponse = {
  content: { 'application/json': { schema: resolver(VariableSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetVariablesListResponseResponse = {
  content: { 'application/json': { schema: resolver(type(VariableMetadataSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const GetVolumesResponseResponse = {
  content: { 'application/json': { schema: resolver(type(CSIVolumeListStubSchema).array()) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
  },
}
export const PostACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
  },
}
export const PostNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
  },
}
export const PostQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
  },
}
export const PostVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const PostVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const PutOperatorAutopilotConfigurationResponseResponse = {
  content: { 'application/json': { schema: resolver(type('boolean')) } },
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
      schema: resolver(type('number.integer')),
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
      schema: resolver(type('number.integer')),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: resolver(type('boolean')),
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: resolver(type('number.integer')),
    },
  },
}
export const DefaultResponse = { description: '' }
