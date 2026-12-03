import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const JobACLSchema = Schema.Struct({
  Group: Schema.optionalKey(Schema.String),
  JobID: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  Task: Schema.optionalKey(Schema.String),
})

export type JobACL = Schema.Schema.Type<typeof JobACLSchema>

export const ACLPolicySchema = Schema.Struct({
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Description: Schema.optionalKey(Schema.String),
  JobACL: Schema.optionalKey(JobACLSchema),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  Rules: Schema.optionalKey(Schema.String),
})

export type ACLPolicy = Schema.Schema.Type<typeof ACLPolicySchema>

export const ACLPolicyListStubSchema = Schema.Struct({
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Description: Schema.optionalKey(Schema.String),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
})

export type ACLPolicyListStub = Schema.Schema.Type<typeof ACLPolicyListStubSchema>

export const ACLTokenRoleLinkSchema = Schema.Struct({
  ID: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
})

export type ACLTokenRoleLink = Schema.Schema.Type<typeof ACLTokenRoleLinkSchema>

export const ACLTokenSchema = Schema.Struct({
  AccessorID: Schema.optionalKey(Schema.String),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  CreateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ExpirationTTL: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ExpirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Global: Schema.optionalKey(Schema.Boolean),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  Policies: Schema.optionalKey(Schema.Array(Schema.String)),
  Roles: Schema.optionalKey(Schema.Array(ACLTokenRoleLinkSchema)),
  SecretID: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
})

export type ACLToken = Schema.Schema.Type<typeof ACLTokenSchema>

export const ACLTokenListStubSchema = Schema.Struct({
  AccessorID: Schema.optionalKey(Schema.String),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  CreateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Global: Schema.optionalKey(Schema.Boolean),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  Policies: Schema.optionalKey(Schema.Array(Schema.String)),
  Roles: Schema.optionalKey(Schema.Array(ACLTokenRoleLinkSchema)),
  Type: Schema.optionalKey(Schema.String),
  expiration_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ACLTokenListStub = Schema.Schema.Type<typeof ACLTokenListStubSchema>

export const AffinitySchema = Schema.Struct({
  LTarget: Schema.optionalKey(Schema.String),
  Operand: Schema.optionalKey(Schema.String),
  RTarget: Schema.optionalKey(Schema.String),
  Weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-128),
      Schema.isLessThanOrEqualTo(127),
    ),
  ),
})

export type Affinity = Schema.Schema.Type<typeof AffinitySchema>

export const AllocDeploymentStatusSchema = Schema.Struct({
  Canary: Schema.optionalKey(Schema.Boolean),
  Healthy: Schema.optionalKey(Schema.Boolean),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AllocDeploymentStatus = Schema.Schema.Type<typeof AllocDeploymentStatusSchema>

export const AllocStopResponseSchema = Schema.Struct({
  EvalID: Schema.optionalKey(Schema.String),
  Index: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
})

export type AllocStopResponse = Schema.Schema.Type<typeof AllocStopResponseSchema>

export const AllocatedCpuResourcesSchema = Schema.Struct({
  CpuShares: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type AllocatedCpuResources = Schema.Schema.Type<typeof AllocatedCpuResourcesSchema>

export const AllocatedDeviceResourceSchema = Schema.Struct({
  DeviceIDs: Schema.optionalKey(Schema.Array(Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
  Vendor: Schema.optionalKey(Schema.String),
})

export type AllocatedDeviceResource = Schema.Schema.Type<typeof AllocatedDeviceResourceSchema>

export const AllocatedMemoryResourcesSchema = Schema.Struct({
  MemoryMB: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  MemoryMaxMB: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type AllocatedMemoryResources = Schema.Schema.Type<typeof AllocatedMemoryResourcesSchema>

export const DNSConfigSchema = Schema.Struct({
  Options: Schema.optionalKey(Schema.Array(Schema.String)),
  Searches: Schema.optionalKey(Schema.Array(Schema.String)),
  Servers: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type DNSConfig = Schema.Schema.Type<typeof DNSConfigSchema>

export const PortSchema = Schema.Struct({
  HostNetwork: Schema.optionalKey(Schema.String),
  Label: Schema.optionalKey(Schema.String),
  To: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Port = Schema.Schema.Type<typeof PortSchema>

export const NetworkResourceSchema = Schema.Struct({
  CIDR: Schema.optionalKey(Schema.String),
  DNS: Schema.optionalKey(DNSConfigSchema),
  Device: Schema.optionalKey(Schema.String),
  DynamicPorts: Schema.optionalKey(Schema.Array(PortSchema)),
  Hostname: Schema.optionalKey(Schema.String),
  IP: Schema.optionalKey(Schema.String),
  MBits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Mode: Schema.optionalKey(Schema.String),
  ReservedPorts: Schema.optionalKey(Schema.Array(PortSchema)),
})

export type NetworkResource = Schema.Schema.Type<typeof NetworkResourceSchema>

export const PortMappingSchema = Schema.Struct({
  HostIP: Schema.optionalKey(Schema.String),
  Label: Schema.optionalKey(Schema.String),
  To: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortMapping = Schema.Schema.Type<typeof PortMappingSchema>

export const AllocatedSharedResourcesSchema = Schema.Struct({
  DiskMB: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Networks: Schema.optionalKey(Schema.Array(NetworkResourceSchema)),
  Ports: Schema.optionalKey(Schema.Array(PortMappingSchema)),
})

export type AllocatedSharedResources = Schema.Schema.Type<typeof AllocatedSharedResourcesSchema>

export const AllocatedTaskResourcesSchema = Schema.Struct({
  Cpu: Schema.optionalKey(AllocatedCpuResourcesSchema),
  Devices: Schema.optionalKey(Schema.Array(AllocatedDeviceResourceSchema)),
  Memory: Schema.optionalKey(AllocatedMemoryResourcesSchema),
  Networks: Schema.optionalKey(Schema.Array(NetworkResourceSchema)),
})

export type AllocatedTaskResources = Schema.Schema.Type<typeof AllocatedTaskResourcesSchema>

export const AllocatedResourcesSchema = Schema.Struct({
  Shared: Schema.optionalKey(AllocatedSharedResourcesSchema),
  Tasks: Schema.optionalKey(Schema.Record(Schema.String, AllocatedTaskResourcesSchema)),
})

export type AllocatedResources = Schema.Schema.Type<typeof AllocatedResourcesSchema>

export const DesiredTransitionSchema = Schema.Struct({
  Migrate: Schema.optionalKey(Schema.Boolean),
  Reschedule: Schema.optionalKey(Schema.Boolean),
})

export type DesiredTransition = Schema.Schema.Type<typeof DesiredTransitionSchema>

export const ConstraintSchema = Schema.Struct({
  LTarget: Schema.optionalKey(Schema.String),
  Operand: Schema.optionalKey(Schema.String),
  RTarget: Schema.optionalKey(Schema.String),
})

export type Constraint = Schema.Schema.Type<typeof ConstraintSchema>

export const MigrateStrategySchema = Schema.Struct({
  HealthCheck: Schema.optionalKey(Schema.String),
  HealthyDeadline: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  MaxParallel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MinHealthyTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type MigrateStrategy = Schema.Schema.Type<typeof MigrateStrategySchema>

export const MultiregionRegionSchema = Schema.Struct({
  Count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Datacenters: Schema.optionalKey(Schema.Array(Schema.String)),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Name: Schema.optionalKey(Schema.String),
})

export type MultiregionRegion = Schema.Schema.Type<typeof MultiregionRegionSchema>

export const MultiregionStrategySchema = Schema.Struct({
  MaxParallel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OnFailure: Schema.optionalKey(Schema.String),
})

export type MultiregionStrategy = Schema.Schema.Type<typeof MultiregionStrategySchema>

export const MultiregionSchema = Schema.Struct({
  Regions: Schema.optionalKey(Schema.Array(MultiregionRegionSchema)),
  Strategy: Schema.optionalKey(MultiregionStrategySchema),
})

export type Multiregion = Schema.Schema.Type<typeof MultiregionSchema>

export const ParameterizedJobConfigSchema = Schema.Struct({
  MetaOptional: Schema.optionalKey(Schema.Array(Schema.String)),
  MetaRequired: Schema.optionalKey(Schema.Array(Schema.String)),
  Payload: Schema.optionalKey(Schema.String),
})

export type ParameterizedJobConfig = Schema.Schema.Type<typeof ParameterizedJobConfigSchema>

export const PeriodicConfigSchema = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  ProhibitOverlap: Schema.optionalKey(Schema.Boolean),
  Spec: Schema.optionalKey(Schema.String),
  SpecType: Schema.optionalKey(Schema.String),
  TimeZone: Schema.optionalKey(Schema.String),
})

export type PeriodicConfig = Schema.Schema.Type<typeof PeriodicConfigSchema>

export const ReschedulePolicySchema = Schema.Struct({
  Attempts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Delay: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  DelayFunction: Schema.optionalKey(Schema.String),
  Interval: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  MaxDelay: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Unlimited: Schema.optionalKey(Schema.Boolean),
})

export type ReschedulePolicy = Schema.Schema.Type<typeof ReschedulePolicySchema>

export const SpreadTargetSchema = Schema.Struct({
  Percent: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(255),
    ),
  ),
  Value: Schema.optionalKey(Schema.String),
})

export type SpreadTarget = Schema.Schema.Type<typeof SpreadTargetSchema>

export const SpreadSchema = Schema.Struct({
  Attribute: Schema.optionalKey(Schema.String),
  SpreadTarget: Schema.optionalKey(Schema.Array(SpreadTargetSchema)),
  Weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-128),
      Schema.isLessThanOrEqualTo(127),
    ),
  ),
})

export type Spread = Schema.Schema.Type<typeof SpreadSchema>

export const ConsulSchema = Schema.Struct({ Namespace: Schema.optionalKey(Schema.String) })

export type Consul = Schema.Schema.Type<typeof ConsulSchema>

export const EphemeralDiskSchema = Schema.Struct({
  Migrate: Schema.optionalKey(Schema.Boolean),
  SizeMB: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Sticky: Schema.optionalKey(Schema.Boolean),
})

export type EphemeralDisk = Schema.Schema.Type<typeof EphemeralDiskSchema>

export const RestartPolicySchema = Schema.Struct({
  Attempts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Delay: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Interval: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Mode: Schema.optionalKey(Schema.String),
})

export type RestartPolicy = Schema.Schema.Type<typeof RestartPolicySchema>

export const ScalingPolicySchema = Schema.Struct({
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  ID: Schema.optionalKey(Schema.String),
  Max: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Min: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Namespace: Schema.optionalKey(Schema.String),
  Policy: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  Target: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Type: Schema.optionalKey(Schema.String),
})

export type ScalingPolicy = Schema.Schema.Type<typeof ScalingPolicySchema>

export const CheckRestartSchema = Schema.Struct({
  Grace: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  IgnoreWarnings: Schema.optionalKey(Schema.Boolean),
  Limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type CheckRestart = Schema.Schema.Type<typeof CheckRestartSchema>

export const ServiceCheckSchema = Schema.Struct({
  AddressMode: Schema.optionalKey(Schema.String),
  Advertise: Schema.optionalKey(Schema.String),
  Args: Schema.optionalKey(Schema.Array(Schema.String)),
  Body: Schema.optionalKey(Schema.String),
  CheckRestart: Schema.optionalKey(CheckRestartSchema),
  Command: Schema.optionalKey(Schema.String),
  Expose: Schema.optionalKey(Schema.Boolean),
  FailuresBeforeCritical: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GRPCService: Schema.optionalKey(Schema.String),
  GRPCUseTLS: Schema.optionalKey(Schema.Boolean),
  Header: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  InitialStatus: Schema.optionalKey(Schema.String),
  Interval: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Method: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  OnUpdate: Schema.optionalKey(Schema.String),
  Path: Schema.optionalKey(Schema.String),
  PortLabel: Schema.optionalKey(Schema.String),
  Protocol: Schema.optionalKey(Schema.String),
  SuccessBeforePassing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TLSSkipVerify: Schema.optionalKey(Schema.Boolean),
  TaskName: Schema.optionalKey(Schema.String),
  Timeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Type: Schema.optionalKey(Schema.String),
})

export type ServiceCheck = Schema.Schema.Type<typeof ServiceCheckSchema>

export const ConsulIngressServiceSchema = Schema.Struct({
  Hosts: Schema.optionalKey(Schema.Array(Schema.String)),
  Name: Schema.optionalKey(Schema.String),
})

export type ConsulIngressService = Schema.Schema.Type<typeof ConsulIngressServiceSchema>

export const ConsulIngressListenerSchema = Schema.Struct({
  Port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Protocol: Schema.optionalKey(Schema.String),
  Services: Schema.optionalKey(Schema.Array(ConsulIngressServiceSchema)),
})

export type ConsulIngressListener = Schema.Schema.Type<typeof ConsulIngressListenerSchema>

export const ConsulGatewayTLSConfigSchema = Schema.Struct({
  CipherSuites: Schema.optionalKey(Schema.Array(Schema.String)),
  Enabled: Schema.optionalKey(Schema.Boolean),
  TLSMaxVersion: Schema.optionalKey(Schema.String),
  TLSMinVersion: Schema.optionalKey(Schema.String),
})

export type ConsulGatewayTLSConfig = Schema.Schema.Type<typeof ConsulGatewayTLSConfigSchema>

export const ConsulIngressConfigEntrySchema = Schema.Struct({
  Listeners: Schema.optionalKey(Schema.Array(ConsulIngressListenerSchema)),
  TLS: Schema.optionalKey(ConsulGatewayTLSConfigSchema),
})

export type ConsulIngressConfigEntry = Schema.Schema.Type<typeof ConsulIngressConfigEntrySchema>

export const ConsulGatewayBindAddressSchema = Schema.Struct({
  Address: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ConsulGatewayBindAddress = Schema.Schema.Type<typeof ConsulGatewayBindAddressSchema>

export const ConsulGatewayProxySchema = Schema.Struct({
  Config: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  ConnectTimeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  EnvoyDNSDiscoveryType: Schema.optionalKey(Schema.String),
  EnvoyGatewayBindAddresses: Schema.optionalKey(
    Schema.Record(Schema.String, ConsulGatewayBindAddressSchema),
  ),
  EnvoyGatewayBindTaggedAddresses: Schema.optionalKey(Schema.Boolean),
  EnvoyGatewayNoDefaultBind: Schema.optionalKey(Schema.Boolean),
})

export type ConsulGatewayProxy = Schema.Schema.Type<typeof ConsulGatewayProxySchema>

export const ConsulLinkedServiceSchema = Schema.Struct({
  CAFile: Schema.optionalKey(Schema.String),
  CertFile: Schema.optionalKey(Schema.String),
  KeyFile: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  SNI: Schema.optionalKey(Schema.String),
})

export type ConsulLinkedService = Schema.Schema.Type<typeof ConsulLinkedServiceSchema>

export const ConsulTerminatingConfigEntrySchema = Schema.Struct({
  Services: Schema.optionalKey(Schema.Array(ConsulLinkedServiceSchema)),
})

export type ConsulTerminatingConfigEntry = Schema.Schema.Type<
  typeof ConsulTerminatingConfigEntrySchema
>

export const ConsulGatewaySchema = Schema.Struct({
  Ingress: Schema.optionalKey(ConsulIngressConfigEntrySchema),
  Mesh: Schema.optionalKey(Schema.Unknown),
  Proxy: Schema.optionalKey(ConsulGatewayProxySchema),
  Terminating: Schema.optionalKey(ConsulTerminatingConfigEntrySchema),
})

export type ConsulGateway = Schema.Schema.Type<typeof ConsulGatewaySchema>

export const ConsulExposePathSchema = Schema.Struct({
  ListenerPort: Schema.optionalKey(Schema.String),
  LocalPathPort: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Path: Schema.optionalKey(Schema.String),
  Protocol: Schema.optionalKey(Schema.String),
})

export type ConsulExposePath = Schema.Schema.Type<typeof ConsulExposePathSchema>

export const ConsulExposeConfigSchema = Schema.Struct({
  Path: Schema.optionalKey(Schema.Array(ConsulExposePathSchema)),
})

export type ConsulExposeConfig = Schema.Schema.Type<typeof ConsulExposeConfigSchema>

export const ConsulMeshGatewaySchema = Schema.Struct({ Mode: Schema.optionalKey(Schema.String) })

export type ConsulMeshGateway = Schema.Schema.Type<typeof ConsulMeshGatewaySchema>

export const ConsulUpstreamSchema = Schema.Struct({
  Datacenter: Schema.optionalKey(Schema.String),
  DestinationName: Schema.optionalKey(Schema.String),
  DestinationNamespace: Schema.optionalKey(Schema.String),
  LocalBindAddress: Schema.optionalKey(Schema.String),
  LocalBindPort: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MeshGateway: Schema.optionalKey(ConsulMeshGatewaySchema),
})

export type ConsulUpstream = Schema.Schema.Type<typeof ConsulUpstreamSchema>

export const ConsulProxySchema = Schema.Struct({
  Config: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  ExposeConfig: Schema.optionalKey(ConsulExposeConfigSchema),
  LocalServiceAddress: Schema.optionalKey(Schema.String),
  LocalServicePort: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Upstreams: Schema.optionalKey(Schema.Array(ConsulUpstreamSchema)),
})

export type ConsulProxy = Schema.Schema.Type<typeof ConsulProxySchema>

export const ConsulSidecarServiceSchema = Schema.Struct({
  DisableDefaultTCPCheck: Schema.optionalKey(Schema.Boolean),
  Port: Schema.optionalKey(Schema.String),
  Proxy: Schema.optionalKey(ConsulProxySchema),
  Tags: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ConsulSidecarService = Schema.Schema.Type<typeof ConsulSidecarServiceSchema>

export const LogConfigSchema = Schema.Struct({
  MaxFileSizeMB: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MaxFiles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type LogConfig = Schema.Schema.Type<typeof LogConfigSchema>

export const RequestedDeviceSchema = Schema.Struct({
  Affinities: Schema.optionalKey(Schema.Array(AffinitySchema)),
  Constraints: Schema.optionalKey(Schema.Array(ConstraintSchema)),
  Count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
})

export type RequestedDevice = Schema.Schema.Type<typeof RequestedDeviceSchema>

export const ResourcesSchema = Schema.Struct({
  CPU: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Cores: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Devices: Schema.optionalKey(Schema.Array(RequestedDeviceSchema)),
  DiskMB: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  IOPS: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MemoryMB: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MemoryMaxMB: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Networks: Schema.optionalKey(Schema.Array(NetworkResourceSchema)),
})

export type Resources = Schema.Schema.Type<typeof ResourcesSchema>

export const SidecarTaskSchema = Schema.Struct({
  Config: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  Driver: Schema.optionalKey(Schema.String),
  Env: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  KillSignal: Schema.optionalKey(Schema.String),
  KillTimeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  LogConfig: Schema.optionalKey(LogConfigSchema),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  Resources: Schema.optionalKey(ResourcesSchema),
  ShutdownDelay: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  User: Schema.optionalKey(Schema.String),
})

export type SidecarTask = Schema.Schema.Type<typeof SidecarTaskSchema>

export const ConsulConnectSchema = Schema.Struct({
  Gateway: Schema.optionalKey(ConsulGatewaySchema),
  Native: Schema.optionalKey(Schema.Boolean),
  SidecarService: Schema.optionalKey(ConsulSidecarServiceSchema),
  SidecarTask: Schema.optionalKey(SidecarTaskSchema),
})

export type ConsulConnect = Schema.Schema.Type<typeof ConsulConnectSchema>

export const ServiceSchema = Schema.Struct({
  Address: Schema.optionalKey(Schema.String),
  AddressMode: Schema.optionalKey(Schema.String),
  CanaryMeta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  CanaryTags: Schema.optionalKey(Schema.Array(Schema.String)),
  CheckRestart: Schema.optionalKey(CheckRestartSchema),
  Checks: Schema.optionalKey(Schema.Array(ServiceCheckSchema)),
  Connect: Schema.optionalKey(ConsulConnectSchema),
  EnableTagOverride: Schema.optionalKey(Schema.Boolean),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  OnUpdate: Schema.optionalKey(Schema.String),
  PortLabel: Schema.optionalKey(Schema.String),
  Provider: Schema.optionalKey(Schema.String),
  TaggedAddresses: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Tags: Schema.optionalKey(Schema.Array(Schema.String)),
  TaskName: Schema.optionalKey(Schema.String),
})

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const TaskArtifactSchema = Schema.Struct({
  GetterHeaders: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  GetterMode: Schema.optionalKey(Schema.String),
  GetterOptions: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  GetterSource: Schema.optionalKey(Schema.String),
  RelativeDest: Schema.optionalKey(Schema.String),
})

export type TaskArtifact = Schema.Schema.Type<typeof TaskArtifactSchema>

export const TaskCSIPluginConfigSchema = Schema.Struct({
  HealthTimeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ID: Schema.optionalKey(Schema.String),
  MountDir: Schema.optionalKey(Schema.String),
  StagePublishBaseDir: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
})

export type TaskCSIPluginConfig = Schema.Schema.Type<typeof TaskCSIPluginConfigSchema>

export const DispatchPayloadConfigSchema = Schema.Struct({
  File: Schema.optionalKey(Schema.String),
})

export type DispatchPayloadConfig = Schema.Schema.Type<typeof DispatchPayloadConfigSchema>

export const TaskLifecycleSchema = Schema.Struct({
  Hook: Schema.optionalKey(Schema.String),
  Sidecar: Schema.optionalKey(Schema.Boolean),
})

export type TaskLifecycle = Schema.Schema.Type<typeof TaskLifecycleSchema>

export const ChangeScriptSchema = Schema.Struct({
  Args: Schema.optionalKey(Schema.Array(Schema.String)),
  Command: Schema.optionalKey(Schema.String),
  FailOnError: Schema.optionalKey(Schema.Boolean),
  Timeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ChangeScript = Schema.Schema.Type<typeof ChangeScriptSchema>

export const WaitConfigSchema = Schema.Struct({
  Max: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Min: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type WaitConfig = Schema.Schema.Type<typeof WaitConfigSchema>

export const TemplateSchema = Schema.Struct({
  ChangeMode: Schema.optionalKey(Schema.String),
  ChangeScript: Schema.optionalKey(ChangeScriptSchema),
  ChangeSignal: Schema.optionalKey(Schema.String),
  DestPath: Schema.optionalKey(Schema.String),
  EmbeddedTmpl: Schema.optionalKey(Schema.String),
  Envvars: Schema.optionalKey(Schema.Boolean),
  Gid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  LeftDelim: Schema.optionalKey(Schema.String),
  Perms: Schema.optionalKey(Schema.String),
  RightDelim: Schema.optionalKey(Schema.String),
  SourcePath: Schema.optionalKey(Schema.String),
  Splay: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Uid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  VaultGrace: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Wait: Schema.optionalKey(WaitConfigSchema),
})

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const VaultSchema = Schema.Struct({
  ChangeMode: Schema.optionalKey(Schema.String),
  ChangeSignal: Schema.optionalKey(Schema.String),
  Env: Schema.optionalKey(Schema.Boolean),
  Namespace: Schema.optionalKey(Schema.String),
  Policies: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type Vault = Schema.Schema.Type<typeof VaultSchema>

export const VolumeMountSchema = Schema.Struct({
  Destination: Schema.optionalKey(Schema.String),
  PropagationMode: Schema.optionalKey(Schema.String),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  Volume: Schema.optionalKey(Schema.String),
})

export type VolumeMount = Schema.Schema.Type<typeof VolumeMountSchema>

export const TaskSchema = Schema.Struct({
  Affinities: Schema.optionalKey(Schema.Array(AffinitySchema)),
  Artifacts: Schema.optionalKey(Schema.Array(TaskArtifactSchema)),
  CSIPluginConfig: Schema.optionalKey(TaskCSIPluginConfigSchema),
  Config: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  Constraints: Schema.optionalKey(Schema.Array(ConstraintSchema)),
  DispatchPayload: Schema.optionalKey(DispatchPayloadConfigSchema),
  Driver: Schema.optionalKey(Schema.String),
  Env: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  KillSignal: Schema.optionalKey(Schema.String),
  KillTimeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Kind: Schema.optionalKey(Schema.String),
  Leader: Schema.optionalKey(Schema.Boolean),
  Lifecycle: Schema.optionalKey(TaskLifecycleSchema),
  LogConfig: Schema.optionalKey(LogConfigSchema),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  Resources: Schema.optionalKey(ResourcesSchema),
  RestartPolicy: Schema.optionalKey(RestartPolicySchema),
  ScalingPolicies: Schema.optionalKey(Schema.Array(ScalingPolicySchema)),
  Services: Schema.optionalKey(Schema.Array(ServiceSchema)),
  ShutdownDelay: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Templates: Schema.optionalKey(Schema.Array(TemplateSchema)),
  User: Schema.optionalKey(Schema.String),
  Vault: Schema.optionalKey(VaultSchema),
  VolumeMounts: Schema.optionalKey(Schema.Array(VolumeMountSchema)),
})

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const UpdateStrategySchema = Schema.Struct({
  AutoPromote: Schema.optionalKey(Schema.Boolean),
  AutoRevert: Schema.optionalKey(Schema.Boolean),
  Canary: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HealthCheck: Schema.optionalKey(Schema.String),
  HealthyDeadline: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  MaxParallel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MinHealthyTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ProgressDeadline: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Stagger: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type UpdateStrategy = Schema.Schema.Type<typeof UpdateStrategySchema>

export const CSIMountOptionsSchema = Schema.Struct({
  FSType: Schema.optionalKey(Schema.String),
  MountFlags: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type CSIMountOptions = Schema.Schema.Type<typeof CSIMountOptionsSchema>

export const VolumeRequestSchema = Schema.Struct({
  AccessMode: Schema.optionalKey(Schema.String),
  AttachmentMode: Schema.optionalKey(Schema.String),
  MountOptions: Schema.optionalKey(CSIMountOptionsSchema),
  Name: Schema.optionalKey(Schema.String),
  PerAlloc: Schema.optionalKey(Schema.Boolean),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  Source: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
})

export type VolumeRequest = Schema.Schema.Type<typeof VolumeRequestSchema>

export const TaskGroupSchema = Schema.Struct({
  Affinities: Schema.optionalKey(Schema.Array(AffinitySchema)),
  Constraints: Schema.optionalKey(Schema.Array(ConstraintSchema)),
  Consul: Schema.optionalKey(ConsulSchema),
  Count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  EphemeralDisk: Schema.optionalKey(EphemeralDiskSchema),
  MaxClientDisconnect: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Migrate: Schema.optionalKey(MigrateStrategySchema),
  Name: Schema.optionalKey(Schema.String),
  Networks: Schema.optionalKey(Schema.Array(NetworkResourceSchema)),
  ReschedulePolicy: Schema.optionalKey(ReschedulePolicySchema),
  RestartPolicy: Schema.optionalKey(RestartPolicySchema),
  Scaling: Schema.optionalKey(ScalingPolicySchema),
  Services: Schema.optionalKey(Schema.Array(ServiceSchema)),
  ShutdownDelay: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Spreads: Schema.optionalKey(Schema.Array(SpreadSchema)),
  StopAfterClientDisconnect: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Tasks: Schema.optionalKey(Schema.Array(TaskSchema)),
  Update: Schema.optionalKey(UpdateStrategySchema),
  Volumes: Schema.optionalKey(Schema.Record(Schema.String, VolumeRequestSchema)),
})

export type TaskGroup = Schema.Schema.Type<typeof TaskGroupSchema>

export const JobSchema = Schema.Struct({
  Affinities: Schema.optionalKey(Schema.Array(AffinitySchema)),
  AllAtOnce: Schema.optionalKey(Schema.Boolean),
  Constraints: Schema.optionalKey(Schema.Array(ConstraintSchema)),
  ConsulNamespace: Schema.optionalKey(Schema.String),
  ConsulToken: Schema.optionalKey(Schema.String),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Datacenters: Schema.optionalKey(Schema.Array(Schema.String)),
  DispatchIdempotencyToken: Schema.optionalKey(Schema.String),
  Dispatched: Schema.optionalKey(Schema.Boolean),
  ID: Schema.optionalKey(Schema.String),
  JobModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Migrate: Schema.optionalKey(MigrateStrategySchema),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Multiregion: Schema.optionalKey(MultiregionSchema),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  NomadTokenID: Schema.optionalKey(Schema.String),
  ParameterizedJob: Schema.optionalKey(ParameterizedJobConfigSchema),
  ParentID: Schema.optionalKey(Schema.String),
  Payload: Schema.optionalKey(Schema.String),
  Periodic: Schema.optionalKey(PeriodicConfigSchema),
  Priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Region: Schema.optionalKey(Schema.String),
  Reschedule: Schema.optionalKey(ReschedulePolicySchema),
  Spreads: Schema.optionalKey(Schema.Array(SpreadSchema)),
  Stable: Schema.optionalKey(Schema.Boolean),
  Status: Schema.optionalKey(Schema.String),
  StatusDescription: Schema.optionalKey(Schema.String),
  Stop: Schema.optionalKey(Schema.Boolean),
  SubmitTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  TaskGroups: Schema.optionalKey(Schema.Array(TaskGroupSchema)),
  Type: Schema.optionalKey(Schema.String),
  Update: Schema.optionalKey(UpdateStrategySchema),
  VaultNamespace: Schema.optionalKey(Schema.String),
  VaultToken: Schema.optionalKey(Schema.String),
  Version: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
})

export type Job = Schema.Schema.Type<typeof JobSchema>

export const NodeScoreMetaSchema = Schema.Struct({
  NodeID: Schema.optionalKey(Schema.String),
  NormScore: Schema.optionalKey(Schema.Number),
  Scores: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number)),
})

export type NodeScoreMeta = Schema.Schema.Type<typeof NodeScoreMetaSchema>

export const AllocationMetricSchema = Schema.Struct({
  AllocationTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ClassExhausted: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
  ),
  ClassFiltered: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
  ),
  CoalescedFailures: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ConstraintFiltered: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
  ),
  DimensionExhausted: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
  ),
  NodesAvailable: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
  ),
  NodesEvaluated: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  NodesExhausted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  NodesFiltered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  QuotaExhausted: Schema.optionalKey(Schema.Array(Schema.String)),
  ResourcesExhausted: Schema.optionalKey(Schema.Record(Schema.String, ResourcesSchema)),
  ScoreMetaData: Schema.optionalKey(Schema.Array(NodeScoreMetaSchema)),
  Scores: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number)),
})

export type AllocationMetric = Schema.Schema.Type<typeof AllocationMetricSchema>

export const RescheduleEventSchema = Schema.Struct({
  PrevAllocID: Schema.optionalKey(Schema.String),
  PrevNodeID: Schema.optionalKey(Schema.String),
  RescheduleTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type RescheduleEvent = Schema.Schema.Type<typeof RescheduleEventSchema>

export const RescheduleTrackerSchema = Schema.Struct({
  Events: Schema.optionalKey(Schema.Array(RescheduleEventSchema)),
})

export type RescheduleTracker = Schema.Schema.Type<typeof RescheduleTrackerSchema>

export const TaskEventSchema = Schema.Struct({
  Details: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  DiskLimit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  DiskSize: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  DisplayMessage: Schema.optionalKey(Schema.String),
  DownloadError: Schema.optionalKey(Schema.String),
  DriverError: Schema.optionalKey(Schema.String),
  DriverMessage: Schema.optionalKey(Schema.String),
  ExitCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  FailedSibling: Schema.optionalKey(Schema.String),
  FailsTask: Schema.optionalKey(Schema.Boolean),
  GenericSource: Schema.optionalKey(Schema.String),
  KillError: Schema.optionalKey(Schema.String),
  KillReason: Schema.optionalKey(Schema.String),
  KillTimeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Message: Schema.optionalKey(Schema.String),
  RestartReason: Schema.optionalKey(Schema.String),
  SetupError: Schema.optionalKey(Schema.String),
  Signal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StartDelay: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  TaskSignal: Schema.optionalKey(Schema.String),
  TaskSignalReason: Schema.optionalKey(Schema.String),
  Time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Type: Schema.optionalKey(Schema.String),
  ValidationError: Schema.optionalKey(Schema.String),
  VaultError: Schema.optionalKey(Schema.String),
})

export type TaskEvent = Schema.Schema.Type<typeof TaskEventSchema>

export const TaskHandleSchema = Schema.Struct({
  DriverState: Schema.optionalKey(Schema.String),
  Version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type TaskHandle = Schema.Schema.Type<typeof TaskHandleSchema>

export const TaskStateSchema = Schema.Struct({
  Events: Schema.optionalKey(Schema.Array(TaskEventSchema)),
  Failed: Schema.optionalKey(Schema.Boolean),
  FinishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  LastRestart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Restarts: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  StartedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  State: Schema.optionalKey(Schema.String),
  TaskHandle: Schema.optionalKey(TaskHandleSchema),
})

export type TaskState = Schema.Schema.Type<typeof TaskStateSchema>

export const AllocationSchema = Schema.Struct({
  AllocModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  AllocatedResources: Schema.optionalKey(AllocatedResourcesSchema),
  ClientDescription: Schema.optionalKey(Schema.String),
  ClientStatus: Schema.optionalKey(Schema.String),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  CreateTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  DeploymentID: Schema.optionalKey(Schema.String),
  DeploymentStatus: Schema.optionalKey(AllocDeploymentStatusSchema),
  DesiredDescription: Schema.optionalKey(Schema.String),
  DesiredStatus: Schema.optionalKey(Schema.String),
  DesiredTransition: Schema.optionalKey(DesiredTransitionSchema),
  EvalID: Schema.optionalKey(Schema.String),
  FollowupEvalID: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.String),
  Job: Schema.optionalKey(JobSchema),
  JobID: Schema.optionalKey(Schema.String),
  Metrics: Schema.optionalKey(AllocationMetricSchema),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ModifyTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  NextAllocation: Schema.optionalKey(Schema.String),
  NodeID: Schema.optionalKey(Schema.String),
  NodeName: Schema.optionalKey(Schema.String),
  PreemptedAllocations: Schema.optionalKey(Schema.Array(Schema.String)),
  PreemptedByAllocation: Schema.optionalKey(Schema.String),
  PreviousAllocation: Schema.optionalKey(Schema.String),
  RescheduleTracker: Schema.optionalKey(RescheduleTrackerSchema),
  Resources: Schema.optionalKey(ResourcesSchema),
  Services: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  TaskGroup: Schema.optionalKey(Schema.String),
  TaskResources: Schema.optionalKey(Schema.Record(Schema.String, ResourcesSchema)),
  TaskStates: Schema.optionalKey(Schema.Record(Schema.String, TaskStateSchema)),
})

export type Allocation = Schema.Schema.Type<typeof AllocationSchema>

export const AllocationListStubSchema = Schema.Struct({
  AllocatedResources: Schema.optionalKey(AllocatedResourcesSchema),
  ClientDescription: Schema.optionalKey(Schema.String),
  ClientStatus: Schema.optionalKey(Schema.String),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  CreateTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  DeploymentStatus: Schema.optionalKey(AllocDeploymentStatusSchema),
  DesiredDescription: Schema.optionalKey(Schema.String),
  DesiredStatus: Schema.optionalKey(Schema.String),
  EvalID: Schema.optionalKey(Schema.String),
  FollowupEvalID: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.String),
  JobID: Schema.optionalKey(Schema.String),
  JobType: Schema.optionalKey(Schema.String),
  JobVersion: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ModifyTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  NodeID: Schema.optionalKey(Schema.String),
  NodeName: Schema.optionalKey(Schema.String),
  PreemptedAllocations: Schema.optionalKey(Schema.Array(Schema.String)),
  PreemptedByAllocation: Schema.optionalKey(Schema.String),
  RescheduleTracker: Schema.optionalKey(RescheduleTrackerSchema),
  TaskGroup: Schema.optionalKey(Schema.String),
  TaskStates: Schema.optionalKey(Schema.Record(Schema.String, TaskStateSchema)),
})

export type AllocationListStub = Schema.Schema.Type<typeof AllocationListStubSchema>

export const AttributeSchema = Schema.Struct({
  Bool: Schema.optionalKey(Schema.Boolean),
  Float: Schema.optionalKey(Schema.Number),
  Int: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  String: Schema.optionalKey(Schema.String),
  Unit: Schema.optionalKey(Schema.String),
})

export type Attribute = Schema.Schema.Type<typeof AttributeSchema>

export const AutopilotConfigurationSchema = Schema.Struct({
  CleanupDeadServers: Schema.optionalKey(Schema.Boolean),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  DisableUpgradeMigration: Schema.optionalKey(Schema.Boolean),
  EnableCustomUpgrades: Schema.optionalKey(Schema.Boolean),
  EnableRedundancyZones: Schema.optionalKey(Schema.Boolean),
  LastContactThreshold: Schema.optionalKey(Schema.String),
  MaxTrailingLogs: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  MinQuorum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ServerStabilizationTime: Schema.optionalKey(Schema.String),
})

export type AutopilotConfiguration = Schema.Schema.Type<typeof AutopilotConfigurationSchema>

export const CSIControllerInfoSchema = Schema.Struct({
  SupportsAttachDetach: Schema.optionalKey(Schema.Boolean),
  SupportsClone: Schema.optionalKey(Schema.Boolean),
  SupportsCondition: Schema.optionalKey(Schema.Boolean),
  SupportsCreateDelete: Schema.optionalKey(Schema.Boolean),
  SupportsCreateDeleteSnapshot: Schema.optionalKey(Schema.Boolean),
  SupportsExpand: Schema.optionalKey(Schema.Boolean),
  SupportsGet: Schema.optionalKey(Schema.Boolean),
  SupportsGetCapacity: Schema.optionalKey(Schema.Boolean),
  SupportsListSnapshots: Schema.optionalKey(Schema.Boolean),
  SupportsListVolumes: Schema.optionalKey(Schema.Boolean),
  SupportsListVolumesAttachedNodes: Schema.optionalKey(Schema.Boolean),
  SupportsReadOnlyAttach: Schema.optionalKey(Schema.Boolean),
})

export type CSIControllerInfo = Schema.Schema.Type<typeof CSIControllerInfoSchema>

export const CSITopologySchema = Schema.Struct({
  Segments: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type CSITopology = Schema.Schema.Type<typeof CSITopologySchema>

export const CSINodeInfoSchema = Schema.Struct({
  AccessibleTopology: Schema.optionalKey(CSITopologySchema),
  ID: Schema.optionalKey(Schema.String),
  MaxVolumes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  RequiresNodeStageVolume: Schema.optionalKey(Schema.Boolean),
  SupportsCondition: Schema.optionalKey(Schema.Boolean),
  SupportsExpand: Schema.optionalKey(Schema.Boolean),
  SupportsStats: Schema.optionalKey(Schema.Boolean),
})

export type CSINodeInfo = Schema.Schema.Type<typeof CSINodeInfoSchema>

export const CSIInfoSchema = Schema.Struct({
  AllocID: Schema.optionalKey(Schema.String),
  ControllerInfo: Schema.optionalKey(CSIControllerInfoSchema),
  HealthDescription: Schema.optionalKey(Schema.String),
  Healthy: Schema.optionalKey(Schema.Boolean),
  NodeInfo: Schema.optionalKey(CSINodeInfoSchema),
  PluginID: Schema.optionalKey(Schema.String),
  RequiresControllerPlugin: Schema.optionalKey(Schema.Boolean),
  RequiresTopologies: Schema.optionalKey(Schema.Boolean),
  UpdateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type CSIInfo = Schema.Schema.Type<typeof CSIInfoSchema>

export const CSIPluginSchema = Schema.Struct({
  Allocations: Schema.optionalKey(Schema.Array(AllocationListStubSchema)),
  ControllerRequired: Schema.optionalKey(Schema.Boolean),
  Controllers: Schema.optionalKey(Schema.Record(Schema.String, CSIInfoSchema)),
  ControllersExpected: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ControllersHealthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ID: Schema.optionalKey(Schema.String),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Nodes: Schema.optionalKey(Schema.Record(Schema.String, CSIInfoSchema)),
  NodesExpected: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  NodesHealthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Provider: Schema.optionalKey(Schema.String),
  Version: Schema.optionalKey(Schema.String),
})

export type CSIPlugin = Schema.Schema.Type<typeof CSIPluginSchema>

export const CSIPluginListStubSchema = Schema.Struct({
  ControllerRequired: Schema.optionalKey(Schema.Boolean),
  ControllersExpected: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ControllersHealthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ID: Schema.optionalKey(Schema.String),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  NodesExpected: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  NodesHealthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Provider: Schema.optionalKey(Schema.String),
})

export type CSIPluginListStub = Schema.Schema.Type<typeof CSIPluginListStubSchema>

export const CSIPluginTypeSchema = Schema.String

export type CSIPluginType = Schema.Schema.Type<typeof CSIPluginTypeSchema>

export const CSISecretsSchema = Schema.Record(Schema.String, Schema.String)

export type CSISecrets = Schema.Schema.Type<typeof CSISecretsSchema>

export const CSISnapshotSchema = Schema.Struct({
  CreateTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ExternalSourceVolumeID: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.String),
  IsReady: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  PluginID: Schema.optionalKey(Schema.String),
  Secrets: Schema.optionalKey(CSISecretsSchema),
  SizeBytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  SourceVolumeID: Schema.optionalKey(Schema.String),
})

export type CSISnapshot = Schema.Schema.Type<typeof CSISnapshotSchema>

export const CSISnapshotCreateRequestSchema = Schema.Struct({
  Namespace: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
  Snapshots: Schema.optionalKey(Schema.Array(CSISnapshotSchema)),
})

export type CSISnapshotCreateRequest = Schema.Schema.Type<typeof CSISnapshotCreateRequestSchema>

export const CSISnapshotCreateResponseSchema = Schema.Struct({
  KnownLeader: Schema.optionalKey(Schema.Boolean),
  LastContact: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Snapshots: Schema.optionalKey(Schema.Array(CSISnapshotSchema)),
})

export type CSISnapshotCreateResponse = Schema.Schema.Type<typeof CSISnapshotCreateResponseSchema>

export const CSISnapshotListResponseSchema = Schema.Struct({
  KnownLeader: Schema.optionalKey(Schema.Boolean),
  LastContact: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Snapshots: Schema.optionalKey(Schema.Array(CSISnapshotSchema)),
})

export type CSISnapshotListResponse = Schema.Schema.Type<typeof CSISnapshotListResponseSchema>

export const CSITopologyRequestSchema = Schema.Struct({
  Preferred: Schema.optionalKey(Schema.Array(CSITopologySchema)),
  Required: Schema.optionalKey(Schema.Array(CSITopologySchema)),
})

export type CSITopologyRequest = Schema.Schema.Type<typeof CSITopologyRequestSchema>

export const CSIVolumeCapabilitySchema = Schema.Struct({
  AccessMode: Schema.optionalKey(Schema.String),
  AttachmentMode: Schema.optionalKey(Schema.String),
})

export type CSIVolumeCapability = Schema.Schema.Type<typeof CSIVolumeCapabilitySchema>

export const CSIVolumeSchema = Schema.Struct({
  AccessMode: Schema.optionalKey(Schema.String),
  Allocations: Schema.optionalKey(Schema.Array(AllocationListStubSchema)),
  AttachmentMode: Schema.optionalKey(Schema.String),
  Capacity: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  CloneID: Schema.optionalKey(Schema.String),
  Context: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  ControllerRequired: Schema.optionalKey(Schema.Boolean),
  ControllersExpected: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ControllersHealthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ExternalID: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.String),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  MountOptions: Schema.optionalKey(CSIMountOptionsSchema),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  NodesExpected: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  NodesHealthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  PluginID: Schema.optionalKey(Schema.String),
  Provider: Schema.optionalKey(Schema.String),
  ProviderVersion: Schema.optionalKey(Schema.String),
  ReadAllocs: Schema.optionalKey(Schema.Record(Schema.String, AllocationSchema)),
  RequestedCapabilities: Schema.optionalKey(Schema.Array(CSIVolumeCapabilitySchema)),
  RequestedCapacityMax: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  RequestedCapacityMin: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  RequestedTopologies: Schema.optionalKey(CSITopologyRequestSchema),
  ResourceExhausted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Schedulable: Schema.optionalKey(Schema.Boolean),
  Secrets: Schema.optionalKey(CSISecretsSchema),
  SnapshotID: Schema.optionalKey(Schema.String),
  Topologies: Schema.optionalKey(Schema.Array(CSITopologySchema)),
  WriteAllocs: Schema.optionalKey(Schema.Record(Schema.String, AllocationSchema)),
})

export type CSIVolume = Schema.Schema.Type<typeof CSIVolumeSchema>

export const CSIVolumeAccessModeSchema = Schema.String

export type CSIVolumeAccessMode = Schema.Schema.Type<typeof CSIVolumeAccessModeSchema>

export const CSIVolumeAttachmentModeSchema = Schema.String

export type CSIVolumeAttachmentMode = Schema.Schema.Type<typeof CSIVolumeAttachmentModeSchema>

export const CSIVolumeCreateRequestSchema = Schema.Struct({
  Namespace: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
  Volumes: Schema.optionalKey(Schema.Array(CSIVolumeSchema)),
})

export type CSIVolumeCreateRequest = Schema.Schema.Type<typeof CSIVolumeCreateRequestSchema>

export const CSIVolumeExternalStubSchema = Schema.Struct({
  CapacityBytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  CloneID: Schema.optionalKey(Schema.String),
  ExternalID: Schema.optionalKey(Schema.String),
  IsAbnormal: Schema.optionalKey(Schema.Boolean),
  PublishedExternalNodeIDs: Schema.optionalKey(Schema.Array(Schema.String)),
  SnapshotID: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
  VolumeContext: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type CSIVolumeExternalStub = Schema.Schema.Type<typeof CSIVolumeExternalStubSchema>

export const CSIVolumeListExternalResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  Volumes: Schema.optionalKey(Schema.Array(CSIVolumeExternalStubSchema)),
})

export type CSIVolumeListExternalResponse = Schema.Schema.Type<
  typeof CSIVolumeListExternalResponseSchema
>

export const CSIVolumeListStubSchema = Schema.Struct({
  AccessMode: Schema.optionalKey(Schema.String),
  AttachmentMode: Schema.optionalKey(Schema.String),
  ControllerRequired: Schema.optionalKey(Schema.Boolean),
  ControllersExpected: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ControllersHealthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  CurrentReaders: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  CurrentWriters: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ExternalID: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.String),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  NodesExpected: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  NodesHealthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PluginID: Schema.optionalKey(Schema.String),
  Provider: Schema.optionalKey(Schema.String),
  ResourceExhausted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Schedulable: Schema.optionalKey(Schema.Boolean),
  Topologies: Schema.optionalKey(Schema.Array(CSITopologySchema)),
})

export type CSIVolumeListStub = Schema.Schema.Type<typeof CSIVolumeListStubSchema>

export const CSIVolumeRegisterRequestSchema = Schema.Struct({
  Namespace: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
  Volumes: Schema.optionalKey(Schema.Array(CSIVolumeSchema)),
})

export type CSIVolumeRegisterRequest = Schema.Schema.Type<typeof CSIVolumeRegisterRequestSchema>

export const ConsulMeshConfigEntrySchema = Schema.Unknown

export type ConsulMeshConfigEntry = Schema.Schema.Type<typeof ConsulMeshConfigEntrySchema>

export const ContextSchema = Schema.String

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const DeploymentStateSchema = Schema.Struct({
  AutoRevert: Schema.optionalKey(Schema.Boolean),
  DesiredCanaries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  DesiredTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HealthyAllocs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlacedAllocs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlacedCanaries: Schema.optionalKey(Schema.Array(Schema.String)),
  ProgressDeadline: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Promoted: Schema.optionalKey(Schema.Boolean),
  RequireProgressBy: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  UnhealthyAllocs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DeploymentState = Schema.Schema.Type<typeof DeploymentStateSchema>

export const DeploymentSchema = Schema.Struct({
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ID: Schema.optionalKey(Schema.String),
  IsMultiregion: Schema.optionalKey(Schema.Boolean),
  JobCreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  JobID: Schema.optionalKey(Schema.String),
  JobModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  JobSpecModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  JobVersion: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Namespace: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
  StatusDescription: Schema.optionalKey(Schema.String),
  TaskGroups: Schema.optionalKey(Schema.Record(Schema.String, DeploymentStateSchema)),
})

export type Deployment = Schema.Schema.Type<typeof DeploymentSchema>

export const DeploymentAllocHealthRequestSchema = Schema.Struct({
  DeploymentID: Schema.optionalKey(Schema.String),
  HealthyAllocationIDs: Schema.optionalKey(Schema.Array(Schema.String)),
  Namespace: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
  UnhealthyAllocationIDs: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type DeploymentAllocHealthRequest = Schema.Schema.Type<
  typeof DeploymentAllocHealthRequestSchema
>

export const DeploymentPauseRequestSchema = Schema.Struct({
  DeploymentID: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  Pause: Schema.optionalKey(Schema.Boolean),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
})

export type DeploymentPauseRequest = Schema.Schema.Type<typeof DeploymentPauseRequestSchema>

export const DeploymentPromoteRequestSchema = Schema.Struct({
  All: Schema.optionalKey(Schema.Boolean),
  DeploymentID: Schema.optionalKey(Schema.String),
  Groups: Schema.optionalKey(Schema.Array(Schema.String)),
  Namespace: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
})

export type DeploymentPromoteRequest = Schema.Schema.Type<typeof DeploymentPromoteRequestSchema>

export const DeploymentUnblockRequestSchema = Schema.Struct({
  DeploymentID: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
})

export type DeploymentUnblockRequest = Schema.Schema.Type<typeof DeploymentUnblockRequestSchema>

export const DeploymentUpdateResponseSchema = Schema.Struct({
  DeploymentModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  EvalCreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  EvalID: Schema.optionalKey(Schema.String),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  RevertedJobVersion: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
})

export type DeploymentUpdateResponse = Schema.Schema.Type<typeof DeploymentUpdateResponseSchema>

export const DesiredUpdatesSchema = Schema.Struct({
  Canary: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  DestructiveUpdate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Ignore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  InPlaceUpdate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Migrate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Place: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Preemptions: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Stop: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
})

export type DesiredUpdates = Schema.Schema.Type<typeof DesiredUpdatesSchema>

export const DrainMetadataSchema = Schema.Struct({
  AccessorID: Schema.optionalKey(Schema.String),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  StartedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Status: Schema.optionalKey(Schema.String),
  UpdatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type DrainMetadata = Schema.Schema.Type<typeof DrainMetadataSchema>

export const DrainSpecSchema = Schema.Struct({
  Deadline: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  IgnoreSystemJobs: Schema.optionalKey(Schema.Boolean),
})

export type DrainSpec = Schema.Schema.Type<typeof DrainSpecSchema>

export const DrainStatusSchema = Schema.String

export type DrainStatus = Schema.Schema.Type<typeof DrainStatusSchema>

export const DrainStrategySchema = Schema.Struct({
  Deadline: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ForceDeadline: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  IgnoreSystemJobs: Schema.optionalKey(Schema.Boolean),
  StartedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type DrainStrategy = Schema.Schema.Type<typeof DrainStrategySchema>

export const DriverInfoSchema = Schema.Struct({
  Attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Detected: Schema.optionalKey(Schema.Boolean),
  HealthDescription: Schema.optionalKey(Schema.String),
  Healthy: Schema.optionalKey(Schema.Boolean),
  UpdateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type DriverInfo = Schema.Schema.Type<typeof DriverInfoSchema>

export const DurationSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))

export type Duration = Schema.Schema.Type<typeof DurationSchema>

export const EvalOptionsSchema = Schema.Struct({
  ForceReschedule: Schema.optionalKey(Schema.Boolean),
})

export type EvalOptions = Schema.Schema.Type<typeof EvalOptionsSchema>

export const EvaluationStubSchema = Schema.Struct({
  BlockedEval: Schema.optionalKey(Schema.String),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  CreateTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  DeploymentID: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.String),
  JobID: Schema.optionalKey(Schema.String),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ModifyTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Namespace: Schema.optionalKey(Schema.String),
  NextEval: Schema.optionalKey(Schema.String),
  NodeID: Schema.optionalKey(Schema.String),
  PreviousEval: Schema.optionalKey(Schema.String),
  Priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Status: Schema.optionalKey(Schema.String),
  StatusDescription: Schema.optionalKey(Schema.String),
  TriggeredBy: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
  WaitUntil: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type EvaluationStub = Schema.Schema.Type<typeof EvaluationStubSchema>

export const EvaluationSchema = Schema.Struct({
  AnnotatePlan: Schema.optionalKey(Schema.Boolean),
  BlockedEval: Schema.optionalKey(Schema.String),
  ClassEligibility: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  CreateTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  DeploymentID: Schema.optionalKey(Schema.String),
  EscapedComputedClass: Schema.optionalKey(Schema.Boolean),
  FailedTGAllocs: Schema.optionalKey(Schema.Record(Schema.String, AllocationMetricSchema)),
  ID: Schema.optionalKey(Schema.String),
  JobID: Schema.optionalKey(Schema.String),
  JobModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ModifyTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Namespace: Schema.optionalKey(Schema.String),
  NextEval: Schema.optionalKey(Schema.String),
  NodeID: Schema.optionalKey(Schema.String),
  NodeModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  PreviousEval: Schema.optionalKey(Schema.String),
  Priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  QueuedAllocations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
  ),
  QuotaLimitReached: Schema.optionalKey(Schema.String),
  RelatedEvals: Schema.optionalKey(Schema.Array(EvaluationStubSchema)),
  SnapshotIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Status: Schema.optionalKey(Schema.String),
  StatusDescription: Schema.optionalKey(Schema.String),
  TriggeredBy: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
  Wait: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  WaitUntil: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Evaluation = Schema.Schema.Type<typeof EvaluationSchema>

export const FieldDiffSchema = Schema.Struct({
  Annotations: Schema.optionalKey(Schema.Array(Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  New: Schema.optionalKey(Schema.String),
  Old: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
})

export type FieldDiff = Schema.Schema.Type<typeof FieldDiffSchema>

export const FuzzyMatchSchema = Schema.Struct({
  ID: Schema.optionalKey(Schema.String),
  Scope: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type FuzzyMatch = Schema.Schema.Type<typeof FuzzyMatchSchema>

export const FuzzySearchRequestSchema = Schema.Struct({
  AllowStale: Schema.optionalKey(Schema.Boolean),
  AuthToken: Schema.optionalKey(Schema.String),
  Context: Schema.optionalKey(Schema.String),
  Filter: Schema.optionalKey(Schema.String),
  Headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Namespace: Schema.optionalKey(Schema.String),
  NextToken: Schema.optionalKey(Schema.String),
  Params: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  PerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Prefix: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  Reverse: Schema.optionalKey(Schema.Boolean),
  Text: Schema.optionalKey(Schema.String),
  WaitIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  WaitTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type FuzzySearchRequest = Schema.Schema.Type<typeof FuzzySearchRequestSchema>

export const FuzzySearchResponseSchema = Schema.Struct({
  KnownLeader: Schema.optionalKey(Schema.Boolean),
  LastContact: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Matches: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(FuzzyMatchSchema))),
  NextToken: Schema.optionalKey(Schema.String),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Truncations: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
})

export type FuzzySearchResponse = Schema.Schema.Type<typeof FuzzySearchResponseSchema>

export const GaugeValueSchema = Schema.Struct({
  Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type GaugeValue = Schema.Schema.Type<typeof GaugeValueSchema>

export const HostNetworkInfoSchema = Schema.Struct({
  CIDR: Schema.optionalKey(Schema.String),
  Interface: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  ReservedPorts: Schema.optionalKey(Schema.String),
})

export type HostNetworkInfo = Schema.Schema.Type<typeof HostNetworkInfoSchema>

export const HostVolumeInfoSchema = Schema.Struct({
  Path: Schema.optionalKey(Schema.String),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
})

export type HostVolumeInfo = Schema.Schema.Type<typeof HostVolumeInfoSchema>

export const JobChildrenSummarySchema = Schema.Struct({
  Dead: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Pending: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Running: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type JobChildrenSummary = Schema.Schema.Type<typeof JobChildrenSummarySchema>

export const JobDeregisterResponseSchema = Schema.Struct({
  EvalCreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  EvalID: Schema.optionalKey(Schema.String),
  JobModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  KnownLeader: Schema.optionalKey(Schema.Boolean),
  LastContact: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type JobDeregisterResponse = Schema.Schema.Type<typeof JobDeregisterResponseSchema>

type ObjectDiffType = {
  Fields?: readonly Schema.Schema.Type<typeof FieldDiffSchema>[]
  Name?: string
  Objects?: readonly ObjectDiffType[]
  Type?: string
}

export const ObjectDiffSchema: Schema.Codec<ObjectDiffType, unknown> = Schema.Struct({
  Fields: Schema.optionalKey(Schema.Array(FieldDiffSchema)),
  Name: Schema.optionalKey(Schema.String),
  Objects: Schema.optionalKey(Schema.Array(Schema.suspend(() => ObjectDiffSchema))),
  Type: Schema.optionalKey(Schema.String),
})

export type ObjectDiff = Schema.Schema.Type<typeof ObjectDiffSchema>

export const TaskDiffSchema = Schema.Struct({
  Annotations: Schema.optionalKey(Schema.Array(Schema.String)),
  Fields: Schema.optionalKey(Schema.Array(FieldDiffSchema)),
  Name: Schema.optionalKey(Schema.String),
  Objects: Schema.optionalKey(Schema.Array(ObjectDiffSchema)),
  Type: Schema.optionalKey(Schema.String),
})

export type TaskDiff = Schema.Schema.Type<typeof TaskDiffSchema>

export const TaskGroupDiffSchema = Schema.Struct({
  Fields: Schema.optionalKey(Schema.Array(FieldDiffSchema)),
  Name: Schema.optionalKey(Schema.String),
  Objects: Schema.optionalKey(Schema.Array(ObjectDiffSchema)),
  Tasks: Schema.optionalKey(Schema.Array(TaskDiffSchema)),
  Type: Schema.optionalKey(Schema.String),
  Updates: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(18446744073709552000),
      ),
    ),
  ),
})

export type TaskGroupDiff = Schema.Schema.Type<typeof TaskGroupDiffSchema>

export const JobDiffSchema = Schema.Struct({
  Fields: Schema.optionalKey(Schema.Array(FieldDiffSchema)),
  ID: Schema.optionalKey(Schema.String),
  Objects: Schema.optionalKey(Schema.Array(ObjectDiffSchema)),
  TaskGroups: Schema.optionalKey(Schema.Array(TaskGroupDiffSchema)),
  Type: Schema.optionalKey(Schema.String),
})

export type JobDiff = Schema.Schema.Type<typeof JobDiffSchema>

export const JobDispatchRequestSchema = Schema.Struct({
  JobID: Schema.optionalKey(Schema.String),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Payload: Schema.optionalKey(Schema.String),
})

export type JobDispatchRequest = Schema.Schema.Type<typeof JobDispatchRequestSchema>

export const JobDispatchResponseSchema = Schema.Struct({
  DispatchedJobID: Schema.optionalKey(Schema.String),
  EvalCreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  EvalID: Schema.optionalKey(Schema.String),
  JobCreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type JobDispatchResponse = Schema.Schema.Type<typeof JobDispatchResponseSchema>

export const JobEvaluateRequestSchema = Schema.Struct({
  EvalOptions: Schema.optionalKey(EvalOptionsSchema),
  JobID: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
})

export type JobEvaluateRequest = Schema.Schema.Type<typeof JobEvaluateRequestSchema>

export const TaskGroupSummarySchema = Schema.Struct({
  Complete: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Failed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Queued: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Running: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Starting: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Unknown: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type TaskGroupSummary = Schema.Schema.Type<typeof TaskGroupSummarySchema>

export const JobSummarySchema = Schema.Struct({
  Children: Schema.optionalKey(JobChildrenSummarySchema),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  JobID: Schema.optionalKey(Schema.String),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Namespace: Schema.optionalKey(Schema.String),
  Summary: Schema.optionalKey(Schema.Record(Schema.String, TaskGroupSummarySchema)),
})

export type JobSummary = Schema.Schema.Type<typeof JobSummarySchema>

export const JobListStubSchema = Schema.Struct({
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Datacenters: Schema.optionalKey(Schema.Array(Schema.String)),
  ID: Schema.optionalKey(Schema.String),
  JobModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  JobSummary: Schema.optionalKey(JobSummarySchema),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  ParameterizedJob: Schema.optionalKey(Schema.Boolean),
  ParentID: Schema.optionalKey(Schema.String),
  Periodic: Schema.optionalKey(Schema.Boolean),
  Priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Status: Schema.optionalKey(Schema.String),
  StatusDescription: Schema.optionalKey(Schema.String),
  Stop: Schema.optionalKey(Schema.Boolean),
  SubmitTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Type: Schema.optionalKey(Schema.String),
})

export type JobListStub = Schema.Schema.Type<typeof JobListStubSchema>

export const JobPlanRequestSchema = Schema.Struct({
  Diff: Schema.optionalKey(Schema.Boolean),
  Job: Schema.optionalKey(JobSchema),
  Namespace: Schema.optionalKey(Schema.String),
  PolicyOverride: Schema.optionalKey(Schema.Boolean),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
})

export type JobPlanRequest = Schema.Schema.Type<typeof JobPlanRequestSchema>

export const PlanAnnotationsSchema = Schema.Struct({
  DesiredTGUpdates: Schema.optionalKey(Schema.Record(Schema.String, DesiredUpdatesSchema)),
  PreemptedAllocs: Schema.optionalKey(Schema.Array(AllocationListStubSchema)),
})

export type PlanAnnotations = Schema.Schema.Type<typeof PlanAnnotationsSchema>

export const JobPlanResponseSchema = Schema.Struct({
  Annotations: Schema.optionalKey(PlanAnnotationsSchema),
  CreatedEvals: Schema.optionalKey(Schema.Array(EvaluationSchema)),
  Diff: Schema.optionalKey(JobDiffSchema),
  FailedTGAllocs: Schema.optionalKey(Schema.Record(Schema.String, AllocationMetricSchema)),
  JobModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  NextPeriodicLaunch: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Warnings: Schema.optionalKey(Schema.String),
})

export type JobPlanResponse = Schema.Schema.Type<typeof JobPlanResponseSchema>

export const JobRegisterRequestSchema = Schema.Struct({
  EnforceIndex: Schema.optionalKey(Schema.Boolean),
  EvalPriority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Job: Schema.optionalKey(JobSchema),
  JobModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Namespace: Schema.optionalKey(Schema.String),
  PolicyOverride: Schema.optionalKey(Schema.Boolean),
  PreserveCounts: Schema.optionalKey(Schema.Boolean),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
})

export type JobRegisterRequest = Schema.Schema.Type<typeof JobRegisterRequestSchema>

export const JobRegisterResponseSchema = Schema.Struct({
  EvalCreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  EvalID: Schema.optionalKey(Schema.String),
  JobModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  KnownLeader: Schema.optionalKey(Schema.Boolean),
  LastContact: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Warnings: Schema.optionalKey(Schema.String),
})

export type JobRegisterResponse = Schema.Schema.Type<typeof JobRegisterResponseSchema>

export const JobRevertRequestSchema = Schema.Struct({
  ConsulToken: Schema.optionalKey(Schema.String),
  EnforcePriorVersion: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  JobID: Schema.optionalKey(Schema.String),
  JobVersion: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Namespace: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
  VaultToken: Schema.optionalKey(Schema.String),
})

export type JobRevertRequest = Schema.Schema.Type<typeof JobRevertRequestSchema>

export const ScalingEventSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Error: Schema.optionalKey(Schema.Boolean),
  EvalID: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  PreviousCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Time: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
})

export type ScalingEvent = Schema.Schema.Type<typeof ScalingEventSchema>

export const TaskGroupScaleStatusSchema = Schema.Struct({
  Desired: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Events: Schema.optionalKey(Schema.Array(ScalingEventSchema)),
  Healthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Placed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Running: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Unhealthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type TaskGroupScaleStatus = Schema.Schema.Type<typeof TaskGroupScaleStatusSchema>

export const JobScaleStatusResponseSchema = Schema.Struct({
  JobCreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  JobID: Schema.optionalKey(Schema.String),
  JobModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  JobStopped: Schema.optionalKey(Schema.Boolean),
  Namespace: Schema.optionalKey(Schema.String),
  TaskGroups: Schema.optionalKey(Schema.Record(Schema.String, TaskGroupScaleStatusSchema)),
})

export type JobScaleStatusResponse = Schema.Schema.Type<typeof JobScaleStatusResponseSchema>

export const JobStabilityRequestSchema = Schema.Struct({
  JobID: Schema.optionalKey(Schema.String),
  JobVersion: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Namespace: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
  Stable: Schema.optionalKey(Schema.Boolean),
})

export type JobStabilityRequest = Schema.Schema.Type<typeof JobStabilityRequestSchema>

export const JobStabilityResponseSchema = Schema.Struct({
  Index: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
})

export type JobStabilityResponse = Schema.Schema.Type<typeof JobStabilityResponseSchema>

export const JobValidateRequestSchema = Schema.Struct({
  Job: Schema.optionalKey(JobSchema),
  Namespace: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
})

export type JobValidateRequest = Schema.Schema.Type<typeof JobValidateRequestSchema>

export const JobValidateResponseSchema = Schema.Struct({
  DriverConfigValidated: Schema.optionalKey(Schema.Boolean),
  Error: Schema.optionalKey(Schema.String),
  ValidationErrors: Schema.optionalKey(Schema.Array(Schema.String)),
  Warnings: Schema.optionalKey(Schema.String),
})

export type JobValidateResponse = Schema.Schema.Type<typeof JobValidateResponseSchema>

export const JobVersionsResponseSchema = Schema.Struct({
  Diffs: Schema.optionalKey(Schema.Array(JobDiffSchema)),
  KnownLeader: Schema.optionalKey(Schema.Boolean),
  LastContact: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Versions: Schema.optionalKey(Schema.Array(JobSchema)),
})

export type JobVersionsResponse = Schema.Schema.Type<typeof JobVersionsResponseSchema>

export const JobsParseRequestSchema = Schema.Struct({
  Canonicalize: Schema.optionalKey(Schema.Boolean),
  JobHCL: Schema.optionalKey(Schema.String),
  hclv1: Schema.optionalKey(Schema.Boolean),
})

export type JobsParseRequest = Schema.Schema.Type<typeof JobsParseRequestSchema>

export const SampledValueSchema = Schema.Struct({
  Count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Max: Schema.optionalKey(Schema.Number),
  Mean: Schema.optionalKey(Schema.Number),
  Min: Schema.optionalKey(Schema.Number),
  Name: Schema.optionalKey(Schema.String),
  Rate: Schema.optionalKey(Schema.Number),
  Stddev: Schema.optionalKey(Schema.Number),
  Sum: Schema.optionalKey(Schema.Number),
})

export type SampledValue = Schema.Schema.Type<typeof SampledValueSchema>

export const PointValueSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Points: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
})

export type PointValue = Schema.Schema.Type<typeof PointValueSchema>

export const MetricsSummarySchema = Schema.Struct({
  Counters: Schema.optionalKey(Schema.Array(SampledValueSchema)),
  Gauges: Schema.optionalKey(Schema.Array(GaugeValueSchema)),
  Points: Schema.optionalKey(Schema.Array(PointValueSchema)),
  Samples: Schema.optionalKey(Schema.Array(SampledValueSchema)),
  Timestamp: Schema.optionalKey(Schema.String),
})

export type MetricsSummary = Schema.Schema.Type<typeof MetricsSummarySchema>

export const NamespaceCapabilitiesSchema = Schema.Struct({
  DisabledTaskDrivers: Schema.optionalKey(Schema.Array(Schema.String)),
  EnabledTaskDrivers: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type NamespaceCapabilities = Schema.Schema.Type<typeof NamespaceCapabilitiesSchema>

export const NamespaceSchema = Schema.Struct({
  Capabilities: Schema.optionalKey(NamespaceCapabilitiesSchema),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Description: Schema.optionalKey(Schema.String),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  Quota: Schema.optionalKey(Schema.String),
})

export type Namespace = Schema.Schema.Type<typeof NamespaceSchema>

export const NodeEventSchema = Schema.Struct({
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Details: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Message: Schema.optionalKey(Schema.String),
  Subsystem: Schema.optionalKey(Schema.String),
  Timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type NodeEvent = Schema.Schema.Type<typeof NodeEventSchema>

export const NodeCpuResourcesSchema = Schema.Struct({
  CpuShares: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ReservableCpuCores: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
  ),
  TotalCpuCores: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
})

export type NodeCpuResources = Schema.Schema.Type<typeof NodeCpuResourcesSchema>

export const NodeDeviceLocalitySchema = Schema.Struct({
  PciBusID: Schema.optionalKey(Schema.String),
})

export type NodeDeviceLocality = Schema.Schema.Type<typeof NodeDeviceLocalitySchema>

export const NodeDeviceSchema = Schema.Struct({
  HealthDescription: Schema.optionalKey(Schema.String),
  Healthy: Schema.optionalKey(Schema.Boolean),
  ID: Schema.optionalKey(Schema.String),
  Locality: Schema.optionalKey(NodeDeviceLocalitySchema),
})

export type NodeDevice = Schema.Schema.Type<typeof NodeDeviceSchema>

export const NodeDeviceResourceSchema = Schema.Struct({
  Attributes: Schema.optionalKey(Schema.Record(Schema.String, AttributeSchema)),
  Instances: Schema.optionalKey(Schema.Array(NodeDeviceSchema)),
  Name: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
  Vendor: Schema.optionalKey(Schema.String),
})

export type NodeDeviceResource = Schema.Schema.Type<typeof NodeDeviceResourceSchema>

export const NodeDiskResourcesSchema = Schema.Struct({
  DiskMB: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type NodeDiskResources = Schema.Schema.Type<typeof NodeDiskResourcesSchema>

export const NodeMemoryResourcesSchema = Schema.Struct({
  MemoryMB: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type NodeMemoryResources = Schema.Schema.Type<typeof NodeMemoryResourcesSchema>

export const NodeResourcesSchema = Schema.Struct({
  Cpu: Schema.optionalKey(NodeCpuResourcesSchema),
  Devices: Schema.optionalKey(Schema.Array(NodeDeviceResourceSchema)),
  Disk: Schema.optionalKey(NodeDiskResourcesSchema),
  MaxDynamicPort: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Memory: Schema.optionalKey(NodeMemoryResourcesSchema),
  MinDynamicPort: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Networks: Schema.optionalKey(Schema.Array(NetworkResourceSchema)),
})

export type NodeResources = Schema.Schema.Type<typeof NodeResourcesSchema>

export const NodeReservedCpuResourcesSchema = Schema.Struct({
  CpuShares: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
})

export type NodeReservedCpuResources = Schema.Schema.Type<typeof NodeReservedCpuResourcesSchema>

export const NodeReservedDiskResourcesSchema = Schema.Struct({
  DiskMB: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
})

export type NodeReservedDiskResources = Schema.Schema.Type<typeof NodeReservedDiskResourcesSchema>

export const NodeReservedMemoryResourcesSchema = Schema.Struct({
  MemoryMB: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
})

export type NodeReservedMemoryResources = Schema.Schema.Type<
  typeof NodeReservedMemoryResourcesSchema
>

export const NodeReservedNetworkResourcesSchema = Schema.Struct({
  ReservedHostPorts: Schema.optionalKey(Schema.String),
})

export type NodeReservedNetworkResources = Schema.Schema.Type<
  typeof NodeReservedNetworkResourcesSchema
>

export const NodeReservedResourcesSchema = Schema.Struct({
  Cpu: Schema.optionalKey(NodeReservedCpuResourcesSchema),
  Disk: Schema.optionalKey(NodeReservedDiskResourcesSchema),
  Memory: Schema.optionalKey(NodeReservedMemoryResourcesSchema),
  Networks: Schema.optionalKey(NodeReservedNetworkResourcesSchema),
})

export type NodeReservedResources = Schema.Schema.Type<typeof NodeReservedResourcesSchema>

export const NodeSchema = Schema.Struct({
  Attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  CSIControllerPlugins: Schema.optionalKey(Schema.Record(Schema.String, CSIInfoSchema)),
  CSINodePlugins: Schema.optionalKey(Schema.Record(Schema.String, CSIInfoSchema)),
  CgroupParent: Schema.optionalKey(Schema.String),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Datacenter: Schema.optionalKey(Schema.String),
  Drain: Schema.optionalKey(Schema.Boolean),
  DrainStrategy: Schema.optionalKey(DrainStrategySchema),
  Drivers: Schema.optionalKey(Schema.Record(Schema.String, DriverInfoSchema)),
  Events: Schema.optionalKey(Schema.Array(NodeEventSchema)),
  HTTPAddr: Schema.optionalKey(Schema.String),
  HostNetworks: Schema.optionalKey(Schema.Record(Schema.String, HostNetworkInfoSchema)),
  HostVolumes: Schema.optionalKey(Schema.Record(Schema.String, HostVolumeInfoSchema)),
  ID: Schema.optionalKey(Schema.String),
  LastDrain: Schema.optionalKey(DrainMetadataSchema),
  Links: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  NodeClass: Schema.optionalKey(Schema.String),
  NodeResources: Schema.optionalKey(NodeResourcesSchema),
  Reserved: Schema.optionalKey(ResourcesSchema),
  ReservedResources: Schema.optionalKey(NodeReservedResourcesSchema),
  Resources: Schema.optionalKey(ResourcesSchema),
  SchedulingEligibility: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
  StatusDescription: Schema.optionalKey(Schema.String),
  StatusUpdatedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  TLSEnabled: Schema.optionalKey(Schema.Boolean),
})

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const NodeDrainUpdateResponseSchema = Schema.Struct({
  EvalCreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  EvalIDs: Schema.optionalKey(Schema.Array(Schema.String)),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  NodeModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type NodeDrainUpdateResponse = Schema.Schema.Type<typeof NodeDrainUpdateResponseSchema>

export const NodeEligibilityUpdateResponseSchema = Schema.Struct({
  EvalCreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  EvalIDs: Schema.optionalKey(Schema.Array(Schema.String)),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  NodeModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type NodeEligibilityUpdateResponse = Schema.Schema.Type<
  typeof NodeEligibilityUpdateResponseSchema
>

export const NodeListStubSchema = Schema.Struct({
  Address: Schema.optionalKey(Schema.String),
  Attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Datacenter: Schema.optionalKey(Schema.String),
  Drain: Schema.optionalKey(Schema.Boolean),
  Drivers: Schema.optionalKey(Schema.Record(Schema.String, DriverInfoSchema)),
  ID: Schema.optionalKey(Schema.String),
  LastDrain: Schema.optionalKey(DrainMetadataSchema),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  NodeClass: Schema.optionalKey(Schema.String),
  NodeResources: Schema.optionalKey(NodeResourcesSchema),
  ReservedResources: Schema.optionalKey(NodeReservedResourcesSchema),
  SchedulingEligibility: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
  StatusDescription: Schema.optionalKey(Schema.String),
  Version: Schema.optionalKey(Schema.String),
})

export type NodeListStub = Schema.Schema.Type<typeof NodeListStubSchema>

export const NodePurgeResponseSchema = Schema.Struct({
  EvalCreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  EvalIDs: Schema.optionalKey(Schema.Array(Schema.String)),
  NodeModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
})

export type NodePurgeResponse = Schema.Schema.Type<typeof NodePurgeResponseSchema>

export const NodeUpdateDrainRequestSchema = Schema.Struct({
  DrainSpec: Schema.optionalKey(DrainSpecSchema),
  MarkEligible: Schema.optionalKey(Schema.Boolean),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  NodeID: Schema.optionalKey(Schema.String),
})

export type NodeUpdateDrainRequest = Schema.Schema.Type<typeof NodeUpdateDrainRequestSchema>

export const NodeUpdateEligibilityRequestSchema = Schema.Struct({
  Eligibility: Schema.optionalKey(Schema.String),
  NodeID: Schema.optionalKey(Schema.String),
})

export type NodeUpdateEligibilityRequest = Schema.Schema.Type<
  typeof NodeUpdateEligibilityRequestSchema
>

export const OneTimeTokenSchema = Schema.Struct({
  AccessorID: Schema.optionalKey(Schema.String),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ExpiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  OneTimeSecretID: Schema.optionalKey(Schema.String),
})

export type OneTimeToken = Schema.Schema.Type<typeof OneTimeTokenSchema>

export const OneTimeTokenExchangeRequestSchema = Schema.Struct({
  OneTimeSecretID: Schema.optionalKey(Schema.String),
})

export type OneTimeTokenExchangeRequest = Schema.Schema.Type<
  typeof OneTimeTokenExchangeRequestSchema
>

export const ServerHealthSchema = Schema.Struct({
  Address: Schema.optionalKey(Schema.String),
  Healthy: Schema.optionalKey(Schema.Boolean),
  ID: Schema.optionalKey(Schema.String),
  LastContact: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  LastTerm: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Leader: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
  SerfStatus: Schema.optionalKey(Schema.String),
  StableSince: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Version: Schema.optionalKey(Schema.String),
  Voter: Schema.optionalKey(Schema.Boolean),
})

export type ServerHealth = Schema.Schema.Type<typeof ServerHealthSchema>

export const OperatorHealthReplySchema = Schema.Struct({
  FailureTolerance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Healthy: Schema.optionalKey(Schema.Boolean),
  Servers: Schema.optionalKey(Schema.Array(ServerHealthSchema)),
})

export type OperatorHealthReply = Schema.Schema.Type<typeof OperatorHealthReplySchema>

export const PeriodicForceResponseSchema = Schema.Struct({
  EvalCreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  EvalID: Schema.optionalKey(Schema.String),
  Index: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
})

export type PeriodicForceResponse = Schema.Schema.Type<typeof PeriodicForceResponseSchema>

export const PreemptionConfigSchema = Schema.Struct({
  BatchSchedulerEnabled: Schema.optionalKey(Schema.Boolean),
  ServiceSchedulerEnabled: Schema.optionalKey(Schema.Boolean),
  SysBatchSchedulerEnabled: Schema.optionalKey(Schema.Boolean),
  SystemSchedulerEnabled: Schema.optionalKey(Schema.Boolean),
})

export type PreemptionConfig = Schema.Schema.Type<typeof PreemptionConfigSchema>

export const QuotaLimitSchema = Schema.Struct({
  Hash: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  RegionLimit: Schema.optionalKey(ResourcesSchema),
  VariablesLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type QuotaLimit = Schema.Schema.Type<typeof QuotaLimitSchema>

export const QuotaSpecSchema = Schema.Struct({
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Description: Schema.optionalKey(Schema.String),
  Limits: Schema.optionalKey(Schema.Array(QuotaLimitSchema)),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
})

export type QuotaSpec = Schema.Schema.Type<typeof QuotaSpecSchema>

export const QuotasSchema = Schema.Unknown

export type Quotas = Schema.Schema.Type<typeof QuotasSchema>

export const RaftServerSchema = Schema.Struct({
  Address: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.String),
  Leader: Schema.optionalKey(Schema.Boolean),
  Node: Schema.optionalKey(Schema.String),
  RaftProtocol: Schema.optionalKey(Schema.String),
  Voter: Schema.optionalKey(Schema.Boolean),
})

export type RaftServer = Schema.Schema.Type<typeof RaftServerSchema>

export const RaftConfigurationSchema = Schema.Struct({
  Index: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Servers: Schema.optionalKey(Schema.Array(RaftServerSchema)),
})

export type RaftConfiguration = Schema.Schema.Type<typeof RaftConfigurationSchema>

export const ScalingPolicyListStubSchema = Schema.Struct({
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  ID: Schema.optionalKey(Schema.String),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Target: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Type: Schema.optionalKey(Schema.String),
})

export type ScalingPolicyListStub = Schema.Schema.Type<typeof ScalingPolicyListStubSchema>

export const ScalingRequestSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Error: Schema.optionalKey(Schema.Boolean),
  Message: Schema.optionalKey(Schema.String),
  Meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  Namespace: Schema.optionalKey(Schema.String),
  PolicyOverride: Schema.optionalKey(Schema.Boolean),
  Region: Schema.optionalKey(Schema.String),
  SecretID: Schema.optionalKey(Schema.String),
  Target: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type ScalingRequest = Schema.Schema.Type<typeof ScalingRequestSchema>

export const SchedulerAlgorithmSchema = Schema.String

export type SchedulerAlgorithm = Schema.Schema.Type<typeof SchedulerAlgorithmSchema>

export const SchedulerConfigurationSchema = Schema.Struct({
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  MemoryOversubscriptionEnabled: Schema.optionalKey(Schema.Boolean),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  PauseEvalBroker: Schema.optionalKey(Schema.Boolean),
  PreemptionConfig: Schema.optionalKey(PreemptionConfigSchema),
  RejectJobRegistration: Schema.optionalKey(Schema.Boolean),
  SchedulerAlgorithm: Schema.optionalKey(Schema.String),
})

export type SchedulerConfiguration = Schema.Schema.Type<typeof SchedulerConfigurationSchema>

export const SchedulerConfigurationResponseSchema = Schema.Struct({
  KnownLeader: Schema.optionalKey(Schema.Boolean),
  LastContact: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  SchedulerConfig: Schema.optionalKey(SchedulerConfigurationSchema),
})

export type SchedulerConfigurationResponse = Schema.Schema.Type<
  typeof SchedulerConfigurationResponseSchema
>

export const SchedulerSetConfigurationResponseSchema = Schema.Struct({
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Updated: Schema.optionalKey(Schema.Boolean),
})

export type SchedulerSetConfigurationResponse = Schema.Schema.Type<
  typeof SchedulerSetConfigurationResponseSchema
>

export const SearchRequestSchema = Schema.Struct({
  AllowStale: Schema.optionalKey(Schema.Boolean),
  AuthToken: Schema.optionalKey(Schema.String),
  Context: Schema.optionalKey(Schema.String),
  Filter: Schema.optionalKey(Schema.String),
  Headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Namespace: Schema.optionalKey(Schema.String),
  NextToken: Schema.optionalKey(Schema.String),
  Params: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  PerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Prefix: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
  Reverse: Schema.optionalKey(Schema.Boolean),
  WaitIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  WaitTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type SearchRequest = Schema.Schema.Type<typeof SearchRequestSchema>

export const SearchResponseSchema = Schema.Struct({
  KnownLeader: Schema.optionalKey(Schema.Boolean),
  LastContact: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  LastIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Matches: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  NextToken: Schema.optionalKey(Schema.String),
  RequestTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Truncations: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
})

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const ServiceRegistrationSchema = Schema.Struct({
  Address: Schema.optionalKey(Schema.String),
  AllocID: Schema.optionalKey(Schema.String),
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Datacenter: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.String),
  JobID: Schema.optionalKey(Schema.String),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  Namespace: Schema.optionalKey(Schema.String),
  NodeID: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ServiceName: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ServiceRegistration = Schema.Schema.Type<typeof ServiceRegistrationSchema>

export const TimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Time = Schema.Schema.Type<typeof TimeSchema>

export const VariableItemsSchema = Schema.Record(Schema.String, Schema.String)

export type VariableItems = Schema.Schema.Type<typeof VariableItemsSchema>

export const VariableSchema = Schema.Struct({
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  CreateTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(VariableItemsSchema),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ModifyTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Namespace: Schema.optionalKey(Schema.String),
  Path: Schema.optionalKey(Schema.String),
})

export type Variable = Schema.Schema.Type<typeof VariableSchema>

export const VariableMetadataSchema = Schema.Struct({
  CreateIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  CreateTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ModifyIndex: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(18446744073709552000),
    ),
  ),
  ModifyTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Namespace: Schema.optionalKey(Schema.String),
  Path: Schema.optionalKey(Schema.String),
})

export type VariableMetadata = Schema.Schema.Type<typeof VariableMetadataSchema>

export const Float32Schema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
)

export type Float32 = Schema.Schema.Type<typeof Float32Schema>

export const Float64Schema = Schema.Number

export type Float64 = Schema.Schema.Type<typeof Float64Schema>

export const IntSchema = Schema.Number.check(Schema.isInt())

export type Int = Schema.Schema.Type<typeof IntSchema>

export const Int8Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(-128),
  Schema.isLessThanOrEqualTo(127),
)

export type Int8 = Schema.Schema.Type<typeof Int8Schema>

export const Int32Schema = Schema.Number.check(Schema.isInt32())

export type Int32 = Schema.Schema.Type<typeof Int32Schema>

export const Int64Schema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))

export type Int64 = Schema.Schema.Type<typeof Int64Schema>

export const UintSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))

export type Uint = Schema.Schema.Type<typeof UintSchema>

export const Uint8Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(255),
)

export type Uint8 = Schema.Schema.Type<typeof Uint8Schema>

export const Uint16Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535),
)

export type Uint16 = Schema.Schema.Type<typeof Uint16Schema>

export const Uint64Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(18446744073709552000),
)

export type Uint64 = Schema.Schema.Type<typeof Uint64Schema>

export const ACLPolicyNameParamParamsSchema = Schema.String
export const ACLTokenAccessorParamParamsSchema = Schema.String
export const AllParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const AllocIDParamParamsSchema = Schema.String
export const AllocNoShutdownDelayParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const AllocationResourcesParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const AllocationsTasksStatesParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const DeploymentIDParamParamsSchema = Schema.String
export const EvalIDParamParamsSchema = Schema.String
export const IdempotencyTokenParamParamsSchema = Schema.String
export const IndexHeaderParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const JobAllocationsParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const JobDiffsParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const JobGlobalParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const JobNameParamParamsSchema = Schema.String
export const JobPurgeParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const MetricsFormatParamParamsSchema = Schema.String
export const NamespaceNameParamParamsSchema = Schema.String
export const NamespaceParamParamsSchema = Schema.String
export const NextTokenParamParamsSchema = Schema.String
export const NodeIdParamParamsSchema = Schema.String
export const NodeResourcesParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const NomadTokenHeaderParamsSchema = Schema.String
export const PerPageParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const PluginIDParamParamsSchema = Schema.String
export const PrefixParamParamsSchema = Schema.String
export const QuotaSpecNameParamParamsSchema = Schema.String
export const RegionParamParamsSchema = Schema.String
export const ScalingPolicyIDParamParamsSchema = Schema.String
export const SnapshotIDParamParamsSchema = Schema.String
export const StaleParamParamsSchema = Schema.String
export const VariableCASParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const VariablePathParamsSchema = Schema.String
export const VolumeActionParamParamsSchema = Schema.String
export const VolumeForceParamParamsSchema = Schema.String
export const VolumeIDParamParamsSchema = Schema.String
export const VolumeNodeIDParamParamsSchema = Schema.String
export const VolumeNodeParamParamsSchema = Schema.String
export const VolumePluginIDParamParamsSchema = Schema.String
export const VolumeTypeParamParamsSchema = Schema.String
export const WaitParamParamsSchema = Schema.String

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
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const CreateQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const DeleteACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const DeleteACLTokenResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const DeleteNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const DeleteVariableResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const DeleteVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const DetachOrDeleteVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const ForbiddenResponseResponse = { description: 'Forbidden' }
export const GetACLPoliciesResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(ACLPolicyListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetACLTokensResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(ACLTokenListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetAllocationServicesResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(ServiceRegistrationSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetAllocationsResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(AllocationListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetDeploymentAllocationsResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(AllocationListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetDeploymentsResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(DeploymentSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetEvaluationAllocationsResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(AllocationListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetEvaluationsResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(EvaluationSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetJobAllocationsResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(AllocationListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetJobDeploymentsResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(DeploymentSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetJobEvaluationsResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(EvaluationSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetJobsResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(JobListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetNamespacesResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(NamespaceSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetNodeAllocationsResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(AllocationListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetNodesResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(NodeListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetPluginCSIResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(CSIPluginSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetPluginsResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(CSIPluginListStubSchema) } },
  description: '',
}
export const GetQuotaSpecResponseResponse = {
  content: { 'application/json': { schema: QuotaSpecSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetQuotasResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(Schema.Unknown) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetRegionsResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(Schema.String) } },
  description: '',
}
export const GetScalingPoliciesResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(ScalingPolicyListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetStatusLeaderResponseResponse = {
  content: { 'application/json': { schema: Schema.String } },
  description: '',
}
export const GetStatusPeersResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(Schema.String) } },
  description: '',
}
export const GetVariableResponseResponse = {
  content: { 'application/json': { schema: VariableSchema } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetVariablesListResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(VariableMetadataSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const GetVolumesResponseResponse = {
  content: { 'application/json': { schema: Schema.Array(CSIVolumeListStubSchema) } },
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const PostACLPolicyResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const PostNamespaceResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const PostQuotaSpecResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const PostVolumeRegistrationResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const PostVolumeResponseResponse = {
  description: '',
  headers: {
    'X-Nomad-Index': {
      description:
        'A unique identifier representing the current state of the requested resource. On a new Nomad cluster the value of this index starts at 1.',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const PutOperatorAutopilotConfigurationResponseResponse = {
  content: { 'application/json': { schema: Schema.Boolean } },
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
      schema: Schema.Number.check(Schema.isInt()),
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
      schema: Schema.Number.check(Schema.isInt()),
    },
    'X-Nomad-KnownLeader': {
      description: 'Boolean indicating if there is a known cluster leader.',
      schema: Schema.Boolean,
    },
    'X-Nomad-LastContact': {
      description: 'The time in milliseconds that a server was last contacted by the leader node.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
}
export const DefaultResponse = { description: '' }

export const postAclBootstrapHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ACLTokenSchema),
})

export const getAclPoliciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ACLPolicyListStubSchema)),
})

export const getAclPolicyPolicyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ policyName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ACLPolicySchema),
})

export const postAclPolicyPolicyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ policyName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ACLPolicySchema),
})

export const deleteAclPolicyPolicyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ policyName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getAclTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ACLTokenSchema),
})

export const getAclTokenTokenAccessorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenAccessor: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ACLTokenSchema),
})

export const postAclTokenTokenAccessorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenAccessor: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ACLTokenSchema),
  response: Schema.toStandardSchemaV1(ACLTokenSchema),
})

export const deleteAclTokenTokenAccessorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenAccessor: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const postAclTokenOnetimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OneTimeTokenSchema),
})

export const postAclTokenOnetimeExchangeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(OneTimeTokenExchangeRequestSchema),
  response: Schema.toStandardSchemaV1(ACLTokenSchema),
})

export const getAclTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ACLTokenListStubSchema)),
})

export const getAllocationAllocIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ allocID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AllocationSchema),
})

export const getAllocationAllocIDServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ allocID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ServiceRegistrationSchema)),
})

export const postAllocationAllocIDStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ allocID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
      no_shutdown_delay: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AllocStopResponseSchema),
})

export const getAllocationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
      resources: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      task_states: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AllocationListStubSchema)),
})

export const getDeploymentDeploymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deploymentID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const postDeploymentAllocationHealthDeploymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deploymentID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DeploymentAllocHealthRequestSchema),
  response: Schema.toStandardSchemaV1(DeploymentUpdateResponseSchema),
})

export const getDeploymentAllocationsDeploymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deploymentID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AllocationListStubSchema)),
})

export const postDeploymentFailDeploymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deploymentID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentUpdateResponseSchema),
})

export const postDeploymentPauseDeploymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deploymentID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DeploymentPauseRequestSchema),
  response: Schema.toStandardSchemaV1(DeploymentUpdateResponseSchema),
})

export const postDeploymentPromoteDeploymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deploymentID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DeploymentPromoteRequestSchema),
  response: Schema.toStandardSchemaV1(DeploymentUpdateResponseSchema),
})

export const postDeploymentUnblockDeploymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deploymentID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DeploymentUnblockRequestSchema),
  response: Schema.toStandardSchemaV1(DeploymentUpdateResponseSchema),
})

export const getDeploymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DeploymentSchema)),
})

export const getEvaluationEvalIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ evalID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EvaluationSchema),
})

export const getEvaluationEvalIDAllocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ evalID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AllocationListStubSchema)),
})

export const getEvaluationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EvaluationSchema)),
})

export const getJobJobNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const postJobJobNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(JobRegisterRequestSchema),
  response: Schema.toStandardSchemaV1(JobRegisterResponseSchema),
})

export const deleteJobJobNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
      purge: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      global: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(JobDeregisterResponseSchema),
})

export const getJobJobNameAllocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
      all: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AllocationListStubSchema)),
})

export const getJobJobNameDeploymentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const getJobJobNameDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
      all: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DeploymentSchema)),
})

export const postJobJobNameDispatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(JobDispatchRequestSchema),
  response: Schema.toStandardSchemaV1(JobDispatchResponseSchema),
})

export const postJobJobNameEvaluateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(JobEvaluateRequestSchema),
  response: Schema.toStandardSchemaV1(JobRegisterResponseSchema),
})

export const getJobJobNameEvaluationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EvaluationSchema)),
})

export const postJobJobNamePeriodicForceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PeriodicForceResponseSchema),
})

export const postJobJobNamePlanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(JobPlanRequestSchema),
  response: Schema.toStandardSchemaV1(JobPlanResponseSchema),
})

export const postJobJobNameRevertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(JobRevertRequestSchema),
  response: Schema.toStandardSchemaV1(JobRegisterResponseSchema),
})

export const getJobJobNameScaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobScaleStatusResponseSchema),
})

export const postJobJobNameScaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ScalingRequestSchema),
  response: Schema.toStandardSchemaV1(JobRegisterResponseSchema),
})

export const postJobJobNameStableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(JobStabilityRequestSchema),
  response: Schema.toStandardSchemaV1(JobStabilityResponseSchema),
})

export const getJobJobNameSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobSummarySchema),
})

export const getJobJobNameVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
      diffs: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobVersionsResponseSchema),
})

export const getJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(JobListStubSchema)),
})

export const postJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(JobRegisterRequestSchema),
  response: Schema.toStandardSchemaV1(JobRegisterResponseSchema),
})

export const postJobsParseHandler = defineHandler({
  json: Schema.toStandardSchemaV1(JobsParseRequestSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const getMetricsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(MetricsSummarySchema),
})

export const postNamespaceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getNamespaceNamespaceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespaceName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NamespaceSchema),
})

export const postNamespaceNamespaceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespaceName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(NamespaceSchema),
})

export const deleteNamespaceNamespaceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespaceName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getNamespacesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NamespaceSchema)),
})

export const getNodeNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ nodeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const getNodeNodeIdAllocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ nodeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AllocationListStubSchema)),
})

export const postNodeNodeIdDrainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ nodeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(NodeUpdateDrainRequestSchema),
  response: Schema.toStandardSchemaV1(NodeDrainUpdateResponseSchema),
})

export const postNodeNodeIdEligibilityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ nodeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(NodeUpdateEligibilityRequestSchema),
  response: Schema.toStandardSchemaV1(NodeEligibilityUpdateResponseSchema),
})

export const postNodeNodeIdPurgeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ nodeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NodePurgeResponseSchema),
})

export const getNodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
      resources: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NodeListStubSchema)),
})

export const getOperatorAutopilotConfigurationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AutopilotConfigurationSchema),
})

export const putOperatorAutopilotConfigurationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AutopilotConfigurationSchema),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getOperatorAutopilotHealthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperatorHealthReplySchema),
})

export const getOperatorRaftConfigurationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RaftConfigurationSchema),
})

export const deleteOperatorRaftPeerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getOperatorSchedulerConfigurationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SchedulerConfigurationResponseSchema),
})

export const postOperatorSchedulerConfigurationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(SchedulerConfigurationSchema),
  response: Schema.toStandardSchemaV1(SchedulerSetConfigurationResponseSchema),
})

export const getPluginCsiPluginIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pluginID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CSIPluginSchema)),
})

export const getPluginsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CSIPluginListStubSchema)),
})

export const postQuotaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(QuotaSpecSchema),
})

export const getQuotaSpecNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ specName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuotaSpecSchema),
})

export const postQuotaSpecNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ specName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(QuotaSpecSchema),
})

export const deleteQuotaSpecNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ specName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getQuotasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)),
})

export const getRegionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getScalingPoliciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScalingPolicyListStubSchema)),
})

export const getScalingPolicyPolicyIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ policyID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScalingPolicySchema),
})

export const postSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchRequestSchema),
  response: Schema.toStandardSchemaV1(SearchResponseSchema),
})

export const postSearchFuzzyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FuzzySearchRequestSchema),
  response: Schema.toStandardSchemaV1(FuzzySearchResponseSchema),
})

export const getStatusLeaderHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getStatusPeersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putSystemGcHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const putSystemReconcileSummariesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const postValidateJobHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(JobValidateRequestSchema),
  response: Schema.toStandardSchemaV1(JobValidateResponseSchema),
})

export const getVarPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const putVarPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
      cas: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(VariableSchema),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const postVarPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
      cas: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(VariableSchema),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const deleteVarPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
      cas: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(VariableSchema),
})

export const getVarsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VariableMetadataSchema)),
})

export const getVolumeCsiVolumeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CSIVolumeSchema),
})

export const postVolumeCsiVolumeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CSIVolumeRegisterRequestSchema),
})

export const deleteVolumeCsiVolumeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const postVolumeCsiVolumeIdActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ volumeId: Schema.String, action: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CSIVolumeCreateRequestSchema),
})

export const deleteVolumeCsiVolumeIdActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ volumeId: Schema.String, action: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
      node: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getVolumesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
      node_id: Schema.optionalKey(Schema.String),
      plugin_id: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CSIVolumeListStubSchema)),
})

export const postVolumesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CSIVolumeRegisterRequestSchema),
})

export const getVolumesExternalHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
      plugin_id: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CSIVolumeListExternalResponseSchema),
})

export const getVolumesSnapshotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      wait: Schema.optionalKey(Schema.String),
      stale: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      next_token: Schema.optionalKey(Schema.String),
      plugin_id: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'x-nomad-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CSISnapshotListResponseSchema),
})

export const postVolumesSnapshotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CSISnapshotCreateRequestSchema),
  response: Schema.toStandardSchemaV1(CSISnapshotCreateResponseSchema),
})

export const deleteVolumesSnapshotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      idempotency_token: Schema.optionalKey(Schema.String),
      plugin_id: Schema.optionalKey(Schema.String),
      snapshot_id: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
  ),
})
