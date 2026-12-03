import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AllEntityTypeSchema = Schema.Literals([
  'Group',
  'BaseSecurityGroup',
  'BaseEvent',
  'BaseVirtualMachine',
  'BaseFirewallRule',
  'BaseIPSet',
  'BaseL2Network',
  'BaseFirewall',
  'BaseService',
  'BaseServiceGroup',
  'BaseVnic',
  'VirtualMachine',
  'EC2Instance',
  'Host',
  'Vnic',
  'Vmknic',
  'VxlanLayer2Network',
  'VlanL2Network',
  'Cluster',
  'SecurityTag',
  'ResourcePool',
  'NSXIPSet',
  'EC2IPSet',
  'NSXSecurityGroup',
  'EC2SecurityGroup',
  'Flow',
  'ProblemEvent',
  'Application',
  'Tier',
  'NSXFirewallRule',
  'EC2SGFirewallRule',
  'NSXRedirectRule',
  'VCenterManager',
  'NSXVManager',
  'BaseManager',
  'BaseNSXManager',
  'NSXService',
  'EC2Service',
  'VPC',
  'NSXDistributedFirewall',
  'EC2Firewall',
  'NSXServiceGroup',
  'DistributedVirtualSwitch',
  'DistributedVirtualPortgroup',
  'VCDatacenter',
  'Datastore',
  'Folder',
])

export type AllEntityType = Schema.Schema.Type<typeof AllEntityTypeSchema>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  message: Schema.optionalKey(Schema.String),
  target: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ApiErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  details: Schema.optionalKey(Schema.Array(ErrorDetailSchema)),
  message: Schema.optionalKey(Schema.String),
})

export type ApiError = Schema.Schema.Type<typeof ApiErrorSchema>

export const EntityTypeSchema = Schema.Literals([
  'VirtualMachine',
  'EC2Instance',
  'Host',
  'Vnic',
  'Vmknic',
  'VxlanLayer2Network',
  'VlanL2Network',
  'Cluster',
  'SecurityTag',
  'ResourcePool',
  'NSXIPSet',
  'EC2IPSet',
  'NSXSecurityGroup',
  'EC2SecurityGroup',
  'Flow',
  'ProblemEvent',
  'Application',
  'Tier',
  'NSXFirewallRule',
  'EC2SGFirewallRule',
  'NSXRedirectRule',
  'VCenterManager',
  'NSXVManager',
  'NSXService',
  'EC2Service',
  'VPC',
  'NSXDistributedFirewall',
  'EC2Firewall',
  'NSXServiceGroup',
  'DistributedVirtualSwitch',
  'DistributedVirtualPortgroup',
  'VCDatacenter',
  'Datastore',
  'Folder',
])

export type EntityType = Schema.Schema.Type<typeof EntityTypeSchema>

export const BaseEntitySchema = Schema.Struct({
  entity_id: Schema.optionalKey(Schema.String),
  entity_type: Schema.optionalKey(EntityTypeSchema),
  name: Schema.optionalKey(Schema.String),
})

export type BaseEntity = Schema.Schema.Type<typeof BaseEntitySchema>

export const ApplicationSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    create_time: Schema.optionalKey(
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
    created_by: Schema.optionalKey(Schema.String),
    last_modified_by: Schema.optionalKey(Schema.String),
    last_modified_time: Schema.optionalKey(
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
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Application = Schema.Schema.Type<typeof ApplicationSchema>

export const ApplicationRequestSchema = Schema.Struct({ name: Schema.optionalKey(Schema.String) })

export type ApplicationRequest = Schema.Schema.Type<typeof ApplicationRequestSchema>

export const DataSourceTypeSchema = Schema.Literals([
  'CiscoSwitchDataSource',
  'DellSwitchDataSource',
  'AristaSwitchDataSource',
  'BrocadeSwitchDataSource',
  'JuniperSwitchDataSource',
  'VCenterDataSource',
  'NSXVManagerDataSource',
  'UCSManagerDataSource',
  'HPVCManagerDataSource',
  'HPOneViewDataSource',
  'PanFirewallDataSource',
  'CheckpointFirewallDataSource',
])

export type DataSourceType = Schema.Schema.Type<typeof DataSourceTypeSchema>

export const BaseDataSourceSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  entity_id: Schema.optionalKey(Schema.String),
  entity_type: Schema.optionalKey(DataSourceTypeSchema),
  fqdn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['your.domain.com'] })),
  ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['192.168.10.1'] })),
  nickname: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['vc1'] })),
  notes: Schema.optionalKey(Schema.String),
  proxy_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'proxy vm which should register this vcenter',
      jsonSchemaExamples: ['1000:104:12313412'],
    }),
  ),
})

export type BaseDataSource = Schema.Schema.Type<typeof BaseDataSourceSchema>

export const PasswordCredentialsSchema = Schema.Struct({
  password: Schema.String,
  username: Schema.String,
})

export type PasswordCredentials = Schema.Schema.Type<typeof PasswordCredentialsSchema>

export const SwitchDataSourceSchema = (() => {
  const M0 = BaseDataSourceSchema
  const M1 = Schema.Struct({ credentials: Schema.optionalKey(PasswordCredentialsSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SwitchDataSource = Schema.Schema.Type<typeof SwitchDataSourceSchema>

export const AristaSwitchDataSourceSchema = SwitchDataSourceSchema

export type AristaSwitchDataSource = Schema.Schema.Type<typeof AristaSwitchDataSourceSchema>

export const BaseDataSourceRequestSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  fqdn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['your.domain.com'] })),
  ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['192.168.10.1'] })),
  nickname: Schema.String.annotate({ jsonSchemaExamples: ['vc1'] }),
  notes: Schema.optionalKey(Schema.String),
  proxy_id: Schema.String.annotate({
    description: 'proxy vm which should register this vcenter',
    jsonSchemaExamples: ['1000:104:12313412'],
  }),
})

export type BaseDataSourceRequest = Schema.Schema.Type<typeof BaseDataSourceRequestSchema>

export const SwitchDataSourceRequestSchema = (() => {
  const M0 = BaseDataSourceRequestSchema
  const M1 = Schema.Struct({ credentials: Schema.optionalKey(PasswordCredentialsSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SwitchDataSourceRequest = Schema.Schema.Type<typeof SwitchDataSourceRequestSchema>

export const AristaSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type AristaSwitchDataSourceRequest = Schema.Schema.Type<
  typeof AristaSwitchDataSourceRequestSchema
>

export const ReferenceSchema = Schema.Struct({
  entity_id: Schema.optionalKey(Schema.String),
  entity_type: Schema.optionalKey(EntityTypeSchema),
})

export type Reference = Schema.Schema.Type<typeof ReferenceSchema>

export const BaseEventSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    admin_state: Schema.optionalKey(Schema.Literals(['ENABLED', 'DISABLED'])),
    anchor_entities: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    archived: Schema.optionalKey(Schema.Boolean),
    event_tags: Schema.optionalKey(Schema.Array(Schema.String)),
    event_time_epoch_ms: Schema.optionalKey(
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
    message: Schema.optionalKey(Schema.String),
    related_entities: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseEvent = Schema.Schema.Type<typeof BaseEventSchema>

export const RuleSetSchema = Schema.Struct({
  firewall: Schema.optionalKey(ReferenceSchema),
  rule_set_type: Schema.optionalKey(
    Schema.Literals(['NSX_STANDARD', 'NSX_REDIRECT', 'AWS_STANDARD']),
  ),
  rules: Schema.optionalKey(Schema.Array(ReferenceSchema)),
})

export type RuleSet = Schema.Schema.Type<typeof RuleSetSchema>

export const BaseFirewallSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    exclusions: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    firewall_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseFirewall = Schema.Schema.Type<typeof BaseFirewallSchema>

export const FirewallActionSchema = Schema.Literals([
  'ALLOW',
  'ACCEPT',
  'DENY',
  'DROP',
  'REJECT',
  'REDIRECT',
  'DO_NOT_REDIRECT',
])

export type FirewallAction = Schema.Schema.Type<typeof FirewallActionSchema>

export const PortRangeSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  iana_name: Schema.optionalKey(Schema.String),
  iana_port_display: Schema.optionalKey(Schema.String),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PortRange = Schema.Schema.Type<typeof PortRangeSchema>

export const BaseFirewallRuleSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    action: Schema.optionalKey(FirewallActionSchema),
    destination_any: Schema.optionalKey(Schema.Boolean),
    destination_inversion: Schema.optionalKey(Schema.Boolean),
    destinations: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    disabled: Schema.optionalKey(Schema.Boolean),
    port_ranges: Schema.optionalKey(Schema.Array(PortRangeSchema)),
    rule_id: Schema.optionalKey(Schema.String),
    section_id: Schema.optionalKey(Schema.String),
    section_name: Schema.optionalKey(Schema.String),
    sequence_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    service_any: Schema.optionalKey(Schema.Boolean),
    services: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_any: Schema.optionalKey(Schema.Boolean),
    source_inversion: Schema.optionalKey(Schema.Boolean),
    sources: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseFirewallRule = Schema.Schema.Type<typeof BaseFirewallRuleSchema>

export const IpV4AddressSchema = Schema.Struct({
  ip_address: Schema.optionalKey(Schema.String),
  netmask: Schema.optionalKey(Schema.String),
  network_address: Schema.optionalKey(Schema.String),
})

export type IpV4Address = Schema.Schema.Type<typeof IpV4AddressSchema>

export const IpNumericRangeSchema = Schema.Struct({
  end: Schema.optionalKey(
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
  start: Schema.optionalKey(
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

export type IpNumericRange = Schema.Schema.Type<typeof IpNumericRangeSchema>

export const IpAddressRangeSchema = Schema.Struct({
  end_ip: Schema.optionalKey(Schema.String),
  start_ip: Schema.optionalKey(Schema.String),
})

export type IpAddressRange = Schema.Schema.Type<typeof IpAddressRangeSchema>

export const BaseIPSetSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    direct_destination_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    direct_source_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    indirect_destination_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    indirect_source_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    ip_addresses: Schema.optionalKey(Schema.Array(IpV4AddressSchema)),
    ip_numeric_ranges: Schema.optionalKey(Schema.Array(IpNumericRangeSchema)),
    ip_ranges: Schema.optionalKey(Schema.Array(IpAddressRangeSchema)),
    parent_security_groups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    translated_vm_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    vendor: Schema.optionalKey(Schema.String),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseIPSet = Schema.Schema.Type<typeof BaseIPSetSchema>

export const BaseL2NetworkSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    gateways: Schema.optionalKey(Schema.Array(Schema.String)),
    network_addresses: Schema.optionalKey(Schema.Array(Schema.String)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseL2Network = Schema.Schema.Type<typeof BaseL2NetworkSchema>

export const BaseManagerSchema = BaseEntitySchema

export type BaseManager = Schema.Schema.Type<typeof BaseManagerSchema>

export const BaseNSXManagerSchema = BaseManagerSchema

export type BaseNSXManager = Schema.Schema.Type<typeof BaseNSXManagerSchema>

export const GroupSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({ members: Schema.optionalKey(Schema.Array(ReferenceSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const BaseSecurityGroupSchema = (() => {
  const M0 = GroupSchema
  const M1 = Schema.Struct({
    direct_destination_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    direct_members: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    direct_source_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    excluded_members: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    indirect_destination_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    indirect_source_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    members: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    parents: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    translated_vm_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseSecurityGroup = Schema.Schema.Type<typeof BaseSecurityGroupSchema>

export const BaseServiceSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    port_ranges: Schema.optionalKey(Schema.Array(PortRangeSchema)),
    protocol: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseService = Schema.Schema.Type<typeof BaseServiceSchema>

export const BaseServiceGroupSchema = GroupSchema

export type BaseServiceGroup = Schema.Schema.Type<typeof BaseServiceGroupSchema>

export const BaseVirtualMachineSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    default_gateway: Schema.optionalKey(Schema.String),
    destination_firewall_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    ip_addresses: Schema.optionalKey(Schema.Array(IpV4AddressSchema)),
    ip_sets: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    security_groups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_firewall_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    vnics: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseVirtualMachine = Schema.Schema.Type<typeof BaseVirtualMachineSchema>

export const VlanSchema = Schema.Struct({
  begin: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Vlan = Schema.Schema.Type<typeof VlanSchema>

export const BaseVnicSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    ip_addresses: Schema.optionalKey(Schema.Array(IpV4AddressSchema)),
    layer2_network: Schema.optionalKey(ReferenceSchema),
    vlan: Schema.optionalKey(VlanSchema),
    vm: Schema.optionalKey(ReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseVnic = Schema.Schema.Type<typeof BaseVnicSchema>

export const BrocadeSwitchDataSourceSchema = SwitchDataSourceSchema

export type BrocadeSwitchDataSource = Schema.Schema.Type<typeof BrocadeSwitchDataSourceSchema>

export const BrocadeSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type BrocadeSwitchDataSourceRequest = Schema.Schema.Type<
  typeof BrocadeSwitchDataSourceRequestSchema
>

export const CheckpointFirewallDataSourceSchema = SwitchDataSourceSchema

export type CheckpointFirewallDataSource = Schema.Schema.Type<
  typeof CheckpointFirewallDataSourceSchema
>

export const CheckpointFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type CheckpointFirewallDataSourceRequest = Schema.Schema.Type<
  typeof CheckpointFirewallDataSourceRequestSchema
>

export const CiscoSwitchTypeSchema = Schema.Literals([
  'CATALYST_3000',
  'CATALYST_4500',
  'CATALYST_6500',
  'NEXUS_5K',
  'NEXUS_7K',
  'NEXUS_9K',
])

export type CiscoSwitchType = Schema.Schema.Type<typeof CiscoSwitchTypeSchema>

export const CiscoSwitchDataSourceSchema = (() => {
  const M0 = SwitchDataSourceSchema
  const M1 = Schema.Struct({ switch_type: Schema.optionalKey(CiscoSwitchTypeSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CiscoSwitchDataSource = Schema.Schema.Type<typeof CiscoSwitchDataSourceSchema>

export const CiscoSwitchDataSourceRequestSchema = (() => {
  const M0 = SwitchDataSourceRequestSchema
  const M1 = Schema.Struct({ switch_type: Schema.optionalKey(CiscoSwitchTypeSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CiscoSwitchDataSourceRequest = Schema.Schema.Type<
  typeof CiscoSwitchDataSourceRequestSchema
>

export const ClusterSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    nsx_manager: Schema.optionalKey(ReferenceSchema),
    num_cpu_cores: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    num_datastores: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    num_hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    total_cpus: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    total_memory: Schema.optionalKey(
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
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Cluster = Schema.Schema.Type<typeof ClusterSchema>

export const DataSourceEntityIdSchema = Schema.Struct({
  entity_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Entity Identifier',
      jsonSchemaExamples: ['1000:104:12213212'],
    }),
  ),
  entity_type: Schema.optionalKey(DataSourceTypeSchema),
})

export type DataSourceEntityId = Schema.Schema.Type<typeof DataSourceEntityIdSchema>

export const DataSourceListResponseSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(DataSourceEntityIdSchema)),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type DataSourceListResponse = Schema.Schema.Type<typeof DataSourceListResponseSchema>

export const DatasourceHealthSchema = Schema.Struct({
  health_error_code: Schema.optionalKey(Schema.String),
  health_message: Schema.optionalKey(Schema.String),
  health_status: Schema.optionalKey(
    Schema.Literals(['HEALTHY', 'HEALTHY_WITH_WARNINGS', 'UNHEALTHY']),
  ),
}).annotate({ description: 'Datasource Health state' })

export type DatasourceHealth = Schema.Schema.Type<typeof DatasourceHealthSchema>

export const DatastoreSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Datastore = Schema.Schema.Type<typeof DatastoreSchema>

export const DellSwitchTypeSchema = Schema.Literals([
  'FORCE_10_MXL_10',
  'POWERCONNECT_8024',
  'S4048',
  'Z9100',
  'S6000',
])

export type DellSwitchType = Schema.Schema.Type<typeof DellSwitchTypeSchema>

export const DellSwitchDataSourceSchema = (() => {
  const M0 = SwitchDataSourceSchema
  const M1 = Schema.Struct({ switch_type: Schema.optionalKey(DellSwitchTypeSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DellSwitchDataSource = Schema.Schema.Type<typeof DellSwitchDataSourceSchema>

export const DellSwitchDataSourceRequestSchema = (() => {
  const M0 = SwitchDataSourceRequestSchema
  const M1 = Schema.Struct({ switch_type: Schema.optionalKey(DellSwitchTypeSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DellSwitchDataSourceRequest = Schema.Schema.Type<
  typeof DellSwitchDataSourceRequestSchema
>

export const DistributedVirtualPortgroupSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    distributed_virtual_switch: Schema.optionalKey(ReferenceSchema),
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DistributedVirtualPortgroup = Schema.Schema.Type<
  typeof DistributedVirtualPortgroupSchema
>

export const DistributedVirtualSwitchSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    hosts: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DistributedVirtualSwitch = Schema.Schema.Type<typeof DistributedVirtualSwitchSchema>

export const DomainSchema = Schema.Struct({
  domain_type: Schema.optionalKey(
    Schema.Literals(['LDAP', 'LOCAL']).annotate({ jsonSchemaExamples: ['LDAP'] }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'domain value, not required for LOCAL domain',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
})

export type Domain = Schema.Schema.Type<typeof DomainSchema>

export const EC2FirewallSchema = BaseFirewallSchema

export type EC2Firewall = Schema.Schema.Type<typeof EC2FirewallSchema>

export const EC2FirewallDirectionSchema = Schema.Literals(['INBOUND', 'OUTBOUND'])

export type EC2FirewallDirection = Schema.Schema.Type<typeof EC2FirewallDirectionSchema>

export const EC2IPSetSchema = BaseIPSetSchema

export type EC2IPSet = Schema.Schema.Type<typeof EC2IPSetSchema>

export const EC2InstanceSchema = (() => {
  const M0 = BaseVirtualMachineSchema
  const M1 = Schema.Struct({
    region: Schema.optionalKey(Schema.String),
    vpc: Schema.optionalKey(ReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EC2Instance = Schema.Schema.Type<typeof EC2InstanceSchema>

export const EC2NetworkInterfaceSchema = BaseVnicSchema

export type EC2NetworkInterface = Schema.Schema.Type<typeof EC2NetworkInterfaceSchema>

export const EC2SGFirewallRuleSchema = (() => {
  const M0 = BaseFirewallRuleSchema
  const M1 = Schema.Struct({
    direction: Schema.optionalKey(EC2FirewallDirectionSchema),
    owner_security_group: Schema.optionalKey(ReferenceSchema),
    vpc: Schema.optionalKey(ReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EC2SGFirewallRule = Schema.Schema.Type<typeof EC2SGFirewallRuleSchema>

export const EC2SecurityGroupSchema = (() => {
  const M0 = BaseSecurityGroupSchema
  const M1 = Schema.Struct({
    region: Schema.optionalKey(Schema.String),
    vpc: Schema.optionalKey(ReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EC2SecurityGroup = Schema.Schema.Type<typeof EC2SecurityGroupSchema>

export const EC2ServiceSchema = BaseServiceSchema

export type EC2Service = Schema.Schema.Type<typeof EC2ServiceSchema>

export const EntityIdSchema = Schema.Struct({
  entity_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Entity Identifier',
      jsonSchemaExamples: ['1000:104:12213212'],
    }),
  ),
  entity_type: Schema.optionalKey(EntityTypeSchema),
})

export type EntityId = Schema.Schema.Type<typeof EntityIdSchema>

export const EntityIdWithTimeSchema = Schema.Struct({
  entity_id: Schema.optionalKey(Schema.String.annotate({ description: 'Entity Identifier' })),
  entity_type: Schema.optionalKey(EntityTypeSchema),
  time: Schema.optionalKey(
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

export type EntityIdWithTime = Schema.Schema.Type<typeof EntityIdWithTimeSchema>

export const EntityNameSchema = (() => {
  const M0 = EntityIdWithTimeSchema
  const M1 = Schema.Struct({ name: Schema.optionalKey(Schema.String) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EntityName = Schema.Schema.Type<typeof EntityNameSchema>

export const FirewallDirectionSchema = Schema.Literals(['IN', 'OUT', 'INOUT'])

export type FirewallDirection = Schema.Schema.Type<typeof FirewallDirectionSchema>

export const FlowTagSchema = Schema.Literals([
  'TAG_TRAFFIC_TYPE_UNKNOWN',
  'TAG_INTERNET_TRAFFIC',
  'TAG_EAST_WEST_TRAFFIC',
  'TAG_VM_VM_TRAFFIC',
  'TAG_VM_PHY_TRAFFIC',
  'TAG_PHY_PHY_TRAFFIC',
  'TAG_SRC_IP_VMKNIC',
  'TAG_DST_IP_VMKNIC',
  'TAG_SRC_IP_VM',
  'TAG_DST_IP_VM',
  'TAG_SRC_IP_INTERNET',
  'TAG_DST_IP_INTERNET',
  'TAG_SRC_IP_PHYSICAL',
  'TAG_DST_IP_PHYSICAL',
  'TAG_SAME_HOST',
  'TAG_DIFF_HOST',
  'TAG_SHARED_SERVICE',
  'TAG_NOT_SHARED_SERVICE',
  'TAG_NETWORK_SWITCHED',
  'TAG_NETWORK_ROUTED',
  'TAG_NETWORK_UNKNOWN',
  'TAG_SRC_IP_VTEP',
  'TAG_DST_IP_VTEP',
  'TAG_UNICAST',
  'TAG_BROADCAST',
  'TAG_MULTICAST',
  'TAG_SRC_IP_LINK_LOCAL',
  'TAG_DST_IP_LINK_LOCAL',
  'TAG_SRC_IP_CLASS_E',
  'TAG_DST_IP_CLASS_E',
  'TAG_SRC_IP_CLASS_A_RESERVED',
  'TAG_DST_IP_CLASS_A_RESERVED',
  'TAG_INVALID_IP_PACKETS',
  'TAG_NOT_ANALYZED',
  'TAG_GENERIC_INTERNET_SRC_IP',
  'TAG_SNAT_DNAT_FLOW',
  'TAG_MULTINICS',
  'TAG_SRC_VC',
  'TAG_DST_VC',
  'TAG_SRC_AWS',
  'TAG_DST_AWS',
  'TAG_WITHIN_DC',
  'TAG_DIFF_DC',
  'TAG_WITHIN_VPC',
  'TAG_DIFF_VPC',
])

export type FlowTag = Schema.Schema.Type<typeof FlowTagSchema>

export const ProtocolSchema = Schema.Literals(['TCP', 'UDP', 'OTHER'])

export type Protocol = Schema.Schema.Type<typeof ProtocolSchema>

export const FlowTrafficTypeSchema = Schema.Literals(['INTERNET_TRAFFIC', 'EAST_WEST_TRAFFIC'])

export type FlowTrafficType = Schema.Schema.Type<typeof FlowTrafficTypeSchema>

export const FlowSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    destination_cluster: Schema.optionalKey(ReferenceSchema),
    destination_datacenter: Schema.optionalKey(ReferenceSchema),
    destination_folders: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    destination_host: Schema.optionalKey(ReferenceSchema),
    destination_ip: Schema.optionalKey(IpV4AddressSchema),
    destination_ip_sets: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    destination_l2_network: Schema.optionalKey(ReferenceSchema),
    destination_resource_pool: Schema.optionalKey(ReferenceSchema),
    destination_security_groups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    destination_security_tags: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    destination_vm: Schema.optionalKey(ReferenceSchema),
    destination_vm_tags: Schema.optionalKey(Schema.Array(Schema.String)),
    destination_vnic: Schema.optionalKey(ReferenceSchema),
    destination_vpc: Schema.optionalKey(ReferenceSchema),
    firewall_action: Schema.optionalKey(FirewallActionSchema),
    flow_tag: Schema.optionalKey(Schema.Array(FlowTagSchema)),
    port: Schema.optionalKey(PortRangeSchema),
    protocol: Schema.optionalKey(ProtocolSchema),
    source_cluster: Schema.optionalKey(ReferenceSchema),
    source_datacenter: Schema.optionalKey(ReferenceSchema),
    source_folders: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_host: Schema.optionalKey(ReferenceSchema),
    source_ip: Schema.optionalKey(IpV4AddressSchema),
    source_ip_sets: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_l2_network: Schema.optionalKey(ReferenceSchema),
    source_resource_pool: Schema.optionalKey(ReferenceSchema),
    source_security_groups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_security_tags: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_vm: Schema.optionalKey(ReferenceSchema),
    source_vm_tags: Schema.optionalKey(Schema.Array(Schema.String)),
    source_vnic: Schema.optionalKey(ReferenceSchema),
    source_vpc: Schema.optionalKey(ReferenceSchema),
    traffic_type: Schema.optionalKey(FlowTrafficTypeSchema),
    within_host: Schema.optionalKey(Schema.Boolean),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Flow = Schema.Schema.Type<typeof FlowSchema>

export const FolderSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const IpAddressMembershipCriteriaSchema = Schema.Struct({
  ip_addresses: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'Ip Address membership definition' })

export type IpAddressMembershipCriteria = Schema.Schema.Type<
  typeof IpAddressMembershipCriteriaSchema
>

export const SearchMembershipCriteriaSchema = Schema.Struct({
  entity_type: Schema.optionalKey(AllEntityTypeSchema),
  filter: Schema.optionalKey(
    Schema.String.annotate({ description: 'As defined in search end point' }),
  ),
})

export type SearchMembershipCriteria = Schema.Schema.Type<typeof SearchMembershipCriteriaSchema>

export const GroupMembershipCriteriaSchema = Schema.Struct({
  ip_address_membership_criteria: Schema.optionalKey(IpAddressMembershipCriteriaSchema),
  membership_type: Schema.optionalKey(
    Schema.Literals(['SearchMembershipCriteria', 'IPAddressMembershipCriteria']),
  ),
  search_membership_criteria: Schema.optionalKey(SearchMembershipCriteriaSchema),
}).annotate({ description: 'EntityType currently restricted to VirtualMachine' })

export type GroupMembershipCriteria = Schema.Schema.Type<typeof GroupMembershipCriteriaSchema>

export const HPOneViewManagerDataSourceSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSource = Schema.Schema.Type<typeof HPOneViewManagerDataSourceSchema>

export const HPOneViewManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPOneViewManagerDataSourceRequest = Schema.Schema.Type<
  typeof HPOneViewManagerDataSourceRequestSchema
>

export const HPVCManagerDataSourceSchema = SwitchDataSourceSchema

export type HPVCManagerDataSource = Schema.Schema.Type<typeof HPVCManagerDataSourceSchema>

export const HPVCManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type HPVCManagerDataSourceRequest = Schema.Schema.Type<
  typeof HPVCManagerDataSourceRequestSchema
>

export const HostSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    cluster: Schema.optionalKey(ReferenceSchema),
    connection_state: Schema.optionalKey(Schema.String),
    datastores: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    maintenance_mode: Schema.optionalKey(Schema.String),
    nsx_manager: Schema.optionalKey(ReferenceSchema),
    service_tag: Schema.optionalKey(Schema.String),
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
    vm_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    vmknics: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Host = Schema.Schema.Type<typeof HostSchema>

export const JuniperSwitchDataSourceSchema = SwitchDataSourceSchema

export type JuniperSwitchDataSource = Schema.Schema.Type<typeof JuniperSwitchDataSourceSchema>

export const JuniperSwitchDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type JuniperSwitchDataSourceRequest = Schema.Schema.Type<
  typeof JuniperSwitchDataSourceRequestSchema
>

export const MetaEntityTypeSchema = Schema.Literals([
  'Group',
  'BaseSecurityGroup',
  'BaseEvent',
  'BaseVirtualMachine',
  'BaseFirewallRule',
  'BaseIPSet',
  'BaseL2Network',
  'BaseManager',
  'BaseNSXManager',
  'BaseFirewall',
  'BaseService',
  'BaseServiceGroup',
  'BaseVnic',
])

export type MetaEntityType = Schema.Schema.Type<typeof MetaEntityTypeSchema>

export const MicroSecGroupSchema = Schema.Struct({ entity: Schema.optionalKey(ReferenceSchema) })

export type MicroSecGroup = Schema.Schema.Type<typeof MicroSecGroupSchema>

export const NSXControllerDataCollectionSchema = Schema.Struct({
  controller_password: Schema.optionalKey(Schema.String),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type NSXControllerDataCollection = Schema.Schema.Type<
  typeof NSXControllerDataCollectionSchema
>

export const NSXDistributedFirewallSchema = (() => {
  const M0 = BaseFirewallSchema
  const M1 = Schema.Struct({ vendor_id: Schema.optionalKey(Schema.String) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXDistributedFirewall = Schema.Schema.Type<typeof NSXDistributedFirewallSchema>

export const ScopeEnumSchema = Schema.Literals(['UNIVERSAL', 'GLOBAL'])

export type ScopeEnum = Schema.Schema.Type<typeof ScopeEnumSchema>

export const NSXFirewallRuleSchema = (() => {
  const M0 = BaseFirewallRuleSchema
  const M1 = Schema.Struct({
    direction: Schema.optionalKey(FirewallDirectionSchema),
    logging_enabled: Schema.optionalKey(Schema.Boolean),
    nsx_managers: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    scope: Schema.optionalKey(ScopeEnumSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXFirewallRule = Schema.Schema.Type<typeof NSXFirewallRuleSchema>

export const NSXIPSetSchema = (() => {
  const M0 = BaseIPSetSchema
  const M1 = Schema.Struct({
    nsx_managers: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    scope: Schema.optionalKey(ScopeEnumSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXIPSet = Schema.Schema.Type<typeof NSXIPSetSchema>

export const NSXRedirectRuleSchema = (() => {
  const M0 = BaseFirewallRuleSchema
  const M1 = Schema.Struct({
    direction: Schema.optionalKey(FirewallDirectionSchema),
    logging_enabled: Schema.optionalKey(Schema.Boolean),
    service_profile: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXRedirectRule = Schema.Schema.Type<typeof NSXRedirectRuleSchema>

export const NSXSecurityGroupSchema = (() => {
  const M0 = BaseSecurityGroupSchema
  const M1 = Schema.Struct({
    ip_sets: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    nsx_managers: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    scope: Schema.optionalKey(ScopeEnumSchema),
    security_tags: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXSecurityGroup = Schema.Schema.Type<typeof NSXSecurityGroupSchema>

export const NSXServiceSchema = (() => {
  const M0 = BaseServiceSchema
  const M1 = Schema.Struct({
    nsx_managers: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    scope: Schema.optionalKey(ScopeEnumSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXService = Schema.Schema.Type<typeof NSXServiceSchema>

export const NSXServiceGroupSchema = (() => {
  const M0 = BaseServiceGroupSchema
  const M1 = Schema.Struct({
    nsx_managers: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    scope: Schema.optionalKey(ScopeEnumSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXServiceGroup = Schema.Schema.Type<typeof NSXServiceGroupSchema>

export const NSXVManagerSchema = (() => {
  const M0 = BaseNSXManagerSchema
  const M1 = Schema.Struct({
    fqdn: Schema.optionalKey(Schema.String),
    ip_address: Schema.optionalKey(IpV4AddressSchema),
    primary_nsx_manager: Schema.optionalKey(ReferenceSchema),
    role: Schema.optionalKey(Schema.String),
    version: Schema.optionalKey(Schema.String),
    vm: Schema.optionalKey(ReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXVManager = Schema.Schema.Type<typeof NSXVManagerSchema>

export const NSXVManagerDataSourceSchema = (() => {
  const M0 = BaseDataSourceSchema
  const M1 = Schema.Struct({
    central_cli_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    credentials: Schema.optionalKey(PasswordCredentialsSchema),
    ipfix_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    vcenter_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Associated vcenter data source entity Id' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXVManagerDataSource = Schema.Schema.Type<typeof NSXVManagerDataSourceSchema>

export const NSXVManagerDataSourceRequestSchema = (() => {
  const M0 = BaseDataSourceRequestSchema
  const M1 = Schema.Struct({
    central_cli_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    credentials: PasswordCredentialsSchema,
    ipfix_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    vcenter_id: Schema.String.annotate({ description: 'Associated vcenter data source entity Id' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NSXVManagerDataSourceRequest = Schema.Schema.Type<
  typeof NSXVManagerDataSourceRequestSchema
>

export const NameRequestParamSchema = Schema.Struct({
  entity_id: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(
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

export type NameRequestParam = Schema.Schema.Type<typeof NameRequestParamSchema>

export const NamesRequestSchema = Schema.Struct({
  entities: Schema.optionalKey(Schema.Array(NameRequestParamSchema)),
})

export type NamesRequest = Schema.Schema.Type<typeof NamesRequestSchema>

export const NamesResponseSchema = Schema.Struct({
  entities: Schema.optionalKey(Schema.Array(EntityNameSchema)),
})

export type NamesResponse = Schema.Schema.Type<typeof NamesResponseSchema>

export const NodeTypeSchema = Schema.Literal('Node')

export type NodeType = Schema.Schema.Type<typeof NodeTypeSchema>

export const NodeSchema = Schema.Struct({
  entity_type: Schema.optionalKey(NodeTypeSchema),
  id: Schema.optionalKey(Schema.String),
  ip_address: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  node_id: Schema.optionalKey(Schema.String),
  node_type: Schema.optionalKey(Schema.Literals(['PROXY_VM', 'PLATFORM_VM'])),
})

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const NodeIdSchema = Schema.Struct({
  entity_type: Schema.optionalKey(NodeTypeSchema),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Entity Identifier',
      jsonSchemaExamples: ['1000:104:12213212'],
    }),
  ),
})

export type NodeId = Schema.Schema.Type<typeof NodeIdSchema>

export const NodeListResultSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(NodeIdSchema)),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type NodeListResult = Schema.Schema.Type<typeof NodeListResultSchema>

export const PagedListResponseSchema = Schema.Struct({
  cursor: Schema.optionalKey(Schema.String),
  end_time: Schema.optionalKey(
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
  results: Schema.optionalKey(Schema.Array(EntityIdSchema)),
  start_time: Schema.optionalKey(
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
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PagedListResponse = Schema.Schema.Type<typeof PagedListResponseSchema>

export const PagedListResponseWithTimeSchema = Schema.Struct({
  cursor: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ML12eu02=='] })),
  end_time: Schema.optionalKey(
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
      )
      .annotate({ jsonSchemaExamples: [1504739809] }),
  ),
  results: Schema.optionalKey(Schema.Array(EntityIdWithTimeSchema)),
  start_time: Schema.optionalKey(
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
      )
      .annotate({ jsonSchemaExamples: [1504739809] }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
  ),
})

export type PagedListResponseWithTime = Schema.Schema.Type<typeof PagedListResponseWithTimeSchema>

export const PanFirewallDataSourceSchema = SwitchDataSourceSchema

export type PanFirewallDataSource = Schema.Schema.Type<typeof PanFirewallDataSourceSchema>

export const PanFirewallDataSourceRequestSchema = SwitchDataSourceRequestSchema

export type PanFirewallDataSourceRequest = Schema.Schema.Type<
  typeof PanFirewallDataSourceRequestSchema
>

export const ProblemEventSchema = (() => {
  const M0 = BaseEventSchema
  const M1 = Schema.Struct({
    event_close_time_epoch_ms: Schema.optionalKey(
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
    severity: Schema.optionalKey(Schema.Literals(['CRITICAL', 'MODERATE', 'WARNING', 'INFO'])),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProblemEvent = Schema.Schema.Type<typeof ProblemEventSchema>

export const SimplePortRangeSchema = Schema.Struct({
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SimplePortRange = Schema.Schema.Type<typeof SimplePortRangeSchema>

export const RecommendedRuleSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.Literals(['ALLOW', 'DROP'])),
  destinations: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  port_ranges: Schema.optionalKey(Schema.Array(SimplePortRangeSchema)),
  protocols: Schema.optionalKey(Schema.Array(Schema.String)),
  sources: Schema.optionalKey(Schema.Array(ReferenceSchema)),
})

export type RecommendedRule = Schema.Schema.Type<typeof RecommendedRuleSchema>

export const TimeRangeSchema = Schema.Struct({
  end_time: Schema.optionalKey(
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
  start_time: Schema.optionalKey(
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

export type TimeRange = Schema.Schema.Type<typeof TimeRangeSchema>

export const RecommendedRulesSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(RecommendedRuleSchema)),
  time_range: Schema.optionalKey(TimeRangeSchema),
})

export type RecommendedRules = Schema.Schema.Type<typeof RecommendedRulesSchema>

export const RecommendedRulesRequestSchema = Schema.Struct({
  group_1: Schema.optionalKey(MicroSecGroupSchema),
  group_2: Schema.optionalKey(MicroSecGroupSchema),
  time_range: Schema.optionalKey(TimeRangeSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      group_1: { entity: { entity_id: '10000:562:1904698621', entity_type: 'Tier' } },
      group_2: { entity: { entity_id: '10000:562:1780351215', entity_type: 'Tier' } },
    },
  ],
})

export type RecommendedRulesRequest = Schema.Schema.Type<typeof RecommendedRulesRequestSchema>

export const ResourcePoolSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ResourcePool = Schema.Schema.Type<typeof ResourcePoolSchema>

export const SNMP2cConfigSchema = Schema.Struct({
  community_string: Schema.optionalKey(Schema.String),
})

export type SNMP2cConfig = Schema.Schema.Type<typeof SNMP2cConfigSchema>

export const SNMP3ConfigSchema = Schema.Struct({
  authentication_password: Schema.optionalKey(Schema.String),
  authentication_type: Schema.optionalKey(Schema.Literals(['NO_AUTH', 'MD5', 'SHA'])),
  context_name: Schema.optionalKey(Schema.String),
  privacy_password: Schema.optionalKey(Schema.String),
  privacy_type: Schema.optionalKey(
    Schema.Literals(['AES', 'DES', 'AES128', 'AES192', 'AES256', '3DES', 'NO_PRIV']),
  ),
  username: Schema.optionalKey(Schema.String),
})

export type SNMP3Config = Schema.Schema.Type<typeof SNMP3ConfigSchema>

export const SNMPConfigSchema = Schema.Struct({
  config_snmp_2c: Schema.optionalKey(SNMP2cConfigSchema),
  config_snmp_3: Schema.optionalKey(SNMP3ConfigSchema),
  snmp_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  snmp_version: Schema.optionalKey(Schema.Literals(['v2c', 'v3'])),
})

export type SNMPConfig = Schema.Schema.Type<typeof SNMPConfigSchema>

export const SortByClauseSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  order: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
})

export type SortByClause = Schema.Schema.Type<typeof SortByClauseSchema>

export const SearchRequestSchema = Schema.Struct({
  cursor: Schema.optionalKey(Schema.String),
  entity_type: Schema.optionalKey(AllEntityTypeSchema),
  filter: Schema.optionalKey(Schema.String.annotate({ description: 'query filter' })),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort_by: Schema.optionalKey(SortByClauseSchema),
  time_range: Schema.optionalKey(TimeRangeSchema),
})

export type SearchRequest = Schema.Schema.Type<typeof SearchRequestSchema>

export const SecurityTagSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    direct_security_groups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    nsx_manager: Schema.optionalKey(ReferenceSchema),
    security_groups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SecurityTag = Schema.Schema.Type<typeof SecurityTagSchema>

export const SimpleListResponseSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(EntityIdSchema)),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SimpleListResponse = Schema.Schema.Type<typeof SimpleListResponseSchema>

export const TierSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    application: Schema.optionalKey(ReferenceSchema),
    group_membership_criteria: Schema.optionalKey(Schema.Array(GroupMembershipCriteriaSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Tier = Schema.Schema.Type<typeof TierSchema>

export const TierListResponseSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(TierSchema)),
})

export type TierListResponse = Schema.Schema.Type<typeof TierListResponseSchema>

export const TierRequestSchema = Schema.Struct({
  group_membership_criteria: Schema.optionalKey(Schema.Array(GroupMembershipCriteriaSchema)),
  name: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      group_membership_criteria: [
        {
          membership_type: 'SearchMembershipCriteria',
          search_membership_criteria: {
            entity_type: 'VirtualMachine',
            filter: "security_groups.entity_id = '18230:82:604573173'",
          },
        },
      ],
      name: 'tier-1',
    },
  ],
})

export type TierRequest = Schema.Schema.Type<typeof TierRequestSchema>

export const TokenSchema = Schema.Struct({
  expiry: Schema.optionalKey(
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
      )
      .annotate({ description: 'expiry epoch time in secs.' }),
  ),
  token: Schema.optionalKey(Schema.String),
})

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const UCSManagerDataSourceSchema = SwitchDataSourceSchema

export type UCSManagerDataSource = Schema.Schema.Type<typeof UCSManagerDataSourceSchema>

export const UCSManagerDataSourceRequestSchema = SwitchDataSourceSchema

export type UCSManagerDataSourceRequest = Schema.Schema.Type<
  typeof UCSManagerDataSourceRequestSchema
>

export const UserCredentialSchema = Schema.Struct({
  domain: Schema.optionalKey(DomainSchema),
  password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['password'] })),
  username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['admin@vrni.com'] })),
})

export type UserCredential = Schema.Schema.Type<typeof UserCredentialSchema>

export const VCDatacenterSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VCDatacenter = Schema.Schema.Type<typeof VCDatacenterSchema>

export const VCenterDataSourceSchema = (() => {
  const M0 = BaseDataSourceSchema
  const M1 = Schema.Struct({ credentials: Schema.optionalKey(PasswordCredentialsSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  jsonSchemaExamples: [
    {
      credentials: { password: 'thePassword', username: 'admin@vsphere.local' },
      enabled: true,
      entity_type: 'VCenterDataSource',
      fqdn: 'go.vc.org',
      id: '1000:33:12890123',
      ip: '192.168.10.1',
      nickname: 'vc1',
      notes: 'VC 1',
      proxy_id: '1000:104:12313412',
    },
  ],
})

export type VCenterDataSource = Schema.Schema.Type<typeof VCenterDataSourceSchema>

export const VCenterDataSourceRequestSchema = (() => {
  const M0 = BaseDataSourceRequestSchema
  const M1 = Schema.Struct({ credentials: Schema.optionalKey(PasswordCredentialsSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VCenterDataSourceRequest = Schema.Schema.Type<typeof VCenterDataSourceRequestSchema>

export const VCenterManagerSchema = (() => {
  const M0 = BaseManagerSchema
  const M1 = Schema.Struct({
    fqdn: Schema.optionalKey(Schema.String),
    ip_address: Schema.optionalKey(IpV4AddressSchema),
    nsx_manager: Schema.optionalKey(ReferenceSchema),
    vm: Schema.optionalKey(ReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VCenterManager = Schema.Schema.Type<typeof VCenterManagerSchema>

export const VPCSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    cidr_block: Schema.optionalKey(IpV4AddressSchema),
    default_vpc: Schema.optionalKey(Schema.Boolean),
    last_synched_time: Schema.optionalKey(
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
    region: Schema.optionalKey(Schema.String),
    state: Schema.optionalKey(Schema.String),
    vendor_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VPC = Schema.Schema.Type<typeof VPCSchema>

export const VersionResponseSchema = Schema.Struct({
  api_version: Schema.optionalKey(Schema.String),
})

export type VersionResponse = Schema.Schema.Type<typeof VersionResponseSchema>

export const VirtualMachineSchema = (() => {
  const M0 = BaseVirtualMachineSchema
  const M1 = Schema.Struct({
    applied_to_destination_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    applied_to_source_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    cluster: Schema.optionalKey(ReferenceSchema),
    datacenter: Schema.optionalKey(ReferenceSchema),
    datastores: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    destination_inversion_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    folders: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    host: Schema.optionalKey(ReferenceSchema),
    layer2_networks: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    nsx_manager: Schema.optionalKey(ReferenceSchema),
    resource_pool: Schema.optionalKey(ReferenceSchema),
    security_tags: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    source_inversion_rules: Schema.optionalKey(Schema.Array(RuleSetSchema)),
    vcenter_manager: Schema.optionalKey(ReferenceSchema),
    vendor_id: Schema.optionalKey(Schema.String),
    vlans: Schema.optionalKey(Schema.Array(VlanSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VirtualMachine = Schema.Schema.Type<typeof VirtualMachineSchema>

export const VlanL2NetworkSchema = (() => {
  const M0 = BaseL2NetworkSchema
  const M1 = Schema.Struct({
    distributed_virtual_portgroups: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    distributed_virtual_switches: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    vlan_id: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VlanL2Network = Schema.Schema.Type<typeof VlanL2NetworkSchema>

export const VmknicSchema = (() => {
  const M0 = BaseEntitySchema
  const M1 = Schema.Struct({
    host: Schema.optionalKey(ReferenceSchema),
    ip_addresses: Schema.optionalKey(Schema.Array(IpV4AddressSchema)),
    layer2_network: Schema.optionalKey(ReferenceSchema),
    vlan: Schema.optionalKey(VlanSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Vmknic = Schema.Schema.Type<typeof VmknicSchema>

export const VnicSchema = BaseVnicSchema

export type Vnic = Schema.Schema.Type<typeof VnicSchema>

export const VxlanLayer2NetworkSchema = (() => {
  const M0 = BaseL2NetworkSchema
  const M1 = Schema.Struct({
    nsx_managers: Schema.optionalKey(Schema.Array(ReferenceSchema)),
    scope: Schema.optionalKey(ScopeEnumSchema),
    segment_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    vteps: Schema.optionalKey(Schema.Array(ReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VxlanLayer2Network = Schema.Schema.Type<typeof VxlanLayer2NetworkSchema>

export const CursorParamsSchema = Schema.String
export const EndTimeParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
).pipe(
  Schema.decodeTo(
    Schema.Finite,
    SchemaTransformation.transform({
      decode: (input) => Number(input),
      encode: (output) => String(output),
    }),
  ),
)
export const IdentifierParamsSchema = Schema.String
export const SizeParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const StartTimeParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
).pipe(
  Schema.decodeTo(
    Schema.Finite,
    SchemaTransformation.transform({
      decode: (input) => Number(input),
      encode: (output) => String(output),
    }),
  ),
)
export const TimeParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
)

export const ApiKeyAuthSecurityScheme = {
  description: 'API Key - NetworkInsight {token}',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const SNMPConfigRequestBody = {
  content: { 'application/json': { schema: SNMPConfigSchema } },
}

export const postAuthTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserCredentialSchema),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const deleteAuthTokenHandler = defineHandler({})

export const getDataSourcesAristaSwitchesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataSourceListResponseSchema),
})

export const postDataSourcesAristaSwitchesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AristaSwitchDataSourceRequestSchema),
  response: Schema.toStandardSchemaV1(AristaSwitchDataSourceSchema),
})

export const getDataSourcesAristaSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AristaSwitchDataSourceSchema),
})

export const putDataSourcesAristaSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AristaSwitchDataSourceSchema),
  response: Schema.toStandardSchemaV1(AristaSwitchDataSourceSchema),
})

export const deleteDataSourcesAristaSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesAristaSwitchesIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesAristaSwitchesIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDataSourcesAristaSwitchesIdSnmpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SNMPConfigSchema),
})

export const putDataSourcesAristaSwitchesIdSnmpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SNMPConfigSchema),
  response: Schema.toStandardSchemaV1(SNMPConfigSchema),
})

export const getDataSourcesBrocadeSwitchesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataSourceListResponseSchema),
})

export const postDataSourcesBrocadeSwitchesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BrocadeSwitchDataSourceRequestSchema),
  response: Schema.toStandardSchemaV1(BrocadeSwitchDataSourceSchema),
})

export const getDataSourcesBrocadeSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BrocadeSwitchDataSourceSchema),
})

export const putDataSourcesBrocadeSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BrocadeSwitchDataSourceSchema),
  response: Schema.toStandardSchemaV1(BrocadeSwitchDataSourceSchema),
})

export const deleteDataSourcesBrocadeSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesBrocadeSwitchesIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesBrocadeSwitchesIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDataSourcesBrocadeSwitchesIdSnmpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SNMPConfigSchema),
})

export const putDataSourcesBrocadeSwitchesIdSnmpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SNMPConfigSchema),
  response: Schema.toStandardSchemaV1(SNMPConfigSchema),
})

export const getDataSourcesCheckpointFirewallsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataSourceListResponseSchema),
})

export const postDataSourcesCheckpointFirewallsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CheckpointFirewallDataSourceRequestSchema),
  response: Schema.toStandardSchemaV1(CheckpointFirewallDataSourceSchema),
})

export const getDataSourcesCheckpointFirewallsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(CheckpointFirewallDataSourceSchema),
})

export const putDataSourcesCheckpointFirewallsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CheckpointFirewallDataSourceSchema),
  response: Schema.toStandardSchemaV1(CheckpointFirewallDataSourceSchema),
})

export const deleteDataSourcesCheckpointFirewallsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesCheckpointFirewallsIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesCheckpointFirewallsIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDataSourcesCiscoSwitchesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataSourceListResponseSchema),
})

export const postDataSourcesCiscoSwitchesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CiscoSwitchDataSourceRequestSchema),
  response: Schema.toStandardSchemaV1(CiscoSwitchDataSourceSchema),
})

export const getDataSourcesCiscoSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(CiscoSwitchDataSourceSchema),
})

export const putDataSourcesCiscoSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CiscoSwitchDataSourceSchema),
  response: Schema.toStandardSchemaV1(CiscoSwitchDataSourceSchema),
})

export const deleteDataSourcesCiscoSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesCiscoSwitchesIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesCiscoSwitchesIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDataSourcesCiscoSwitchesIdSnmpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SNMPConfigSchema),
})

export const putDataSourcesCiscoSwitchesIdSnmpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SNMPConfigSchema),
  response: Schema.toStandardSchemaV1(SNMPConfigSchema),
})

export const getDataSourcesDellSwitchesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataSourceListResponseSchema),
})

export const postDataSourcesDellSwitchesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DellSwitchDataSourceRequestSchema),
  response: Schema.toStandardSchemaV1(DellSwitchDataSourceSchema),
})

export const getDataSourcesDellSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DellSwitchDataSourceSchema),
})

export const putDataSourcesDellSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(DellSwitchDataSourceSchema),
  response: Schema.toStandardSchemaV1(DellSwitchDataSourceSchema),
})

export const deleteDataSourcesDellSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesDellSwitchesIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesDellSwitchesIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDataSourcesDellSwitchesIdSnmpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SNMPConfigSchema),
})

export const putDataSourcesDellSwitchesIdSnmpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SNMPConfigSchema),
  response: Schema.toStandardSchemaV1(SNMPConfigSchema),
})

export const getDataSourcesHpovManagersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataSourceListResponseSchema),
})

export const postDataSourcesHpovManagersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(HPOneViewManagerDataSourceRequestSchema),
  response: Schema.toStandardSchemaV1(HPOneViewManagerDataSourceSchema),
})

export const getDataSourcesHpovManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(HPOneViewManagerDataSourceSchema),
})

export const putDataSourcesHpovManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(HPOneViewManagerDataSourceSchema),
  response: Schema.toStandardSchemaV1(HPOneViewManagerDataSourceSchema),
})

export const deleteDataSourcesHpovManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesHpovManagersIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesHpovManagersIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDataSourcesHpvcManagersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataSourceListResponseSchema),
})

export const postDataSourcesHpvcManagersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(HPVCManagerDataSourceRequestSchema),
  response: Schema.toStandardSchemaV1(HPVCManagerDataSourceSchema),
})

export const getDataSourcesHpvcManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(HPVCManagerDataSourceSchema),
})

export const putDataSourcesHpvcManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(HPVCManagerDataSourceSchema),
  response: Schema.toStandardSchemaV1(HPVCManagerDataSourceSchema),
})

export const deleteDataSourcesHpvcManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesHpvcManagersIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesHpvcManagersIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDataSourcesJuniperSwitchesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataSourceListResponseSchema),
})

export const postDataSourcesJuniperSwitchesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(JuniperSwitchDataSourceRequestSchema),
  response: Schema.toStandardSchemaV1(JuniperSwitchDataSourceSchema),
})

export const getDataSourcesJuniperSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(JuniperSwitchDataSourceSchema),
})

export const putDataSourcesJuniperSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(JuniperSwitchDataSourceSchema),
  response: Schema.toStandardSchemaV1(JuniperSwitchDataSourceSchema),
})

export const deleteDataSourcesJuniperSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesJuniperSwitchesIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesJuniperSwitchesIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDataSourcesJuniperSwitchesIdSnmpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SNMPConfigSchema),
})

export const putDataSourcesJuniperSwitchesIdSnmpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SNMPConfigSchema),
  response: Schema.toStandardSchemaV1(SNMPConfigSchema),
})

export const getDataSourcesNsxvManagersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataSourceListResponseSchema),
})

export const postDataSourcesNsxvManagersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NSXVManagerDataSourceRequestSchema),
  response: Schema.toStandardSchemaV1(NSXVManagerDataSourceSchema),
})

export const getDataSourcesNsxvManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(NSXVManagerDataSourceSchema),
})

export const putDataSourcesNsxvManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(NSXVManagerDataSourceSchema),
  response: Schema.toStandardSchemaV1(NSXVManagerDataSourceSchema),
})

export const deleteDataSourcesNsxvManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDataSourcesNsxvManagersIdControllerClusterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(NSXControllerDataCollectionSchema),
})

export const putDataSourcesNsxvManagersIdControllerClusterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(NSXControllerDataCollectionSchema),
  response: Schema.toStandardSchemaV1(NSXControllerDataCollectionSchema),
})

export const postDataSourcesNsxvManagersIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesNsxvManagersIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDataSourcesPanoramaFirewallsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataSourceListResponseSchema),
})

export const postDataSourcesPanoramaFirewallsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PanFirewallDataSourceRequestSchema),
  response: Schema.toStandardSchemaV1(PanFirewallDataSourceSchema),
})

export const getDataSourcesPanoramaFirewallsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PanFirewallDataSourceSchema),
})

export const putDataSourcesPanoramaFirewallsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PanFirewallDataSourceSchema),
  response: Schema.toStandardSchemaV1(PanFirewallDataSourceSchema),
})

export const deleteDataSourcesPanoramaFirewallsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesPanoramaFirewallsIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesPanoramaFirewallsIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDataSourcesUcsManagersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataSourceListResponseSchema),
})

export const postDataSourcesUcsManagersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UCSManagerDataSourceRequestSchema),
  response: Schema.toStandardSchemaV1(UCSManagerDataSourceSchema),
})

export const getDataSourcesUcsManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(UCSManagerDataSourceSchema),
})

export const putDataSourcesUcsManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UCSManagerDataSourceSchema),
  response: Schema.toStandardSchemaV1(UCSManagerDataSourceSchema),
})

export const deleteDataSourcesUcsManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesUcsManagersIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesUcsManagersIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDataSourcesUcsManagersIdSnmpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SNMPConfigSchema),
})

export const putDataSourcesUcsManagersIdSnmpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SNMPConfigSchema),
  response: Schema.toStandardSchemaV1(SNMPConfigSchema),
})

export const getDataSourcesVcentersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataSourceListResponseSchema),
})

export const postDataSourcesVcentersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VCenterDataSourceRequestSchema),
  response: Schema.toStandardSchemaV1(VCenterDataSourceSchema),
})

export const getDataSourcesVcentersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(VCenterDataSourceSchema),
})

export const putDataSourcesVcentersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(VCenterDataSourceSchema),
  response: Schema.toStandardSchemaV1(VCenterDataSourceSchema),
})

export const deleteDataSourcesVcentersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesVcentersIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postDataSourcesVcentersIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getEntitiesClustersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesClustersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClusterSchema),
})

export const getEntitiesDatastoresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesDatastoresIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatastoreSchema),
})

export const getEntitiesDistributedVirtualPortgroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesDistributedVirtualPortgroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DistributedVirtualPortgroupSchema),
})

export const getEntitiesDistributedVirtualSwitchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesDistributedVirtualSwitchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DistributedVirtualSwitchSchema),
})

export const getEntitiesFirewallRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesFirewallRulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseFirewallRuleSchema),
})

export const getEntitiesFirewallsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesFirewallsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseFirewallRuleSchema),
})

export const getEntitiesFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FlowSchema),
})

export const getEntitiesFoldersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FolderSchema),
})

export const getEntitiesHostsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesHostsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HostSchema),
})

export const getEntitiesIpSetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesIpSetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseIPSetSchema),
})

export const getEntitiesLayer2NetworksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesLayer2NetworksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseL2NetworkSchema),
})

export const postEntitiesNamesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NamesRequestSchema),
  response: Schema.toStandardSchemaV1(NamesResponseSchema),
})

export const getEntitiesNamesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityNameSchema),
})

export const getEntitiesNsxManagersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesNsxManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseNSXManagerSchema),
})

export const getEntitiesProblemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesProblemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProblemEventSchema),
})

export const getEntitiesSecurityGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesSecurityGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseSecurityGroupSchema),
})

export const getEntitiesSecurityTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesSecurityTagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SecurityTagSchema),
})

export const getEntitiesServiceGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesServiceGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseServiceGroupSchema),
})

export const getEntitiesServicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesServicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseServiceSchema),
})

export const getEntitiesVcDatacentersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesVcDatacentersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VCDatacenterSchema),
})

export const getEntitiesVcenterManagersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesVcenterManagersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VCenterManagerSchema),
})

export const getEntitiesVmknicsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesVmknicsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VmknicSchema),
})

export const getEntitiesVmsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesVmsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseVirtualMachineSchema),
})

export const getEntitiesVnicsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})

export const getEntitiesVnicsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseVnicSchema),
})

export const getGroupsApplicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
      start_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      end_time: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedListResponseSchema),
})

export const postGroupsApplicationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApplicationRequestSchema),
  response: Schema.toStandardSchemaV1(ApplicationSchema),
})

export const getGroupsApplicationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ApplicationSchema),
})

export const deleteGroupsApplicationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getGroupsApplicationsIdTiersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TierListResponseSchema),
})

export const postGroupsApplicationsIdTiersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(TierRequestSchema),
  response: Schema.toStandardSchemaV1(TierSchema),
})

export const getGroupsApplicationsIdTiersTierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, 'tier-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TierSchema),
})

export const deleteGroupsApplicationsIdTiersTierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, 'tier-id': Schema.String })),
})

export const getGroupsTiersTierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'tier-id': Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  response: Schema.toStandardSchemaV1(TierSchema),
})

export const getInfoVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VersionResponseSchema),
})

export const getInfraNodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NodeListResultSchema),
})

export const getInfraNodesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const postMicroSegRecommendedRulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RecommendedRulesRequestSchema),
  response: Schema.toStandardSchemaV1(RecommendedRulesSchema),
})

export const postMicroSegRecommendedRulesNsxHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RecommendedRulesRequestSchema),
})

export const postSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SearchRequestSchema),
  response: Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema),
})
